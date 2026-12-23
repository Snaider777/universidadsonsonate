import Foto from "./Foto";

/** Foto recortada con la forma del escudo de la universidad. */
export default function FotoEscudo({ nombre, alt, sizes, className = "", posicion = "object-center" }) {
  return (
    <div className={`escudo deriva aspect-[100/117] overflow-clip ${className}`}>
      <Foto nombre={nombre} alt={alt} sizes={sizes} className={`size-full object-cover ${posicion}`} />
    </div>
  );
}
