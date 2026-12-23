import Encabezado from "@/Components/Global/Encabezado";
import Calculadora from "@/Components/Locale/admision/Calculadora";
import { aranceles } from "@/data/aranceles";
import { paginaCatalogo } from "@/lib/rutas";

export const metadata = { title: "Aranceles y calculadora", description: "Calcula cuánto cuesta un ciclo en la Universidad de Sonsonate y revisa todos los aranceles de 2025." };

const precio = (n) => `$${n.toLocaleString("es-SV", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })}`;

export default function Aranceles() {
  return (
    <>
      <Encabezado titulo="¿Cuánto cuesta estudiar en la USO?" texto="Responde unas preguntas y obtén el total del ciclo con los aranceles de 2025." migas={[["Admisión", "/admision"]]} />
      <div className="caja py-14 sm:py-20">
        <h2 className="sr-only">Calculadora</h2>
        <Calculadora />
        <p className="mt-5 text-muted">
          Cálculo de referencia con los precios de 2025. Los actuales pueden ser otros, confírmalos con la universidad.
        </p>
        <section aria-labelledby="titulo-tabla" className="mt-20">
          <h2 id="titulo-tabla" className="titular text-3xl sm:text-4xl">
            Todos los aranceles
          </h2>
          <div className="mt-8 border-t-2 border-[var(--blue-800)]">
            {aranceles.map((g, i) => (
              <details key={g.grupo} open={i === 0} className="group border-b border-line">
                <summary className="titulo flex min-h-16 list-none items-center justify-between gap-4 text-xl hover:text-azul [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">{g.grupo}</span>
                  <span className="dato text-base font-normal text-muted">
                    <span className="group-open:hidden">{g.filas.length} conceptos</span>
                    <span className="hidden group-open:inline">Cerrar</span>
                  </span>
                </summary>
                <table className="tabla mb-6">
                  <caption className="sr-only">{g.grupo}</caption>
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">Concepto</th>
                      <th scope="col">Precio</th>
                    </tr>
                  </thead>
                  <tbody>
                    {g.filas.map(([n, v]) => (
                      <tr key={n}>
                        <th scope="row" className="font-normal">
                          {n}
                        </th>
                        <td className="dato w-28 !pr-0 text-right text-lg font-semibold">{precio(v)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </details>
            ))}
          </div>
          <a href={paginaCatalogo(14)} className="enlace mt-6 inline-flex min-h-11 items-center">
            Ver los aranceles en el catálogo oficial
          </a>
        </section>
      </div>
    </>
  );
}
