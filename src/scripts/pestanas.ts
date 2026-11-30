// Comportamiento común de pestañas: cualquier bloque con [data-pestanas]
// que contenga botones [data-indice] y paneles [data-panel].
export function iniciarPestanas() {
  document.querySelectorAll<HTMLElement>('[data-pestanas]').forEach((grupo) => {
    const botones = Array.from(grupo.querySelectorAll<HTMLButtonElement>('button[data-indice]'));
    const paneles = Array.from(grupo.querySelectorAll<HTMLElement>('[data-panel]'));
    const atributo = grupo.dataset.modo === 'tab' ? 'aria-selected' : 'aria-pressed';

    const activar = (i: number, foco = false) => {
      botones.forEach((b, j) => {
        b.setAttribute(atributo, String(j === i));
        if (atributo === 'aria-selected') b.tabIndex = j === i ? 0 : -1;
      });
      paneles.forEach((p, j) => (p.hidden = j !== i));
      if (foco) botones[i].focus();
    };

    botones.forEach((b, i) => {
      if (atributo === 'aria-selected') b.tabIndex = b.getAttribute(atributo) === 'true' ? 0 : -1;
      b.addEventListener('click', () => activar(i));
      b.addEventListener('keydown', (e) => {
        if (atributo !== 'aria-selected') return;
        if (e.key === 'ArrowRight') activar((i + 1) % botones.length, true);
        if (e.key === 'ArrowLeft') activar((i - 1 + botones.length) % botones.length, true);
      });
    });
  });
}
