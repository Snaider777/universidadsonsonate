import Encabezado from "@/Components/Global/Encabezado";
import { contactos, unidades } from "@/data/institucion";
import { paginaCatalogo } from "@/lib/rutas";

export const metadata = { title: "Unidades académicas", description: "Las unidades, direcciones y centros que forman la Universidad de Sonsonate, con sus contactos." };

export default function UnidadesAcademicas() {
  return (
    <>
      <Encabezado titulo="¿Quién se encarga de qué?" texto="Las unidades de la universidad y los contactos que más usa un estudiante." migas={[["Institución", "/nuestraInstitucion"]]} foto="biblioteca" fotoAlt="Cuatro estudiantes alrededor de una computadora en la biblioteca" />
      <div className="caja py-16 sm:py-24">
        <section aria-labelledby="titulo-contactos">
          <h2 id="titulo-contactos" className="titular text-3xl sm:text-4xl">
            Contactos directos
          </h2>
          <ul className="mt-8 border-t-2 border-[var(--blue-800)]">
            {contactos.map((c) => (
              <li key={c.nombre} className="grid items-baseline gap-x-10 gap-y-1 border-b border-line py-5 lg:grid-cols-[1fr_1.2fr_20rem]">
                <h3 className="titulo text-xl">{c.nombre}</h3>
                <p className="text-muted">{c.para}</p>
                <p className="flex flex-wrap gap-x-6 lg:flex-col lg:items-end">
                  <a href={`tel:+503${c.telefono.replace(" ", "")}`} className="enlace dato inline-flex min-h-11 items-center text-lg">
                    {c.telefono}
                  </a>
                  {c.correo && (
                    <a href={`mailto:${c.correo}`} className="enlace inline-flex min-h-11 items-center [overflow-wrap:anywhere]">
                      {c.correo}
                    </a>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="titulo-unidades" className="mt-20">
          <h2 id="titulo-unidades" className="titular text-3xl sm:text-4xl">
            Cómo se organiza la USO
          </h2>
          {unidades.map((u) => (
            <div key={u.grupo} data-reveal="" className="mt-8 grid gap-x-12 gap-y-3 border-t border-line pt-7 lg:grid-cols-[17rem_1fr]">
              <h3 className="titulo text-xl text-azul">{u.grupo}</h3>
              <ul className="grid gap-x-10 gap-y-2.5 text-lg sm:grid-cols-2">
                {u.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
          <a href={paginaCatalogo(10)} className="enlace mt-8 inline-flex min-h-11 items-center">
            Ver el organigrama en el catálogo
          </a>
        </section>
      </div>
    </>
  );
}
