"use client";

import { useLayoutEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { calcularCiclo, CUOTAS } from "@/lib/costos";

const areas = [
  ["general", "Cualquier otra carrera"],
  ["educacion", "Carreras de Educación"],
  ["educacionFisica", "Educación Física"],
];

function Radios({ titulo, nombre, valor, opciones, cambiar }) {
  return (
    <fieldset className="border-t border-line pt-6 first:border-t-0 first:pt-0">
      <legend className="titulo float-left mb-3 w-full text-lg">{titulo}</legend>
      <div className="clear-both flex flex-wrap gap-2">
        {opciones.map(([v, texto]) => (
          <label key={String(v)} className="ficha cursor-pointer">
            <input type="radio" name={nombre} checked={valor === v} onChange={() => cambiar(v)} className="sr-only" />
            {texto}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Calculadora() {
  const [nivel, setNivel] = useState("pregrado");
  const [ingreso, setIngreso] = useState(true);
  const [area, setArea] = useState("general");
  const [unaMateria, setUnaMateria] = useState(false);
  const [laboratorios, setLaboratorios] = useState(1);
  const pregrado = nivel === "pregrado";
  const maximo = unaMateria ? 1 : 5;

  // La ficha de cada carrera enlaza aquí con su nivel o su área.
  useLayoutEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("nivel") === "maestria") setNivel("maestria");
    if (areas.some(([id]) => id === q.get("area"))) setArea(q.get("area"));
  }, []);

  const r = calcularCiclo({ nivel, ingreso, area, unaMateria, laboratorios });
  const lineas = [...r.unaVez.map(([n, v]) => [`${n}, un solo pago`, v]), ...r.lineas, [`${CUOTAS} cuotas de $${r.cuota}`, r.cuotas]];

  return (
    <div className="grid overflow-hidden rounded-grande border border-line lg:grid-cols-[1.25fr_1fr]">
      <form className="grid content-start gap-6 p-6 sm:p-9" onSubmit={(e) => e.preventDefault()}>
        <Radios titulo="¿Qué vas a estudiar?" nombre="nivel" valor={nivel} cambiar={setNivel} opciones={[["pregrado", "Una carrera"], ["maestria", "Una maestría"]]} />
        {pregrado && (
          <>
            <Radios titulo="¿Es tu primer ciclo en la USO?" nombre="ingreso" valor={ingreso} cambiar={setIngreso} opciones={[[true, "Sí, soy de nuevo ingreso"], [false, "No, ya estudio aquí"]]} />
            {ingreso && <Radios titulo="¿En qué área?" nombre="area" valor={area} cambiar={setArea} opciones={areas} />}
            <Radios titulo="¿Cuántas materias llevarás?" nombre="materias" valor={unaMateria} cambiar={(v) => { setUnaMateria(v); if (v) setLaboratorios((l) => Math.min(l, 1)); }} opciones={[[false, "Dos o más"], [true, "Solo una"]]} />
            <div role="group" aria-labelledby="etiqueta-laboratorios" className="border-t border-line pt-6">
              <p id="etiqueta-laboratorios" className="titulo text-lg">
                Materias con laboratorio
              </p>
              <div className="mt-3 flex items-center gap-3">
                <button type="button" aria-label="Quitar un laboratorio" aria-disabled={laboratorios === 0} onClick={() => setLaboratorios((l) => Math.max(0, l - 1))} className="btn btn-borde size-11 px-0">
                  <Minus aria-hidden="true" className="size-5" />
                </button>
                <output aria-live="polite" className="titular w-10 text-center text-2xl">{laboratorios}</output>
                <button type="button" aria-label="Agregar un laboratorio" aria-disabled={laboratorios === maximo} onClick={() => setLaboratorios((l) => Math.min(maximo, l + 1))} className="btn btn-borde size-11 px-0">
                  <Plus aria-hidden="true" className="size-5" />
                </button>
              </div>
            </div>
          </>
        )}
      </form>
      <div className="sobre-marca flex flex-col bg-brand p-6 text-onbrand sm:p-9">
        <h3 className="titulo text-lg text-onbrand-muted">Total del ciclo</h3>
        <p role="status" className="titular text-[clamp(3.5rem,8vw,5.5rem)]">
          <span key={r.total} className="entra inline-block">${r.total}</span>
        </p>
        <dl className="mt-6 flex-1">
          {lineas.map(([n, v]) => (
            <div key={n} className="flex justify-between gap-6 border-t border-white/20 py-2.5">
              <dt className="text-onbrand-muted">{n}</dt>
              <dd className="dato font-semibold">${v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 rounded-medio bg-white/10 p-4">
          Al inscribir pagas <strong className="dato">${r.primerPago}</strong>, que ya incluye la primera cuota.
          {r.ingresoTotal > 0 && (
            <>
              {" "}Antes de eso, los <strong className="dato">${r.ingresoTotal}</strong> de los cursos y pruebas de ingreso.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
