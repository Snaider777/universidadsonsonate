"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";

/** Muestra con una transición lo que entra en pantalla. Sin JavaScript todo se ve desde el inicio. */
export default function Movimiento({ children }) {
  const ruta = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const relojes = [];
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          e.target.dataset.reveal = "visible";
          io.unobserve(e.target);
          relojes.push(setTimeout(() => (e.target.dataset.reveal = "listo"), 1600));
        }
      },
      // El margen de arriba cuenta como visto lo que se saltó con un enlace o con la tecla Fin.
      { rootMargin: "100000px 0px -8% 0px" },
    );
    const cuadro = requestAnimationFrame(() => {
      for (const el of document.querySelectorAll("[data-reveal]")) {
        if (el.getBoundingClientRect().top < window.innerHeight) continue;
        el.dataset.reveal = "espera";
        io.observe(el);
      }
    });
    return () => {
      cancelAnimationFrame(cuadro);
      relojes.forEach(clearTimeout);
      io.disconnect();
      for (const el of document.querySelectorAll('[data-reveal="espera"]')) el.dataset.reveal = "";
    };
  }, [ruta]);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
