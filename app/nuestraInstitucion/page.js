import Link from "next/link";
import Encabezado from "@/Components/Global/Encabezado";
import Foto from "@/Components/Global/Foto";
import { historia, mensajeRectora, mision, valores, vision } from "@/data/institucion";

export const metadata = { title: "Nuestra institución", description: "Historia, misión, visión y valores de la Universidad de Sonsonate, fundada en 1982." };

const altFotos = { torre: "Torre de la USO con las siglas de la universidad", aerea: "Vista aérea de las canchas y los edificios del campus" };

export default function NuestraInstitucion() {
  return (
    <>
      <Encabezado titulo="Una universidad que nació en Sonsonate y para Sonsonate" texto="Desde 1982 forma profesionales sin que tengan que irse de su ciudad." foto="torre" fotoAlt="Torre de la USO con las siglas de la universidad" posicion="object-[42%_40%]" />

      <section aria-label="Misión, visión y valores" className="caja grid gap-x-16 gap-y-14 py-16 sm:py-24 lg:grid-cols-2">
        <div data-reveal="">
          <h2 className="titular text-3xl text-azul">Misión</h2>
          <p className="mt-4 text-xl leading-relaxed">{mision}</p>
        </div>
        <div data-reveal="">
          <h2 className="titular text-3xl text-azul">Visión</h2>
          <p className="mt-4 text-xl leading-relaxed">{vision}</p>
          <h2 className="titular mt-12 text-3xl text-azul">Valores</h2>
          <ul className="titulo mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xl">
            {valores.map((v) => (
              <li key={v} className="border-b-4 border-[var(--green-400)] pb-1">
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="titulo-historia" className="bg-[var(--blue-50)] py-20 sm:py-28">
        <div className="caja">
          <h2 id="titulo-historia" data-reveal="" className="titular max-w-3xl text-[clamp(2rem,4.6vw,3.5rem)]">
            De 286 estudiantes a unos 2,900
          </h2>
          <ol className="mt-14">
            {historia.map((h) => (
              <li key={h.fecha} data-reveal="" className="grid gap-x-12 gap-y-3 border-t border-[var(--blue-200)] py-9 lg:grid-cols-[17rem_1fr_20rem]">
                <p className="titular text-2xl text-azul">{h.fecha}</p>
                <div>
                  <h3 className="titulo text-2xl">{h.titulo}</h3>
                  <p className="mt-2 max-w-xl text-lg text-muted">{h.texto}</p>
                </div>
                {h.foto && (
                  <div className="deriva aspect-[16/10] overflow-clip rounded-grande">
                    <Foto nombre={h.foto} alt={altFotos[h.foto]} sizes="(min-width: 1024px) 320px, 92vw" className="size-full object-cover" />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="titulo-rectora" className="sobre-marca bg-brand py-20 text-onbrand sm:py-28">
        <div className="caja grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.8fr]">
          <h2 id="titulo-rectora" data-reveal="" className="titular text-3xl sm:text-4xl">
            Mensaje de la rectora
          </h2>
          <blockquote data-reveal="" className="space-y-6 text-xl leading-relaxed">
            {mensajeRectora.parrafos.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
            <footer className="text-lg">
              <p className="font-semibold">{mensajeRectora.autora}</p>
              <p className="text-onbrand-muted">Rectora, en el {mensajeRectora.fuente}</p>
            </footer>
          </blockquote>
        </div>
      </section>

      <nav aria-label="Sigue conociendo la USO" className="caja grid gap-x-12 py-16 md:grid-cols-3">
        {[
          ["Recorre el campus", "/nuestraInstitucion/tourUSO"],
          ["Investigación y proyección social", "/nuestraInstitucion/investigaciones"],
          ["Unidades académicas", "/nuestraInstitucion/unidadesAcademicas"],
        ].map(([nombre, href]) => (
          <Link key={href} href={href} className="titulo flex min-h-20 items-center border-b-2 border-line text-xl transition-colors hover:border-[var(--green-600)] hover:text-azul">
            {nombre}
          </Link>
        ))}
      </nav>
    </>
  );
}
