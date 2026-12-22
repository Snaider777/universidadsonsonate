import Link from "next/link";
import FotoEscudo from "./FotoEscudo";

/** Encabezado de las páginas interiores, con la foto dentro del escudo. */
export default function Encabezado({ titulo, texto, migas = [], foto, fotoAlt = "", posicion, children }) {
  return (
    <div className="sobre-marca overflow-hidden bg-brand text-onbrand">
      <div className={`caja grid items-center gap-10 py-12 sm:py-14 ${foto ? "lg:grid-cols-[1.6fr_1fr]" : ""}`}>
        <div>
          {migas.length > 0 && (
            <nav aria-label="Ruta de navegación">
              <ol className="entra flex flex-wrap items-center gap-x-2 text-onbrand-muted">
                {[["Inicio", "/"], ...migas].map(([nombre, href], i) => (
                  <li key={href} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden="true">/</span>}
                    <Link href={href} className="inline-flex min-h-11 items-center hover:text-onbrand hover:underline">
                      {nombre}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <h1 className="titular entra mt-2 max-w-4xl hyphens-auto text-[clamp(2.1rem,5.4vw,4.25rem)]" style={{ "--i": 1 }}>
            {titulo}
          </h1>
          {texto && (
            <p className="entra mt-5 max-w-2xl text-lg text-onbrand-muted sm:text-xl" style={{ "--i": 2 }}>
              {texto}
            </p>
          )}
          {children && (
            <div className="entra mt-8" style={{ "--i": 3 }}>
              {children}
            </div>
          )}
        </div>
        {foto && (
          <div className="entra-escudo ml-auto hidden w-full max-w-[17.5rem] lg:block">
            <FotoEscudo nombre={foto} alt={fotoAlt} posicion={posicion} sizes="280px" prioridad />
          </div>
        )}
      </div>
    </div>
  );
}
