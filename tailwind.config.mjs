/** Los colores apuntan a los tokens semánticos de styles/tokens.css. No se usan colores sueltos en los componentes. */
export default {
  // En pantallas táctiles el color de hover se quedaba pegado después de tocar.
  future: { hoverOnlyWhenSupported: true },
  content: ["./Components/**/*.js", "./app/**/*.js", "./data/**/*.js"],
  theme: {
    extend: {
      colors: {
        surface: "var(--surface)",
        sunken: "var(--surface-sunken)",
        brand: { DEFAULT: "var(--surface-brand)", deep: "var(--surface-brand-deep)" },
        ink: "var(--text)",
        muted: "var(--text-muted)",
        azul: "var(--text-brand)",
        onbrand: { DEFAULT: "var(--text-on-brand)", muted: "var(--text-on-brand-muted)" },
        line: { DEFAULT: "var(--line)", strong: "var(--line-strong)" },
        action: { DEFAULT: "var(--action)", hover: "var(--action-hover)", soft: "var(--action-soft)" },
        ok: { DEFAULT: "var(--ok)", soft: "var(--ok-soft)" },
        warn: { DEFAULT: "var(--warn)", soft: "var(--warn-soft)" },
        danger: { DEFAULT: "var(--danger)", soft: "var(--danger-soft)" },
        verde: { DEFAULT: "var(--green-600)", vivo: "var(--green-400)" },
      },
      borderRadius: { chico: "var(--radius-s)", medio: "var(--radius-m)", grande: "var(--radius-l)" },
      fontFamily: { sans: "var(--font-sans)" },
      transitionTimingFunction: { suave: "var(--ease-out)" },
    },
  },
  // El em de una media query sigue el tamaño de letra del visitante, así que solo aplica en el teléfono con la letra muy grande.
  plugins: [({ addVariant }) => addVariant("letra-grande", "@media (max-width: 15em)")],
};
