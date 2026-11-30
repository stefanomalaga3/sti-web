// Antepone la ruta base del sitio a un archivo de public/ o a una página.
// En sti.net.pe la base es "/"; en la vista previa de GitHub Pages es "/sti-web/".
export function ruta(p: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return p.startsWith('/') ? base + p : p;
}

/** Ruta actual sin la base, para marcar el menú activo. */
export function sinBase(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base && pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname;
}
