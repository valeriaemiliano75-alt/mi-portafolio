# Portafolio · Valeria Hernández Emiliano · Ingeniería Informática

Hecho con **Astro** y **Tailwind CSS** (paleta morada pastel).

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
| `src/styles/global.css` | Paleta morada pastel (`--color-lila-*`) |
| `public/img/`, `public/docs/`, `public/video/` | Foto, capturas, PDF y video |


## Publicarlo en GitHub Pages (para compartirlo)
1. Sube este proyecto a un repositorio de GitHub (rama `main`).
2. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
3. Cada vez que hagas `git push`, el sitio se publica solo en
   `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
