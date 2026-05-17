/** Rutas con prefijo de PUBLIC_URL (GitHub Pages: /yaco-adventure) */
export function publicUrl(path = '') {
  const base = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
  if (!path) return base || '';
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!base) return normalized;
  if (base.startsWith('http')) return `${base}${normalized}`;
  return `${base}${normalized}`;
}

/** Basename para React Router en producción (subruta del repo) */
export function getRouterBasename() {
  const base = process.env.PUBLIC_URL || '';
  if (!base) return undefined;
  if (base.startsWith('http')) {
    try {
      const pathname = new URL(base).pathname.replace(/\/$/, '');
      return pathname || undefined;
    } catch {
      return undefined;
    }
  }
  const clean = base.replace(/\/$/, '');
  return clean || undefined;
}
