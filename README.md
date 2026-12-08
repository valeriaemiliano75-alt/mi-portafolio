# Portafolio digital · Tutoría 5.º semestre · Ingeniería Informática

Hecho con **Astro** y **Tailwind CSS** (paleta morada).

## Ejecutarlo en Visual Studio Code
Necesitas **Node.js 18.20 o superior** (recomendado 22): https://nodejs.org

```bash
npm install     # solo la primera vez
npm run dev     # abre http://localhost:4321
```
VS Code te sugerirá instalar las extensiones de Astro y Tailwind: acéptalas.

## Qué editar
| Archivo | Qué contiene |
|---|---|
| `src/pages/index.astro` | Inicio en morado pastel: foto, información y botones a cada actividad |
| `src/pages/identidad-profesional.astro` | Trabajo en PDF (páginas con zoom, visor, abrir y descargar) |
| `src/pages/pitch.astro` | Video PITCH con controles interactivos |
| `src/pages/actividades.astro` | CV, proyectos y las 6 actividades de tutoría con sus reflexiones |
| `src/pages/cv.astro` | CV imprimible (abre `/cv` → Ctrl+P → Guardar como PDF) |
| `src/data/datos.js` | Datos de hábitos, Gantt, riesgos, habilidades, ruta y proyectos |
| `src/styles/global.css` | Paleta de colores morados (`--color-marca-*`) |
| `public/img/`, `public/docs/`, `public/video/` | Foto, capturas, PDF y video |

Todo lo que aparece **resaltado en amarillo** (`<E>...</E>`) es un ejemplo:
cámbialo por tus datos reales y quita las etiquetas `<E>` y `</E>`.
Cada reflexión muestra su conteo de palabras y se marca en rojo si no está entre 100 y 150.

## Publicarlo en GitHub Pages (para compartirlo)
1. Sube este proyecto a un repositorio de GitHub (rama `main`).
2. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
3. Cada vez que hagas `git push`, el sitio se publica solo en
   `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
