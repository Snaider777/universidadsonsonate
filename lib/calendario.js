const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
export const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

const partes = (iso) => iso.split("-").map(Number);
export const iso = (a, m, d) => `${a}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

/** Semanas de un mes, de lunes a domingo, con null en los espacios vacíos. */
export function semanas(anio, mes) {
  const primero = (new Date(Date.UTC(anio, mes - 1, 1)).getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(anio, mes, 0)).getUTCDate();
  const celdas = [...Array(primero).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];
  while (celdas.length % 7) celdas.push(null);
  return Array.from({ length: celdas.length / 7 }, (_, i) => celdas.slice(i * 7, i * 7 + 7));
}

export const eventosDelDia = (eventos, fecha) => eventos.filter((e) => e.desde <= fecha && fecha <= e.hasta);

export function fechaLarga(fecha) {
  const [a, m, d] = partes(fecha);
  return `${DIAS[new Date(Date.UTC(a, m - 1, d)).getUTCDay()]} ${d} de ${MESES[m - 1]}`;
}

export function rango({ desde, hasta }) {
  const [, m1, d1] = partes(desde);
  const [, m2, d2] = partes(hasta);
  if (desde === hasta) return `${d1} de ${MESES[m1 - 1]}`;
  if (m1 === m2) return `Del ${d1} al ${d2} de ${MESES[m1 - 1]}`;
  return `Del ${d1} de ${MESES[m1 - 1]} al ${d2} de ${MESES[m2 - 1]}`;
}
