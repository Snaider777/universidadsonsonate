/** Quita tildes y mayúsculas para comparar textos de búsqueda. */
export const normalizar = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/** Busca todas las palabras de `consulta` en el nombre, el resumen y las palabras clave de cada carrera. */
export function buscarCarreras(carreras, consulta) {
  const palabras = normalizar(consulta).split(/\s+/).filter(Boolean);
  if (!palabras.length) return carreras;
  const puntaje = (c) => {
    const nombre = normalizar(c.nombre);
    const todo = `${nombre} ${normalizar(c.claves)} ${normalizar(c.resumen)}`;
    if (!palabras.every((p) => todo.includes(p))) return 0;
    return palabras.every((p) => nombre.includes(p)) ? 2 : 1;
  };
  return carreras
    .map((c) => [c, puntaje(c)])
    .filter(([, p]) => p > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([c]) => c);
}
