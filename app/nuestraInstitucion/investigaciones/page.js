import Encabezado from "@/Components/Global/Encabezado";
import { centros, laboratorios, lineas, programas } from "@/data/institucion";
import { paginaCatalogo } from "@/lib/rutas";

export const metadata = { title: "Investigación y proyección social", description: "Centros, laboratorios, líneas de investigación y programas para la comunidad de la Universidad de Sonsonate." };

export default function Investigaciones() {
  return (
    <>
      <Encabezado titulo="Investigar aquí, resolver aquí" texto="Dos centros, cuatro laboratorios y programas que llegan a empresas, cooperativas y familias de Sonsonate." migas={[["Institución", "/nuestraInstitucion"]]} foto="computo" fotoAlt="Centro de cómputo de la USO con filas de computadoras" posicion="object-[100%_50%]" />

      <section aria-labelledby="titulo-centros" className="caja py-16 sm:py-24">
        <h2 id="titulo-centros" className="titular text-3xl sm:text-4xl">
          Dos centros de investigación
        </h2>
        <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          {centros.map((c) => (
            <article key={c.siglas} data-reveal="" className="border-t-2 border-[var(--blue-800)] pt-6">
              <h3>
                <span className="titular block text-6xl text-azul sm:text-7xl">{c.siglas}</span>
                <span className="titulo mt-3 block text-xl">{c.nombre}</span>
              </h3>
              <p className="mt-3 text-lg text-muted">{c.texto}</p>
              <p className="mt-3 font-medium">{c.lugar}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="titulo-labs" className="sobre-marca bg-brand py-16 text-onbrand sm:py-24">
        <div className="caja grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.8fr]">
          <h2 id="titulo-labs" data-reveal="" className="titular text-3xl sm:text-4xl">
            Laboratorios para practicar de verdad
          </h2>
          <dl>
            {laboratorios.map((l) => (
              <div key={l.nombre} data-reveal="" data-tipo="lado" className="grid gap-x-8 gap-y-1 border-t border-white/20 py-5 sm:grid-cols-[15rem_1fr]">
                <dt className="titulo text-xl">{l.nombre}</dt>
                <dd className="text-lg text-onbrand-muted">{l.uso}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="titulo-lineas" className="caja grid gap-x-16 gap-y-8 py-16 sm:py-24 lg:grid-cols-[1fr_1.8fr]">
        <div>
          <h2 id="titulo-lineas" className="titular text-3xl sm:text-4xl">
            Diez líneas de investigación
          </h2>
          <a href={paginaCatalogo(21)} className="enlace mt-3 inline-flex min-h-11 items-center">
            Leer más en el catálogo
          </a>
        </div>
        <ul className="border-t-2 border-[var(--blue-800)] sm:columns-2 sm:gap-x-10">
          {lineas.map((l) => (
            <li key={l} className="titulo flex min-h-16 break-inside-avoid items-center border-b border-line py-3 text-lg leading-snug">
              {l}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="titulo-programas" className="bg-[var(--blue-50)] py-16 sm:py-24">
        <div className="caja">
          <h2 id="titulo-programas" data-reveal="" className="titular max-w-2xl text-3xl sm:text-4xl">
            Lo que la universidad hace por la comunidad
          </h2>
          <ul className="mt-10 grid gap-x-16 md:grid-cols-2">
            {programas.map((p) => (
              <li key={p.nombre} data-reveal="" className="border-t border-[var(--blue-200)] py-7">
                <h3 className="titulo text-2xl text-azul">{p.nombre}</h3>
                <p className="mt-2 text-lg">{p.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
