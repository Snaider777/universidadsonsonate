import Link from "next/link";

export const metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <div className="sobre-marca bg-brand text-onbrand">
      <div className="caja flex min-h-[60vh] flex-col items-start justify-center py-20">
        <h1 className="titular entra text-[clamp(2.4rem,7vw,5rem)]">Este salón no existe</h1>
        <p className="entra mt-4 max-w-xl text-xl text-onbrand-muted" style={{ "--i": 1 }}>
          La página cambió de lugar o la dirección tiene un error. Busca tu carrera o vuelve al inicio.
        </p>
        <p className="entra mt-8 flex flex-wrap gap-3" style={{ "--i": 2 }}>
          <Link href="/ofertaAcademica" className="btn btn-claro">
            Ver las carreras
          </Link>
          <Link href="/" className="btn btn-linea">
            Volver al inicio
          </Link>
        </p>
      </div>
    </div>
  );
}
