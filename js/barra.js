/* Barra reducida: aparece arriba cuando el encabezado de la campaña deja de verse.
   Copia el nombre y las solapas del encabezado, así que no hay nada que cargar acá. */
(function () {
  const cabecera = document.getElementById('cabecera');
  const barra = document.createElement('div');
  barra.className = 'barra';
  barra.inert = true;
  cabecera.after(barra);

  function copiar() {
    const titulo = cabecera.querySelector('h1'), solapas = cabecera.querySelector('.solapas');
    if (!titulo || !solapas) { barra.innerHTML = ''; return; }
    const nombre = document.createElement('p');
    nombre.className = 'barra-nombre';
    nombre.textContent = titulo.textContent;
    const salir = cabecera.querySelector('.salir').cloneNode(true);
    const nav = solapas.cloneNode(true);
    nav.setAttribute('aria-label', 'Secciones, barra reducida');
    barra.replaceChildren(nombre, salir, nav);
    // En pantallas angostas, la solapa actual queda a la vista.
    const actual = nav.querySelector('[aria-current]');
    if (actual) nav.scrollLeft = actual.offsetLeft - 40;
  }
  new MutationObserver(copiar).observe(cabecera, { childList: true });
  copiar();

  new IntersectionObserver(([e]) => {
    const ver = !e.isIntersecting && barra.childElementCount > 0;
    barra.classList.toggle('visible', ver);
    barra.inert = !ver;
  }).observe(cabecera);

  // Tocar la solapa en la que ya se está vuelve arriba.
  barra.addEventListener('click', (ev) => {
    const a = ev.target.closest('.solapas a');
    if (!a || a.getAttribute('href') !== location.hash) return;
    ev.preventDefault();
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  });
})();
