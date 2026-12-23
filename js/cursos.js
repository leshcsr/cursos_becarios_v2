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
    titulo: "Liderazgo",
    plataforma: "Fundación Carlos Slim",
    categoria: "Soft Skills",
    duracion: "18 horas",
    nivel: "Básico",
    descripcion: "Esta capacitación te brinda una visión integral de los elementos que constituyen el liderazgo a nivel organizacional. Conocerás los diferentes tipos de liderazgo que existen y las pautas de trabajo en equipo para alcanzar una cultura de excelencia y una visión estratégica.",
    enlace: "https://capacitateparaelempleo.org/cursos/view/151",
    nuevo: true,
  },
  {
    titulo: "Mente Hábil",
    plataforma: "Capacítate para el Empleo",
    categoria: "Soft Skills",
    duracion: "4 horas",
    nivel: "Básico",
    descripcion: "Entrena tu cerebro para desarrollar la habilidad mental que te permita enfrentar los desafíos de la vida con creatividad.",
    enlace: "https://capacitateparaelempleo.org/cursos/view/100337",
    nuevo: false,
  },
  {
    titulo: "Administración del tiempo",
    plataforma: "Capacitate para el empleo",
    categoria: "Soft Skills",
    duracion: "8 horas",
    nivel: "Bpasico",
    descripcion: "Organiza mejor tu tiempo y tus tareas para que puedas cumplir tus metas laborales y personales. ",
    enlace: "https://capacitateparaelempleo.org/cursos/view/100135",
    nuevo: false,
  },
  {
    titulo: "Habilidades de negociación",
    plataforma: "Capacitate para el empleo",
    categoria: "Soft Skills",
    duracion: "20 horas",
    nivel: "Básico",
    descripcion: "Elementos indispensables para desarrollar habilidades de negociación y a prepararte para que puedas aumentar la posibilidad de éxito en tus objetivos al momento de hacer acuerdos. ",
    enlace: "https://capacitateparaelempleo.org/cursos/view/395",
    nuevo: true,
  },
  {
    titulo: "Salud Estrés",
    plataforma: "Capacítate para el Empleo",
    categoria: "Soft Skills",
    duracion: "22 horas",
    nivel: "Básico",
    descripcion: "",
    enlace: "https://capacitateparaelempleo.org/cursos/view/100864",
    nuevo: false,
  },
  {
    titulo: "Practicas de cortesia",
    plataforma: "Capacitate para el empleo  ",
    categoria: "Soft Skills  ",
    duracion: "8 horas",
    nivel: "Básico",
    descripcion: "Su propósito es contribuir a favorecer la calidad de las relaciones interpersonales.",
    enlace: "https://capacitateparaelempleo.org/cursos/view/305",
    nuevo: false,
  },
  {
    titulo: "Disciplina en el trabajo",
    plataforma: "Capacítate para el Empleo",
    categoria: "Herramientas para el trabajo",
    duracion: "Por definir",
    nivel: "Básico",
    descripcion: "Desarrolla hábitos de disciplina, responsabilidad y compromiso profesional para mejorar tu productividad y cumplir tus objetivos laborales.",
    enlace: "https://capacitateparaelempleo.org/cursos/view/212",
    nuevo: true,
},
{
    titulo: "Trabajo en equipo",
    plataforma: "Capacítate para el Empleo",
    categoria: "Herramientas para el trabajo",
    duracion: "Por definir",
    nivel: "Básico",
    descripcion: "Aprende a colaborar eficazmente, identificar roles y responsabilidades, aprovechar las habilidades individuales y alcanzar objetivos en equipo.",
    enlace: "https://capacitateparaelempleo.org/cursos/view/263",
    nuevo: true,
},
{
    titulo: "Derechos laborales",
    plataforma: "Edutin Academy",
    categoria: "Herramientas para el trabajo",
    duracion: "Por definir",
    nivel: "Básico",
    descripcion: "Conoce los fundamentos del derecho laboral, los tipos de contratos, los derechos y obligaciones de los trabajadores y los mecanismos para proteger tus derechos laborales.",
    enlace: "https://app.edutin.com/classroom?course_id=12496&source_id=166125",
    nuevo: true,
},
{
    titulo: "Seguridad social y derechos ante el IMSS",
    plataforma: "CLIMSS - IMSS",
    categoria: "Herramientas para el trabajo",
    duracion: "Por definir",
    nivel: "Básico",
    descripcion: "Conoce tus derechos y beneficios como trabajador afiliado al IMSS, aprende a consultar tu vigencia de derechos y verifica tu salario y cotizaciones registradas.",
    enlace: "https://climss.imss.gob.mx/login.php",
    nuevo: true,
},
{
    titulo: "Herramientas digitales e inteligencia artificial con Gemini",
    plataforma: "Edutin Academy",
    categoria: "Herramientas digitales",
    duracion: "Por definir",
    nivel: "Básico",
    descripcion: "Aprende a utilizar Gemini y herramientas de inteligencia artificial para investigar, generar contenidos, crear presentaciones, desarrollar asistentes personalizados y automatizar tareas profesionales.",
    enlace: "https://app.edutin.com/classroom?course_id=13033&source_id=17627",
    nuevo: true,
},
{
    titulo: "Hablar en público",
    plataforma: "Google Skillshop",
    categoria: "Habilidades blandas",
    duracion: "Por definir",
    nivel: "Básico",
    descripcion: "Fortalece tu confianza al hablar en público, mejora tu expresión oral y lenguaje corporal, y aprende a preparar discursos adaptados a diferentes audiencias.",
    enlace: "https://skillshop.exceedlms.com/student/collection/709877/path/3276147",
    nuevo: true,
},
{
    titulo: "Estructura de CV",
    plataforma: "Capacítate para el Empleo",
    categoria: "Búsqueda de empleo",
    duracion: "Por definir",
    nivel: "Básico",
    descripcion: "Identifica tus habilidades y competencias profesionales, aprende a estructurar tu currículum y organiza tu experiencia académica y laboral para destacar ante los empleadores.",
    enlace: "https://capacitateparaelempleo.org/cursos/view/228",
    nuevo: true,
},
{
    titulo: "Entrevistas de trabajo",
    plataforma: "Capacítate para el Empleo",
    categoria: "Búsqueda de empleo",
    duracion: "Por definir",
    nivel: "Básico",
    descripcion: "Prepárate para tus entrevistas laborales aprendiendo a investigar empresas, responder preguntas frecuentes, reconocer tus fortalezas y proyectar una actitud profesional.",
    enlace: "https://capacitateparaelempleo.org/cursos/view/67",
    nuevo: true,
},
{
    titulo: "Búsqueda activa de empleo",
    plataforma: "Portal del Empleo y bolsa de trabajo universitaria",
    categoria: "Búsqueda de empleo",
    duracion: "Actividad práctica",
    nivel: "Básico",
    descripcion: "Pon en práctica tus habilidades para encontrar oportunidades laborales mediante postulaciones en el Portal del Empleo, la bolsa de trabajo universitaria y ferias de empleo. Sube evidencia de tus postulaciones realizadas.",
    enlace: "https://www.empleo.gob.mx/",
    nuevo: true,
},
{
    titulo: "Finanzas personales",
    plataforma: "Capacítate para el Empleo",
    categoria: "Vida independiente y cierre",
    duracion: "Por definir",
    nivel: "Básico",
    descripcion: "Aprende a administrar tus ingresos y gastos, elaborar presupuestos, organizar el pago de deudas, desarrollar hábitos de ahorro y establecer metas financieras personales.",
    enlace: "https://capacitateparaelempleo.org/cursos/view/291",
    nuevo: true,
},
{
    titulo: "Finanzas para el hogar",
    plataforma: "Capacítate para el Empleo",
    categoria: "Vida independiente y cierre",
    duracion: "Por definir",
    nivel: "Básico",
    descripcion: "Desarrolla habilidades para administrar la economía de tu hogar, elaborar presupuestos, planificar gastos, fomentar el consumo responsable y establecer estrategias de ahorro e inversión.",
    enlace: "https://capacitateparaelempleo.org/cursos/view/100147",
    nuevo: true,
},
{
    titulo: "Entrevista de salida",
    plataforma: "Control Interno",
    categoria: "Egreso",
    duracion: "Presencial",
    nivel: "No aplica",
    descripcion: "Participa en una entrevista de salida presencial con el área de Control Interno como parte del proceso de egreso.",
    enlace: "",
    nuevo: true,
},
];
