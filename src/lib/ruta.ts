// Antepone la ruta base del sitio a un archivo de public/.
// En sti.net.pe la base es "/"; en la vista previa de GitHub Pages es "/sti-web/".
export function ruta(p: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return p.startsWith('/') ? base + p : p;
}
