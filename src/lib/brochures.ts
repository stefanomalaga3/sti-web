// Solo muestra el botón "Brochure del sector" si el PDF existe en public/brochures/.
// Así basta con subir el archivo al repositorio para que el enlace aparezca.
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export function brochureDisponible(ruta: string): boolean {
  if (!ruta) return false;
  return existsSync(join(process.cwd(), 'public', ruta));
}
