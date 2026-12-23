"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import Direccion from "@/Components/Global/Direccion";
import Foto from "@/Components/Global/Foto";
import { arboles, caminos, grupos, lugares, terreno } from "@/data/campus";
import { enfocar } from "@/lib/foco";

// Marco del dibujo en el sistema de coordenadas del plano.
const X = 0;
const Y = 40;
const ANCHO = 1376;
const ALTO = 1860;
const ACERCAMIENTO = 1.7;

const color = { aulas: "var(--mapa-aulas)", servicios: "var(--mapa-servicios)", deporte: "var(--mapa-deporte)", accesos: "var(--mapa-accesos)" };
const limitar = (v, min, max) => Math.min(max, Math.max(min, v));

/** Mueve el plano para dejar el lugar elegido en el centro, sin mostrar espacio vacío en los bordes. */
function encuadre(lugar) {
  if (!lugar) return "translate(0px, 0px) scale(1)";
  const [mx, my] = lugar.marca;
  const s = ACERCAMIENTO;
  const x = limitar(X + ANCHO / 2 - mx * s, X + ANCHO - (X + ANCHO) * s, X - X * s);
  const y = limitar(Y + ALTO / 2 - my * s, Y + ALTO - (Y + ALTO) * s, Y - Y * s);
  return `translate(${x}px, ${y}px) scale(${s})`;
}

