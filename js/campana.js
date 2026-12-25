/* La página única de campaña. Lee la dirección y muestra lo que corresponde:
   campana.html#campana-1                         inicio de la campaña
   campana.html#campana-1/personajes/personaje-1  un personaje
   campana.html#campana-1/sesiones/2              la sesión 2 */
(function () {
  const cabecera = document.getElementById('cabecera');
  const contenido = document.getElementById('contenido');
  let c, primera = true;

  const ruta = (...p) => `#${[c.id, ...p].join('/')}`;

  // ---------- Texto con formato ----------
  const npcs = () => lista(c.npcs || c.pnj);
  // Todo lo que se puede enlazar con [[Nombre]]: dice qué es y en qué sección está.
  function buscar(nombre) {
    const s = slug(nombre), m = c.mundo || {};
    for (const [tipo, seccion, l] of [['personaje', 'personajes', lista(c.personajes)], ['npc', 'npcs', npcs()],
      ['lugar', 'mundo', lista(m.lugares)], ['faccion', 'mundo', lista(m.facciones)]]) {
      const i = l.findIndex((x) => slug(x.nombre) === s);
      if (i >= 0) return { tipo, seccion, x: l[i], s, i };
    }
    return null;
  }
  const destino = (nombre) => { const e = buscar(nombre); return e && ruta(e.seccion, e.s); };
  const nombrados = (s) => [...`${s.texto || ''} ${s.resumen || ''}`.matchAll(/\[\[([^\]|]+)/g)].map((m) => slug(m[1]));
  const apariciones = (sub) => {
    const l = lista(c.sesiones).map((s, i) => ({ s, n: i + 1 })).filter(({ s }) => nombrados(s).includes(sub));
    return l.length ? `<ul>${l.map(({ s, n }) => `<li><a href="${ruta('sesiones', n)}">Sesión ${n}: ${esc(s.titulo)}</a></li>`).join('')}</ul>` : '';
  };
  function enLinea(t) {
    return esc(t)
      .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy">')
      .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, n, visible) => {
        const real = n.replace(/&#(\d+);/g, (_, k) => String.fromCharCode(k)), d = destino(real);
        if (!d) console.warn(`[[${real}]] no coincide con ningún nombre cargado en datos/${c.id}.js`);
        return d ? `<a href="${d}">${visible || n}</a>` : (visible || n);
      })
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');
  }
  function texto(t) {
    const limpio = String(t ?? '').split('\n').map((l) => l.trim()).join('\n').trim();
    if (!limpio) return '';
    return limpio.split(/\n{2,}/).map((b) => {
      if (b.startsWith('## ')) {
        const [tit, ...resto] = b.split('\n');
        return `<h3>${enLinea(tit.slice(3))}</h3>${texto(resto.join('\n'))}`;
      }
      const l = b.split('\n');
      if (l.every((x) => x.startsWith('- '))) return `<ul>${l.map((x) => `<li>${enLinea(x.slice(2))}</li>`).join('')}</ul>`;
      return `<p>${l.map(enLinea).join('<br>')}</p>`;
    }).join('');
  }

  // ---------- Piezas ----------
  const vacio = (t) => `<p class="vacio">${t}</p>`;
  const TONOS = 3; // rosa, violeta, azul
  const tono = (p) => `tono-${Math.max(0, lista(c.personajes).indexOf(p)) % TONOS}`;
  // encuadre: { x, y, zoom } elige qué parte de la imagen se ve en el recorte.
  function foto(x) {
    const e = x.encuadre || {}, pos = `${Number(e.x ?? 50)}% ${Number(e.y ?? 15)}%`;
    return `<img src="${esc(x.imagen)}" alt="" loading="lazy" style="object-position:${pos};transform-origin:${pos};transform:scale(${Number(e.zoom ?? 1)})">`;
  }
  const retrato = (p, clase = tono(p)) => p.imagen
    ? `<span class="retrato ${clase}">${foto(p)}</span>`
    : `<span class="retrato inicial ${clase}" aria-hidden="true">${esc((p.nombre || '?')[0])}</span>`;
  const oficio = (p) => esc([p.especie, p.clase].filter(Boolean).join(' ') + (p.nivel ? `, nivel\u00a0${p.nivel}` : ''));
  const entradas = (l) => lista(l).map((x) => `
    <article class="entrada"><h3>${esc(x.nombre)}</h3>${texto(x.texto)}</article>`).join('');
  // Tarjetas de NPC, lugares y facciones: al elegir una se abre su recuadro flotante.
  const DIBUJOS = { lugar: EMBLEMAS.torre, faccion: 'M50 10C38 19 27 22 14 22c0 34 8 54 36 68 28-14 36-34 36-68-13 0-24-3-36-12zM50 26v48M28 44h44' };
  const tarjetas = (tipo, l, seccion) => lista(l).length ? `<ul class="tarjetas de-${tipo}">${l.map((x, i) => `
    <li class="tono-${i % TONOS}"><a class="tarjeta" href="${ruta(seccion, slug(x.nombre))}">
      ${tipo === 'npc' ? retrato(x, '') : `<span class="estampa">${x.imagen ? foto(x) : `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${DIBUJOS[tipo]}"/></svg>`}</span>`}
      <span class="nombre">${esc(x.nombre)}</span>${x.tipo ? `<span class="tipo">${esc(x.tipo)}</span>` : ''}</a></li>`).join('')}</ul>` : '';
  const bloque = (titulo, html) => html ? `<section><h2>${titulo}</h2>${html}</section>` : '';
  const grupo = () => `<ul class="grupo">${lista(c.personajes).map((p) => `
    <li><a href="${ruta('personajes', slug(p.nombre))}">${retrato(p)}<span class="nombre">${esc(p.nombre)}</span></a>
    <span class="tipo">${oficio(p)}</span></li>`).join('')}</ul>`;
  const misiones = (l) => l.length ? `<ul class="misiones">${l.map((m) => `
    <li class="${slug(m.estado)}"><strong>${esc(m.nombre)}</strong> <span class="tipo">${esc(m.estado)}</span>${texto(m.detalle)}</li>`).join('')}</ul>` : '';

  // ---------- Hoja de personaje ----------
  // Los modificadores, las salvaciones y las habilidades se calculan con los atributos y el nivel.
  const ATRIBUTOS = { FUE: 'Fuerza', DES: 'Destreza', CON: 'Constitución', INT: 'Inteligencia', SAB: 'Sabiduría', CAR: 'Carisma' };
  const HABILIDADES = {
    'Acrobacias': 'DES', 'Arcanos': 'INT', 'Atletismo': 'FUE', 'Engaño': 'CAR', 'Historia': 'INT', 'Interpretación': 'CAR',
    'Intimidación': 'CAR', 'Investigación': 'INT', 'Juego de manos': 'DES', 'Medicina': 'SAB', 'Naturaleza': 'INT', 'Percepción': 'SAB',
    'Perspicacia': 'SAB', 'Persuasión': 'CAR', 'Religión': 'INT', 'Sigilo': 'DES', 'Supervivencia': 'SAB', 'Trato con animales': 'SAB',
  };
  const signo = (n) => (typeof n === 'number' ? (n < 0 ? `−${-n}` : `+${n}`) : esc(n));
  const hay = (x) => x !== undefined && x !== null && x !== '';

  function fichas() {
    return `<ul class="fichas">${lista(c.personajes).map((p) => `
      <li class="${tono(p)}"><a href="${ruta('personajes', slug(p.nombre))}">${retrato(p)}
        ${p.nivel ? `<span class="gema"><small>Nivel</small> ${esc(p.nivel)}</span>` : ''}
        <span class="cinta"><span class="nombre">${esc(p.nombre)}</span></span></a>
        <p>${esc([p.especie, p.clase].filter(Boolean).join(' '))}${p.jugador ? `<br>Lo juega ${esc(p.jugador)}` : ''}</p></li>`).join('')}</ul>`;
  }

  function hoja(p, sub) {
    const at = p.atributos || {}, conAt = Object.keys(ATRIBUTOS).every((k) => Number.isFinite(at[k]));
    const mod = (k) => Math.floor((at[k] - 10) / 2);
    const comp = p.competencia ?? (Number(p.nivel) ? 2 + Math.floor((p.nivel - 1) / 4) : 2);
    const en = (l, x) => lista(l).some((y) => slug(y) === slug(x));
    const bonoHab = (h) => mod(HABILIDADES[h]) + (en(p.pericias, h) ? comp * 2 : en(p.habilidades, h) ? comp : 0);
    const marca = (clase, t) => `<span class="marca ${clase}">${t ? `<span class="oculto">${t}</span>` : ''}</span>`;
    const caja = (titulo, html, clase = '') => html ? `<section class="caja ${clase}"><h3>${titulo}</h3>${html}</section>` : '';
    const dato = (titulo, v) => hay(v) ? `<div class="dato"><dt>${titulo}</dt><dd>${v}</dd></div>` : '';

    const salvaciones = conAt && `<ul class="tiradas">${Object.keys(ATRIBUTOS).map((k) => {
      const si = en(p.salvaciones, k) || en(p.salvaciones, ATRIBUTOS[k]);
      return `<li>${marca(si ? 'si' : '', si && 'Competente')}<b>${signo(mod(k) + (si ? comp : 0))}</b> ${ATRIBUTOS[k]}</li>`;
    }).join('')}</ul>`;
    const habilidades = conAt && `<ul class="tiradas">${Object.keys(HABILIDADES).map((h) => {
      const doble = en(p.pericias, h), si = doble || en(p.habilidades, h);
      return `<li>${marca(doble ? 'si doble' : si ? 'si' : '', doble ? 'Pericia' : si && 'Competente')}<b>${signo(bonoHab(h))}</b> ${h} <small>${HABILIDADES[h]}</small></li>`;
    }).join('')}</ul>`;
    const ataques = lista(p.ataques).length && `<table><thead><tr><th>Nombre</th><th>Bono</th><th>Daño</th></tr></thead><tbody>${p.ataques.map((a) =>
      `<tr><td>${esc(a.nombre)}</td><td>${signo(a.bono ?? '')}</td><td>${esc(a.dano)}</td></tr>`).join('')}</tbody></table>`;
    const rasgos = lista(p.rasgos).map((x) => `<h4>${esc(x.nombre)}</h4>${texto(x.texto)}`).join('');
    const items = (l) => lista(l).length && `<ul>${l.map((i) => `<li>${enLinea(i)}</li>`).join('')}</ul>`;
    const col = (...x) => x.some(Boolean) ? `<div class="columna">${x.filter(Boolean).join('')}</div>` : '';
    const quien = [p.especie, p.clase].filter(Boolean).join(' '), origen = [p.origen, p.alineamiento].filter(Boolean).join(', ');

    return `<article class="hoja ${tono(p)}">
      <header><div class="cinta"><h2>${esc(p.nombre)}</h2></div>
        <p class="quien">${[quien, origen, p.jugador && `Lo juega ${p.jugador}`].filter(Boolean).map((t) => `<span>${esc(t)}</span>`).join('')}</p></header>
      <div class="arriba">
        <dl class="datos">
          ${dato('Bono de competencia', signo(comp))}
          ${dato('Percepción pasiva', esc(p.percepcionPasiva ?? (conAt ? 10 + bonoHab('Percepción') : '')))}
          ${dato('Iniciativa', signo(p.iniciativa ?? (conAt ? mod('DES') : '')))}
          ${dato('Clase de armadura', esc(p.ca))}
          ${dato('Velocidad', esc(p.velocidad))}
        </dl>
        <div class="figura">${hay(p.vida) ? `<div class="vida"><small>Vida</small> ${esc(p.vida)}</div>` : ''}${retrato(p)}
          ${p.nivel ? `<div class="gema"><small>Nivel</small> ${esc(p.nivel)}</div>` : ''}</div>
        <div class="columna">${caja('Salvaciones', salvaciones)}${caja('Condiciones', items(p.condiciones))}</div>
      </div>
      ${conAt ? `<ul class="arco">${Object.keys(ATRIBUTOS).map((k) => `
        <li><span class="puntaje"><span class="oculto">Puntaje </span>${esc(at[k])}</span><span class="circulo">${signo(mod(k))}</span><span class="rotulo">${ATRIBUTOS[k]}</span></li>`).join('')}</ul>` : ''}
      ${p.frase ? `<blockquote>${enLinea(p.frase)}</blockquote>` : ''}
      <div class="abajo">
        ${col(caja('Rasgos', rasgos))}
        ${col(caja('Ataques', ataques), caja('Trasfondo', texto(p.trasfondo)), caja('Notas', texto(p.notas)),
          caja('Aparece en', apariciones(sub)))}
        ${col(caja('Habilidades', habilidades), caja('Inventario', items(p.inventario)), caja('Competencias', items(p.otras)))}
      </div>
    </article>`;
  }

  // ---------- Secciones ----------
  const VISTAS = {
    inicio() {
      const ses = lista(c.sesiones), u = ses[ses.length - 1], prox = c.proximaSesion;
      const activas = lista(c.misiones).filter((m) => slug(m.estado) === 'activa');
      const lado = `${prox ? `<section class="nota"><h2>Próxima sesión</h2><p class="cuando">${esc(fecha(prox.fecha))}</p>${texto(prox.nota)}</section>` : ''}
          ${bloque('Misiones activas', misiones(activas))}`;
      return `<div class="${lado.trim() ? 'dos-columnas' : ''}"><div>
          ${u ? `<section class="ultima"><span class="numero" aria-hidden="true">${ses.length}</span><div>
            <p class="tipo">En la última sesión, ${esc(fecha(u.fecha))}</p><h2>${esc(u.titulo)}</h2>${texto(u.resumen || u.texto)}
            <p><a class="boton" href="${ruta('sesiones', ses.length)}">Leer la sesión completa</a></p></div></section>`
            : `<section class="ultima sola"><div><h2>La aventura empieza pronto</h2>${texto(c.resumen) || '<p>Todavía no se jugó ninguna sesión.</p>'}</div></section>`}
        </div>${lado.trim() ? `<aside>${lado}</aside>` : ''}</div>
        ${lista(c.personajes).length ? bloque('El grupo', grupo()) : ''}
        ${bloque('Caras conocidas', tarjetas('npc', npcs(), 'npcs'))}`;
    },
    personajes(sub) {
      if (!sub) return `<h2>Personajes</h2>${lista(c.personajes).length ? fichas() : vacio('Todavía no hay personajes cargados.')}`;
      const p = lista(c.personajes).find((x) => slug(x.nombre) === sub);
      if (!p) return null;
      return `<p class="volver"><a href="${ruta('personajes')}">Todos los personajes</a></p>${hoja(p, sub)}`;
    },
    sesiones(sub) {
      const ses = lista(c.sesiones);
      if (sub) {
        const n = Number(sub), s = ses[n - 1];
        if (!s) return null;
        const paso = (k, t) => ses[k - 1] ? `<a href="${ruta('sesiones', k)}">${t}: ${esc(ses[k - 1].titulo)}</a>` : '<span></span>';
        const reparto = [...new Set(nombrados(s))].map(buscar).filter(Boolean)
          .sort((a, b) => ['personaje', 'npc', 'lugar', 'faccion'].indexOf(a.tipo) - ['personaje', 'npc', 'lugar', 'faccion'].indexOf(b.tipo))
          .map((e) => `<li class="tono-${e.i % TONOS}"><a href="${ruta(e.seccion, e.s)}"><span class="ficha-chica">${e.x.imagen ? foto(e.x)
            : DIBUJOS[e.tipo] ? `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${DIBUJOS[e.tipo]}"/></svg>` : esc(e.x.nombre[0])}</span>${esc(e.x.nombre)}</a></li>`).join('');
        return `<p class="volver"><a href="${ruta('sesiones')}">Todas las sesiones</a></p>
          <div class="${reparto ? 'dos-columnas' : ''}"><article class="principal relato"><header><span class="numero" aria-hidden="true">${n}</span><div><h2>${esc(s.titulo)}</h2>
            <p class="tipo">Sesión ${n}${s.fecha ? `, ${esc(fecha(s.fecha))}` : ''}</p></div></header>${texto(s.texto)}</article>
          ${reparto ? `<aside><section class="reparto"><h2>En esta sesión</h2><ul>${reparto}</ul></section></aside>` : ''}</div>
          ${ses.length > 1 ? `<nav class="paginas" aria-label="Otras sesiones">${paso(n - 1, 'Anterior')}${paso(n + 1, 'Siguiente')}</nav>` : ''}`;
      }
      return `${c.resumen ? `<section class="recuadro"><h2>La historia hasta ahora</h2>${texto(c.resumen)}</section>` : ''}
        <section><h2>Sesiones</h2>${ses.length ? `<ol class="registro" reversed>${ses.map((s, i) => `
          <li><span class="numero" aria-hidden="true">${i + 1}</span><div><h3><a href="${ruta('sesiones', i + 1)}">${esc(s.titulo)}</a></h3>
          <p class="tipo">${esc(fecha(s.fecha))}</p>${texto(s.resumen)}</div></li>`).reverse().join('')}</ol>`
          : vacio('Todavía no se jugó ninguna sesión.')}</section>
        ${bloque('Misiones', misiones(lista(c.misiones)).replace('misiones', 'misiones tablon'))}`;
    },
    mundo() {
      const m = c.mundo || {};
      return (m.historia ? `<section class="recuadro"><h2>Historia del mundo</h2>${texto(m.historia)}</section>` : '')
        + bloque('Mapa', m.mapa && `<a href="${esc(m.mapa)}"><img class="mapa" src="${esc(m.mapa)}" alt="Mapa del mundo. Se abre en tamaño completo."></a>`)
        + bloque('Lugares', tarjetas('lugar', m.lugares, 'mundo')) + bloque('Facciones', tarjetas('faccion', m.facciones, 'mundo'));
    },
    npcs: () => `<h2>NPCs conocidos</h2>${tarjetas('npc', npcs(), 'npcs')}`,
    extras: () => bloque('Reglas caseras', c.reglas && `<div class="reglas">${entradas(c.reglas)}</div>`),
  };
  // Una sección sin nada cargado no aparece en las solapas.
  const TIENE = {
    inicio: () => true,
    personajes: () => lista(c.personajes).length,
    sesiones: () => lista(c.sesiones).length || lista(c.misiones).length || c.resumen,
    mundo: () => { const m = c.mundo || {}; return m.historia || m.mapa || lista(m.lugares).length || lista(m.facciones).length; },
    npcs: () => npcs().length,
    extras: () => lista(c.reglas).length,
  };

  // ---------- Recuadro flotante ----------
  const flotante = document.createElement('dialog');
  flotante.className = 'flotante';
  document.body.append(flotante);
  function abrir(e) {
    const { x, s, i } = e, veces = apariciones(s);
    flotante.className = `flotante tono-${i % TONOS}${x.imagen ? ' con-foto' : ''}`;
    flotante.setAttribute('aria-label', x.nombre);
    flotante.innerHTML = `<form method="dialog"><button class="cerrar" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></form>
      ${x.imagen ? `<div class="flotante-foto"><img src="${esc(x.imagen)}" alt="${esc(x.nombre)}"></div>` : ''}
      <div class="flotante-texto"><h2>${esc(x.nombre)}</h2>${x.tipo ? `<p class="tipo">${esc(x.tipo)}</p>` : ''}${texto(x.texto)}${veces ? `<h3>Aparece en</h3>${veces}` : ''}</div>`;
    if (!flotante.open) flotante.showModal();
    flotante.scrollTop = 0;
  }
  flotante.addEventListener('click', (ev) => { if (ev.target === flotante) flotante.close(); });
  // Si se llegó con un enlace directo, al cerrar queda la dirección de la sección.
  flotante.addEventListener('close', () => {
    const [, seccion, sub] = location.hash.slice(1).split('/');
    if (sub && ['npcs', 'mundo'].includes(seccion)) history.replaceState(null, '', ruta(seccion));
  });
  // Los enlaces a NPC, lugares y facciones abren el recuadro sin salir de la página.
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[href^="#"]');
    if (!a || !c || ev.button || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    const [, seccion, sub] = a.getAttribute('href').slice(1).split('/');
    const e = sub && ['npcs', 'mundo'].includes(seccion) && buscar(sub);
    if (e) { ev.preventDefault(); abrir(e); }
    else if (flotante.open) flotante.close();
  });

  const NOMBRES = { inicio: 'Inicio', personajes: 'Personajes', sesiones: 'Sesiones', mundo: 'Mundo', npcs: 'NPCs', extras: 'Extras' };

  // ---------- Navegación ----------
  function error(mensaje) {
    document.title = 'No se pudo abrir';
    cabecera.innerHTML = '<a class="salir" href="index.html">Todas las campañas</a><h1>No se pudo abrir</h1>';
    contenido.innerHTML = `<p>${esc(mensaje)}</p>`;
  }
  async function navegar() {
    let partes;
    try { partes = decodeURIComponent(location.hash.slice(1)).split('/'); } catch { partes = ['']; }
    const [id, seccion = 'inicio', sub] = partes;
    if (!SITIO.campanas.includes(id)) return error('Esa campaña no está en la lista. Elegí una desde la portada.');
    if (!CAMPANAS[id]) {
      const e = await cargarCampana(id);
      if (e) return error(e);
    }
    c = CAMPANAS[id];
    try { localStorage.setItem('ultima-campana', id); } catch {}
    aplicarColor(document.body, c.color);
    const vista = Object.hasOwn(VISTAS, seccion) && TIENE[seccion]() ? seccion : 'inicio';
    cabecera.innerHTML = `<div class="sello">${emblema(c.emblema)}</div><a class="salir" href="index.html">Todas las campañas</a>
      <h1>${esc(c.nombre)}</h1><p class="bajada">${esc(c.bajada)}</p>
      <nav class="solapas" aria-label="Secciones">${Object.keys(VISTAS).filter((v) => TIENE[v]()).map((v) =>
        `<a href="${v === 'inicio' ? ruta() : ruta(v)}"${v === vista ? ' aria-current="page"' : ''}>${NOMBRES[v]}</a>`).join('')}</nav>`;
    contenido.innerHTML = VISTAS[vista](sub)
      ?? `<h2>No está en el archivo</h2><p>Puede que haya cambiado de nombre. <a href="${ruta(vista)}">Volver a ${NOMBRES[vista].toLowerCase()}</a></p>`;
    document.title = `${sub && contenido.querySelector('.relato h2, .hoja h2')?.textContent || NOMBRES[vista]} | ${c.nombre}`;
    scrollTo(0, 0);
    if (!primera) contenido.focus({ preventScroll: true });
    const e = sub && ['mundo', 'npcs'].includes(vista) && buscar(sub);
    if (e) abrir(e); else if (flotante.open) flotante.close();
    primera = false;
  }
  window.addEventListener('hashchange', navegar);
  navegar();
})();
