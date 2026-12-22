/* =========================================================
   CONFIGURACIÓN Y LISTA DE CURSOS
   ---------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para:
     - Cambiar el enlace del formulario de Google.
     - Agregar, quitar o modificar cursos.
   ========================================================= */

/* 1. Pega aquí el enlace de tu formulario de Google
      (en Google Forms: botón "Enviar" > ícono de enlace > copiar). */
const ENLACE_FORMULARIO = "https://forms.gle/REEMPLAZA-ESTE-ENLACE";

/* 2. LISTA DE CURSOS
   Para agregar un curso, copia un bloque { ... }, pégalo al final
   (no olvides la coma entre bloques) y cambia sus datos.

   Campos:
     titulo       → Nombre del curso.
     plataforma   → Quién lo ofrece (Google, Coursera, etc.).
     categoria    → Se usa para los filtros. Escríbela siempre igual.
     duracion     → Texto libre, ej. "10 horas".
     nivel        → "Básico", "Intermedio" o "Avanzado".
     descripcion  → Una o dos frases.
     enlace       → URL del curso.
     nuevo        → true para mostrar la etiqueta "Nuevo"; false si no.
*/
const CURSOS = [
  {
    titulo: "Fundamentos de marketing digital",
    plataforma: "Google Actívate",
    categoria: "Marketing",
    duracion: "40 horas",
    nivel: "Básico",
    descripcion: "Aprende cómo funcionan las redes sociales, buscadores y anuncios para dar a conocer un negocio en internet.",
    enlace: "https://grow.google/intl/es/",
    nuevo: true,
  },
  {
    titulo: "Excel para el trabajo",
    plataforma: "Capacítate para el Empleo",
    categoria: "Ofimática",
    duracion: "20 horas",
    nivel: "Básico",
    descripcion: "Fórmulas, tablas y gráficas: la herramienta que más te van a pedir en cualquier oficina.",
    enlace: "https://capacitateparaelempleo.org/",
    nuevo: false,
  },
  {
    titulo: "Diseño web responsivo",
    plataforma: "freeCodeCamp",
    categoria: "Tecnología",
    duracion: "300 horas",
    nivel: "Intermedio",
    descripcion: "Crea páginas web con HTML y CSS desde cero, con proyectos prácticos y certificado gratuito.",
    enlace: "https://www.freecodecamp.org/espanol/",
    nuevo: false,
  },
  {
    titulo: "Introducción a la ciberseguridad",
    plataforma: "Cisco Skills for All",
    categoria: "Tecnología",
    duracion: "6 horas",
    nivel: "Básico",
    descripcion: "Protege tus datos y entiende los riesgos más comunes en internet y en el trabajo.",
    enlace: "https://www.netacad.com/",
    nuevo: true,
  },
  {
    titulo: "Finanzas personales",
    plataforma: "Capacítate para el Empleo",
    categoria: "Finanzas",
    duracion: "8 horas",
    nivel: "Básico",
    descripcion: "Organiza tu dinero, haz un presupuesto y aprende a ahorrar desde tu primer sueldo.",
    enlace: "https://capacitateparaelempleo.org/",
    nuevo: false,
  },
  {
    titulo: "Comunicación efectiva y trabajo en equipo",
    plataforma: "Google Actívate",
    categoria: "Habilidades blandas",
    duracion: "10 horas",
    nivel: "Básico",
    descripcion: "Expresa tus ideas con claridad, escucha mejor y colabora con otras personas.",
    enlace: "https://grow.google/intl/es/",
    nuevo: false,
  },
  {
    titulo: "Fundamentos de Microsoft Azure",
    plataforma: "Microsoft Learn",
    categoria: "Tecnología",
    duracion: "12 horas",
    nivel: "Intermedio",
    descripcion: "Conoce qué es la nube y cómo la usan las empresas. Ideal para iniciar en el área de TI.",
    enlace: "https://learn.microsoft.com/es-mx/training/",
    nuevo: false,
  },
  {
    titulo: "Cómo preparar tu CV y tu entrevista",
    plataforma: "Capacítate para el Empleo",
    categoria: "Habilidades blandas",
    duracion: "5 horas",
    nivel: "Básico",
    descripcion: "Haz un currículum que destaque y llega preparado a tus primeras entrevistas de trabajo.",
    enlace: "https://capacitateparaelempleo.org/",
    nuevo: true,
  },
  {
    titulo: "Inglés para el trabajo",
    plataforma: "edX",
    categoria: "Idiomas",
    duracion: "30 horas",
    nivel: "Intermedio",
    descripcion: "Vocabulario y frases para correos, reuniones y entrevistas en inglés.",
    enlace: "https://www.edx.org/es",
    nuevo: false,
  },
];