export default function MapaUSO() {
  const [activo, setActivo] = useState(null);
  const [resaltado, setResaltado] = useState(null);
  const mapa = useRef(null);

  const leer = useCallback((q) => setActivo(lugares.find((l) => l.n === Number(q.get("lugar"))) ?? null), []);

  function elegirDeLista(l) {
    setActivo(l);
    if (window.innerWidth < 1024) mapa.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="caja grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      <Direccion cadena={activo ? `lugar=${activo.n}` : ""} alLeer={leer} />
      <div ref={mapa} className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
        <div className="relative overflow-hidden rounded-grande bg-[var(--gray-100)]">
          {/* El dibujo es para verlo y tocarlo. La lista de al lado ofrece lo mismo con teclado y lector de pantalla. */}
          <svg viewBox={`${X} ${Y} ${ANCHO} ${ALTO}`} aria-hidden="true" className="mapa block aspect-[1376/1860] max-h-[80svh] w-full lg:aspect-auto lg:h-[calc(100svh-8rem)] lg:max-h-[52rem]">
            <g className="mapa-capa" style={{ transform: encuadre(activo) }}>
              <rect x="-600" y="-400" width="2600" height="2800" fill="var(--gray-100)" />
              <rect x="158" y="-400" width="58" height="2800" fill="var(--gray-200)" />
              <path d="M187 -400V2400" stroke="var(--white)" strokeWidth="4" strokeDasharray="26 20" />
              <text transform="translate(196 900) rotate(-90)" textAnchor="middle" fontSize="24" fontWeight="600" fill="var(--gray-600)">
                Calle Ing. Jesús Adalberto Díaz Pineda
              </text>
              <path d={terreno} fill="var(--mapa-suelo)" stroke="var(--mapa-borde)" strokeWidth="6" />
              {caminos.map((d) => (
                <path key={d} d={d} fill="none" stroke="var(--mapa-camino)" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
              ))}
              {arboles.map(([x, y, r], i) => (
                <circle key={i} cx={x} cy={y} r={r * 0.62} fill="var(--mapa-arbol)" opacity="0.75" />
              ))}
              {lugares.map((l) => {
                const es = activo?.id === l.id;
                const sobre = resaltado === l.id;
                const parqueo = l.n === 19 || l.n === 20;
                return (
                  <g
                    key={l.id}
                    className="mapa-lugar cursor-pointer"
                    opacity={activo && !es && !sobre ? 0.5 : 1}
                    onClick={() => setActivo(es ? null : l)}
                    onPointerEnter={() => setResaltado(l.id)}
                    onPointerLeave={() => setResaltado(null)}
                  >
                    {!parqueo && l.formas.map((f) => <polygon key={`s${f}`} points={f} transform="translate(9 12)" fill="var(--blue-950)" opacity="0.22" />)}
                    {l.formas.map((f) => (
                      <polygon
                        key={f}
                        points={f}
                        fill={parqueo ? "var(--gray-200)" : color[l.grupo]}
                        stroke={es || sobre ? "var(--blue-950)" : "var(--white)"}
                        strokeWidth={es || sobre ? 9 : 4}
                        strokeLinejoin="round"
                      />
                    ))}
                    {l.n === 22 && (
                      <g fill="none" stroke="var(--white)" strokeWidth="4" opacity="0.8">
                        <path d="M452 250 516 444" />
                        <circle cx="484" cy="347" r="34" />
                        <path d="M688 119 771 361" />
                        <circle cx="730" cy="240" r="24" />
                      </g>
                    )}
                    <g transform={`translate(${l.marca[0]} ${l.marca[1]})`}>
                      <g className={activo ? undefined : "mapa-numero"}>
                      <circle r={es ? 34 : 27} fill={es ? "var(--blue-950)" : "var(--white)"} stroke={es ? "var(--white)" : color[l.grupo]} strokeWidth="5" className="mapa-marca" />
                      <text textAnchor="middle" dominantBaseline="central" fontSize={es ? 32 : 27} fontWeight="750" fill={es ? "var(--white)" : "var(--blue-950)"}>
                        {l.n}
                      </text>
                      </g>
                    </g>
                  </g>
                );
              })}
            </g>
          </svg>
          {activo && (
            <button type="button" onClick={(e) => { setActivo(null); enfocar(e, `lugar-${activo.n}`, { preventScroll: true }); }} className="btn btn-claro absolute right-4 top-4 shadow-[0_8px_24px_-10px_rgb(10_28_56/0.6)]">
              <Maximize2 aria-hidden="true" className="size-4" />
              Ver todo el campus
            </button>
          )}
        </div>
      </div>

      <div>
        <div role="status" className="sobre-marca min-h-64 overflow-hidden rounded-grande bg-brand text-onbrand">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={activo?.id ?? "todo"} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
              {activo?.foto && <Foto nombre={activo.foto} alt="Cancha del campus de la USO" sizes="(min-width: 1024px) 34rem, 92vw" className="aspect-[2/1] w-full object-cover" />}
              <div className="p-7">
                {activo ? (
                  <>
                    <h2 className="titular text-3xl">{activo.nombre}</h2>
                    <p className="mt-3 text-lg text-onbrand-muted">{activo.detalle}</p>
                    {activo.contiene.length > 1 && (
                      <ul className="mt-5 border-t border-white/20">
                        {activo.contiene.map((c) => (
                          <li key={c} className="border-b border-white/20 py-2.5">
                            {c}
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <>
                    <h2 className="titular text-3xl">Elige un lugar</h2>
                    <p className="mt-3 text-lg text-onbrand-muted">
                      Toca un edificio en el plano o búscalo en la lista para ver qué hay adentro.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {Object.entries(grupos).map(([id, nombre]) => (
          <section key={id} aria-labelledby={`lugares-${id}`} className="mt-9">
            <h3 id={`lugares-${id}`} className="titulo flex items-center gap-3 text-lg">
              <span aria-hidden="true" className="size-4 rounded-chico" style={{ background: color[id] }} />
              {nombre}
            </h3>
            <ul className="mt-2 border-t border-line">
              {lugares.filter((l) => l.grupo === id).map((l) => (
                <li key={l.id} className="border-b border-line">
                  <button
                    id={`lugar-${l.n}`}
                    type="button"
                    aria-pressed={activo?.id === l.id}
                    onClick={() => elegirDeLista(l)}
                    onPointerEnter={() => setResaltado(l.id)}
                    onPointerLeave={() => setResaltado(null)}
                    className="grid min-h-12 w-full grid-cols-[2.75rem_1fr] items-center py-2 text-left transition-colors hover:text-azul aria-pressed:bg-action-soft aria-pressed:font-semibold aria-pressed:text-azul"
                  >
                    <span className="dato pl-2 font-semibold text-muted">{l.n}</span>
                    {l.nombre}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
