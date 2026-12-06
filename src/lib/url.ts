// Prefix a site path with the configured base (works for any `base` in astro.config.mjs).
export function url(path: string = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean === '/' ? '/' : clean}`;
}

export function slugTag(tag: string): string {
  return tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function formatDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}
