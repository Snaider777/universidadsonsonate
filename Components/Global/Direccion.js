"use client";

import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

/** `useSearchParams` saca del HTML todo lo que lo rodea, por eso vive solo en este componente que no muestra nada. */
function Lector({ avisar }) {
  const cadena = useSearchParams().toString();
  useLayoutEffect(() => avisar(), [cadena, avisar]);
  return null;
}

/**
 * Une el estado de una vista con los parámetros de la dirección, para poder compartirla.
 * `cadena` es lo que debe quedar en la dirección. `alLeer` recibe los parámetros al abrir la página
 * y cada vez que cambian desde fuera, por ejemplo con un enlace del menú o el botón Atrás. Debe ser estable.
 */
export default function Direccion({ cadena, alLeer }) {
  const conocida = useRef(null);
  const [listo, setListo] = useState(false);

  // Se lee la dirección real y no el aviso, porque al escribir rápido los avisos llegan tarde.
  const avisar = useCallback(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.toString() === conocida.current) return;
    conocida.current = q.toString();
    alLeer(q);
    setListo(true);
  }, [alLeer]);

  useEffect(() => {
    if (!listo || cadena === conocida.current) return;
    conocida.current = cadena;
    window.history.replaceState(null, "", window.location.pathname + (cadena ? `?${cadena}${window.location.hash}` : ""));
  }, [cadena, listo]);

  return (
    <Suspense fallback={null}>
      <Lector avisar={avisar} />
    </Suspense>
  );
}
