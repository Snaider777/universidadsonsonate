# Universidad de Sonsonate Website

A complete website for the Universidad de Sonsonate in El Salvador. It started as a class project by a team of students, and this version finishes the pages that were pending and redesigns the whole site. Future students can find a degree, compare up to three, calculate what a term costs, check the academic calendar and walk the campus on an interactive map.

This is an academic project. It is not the official site of the university, which lives at [usonsonate.edu.sv](https://www.usonsonate.edu.sv).

![Home page with a degree search over an aerial photo of the campus](docs/inicio.jpg)

## What you can do

- Search the 17 degrees with everyday words, such as lawyer or programming, and get suggestions while typing
- Filter by faculty, format and length, compare up to three degrees side by side and share the result, because the filters stay in the address
- Calculate the cost of a term with the 2025 fees, including first year courses and laboratories
- Explore the 2025 academic calendar by month or as a list, filtered by enrollment, exams, payments or holidays
- Tick off the enrollment documents in a checklist that remembers your progress
- Find out the grade you need in the final exam, using the rules of the evaluation regulation
- Tour an interactive campus map with 18 places, and open the official 360 degree tour

![Interactive campus map with the contents of a building](docs/campus.png)

## Data

Every degree, fee, date, rule and institutional text comes from the 2025 Institutional Catalog, which is included in `public/Descargas/catalogo2025.pdf`. The files in `data/` note the page each set comes from. Prices and dates can change, so always confirm them with the university.

## Design and accessibility

- The colors come from the university shield and live as tokens in `styles/tokens.css`, with AA contrast checked for every text pair
- The shield shape works as a photo frame, as the entrance of the home page and as the step marker in the enrollment guide
- All motion stops when the visitor asks for reduced motion, and the content is visible without JavaScript
- Menus, tabs, search suggestions, dialogs and the calendar work with a keyboard and carry labels for screen readers
- Photos are served as WebP in several sizes, and videos load only when the visitor plays them

## Tech stack

Next.js 15 (App Router), React 19, Tailwind CSS 3, Framer Motion and Lucide icons. The cost, grade, calendar and search logic lives in `lib/` and has tests with the Node.js test runner.

## Getting started

You need Node.js 20.11 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # logic tests
npm run build      # production build
npm run export     # static site in /out, ready for GitHub Pages
npm run imagenes   # regenerates the photos in public/img
```

## Who did what

The original version was built by a team in separate branches, and the commit history shows where each part came from. In that version I wrote these parts.

- The first version of the site, including the navigation bar, the mission, vision and history section, the partner agreements carousel, the campus section and the news block
- The welcome section, the academic offer slider with its filter and the hero section
- The virtual tour components for the campus, the laboratories and the map
- The initial folder organization of the components by page

Other classmates added the faculty routes, the academic offer pages, the videos, the rector's message and later fixes. You can find them in the [contributors list](https://github.com/Snaider777/universidadsonsonate/graphs/contributors), mainly [Eduarcito](https://github.com/Eduarcito), [CH4P3R](https://github.com/CH4P3R) and [YeriZ0](https://github.com/YeriZ0).

I later finished and redesigned the site on my own, with AI assisted development. That work covers the design system, the admission section, the degree explorer, the calculators, the calendar, the campus map and the data taken from the catalog.

## Español

Un sitio completo para la Universidad de Sonsonate, en El Salvador. Empezó como proyecto de clase de un equipo de estudiantes, y esta versión termina las páginas que estaban pendientes y rediseña todo el sitio. Quien quiere estudiar puede encontrar su carrera, comparar hasta tres, calcular cuánto cuesta un ciclo, revisar el calendario académico y recorrer el campus en un plano interactivo.

Es un proyecto académico. No es el sitio oficial de la universidad, que está en [usonsonate.edu.sv](https://www.usonsonate.edu.sv).

### Qué puedes hacer

- Buscar entre las 17 carreras con palabras de todos los días, como abogado o programación, con sugerencias mientras escribes
- Filtrar por facultad, modalidad y duración, comparar hasta tres carreras y compartir el resultado, porque los filtros quedan en la dirección
- Calcular el costo de un ciclo con los aranceles de 2025, con cursos de ingreso y laboratorios
- Ver el calendario académico 2025 por mes o en lista, filtrado por inscripción, exámenes, pagos o asuetos
- Marcar los documentos de matrícula en una lista que recuerda tu avance
- Saber qué nota necesitas en el examen final, con las reglas del reglamento de evaluación
- Recorrer un plano interactivo del campus con 18 lugares y abrir el recorrido oficial en 360 grados

### Datos

Las carreras, los aranceles, las fechas, las reglas y los textos institucionales salen del Catálogo Institucional 2025, incluido en `public/Descargas/catalogo2025.pdf`. Los archivos de `data/` indican la página de donde viene cada grupo. Los precios y las fechas pueden cambiar, así que confírmalos siempre con la universidad.

### Cómo ejecutarlo

Necesitas Node.js 20.11 o superior. Los comandos son los mismos de la sección en inglés.

### Quién hizo qué

La versión original la hizo un equipo en ramas separadas, y el historial de commits muestra qué hizo cada quien. En esa versión escribí la primera base del sitio con la navegación, la sección de misión, visión e historia, los convenios y las noticias, además de la bienvenida, el slider de oferta académica, la portada y los componentes del recorrido virtual.

Otros compañeros agregaron las rutas de las facultades, las páginas de oferta académica, los videos, el mensaje de la rectora y correcciones posteriores. Los puedes ver en la [lista de colaboradores](https://github.com/Snaider777/universidadsonsonate/graphs/contributors), sobre todo [Eduarcito](https://github.com/Eduarcito), [CH4P3R](https://github.com/CH4P3R) y [YeriZ0](https://github.com/YeriZ0).

Después terminé y rediseñé el sitio por mi cuenta, con desarrollo asistido por IA. Ese trabajo incluye el sistema de diseño, la sección de admisión, el explorador de carreras, las calculadoras, el calendario, el plano del campus y los datos tomados del catálogo.
