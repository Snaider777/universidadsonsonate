"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { notaNecesaria } from "@/lib/costos";
import { enfocar } from "@/lib/foco";

const leer = (t) => {
  const n = Number(t.replace(",", "."));
  return t.trim() === "" || Number.isNaN(n) || n < 0 || n > 10 ? null : n;
};

export default function CalculadoraNota() {
  const [notas, setNotas] = useState(["7.0", "5.5", ""]);
  const r = notaNecesaria(notas.map(leer));
  const cambiar = (i, v) => setNotas((n) => n.map((x, j) => (j === i ? v : x)));

  let mensaje = "Escribe al menos una nota entre 0 y 10.";
  if (r?.aprobada) mensaje = "Con esa nota de presentación ya apruebas la materia, aunque el final también cuenta para tu promedio.";
  else if (r?.alcanza) mensaje = "Es la nota mínima que necesitas en el examen final para aprobar con 6.0.";
  else if (r?.reposicion) mensaje = "Ni con 10 en el final se llega a 6.0. Todavía puedes pedir el examen de reposición.";
  else if (r) mensaje = "Con menos de 2.0 de presentación no hay derecho a examen de reposición.";

  return (
    <div className="grid overflow-hidden rounded-grande border border-line lg:grid-cols-[1.25fr_1fr]">
      <div className="p-6 sm:p-9">
        <h3 className="titulo text-xl">Tus notas del 60%</h3>
        <p className="mt-1 text-muted">Parciales, tareas y trabajos. Se promedian con el mismo peso.</p>
        <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {notas.map((n, i) => {
            const mal = n.trim() !== "" && leer(n) === null;
            return (
              <li key={i}>
                <label htmlFor={`nota-${i}`} className="mb-1 block font-medium">
                  Nota {i + 1}
                </label>
                <div className="relative">
                  <input id={`nota-${i}`} inputMode="decimal" value={n} onChange={(e) => cambiar(i, e.target.value)} aria-invalid={mal} aria-describedby={mal ? `error-${i}` : undefined} className="campo dato pr-12 text-lg aria-[invalid=true]:border-[var(--danger)]" />
                  {notas.length > 1 && (
                    <button type="button" aria-label={`Quitar la nota ${i + 1}`} onClick={(e) => { setNotas((l) => l.filter((_, j) => j !== i)); enfocar(e, `nota-${Math.max(0, i - 1)}`); }} className="absolute right-0 top-0 inline-flex size-12 items-center justify-center text-muted hover:text-danger">
                      <X aria-hidden="true" className="size-4" />
                    </button>
                  )}
                </div>
                {mal && (
                  <p id={`error-${i}`} className="mt-1 text-sm text-danger">
                    Usa un número de 0 a 10
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        {notas.length < 9 && (
          <button type="button" onClick={() => setNotas((l) => [...l, ""])} className="btn btn-borde mt-5">
            <Plus aria-hidden="true" className="size-5" />
            Agregar nota
          </button>
        )}
      </div>
      <div className="sobre-marca bg-brand p-6 text-onbrand sm:p-9">
        <h3 className="titulo text-lg text-onbrand-muted">Necesitas en el final</h3>
        <div role="status">
          <p className="titular text-[clamp(3.5rem,8vw,5.5rem)]">{!r ? "0 a 10" : r.alcanza ? r.necesita.toFixed(2) : "Más de 10"}</p>
          <p className="mt-3 text-lg">{mensaje}</p>
          {r && <p className="dato mt-6 border-t border-white/20 pt-4 text-onbrand-muted">Tu presentación hasta ahora es {r.presentacion.toFixed(2)}</p>}
        </div>
      </div>
    </div>
  );
}
