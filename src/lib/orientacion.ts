// Arma el alcance recomendado según industria, equipo y condición.
import datos from '../data/orientacion.json';
import { mailto } from './correo';

export type Seleccion = { industria: string; equipo: string; condicion: string };

export function recomendar(s: Seleccion) {
  const I = datos.industrias.find((x) => x.id === s.industria) ?? datos.industrias[0];
  const E = datos.equipos.find((x) => x.id === s.equipo) ?? datos.equipos[0];
  const C = datos.condiciones.find((x) => x.id === s.condicion) ?? datos.condiciones[0];
  const tecnicas = C.tecnicaExtra && !E.tecnicas.includes(C.tecnicaExtra) ? [...E.tecnicas, C.tecnicaExtra] : E.tecnicas;
  const titulo = `${C.label} en ${E.nombre}${I.id === 'otra' ? '' : ' · ' + I.label}`;
  const cuerpo =
    'Hola, equipo comercial de STI:\n\nUtilicé la orientación técnica de su sitio web:\n' +
    `- Industria: ${I.label}\n- Equipo: ${E.label}\n- Preocupación: ${C.label}\n\n` +
    `Recomendación: ${tecnicas.join(', ')} + ${C.estudio} (${E.norma}).\n\n` +
    'Datos del equipo: [descripción, ubicación, plazos]\n\nGracias.';
  return {
    titulo,
    tecnicas,
    estudio: C.estudio,
    norma: E.norma,
    entregable: C.entregable,
    nota: I.nota,
    brochure: I.brochure,
    correo: mailto(`Propuesta – ${titulo}`, cuerpo),
  };
}
