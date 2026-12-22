"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";
import Foto from "@/Components/Global/Foto";
import { convenios } from "@/data/convenios";

export default function ConveniosUSO() {
  const dialogo = useRef(null);
  const [actual, setActual] = useState(convenios[0]);
  const abrir = (c) => {
    setActual(c);
    dialogo.current?.showModal();
  };
  return (
    <section aria-labelledby="titulo-convenios" className="py-20 sm:py-28">
      <div className="caja">
        <h2 id="titulo-convenios" data-reveal="" className="titular max-w-3xl text-[clamp(2rem,4.6vw,3.5rem)]">
          Convenios que abren puertas
        </h2>
        <ul className="mt-12 border-b border-line">
          {convenios.map((c) => (
            <li key={c.id} data-reveal="" className="border-t border-line">
              <button type="button" onClick={() => abrir(c)} aria-haspopup="dialog" className="group grid w-full items-center gap-x-8 gap-y-2 py-5 text-left sm:grid-cols-[8rem_1.1fr_1.3fr_auto]">
                <span className="flex h-16 w-32 items-center">
                  <Foto nombre={c.logo} alt="" sizes="128px" className="max-h-16 w-auto max-w-full object-contain transition-transform duration-500 ease-suave group-hover:scale-105" />
                </span>
                <span className="titulo text-xl leading-snug group-hover:text-azul">{c.nombre}</span>
                <span className="text-muted">{c.resumen}</span>
                <span className="font-semibold text-azul underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-current">Leer</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <dialog
        ref={dialogo}
        aria-labelledby="titulo-dialogo"
        onClick={(e) => e.target === dialogo.current && dialogo.current.close()}
        className="m-auto w-[min(40rem,calc(100vw-2rem))] rounded-grande bg-surface p-0 text-ink backdrop:bg-[rgb(10_28_56/0.65)]"
      >
        <div className="entra p-7 sm:p-10">
          <div className="flex items-start justify-between gap-6">
            <Foto nombre={actual.logo} alt="" sizes="160px" className="h-20 w-auto max-w-40 object-contain" />
            <button type="button" onClick={() => dialogo.current?.close()} className="inline-flex size-11 items-center justify-center rounded-medio hover:bg-action-soft">
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Cerrar</span>
            </button>
          </div>
          <h3 id="titulo-dialogo" className="titulo mt-6 text-2xl">
            {actual.nombre}
          </h3>
          <p className="dato mt-1 text-muted">Firmado el {actual.fecha}</p>
          <p className="mt-5 text-lg">{actual.detalle}</p>
        </div>
      </dialog>
    </section>
  );
}
