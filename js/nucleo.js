/* Funciones compartidas por la portada y por la página de campaña.
   No hace falta tocar este archivo para cargar contenido. */

const CAMPANAS = {};

// La llaman los archivos de datos/. El id sale del nombre del archivo.
function agregarCampana(datos) {
  const id = document.currentScript.dataset.id;
  CAMPANAS[id] = { ...datos, id };
}

// Carga datos/<id>.js. Devuelve null si está bien, o un mensaje de error.
function cargarCampana(id) {
  return new Promise((listo) => {
    const s = document.createElement('script');
    s.dataset.id = id;
    // El número cambia cada 10 minutos, para que nadie vea una versión vieja guardada.
    s.src = `datos/${id}.js?v=${Math.floor(Date.now() / 600000)}`;
    s.onload = () => listo(CAMPANAS[id] ? null :
      `El archivo datos/${id}.js tiene un error de escritura (suele ser una coma o una comilla que falta). Abrilo en VSCode y buscá lo subrayado en rojo.`);
    s.onerror = () => listo(`No se encontró el archivo datos/${id}.js. Revisá que exista y que el nombre coincida, mayúsculas incluidas.`);
    document.head.append(s);
  });
}

const lista = (x) => (Array.isArray(x) ? x : []);

function esc(t) {
  return String(t ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function slug(t) {
  return String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// "2027-01-15" se muestra como "15 de enero de 2027". Cualquier otro texto queda igual.
function fecha(t) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t || '')) return t || '';
  return new Date(t + 'T12:00').toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
}

// Color de la campaña y color de letra que se lee encima.
function aplicarColor(el, color) {
  const c = /^#[0-9a-f]{6}$/i.test(color || '') ? color : '#6b2737';
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(c.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const luz = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  el.style.setProperty('--tela', c);
  el.style.setProperty('--sobre-tela', luz > 0.2 ? '#14292a' : '#f3f1e4');
}

const EMBLEMAS = {
  torre: 'M30 88V40h40v48M24 40V22h12v8h8v-8h12v8h8v-8h12v18zM43 88V70a7 7 0 0 1 14 0v18M50 48v9M18 88h64',
  luna: 'M62 16a36 36 0 1 0 22 52A30 30 0 0 1 62 16zM76 26v14M69 33h14M88 48v8M84 52h8',
  espada: 'M50 8l7 12v44H43V20zM50 20v44M30 64h40M50 64v18M44 82h12v8H44z',
  llama: 'M50 8c6 18 26 28 26 52a26 26 0 0 1-52 0c0-12 6-18 10-26 4 6 6 8 10 10 0-14 0-24 6-36zM50 54c4 8 10 12 10 20a10 10 0 0 1-20 0c0-8 6-12 10-20z',
};
function emblema(nombre) {
  return `<svg class="emblema" viewBox="0 0 100 100" aria-hidden="true"><path d="${EMBLEMAS[nombre] || EMBLEMAS.torre}"/></svg>`;
}
