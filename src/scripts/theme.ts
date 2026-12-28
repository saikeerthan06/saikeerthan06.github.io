const key = 'sai.theme';

// The #dark target selects the SVG palette even when the device uses light mode.
export function syncArtwork(root: ParentNode) {
  const dark = document.documentElement.dataset.theme === 'dark';
  root.querySelectorAll<HTMLImageElement | HTMLAnchorElement>('[data-theme-svg]').forEach(item => {
    const attr = item instanceof HTMLImageElement ? 'src' : 'href';
    const url = item.getAttribute(attr)!;
    // WebKit can reuse the painted light image if only the fragment changes.
    const base = url.replace(/[?&]theme=dark#dark$/, '');
    const themed = dark ? base + (base.includes('?') ? '&' : '?') + 'theme=dark#dark' : base;
    if (themed !== url) item.setAttribute(attr, themed);
  });
}

export function initTheme(toggle: HTMLButtonElement) {
  const root = document.documentElement;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!;
  function apply(dark: boolean) {
    root.dataset.theme = dark ? 'dark' : 'light';
    meta.content = dark ? '#15171c' : '#f1eddf';
    toggle.setAttribute('aria-checked', String(dark));
    toggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    syncArtwork(document);
  }
  apply(root.dataset.theme === 'dark');
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    apply(root.dataset.theme !== 'dark');
    try { localStorage.setItem(key, root.dataset.theme!); }
    catch { /* The switch still works for the current page. */ }
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(event.newValue === 'dark');
  });
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    try { apply(localStorage.getItem(key) === 'dark'); }
    catch { /* Keep the restored page's setting. */ }
  });
}
