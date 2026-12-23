import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import Encabezado from "@/Components/Global/Encabezado";
import { carreraPorSlug, carreras, carrerasDe, casoDe, esEducacion, esPosgrado } from "@/data/carreras";
import { facultadPorId } from "@/data/facultades";
import { calcularCiclo } from "@/lib/costos";
import { paginaCatalogo } from "@/lib/rutas";

export const dynamicParams = false;
export const generateStaticParams = () => carreras.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }) {
  const c = carreraPorSlug((await params).slug);
  return { title: c.nombre, description: c.resumen };
}

export default async function Carrera({ params }) {
  const c = carreraPorSlug((await params).slug);
  const f = facultadPorId(c.facultad);
  const otras = carrerasDe(c.facultad).filter((x) => x.slug !== c.slug).slice(0, 4);
  const costo = calcularCiclo({ nivel: esPosgrado(c) ? "maestria" : "pregrado" });
  const datos = [
    [c.anios, "años"],
    [c.ciclos, "ciclos"],
    [c.asignaturas, c.unidad ?? "materias"],
    [c.uv, "unidades valorativas"],
  ];
  return (
    <>
      <Encabezado titulo={c.nombre} texto={c.resumen} migas={[["Oferta académica", "/ofertaAcademica"], [f.nombre, `/ofertaAcademica/${f.id}`]]}>
        <dl className="grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 border-t border-white/20 pt-7 sm:grid-cols-4">
          {datos.map(([n, texto]) => (
            <div key={texto} className="flex flex-col-reverse">
              <dt className="text-onbrand-muted">{texto}</dt>
              <dd className="titular text-4xl sm:text-5xl">{n}</dd>
            </div>
          ))}
        </dl>
      </Encabezado>
      <div className="caja grid gap-14 py-16 sm:py-24 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
        <div>
          <p data-reveal="" className="text-xl leading-relaxed">
            {c.descripcion}
          </p>
          <h2 className="titular mt-14 text-3xl">Lo que harás en tu trabajo</h2>
          <ul className="mt-6 border-t-2 border-[var(--blue-800)]">
            {c.haras.map((h) => (
              <li key={h} data-reveal="" data-tipo="lado" className="titulo border-b border-line py-4 text-xl">
                {h}
              </li>
            ))}
          </ul>
        </div>
        <aside aria-label="Datos para inscribirte" className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-grande bg-sunken p-7">
            <h2 className="titulo text-xl">Lo que cuesta un ciclo</h2>
            <p className="titular mt-3 text-5xl text-azul">${costo.total}</p>
            <p className="mt-2 text-muted">
              Son ${costo.lineas[0][1]} de matrícula y 6 cuotas de ${costo.cuota}
              {esPosgrado(c) ? "." : ", más $5 de seguro. Cada materia con laboratorio suma $30."}
            </p>
            <Link href={`/admision/arancelesInstitucionales${casoDe(c)}`} className="btn btn-principal mt-6 w-full">
              Calcular mi caso
            </Link>
            <Link href="/admision/instructivoMatricula" className="btn btn-borde mt-3 w-full">
              Ver cómo matricularme
            </Link>
          </div>
          <dl className="mt-8">
            {[
              ["Título que recibes", c.titulo],
              ["Modalidad", c.modalidad],
              ["CUM mínimo", c.cum.toFixed(1)],
              ...(f.inscripcion ? [["Inscripción", f.inscripcion]] : []),
              ...(esEducacion(c) ? [["Requisito extra", "Curso propedéutico y prueba psicológica"]] : []),
            ].map(([k, v]) => (
              <div key={k} className="border-b border-line py-3.5">
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <a href={paginaCatalogo(c.pagina)} className="enlace mt-5 inline-flex min-h-11 items-center gap-2">
            <FileText aria-hidden="true" className="size-5" />
            Plan de estudios en el catálogo, página {c.pagina} del PDF
          </a>
        </aside>
      </div>
      {otras.length > 0 && (
        <section aria-labelledby="titulo-otras" className="bg-[var(--blue-50)] py-16 sm:py-20">
          <div className="caja">
            <h2 id="titulo-otras" className="titular text-3xl">
              También en esta facultad
            </h2>
            <ul className="mt-6 grid gap-x-12 md:grid-cols-2">
              {otras.map((o) => (
                <li key={o.slug} className="border-b border-[var(--blue-200)]">
                  <Link href={`/ofertaAcademica/carrera/${o.slug}`} className="group flex min-h-16 items-center justify-between gap-4 py-3">
                    <span className="titulo text-lg group-hover:text-azul">{o.nombre}</span>
                    <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-azul transition-transform duration-300 ease-suave group-hover:translate-x-1.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
