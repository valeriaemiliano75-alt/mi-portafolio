/* =========================================================
   DATOS DE TUS ACTIVIDADES
   Edita estos números y las gráficas se actualizan solas.
   ⚠️ Son datos de EJEMPLO: reemplázalos con tu registro real.
   ========================================================= */

/* Salud y felicidad · 1 = cumplí, 0 = no cumplí (14 días) */
export const habitos = [
  { nombre: 'Dormir 7 h o más', dias: [0,1,0,0,1,0,0, 1,1,0,1,1,1,0] },
  { nombre: 'Sin pantallas 30 min', dias: [0,0,1,0,0,0,1, 1,0,1,1,0,1,1] },
  { nombre: 'Pausas activas al estudiar', dias: [1,0,1,1,0,1,0, 1,1,1,1,1,0,1] },
];
export const horasSueno = { semana1: 6.1, semana2: 6.9 };

/* Administración por proyectos · semanas 1 a 8 */
export const tareas = [
  { nombre: 'Requisitos y alcance', resp: 'Todo el equipo', inicio: 1, fin: 1 },
  { nombre: 'Diseño de BD e interfaz', resp: 'Integrante A y B', inicio: 2, fin: 3 },
  { nombre: 'Desarrollo backend', resp: 'Integrante A', inicio: 3, fin: 5 },
  { nombre: 'Desarrollo frontend', resp: 'Integrante B', inicio: 4, fin: 6 },
  { nombre: 'Pruebas e integración', resp: 'Integrante C', inicio: 6, fin: 7 },
  { nombre: 'Documentación y manual', resp: 'Integrante C', inicio: 7, fin: 8 },
  { nombre: 'Hito: avance a docente', resp: 'Coordinación', inicio: 4, fin: 4, hito: true },
  { nombre: 'Hito: entrega final', resp: 'Coordinación', inicio: 8, fin: 8, hito: true },
];

export const riesgos = [
  { riesgo: 'Un integrante no entrega su parte a tiempo', prob: 'Media', impacto: 'Alto', nivel: 'Alto', medida: 'Revisión de avances cada lunes; tareas pequeñas en el tablero para detectar retrasos pronto.' },
  { riesgo: 'Cambios de requisitos de la docente', prob: 'Media', impacto: 'Medio', nivel: 'Medio', medida: 'Validar requisitos al inicio y dejar una semana de margen antes de la entrega.' },
  { riesgo: 'Pérdida de código o conflictos al unir cambios', prob: 'Baja', impacto: 'Alto', nivel: 'Medio', medida: 'Repositorio en GitHub con ramas por integrante y revisión antes de unir.' },
  { riesgo: 'Falla del servidor el día de la presentación', prob: 'Baja', impacto: 'Alto', nivel: 'Medio', medida: 'Tener el sistema corriendo también en local y un video de respaldo de la demo.' },
  { riesgo: 'Falta de experiencia con la tecnología elegida', prob: 'Alta', impacto: 'Bajo', nivel: 'Bajo', medida: 'Tutoriales cortos en la semana 1 y herramientas que el equipo ya conoce.' },
];

/* Plan de carrera · autoevaluación 1 a 5 */
export const habilidades = [
  { nombre: 'Programación (JS/Python)', actual: 3, requerido: 4 },
  { nombre: 'Bases de datos SQL', actual: 3, requerido: 4 },
  { nombre: 'Git y GitHub', actual: 2, requerido: 4 },
  { nombre: 'Frameworks web', actual: 1, requerido: 3 },
  { nombre: 'Redes y Linux', actual: 2, requerido: 3 },
  { nombre: 'Seguridad (OWASP)', actual: 1, requerido: 3 },
  { nombre: 'Inglés técnico', actual: 2, requerido: 4 },
  { nombre: 'Trabajo en equipo', actual: 4, requerido: 4 },
];

export const rutaFormacion = [
  { mes: 'Enero 2027 · Bases sólidas', texto: 'Git y GitHub de forma profesional (ramas, pull requests). Inglés técnico: 20 minutos diarios leyendo documentación.' },
  { mes: 'Febrero 2027 · Frontend', texto: 'JavaScript moderno y fundamentos de React. Mini proyecto: agregar componentes interactivos a este portafolio.' },
  { mes: 'Marzo 2027 · Backend y datos', texto: 'Node.js + Express y una API REST conectada a MySQL. Practicar consultas SQL avanzadas.' },
  { mes: 'Abril 2027 · Redes y Linux', texto: 'Curso introductorio de ciberseguridad y redes (p. ej., Cisco Networking Academy). Uso diario de la terminal de Linux.' },
  { mes: 'Mayo 2027 · Seguridad aplicada', texto: 'Estudiar OWASP Top 10 y aplicarlo a un proyecto full stack con inicio de sesión seguro.' },
  { mes: 'Junio 2027 · Publicar y postularme', texto: 'Publicar el proyecto en línea, actualizar mi CV y este portafolio, y enviar solicitudes de prácticas.' },
];

/* Catálogo de proyectos · estado: 'Idea' | 'En desarrollo' | 'En prueba' | 'Finalizado'
   imagen: pon el archivo en public/img/ y escribe aquí su nombre, p. ej. 'proyecto1.png' */
export const proyectos = [
  {
    nombre: 'Sistema de reservación de laboratorios', estado: 'Finalizado', imagen: '',
    contexto: 'Ingeniería de Software · oct. 2026',
    problema: 'Los alumnos apartaban equipos en papel y se duplicaban reservas.',
    tecnologias: 'PHP, MySQL, HTML, CSS',
    rol: 'Diseño de la base de datos y módulo de reservas.',
    resultados: 'Probado con 15 usuarios; pendiente: notificaciones por correo.',
    enlace: '#', ejemplo: true,
  },
  {
    nombre: 'App de control de inventario', estado: 'En desarrollo', imagen: '',
    contexto: 'Programación Orientada a Objetos · nov. 2026',
    problema: 'Registro de entradas y salidas de una papelería.',
    tecnologias: 'Java, SQLite',
    rol: 'CRUD de productos y pruebas.',
    resultados: 'Funciona el registro; falta generar reportes.',
    enlace: '#', ejemplo: true,
  },
  {
    nombre: 'Portafolio digital', estado: 'Finalizado', imagen: '',
    contexto: 'Tutoría · dic. 2026',
    problema: 'Reunir en un solo lugar mis evidencias y mi perfil profesional.',
    tecnologias: 'Astro, Tailwind CSS, GitHub Pages',
    rol: 'Diseño, desarrollo y publicación (individual).',
    resultados: 'Sitio adaptable a celular y publicado con GitHub Actions.',
    enlace: '#', ejemplo: false,
  },
];
