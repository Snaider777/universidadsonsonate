"use client";

import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import Foto from "@/Components/Global/Foto";
import { RECORRIDO_360 } from "@/lib/rutas";

/** El recorrido oficial pesa bastante, por eso se carga solo cuando la persona lo pide. */
export default function Recorrido360() {
  const [abierto, setAbierto] = useState(false);
  return (
    <section aria-labelledby="titulo-360" className="sobre-marca bg-brand-deep py-16 text-onbrand sm:py-24">
      <div className="caja">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <h2 id="titulo-360" className="titular text-[clamp(2rem,4.6vw,3.5rem)]">
              Camínalo en 360 grados
            </h2>
            <p className="mt-3 max-w-xl text-lg text-onbrand-muted">Es el recorrido virtual que la universidad publica en su propio sitio.</p>
          </div>
          <a href={RECORRIDO_360} className="btn btn-linea">
            Abrir en pantalla completa
            <ExternalLink aria-hidden="true" className="size-4" />
          </a>
        </div>
        <div className="relative mt-10 aspect-[4/5] overflow-hidden rounded-grande bg-brand sm:aspect-video">
          {abierto ? (
            <iframe src={RECORRIDO_360} title="Recorrido virtual 360 de la Universidad de Sonsonate" allow="fullscreen; gyroscope; accelerometer" className="absolute inset-0 size-full border-0" />
          ) : (
            <button type="button" onClick={() => setAbierto(true)} className="group absolute inset-0 size-full">
              <Foto nombre="jardin" alt="" sizes="(min-width: 1280px) 1184px, 100vw" className="size-full object-cover opacity-70 transition-transform duration-1000 ease-suave group-hover:scale-105" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="btn btn-claro h-14 px-7 text-lg">
                  <Play aria-hidden="true" className="size-5" />
                  Empezar el recorrido
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
