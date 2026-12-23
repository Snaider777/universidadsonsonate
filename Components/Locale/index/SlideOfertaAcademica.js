"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { carrerasDe } from "@/data/carreras";
import { facultades } from "@/data/facultades";

const suave = [0.16, 1, 0.3, 1];

/** Pestañas por facultad. Flechas para moverse, como en cualquier lista de pestañas. */
export default function SlideOfertaAcademica() {
  const [activa, setActiva] = useState(0);
  const botones = useRef([]);
  const f = facultades[activa];
  const lista = carrerasDe(f.id);

  function teclas(e) {
    const pasos = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let i = null;
    if (e.key in pasos) i = (activa + pasos[e.key] + facultades.length) % facultades.length;
    if (e.key === "Home") i = 0;
    if (e.key === "End") i = facultades.length - 1;
    if (i === null) return;
    e.preventDefault();
    setActiva(i);
    botones.current[i]?.focus();
  }

  return (
    <section aria-labelledby="titulo-oferta" className="bg-[var(--blue-50)] py-20 sm:py-28">
      <div className="caja">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 id="titulo-oferta" data-reveal="" className="titular max-w-2xl text-[clamp(2rem,4.6vw,3.5rem)]">
            Encuentra tu carrera por facultad
          </h2>
          <Link href="/ofertaAcademica" className="btn btn-borde">
            Ver y comparar las 17
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
          <div role="tablist" aria-label="Facultades" aria-orientation="vertical" onKeyDown={teclas} className="border-t border-[var(--blue-200)]">
            {facultades.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => {
                  botones.current[i] = el;
                }}
                id={`pestana-${x.id}`}
                role="tab"
                type="button"
                aria-selected={i === activa}
                aria-controls="panel-facultad"
                tabIndex={i === activa ? 0 : -1}
                onClick={() => setActiva(i)}
                className="group relative flex w-full items-baseline justify-between gap-4 border-b border-[var(--blue-200)] py-4 pr-2 text-left transition-[color,padding] duration-300 ease-suave aria-selected:pl-5 aria-selected:text-azul"
              >
                {i === activa && <motion.span layoutId="marca-facultad" transition={{ duration: 0.45, ease: suave }} className="absolute inset-y-2 left-0 w-1.5 rounded-full bg-verde" />}
                <span className="titulo min-w-0 text-xl sm:text-2xl">{x.nombre}</span>
                <span className="dato whitespace-nowrap text-muted">
                  {carrerasDe(x.id).length} {carrerasDe(x.id).length === 1 ? "carrera" : "carreras"}
                </span>
              </button>
            ))}
          </div>

          <div id="panel-facultad" role="tabpanel" aria-labelledby={`pestana-${f.id}`} className="sobre-marca min-h-[31rem] overflow-hidden rounded-grande bg-brand p-7 text-onbrand sm:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={f.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16, transition: { duration: 0.14 } }} transition={{ duration: 0.4, ease: suave }}>
                <p className="max-w-xl text-lg text-onbrand-muted">{f.resumen}</p>
                <ul className="mt-6">
                  {lista.map((c) => (
                    <li key={c.slug} className="border-t border-white/15 last:border-b">
                      <Link href={`/ofertaAcademica/carrera/${c.slug}`} className="group/c flex min-h-14 items-center justify-between gap-x-5 py-2.5 letra-grande:flex-wrap">
                        <span className="titulo min-w-0 text-lg leading-snug transition-transform duration-300 ease-suave group-hover/c:translate-x-1.5">{c.nombre}</span>
                        <span className="dato flex shrink-0 items-center gap-3 text-onbrand-muted">
                          {c.anios} años
                          <ArrowRight aria-hidden="true" className="size-4 text-verde-vivo" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/ofertaAcademica/${f.id}`} className="btn btn-linea mt-7">
                  Más sobre {f.nombre}
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
