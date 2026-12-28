export function initActivityAlbum(section: HTMLElement) {
  const views = section.querySelector<HTMLElement>('.pf-views')!;
  const filters = section.querySelector<HTMLElement>('.pf-filters')!;
  const controls = section.querySelector<HTMLElement>('.album-controls')!;
  const strip = controls.querySelector<HTMLElement>('.thumbnails')!;
  const thumbs = [...strip.querySelectorAll('button')];
  const articles = [...section.querySelectorAll('article')];
  const previous = controls.querySelector<HTMLButtonElement>('.arrows button:first-child')!;
  const next = controls.querySelector<HTMLButtonElement>('.arrows button:last-child')!;
  const current = controls.querySelector<HTMLElement>('[data-current]')!;
  const status = section.querySelector<HTMLElement>('[role="status"]')!;
  let selected = 0;
  let timeline = false;
  let category = 'all';

  function render() {
    section.dataset.view = timeline ? 'timeline' : 'gallery';
    views.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.view === section.dataset.view));
    });
    filters.hidden = !timeline;
    filters.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.category === category));
    });

    let year: string | undefined;
    articles.forEach((article, index) => {
      const active = index === selected;
      article.hidden = timeline ? category !== 'all' && article.dataset.category !== category : !active;
      article.toggleAttribute('data-selected', active);
      if (!active) article.querySelector('details')!.open = false;
      if (!article.hidden) {
        article.toggleAttribute('data-repeat-year', article.dataset.year === year);
        year = article.dataset.year;
      }
      thumbs[index]!.setAttribute('aria-pressed', String(active));
    });

    controls.hidden = timeline || articles.length < 2;
    if (controls.hidden) return;
    previous.disabled = selected === 0;
    next.disabled = selected === articles.length - 1;
    current.textContent = String(selected + 1).padStart(2, '0');
    controls.style.setProperty('--progress', String((selected + 1) / articles.length));
    // Keep just the strip in view when navigating long lists without scrolling the page.
    const thumb = thumbs[selected]!;
    strip.scrollLeft = thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2;
  }

  function select(index: number) {
    if (!articles[index] || selected === index) return;
    selected = index;
    render();
    status.textContent = `${index + 1} of ${articles.length}. ${articles[index].ariaLabel}`;
  }

  views.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    timeline = button.dataset.view === 'timeline';
    if (!timeline) category = 'all';
    render();
  }));
  filters.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    category = button.dataset.category!;
    if (category !== 'all' && articles[selected]?.dataset.category !== category) {
      selected = articles.findIndex(article => article.dataset.category === category);
    }
    render();
    status.textContent = `Showing ${articles.filter(article => !article.hidden).length} of ${articles.length} experiences.`;
  }));
  articles.forEach((article, index) => {
    const detail = article.querySelector('details')!;
    detail.addEventListener('toggle', () => {
      if (detail.open && !article.hidden) {
        selected = index;
        render();
      }
    });
  });

  previous.addEventListener('click', () => select(selected - 1));
  next.addEventListener('click', () => select(selected + 1));
  thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', () => select(index));
    thumb.addEventListener('keydown', event => {
      let target: number;
      switch (event.key) {
        case 'ArrowLeft': target = index - 1; break;
        case 'ArrowRight': target = index + 1; break;
        case 'Home': target = 0; break;
        case 'End': target = thumbs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      select(target);
      thumbs[target]?.focus({ preventScroll: true });
    });
  });
  render();
  views.hidden = false;
}
