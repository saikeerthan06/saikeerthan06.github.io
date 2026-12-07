export function initGalleries(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('[data-gallery]').forEach(gallery => {
    if (gallery.dataset.ready) return;
    gallery.dataset.ready = 'true';
    const slides = [...gallery.querySelectorAll<HTMLElement>('[data-gallery-slide]')];
    const buttons = [...gallery.querySelectorAll<HTMLButtonElement>('[data-gallery-button]')];
    const controls = gallery.querySelector<HTMLElement>('[data-gallery-controls]');
    const status = gallery.querySelector<HTMLElement>('[data-gallery-status]');

    const select = (index: number, announce = true) => {
      slides.forEach((slide, i) => { slide.hidden = i !== index; });
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      if (status && announce) status.textContent = `Screenshot ${index + 1} of ${slides.length}`;
    };
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        select(index);
        // Safari does not focus buttons on pointer activation by default.
        button.focus({ preventScroll: true });
      });
      button.addEventListener('keydown', event => {
        let next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % buttons.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + buttons.length) % buttons.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = buttons.length - 1;
        else return;
        event.preventDefault();
        select(next);
        buttons[next]?.focus();
      });
    });
    gallery.querySelectorAll<HTMLImageElement>('.gallery-image-stage img').forEach(img => {
      const failed = () => {
        if (img.parentElement?.querySelector('.image-error')) return;
        const message = document.createElement('p');
        message.className = 'image-error';
        message.textContent = `This image couldn’t load. ${img.alt}`;
        img.hidden = true;
        img.parentElement?.append(message);
      };
      img.addEventListener('error', failed, { once: true });
      if (img.complete && img.naturalWidth === 0) failed();
    });
    select(0, false);
    if (controls && slides.length > 1) controls.hidden = false;
  });
}
