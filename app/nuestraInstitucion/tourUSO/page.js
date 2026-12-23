import Encabezado from "@/Components/Global/Encabezado";
import MapaUSO from "@/Components/Locale/nuestraInstitucion/tourUSO/MapaUSO";
import Recorrido360 from "@/Components/Locale/nuestraInstitucion/tourUSO/Recorrido360";
import { lugares } from "@/data/campus";

export const metadata = { title: "Recorrido por el campus", description: "Plano interactivo del campus de la Universidad de Sonsonate y recorrido virtual en 360 grados." };

export default function TourUSO() {
  return (
    <>
      <Encabezado titulo="Ubícate en el campus antes de llegar" texto={`${lugares.length} lugares en un plano interactivo, y un recorrido en 360 grados.`} migas={[["Institución", "/nuestraInstitucion"]]} />
      <MapaUSO />
      <Recorrido360 />
    </>
  );
}
