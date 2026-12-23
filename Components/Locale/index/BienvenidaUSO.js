import Link from "next/link";
import FotoEscudo from "@/Components/Global/FotoEscudo";
import { mensajeRectora } from "@/data/institucion";

export default function BienvenidaUSO() {
  return (
    <section aria-labelledby="titulo-bienvenida" className="overflow-hidden py-20 sm:py-28">
      <div className="caja grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
        <div className="relative mx-auto w-full max-w-md pb-10 pr-20 sm:pr-28">
          <div data-reveal="" data-tipo="escudo">
            <FotoEscudo nombre="muro" alt="Cuatro estudiantes frente al muro verde de la USO" sizes="(min-width: 640px) 336px, 70vw" posicion="object-[50%_70%]" />
          </div>
          <div data-reveal="" data-tipo="escudo" style={{ "--i": 2 }} className="absolute bottom-0 right-0 w-[46%]">
            <div className="escudo bg-surface p-[5%]">
              <FotoEscudo nombre="banca" alt="Dos estudiantes sentados junto a la torre de la universidad" sizes="200px" posicion="object-[50%_78%]" />
            </div>
          </div>
        </div>
        <div>
          <h2 id="titulo-bienvenida" className="sr-only">
            Bienvenida de la rectora
          </h2>
          <blockquote data-reveal="">
            <p className="titular text-[clamp(1.7rem,3.6vw,2.9rem)] leading-[1.14] text-azul">«{mensajeRectora.destacado}»</p>
            <footer className="mt-7">
              <p className="font-semibold">{mensajeRectora.autora}</p>
              <p className="text-muted">{mensajeRectora.cargo}</p>
            </footer>
          </blockquote>
          <p data-reveal="" className="mt-8 max-w-xl text-lg text-muted">
            La USO abrió en 1982 con 286 estudiantes. Hoy atiende a unos 2,900 en tres facultades, una escuela de educación y un programa de maestría.
          </p>
          <p data-reveal="" className="mt-7">
            <Link href="/nuestraInstitucion" className="btn btn-borde">
              Conoce la universidad
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
