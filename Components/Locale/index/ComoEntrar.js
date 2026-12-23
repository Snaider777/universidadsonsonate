import Link from "next/link";
import Foto from "@/Components/Global/Foto";

const pasos = [
  ["Elige tu carrera", "Compara duración, modalidad y materias.", "/ofertaAcademica"],
  ["Haz el curso preuniversitario", "Cuesta $30. Las carreras de Educación piden además un propedéutico.", "/admision"],
  ["Reúne tus documentos", "Título de bachiller, partida, DUI y dos fotos.", "/admision/instructivoMatricula"],
  ["Paga la matrícula e inscribe", "Cada facultad tiene su día en la semana de inscripción.", "/admision/calendarioAcademico"],
];

export default function ComoEntrar() {
  return (
    <section aria-labelledby="titulo-entrar" className="sobre-marca grid bg-brand text-onbrand lg:grid-cols-[1fr_1.1fr]">
      <div className="deriva relative min-h-72 overflow-clip">
        <Foto nombre="estudiantes" alt="Estudiantes con sus cuadernos en el jardín del campus" sizes="(min-width: 1024px) 48vw, 100vw" className="absolute inset-0 size-full object-cover object-[14%_50%]" />
      </div>
      <div className="px-5 py-16 sm:px-8 sm:py-24 lg:pl-16 lg:pr-[max(2rem,calc((100vw-78rem)/2+2rem))]">
        <h2 id="titulo-entrar" data-reveal="" className="titular text-[clamp(2rem,4.2vw,3.25rem)]">
          Entrar toma cuatro pasos
        </h2>
        <ol className="mt-9">
          {pasos.map(([titulo, texto, href], i) => (
            <li key={titulo} data-reveal="" data-tipo="lado" className="border-t border-white/20">
              <Link href={href} className="group grid grid-cols-[3.25rem_minmax(0,1fr)] items-baseline py-5">
                <span className="titular text-3xl text-verde-vivo" aria-hidden="true">
                  {i + 1}
                </span>
                <span>
                  <span className="titulo block text-xl decoration-2 underline-offset-4 group-hover:underline">{titulo}</span>
                  <span className="text-onbrand-muted">{texto}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
