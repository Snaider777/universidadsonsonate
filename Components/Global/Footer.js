import Link from "next/link";
import { archivo, CATALOGO, menu, redes, SITIO_OFICIAL } from "@/lib/rutas";
import Foto from "./Foto";

export default function Footer() {
  return (
    <footer className="sobre-marca bg-brand-deep text-onbrand">
      <div className="caja grid gap-8 py-10 sm:gap-12 sm:py-16 lg:grid-cols-[1.1fr_2fr]">
        <div>
          <Foto nombre="logo-blanco" alt="Universidad de Sonsonate" sizes="200px" className="h-auto w-48" />
          <address className="mt-6 max-w-xs not-italic text-onbrand-muted">
            Calle Ing. Jesús Adalberto Díaz Pineda y Avenida Central Final, colonia 14 de Diciembre, Sonsonate, El Salvador
          </address>
          <p className="dato mt-4 text-lg">
            <a href="tel:+50324299500" className="inline-flex min-h-11 items-center hover:underline">
              (+503) 2429 9500
            </a>
          </p>
        </div>
        <nav aria-label="Mapa del sitio" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-x-6 gap-y-8 sm:grid-cols-3 sm:gap-10">
          {menu.map((g) => (
            <div key={g.id}>
              <Link href={g.href} className="titulo inline-flex min-h-11 items-center text-lg hover:underline">
                {g.nombre}
              </Link>
              <ul className="mt-1">
                {g.items.map(([nombre, href]) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex min-h-10 items-center py-1 leading-snug text-onbrand-muted hover:text-onbrand hover:underline">
                      {nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/15">
        <div className="caja flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5 text-sm text-onbrand-muted">
          <p className="max-w-2xl">
            Proyecto académico de estudiantes, sin relación oficial. Los datos vienen del{" "}
            <a href={archivo(CATALOGO)} className="text-onbrand underline underline-offset-4">Catálogo Institucional 2025</a>. Confirma siempre en{" "}
            <a href={SITIO_OFICIAL} className="text-onbrand underline underline-offset-4">usonsonate.edu.sv</a>.
          </p>
          <ul className="flex flex-wrap gap-x-5">
            {redes.map(([nombre, href]) => (
              <li key={nombre}>
                <a href={href} className="inline-flex min-h-11 items-center hover:text-onbrand hover:underline">
                  {nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
