const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** Ruta de un archivo de /public. Next solo agrega el prefijo a sus propios enlaces. */
export const archivo = (ruta) => `${base}${ruta}`;
export const CATALOGO = "/Descargas/catalogo2025.pdf";
export const paginaCatalogo = (n) => archivo(`${CATALOGO}#page=${n}`);

export const menu = [
  {
    id: "oferta", nombre: "Oferta académica", href: "/ofertaAcademica", todo: "Ver las 17 carreras",
    items: [
      ["Ingeniería y Ciencias Naturales", "/ofertaAcademica/fics"],
      ["Economía y Ciencias Sociales", "/ofertaAcademica/fecs"],
      ["Ciencias Jurídicas", "/ofertaAcademica/fcj"],
      ["Escuela de Educación", "/ofertaAcademica/escuelaEducacion"],
      ["Maestrías", "/ofertaAcademica/maestrias"],
    ],
  },
  {
    id: "admision", nombre: "Admisión", href: "/admision", todo: "Cómo entrar a la USO",
    items: [
      ["Instructivo de matrícula", "/admision/instructivoMatricula"],
      ["Aranceles y calculadora", "/admision/arancelesInstitucionales"],
      ["Calendario académico", "/admision/calendarioAcademico"],
      ["Reglamentos y notas", "/admision/reglamentos"],
    ],
  },
  {
    id: "institucion", nombre: "Institución", href: "/nuestraInstitucion", todo: "Conoce la universidad",
    items: [
      ["Recorrido por el campus", "/nuestraInstitucion/tourUSO"],
      ["Investigación y proyección social", "/nuestraInstitucion/investigaciones"],
      ["Unidades académicas", "/nuestraInstitucion/unidadesAcademicas"],
    ],
  },
];

export const plataformas = [
  ["Sinapsis", "https://sinapsis.usonsonate.edu.sv/login/index.php"],
  ["Hermes", "https://hermes.usonsonate.edu.sv/login/index.php"],
  ["Correo", "https://login.microsoftonline.com/"],
  ["Biblioteca", "https://biblioteca.usonsonate.edu.sv/opac/loginform.php"],
];

export const redes = [
  ["Facebook", "https://www.facebook.com/usonsonate.edu.sv"],
  ["Instagram", "https://www.instagram.com/somos_uso/"],
  ["TikTok", "https://www.tiktok.com/@somosuso"],
  ["YouTube", "https://www.youtube.com/@universidaddesonsonate4512"],
];
export const RECORRIDO_360 = "https://website.usonsonate.edu.sv/tour/index.html";
export const SITIO_OFICIAL = "https://www.usonsonate.edu.sv";
