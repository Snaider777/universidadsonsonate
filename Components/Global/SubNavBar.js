import { plataformas, SITIO_OFICIAL } from "@/lib/rutas";

/** Barra superior con las plataformas de estudiantes y el aviso de que este no es el sitio oficial. */
export default function SubNavBar() {
  return (
    <section aria-label="Aviso y plataformas" className="no-imprimir sobre-marca bg-brand-deep text-sm text-onbrand">
      <div className="caja flex flex-wrap items-center justify-between gap-x-6">
        <p className="py-2 text-onbrand-muted">
          Proyecto académico de estudiantes.{" "}
          <a href={SITIO_OFICIAL} className="font-medium text-onbrand underline underline-offset-4">
            Ir al sitio oficial
          </a>
        </p>
        <nav aria-label="Plataformas para estudiantes" className="hidden md:block">
          <ul className="flex gap-1">
            {plataformas.map(([nombre, href]) => (
              <li key={nombre}>
                <a href={href} className="inline-flex min-h-9 items-center px-3 hover:underline hover:underline-offset-4">
                  {nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
