import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Encabezado from "@/Components/Global/Encabezado";
import { carrerasDe } from "@/data/carreras";
import { facultades, facultadPorId } from "@/data/facultades";

const fotos = {
  fics: ["torre", "Torre de la USO con las siglas de la universidad", "object-[0%_40%]"],
  fecs: ["muro", "Estudiantes frente al muro verde de la USO", "object-[50%_70%]"],
  fcj: ["lectura", "Estudiante leyendo un libro en la biblioteca", "object-center"],
  escuelaEducacion: ["equipo", "Grupo de estudiantes frente a la torre de la USO", "object-center"],
  maestrias: ["jardin", "Jardín y edificios del campus", "object-center"],
};

export const dynamicParams = false;
export const generateStaticParams = () => facultades.map((f) => ({ facultad: f.id }));

export async function generateMetadata({ params }) {
  const f = facultadPorId((await params).facultad);
  return { title: f.completo, description: f.resumen };
}

export default async function Facultad({ params }) {
  const f = facultadPorId((await params).facultad);
  const lista = carrerasDe(f.id);
  const [foto, alt, posicion] = fotos[f.id];
  return (
    <>
      <Encabezado titulo={f.completo} texto={f.resumen} migas={[["Oferta académica", "/ofertaAcademica"]]} foto={foto} fotoAlt={alt} posicion={posicion} />
      <div className="caja grid gap-14 py-16 sm:py-24 lg:grid-cols-[1fr_2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-lg">{f.descripcion}</p>
          {f.inscripcion && (
            <p className="mt-6 border-t border-line pt-5">
              <span className="block font-semibold">Cuándo se inscribe</span>
              <span className="text-muted">{f.inscripcion}</span>
              <Link href="/admision/calendarioAcademico" className="enlace mt-1 flex min-h-11 items-center">
                Ver el calendario
              </Link>
            </p>
          )}
        </div>
        <section aria-labelledby="titulo-carreras">
          <h2 id="titulo-carreras" className="titular text-3xl sm:text-4xl">
            {lista.length === 1 ? "Su carrera" : `Sus ${lista.length} carreras`}
          </h2>
          <ul className="mt-6 border-t-2 border-[var(--blue-800)]">
            {lista.map((c) => (
              <li key={c.slug} data-reveal="" className="border-b border-line">
                <Link href={`/ofertaAcademica/carrera/${c.slug}`} className="group grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[1fr_auto]">
                  <span>
                    <span className="titulo block text-2xl transition-colors group-hover:text-azul">{c.nombre}</span>
                    <span className="mt-1.5 block max-w-xl text-muted">{c.resumen}</span>
                  </span>
                  <span className="dato flex items-center gap-6 text-muted sm:flex-col sm:items-end sm:gap-1">
                    <span className="font-semibold text-ink">{c.anios} años</span>
                    <span>{c.asignaturas} {c.unidad ?? "materias"}</span>
                    <ArrowRight aria-hidden="true" className="mt-1 size-5 text-azul transition-transform duration-300 ease-suave group-hover:translate-x-1.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
