"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import Foto from "@/Components/Global/Foto";
import { archivo } from "@/lib/rutas";

const clips = [
  { id: "futbol", nombre: "Fútbol sala", video: "fut", alt: "Jugadoras durante un partido de fútbol sala en la cancha de la USO" },
  { id: "taekwondo", nombre: "Taekwondo", video: "twd", alt: "Dos estudiantes en un combate de práctica de taekwondo" },
  { id: "baloncesto", nombre: "Baloncesto", video: "bb", alt: "Partido de baloncesto en la cancha al aire libre" },
  { id: "ajedrez", nombre: "Ajedrez", video: "kc", alt: "Estudiantes jugando ajedrez en una mesa del campus" },
];

function Clip({ clip, activo, alternar }) {
  const video = useRef(null);
  return (
    <li className="w-[78vw] max-w-sm shrink-0 snap-start sm:w-auto sm:max-w-none">
      <button
        type="button"
        aria-pressed={activo}
        aria-label={`${activo ? "Pausar" : "Reproducir"} el video de ${clip.nombre}`}
        onClick={() => {
          if (activo) video.current?.pause();
          alternar(activo ? null : clip.id);
        }}
        className="group relative block aspect-[3/4] w-full overflow-hidden rounded-grande bg-brand-deep text-left"
      >
        <Foto nombre={`video-${clip.id}`} alt={clip.alt} sizes="(min-width: 640px) 25vw, 78vw" className="size-full object-cover transition-transform duration-700 ease-suave group-hover:scale-105" />
        {activo && (
          <video ref={video} src={archivo(`/videos/${clip.video}.mp4`)} autoPlay loop muted playsInline aria-hidden="true" className="absolute inset-0 size-full object-cover" />
        )}
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[rgb(10_28_56/0.92)] to-transparent p-5 pt-20 text-white">
          <span className="titulo text-xl">{clip.nombre}</span>
          <span className="flex size-11 items-center justify-center rounded-full bg-white text-[var(--blue-800)]">
            {activo ? <Pause aria-hidden="true" className="size-5" /> : <Play aria-hidden="true" className="ml-0.5 size-5" />}
          </span>
        </span>
      </button>
    </li>
  );
}

/** Vida en el campus. El video corre solo si la persona lo pide, y uno a la vez. */
export default function VidaUSO() {
  const [activo, setActivo] = useState(null);
  return (
    <section aria-labelledby="titulo-vida" className="overflow-hidden py-20 sm:py-28">
      <div className="caja">
        <div className="grid gap-x-14 gap-y-5 lg:grid-cols-2 lg:items-end">
          <h2 id="titulo-vida" data-reveal="" className="titular text-[clamp(2rem,4.6vw,3.5rem)]">
            También se aprende fuera del aula
          </h2>
          <p data-reveal="" className="max-w-xl text-lg text-muted">
            La Unidad de Deportes entrena fútbol sala, baloncesto, voleibol, ajedrez, tenis de mesa, boxeo, taekwondo y atletismo. En arte están el grupo de teatro
            Camaleones USO y el grupo de música andina Yulutepet.
          </p>
        </div>
        <ul data-reveal="" className="-mx-5 mt-12 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-5 sm:overflow-visible sm:p-0">
          {clips.map((c) => (
            <Clip key={c.id} clip={c} activo={activo === c.id} alternar={setActivo} />
          ))}
        </ul>
      </div>
    </section>
  );
}
