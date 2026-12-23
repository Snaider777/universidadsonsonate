import assert from "node:assert/strict";
import { test } from "node:test";
import { calcularCiclo, notaNecesaria, redondearNota } from "../lib/costos.js";
import { eventosDelDia, rango, semanas, fechaLarga } from "../lib/calendario.js";
import { buscarCarreras } from "../lib/texto.js";
import { carreras, carreraPorSlug, casoDe } from "../data/carreras.js";
import { facultades } from "../data/facultades.js";
import { eventos, tipos } from "../data/calendario.js";

test("ciclo normal de pregrado", () => {
  const r = calcularCiclo({});
  assert.equal(r.cuotas, 360);
  assert.equal(r.total, 430);
  assert.equal(r.primerPago, 130);
});

test("nuevo ingreso en Educación Física con dos laboratorios", () => {
  const r = calcularCiclo({ ingreso: true, area: "educacionFisica", laboratorios: 2 });
  assert.equal(r.ingresoTotal, 125);
  assert.equal(r.total, 430 + 60 + 125);
});

test("una sola materia y maestría", () => {
  assert.equal(calcularCiclo({ unaMateria: true }).cuotas, 270);
  assert.equal(calcularCiclo({ nivel: "maestria", ingreso: true }).total, 820);
});

test("nota del final según el reglamento", () => {
  assert.equal(notaNecesaria([]), null);
  const r = notaNecesaria([6, 6]);
  assert.equal(r.necesita, 5.88);
  assert.equal(redondearNota(6 * 0.6 + r.necesita * 0.4), 6);
  assert.ok(redondearNota(6 * 0.6 + (r.necesita - 0.02) * 0.4) < 6);
  assert.equal(notaNecesaria([3, 3]).alcanza, false);
  assert.equal(notaNecesaria([1.5]).reposicion, false);
  assert.equal(notaNecesaria([10, 10]).aprobada, true);
});

test("el calendario de 2025 cuadra con los días de la semana", () => {
  assert.equal(fechaLarga("2025-01-20"), "lunes 20 de enero");
  assert.equal(fechaLarga("2025-07-14"), "lunes 14 de julio");
  assert.deepEqual(semanas(2025, 1)[0], [null, null, 1, 2, 3, 4, 5]);
  assert.equal(semanas(2025, 6).flat().filter(Boolean).length, 30);
  assert.equal(eventosDelDia(eventos, "2025-01-20").length, 2);
  assert.equal(rango({ desde: "2025-01-20", hasta: "2025-02-08" }), "Del 20 de enero al 8 de febrero");
  for (const e of eventos) {
    assert.ok(tipos[e.tipo], e.titulo);
    assert.ok(e.desde <= e.hasta, e.titulo);
  }
});

test("17 carreras con datos completos y sin repetir", () => {
  assert.equal(carreras.length, 17);
  assert.equal(new Set(carreras.map((c) => c.slug)).size, 17);
  for (const c of carreras) {
    assert.ok(facultades.some((f) => f.id === c.facultad), c.slug);
    assert.equal(c.ciclos, c.anios * 2, c.slug);
    assert.equal(c.haras.length, 4, c.slug);
  }
});

test("cada carrera abre la calculadora en su propio caso", () => {
  assert.equal(casoDe(carreraPorSlug("maestria-en-neuropsicologia-del-aprendizaje")), "?nivel=maestria");
  assert.equal(casoDe(carreraPorSlug("licenciatura-en-educacion-fisica")), "?area=educacionFisica");
  assert.equal(casoDe(carreraPorSlug("licenciatura-en-matematica")), "?area=educacion");
  assert.equal(casoDe(carreraPorSlug("ingenieria-electrica")), "");
});

test("la búsqueda ignora tildes y entiende palabras de uso común", () => {
  assert.equal(buscarCarreras(carreras, "abogado")[0].slug, "licenciatura-en-ciencias-juridicas");
  assert.equal(buscarCarreras(carreras, "PSICOLOGIA")[0].slug, "licenciatura-en-psicologia");
  assert.ok(buscarCarreras(carreras, "maestro").length >= 5);
  assert.equal(buscarCarreras(carreras, "astronauta").length, 0);
  assert.equal(buscarCarreras(carreras, "  ").length, 17);
});
