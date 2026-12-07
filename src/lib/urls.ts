/** Join a site-local path to Astro's deployment mount, including a Pages repository prefix. */
export function sitePath(path = '') {
  return import.meta.env.BASE_URL.replace(/\/?$/, '/') + path.replace(/^\/+/, '');
}
