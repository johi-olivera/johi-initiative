/* Portada: carrusel de campañas. Los títulos y la lista se cambian en datos/lista.js */
(async function () {
  document.title = SITIO.titulo;
  document.getElementById('titulo-sitio').textContent = SITIO.titulo;
  document.getElementById('bajada-sitio').textContent = SITIO.bajada || '';
  const caja = document.getElementById('carrusel');

  const errores = (await Promise.all(SITIO.campanas.map(cargarCampana))).filter(Boolean);
  const campanas = SITIO.campanas.map((id) => CAMPANAS[id]).filter(Boolean);
  const avisos = errores.map((e) => `<p class="aviso">${esc(e)}</p>`).join('');
  if (!campanas.length) {
    caja.innerHTML = avisos || '<p class="aviso">Todavía no hay campañas. Agregá la primera en datos/lista.js.</p>';
    return;
  }

  caja.innerHTML = `
    <ul class="estante">${campanas.map((c) => `
      <li><a class="tomo${c.portada ? ' con-imagen' : ''}" href="campana.html#${c.id}" draggable="false">
        ${c.portada ? `<img src="${esc(c.portada)}" alt="" draggable="false">` : emblema(c.emblema)}
        <span class="tomo-nombre">${esc(c.nombre)}</span>
      </a></li>`).join('')}
    </ul>
    <div class="ficha-tomo" aria-live="polite"></div>
    <div class="controles"${campanas.length < 2 ? ' hidden' : ''}>
      <button type="button" class="mover" data-paso="-1" aria-label="Campaña anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg></button>
      <div class="puntos">${campanas.map((c, i) => `<button type="button" data-ir="${i}" aria-label="Ver ${esc(c.nombre)}"></button>`).join('')}</div>
      <button type="button" class="mover" data-paso="1" aria-label="Campaña siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg></button>
    </div>${avisos}`;

  const tomos = [...caja.querySelectorAll('.estante li')];
  const puntos = [...caja.querySelectorAll('[data-ir]')];
  const [antes, despues] = caja.querySelectorAll('.mover');
  const ficha = caja.querySelector('.ficha-tomo');
  tomos.forEach((li, i) => aplicarColor(li, campanas[i].color));
  let actual = 0;
  // Vuelve a la última campaña que abrió esta persona.
  try { actual = Math.max(0, campanas.findIndex((c) => c.id === localStorage.getItem('ultima-campana'))); } catch {}

  function mostrar(i) {
    actual = Math.min(campanas.length - 1, Math.max(0, i));
    const c = campanas[actual];
    tomos.forEach((li, n) => {
      const d = n - actual;
      li.style.setProperty('--d', d);
      li.style.zIndex = 10 - Math.abs(d);
      li.classList.toggle('actual', d === 0);
      li.classList.toggle('lejos', Math.abs(d) > 2);
      li.setAttribute('aria-hidden', d !== 0);
      li.firstElementChild.tabIndex = d === 0 ? 0 : -1;
    });
    puntos.forEach((p, n) => p.setAttribute('aria-current', n === actual));
    antes.disabled = actual === 0;
    despues.disabled = actual === campanas.length - 1;
    ficha.innerHTML = `<p>${esc(c.bajada)}</p>${c.estado ? `<p class="estado">${esc(c.estado)}</p>` : ''}
      <a class="boton" href="campana.html#${c.id}">Abrir campaña</a>`;
  }

  let inicioX = null, arrastro = false;
  caja.addEventListener('click', (e) => {
    const paso = e.target.closest('[data-paso]'), punto = e.target.closest('[data-ir]'), li = e.target.closest('.estante li');
    if (paso) mostrar(actual + Number(paso.dataset.paso));
    if (punto) mostrar(Number(punto.dataset.ir));
    if (li && (arrastro || tomos.indexOf(li) !== actual)) {
      e.preventDefault();
      if (!arrastro) mostrar(tomos.indexOf(li));
    }
  });
  const estante = caja.querySelector('.estante');
  estante.addEventListener('pointerdown', (e) => { inicioX = e.clientX; arrastro = false; });
  window.addEventListener('pointerup', (e) => {
    if (inicioX === null) return;
    const dx = e.clientX - inicioX;
    inicioX = null;
    if (Math.abs(dx) > 40) { arrastro = true; mostrar(actual + (dx < 0 ? 1 : -1)); }
  });
  window.addEventListener('pointercancel', () => { inicioX = null; });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mostrar(actual - 1);
    if (e.key === 'ArrowRight') mostrar(actual + 1);
  });
  mostrar(actual);
})();
