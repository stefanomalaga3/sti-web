// Enlaces mailto hacia el Área Comercial de STI.
import sitio from '../data/sitio.json';

export const CORREO = sitio.correo;

export function mailto(asunto: string, cuerpo = ''): string {
  const enc = encodeURIComponent;
  return `mailto:${CORREO}?subject=${enc(asunto)}${cuerpo ? `&body=${enc(cuerpo)}` : ''}`;
}

/** Cuerpo estándar para pedir información sobre un servicio o técnica. */
export function consulta(tema: string): string {
  return `Hola, equipo comercial de STI:\n\nQuisiéramos información sobre ${tema}.\n\n[describa el equipo, la situación y los plazos]\n\nGracias.`;
}
