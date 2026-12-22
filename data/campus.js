/**
 * Plano del campus, redibujado a partir del mapa de zonificación del Catálogo Institucional 2025 (página 13).
 * Las coordenadas están en el sistema del plano original, de 1376 por 2064.
 */
export const grupos = {
  aulas: "Aulas y laboratorios",
  servicios: "Oficinas y servicios",
  deporte: "Deporte y encuentro",
  accesos: "Accesos y parqueo",
};

export const lugares = [
  { n: 13, grupo: "aulas", nombre: "Edificio A", marca: [853, 1206], formas: ["647,1160 811,1160 811,1065 911,1065 911,1160 1010,1160 1010,1254 647,1254"],
    detalle: "El edificio con más servicios. La biblioteca está en la primera planta y los centros de cómputo en la segunda.",
    contiene: ["Aulas", "Biblioteca Lic. Francisco Tomás Arévalo Castaneda", "Centros de cómputo A21, A22 y A23, con 42 computadoras cada uno", "Tecnología e informática", "Educación continua", "Comunicaciones", "Laboratorio de máquinas inteligentes", "Oficina de ingenieros"] },
  { n: 14, grupo: "aulas", nombre: "Edificio B", marca: [865, 850], formas: ["647,808 773,808 773,756 945,756 945,808 1060,808 1060,896 647,896"],
    detalle: "Aulas y el laboratorio de psicología, que cuenta con una cámara Gesell para observar y grabar prácticas.",
    contiene: ["Aulas", "Laboratorio de Psicología"] },
  { n: 15, grupo: "aulas", nombre: "Edificio C", marca: [826, 624], formas: ["647,583 1060,583 1060,672 647,672"], detalle: "Aulas, junto a la zona verde del norte.", contiene: ["Aulas"] },
  { n: 16, grupo: "aulas", nombre: "Edificio D", marca: [262, 1678], formas: ["240,1510 283,1510 283,1716 240,1716"], detalle: "Aulas, junto al acceso peatonal.", contiene: ["Aulas"] },
  { n: 18, grupo: "aulas", nombre: "Laboratorios de Ciencia y Tecnología", marca: [358, 610], formas: ["237,547 486,547 486,671 237,671"],
    detalle: "Aquí se hacen las prácticas de ingeniería y de ciencias.",
    contiene: ["Laboratorio de circuitos eléctricos", "Laboratorio de ingeniería industrial", "Laboratorio de ciencias naturales"] },
  { n: 3, grupo: "servicios", nombre: "Administración", marca: [840, 1491], formas: ["772,1405 883,1405 883,1451 918,1451 918,1532 883,1532 883,1577 772,1577"],
    detalle: "El lugar para trámites de inscripción, pagos y constancias.",
    contiene: ["Contabilidad", "Secretaría General", "Registro Académico", "Auditorio", "Sala de reuniones"] },
  { n: 12, grupo: "servicios", nombre: "Decanatos", marca: [92, 1466], formas: ["28,1390 157,1390 157,1543 28,1543"],
    detalle: "Está fuera del campus principal, al cruzar la calle.",
    contiene: ["Rectoría y Vicerrectoría", "Fiscalía", "Decanos de las facultades", "Escuela de Educación", "Investigación y Proyección Social", "Administración académica"] },
  { n: 5, grupo: "servicios", nombre: "Atención al Estudiante", marca: [354, 1812], formas: ["283,1795 420,1781 425,1823 283,1838"],
    detalle: "Orientación y apoyo para el estudio y para dificultades personales durante toda la carrera.",
    contiene: ["Unidad de Atención al Estudiante", "Aulas A1 y A2", "CDMYPE", "Centro de Agronegocios", "Clínica", "Taller de informática"] },
  { n: 4, grupo: "servicios", nombre: "Asistencia Legal", marca: [282, 1113], formas: ["240,1040 325,1040 325,1188 240,1188"],
    detalle: "Atención legal gratuita para la comunidad en lo civil y lo familiar, y práctica para estudiantes de Derecho.",
    contiene: ["Oficina de Asistencia Legal", "Sala de audiencias"] },
  { n: 10, grupo: "servicios", nombre: "Cafetín", marca: [298, 1257], formas: ["240,1197 359,1197 359,1315 240,1315"], detalle: "Para comer algo entre clases, cerca del acceso peatonal.", contiene: ["Cafetín"] },
  { n: 6, grupo: "servicios", nombre: "Baños generales", marca: [1048, 1002], formas: ["1003,948 1093,948 1093,1055 1003,1055"], detalle: "Entre el Edificio A y el Edificio B.", contiene: ["Baños"] },
  { n: 22, grupo: "deporte", nombre: "Polideportivo Dr. Mauro Alfredo Bernal Silva", marca: [430, 372], foto: "cancha", formas: ["278,306 627,194 691,388 341,500", "619,143 757,95 840,338 703,385", "345,207 471,161 489,214 361,258", "237,307 274,307 274,473 237,473"],
    detalle: "Aquí entrenan fútbol sala, baloncesto, voleibol, tenis de mesa, boxeo, taekwondo, atletismo y ajedrez.",
    contiene: ["Cancha de fútbol sala", "Cancha de baloncesto", "Gimnasio", "Sala de ajedrez", "Duchas y baños"] },
  { n: 21, grupo: "deporte", nombre: "Plaza Lic. Francisco Arévalo", marca: [662, 520], formas: ["546,498 563,488 595,458 625,458 640,469 734,469 734,543 685,543 661,573 661,583 638,592 638,600 580,600 547,574"], detalle: "Punto de encuentro entre las canchas y las aulas.", contiene: ["Plaza"] },
  { n: 17, grupo: "deporte", nombre: "Glorietas", marca: [828, 1000], formas: ["802,922 852,922 852,946 802,946", "883,922 934,922 934,946 883,946", "728,1033 779,1033 779,1057 728,1057"], detalle: "Mesas bajo techo para estudiar o descansar al aire libre.", contiene: ["Tres glorietas"] },
  { n: 1, grupo: "accesos", nombre: "Acceso peatonal", marca: [240, 1470], formas: ["222,1440 262,1440 262,1500 222,1500"], detalle: "La entrada a pie, sobre la calle Ing. Jesús Adalberto Díaz Pineda.", contiene: ["Entrada a pie"] },
  { n: 2, grupo: "accesos", nombre: "Acceso vehicular", marca: [564, 1800], formas: ["538,1772 590,1768 592,1828 538,1834"], detalle: "La entrada para carros, en el sur del campus.", contiene: ["Entrada de vehículos"] },
  { n: 19, grupo: "accesos", nombre: "Parqueo general norte", marca: [420, 905], formas: ["290,725 537,725 537,1240 380,1180 345,1160 340,1000 290,1000"], detalle: "El parqueo más grande, junto a los laboratorios.", contiene: ["Parqueo"] },
  { n: 20, grupo: "accesos", nombre: "Parqueo principal", marca: [806, 1712], formas: ["660,1655 930,1627 948,1660 955,1760 645,1790"], detalle: "Frente al edificio de administración.", contiene: ["Parqueo"] },
].map((l) => ({ ...l, id: `lugar-${l.n}` }));

