import fotos from "@/data/fotos.json";
import { archivo } from "@/lib/rutas";

/** Foto optimizada. Las versiones se generan con `npm run imagenes`. */
export default function Foto({ nombre, alt, sizes = "100vw", className = "", prioridad = false }) {
  const { anchos, w, h } = fotos[nombre];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={archivo(`/img/${nombre}-${w}.webp`)}
      srcSet={anchos.map((a) => `${archivo(`/img/${nombre}-${a}.webp`)} ${a}w`).join(", ")}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={prioridad ? "eager" : "lazy"}
      fetchPriority={prioridad ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}
