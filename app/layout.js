import "@fontsource-variable/encode-sans/wdth.css";
import "@/styles/globals.css";
import SubNavBar from "@/Components/Global/SubNavBar";
import Navbar from "@/Components/Global/NavBar";
import Footer from "@/Components/Global/Footer";
import Movimiento from "@/Components/Global/Movimiento";

export const metadata = {
  title: { default: "Universidad de Sonsonate", template: "%s, Universidad de Sonsonate" },
  description:
    "Las 17 carreras de la Universidad de Sonsonate, cuánto cuestan, cuándo inscribirse y cómo es el campus. Proyecto académico de estudiantes.",
  // No es el sitio oficial, así que se pide a los buscadores que no lo muestren.
  robots: { index: false },
};
export const viewport = { themeColor: "#0f2a52" };

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <a href="#contenido" className="no-imprimir btn btn-principal fixed left-4 top-4 z-50 -translate-y-24 focus:translate-y-0">
          Saltar al contenido
        </a>
        <Movimiento>
          <SubNavBar />
          <Navbar />
          <main id="contenido" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </Movimiento>
      </body>
    </html>
  );
}
