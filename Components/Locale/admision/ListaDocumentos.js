"use client";

import { useEffect, useState } from "react";
import { Check, Printer, RotateCcw } from "lucide-react";
import { documentos } from "@/data/institucion";
import { enfocar } from "@/lib/foco";

const CLAVE = "uso-documentos";

/** Lista de documentos. El avance queda guardado solo en este navegador. */
export default function ListaDocumentos() {
  const [listos, setListos] = useState([]);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    try {
      const guardado = JSON.parse(localStorage.getItem(CLAVE) ?? "[]");
      if (Array.isArray(guardado)) setListos(guardado.filter((id) => documentos.some((d) => d.id === id)));
    } catch {
      // Sin almacenamiento disponible la lista funciona igual, solo que no recuerda el avance.
    }
    setCargado(true);
  }, []);
  useEffect(() => {
    if (!cargado) return;
    try {
      localStorage.setItem(CLAVE, JSON.stringify(listos));
    } catch {
      // Igual que arriba.
    }
  }, [listos, cargado]);

  const alternar = (id) => setListos((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  const completo = listos.length === documentos.length;

  return (
    <div className="rounded-grande bg-sunken p-6 sm:p-9">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="titular min-w-0 text-3xl">Tus documentos</h2>
        <p role="status" className="dato text-lg">
          {completo ? "Todo listo" : `${listos.length} de ${documentos.length} listos`}
        </p>
      </div>
      <div aria-hidden="true" className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--gray-200)]">
        <div className="h-full origin-left rounded-full bg-verde transition-transform duration-500 ease-suave" style={{ transform: `scaleX(${listos.length / documentos.length})` }} />
      </div>
      <ul className="mt-6">
        {documentos.map((d) => {
          const listo = listos.includes(d.id);
          return (
            <li key={d.id} className="border-t border-line-strong/40">
              <label className="group flex min-h-16 cursor-pointer items-center gap-4 py-4">
                <input id={`documento-${d.id}`} type="checkbox" checked={listo} onChange={() => alternar(d.id)} className="peer sr-only" />
                <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-medio border-2 border-line-strong bg-surface text-white transition-colors [print-color-adjust:exact] peer-checked:border-[var(--green-600)] peer-checked:bg-verde peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus)]">
                  {listo && <Check className="size-5" strokeWidth={3} />}
                </span>
                <span className={`text-lg transition-colors ${listo ? "text-muted" : ""}`}>{d.texto}</span>
              </label>
            </li>
          );
        })}
      </ul>
      <div className="no-imprimir mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={() => window.print()} className="btn btn-borde">
          <Printer aria-hidden="true" className="size-5" />
          Imprimir la lista
        </button>
        {listos.length > 0 && (
          <button type="button" onClick={(e) => { setListos([]); enfocar(e, `documento-${documentos[0].id}`); }} className="btn btn-borde">
            <RotateCcw aria-hidden="true" className="size-5" />
            Empezar de nuevo
          </button>
        )}
      </div>
    </div>
  );
}
