/** Unidades académicas que imparten carreras, según el Catálogo Institucional 2025. */
export const facultades = [
  {
    id: "fics",
    nombre: "Ingeniería y Ciencias Naturales",
    completo: "Facultad de Ingeniería y Ciencias Naturales",
    resumen:
      "Cuatro ingenierías y dos carreras técnicas, con prácticas en los laboratorios STEAM, IoT, Industria 4.0 y Tecnologías Inmersivas.",
    descripcion:
      "Aquí se forman quienes diseñan, construyen y mantienen sistemas. Las prácticas se hacen en el Centro de Investigación, Desarrollo e Innovación, dentro del campus, y en el centro agroalimentario de San José La Majada, en Juayúa.",
    inscripcion: "Días 3 y 4 de la semana de inscripción ordinaria",
  },
  {
    id: "fecs",
    nombre: "Economía y Ciencias Sociales",
    completo: "Facultad de Economía y Ciencias Sociales",
    resumen:
      "Contaduría, administración, psicología y mercadeo, con laboratorio de psicología y cámara Gesell.",
    descripcion:
      "Reúne las carreras que trabajan con empresas y personas. Desde esta facultad se coordina también el centro CDMYPE, que asesora a micro y pequeñas empresas de Sonsonate y del sur de Ahuachapán.",
    inscripcion: "Día 2 de la semana de inscripción ordinaria",
  },
  {
    id: "fcj",
    nombre: "Ciencias Jurídicas",
    completo: "Facultad de Ciencias Jurídicas",
    resumen:
      "La carrera de Derecho, con práctica real en la Oficina de Asistencia Legal que atiende gratis a la comunidad.",
    descripcion:
      "Forma profesionales del Derecho que aprenden atendiendo casos reales. La Oficina de Asistencia Legal da servicio gratuito en las áreas civil y de familia a personas de escasos recursos.",
    inscripcion: "Día 5 de la semana de inscripción ordinaria",
  },
  {
    id: "escuelaEducacion",
    nombre: "Escuela de Educación",
    completo: "Escuela de Educación",
    resumen:
      "Cinco licenciaturas para quienes quieren enseñar, desde educación básica hasta matemática.",
    descripcion:
      "Prepara docentes para básica, tercer ciclo y bachillerato. El ingreso incluye un curso propedéutico y una prueba psicológica, y en Educación Física también una prueba física.",
    inscripcion: "Día 1 de la semana de inscripción ordinaria",
  },
  {
    id: "maestrias",
    nombre: "Maestrías",
    completo: "Maestrías",
    resumen: "Posgrado no presencial en neuropsicología aplicada al aprendizaje.",
    descripcion:
      "Estudios de posgrado para docentes y profesionales de la psicología. Se imparten en modalidad no presencial, en la plataforma Hermes.",
    inscripcion: "Día 6 de la semana de inscripción ordinaria",
  },
];

export const facultadPorId = (id) => facultades.find((f) => f.id === id);
