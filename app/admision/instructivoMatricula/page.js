import Link from "next/link";
import Encabezado from "@/Components/Global/Encabezado";
import ListaDocumentos from "@/Components/Locale/admision/ListaDocumentos";
import { paginaCatalogo } from "@/lib/rutas";

export const metadata = { title: "Instructivo de matrícula", description: "Documentos y pasos para matricularte en la Universidad de Sonsonate." };

const pasos = [
  ["Haz el curso de ingreso", "El preuniversitario es para todos los de nuevo ingreso. Educación pide también el propedéutico.", ["Ver cursos y costos", "/admision"]],
  ["Reúne tus documentos", "Marca cada uno en la lista de esta página. El avance queda guardado en tu navegador.", null],
  ["Paga matrícula y primera cuota", "Puedes calcular el monto exacto antes de ir.", ["Calcular mi pago", "/admision/arancelesInstitucionales"]],
  ["Preséntate el día de tu facultad", "Trae tus documentos y el comprobante de pago. Si no puedes ir, autoriza por escrito a otra persona.", ["Ver qué día me toca", "/admision/calendarioAcademico"]],
];

export default function Instructivo() {
  return (
    <>
      <Encabezado titulo="Matricúlate paso a paso" texto="Prepara todo antes de ir y evita una segunda vuelta." migas={[["Admisión", "/admision"]]} />
      <div className="caja grid gap-16 py-14 sm:py-20 lg:grid-cols-2">
        <section aria-labelledby="titulo-pasos">
          <h2 id="titulo-pasos" className="titular text-3xl">
            Los cuatro pasos
          </h2>
          <ol className="mt-7">
            {pasos.map(([titulo, texto, enlace], i) => (
              <li key={titulo} data-reveal="" className="relative grid grid-cols-[3.5rem_1fr] pb-10 last:pb-0">
                {i < pasos.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[1.2rem] top-12 w-0.5 bg-[var(--blue-200)]" />}
                <span aria-hidden="true" className="escudo titular flex h-12 w-10 items-center justify-center bg-brand pb-1 text-lg text-onbrand">
                  {i + 1}
                </span>
                <div>
                  <h3 className="titulo text-xl">{titulo}</h3>
                  <p className="mt-1 text-muted">{texto}</p>
                  {enlace && (
                    <Link href={enlace[1]} className="enlace inline-flex min-h-11 items-center">
                      {enlace[0]}
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <a href={paginaCatalogo(43)} className="enlace mt-8 inline-flex min-h-11 items-center">
            Leer las reglas de inscripción en el catálogo
          </a>
        </section>
        <ListaDocumentos />
      </div>
    </>
  );
}
