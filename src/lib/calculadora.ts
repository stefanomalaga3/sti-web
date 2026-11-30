// Estimación referencial de vida remanente (corrosión uniforme).
// Criterio API 510 / 570: intervalo = mitad de la vida remanente, máximo 10 años.
import { mailto } from './correo';

export type Entradas = { tPrev: string; tAct: string; yrs: string; tMin: string };
export type Estado = 'ok' | 'plan' | 'high' | 'below' | 'na';

export const ETIQUETAS: Record<Estado, string> = {
  ok: 'CONDICIÓN HOLGADA',
  plan: 'PLANIFICAR SEGUIMIENTO',
  high: 'PRIORIDAD ALTA',
  below: 'BAJO EL MÍNIMO',
  na: 'REVISE LOS DATOS',
};

const num = (v: string) => {
  const n = parseFloat(String(v).replace(',', '.'));
  return isFinite(n) ? n : NaN;
};
const fmt = (v: number, d: number) => (isFinite(v) ? v.toFixed(d) : v === Infinity ? '> 20' : '—');

export function calcular(c: Entradas) {
  const tp = num(c.tPrev), ta = num(c.tAct), yr = num(c.yrs), tm = num(c.tMin);
  const ok = isFinite(tp) && isFinite(ta) && isFinite(yr) && isFinite(tm) && yr > 0 && tp > 0;
  const cr = ok ? (tp - ta) / yr : NaN;
  let vida = NaN, prox = NaN;
  let estado: Estado = 'na';
  if (ok) {
    if (ta <= tm) { vida = 0; prox = 0; estado = 'below'; }
    else if (cr <= 0) { vida = Infinity; prox = 10; estado = 'ok'; }
    else {
      vida = (ta - tm) / cr;
      prox = Math.min(vida / 2, 10);
      estado = vida > 10 ? 'ok' : vida > 4 ? 'plan' : 'high';
    }
  }
  const margen = ok && tp > tm ? Math.max(0, Math.min(100, ((ta - tm) / (tp - tm)) * 100)) : 0;
  const cuerpo =
    'Hola, equipo comercial de STI:\n\nUtilicé la herramienta de cálculo de su sitio web con los siguientes datos:\n' +
    `- Espesor anterior: ${c.tPrev} mm\n- Espesor actual: ${c.tAct} mm\n- Años entre mediciones: ${c.yrs}\n- Espesor mínimo requerido: ${c.tMin} mm\n\n` +
    `Resultado referencial: corrosión ${fmt(cr, 2)} mm/año, vida remanente ${fmt(vida, 1)} años.\n\n` +
    'Equipo: [tipo, servicio, ubicación]\nQuisiéramos una evaluación formal.\n\nGracias.';
  return {
    corrosion: fmt(cr, 2),
    vida: fmt(vida, 1),
    proxima: fmt(prox, 1),
    estado,
    etiqueta: ETIQUETAS[estado],
    margen,
    correo: mailto('Evaluación de vida remanente – datos de la calculadora', cuerpo),
  };
}
