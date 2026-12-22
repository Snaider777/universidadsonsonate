import { FileText } from "lucide-react";
import Encabezado from "@/Components/Global/Encabezado";
import CalculadoraNota from "@/Components/Locale/admision/CalculadoraNota";
import { reglamentos } from "@/data/institucion";
import { paginaCatalogo } from "@/lib/rutas";

export const metadata = { title: "Reglamentos y notas", description: "Los nueve reglamentos de la Universidad de Sonsonate en corto y una calculadora para el examen final." };

export default function Reglamentos() {
  return (
    <>
      <Encabezado titulo="Las reglas del juego, en corto" texto="Lo esencial de cada reglamento, con enlace a la página exacta del texto oficial." migas={[["Admisión", "/admision"]]} />
      <div className="caja py-14 sm:py-20">
        <section aria-labelledby="titulo-nota">
          <h2 id="titulo-nota" className="titular text-3xl sm:text-4xl">
            ¿Cuánto necesitas en el final?
          </h2>
          <p className="mb-8 mt-3 max-w-2xl text-lg text-muted">
            El reglamento de evaluación da 60% a tu trabajo del ciclo y 40% al examen final. Para aprobar se necesita 6.0.
          </p>
          <CalculadoraNota />
        </section>
        <section aria-labelledby="titulo-reglas" className="mt-20">
          <h2 id="titulo-reglas" className="titular text-3xl sm:text-4xl">
            Los nueve reglamentos
          </h2>
          <ul className="mt-8 border-t-2 border-[var(--blue-800)]">
            {reglamentos.map((r) => (
              <li key={r.nombre} data-reveal="" className="grid gap-x-12 gap-y-3 border-b border-line py-7 lg:grid-cols-[1fr_1.7fr]">
                <div>
                  <h3 className="titulo text-xl">{r.nombre}</h3>
                  <a href={paginaCatalogo(r.pagina)} className="enlace mt-1 inline-flex min-h-11 items-center gap-2">
                    <FileText aria-hidden="true" className="size-5" />
                    Leer completo
                    <span className="sr-only"> el reglamento de {r.nombre}</span>
                  </a>
                </div>
                <div>
                  <p className="text-lg">{r.texto}</p>
                  {r.claves.length > 0 && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-[var(--green-600)]">
                      {r.claves.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
