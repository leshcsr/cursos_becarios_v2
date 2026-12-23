# Página de cursos para becarios

Sitio estático (HTML, CSS y JavaScript, sin base de datos ni inicio de sesión).

## Estructura

```
index.html        → Contenido y secciones de la página
css/estilos.css   → Diseño. Los colores están al inicio, en ":root"
js/cursos.js      → Enlace del formulario de Google y lista de cursos  ← lo que más se edita
js/app.js         → Filtros, buscador, menú y animaciones (no suele tocarse)
img/              → Imágenes
```

## Tareas comunes

- **Agregar un curso:** abre `js/cursos.js`, copia un bloque `{ ... }` y cambia sus datos.
- **Cambiar el formulario:** en `js/cursos.js`, reemplaza el valor de `ENLACE_FORMULARIO`.
- **Cambiar colores:** en `css/estilos.css`, edita las variables `--color-...` dentro de `:root`.
- **Cambiar el nombre de la institución:** busca "Fundación Ciudad Maderas" en `index.html`.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y sube todos estos archivos (respetando las carpetas).
2. Ve a **Settings → Pages**.
3. En **Source** elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
4. En uno o dos minutos aparecerá el enlace público (algo como `https://tu-usuario.github.io/tu-repositorio/`).

Cada vez que subas cambios al repositorio, la página se actualiza sola.
