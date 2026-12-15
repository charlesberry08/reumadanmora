/* Contenido configurable del sitio (redes y videos) y render de esas secciones */
  // =====================================================================
  //  CONFIGURACIÓN DE CONTENIDO (llenar con los datos reales del doctor)
  // =====================================================================
  // Redes: pegar la URL completa del perfil. Si se deja vacía, la tarjeta
  // se muestra sin liga (y la del pie de página se oculta).
  const REDES = {
    instagram: { url: 'https://www.instagram.com/reumatologodanielmora', usuario: '@reumatologodanielmora' },
    facebook:  { url: '', usuario: '' },
    tiktok:    { url: '', usuario: '' },
    youtube:   { url: 'https://www.youtube.com/@Dr.DanielMora', usuario: '@Dr.DanielMora' }
  };
  // Opiniones de pacientes (Doctoralia): perfil con opiniones y liga para dejar una nueva.
  const OPINIONES = {
    ver: 'https://www.doctoralia.com.mx/perfil/daniel-mora#profile-reviews',
    dejar: 'https://www.doctoralia.com.mx/anade-opinion/daniel-mora'
  };
  // Videos: "id" es el identificador del video en YouTube (lo que va después
  // de v= o de /shorts/ en la liga) o "archivo" + "poster" para un video alojado en el sitio.
  // Orden: la presentación primero y luego del más reciente al más antiguo.
  // En la portada se muestran VIDEOS_VISIBLES y el botón "Ver más videos" va destapando el resto.
  const VIDEOS_VISIBLES = 6;
  const VIDEOS = [
    { archivo: 'videos/reel-presentacion.mp4', poster: 'videos/reel-presentacion.jpg', titulo: 'Conoce al Dr. Daniel Mora', tema: 'Presentación' },
    { id: 'apCOAWHMSbw', titulo: '¿Puedo tomar antiinflamatorios por mi cuenta mucho tiempo?', tema: 'Medicamentos' },
    { id: '9-gF6qaAM50', titulo: '¿Mis articulaciones se doblan de más y me duelen?', tema: 'Hiperlaxitud articular' },
    { id: 'cxI3q8kSLJk', titulo: '¿Me puedo vacunar si tengo una enfermedad reumática?', tema: 'Vacunas' },
    { id: 'YRh13VRWczg', titulo: '¿Por qué mis manos se ponen blancas o moradas con el frío?', tema: 'Fenómeno de Raynaud' },
    { id: 'DcTDe4dn-CE', titulo: '¿Puedo tener mascotas si tomo inmunosupresores?', tema: 'Tratamiento' },
    { id: 'X3zv2_i6Ogg', titulo: '¿Qué llevar a tu primera consulta de reumatología?', tema: 'La consulta' },
    { id: '4_zkLVwl-r4', titulo: '¿Qué es la enfermedad por cristales de calcio?', tema: 'Artropatías por cristales' },
    { id: 'z9dHaBhFklk', titulo: '¿Cómo se usan bien los glucocorticoides?', tema: 'Medicamentos' },
    { id: 'tw48eYoFha0', titulo: '¿La artritis solo da en adultos mayores?', tema: 'Artritis' },
    { id: 'awB3grsAcW8', titulo: '¿Qué es la enfermedad de Sjögren?', tema: 'Enfermedad de Sjögren' },
    { id: 'vpBq4WbXdsE', titulo: '¿Tengo que hacer ejercicio si tengo una enfermedad reumática?', tema: 'Ejercicio' },
    { id: 'paeIf2GUteQ', titulo: '¿Puedo embarazarme si tengo lupus?', tema: 'Lupus' },
    { id: 'd-RAD0LW6Hk', titulo: '5 manifestaciones raras del lupus que son urgencia', tema: 'Lupus' },
    { id: 'qx2yZFs8oX8', titulo: '¿Puedo tomar alcohol si tomo metotrexato?', tema: 'Tratamiento' },
    { id: 'YO_q-4IxEQU', titulo: '¿Tienes una enfermedad reumática y te gustan los tatuajes?', tema: 'Vida diaria' },
    { id: 'GOSRFSPMcxM', titulo: 'Rigidez articular matutina: 3 señales de alarma', tema: 'Señales' },
    { archivo: 'videos/reel-mes-rosa.mp4', poster: 'videos/reel-mes-rosa.jpg', titulo: 'Cáncer de mama y reumatología: síndromes paraneoplásicos', tema: 'Mes rosa' }
  ];
  // =====================================================================

  const REDES_META = {
    instagram: { nombre: 'Instagram', icono: 'fa-brands fa-instagram', texto: 'Historias, consejos y avisos del consultorio.' },
    facebook:  { nombre: 'Facebook',  icono: 'fa-brands fa-facebook-f', texto: 'Publicaciones de divulgación y comunidad.' },
    youtube:   { nombre: 'YouTube',   icono: 'fa-brands fa-youtube', texto: 'Todos los videos, con la descripción completa de cada tema.' },
    tiktok:    { nombre: 'TikTok',    icono: 'fa-brands fa-tiktok', texto: 'Videos cortos con respuestas rápidas.' }
  };

  // Render propio de la portada; js/comun.js se encarga del resto (iconos, menú, imágenes, aparición).
  window.renderPagina = function () {
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    // Redes
    const grid = $('#redes-grid'), foot = $('#footer-redes');
    Object.entries(REDES_META).forEach(([clave, meta]) => {
      const cfg = REDES[clave] || {}, tiene = !!cfg.url;
      const a = document.createElement('a');
      a.className = `tile tile-red red-${clave} c-3 reveal` + (tiene ? '' : ' pendiente');
      a.href = tiene ? cfg.url : '#redes';
      if (tiene) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      a.setAttribute('aria-label', `${meta.nombre}${cfg.usuario ? ' ' + cfg.usuario : ''}`);
      if (grid) { a.innerHTML = `<span class="ico"><i class="${meta.icono}" aria-hidden="true"></i></span><span class="red-nombre">${meta.nombre}</span><span class="red-usuario">${cfg.usuario || 'Perfil del doctor'}</span><span class="red-texto">${meta.texto}</span><span class="red-flecha"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></span>`;
      grid.appendChild(a); }
      if (tiene && foot) { const li = document.createElement('li'); li.innerHTML = `<a href="${cfg.url}" target="_blank" rel="noopener noreferrer" aria-label="${meta.nombre}"><i class="${meta.icono}" aria-hidden="true"></i></a>`; foot.appendChild(li); }
    });
    if (foot && OPINIONES.ver) { const li = document.createElement('li'); li.innerHTML = `<a href="${OPINIONES.ver}" target="_blank" rel="noopener noreferrer" aria-label="Opiniones en Doctoralia" title="Opiniones en Doctoralia"><i class="fa-solid fa-star" aria-hidden="true"></i></a>`; foot.appendChild(li); }
    // Videos
    const vg = $('#videos-grid');
    if (vg) {
      const tiles = VIDEOS.map(v => vg.appendChild(crearVideo(v, 'c-4 vertical', v.tema)));   // tarjetas 9:16, como los reels
      tiles.slice(VIDEOS_VISIBLES).forEach(el => el.classList.add('oculto'));
      const mas = $('#videos-mas');
      const actualizar = () => {
        const ocultos = tiles.filter(el => el.classList.contains('oculto')).length;
        if (!mas) return;
        if (ocultos) mas.textContent = `Ver más videos (${ocultos})`; else mas.hidden = true;
      };
      if (mas) mas.addEventListener('click', () => {
        tiles.filter(el => el.classList.contains('oculto')).slice(0, VIDEOS_VISIBLES).forEach(el => el.classList.remove('oculto'));
        actualizar();
      });
      actualizar();
      const canal = $('#videos-canal');
      if (canal) { if (REDES.youtube.url) canal.href = REDES.youtube.url; else canal.hidden = true; }
    }
  };
