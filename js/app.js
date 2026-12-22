/* =========================================================
   INTERACTIVIDAD DE LA PÁGINA
   ---------------------------------------------------------
   Normalmente NO necesitas editar este archivo.
   Los cursos y el enlace del formulario están en js/cursos.js
   ========================================================= */

/* ---------- Íconos reutilizables ---------- */
const ICONO_RELOJ = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const ICONO_NIVEL = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 20V14M10 20V9M16 20V4"/></svg>';
const ICONO_FLECHA = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

/* ---------- Estado de los filtros ---------- */
let categoriaActiva = "Todos";
let textoBusqueda = "";

/* ---------- Elementos de la página ---------- */
const contenedorCursos = document.getElementById("lista-cursos");
const contenedorFiltros = document.getElementById("filtros");
const campoBusqueda = document.getElementById("buscar-curso");
const textoConteo = document.getElementById("conteo");

/* Evita que texto escrito en cursos.js se interprete como HTML */
function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

/* Crea el HTML de una tarjeta de curso */
function crearTarjeta(curso) {
  const etiquetaNuevo = curso.nuevo ? '<span class="curso__nuevo">Nuevo</span>' : "";

  return `
    <article class="curso">
      <div class="curso__cabecera">
        <span class="curso__categoria">${escapar(curso.categoria)}</span>
        ${etiquetaNuevo}
      </div>
      <h3 class="curso__titulo">${escapar(curso.titulo)}</h3>
      <p class="curso__plataforma">${escapar(curso.plataforma)}</p>
      <p class="curso__descripcion">${escapar(curso.descripcion)}</p>
      <ul class="curso__datos">
        <li>${ICONO_RELOJ} ${escapar(curso.duracion)}</li>
        <li>${ICONO_NIVEL} ${escapar(curso.nivel)}</li>
      </ul>
      <a class="boton boton--contorno" href="${escapar(curso.enlace)}" target="_blank" rel="noopener noreferrer">
        Ir al curso ${ICONO_FLECHA}
        <span class="solo-lector">(se abre en una pestaña nueva)</span>
      </a>
    </article>
  `;
}

/* Muestra los cursos que coinciden con el filtro y la búsqueda */
function mostrarCursos() {
  const busqueda = textoBusqueda.toLowerCase();

  const cursosFiltrados = CURSOS.filter(function (curso) {
    const coincideCategoria = categoriaActiva === "Todos" || curso.categoria === categoriaActiva;
    const textoCurso = (curso.titulo + " " + curso.plataforma + " " + curso.descripcion).toLowerCase();
    const coincideBusqueda = textoCurso.includes(busqueda);
    return coincideCategoria && coincideBusqueda;
  });

  if (cursosFiltrados.length === 0) {
    contenedorCursos.innerHTML = '<p class="sin-resultados">No encontramos cursos con esa búsqueda. Prueba con otra palabra o categoría.</p>';
  } else {
    contenedorCursos.innerHTML = cursosFiltrados.map(crearTarjeta).join("");
  }

  const plural = cursosFiltrados.length === 1 ? "curso disponible" : "cursos disponibles";
  textoConteo.textContent = cursosFiltrados.length + " " + plural;
}

/* Crea los botones de categoría a partir de los cursos */
function crearFiltros() {
  const categorias = ["Todos"];
  CURSOS.forEach(function (curso) {
    if (!categorias.includes(curso.categoria)) categorias.push(curso.categoria);
  });

  contenedorFiltros.innerHTML = categorias.map(function (categoria) {
    const activo = categoria === categoriaActiva;
    return `<button type="button" class="filtro ${activo ? "filtro--activo" : ""}" aria-pressed="${activo}" data-categoria="${escapar(categoria)}">${escapar(categoria)}</button>`;
  }).join("");
}

/* Al hacer clic en una categoría */
contenedorFiltros.addEventListener("click", function (evento) {
  const boton = evento.target.closest(".filtro");
  if (!boton) return;
  categoriaActiva = boton.dataset.categoria;
  crearFiltros();
  mostrarCursos();
});

/* Al escribir en el buscador */
campoBusqueda.addEventListener("input", function () {
  textoBusqueda = campoBusqueda.value.trim();
  mostrarCursos();
});

/* ---------- Enlaces al formulario de Google ---------- */
document.querySelectorAll("[data-formulario]").forEach(function (enlace) {
  enlace.href = ENLACE_FORMULARIO;
});

/* ---------- Total de cursos en la portada ---------- */
document.getElementById("total-cursos").textContent = CURSOS.length;

/* ---------- Menú en celular ---------- */
const botonMenu = document.getElementById("boton-menu");
const menu = document.getElementById("menu");

botonMenu.addEventListener("click", function () {
  const abierto = menu.classList.toggle("menu--abierto");
  botonMenu.setAttribute("aria-expanded", abierto);
});

menu.addEventListener("click", function (evento) {
  if (evento.target.tagName === "A") {
    menu.classList.remove("menu--abierto");
    botonMenu.setAttribute("aria-expanded", "false");
  }
});

/* ---------- Sombra del encabezado al bajar ---------- */
const encabezado = document.querySelector(".encabezado");
window.addEventListener("scroll", function () {
  encabezado.classList.toggle("encabezado--con-sombra", window.scrollY > 10);
});

/* ---------- Animación de aparición al hacer scroll ---------- */
const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("aparecer--visible");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".aparecer").forEach(function (elemento, indice) {
  elemento.style.transitionDelay = (indice % 3) * 0.1 + "s";
  observador.observe(elemento);
});

/* ---------- Año actual en el pie de página ---------- */
document.getElementById("anio").textContent = new Date().getFullYear();

/* ---------- Arranque ---------- */
crearFiltros();
mostrarCursos();
