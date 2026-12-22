/** Cálculo del costo de un ciclo con los aranceles 2025. Las cuotas son 6 por ciclo. */
export const CUOTAS = 6;
const LABORATORIO = 30;
const pregrado = { matricula: 65, cuota: 60, cuotaUnaMateria: 45, seguro: 5 };
const maestria = { matricula: 100, cuota: 120 };

export function calcularCiclo({ nivel = "pregrado", ingreso = false, area = "general", unaMateria = false, laboratorios = 0 }) {
  const lineas = [];
  let cuota;
  if (nivel === "maestria") {
    cuota = maestria.cuota;
    lineas.push(["Matrícula", maestria.matricula]);
  } else {
    cuota = unaMateria ? pregrado.cuotaUnaMateria : pregrado.cuota;
    lineas.push(["Matrícula", pregrado.matricula], ["Seguro de accidentes", pregrado.seguro]);
    if (laboratorios > 0) {
      lineas.push([`Laboratorios, ${laboratorios} ${laboratorios === 1 ? "materia" : "materias"}`, laboratorios * LABORATORIO]);
    }
  }
  const unaVez = [];
  if (ingreso && nivel !== "maestria") {
    unaVez.push(["Curso preuniversitario", 30]);
    if (area !== "general") unaVez.push(["Curso propedéutico", 60], ["Prueba psicológica", 10]);
    if (area === "educacionFisica") unaVez.push(["Prueba física", 25]);
  }
  const suma = (l) => l.reduce((t, [, v]) => t + v, 0);
  const cargos = suma(lineas);
  const ingresoTotal = suma(unaVez);
  return {
    lineas,
    unaVez,
    cuota,
    cuotas: cuota * CUOTAS,
    primerPago: cargos + cuota,
    ingresoTotal,
    total: cargos + cuota * CUOTAS + ingresoTotal,
  };
}

/** Redondeo del artículo 11. La décima sube cuando la centésima es 5 o más. */
export const redondearNota = (n) => Math.floor(n * 10 + 0.5 + 1e-9) / 10;

/**
 * Nota mínima del examen final para aprobar con 6.0. La presentación vale 60% y el final 40% (artículo 8).
 * Con menos de 2.0 de presentación no hay derecho a examen de reposición.
 */
export function notaNecesaria(notas, minima = 6) {
  const validas = notas.filter((n) => typeof n === "number" && !Number.isNaN(n));
  if (!validas.length) return null;
  const presentacion = validas.reduce((a, b) => a + b, 0) / validas.length;
  const falta = (minima - 0.05 - presentacion * 0.6) / 0.4;
  const necesita = Math.max(0, Math.ceil(falta * 100 - 1e-6) / 100);
  return {
    presentacion,
    necesita,
    alcanza: necesita <= 10,
    reposicion: presentacion >= 2,
    aprobada: necesita === 0,
  };
}
