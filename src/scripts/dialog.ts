import { syncArtwork } from './theme';

export function initProjectDialog() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-project-dialog]');
  const content = dialog?.querySelector<HTMLElement>('[data-dialog-content]');
  const closeButton = dialog?.querySelector<HTMLButtonElement>('[data-dialog-close]');
  const status = document.querySelector<HTMLElement>('[data-project-status]');
  if (!dialog || !content || !closeButton || typeof dialog.showModal !== 'function') return;

  const homeTitle = document.title;
  const homeUrl = location.href;
  const originalScrollRestoration = history.scrollRestoration;
  const cache = new Map<string, HTMLElement>();
  let opener: HTMLAnchorElement | null = null;
  const rail = document.querySelector<HTMLElement>('[data-project-rail]');
  let railPosition = 0;
  let scrollPosition = 0;
  let generation = 0;
  let request: AbortController | undefined;
  let closing = false;

  const hide = () => {
    if (!dialog.open) return;
    const restoreTo = scrollPosition;
    dialog.close();
    document.body.style.overflow = '';
    document.documentElement.classList.remove('modal-open');
    window.scrollTo({ top: restoreTo, behavior: 'instant' });
    rail?.scrollTo({ left: railPosition, behavior: 'instant' });
    opener?.focus({ preventScroll: true });
    // Some browsers apply history scroll restoration after the popstate handler.
    requestAnimationFrame(() => {
      if (dialog.open) return;
      rail?.scrollTo({ left: railPosition, behavior: 'instant' });
      window.scrollTo({ top: restoreTo, behavior: 'instant' });
    });
    document.title = homeTitle;
    content.replaceChildren();
    closing = false;
  };

  const show = (detail: HTMLElement, homeScroll: number, railScroll: number) => {
    history.scrollRestoration = 'manual';
    content.replaceChildren(detail.cloneNode(true));
    syncArtwork(content);

    if (!dialog.open) {
      scrollPosition = homeScroll;
      railPosition = railScroll;
      // Keep the document in normal flow so WebKit does not record a temporary
      // zero scroll position while focus and history entries are changing.
      document.body.style.overflow = 'hidden';
      document.documentElement.classList.add('modal-open');
      dialog.showModal();
    }
    content.scrollTop = 0;
    closeButton.focus({ preventScroll: true });
    document.title = `${detail.dataset.title} — Sai Keerthan`;
  };

  async function load(url: string, push: boolean, link?: HTMLAnchorElement) {
    const current = ++generation;
    request?.abort();
    request = new AbortController();
    const timeout = window.setTimeout(() => request?.abort(), 8000);
    if (status) status.textContent = 'Opening project…';
    link?.setAttribute('aria-busy', 'true');
    try {
      let detail = cache.get(url);
      if (!detail) {
        const response = await fetch(url, { signal: request.signal });
        if (!response.ok) throw new Error('Project request failed');
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        const found = page.querySelector<HTMLTemplateElement>('[data-project-preview]')?.content.querySelector<HTMLElement>('article');
        if (!found) throw new Error('Project content missing');
        detail = found;
        cache.set(url, detail);
      }
      if (current !== generation) return;
      if (link) opener = link;
      // Forward traversal can change scrollY before popstate. Keep the original
      // homepage position in the entry rather than sampling that transient value.
      const homeScroll = !push && Number.isFinite(history.state?.homeScroll)
        ? Number(history.state.homeScroll)
        : window.scrollY;
      const railScroll = !push && Number.isFinite(history.state?.railScroll)
        ? Number(history.state.railScroll)
        : rail?.scrollLeft ?? 0;
      if (push) {
        history.scrollRestoration = 'manual';
        history.pushState({ portfolioDialog: true, projectUrl: url, homeScroll, railScroll }, '', url);
      }
      show(detail, homeScroll, railScroll);
    } catch {
      // Preserve normal links if fetching, parsing, or enhancement fails.
      if (current === generation) window.location.assign(url);
    } finally {
      clearTimeout(timeout);
      link?.removeAttribute('aria-busy');
      if (current === generation && status) status.textContent = '';
    }
  }

  document.querySelectorAll<HTMLAnchorElement>('[data-project-link]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      void load(link.href, true, link);
    });
  });

  // Keep the homepage entry manual across Back/Forward to a dialog. Restoring
  // 'auto' on close lets a later traversal overwrite our saved position.
  // Return control to the browser when the visitor follows an ordinary link.
  document.addEventListener('click', event => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!dialog.open && link && !link.hasAttribute('data-project-link')) {
      history.scrollRestoration = originalScrollRestoration;
    }
  });
  window.addEventListener('pagehide', () => {
    history.scrollRestoration = originalScrollRestoration;
  });

  const close = () => {
    if (closing) return;
    closing = true;
    if (history.state?.portfolioDialog) history.back();
    else hide();
  };
  closeButton.addEventListener('click', close);
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const focusable = [...dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  });
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  // The preview borrows the project's URL. A fragment link must load the real
  // project document before the browser can scroll to that section.
  dialog.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (link?.hash && link.origin === location.origin && link.pathname === location.pathname && !link.target) {
      event.preventDefault();
      const destination = link.href;
      history.replaceState(null, '', homeUrl);
      location.replace(destination);
    }
  });
  let pointerStartedOnBackdrop = false;
  dialog.addEventListener('pointerdown', event => { pointerStartedOnBackdrop = event.target === dialog; });
  dialog.addEventListener('click', event => {
    if (event.target === dialog && pointerStartedOnBackdrop) close();
  });
  window.addEventListener('popstate', event => {
    ++generation;
    request?.abort();
    if (event.state?.portfolioDialog && typeof event.state.projectUrl === 'string') {
      closing = false;
      void load(event.state.projectUrl, false);
    } else hide();
  });
}
