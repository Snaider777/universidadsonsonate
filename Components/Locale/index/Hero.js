import Link from "next/link";
import { ArrowRight, CalendarDays, Calculator, MapPinned } from "lucide-react";
import Foto from "@/Components/Global/Foto";
import BuscadorCarreras from "./BuscadorCarreras";

const accesos = [
  ["Calcula cuánto cuesta", "Matrícula, cuotas y laboratorios", "/admision/arancelesInstitucionales", Calculator],
  ["Revisa las fechas", "Inscripción, exámenes y pagos", "/admision/calendarioAcademico", CalendarDays],
  ["Recorre el campus", "Plano interactivo de cada edificio", "/nuestraInstitucion/tourUSO", MapPinned],
];

export default function Hero() {
  return (
    <section aria-labelledby="titulo-inicio" className="bg-brand-deep">
      <div className="sobre-marca relative isolate z-10 text-onbrand">
        <div className="portada-foto absolute inset-0 -z-10 overflow-hidden">
          <Foto nombre="aerea" alt="" prioridad className="size-full object-cover object-[60%_50%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--blue-950)] via-[rgb(10_28_56/0.72)] to-[rgb(10_28_56/0.25)] lg:bg-gradient-to-r lg:from-[rgb(10_28_56/0.94)] lg:via-[rgb(10_28_56/0.66)] lg:to-transparent" />
        </div>
        <div className="caja flex min-h-[min(42rem,calc(100svh-7rem))] flex-col justify-end pb-14 pt-40 lg:justify-center lg:py-24">
          <div className="portada-texto max-w-3xl">
            <h1 id="titulo-inicio" className="titular text-[clamp(2.6rem,7.6vw,5.75rem)]">
              Tu carrera empieza en Sonsonate
            </h1>
            <p className="mt-5 max-w-xl text-lg text-onbrand-muted sm:text-xl" style={{ "--i": 1 }}>
              17 carreras, campus propio y cuotas de $60 al mes, según el Catálogo Institucional 2025.
            </p>
            <div className="mt-9" style={{ "--i": 2 }}>
              <BuscadorCarreras />
            </div>
          </div>
        </div>
      </div>
      <nav aria-label="Accesos rápidos" className="sobre-marca caja text-onbrand">
        <ul className="grid divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {accesos.map(([titulo, texto, href, Icono]) => (
            <li key={href} className="md:[&:first-child>a]:pl-0 md:[&:last-child>a]:pr-0">
              <Link href={href} className="group flex min-h-24 items-center gap-4 py-5 md:px-7">
                <Icono aria-hidden="true" className="size-7 shrink-0 text-verde-vivo" strokeWidth={1.75} />
                <span className="flex-1">
                  <span className="titulo block text-lg">{titulo}</span>
                  <span className="text-onbrand-muted">{texto}</span>
                </span>
                <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-300 ease-suave group-hover:translate-x-1.5" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
