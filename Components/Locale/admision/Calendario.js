"use client";

import { useState } from "react";
import { ANIO, eventos, tipos } from "@/data/calendario";
import { eventosDelDia, fechaLarga, iso, MESES, rango, semanas } from "@/lib/calendario";

const ciclos = [
  { nombre: "Ciclo 01", meses: [1, 2, 3, 4, 5, 6] },
  { nombre: "Ciclo 02", meses: [7, 8, 9, 10, 11, 12] },
];
const DIAS = [["L", "lunes"], ["M", "martes"], ["M", "miércoles"], ["J", "jueves"], ["V", "viernes"], ["S", "sábado"], ["D", "domingo"]];
// Cuando coinciden varios eventos, el día toma el color del primero de esta lista.
const PRIORIDAD = ["inicio", "examen", "reposicion", "limite", "pago", "asueto", "ordinaria", "extraordinaria"];

function Mes({ mes, activos, dia, elegir }) {
  return (
    <section aria-labelledby={`mes-${mes}`}>
      <h3 id={`mes-${mes}`} className="titulo mb-2 text-lg first-letter:uppercase">
        {MESES[mes - 1]}
      </h3>
      <table className="w-full table-fixed border-collapse">
        <thead>
          <tr>
            {DIAS.map(([letra, nombre]) => (
              <th key={nombre} scope="col" className="pb-1 text-sm font-medium text-muted">
                <span aria-hidden="true">{letra}</span>
                <span className="sr-only">{nombre}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {semanas(ANIO, mes).map((s, i) => (
            <tr key={i}>
              {s.map((d, j) => {
                if (!d) return <td key={j} />;
                const fecha = iso(ANIO, mes, d);
                const delDia = eventosDelDia(eventos, fecha).filter((e) => activos.has(e.tipo));
                if (!delDia.length) return <td key={j} className="p-0"><span className="dia text-muted">{d}</span></td>;
                const tipo = PRIORIDAD.find((t) => delDia.some((e) => e.tipo === t));
                return (
                  <td key={j} className="p-0 py-px">
                    <button
                      type="button"
                      aria-pressed={dia === fecha}
                      aria-label={`${fechaLarga(fecha)}, ${delDia.map((e) => e.titulo).join(", ")}`}
                      onClick={() => elegir(fecha)}
                      className={`dia ${tipos[tipo].clase} transition-transform duration-200 hover:z-10 hover:scale-110 aria-pressed:z-10 aria-pressed:scale-110 aria-pressed:outline aria-pressed:outline-[3px] aria-pressed:outline-offset-1 aria-pressed:outline-[var(--focus)]`}
                    >
                      {d}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function Calendario() {
  const [ciclo, setCiclo] = useState(0);
  const [activos, setActivos] = useState(() => new Set(Object.keys(tipos)));
  const [dia, setDia] = useState("2025-01-20");
  const { meses } = ciclos[ciclo];
  const delCiclo = eventos.filter((e) => meses.includes(Number(e.desde.slice(5, 7))) && activos.has(e.tipo));
  const delDia = eventosDelDia(eventos, dia).filter((e) => activos.has(e.tipo));

  const alternar = (t) =>
    setActivos((a) => {
      const n = new Set(a);
      if (n.has(t)) n.delete(t);
      else n.add(t);
      return n;
    });

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Ciclo">
        {ciclos.map((c, i) => (
          <button key={c.nombre} type="button" aria-pressed={i === ciclo} onClick={() => { setCiclo(i); setDia(i ? "2025-07-14" : "2025-01-20"); }} className="ficha text-lg">
            {c.nombre}
          </button>
        ))}
      </div>

      <fieldset className="mt-7">
        <legend className="mb-2 font-semibold">Muestra solo lo que te interesa</legend>
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          {Object.entries(tipos).map(([id, t]) => (
            <label key={id} className="inline-flex min-h-11 cursor-pointer items-center gap-2.5">
              <input type="checkbox" checked={activos.has(id)} onChange={() => alternar(id)} className="size-5 accent-[var(--action)]" />
              <span aria-hidden="true" className={`flex size-7 items-center justify-center text-sm ${t.clase}`}>
                8
              </span>
              {t.nombre}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-9 grid gap-12 xl:grid-cols-[2.4fr_1fr]">
        <div key={ciclo} className="entra grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {meses.map((m) => (
            <Mes key={m} mes={m} activos={activos} dia={dia} elegir={setDia} />
          ))}
        </div>
        <div className="xl:sticky xl:top-28 xl:self-start">
          <div role="status" className="sobre-marca min-h-52 rounded-grande bg-brand p-7 text-onbrand">
            <p className="titular text-2xl first-letter:uppercase">{fechaLarga(dia)}</p>
            <ul className="mt-4">
              {delDia.map((e) => (
                <li key={e.id} className="border-t border-white/20 py-3">
                  <span className="block font-semibold">{e.titulo}</span>
                  <span className="text-onbrand-muted">{rango(e)}</span>
                </li>
              ))}
              {!delDia.length && <li className="text-onbrand-muted">Nada marcado con los filtros que elegiste.</li>}
            </ul>
          </div>
        </div>
      </div>

      <section aria-labelledby="lista-fechas" className="mt-16">
        <h2 id="lista-fechas" className="titular text-3xl">
          Las mismas fechas en lista
        </h2>
        <ol className="mt-6 border-t-2 border-[var(--blue-800)] md:columns-2 md:gap-x-14">
          {delCiclo.map((e) => (
            <li key={e.id} className="grid break-inside-avoid grid-cols-[1.75rem_1fr] items-baseline gap-x-4 border-b border-line py-3">
              <span aria-hidden="true" className={`size-5 self-center ${tipos[e.tipo].clase}`} />
              <span>
                <span className="font-semibold">{e.titulo}</span>
                <span className="dato block text-muted">{rango(e)}</span>
              </span>
            </li>
          ))}
        </ol>
        {!delCiclo.length && <p className="mt-4 text-muted">Marca al menos un tipo de fecha para ver la lista.</p>}
      </section>
    </div>
  );
}
