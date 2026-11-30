// Estado compartido mínimo entre secciones (p. ej., la orientación técnica
// elegida se incluye en el correo del formulario de contacto).
const valores = new Map<string, string>();

export function publicar(clave: string, valor: string) {
  valores.set(clave, valor);
  document.dispatchEvent(new CustomEvent(`sti:${clave}`, { detail: valor }));
}

export function leer(clave: string): string | undefined {
  return valores.get(clave);
}

export function escuchar(clave: string, fn: (valor: string) => void) {
  document.addEventListener(`sti:${clave}`, (e) => fn((e as CustomEvent<string>).detail));
}
