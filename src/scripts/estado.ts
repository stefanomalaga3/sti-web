// Estado compartido mínimo entre secciones y páginas (p. ej., la orientación
// técnica elegida se incluye en el formulario de contacto). Se guarda en la
// sesión del navegador para que siga disponible al pasar a /contacto/.
const valores = new Map<string, string>();
const clave = (k: string) => `sti:${k}`;

export function publicar(k: string, valor: string) {
  valores.set(k, valor);
  try { sessionStorage.setItem(clave(k), valor); } catch { /* sin almacenamiento */ }
  document.dispatchEvent(new CustomEvent(clave(k), { detail: valor }));
}

export function leer(k: string): string | undefined {
  if (valores.has(k)) return valores.get(k);
  try { return sessionStorage.getItem(clave(k)) ?? undefined; } catch { return undefined; }
}

export function escuchar(k: string, fn: (valor: string) => void) {
  document.addEventListener(clave(k), (e) => fn((e as CustomEvent<string>).detail));
}
