export function initProjectGallery(section: HTMLElement) {
  const rail = section.querySelector<HTMLElement>('[data-project-rail]')!;
  const views = section.querySelector<HTMLElement>('.pf-views')!;
  const filters = section.querySelector<HTMLElement>('.pf-filters')!;
  const status = section.querySelector<HTMLElement>('[data-result-count]')!;
  const controls = section.querySelector<HTMLElement>('.pf-rail-controls')!;
  const prev = controls.querySelector('button:first-child') as HTMLButtonElement;
  const next = controls.querySelector('button:last-child') as HTMLButtonElement;
  const cards = Array.from(rail.querySelectorAll('a'));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = cards;
  let carouselLeft = 0;

  function updateControls() {
    const end = rail.scrollWidth - rail.clientWidth;
    controls.hidden = rail.dataset.view === 'grid' || end <= 2;
    prev.disabled = rail.scrollLeft <= 2;
    next.disabled = rail.scrollLeft >= end - 2;
  }

  function offsets() {
    const start = visible[0]?.getBoundingClientRect().left ?? 0;
    const end = rail.scrollWidth - rail.clientWidth;
    return visible.map(card => Math.min(end, card.getBoundingClientRect().left - start));
  }

  function scrollToCard(left: number | undefined) {
    if (left !== undefined) rail.scrollTo({ left, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
  }

  next.addEventListener('click', () => scrollToCard(offsets().find(x => x > rail.scrollLeft + 3)));
  prev.addEventListener('click', () => scrollToCard(offsets().reverse().find(x => x < rail.scrollLeft - 3)));
  rail.addEventListener('keydown', event => {
    if (rail.dataset.view === 'grid' || !(event.target instanceof HTMLAnchorElement)) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const index = visible.indexOf(event.target) + (event.key === 'ArrowLeft' ? -1 : 1);
    visible[index]?.focus({ preventScroll: true });
    scrollToCard(offsets()[index]);
  });

  function refresh() {
    rail.scrollTo({ left: rail.dataset.view === 'grid' ? 0 : carouselLeft, behavior: 'instant' });
    updateControls();
    if (!reduceMotion.matches) {
      rail.animate([{ opacity: 0.45, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }],
        { duration: 200, easing: 'ease-out' });
    }
  }

  function enableGroup(group: HTMLElement, onChange: (button: HTMLButtonElement) => void) {
    const buttons = group.querySelectorAll('button');
    buttons.forEach(button => button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      buttons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
      onChange(button);
      refresh();
    }));
    group.hidden = false;
  }

  enableGroup(views, button => {
    if (rail.dataset.view === 'carousel') carouselLeft = rail.scrollLeft;
    rail.dataset.view = button.dataset.viewOption;
  });

  enableGroup(filters, button => {
    const topic = button.dataset.filter!;
    visible = cards.filter(card => {
      card.hidden = topic !== 'all' && !card.dataset.topics!.split(' ').includes(topic);
      return !card.hidden;
    });
    carouselLeft = 0;
    status.textContent = `Showing ${visible.length} of ${cards.length} projects.`;
  });

  rail.addEventListener('scroll', updateControls, { passive: true });
  new ResizeObserver(updateControls).observe(rail);
  updateControls();
}
