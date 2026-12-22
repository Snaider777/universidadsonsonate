import Encabezado from "@/Components/Global/Encabezado";
import Calendario from "@/Components/Locale/admision/Calendario";
import { ordenInscripcion } from "@/data/calendario";
import { paginaCatalogo } from "@/lib/rutas";

export const metadata = { title: "Calendario académico 2025", description: "Fechas de inscripción, exámenes, pagos y asuetos de los dos ciclos de 2025." };

export default function CalendarioAcademico() {
  return (
    <>
      <Encabezado titulo="Calendario académico 2025" texto="Toca un día marcado para ver qué pasa, o filtra por inscripción, exámenes o pagos." migas={[["Admisión", "/admision"]]} />
      <div className="caja py-14 sm:py-20">
        <h2 className="sr-only">Calendario por meses</h2>
        <Calendario />
        <section aria-labelledby="titulo-orden" className="mt-20 grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 id="titulo-orden" className="titular text-3xl">
              Tu día para inscribirte
            </h2>
            <p className="mt-3 text-lg text-muted">En la semana de inscripción ordinaria cada facultad tiene su turno.</p>
            <a href={paginaCatalogo(18)} className="enlace mt-3 inline-flex min-h-11 items-center">
              Ver el calendario original
            </a>
          </div>
          <table className="tabla border-t-2 border-[var(--blue-800)]">
            <caption className="sr-only">Orden de inscripción por facultad</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Día</th>
                <th scope="col">Facultad</th>
              </tr>
            </thead>
            <tbody>
              {ordenInscripcion.map(([dia, f]) => (
                <tr key={f}>
                  <th scope="row" className="titulo w-36 text-lg text-azul">
                    {dia}
                  </th>
                  <td className="text-lg">{f}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </>
  );
}
