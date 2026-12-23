"use client";

import { useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { carreras } from "@/data/carreras";
import { facultadPorId } from "@/data/facultades";
import { buscarCarreras } from "@/lib/texto";

/** Buscador con sugerencias. Entiende palabras comunes, por ejemplo "abogado" o "programar". */
export default function BuscadorCarreras() {
  const router = useRouter();
  const id = useId();
  const [texto, setTexto] = useState("");
  const [abierto, setAbierto] = useState(false);
  const [indice, setIndice] = useState(-1);
  const entrada = useRef(null);
  const opciones = useMemo(() => (texto.trim() ? buscarCarreras(carreras, texto).slice(0, 5) : []), [texto]);
  const visible = abierto && texto.trim() !== "";

  const ir = (c) => router.push(`/ofertaAcademica/carrera/${c.slug}`);

  function teclas(e) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!opciones.length) return;
      e.preventDefault();
      setAbierto(true);
      const paso = e.key === "ArrowDown" ? 1 : -1;
      setIndice((i) => (i + paso + opciones.length + (i === -1 && paso === -1 ? 1 : 0)) % opciones.length);
    } else if (e.key === "Escape") {
      setAbierto(false);
      setIndice(-1);
    }
  }

  function enviar(e) {
    e.preventDefault();
    if (indice >= 0 && opciones[indice]) ir(opciones[indice]);
    else router.push(texto.trim() ? `/ofertaAcademica?buscar=${encodeURIComponent(texto.trim())}#resultados` : "/ofertaAcademica");
  }

  return (
    <form role="search" onSubmit={enviar} className="relative max-w-xl" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setAbierto(false)}>
      <label htmlFor={id} className="titulo block text-lg">
        ¿Qué te gustaría estudiar?
      </label>
      <div className="mt-2 flex gap-2 letra-grande:flex-wrap">
        <div className="relative min-w-0 flex-1 letra-grande:basis-full">
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input
            ref={entrada}
            id={id}
            type="text"
            role="combobox"
            aria-expanded={visible}
            aria-controls={`${id}-lista`}
            aria-autocomplete="list"
            aria-activedescendant={visible && indice >= 0 ? `${id}-${indice}` : undefined}
            autoComplete="off"
            placeholder="Por ejemplo, abogado"
            value={texto}
            onChange={(e) => {
              setTexto(e.target.value);
              setIndice(-1);
              setAbierto(true);
            }}
            onFocus={() => setAbierto(true)}
            onKeyDown={teclas}
            className="campo h-14 border-transparent pl-12 text-lg"
          />
        </div>
        <button type="submit" className="btn h-14 bg-[var(--green-700)] px-6 text-lg text-white hover:bg-[var(--green-800)]">
          Buscar
        </button>
      </div>
      <ul
        id={`${id}-lista`}
        role="listbox"
        aria-label="Carreras sugeridas"
        hidden={!visible || !opciones.length}
        className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-grande border border-line bg-surface p-2 text-ink shadow-[0_24px_50px_-20px_rgb(10_28_56/0.5)]"
      >
        {opciones.map((c, i) => (
          <li
            key={c.slug}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === indice}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => ir(c)}
            onPointerMove={() => setIndice(i)}
            className="cursor-pointer rounded-medio px-4 py-2.5 aria-selected:bg-action-soft"
          >
            <span className="block font-semibold leading-snug">{c.nombre}</span>
            <span className="text-sm text-muted">
              {facultadPorId(c.facultad).nombre}, {c.anios} años
            </span>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className={visible && !opciones.length ? "mt-2" : "sr-only"}>
        {visible && (opciones.length ? `${opciones.length} sugerencias` : "No hay una carrera con ese nombre. Pulsa Buscar para verlas todas.")}
      </p>
    </form>
  );
}
