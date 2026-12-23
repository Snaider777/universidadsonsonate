"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { menu, plataformas } from "@/lib/rutas";
import Foto from "./Foto";

const limpia = (r) => r.replace(/\/$/, "") || "/";

function Grupo({ grupo, abierto, abrir, cerrar, ruta }) {
  const activo = ruta.startsWith(grupo.href);
  const boton = useRef(null);
  const puntero = useRef("");
  return (
    <li
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && abrir()}
      onPointerLeave={(e) => e.pointerType === "mouse" && cerrar()}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && cerrar()}
      onKeyDown={(e) => {
        if (e.key === "Escape" && abierto) {
          cerrar();
          boton.current?.focus();
        }
      }}
    >
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls={`menu-${grupo.id}`}
        onPointerDown={(e) => {
          puntero.current = e.pointerType;
        }}
        // Con ratón el menú ya se abrió al pasar por encima, así que el clic no debe cerrarlo.
        onClick={(e) => (!abierto || (e.detail > 0 && puntero.current === "mouse") ? abrir() : cerrar())}
        className={`inline-flex min-h-11 items-center gap-1.5 rounded-medio px-3.5 font-medium transition-colors hover:bg-action-soft hover:text-azul ${activo ? "text-azul" : ""}`}
      >
        {grupo.nombre}
        <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-200 ${abierto ? "rotate-180" : ""}`} />
      </button>
      <div id={`menu-${grupo.id}`} hidden={!abierto} className="absolute right-0 top-full z-50 w-80 pt-2">
        <ul className="entra rounded-grande border border-line bg-surface p-2 shadow-[0_18px_40px_-18px_rgb(10_28_56/0.35)]">
          {[[grupo.todo, grupo.href], ...grupo.items].map(([nombre, href], i) => (
            <li key={href}>
              <Link
                href={href}
                onClick={cerrar}
                aria-current={ruta === href ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-medio px-3 py-2 leading-snug transition-colors hover:bg-action-soft hover:text-azul aria-[current=page]:bg-action-soft aria-[current=page]:text-azul ${i === 0 ? "font-semibold" : ""}`}
              >
                {nombre}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Navbar() {
  const ruta = limpia(usePathname());
  const [abierto, setAbierto] = useState(null);
  const dialogo = useRef(null);
  const reloj = useRef(0);

  useEffect(() => {
    dialogo.current?.close();
  }, [ruta]);

  const abrir = (id) => {
    clearTimeout(reloj.current);
    setAbierto(id);
  };
  const cerrar = (id, espera = 0) => {
    clearTimeout(reloj.current);
    reloj.current = setTimeout(() => setAbierto((a) => (a === id ? null : a)), espera);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="caja flex h-[4.5rem] items-center justify-between gap-3 sm:gap-6">
        <Link href="/" aria-label="Universidad de Sonsonate, inicio" className="min-w-0 rounded-medio">
          <Foto nombre="logo-color" alt="" prioridad sizes="132px" className="h-auto max-h-12 w-auto max-w-full" />
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {menu.map((g) => (
              <Grupo key={g.id} grupo={g} ruta={ruta} abierto={abierto === g.id} abrir={() => abrir(g.id)} cerrar={() => cerrar(g.id, 90)} />
            ))}
            <li className="ml-3">
              <Link href="/admision/instructivoMatricula" className="btn btn-principal">
                Quiero estudiar aquí
              </Link>
            </li>
          </ul>
        </nav>
        <button type="button" onClick={() => dialogo.current?.showModal()} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-medio px-3 font-semibold lg:hidden">
          <Menu aria-hidden="true" className="size-5" />
          Menú
        </button>
      </div>

      <dialog
        ref={dialogo}
        aria-label="Menú"
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-surface p-0 text-ink backdrop:bg-brand-deep/60"
        onClick={(e) => e.target === dialogo.current && dialogo.current.close()}
      >
        <div className="flex min-h-full flex-col p-5">
          <div className="flex justify-end">
            <button type="button" onClick={() => dialogo.current?.close()} className="inline-flex min-h-11 items-center gap-2 rounded-medio px-3 font-semibold">
              <X aria-hidden="true" className="size-5" />
              Cerrar
            </button>
          </div>
          <nav aria-label="Principal en móvil" className="entra mt-2 flex-1">
            {menu.map((g) => (
              <details key={g.id} name="menu" open={ruta.startsWith(g.href)} className="group border-b border-line">
                <summary className="titular flex min-h-16 list-none items-center justify-between text-2xl [&::-webkit-details-marker]:hidden">
                  {g.nombre}
                  <ChevronDown aria-hidden="true" className="size-6 text-azul transition-transform group-open:rotate-180" />
                </summary>
                <ul className="pb-4">
                  {[[g.todo, g.href], ...g.items].map(([nombre, href]) => (
                    <li key={href}>
                      <Link href={href} onClick={() => dialogo.current?.close()} aria-current={ruta === href ? "page" : undefined} className="flex min-h-11 items-center text-lg text-muted aria-[current=page]:font-semibold aria-[current=page]:text-azul">
                        {nombre}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </nav>
          <Link href="/admision/instructivoMatricula" onClick={() => dialogo.current?.close()} className="btn btn-principal mt-6 w-full">
            Quiero estudiar aquí
          </Link>
          <ul className="mt-4 flex flex-wrap gap-x-5">
            {plataformas.map(([nombre, href]) => (
              <li key={nombre}>
                <a href={href} className="inline-flex min-h-11 items-center text-muted underline underline-offset-4">
                  {nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </header>
  );
}
