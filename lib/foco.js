/**
 * Lleva el foco al control `id` cuando desaparece el que se acaba de usar, para no perder el lugar con el teclado.
 * Con el dedo no hace nada, porque abriría el teclado del teléfono, y con ratón la página se queda donde estaba.
 */
export function enfocar(evento, id, opciones) {
  if (evento.detail > 0 && window.matchMedia("(pointer: coarse)").matches) return;
  document.getElementById(id)?.focus({ preventScroll: evento.detail > 0, ...opciones });
}
