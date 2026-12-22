import { Suspense } from "react";
import Encabezado from "@/Components/Global/Encabezado";
import Explorador from "@/Components/Locale/ofertaAcademica/Explorador";

export const metadata = {
  title: "Oferta académica",
  description: "Busca, filtra y compara las 17 carreras activas de la Universidad de Sonsonate.",
};

export default function OfertaAcademica() {
  return (
    <>
      <Encabezado
        titulo="17 carreras para comparar a tu ritmo"
        texto="Filtra por facultad, modalidad o duración, y pon hasta tres lado a lado."
        foto="estudiantes"
        fotoAlt="Estudiantes de la USO con sus cuadernos en el jardín del campus"
        posicion="object-[42%_50%]"
      />
      <Suspense fallback={<p className="caja py-20">Cargando las carreras</p>}>
        <Explorador />
      </Suspense>
    </>
  );
}
