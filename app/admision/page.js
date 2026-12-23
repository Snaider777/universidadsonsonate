import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Encabezado from "@/Components/Global/Encabezado";
import { contactos } from "@/data/institucion";

export const metadata = { title: "Admisión", description: "Cursos de ingreso, documentos, costos y fechas para entrar a la Universidad de Sonsonate." };

const secciones = [
  ["Instructivo de matrícula", "Los documentos y los pasos, con una lista que puedes ir marcando.", "/admision/instructivoMatricula"],
  ["Aranceles y calculadora", "Cuánto pagarás en tu primer ciclo y en los siguientes.", "/admision/arancelesInstitucionales"],
  ["Calendario académico", "Inscripción, parciales, finales y días de pago de los dos ciclos.", "/admision/calendarioAcademico"],
  ["Reglamentos y notas", "Las reglas clave en corto y una calculadora para el examen final.", "/admision/reglamentos"],
];

export default function Admision() {
  return (
    <>
      <Encabezado titulo="Todo lo que necesitas para entrar a la USO" texto="Primero un curso de ingreso, después tus documentos y al final la matrícula." foto="muro" fotoAlt="Cuatro estudiantes frente al muro verde de la universidad" posicion="object-[50%_70%]">
        <Link href="/admision/instructivoMatricula" className="btn btn-claro">
          Empezar mi matrícula
        </Link>
      </Encabezado>
      <div className="caja py-16 sm:py-24">
        <ul className="max-w-4xl border-t-2 border-[var(--blue-800)]">
          {secciones.map(([titulo, texto, href]) => (
            <li key={href} data-reveal="" className="border-b border-line">
              <Link href={href} className="group flex items-center justify-between gap-6 py-7">
                <span className="min-w-0">
                  <h2 className="titular text-2xl transition-colors group-hover:text-azul sm:text-3xl">{titulo}</h2>
                  <span className="mt-1.5 block text-lg text-muted">{texto}</span>
                </span>
                <ArrowRight aria-hidden="true" className="size-6 shrink-0 text-azul transition-transform duration-300 ease-suave group-hover:translate-x-2" />
              </Link>
            </li>
          ))}
        </ul>
        <section aria-labelledby="titulo-ingreso" className="mt-20 grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="titulo-ingreso" data-reveal="" className="titular text-3xl sm:text-4xl">
            Los cursos de ingreso
          </h2>
          <div className="space-y-5 text-lg">
            <p data-reveal="">
              Quien entra por primera vez lleva el curso preuniversitario, que cuesta $30. Te ubica en las exigencias de la universidad antes de empezar.
            </p>
            <p data-reveal="">
              Las carreras de la Escuela de Educación piden además un curso propedéutico de $60 y una prueba psicológica de $10. En Educación Física se suma una prueba física de $25.
            </p>
          </div>
        </section>
        <section aria-labelledby="titulo-ayuda" className="mt-20 rounded-grande bg-sunken p-7 sm:p-10">
          <h2 id="titulo-ayuda" className="titular text-3xl">
            ¿Tienes dudas?
          </h2>
          <p className="mt-3 max-w-2xl text-lg">
            La Unidad de Atención al Estudiante acompaña a los de nuevo ingreso. Está en el lugar 5 del{" "}
            <Link href="/nuestraInstitucion/tourUSO?lugar=5" className="enlace">
              plano del campus
            </Link>
            .
          </p>
          <p className="mt-5 flex flex-wrap gap-3">
            <a href="tel:+50324299537" className="btn btn-principal dato">
              Llamar al {contactos[0].telefono}
            </a>
            <a href={`mailto:${contactos[0].correo}`} className="btn btn-borde [overflow-wrap:anywhere]">
              Escribir un correo
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