/** Contorno del terreno y zonas verdes. Solo dibujo. */
export const terreno =
  "M235 240 747 65 825 120 862 138 1008 145 1042 163 1205 280 1232 376 1296 485 1330 556 1363 642 1352 682 1338 720 1283 781 1193 873 1085 1225 1026 1367 987 1491 966 1765 830 1784 272 1872Q219 1862 219 1800L219 240Z";

export const arboles = [
  [844, 186, 32], [882, 270, 32], [890, 320, 32], [903, 370, 32], [925, 405, 30], [958, 427, 32], [1007, 449, 32], [1073, 461, 32], [1133, 466, 32],
  [830, 387, 32], [790, 476, 32], [862, 482, 32], [948, 494, 32], [1139, 567, 16], [1139, 638, 16], [1138, 733, 16], [1138, 800, 16], [1138, 887, 16],
  [527, 530, 16], [532, 605, 16], [537, 679, 16], [412, 702, 32], [272, 697, 16], [318, 697, 16], [360, 697, 16],
  [557, 771, 16], [557, 819, 16], [557, 877, 16], [557, 933, 16], [557, 974, 16], [557, 1034, 16], [557, 1093, 16], [557, 1149, 16], [557, 1209, 16],
  [835, 732, 32], [719, 928, 16], [652, 957, 16], [694, 960, 16], [660, 1013, 16], [679, 1045, 16], [652, 1068, 16], [725, 1122, 16], [797, 1111, 16],
  [1044, 1174, 16], [1037, 1210, 16], [376, 1201, 16], [377, 1243, 16], [372, 1351, 16], [427, 1378, 16], [498, 1356, 16], [351, 1397, 16],
  [714, 1345, 32], [674, 1370, 32], [716, 1412, 32], [795, 1365, 32], [893, 1354, 32], [957, 1357, 32], [958, 1441, 32], [956, 1546, 32], [957, 1617, 32],
  [359, 1471, 32], [428, 1447, 32], [488, 1428, 32], [450, 1511, 32], [460, 1621, 32], [688, 1557, 16], [910, 1581, 16], [894, 1612, 16], [838, 1621, 16], [764, 1627, 16], [710, 1630, 16],
  [321, 1686, 16], [394, 1679, 16], [464, 1671, 16], [514, 1667, 16], [564, 1674, 16],
];

/** Caminos principales. */
export const caminos = [
  "M608 600V1390", "M608 1390V1770", "M262 1470 590 1360", "M638 1106H1040", "M638 930H760",
];
