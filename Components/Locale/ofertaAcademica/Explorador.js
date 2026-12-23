"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Plus, Search, X } from "lucide-react";
import Direccion from "@/Components/Global/Direccion";
import { carreras } from "@/data/carreras";
import { facultades, facultadPorId } from "@/data/facultades";
import { enfocar } from "@/lib/foco";
import { buscarCarreras, normalizar } from "@/lib/texto";

const suave = [0.16, 1, 0.3, 1];
const MAXIMO = 3;
const duraciones = [...new Set(carreras.map((c) => c.anios))].sort((a, b) => a - b);
const modalidades = [...new Set(carreras.map((c) => c.modalidad))];

function Opciones({ titulo, nombre, valor, opciones, cambiar }) {
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">{titulo}</legend>
      <div className="flex flex-wrap gap-2">
        {[["", "Todas"], ...opciones].map(([v, texto]) => (
          <label key={v} className="ficha cursor-pointer">
            <input type="radio" name={nombre} value={v} checked={valor === v} onChange={() => cambiar(v)} className="sr-only" />
            {texto}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Fila({ c, elegida, lleno, alternar }) {
  return (
    <motion.li layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: suave }} className="border-b border-line">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5 md:grid md:grid-cols-[1fr_9rem_9.5rem_auto]">
        <div className="w-full">
          <h3 className="titulo text-xl [overflow-wrap:anywhere]">
            <Link href={`/ofertaAcademica/carrera/${c.slug}`} className="group inline-flex items-baseline gap-2 py-1 hover:text-azul">
              {c.nombre}
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 translate-y-0.5 text-azul transition-transform duration-300 ease-suave group-hover:translate-x-1" />
            </Link>
          </h3>
          <p className="max-w-2xl text-muted">{c.resumen}</p>
        </div>
        <p className="dato text-muted md:hidden">
          {c.anios} años, {c.modalidad.toLowerCase()}
        </p>
        <p className="dato hidden md:block">
          <span className="font-semibold">{c.anios} años</span>
          <span className="block text-muted">{c.ciclos} ciclos</span>
        </p>
        <p className="dato hidden text-muted md:block">{c.modalidad}</p>
        <button
          id={`comparar-${c.slug}`}
          type="button"
          aria-pressed={elegida}
          disabled={!elegida && lleno}
          onClick={() => alternar(c.slug)}
          aria-label={`Comparar ${c.nombre}`}
          className="ficha disabled:cursor-not-allowed disabled:border-line disabled:text-muted md:justify-self-end"
        >
          {elegida ? <Check aria-hidden="true" className="size-4" /> : <Plus aria-hidden="true" className="size-4" />}
          Comparar
        </button>
      </div>
    </motion.li>
  );
}

const filasComparador = [
  ["Facultad", (c) => facultadPorId(c.facultad).nombre],
  ["Título que recibes", (c) => c.titulo],
  ["Duración", (c) => `${c.anios} años, ${c.ciclos} ciclos`],
  ["Materias o módulos", (c) => `${c.asignaturas} ${c.unidad ?? "materias"}`],
  ["Unidades valorativas", (c) => c.uv],
  ["CUM mínimo", (c) => c.cum.toFixed(1)],
  ["Modalidad", (c) => c.modalidad],
];

const Haras = ({ c }) => (
  <ul className="list-disc space-y-1 pl-4">
    {c.haras.map((h) => (
      <li key={h}>{h}</li>
    ))}
  </ul>
);

export default function Explorador() {
  const [texto, setTexto] = useState("");
  const [facultad, setFacultad] = useState("");
  const [modalidad, setModalidad] = useState("");
  const [anios, setAnios] = useState("");
  const [elegidas, setElegidas] = useState([]);
  const [masFiltros, setMasFiltros] = useState(false);
  const comparador = useRef(null);
  const primeraLectura = useRef(true);

  // Los filtros quedan en la dirección para poder compartir la búsqueda.
  const cadena = useMemo(() => {
    const q = new URLSearchParams();
    if (texto.trim()) q.set("buscar", texto.trim());
    if (facultad) q.set("facultad", facultad);
    if (modalidad) q.set("modalidad", modalidad);
    if (anios) q.set("anios", anios);
    if (elegidas.length) q.set("comparar", elegidas.join(","));
    return q.toString();
  }, [texto, facultad, modalidad, anios, elegidas]);
  const leer = useCallback((q) => {
    // Con una conexión lenta se puede escribir o marcar antes de que la página responda. Eso no está en la dirección, pero sí en los campos.
    const valor = (nombre, campo = `[name="${nombre}"]:checked`) => (q.get(nombre) ?? (primeraLectura.current && document.querySelector(campo)?.value)) || "";
    setTexto(valor("buscar", "#buscar-carrera"));
    setFacultad(valor("facultad"));
    setModalidad(valor("modalidad"));
    setAnios(valor("anios"));
    primeraLectura.current = false;
    setElegidas((q.get("comparar") ?? "").split(",").filter((s) => carreras.some((c) => c.slug === s)).slice(0, MAXIMO));
    if (q.get("modalidad") || q.get("anios")) setMasFiltros(true);
  }, []);

  const lista = useMemo(
    () =>
      buscarCarreras(carreras, texto).filter(
        (c) => (!facultad || c.facultad === facultad) && (!modalidad || normalizar(c.modalidad) === normalizar(modalidad)) && (!anios || String(c.anios) === anios),
      ),
    [texto, facultad, modalidad, anios],
  );
  const grupos = facultades.map((f) => [f, lista.filter((c) => c.facultad === f.id)]).filter(([, l]) => l.length);
  const alternar = (slug) => setElegidas((e) => (e.includes(slug) ? e.filter((s) => s !== slug) : [...e, slug].slice(0, MAXIMO)));
  const limpiar = (e) => {
    setTexto("");
    setFacultad("");
    setModalidad("");
    setAnios("");
    enfocar(e, "buscar-carrera");
  };
  const quitar = (e, slug) => {
    const otra = elegidas.find((s) => s !== slug);
    alternar(slug);
    const fila = `comparar-${slug}`;
    enfocar(e, otra ? `elegida-${otra}` : document.getElementById(fila) ? fila : "buscar-carrera");
  };
  const quitarDeLaComparacion = (e, slug) => {
    if (elegidas.length <= 2) comparador.current?.close();
    quitar(e, slug);
  };
  const comparadas = elegidas.map((s) => carreras.find((c) => c.slug === s));
  const hayFiltros = texto.trim() || facultad || modalidad || anios;
  const escondidos = [modalidad, anios].filter(Boolean).length;

  return (
    <div className="caja py-14 sm:py-20">
      <Direccion cadena={cadena} alLeer={leer} />
      <h2 className="sr-only">Buscar y filtrar</h2>
      <div className="grid gap-7 rounded-grande bg-sunken p-5 sm:p-8">
        <div className="relative">
          <label htmlFor="buscar-carrera" className="mb-2 block font-semibold">
            Busca por nombre o por lo que te gusta hacer
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute bottom-3.5 left-4 size-5 text-muted" />
          <input id="buscar-carrera" type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Por ejemplo, energía" className="campo pl-12" />
        </div>
        <Opciones titulo="Facultad" nombre="facultad" valor={facultad} cambiar={setFacultad} opciones={facultades.map((f) => [f.id, f.nombre])} />
        <button type="button" aria-expanded={masFiltros} aria-controls="mas-filtros" onClick={() => setMasFiltros((v) => !v)} className="btn btn-borde justify-self-start md:hidden">
          Más filtros{escondidos > 0 && `, ${escondidos} en uso`}
          <ChevronDown aria-hidden="true" className={`size-5 transition-transform duration-200 ${masFiltros ? "rotate-180" : ""}`} />
        </button>
        <div id="mas-filtros" className={`gap-7 md:grid-cols-2 ${masFiltros ? "grid" : "hidden md:grid"}`}>
          <Opciones titulo="Modalidad" nombre="modalidad" valor={modalidad} cambiar={setModalidad} opciones={modalidades.map((m) => [m, m])} />
          <Opciones titulo="Duración" nombre="anios" valor={anios} cambiar={setAnios} opciones={duraciones.map((a) => [String(a), `${a} años`])} />
        </div>
      </div>

      <div id="resultados" className="mt-8 flex min-h-11 flex-wrap items-center justify-between gap-4">
        <p role="status" className="text-lg">
          <strong className="dato">{lista.length}</strong> {lista.length === 1 ? "carrera" : "carreras"}
          {hayFiltros ? " con estos filtros" : " en total"}
        </p>
        {hayFiltros && (
          <button type="button" onClick={limpiar} className="btn btn-borde">
            Quitar filtros
          </button>
        )}
      </div>

      {lista.length === 0 && (
        <p className="mt-6 max-w-xl text-lg text-muted">
          Ninguna carrera coincide. Prueba con otra palabra, por ejemplo programación, leyes o salud mental, o quita algún filtro.
        </p>
      )}
      {grupos.map(([f, l]) => (
        <section key={f.id} aria-labelledby={`grupo-${f.id}`} className="mt-12">
          <h2 id={`grupo-${f.id}`} className="titular border-b-2 border-[var(--blue-800)] pb-3 text-2xl text-azul sm:text-3xl">
            <Link href={`/ofertaAcademica/${f.id}`} className="hover:underline hover:decoration-2 hover:underline-offset-4">
              {f.completo}
            </Link>
          </h2>
          <ul>
            <AnimatePresence initial={false} mode="popLayout">
              {l.map((c) => (
                <Fila key={c.slug} c={c} elegida={elegidas.includes(c.slug)} lleno={elegidas.length >= MAXIMO} alternar={alternar} />
              ))}
            </AnimatePresence>
          </ul>
        </section>
      ))}

      <AnimatePresence>
        {elegidas.length > 0 && (
          <motion.div
            data-comparar=""
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.4, ease: suave }}
            role="region"
            aria-label="Carreras para comparar"
            className="sobre-marca sticky bottom-4 z-20 mt-10 flex flex-wrap items-center gap-3 rounded-grande bg-brand-deep p-4 text-onbrand shadow-[0_20px_50px_-20px_rgb(10_28_56/0.8)]"
          >
            {/* En pantallas angostas o bajas la barra solo cuenta, para no tapar la lista. Ahí se quita desde la fila o desde la comparación. */}
            <p className="flex-1 font-semibold md:hidden [@media(max-height:500px)]:block">
              {elegidas.length} {elegidas.length === 1 ? "elegida" : "elegidas"}
            </p>
            <ul className="hidden flex-1 flex-wrap gap-2 md:flex [@media(max-height:500px)]:hidden">
              {comparadas.map((c) => (
                <li key={c.slug}>
                  <button id={`elegida-${c.slug}`} type="button" onClick={(e) => quitar(e, c.slug)} className="inline-flex min-h-11 items-center gap-2 rounded-medio bg-white/10 px-3 text-left leading-tight hover:bg-white/20">
                    {c.nombre}
                    <X aria-hidden="true" className="size-4 shrink-0" />
                    <span className="sr-only">quitar</span>
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" disabled={elegidas.length < 2} onClick={() => comparador.current?.showModal()} className="btn btn-claro disabled:bg-white/20 disabled:text-onbrand">
              {elegidas.length < 2 ? "Elige una más" : `Comparar ${elegidas.length}`}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <dialog
        ref={comparador}
        aria-labelledby="titulo-comparador"
        onClick={(e) => e.target === comparador.current && comparador.current.close()}
        className="m-auto max-h-[90dvh] w-[min(68rem,calc(100vw-2rem))] rounded-grande bg-surface p-0 text-ink backdrop:bg-[rgb(10_28_56/0.65)]"
      >
        <div className="entra p-6 sm:p-9">
          <div className="z-10 flex items-center justify-between gap-4 bg-surface max-sm:sticky max-sm:top-0 max-sm:-mx-6 max-sm:-mt-6 max-sm:px-6 max-sm:py-3">
            <h2 id="titulo-comparador" className="titular text-2xl sm:text-3xl">
              Comparación
            </h2>
            <button type="button" onClick={() => comparador.current?.close()} className="inline-flex min-h-11 items-center gap-2 rounded-medio px-3 font-semibold hover:bg-action-soft">
              <X aria-hidden="true" className="size-5" />
              Cerrar
            </button>
          </div>
          {/* En el teléfono no caben las columnas, así que las respuestas de cada dato van una debajo de otra. */}
          <div className="mt-2 sm:hidden">
            <ul className="border-b border-line pb-3">
              {comparadas.map((c) => (
                <li key={c.slug} className="flex items-center justify-between gap-3">
                  <Link href={`/ofertaAcademica/carrera/${c.slug}`} className="enlace inline-flex min-h-11 min-w-0 items-center py-1 leading-snug">
                    {c.nombre}
                  </Link>
                  <button type="button" aria-label={`Quitar ${c.nombre}`} onClick={(e) => quitarDeLaComparacion(e, c.slug)} className="inline-flex size-11 shrink-0 items-center justify-center rounded-medio text-muted hover:text-danger">
                    <X aria-hidden="true" className="size-5" />
                  </button>
                </li>
              ))}
            </ul>
            <dl>
              {[...filasComparador, ["Qué harás", (c) => <Haras c={c} />]].map(([nombre, dato]) => (
                <div key={nombre} className="border-b border-line py-4 last:border-b-0">
                  <dt className="titulo text-lg text-azul">{nombre}</dt>
                  {comparadas.map((c) => (
                    <dd key={c.slug} className="mt-2">
                      <span className="block text-sm text-muted">{c.nombre.replace("Licenciatura en ", "")}</span>
                      {dato(c)}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>
          <div tabIndex={0} role="group" aria-label="Tabla de comparación" className="mt-6 hidden overflow-x-auto sm:block">
            <table className="tabla min-w-[42rem] table-fixed">
              <thead>
                <tr>
                  <th scope="col" className="w-40">
                    <span className="sr-only">Dato</span>
                  </th>
                  {comparadas.map((c) => (
                    <th key={c.slug} scope="col" className="titulo text-lg leading-snug text-azul">
                      <Link href={`/ofertaAcademica/carrera/${c.slug}`} className="hover:underline">
                        {c.nombre}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filasComparador.map(([nombre, dato]) => (
                  <tr key={nombre}>
                    <th scope="row" className="font-medium text-muted">
                      {nombre}
                    </th>
                    {comparadas.map((c) => (
                      <td key={c.slug} className="dato">
                        {dato(c)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="font-medium text-muted">
                    Qué harás
                  </th>
                  {comparadas.map((c) => (
                    <td key={c.slug}>
                      <Haras c={c} />
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </dialog>
    </div>
  );
}
