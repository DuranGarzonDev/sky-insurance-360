(() => {
  'use strict';

  const WHATSAPP_NUMBER = '573227931513';
  const PRODUCTS = {
    hogar: { title: 'Protege tu hogar', kicker: 'HOGAR', description: 'Opciones para cuidar tu vivienda y los bienes que hacen parte de ella.', coverages: [
      ['Seguro de hogar', 'Protección de la vivienda ante eventos cubiertos.'],
      ['Seguro de contenidos', 'Protección de los bienes que están dentro del hogar.'],
      ['Responsabilidad civil familiar', 'Respaldo ante daños a terceros según las condiciones de la póliza.']
    ]},
    muebles: { title: 'Protege tus muebles y enseres', kicker: 'HOGAR / CONTENIDOS', description: 'Protección para los bienes que forman parte de tu hogar.', coverages: [
      ['Muebles y enseres', 'Protección para muebles, decoración y objetos de uso cotidiano.'],
      ['Electrodomésticos', 'Respaldo para equipos y electrodomésticos según las coberturas contratadas.'],
      ['Objetos de valor', 'Alternativas para proteger bienes especiales declarados.']
    ]},
    empresa: { title: 'Protege tu empresa', kicker: 'EMPRESARIAL', description: 'Soluciones para proteger instalaciones, operación y responsabilidades del negocio.', coverages: [
      ['Seguro empresarial', 'Protección de bienes y operación empresarial.'],
      ['Responsabilidad civil empresarial', 'Respaldo ante reclamaciones de terceros.'],
      ['Transporte de mercancías', 'Protección de mercancías durante su traslado.']
    ]},
    construccion: { title: 'Protege tu proyecto', kicker: 'CONSTRUCCIÓN', description: 'Opciones para obras, equipos y riesgos propios de la construcción.', coverages: [
      ['Todo riesgo construcción', 'Protección de la obra durante su ejecución.'],
      ['Responsabilidad civil de obra', 'Respaldo frente a daños a terceros relacionados con el proyecto.']
    ]},
    transporte: { title: 'Protege tu carga', kicker: 'TRANSPORTE', description: 'Alternativas para camiones, carga y mercancías durante sus recorridos.', coverages: [
      ['Transporte de mercancías', 'Protección de la carga durante el traslado.'],
      ['Seguro para camiones', 'Coberturas para vehículos de transporte y su operación.']
    ]},
    responsabilidad: { title: 'Responsabilidad civil', kicker: 'RESPONSABILIDAD CIVIL', description: 'Respaldo frente a daños que puedan afectar a otras personas.', coverages: [
      ['Daños a terceros', 'Protección según los límites y condiciones de la póliza.'],
      ['Responsabilidad para motociclistas', 'Respaldo ante eventos cubiertos en la vía.'],
      ['Acompañamiento jurídico', 'Orientación jurídica en los eventos contemplados.']
    ]},
    'vida-salud': { title: 'Vida y salud', kicker: 'VIDA Y SALUD', description: 'Opciones para cuidar tu bienestar y proteger a quienes más importan.', coverages: [
      ['Seguro de vida', 'Protección económica para beneficiarios según la póliza contratada.'],
      ['Seguro de salud', 'Acceso a servicios de salud según el plan contratado.']
    ]},
    moto: { title: 'Protege tu moto', kicker: 'VEHÍCULOS / MOTO', description: 'Muévete con respaldo en cada trayecto.', coverages: [
      ['Seguro de moto', 'Protección para tu motocicleta según las coberturas contratadas.'],
      ['Responsabilidad civil para moto', 'Respaldo ante daños causados a terceros.']
    ]},
    particular: { title: 'Protege tu vehículo particular', kicker: 'VEHÍCULOS / PARTICULARES', description: 'Alternativas para conducir con respaldo ante imprevistos en carretera.', coverages: [
      ['Seguro todo riesgo', 'Protección por daños, pérdida y eventos cubiertos según la póliza.'],
      ['Responsabilidad civil', 'Respaldo ante daños causados a terceros.'],
      ['Asistencia en carretera', 'Servicios de apoyo durante tus recorridos según el plan contratado.']
    ]},
    taxi: { title: 'Protege tu taxi', kicker: 'VEHÍCULOS / TAXIS', description: 'Coberturas para proteger el vehículo, al conductor y a sus pasajeros.', coverages: [
      ['Seguro para taxi', 'Protección del vehículo ante eventos cubiertos.'],
      ['Responsabilidad civil contractual', 'Respaldo para pasajeros según las condiciones contratadas.'],
      ['Responsabilidad civil extracontractual', 'Protección frente a daños ocasionados a terceros.']
    ]},
    pesado: { title: 'Protege tu vehículo pesado', kicker: 'VEHÍCULOS / PESADOS', description: 'Soluciones para camiones y vehículos vinculados a operaciones de carga.', coverages: [
      ['Seguro para vehículo pesado', 'Protección del vehículo según su operación y las coberturas contratadas.'],
      ['Responsabilidad civil', 'Respaldo frente a daños a terceros durante la operación.'],
      ['Asistencia especializada', 'Apoyo en carretera de acuerdo con el plan contratado.']
    ]},
    colectiva: { title: 'Protege tu vehículo colectivo', kicker: 'VEHÍCULOS / COLECTIVAS', description: 'Protección para vehículos de transporte colectivo y sus ocupantes.', coverages: [
      ['Seguro para transporte colectivo', 'Cobertura del vehículo ante los eventos contratados.'],
      ['Responsabilidad civil contractual', 'Respaldo para los pasajeros transportados.'],
      ['Responsabilidad civil extracontractual', 'Protección ante daños ocasionados a terceros.']
    ]},
    'construccion-transporte': { title: 'Construcción y transporte', kicker: 'PROYECTOS', description: 'Opciones para proteger obras y mercancías en movimiento.', coverages: [
      ['Todo riesgo construcción', 'Protección de la obra durante su ejecución.'],
      ['Transporte de mercancías', 'Protección de mercancías durante su traslado.']
    ]}
  };

  const ZONES = {
    empresa: { title: 'EMPRESARIAL', shortLabel: 'Empresarial', icon: 'building', product: 'empresa', route: 'empresa', coords: [766, 360], benefits: ['Protección del patrimonio', 'Continuidad de la operación', 'Responsabilidad frente a terceros'] },
    hogar: { title: 'HOGAR', shortLabel: 'Hogar', icon: 'house', route: 'hogar', product: 'hogar', coords: [576, 370], benefits: ['Vivienda y contenidos', 'Daños accidentales cubiertos', 'Responsabilidad civil familiar'] },
    construccion: { title: 'CONSTRUCCIÓN', shortLabel: 'Construcción', icon: 'hard-hat', product: 'construccion', coords: [912, 340], benefits: ['Obra y maquinaria', 'Riesgos durante la ejecución', 'Responsabilidad civil de obra'] },
    vehiculos: { title: 'VEHÍCULOS', shortLabel: 'Vehículos', icon: 'car', route: 'vehiculos', product: 'particular', coords: [466, 540], benefits: ['Motos, particulares y taxis', 'Vehículos pesados y colectivos', 'Daños, asistencia y responsabilidad'] },
    transporte: { title: 'TRANSPORTE', shortLabel: 'Transporte', icon: 'truck', product: 'transporte', coords: [504, 445], benefits: ['Camiones y carga', 'Mercancías en movimiento', 'Coberturas según el recorrido'] },
    responsabilidad: { title: 'RESPONSABILIDAD CIVIL', shortLabel: 'Responsabilidad civil', icon: 'shield', product: 'responsabilidad', coords: [668, 455], benefits: ['Daños a terceros', 'Protección para peatones y ciclistas', 'Responsabilidad en motocicletas', 'Acompañamiento jurídico'] },
    vida: { title: 'VIDA Y SALUD', shortLabel: 'Vida y Salud', icon: 'heart', product: 'vida-salud', coords: [1356, 395], benefits: ['Seguro de vida', 'Seguro de salud', 'Accidentes personales'] },
    pymes: { title: 'PYMES Y COMERCIO', shortLabel: 'Pymes', icon: 'building', product: 'pymes', coords: [1034, 410], benefits: ['Local, inventario y equipos', 'Responsabilidad civil', 'Asistencia para tu negocio'] },
    moto: { title: 'MOTOS', shortLabel: 'Moto', icon: 'car', vehicle: 'moto', product: 'moto', coords: [588, 620], benefits: ['Seguro de moto', 'Responsabilidad civil'] },
    taxi: { title: 'TAXIS', shortLabel: 'Taxi', icon: 'car', vehicle: 'taxi', product: 'taxi', coords: [1016, 580], benefits: ['Protección del vehículo', 'Responsabilidad civil'] },
    ciclistas: { title: 'CICLISTAS', shortLabel: 'Ciclistas', icon: 'shield', product: 'ciclistas', coords: [1174, 535], benefits: ['Consulta opciones de protección para ciclistas', 'Orientación para cotizar'] }
  };
  PRODUCTS.ciclistas = {
    title: 'Protección para ciclistas', kicker: 'MOVILIDAD',
    description: 'Consulta con un asesor las opciones disponibles para tus recorridos.',
    coverages: [['Protección para ciclistas', 'Un asesor confirmará las opciones para tu caso.']]
  };

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const sleep = (ms) => new Promise(resolve => window.setTimeout(resolve, ms));
  const iconSvg = name => `<svg class="ui-icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const main = $('#app-main');
  const worldHeader = $('#world-header');
  const worldFooter = $('#world-footer');
  const cityView = $('#city-view');
  const companyView = $('#company-view');
  const homeView = $('#home-view');
  const vehiclesView = $('#vehicles-view');
  const vehicleFilm = $('#vehicle-film');
  const vehicleFilmVideo = $('#vehicle-film-video');
  const viewport = $('#city-viewport');
  const scene = $('#city-scene');
  const worldMenu = $('#world-menu');
  const compactMenu = matchMedia('(max-width: 900px)');
  const autoOpenMenu = matchMedia('(min-width: 1120px)');
  const zonePanel = $('#zone-panel');
  const overlay = $('#panel-overlay');
  const panel = $('#insurance-panel');
  const guide = $('#guide-overlay');
  const quoteButton = $('#quote-button');
  const quoteForm = $('#quote-form');
  const nameInput = $('#client-name');

  let currentProduct = null;
  let selectedZone = '';
  let hasExplicitZone = false;
  let lastFocused = null;
  let suppressClick = false;
  let drag = null;
  let sceneSize = { width: 0, height: 0 };
  let pan = { x: 0, y: 0, scale: 1 };
  let cityNeedsLayout = false;
  let uiSounds = false;

  function updateScene() {
    scene.style.transform = `translate(${pan.x}px, ${pan.y}px) scale(${pan.scale})`;
  }

  function getSafeArea() {
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    const leftPad = (!compactMenu.matches && worldMenu.classList.contains('is-open')) ? 258 : 16;
    const rightPad = (!compactMenu.matches && zonePanel.classList.contains('is-open')) ? 304 : 16;
    return { left: leftPad, right: Math.max(leftPad + 200, w - rightPad), w, h };
  }

  function clampPan() {
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    const contentW = sceneSize.width * pan.scale;
    const contentH = sceneSize.height * pan.scale;
    pan.x = contentW <= w ? (w - contentW) / 2 : Math.min(0, Math.max(w - contentW, pan.x));
    pan.y = contentH <= h ? (h - contentH) / 2 : Math.min(0, Math.max(h - contentH, pan.y));
  }

  function layoutScene() {
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    const imageHeight = Math.max(h, w / 2);
    sceneSize = { width: imageHeight * 2, height: imageHeight };
    scene.style.width = `${sceneSize.width}px`;
    scene.style.height = `${sceneSize.height}px`;
    const safe = getSafeArea();
    // Los 11 marcadores ocupan x=410..1420 en viewBox 1600x800 (span ~1010/1600 del ancho)
    const minSpanRatio = 1040 / 1600;
    const fitSafeScale = (safe.right - safe.left) / (sceneSize.width * minSpanRatio);
    pan.scale = w <= 700 ? 1 : Math.min(1.12, Math.max(1, fitSafeScale));
    const safeCenterX = (safe.left + safe.right) / 2;
    const clusterCenterRatio = 910 / 1600;
    pan.x = safeCenterX - clusterCenterRatio * sceneSize.width * pan.scale;
    pan.y = (h - sceneSize.height * pan.scale) / 2;
    clampPan();
    updateScene();
  }

  function centerOnZone(key) {
    const zone = ZONES[key];
    if (!zone?.coords || cityView.hidden) return;
    const safe = getSafeArea();
    const targetX = (safe.left + safe.right) / 2;
    const targetY = safe.h * 0.52;
    pan.x = targetX - (zone.coords[0] / 1600) * sceneSize.width * pan.scale;
    pan.y = targetY - (zone.coords[1] / 800) * sceneSize.height * pan.scale;
    clampPan();
    updateScene();
  }

  function layoutDiscoveryScene() {
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    const imageHeight = Math.max(h, w / 2);
    sceneSize = { width: imageHeight * 2, height: imageHeight };
    scene.style.width = `${sceneSize.width}px`;
    scene.style.height = `${sceneSize.height}px`;
    // Escala cover alineada al fotograma final de intro-city.mp4 para evitar saltos ni franjas oscuras (Revisión Jean §2)
    pan.scale = Math.max(w / sceneSize.width, h / sceneSize.height);
    pan.x = (w - sceneSize.width * pan.scale) / 2;
    pan.y = (h - sceneSize.height * pan.scale) / 2;
    updateScene();
  }

  function zoomAt(factor, pointX = viewport.clientWidth / 2, pointY = viewport.clientHeight / 2) {
    const old = pan.scale;
    const next = Math.min(2.7, Math.max(1, old * factor));
    pan.x = pointX - (pointX - pan.x) * (next / old);
    pan.y = pointY - (pointY - pan.y) * (next / old);
    pan.scale = next;
    clampPan();
    updateScene();
  }

  viewport.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !overlay.hidden || !guide.hidden || !vehiclesView.hidden) return;
    drag = { id: event.pointerId, startX: event.clientX, startY: event.clientY, x: pan.x, y: pan.y, moved: false };
    viewport.classList.add('dragging');
  });
  viewport.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (Math.hypot(dx, dy) > 6 && !drag.moved) {
      drag.moved = true;
      viewport.setPointerCapture(event.pointerId);
    }
    if (!drag.moved) return;
    pan.x = drag.x + dx;
    pan.y = drag.y + dy;
    clampPan();
    updateScene();
  });
  function finishDrag(event) {
    if (!drag || drag.id !== event.pointerId) return;
    suppressClick = drag.moved;
    drag = null;
    viewport.classList.remove('dragging');
    if (suppressClick) window.setTimeout(() => { suppressClick = false; }, 100);
  }
  viewport.addEventListener('pointerup', finishDrag);
  viewport.addEventListener('pointercancel', finishDrag);
  viewport.addEventListener('wheel', (event) => {
    event.preventDefault();
    const box = viewport.getBoundingClientRect();
    zoomAt(event.deltaY < 0 ? 1.08 : .92, event.clientX - box.left, event.clientY - box.top);
  }, { passive: false });

  let pendingVehicleProduct = null;
  let lastVehicleCard = null;
  let preferredInsurer = '';
  let initialPreferredInsurer = '';
  let companyDestination = false;
  const skyQuoteEmail = 'camilovargasfraile@gmail.com';

  function closeVehicleFilm(showCoverages = false) {
    if (vehicleFilm.hidden) return;
    vehicleFilmVideo.pause();
    vehicleFilm.hidden = true;
    vehicleFilmVideo.removeAttribute('src');
    vehicleFilmVideo.load();
    $('#vehicles-view .veh-hub-shell').inert = false;
    $('#back-to-city').inert = false;
    const product = pendingVehicleProduct;
    pendingVehicleProduct = null;
    if (showCoverages && product) {
      lastVehicleCard?.focus();
      openProduct(product);
    }
    else lastVehicleCard?.focus();
  }

  async function playVehicleFilm(card) {
    lastVehicleCard = card;
    pendingVehicleProduct = card.dataset.vehicleProduct;
    $('#vehicle-film-label').textContent = `Conociendo ${card.querySelector('b').textContent.trim()}…`;
    vehicleFilmVideo.src = card.dataset.vehicleVideo;
    vehicleFilm.hidden = false;
    $('#vehicles-view .veh-hub-shell').inert = true;
    $('#back-to-city').inert = true;
    $('#vehicle-film-skip').focus();
    vehicleFilmVideo.muted = !uiSounds;
    vehicleFilmVideo.currentTime = 0;
    try { await vehicleFilmVideo.play(); }
    catch (_) {
      if (vehicleFilm.hidden || lastVehicleCard !== card) return;
      vehicleFilmVideo.muted = true;
      try { await vehicleFilmVideo.play(); }
      catch (_) { if (lastVehicleCard === card) closeVehicleFilm(true); }
    }
  }

  function goToVehicle(key) {
    openProduct(key);
  }

  function updateQuickQuoteButton() {
    const btn = $('#quick-quote');
    if (!btn) return;
    const label = hasExplicitZone && ZONES[selectedZone]
      ? `Cotizar ${ZONES[selectedZone].shortLabel}`
      : 'Cotiza tu seguro';
    btn.innerHTML = `<svg class="ui-icon" aria-hidden="true"><use href="#i-whatsapp"/></svg> ${label} <span aria-hidden="true">›</span>`;
  }

  function clearZoneSelection() {
    hasExplicitZone = false;
    selectedZone = '';
    zonePanel.classList.remove('is-open');
    $$('.hotspot-control, .world-menu-list [data-zone]').forEach(el => {
      el.classList.remove('is-active');
      el.setAttribute('aria-pressed', 'false');
    });
    updateQuickQuoteButton();
  }

  function returnFromChild(focusTarget) {
    if (companyDestination) {
      companyDestination = false;
      setView('company');
      const route = focusTarget === '#hotspot-hogar' ? 'hogar' : 'vehiculos';
      $('#company-services [data-route="' + route + '"]').focus();
      return;
    }
    clearZoneSelection();
    setView('city');
    $(focusTarget).focus();
  }

  function setWorldChrome(visible) {
    worldHeader.hidden = !visible;
    worldFooter.hidden = !visible;
  }

  function setView(view) {
    if (compactMenu.matches) setMenuOpen(false);
    zonePanel.classList.remove('is-open');
    cityView.hidden = view !== 'city';
    companyView.hidden = view !== 'company';
    homeView.hidden = view !== 'home';
    vehiclesView.hidden = view !== 'vehicles';
    setWorldChrome(view === 'city');
    if (view === 'city' && cityNeedsLayout) {
      layoutScene();
      cityNeedsLayout = false;
    }
    if (view === 'vehicles') $('#back-to-city').focus();
    $('#vehicles-close-x').setAttribute('aria-label', companyDestination ? 'Volver a Empresarial' : 'Volver a la ciudad');
    $('#back-to-city').textContent = companyDestination ? '← Volver a Empresarial' : '← Volver a la ciudad';
  }

  window.addEventListener('resize', () => {
    if (cityView.hidden) cityNeedsLayout = true;
    else layoutScene();
  });

  function selectZone(key, openPanel = true) {
    const zone = ZONES[key];
    if (!zone) return;
    selectedZone = key;
    hasExplicitZone = true;
    $$('.hotspot-control').forEach(el => {
      const active = el.dataset.zone === key;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-pressed', String(active));
    });
    $$('.world-menu-list [data-zone]').forEach(el => {
      const active = el.dataset.zone === key;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-pressed', String(active));
    });
    $('#zone-icon').innerHTML = iconSvg(zone.icon);
    $('#zone-title').textContent = zone.title;
    $('#zone-benefits').replaceChildren(...zone.benefits.map(text => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }));
    $('#zone-action').innerHTML = `${zone.route === 'empresa' ? 'Iniciar recorrido' : zone.route === 'vehiculos' ? 'Explorar vehículos' : 'Conocer coberturas'} <span aria-hidden="true">→</span>`;
    zonePanel.classList.toggle('is-open', Boolean(openPanel));
    if (compactMenu.matches) setMenuOpen(false);
    updateQuickQuoteButton();
    centerOnZone(key);
    playUiSound(540);
  }

  function activateSelectedZone() {
    if (!hasExplicitZone || !ZONES[selectedZone]) {
      setMenuOpen(true);
      $('.world-menu-list [data-zone]')?.focus();
      return;
    }
    const zone = ZONES[selectedZone];
    if (zone.route === 'empresa') startCompanyJourney();
    else if (zone.route === 'hogar') startHomeJourney();
    else if (zone.route === 'vehiculos') setView('vehicles');
    else if (zone.vehicle) goToVehicle(zone.vehicle);
    else openProduct(zone.product);
  }

  $$('.hotspot-control').forEach(el => {
    el.addEventListener('focus', () => {
      if (!drag) centerOnZone(el.dataset.zone);
    });
  });

  function openProduct(key) {
    if (window.SkyQuotes.has(key)) {
      window.SkyQuotes.open(key, { phone: WHATSAPP_NUMBER, insurer: preferredInsurer });
      return;
    }
    const product = PRODUCTS[key];
    if (!product) return;
    currentProduct = key;
    lastFocused = document.activeElement;
    $('#panel-kicker').textContent = product.kicker;
    $('#panel-title').textContent = product.title;
    $('#panel-description').textContent = product.description;
    const options = $('#coverage-options');
    options.replaceChildren();
    product.coverages.forEach(([name, description], index) => {
      const label = document.createElement('label');
      label.className = 'coverage-option';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'coverage';
      input.value = name;
      input.checked = index === 0;
      const text = document.createElement('span');
      const strong = document.createElement('strong');
      const small = document.createElement('small');
      strong.textContent = name;
      small.textContent = description;
      text.append(strong, small);
      label.append(input, text);
      options.append(label);
    });
    quoteButton.hidden = false;
    quoteForm.hidden = true;
    quoteForm.reset();
    overlay.hidden = false;
    panel.querySelector('.close-btn').focus();
  }

  function closePanel() {
    overlay.hidden = true;
    currentProduct = null;
    if (lastFocused?.isConnected) lastFocused.focus();
  }
  let guideReturnFocus = null;
  function openGuide() {
    guideReturnFocus = document.activeElement;
    guide.hidden = false;
    guide.querySelector('.close-btn').focus();
  }
  function closeGuide() {
    guide.hidden = true;
    if (guideReturnFocus?.isConnected) guideReturnFocus.focus();
  }

  function playUiSound(frequency = 620) {
    if (!uiSounds) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.035, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .08);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime + .08);
    oscillator.addEventListener('ended', () => ctx.close());
  }

  /* Recorrido Empresarial */
  const companyFilm = $('#company-film');
  const companySkip = $('#company-skip');
  const arrival = $('#company-arrival');
  let companyState = 'idle';

  async function playCompanyFilm(file) {
    if (reducedMotion.matches) return;
    companyFilm.src = 'assets/company/' + file + '.mp4?v=20261215';
    companyFilm.hidden = companySkip.hidden = false;
    companySkip.focus();
    const events = new AbortController();
    const options = { signal: events.signal };
    await new Promise(resolve => {
      // Only abandon stalled playback. Normal transitions follow the media clock.
      let watchdog;
      function finish() {
        clearTimeout(watchdog);
        events.abort();
        companyFilm.pause();
        resolve();
      }
      function progress() {
        clearTimeout(watchdog);
        watchdog = setTimeout(finish, 10000);
      }
      progress();
      companyFilm.addEventListener('timeupdate', progress, options);
      companyFilm.addEventListener('ended', finish, options);
      companyFilm.addEventListener('error', finish, options);
      companySkip.addEventListener('click', finish, options);
      companyFilm.play().catch(() => { if (!events.signal.aborted) finish(); });
    });
    companySkip.hidden = true;
  }

  async function clearCompanyFilm() {
    if (companyFilm.hidden) return;
    if (!reducedMotion.matches && companyFilm.readyState >= 2) {
      await companyFilm.animate([{opacity:1}, {opacity:0}], 300).finished.catch(() => {});
    }
    companyFilm.hidden = true;
    companyFilm.removeAttribute('src');
    companyFilm.load();
  }

  function showCompanyAllies() {
    $('#company-services').hidden = true;
    $('#company-allies').hidden = false;
    $('.company-allies button').focus({preventScroll:true});
    arrival.scrollTop = 0;
  }

  async function startCompanyJourney() {
    if (companyState === 'arrived' && companyDestination) {
      returnFromChild();
      return;
    }
    if (companyState !== 'idle') return;
    companyState = 'forward';
    if (!room.src) room.src = room.dataset.src;
    setView('company');
    await playCompanyFilm('enter');
    preferredInsurer = '';
    initialPreferredInsurer = '';
    arrival.hidden = false;
    arrival.inert = true;
    $('#company-services').hidden = true;
    $('#company-allies').hidden = false;
    arrival.scrollTop = 0;
    await clearCompanyFilm();
    arrival.inert = false;
    companyState = 'arrived';
    companyView.classList.add('is-arrived');
    showCompanyAllies();
  }

  async function returnCompanyJourney() {
    if (companyState !== 'arrived') return;
    companyState = 'reverse';
    companyView.classList.remove('is-arrived');
    arrival.inert = true;
    await playCompanyFilm('return');
    arrival.hidden = true;
    companyDestination = false;
    preferredInsurer = '';
    initialPreferredInsurer = '';
    clearZoneSelection();
    setView('city');
    cityView.inert = true;
    await clearCompanyFilm();
    cityView.inert = false;
    companyState = 'idle';
    $('#hotspot-empresa').focus();
  }

  $('.company-screen-logo').addEventListener('click', returnCompanyJourney);
  $('.company-logo-exit').addEventListener('click', returnCompanyJourney);
  const room = $('.company-room');
  room.addEventListener('click', returnCompanyJourney);
  let pinchDistance = 0;
  let companyWheelGuard = 0;
  function separation([a,b]) { return Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY); }
  arrival.addEventListener('touchstart', event => {
    pinchDistance = event.touches.length === 2 && (window.visualViewport?.scale ?? 1) <= 1.02
      ? separation(event.touches) : 0;
  }, {passive:true});
  arrival.addEventListener('touchmove', event => {
    if (pinchDistance && event.touches.length === 2 && separation(event.touches) < pinchDistance * .72) {
      pinchDistance = 0;
      returnCompanyJourney();
    }
  }, {passive:true});
  // Gesto de retroceso con rueda del ratón hacia abajo (Canva Página 1) cuando la recepción no está desplazando contenido
  arrival.addEventListener('wheel', event => {
    if (companyState !== 'arrived') return;
    const now = Date.now();
    if (now - companyWheelGuard < 900) return;
    const canScrollDown = arrival.scrollHeight > arrival.clientHeight + 8 && (arrival.scrollTop + arrival.clientHeight < arrival.scrollHeight - 4);
    if (event.deltaY > 30 && (!canScrollDown || event.ctrlKey)) {
      event.preventDefault();
      companyWheelGuard = now;
      returnCompanyJourney();
    }
  }, { passive: false });

  /* Recorrido Hogar (Canva Página 2: Selector -> Coberturas -> Paso 1 -> Paso 2 -> Paso 3 -> Fin de cotización) */
  const homeTransition = $('#home-transition');
  const homeBackground = $('#home-background');
  const hogarWizard = $('#hogar-wizard');
  const homeCurrency = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
  let homeState = 'idle'; // idle | transition | choice | step1 | step2 | step3 | done
  let contentsOnly = false;
  let hwIncludeContents = null; // null = aún no elegido en rama vivienda | true | false
  const hwFiles = { interior: [], exterior: [], id: [], rph: [] };

  const HW_TITLES = {
    1: ['Tu hogar merece estar protegido.', 'Cuéntanos sobre él. En Sky te ayudamos a encontrar la mejor opción.'],
    2: ['Protege el hogar que has construido.', 'Declara solo la información real de tu vivienda y tus bienes.'],
    3: ['Revisa y prepara tu borrador.', 'Verifica cada dato antes de abrir el borrador de correo o WhatsApp.']
  };
  let hwFinaleTab = 'received';

  function insurerContextText() {
    if (preferredInsurer) return `Gestionaremos tu solicitud con ${preferredInsurer}, según las condiciones de suscripción.`;
    return 'Compararemos opciones disponibles de HDI Seguros, Seguros del Estado y Seguros Mundial.';
  }

  function syncHogarInsurerContext() {
    const badge = $('#hw-insurer-badge');
    const logo = $('#hw-insurer-logo');
    const nameEl = $('#hw-insurer-name');
    const copyEl = $('#hw-allies-copy');
    if (preferredInsurer) {
      badge.hidden = false;
      nameEl.textContent = preferredInsurer;
      const src = INSURER_LOGOS[preferredInsurer] || '';
      logo.src = src;
      logo.alt = preferredInsurer;
      logo.hidden = !src;
      if (copyEl) copyEl.textContent = `Aseguradora elegida: ${preferredInsurer}. ${insurerContextText()}`;
    } else {
      badge.hidden = true;
      if (copyEl) copyEl.textContent = insurerContextText();
    }
    $$('#hw-allies-logos [data-ally-card]').forEach(el => {
      el.hidden = Boolean(preferredInsurer && el.dataset.allyCard !== preferredInsurer);
    });
    const compareTab = $('[data-finale-tab="comparing"]');
    if (compareTab) {
      compareTab.textContent = preferredInsurer ? `Gestión con ${preferredInsurer}` : 'Comparación de opciones';
    }
    const switchBtn = $('#hw-insurer-switch');
    if (switchBtn) {
      if (initialPreferredInsurer) {
        switchBtn.hidden = false;
        switchBtn.textContent = preferredInsurer
          ? 'Cambiar a comparación con las 3 aseguradoras'
          : `Usar solo ${initialPreferredInsurer}`;
      } else {
        switchBtn.hidden = true;
      }
    }
    if (homeState === 'step1') {
      $('#hw-subtitle').textContent = preferredInsurer
        ? `Cuéntanos sobre él. Gestionaremos tu solicitud con ${preferredInsurer}.`
        : HW_TITLES[1][1];
    }
  }
  $('#hw-insurer-switch')?.addEventListener('click', () => {
    if (!initialPreferredInsurer) return;
    preferredInsurer = preferredInsurer ? '' : initialPreferredInsurer;
    renderHwSummary();
  });

  function showHwError(stepNum, message, focusEl = null) {
    const el = $('#hw-error-' + stepNum);
    if (!el) return;
    el.textContent = message || '';
    el.hidden = !message;
    if (message && focusEl) focusEl.focus({ preventScroll: false });
  }

  function validateSpanishDoc(idType, raw) {
    const clean = (raw || '').trim();
    if (!clean) return 'Ingresa tu número de documento.';
    if (/^([0-9])\1+$/.test(clean.replace(/[\s.-]/g, ''))) return 'Ingresa un número de documento válido (no todos los dígitos iguales).';
    if (idType === 'Cédula de ciudadanía' && !/^[0-9]{6,10}$/.test(clean)) return 'La cédula de ciudadanía debe tener entre 6 y 10 dígitos numéricos.';
    if (idType === 'NIT' && !/^[0-9]{8,10}(-[0-9])?$/.test(clean)) return 'Ingresa un NIT válido de 8 a 10 dígitos (opcionalmente con -dígito).';
    if (idType === 'Cédula de extranjería' && !/^[A-Za-z0-9]{5,12}$/.test(clean)) return 'Ingresa una cédula de extranjería válida (5 a 12 caracteres).';
    if (clean.length < 5) return 'Ingresa un número de documento válido de al menos 5 caracteres.';
    return '';
  }

  function updateHwMapPreview(resetConfirm = false) {
    const addr = $('#hw-address')?.value.trim();
    const city = $('#hw-city')?.value.trim();
    const extra = $('#hw-address-extra')?.value.trim();
    const full = [addr, extra, city].filter(Boolean).join(', ');
    $('#hw-map-label').textContent = full || 'Ingresa tu dirección para ubicarla';
    $('#hw-sv-caption').textContent = addr ? `${addr}${city ? ' · ' + city : ''} (vista ilustrativa)` : 'Ingresa tu dirección para confirmarla manualmente';
    if (resetConfirm) {
      $('#hw-location-confirm').checked = false;
    }
  }
  $('#hw-address')?.addEventListener('input', () => updateHwMapPreview(true));
  $('#hw-city')?.addEventListener('input', () => updateHwMapPreview(true));
  $('#hw-address-extra')?.addEventListener('input', () => updateHwMapPreview(true));

  function setHwGroupDisabled(selector, disabled) {
    const root = $(selector);
    if (!root) return;
    root.querySelectorAll('input, select, textarea').forEach(el => {
      el.disabled = Boolean(disabled);
    });
  }

  function setHwIncludeContents(include) {
    hwIncludeContents = contentsOnly ? true : include;
    $('#hw-inc-yes').classList.toggle('is-active', hwIncludeContents === true);
    $('#hw-inc-yes').setAttribute('aria-pressed', String(hwIncludeContents === true));
    $('#hw-inc-no').classList.toggle('is-active', hwIncludeContents === false);
    $('#hw-inc-no').setAttribute('aria-pressed', String(hwIncludeContents === false));
    const showContents = hwIncludeContents === true;
    $('#hw-contents-value-wrap').hidden = !showContents;
    // Deshabilitar campos inactivos sin borrar valores escritos para que alternar combinada -> vivienda -> combinada
    // excluya los bienes inactivos de resumen, total y borrador y los restaure sin duplicar (Revisión Jean 1.1 y 1.2).
    setHwGroupDisabled('#hw-contents-value-wrap', !showContents);
    showHwError(2, '');
  }
  $('#hw-inc-yes')?.addEventListener('click', () => setHwIncludeContents(true));
  $('#hw-inc-no')?.addEventListener('click', () => setHwIncludeContents(false));

  function hwActiveConcepts() {
    const includeBuilding = !contentsOnly;
    const includeContents = contentsOnly || hwIncludeContents === true;
    const buildingVal = includeBuilding ? Math.max(0, Number($('#hw-building-value')?.value) || 0) : 0;
    const contentsBase = includeContents ? Math.max(0, Number($('#hw-contents-value')?.value) || 0) : 0;
    const specials = includeContents
      ? $$('[data-hw-special]').filter(input => !input.disabled).map(input => ({
          label: input.dataset.hwSpecial,
          value: Number(input.value)
        })).filter(item => Number.isFinite(item.value) && item.value > 0)
      : [];
    const contentsVal = includeContents ? (contentsBase + specials.reduce((t, i) => t + i.value, 0)) : 0;
    const modalidad = contentsOnly
      ? 'Solo muebles y electrodomésticos'
      : (includeContents ? 'Vivienda y muebles' : 'Solo vivienda');
    const concepts = [];
    if (includeBuilding && buildingVal > 0) {
      concepts.push({ key: 'building', label: 'Valor del inmueble', value: buildingVal, jumpStep: 2, focusSel: '#hw-building-value' });
    }
    if (includeContents && contentsBase > 0) {
      concepts.push({ key: 'contents', label: 'Muebles y electrodomésticos', value: contentsBase, jumpStep: 2, focusSel: '#hw-contents-value' });
    }
    for (const sp of specials) {
      concepts.push({ key: 'special:' + sp.label, label: `Bienes especiales · ${sp.label}`, value: sp.value, jumpStep: 2, focusSel: `[data-hw-special="${sp.label}"]` });
    }
    const totalVal = concepts.reduce((acc, c) => acc + c.value, 0);
    return { includeBuilding, includeContents, modalidad, buildingVal, contentsBase, contentsVal, specials, concepts, totalVal };
  }

  function renderHwSummary() {
    const active = hwActiveConcepts();
    const { includeBuilding, modalidad, concepts, totalVal } = active;
    const addr = [$('#hw-address').value.trim(), $('#hw-address-extra').value.trim(), $('#hw-city').value.trim()].filter(Boolean).join(', ');
    const items = [
      ['Titular', `${$('#hw-name').value.trim()} (${$('#hw-id-type').value} ${$('#hw-id-number').value.trim()})`, 1, '#hw-name'],
      ['Modalidad', modalidad, 2, contentsOnly ? '#hw-contents-value' : '#hw-inc-yes'],
      ['Tipo de vivienda', $('#hw-property-type').value, 1, '#hw-property-type'],
      ['Dirección', addr, 1, '#hw-address'],
      ['Aseguradora', preferredInsurer || 'Comparación abierta (HDI, Seguros del Estado y Seguros Mundial)', null, null],
      ...(includeBuilding ? [
        ['Año de construcción', $('#hw-year').value, 2, '#hw-year'],
        ['Zona y uso', `${$('#hw-zone').value} · ${$('#hw-usage').value} · Conjunto cerrado: ${$('#hw-gated').value}`, 2, '#hw-zone'],
        ['Material de construcción', $('#hw-material').value, 2, '#hw-material']
      ] : []),
      ...concepts.map(c => [c.label, homeCurrency.format(c.value), c.jumpStep, c.focusSel]),
      ['Valor total declarado', homeCurrency.format(totalVal), null, null]
    ];
    const holder = $('#hw-summary-list');
    holder.replaceChildren(...items.map(([label, val, jumpStep, focusSel]) => {
      const row = document.createElement('div');
      row.className = 'hw-sum-row' + (label === 'Valor total declarado' ? ' is-total' : '');
      const k = document.createElement('span');
      k.textContent = label;
      const v = document.createElement('strong');
      v.textContent = val;
      row.append(k, v);
      if (jumpStep !== null) {
        const edit = document.createElement('button');
        edit.type = 'button';
        edit.className = 'hw-sum-edit';
        edit.textContent = 'Editar';
        edit.addEventListener('click', () => {
          showHogarStep(jumpStep);
          if (focusSel) $(focusSel)?.focus();
        });
        row.append(edit);
      }
      return row;
    }));

    // Adaptar documentos y avisos a modalidad y tipo de inmueble (Revisión Jean 1.3 y Auditoría 2.4)
    const isHouseNonGated = !contentsOnly && $('#hw-property-type').value === 'Casa' && $('#hw-gated').value === 'No';
    $('#hw-docs-heading').textContent = contentsOnly ? 'Soportes para tus bienes' : 'Fotos y documentos';
    $('#hw-summary-heading').textContent = contentsOnly ? 'Resumen de tus muebles y bienes' : 'Resumen de tu solicitud';
    $('#hw-up-interior-title').textContent = contentsOnly ? 'Fotos de tus muebles y equipos (opcional)' : 'Fotos interiores de tu vivienda';
    $('#hw-up-interior-sub').textContent = contentsOnly ? 'Muestra los bienes o espacios principales que deseas asegurar.' : 'Agrega fotos actuales de tu vivienda.';
    $('#hw-up-exterior').hidden = contentsOnly;
    if (contentsOnly) {
      $('#hw-up-rph-title').textContent = 'Facturas o soportes de bienes especiales (opcional)';
      $('#hw-up-rph-sub').textContent = 'Útil si declaraste portátiles, joyas u obras de arte.';
    } else if (isHouseNonGated) {
      $('#hw-up-rph-title').textContent = 'Certificado de tradición o escritura (opcional)';
      $('#hw-up-rph-sub').textContent = 'Solo si tu asesor lo solicita; una casa fuera de copropiedad no requiere reglamento de propiedad horizontal.';
    } else {
      $('#hw-up-rph-title').textContent = 'Reglamento de propiedad horizontal (opcional, si aplica)';
      $('#hw-up-rph-sub').textContent = 'Solo si tu vivienda está en copropiedad o conjunto.';
    }
    $('#hw-docs-note-building').hidden = contentsOnly;
    $('#hw-docs-note-contents').hidden = !contentsOnly;
    syncHogarInsurerContext();
  }

  function renderHwUploads(bucket, previewId) {
    const holder = $(previewId);
    if (!holder) return;
    const inputMap = { interior: '#hw-photos-interior', exterior: '#hw-photos-exterior', id: '#hw-doc-id', rph: '#hw-doc-rph' };
    const nodes = hwFiles[bucket].map((entry, idx) => {
      const chip = document.createElement('div');
      chip.className = entry.url ? 'hw-file-thumb' : 'hw-file-chip';
      if (entry.url) {
        const img = document.createElement('img');
        img.src = entry.url;
        img.alt = entry.name;
        chip.append(img);
      } else {
        const meta = document.createElement('span');
        meta.textContent = `${entry.name} (${entry.sizeLabel})`;
        chip.append(meta);
      }
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.setAttribute('aria-label', 'Quitar ' + entry.name);
      rm.textContent = '×';
      rm.addEventListener('click', () => {
        if (entry.url) URL.revokeObjectURL(entry.url);
        hwFiles[bucket].splice(idx, 1);
        renderHwUploads(bucket, previewId);
      });
      chip.append(rm);
      return chip;
    });
    if (hwFiles[bucket].length) {
      const replaceBtn = document.createElement('button');
      replaceBtn.type = 'button';
      replaceBtn.className = 'hw-replace-btn';
      replaceBtn.textContent = 'Reemplazar selección';
      replaceBtn.addEventListener('click', () => {
        const inp = $(inputMap[bucket]);
        if (!inp) return;
        inp.dataset.replaceMode = 'true';
        inp.click();
      });
      nodes.push(replaceBtn);
    }
    holder.replaceChildren(...nodes);
  }

  [
    ['#hw-photos-interior', 'interior', '#hw-prev-interior'],
    ['#hw-photos-exterior', 'exterior', '#hw-prev-exterior'],
    ['#hw-doc-id', 'id', '#hw-prev-id'],
    ['#hw-doc-rph', 'rph', '#hw-prev-rph']
  ].forEach(([inputSel, bucket, prevSel]) => {
    $(inputSel)?.addEventListener('change', event => {
      const files = [...(event.target.files || [])];
      if (event.target.dataset.replaceMode === 'true' && files.length) {
        hwFiles[bucket].forEach(e => { if (e.url) URL.revokeObjectURL(e.url); });
        hwFiles[bucket] = [];
      }
      delete event.target.dataset.replaceMode;
      for (const file of files.slice(0, 6)) {
        const sizeKb = Math.max(1, Math.round(file.size / 1024));
        const sizeLabel = sizeKb >= 1024 ? (sizeKb / 1024).toFixed(1) + ' MB' : sizeKb + ' KB';
        const url = file.type.startsWith('image/') ? URL.createObjectURL(file) : '';
        hwFiles[bucket].push({ name: file.name, sizeLabel, url });
      }
      event.target.value = '';
      renderHwUploads(bucket, prevSel);
    });
  });

  function renderHwFinale(tabKey) {
    hwFinaleTab = tabKey;
    const finaleMap = {
      received: {
        icon: 'shield',
        title: '¡Borrador de solicitud listo!',
        lead: 'Confirma el envío desde tu aplicación de correo o WhatsApp.',
        copy: `${insurerContextText()} Recuerda adjuntar manualmente los soportes seleccionados antes de enviar.`,
        secondary: 'Solicitar otra cotización ›'
      },
      comparing: {
        icon: 'compare-docs',
        title: preferredInsurer ? `Revisaremos tu propuesta con ${preferredInsurer}.` : 'Buscamos la mejor opción para tu hogar.',
        lead: preferredInsurer ? `Validaremos condiciones y deducibles con ${preferredInsurer}.` : 'Comparamos las propuestas según lo que necesitas.',
        copy: 'Una vez recibamos tu correo o mensaje, revisaremos coberturas, precio, deducibles y condiciones. Un asesor te explicará las opciones disponibles.',
        secondary: 'Volver al resumen del borrador ›'
      },
      contact: {
        icon: 'mail-house',
        title: 'Te acompañamos en el siguiente paso.',
        lead: 'Un asesor de Sky se pondrá en contacto contigo.',
        copy: 'Usaremos el celular o correo que registraste en tu solicitud para enviarte las propuestas y resolver tus dudas.',
        secondary: 'Volver al resumen del borrador ›'
      }
    };
    const cfg = finaleMap[tabKey] || finaleMap.received;
    $('#hw-finale-emblem').innerHTML = iconSvg(cfg.icon);
    $('#hw-finale-title').textContent = cfg.title;
    $('#hw-finale-lead').textContent = cfg.lead;
    $('#hw-finale-copy').textContent = cfg.copy;
    $('#hw-finale-secondary').textContent = cfg.secondary;
    $$('[data-finale-tab]').forEach(btn => {
      const active = btn.dataset.finaleTab === tabKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }
  $$('[data-finale-tab]').forEach(btn => btn.addEventListener('click', () => renderHwFinale(btn.dataset.finaleTab)));
  $('#hw-finale-edit')?.addEventListener('click', () => showHogarStep(3));

  function showHogarStep(stepNum) {
    homeView.classList.remove('is-choosing');
    homeView.classList.add('is-wizard');
    $('#home-choice').hidden = true;
    hogarWizard.hidden = false;
    homeState = stepNum === 4 ? 'done' : 'step' + stepNum;
    [1, 2, 3].forEach(n => showHwError(n, ''));
    syncHogarInsurerContext();

    const isDone = stepNum === 4;
    $('#hw-banner').hidden = isDone;
    $('#hw-stepper').hidden = isDone;
    $('#hw-back').hidden = isDone;
    $('#hw-pane-1').hidden = stepNum !== 1;
    $('#hw-pane-2').hidden = stepNum !== 2;
    $('#hw-pane-3').hidden = stepNum !== 3;
    $('#hw-pane-done').hidden = !isDone;

    if (!isDone) {
      $('#hw-title').textContent = stepNum === 2 && contentsOnly ? 'Declara tus muebles y bienes.' : HW_TITLES[stepNum][0];
      $('#hw-subtitle').textContent = stepNum === 3
        ? insurerContextText()
        : (stepNum === 1 && preferredInsurer ? `Cuéntanos sobre él. Gestionaremos tu solicitud con ${preferredInsurer}.` : HW_TITLES[stepNum][1]);
      $$('#hw-stepper .hw-step').forEach(btn => {
        const n = Number(btn.dataset.hwJump);
        const done = n < stepNum;
        const active = n === stepNum;
        btn.classList.toggle('is-done', done);
        btn.classList.toggle('is-active', active);
        btn.disabled = n > stepNum;
        btn.querySelector('small').textContent = done ? 'Completado' : active ? 'Estás aquí' : 'Siguiente paso';
      });
    }

    if (stepNum === 1) {
      updateHwMapPreview(false);
      $('#hw-id-type')?.focus({ preventScroll: true });
    } else if (stepNum === 2) {
      $('#hw-building-details-card').hidden = contentsOnly;
      $('#hw-building-value-wrap').hidden = contentsOnly;
      // Deshabilitar controles ocultos de vivienda cuando es Solo muebles para no bloquear validación (Revisión Jean 1.1)
      setHwGroupDisabled('#hw-building-details-card', contentsOnly);
      setHwGroupDisabled('#hw-building-value-wrap', contentsOnly);
      setHwIncludeContents(contentsOnly ? true : hwIncludeContents);
      (contentsOnly ? $('#hw-contents-value') : $('#hw-floors'))?.focus({ preventScroll: true });
    } else if (stepNum === 3) {
      renderHwSummary();
      $('#hw-phone')?.focus({ preventScroll: true });
    } else if (stepNum === 4) {
      renderHwFinale('received');
      $('#hw-finale-reopen')?.focus({ preventScroll: true });
    }
    hogarWizard.scrollTop = 0;
  }

  $$('#hw-stepper .hw-step').forEach(btn => btn.addEventListener('click', () => {
    const target = Number(btn.dataset.hwJump);
    const current = Number(homeState.replace('step', '')) || 1;
    if (target < current) showHogarStep(target);
  }));

  $('#hw-pane-1').addEventListener('submit', event => {
    event.preventDefault();
    const idType = $('#hw-id-type').value;
    if (!idType) { showHwError(1, 'Selecciona tu tipo de documento.', $('#hw-id-type')); return; }
    const docErr = validateSpanishDoc(idType, $('#hw-id-number').value);
    if (docErr) { showHwError(1, docErr, $('#hw-id-number')); return; }
    if (!$('#hw-name').value.trim()) { showHwError(1, 'Ingresa tus nombres y apellidos.', $('#hw-name')); return; }
    if (!$('#hw-city').value.trim()) { showHwError(1, 'Ingresa tu ciudad o municipio.', $('#hw-city')); return; }
    if (!$('#hw-property-type').value) { showHwError(1, 'Selecciona si es Casa o Apartamento.', $('#hw-property-type')); return; }
    if (!$('#hw-address').value.trim()) { showHwError(1, 'Ingresa la dirección de la vivienda.', $('#hw-address')); return; }
    if (!$('#hw-location-confirm').checked) { showHwError(1, 'Marca la casilla para confirmar manualmente la ubicación de tu vivienda.', $('#hw-location-confirm')); return; }
    showHwError(1, '');
    showHogarStep(2);
  });

  $('#hw-pane-2').addEventListener('submit', event => {
    event.preventDefault();
    if (!contentsOnly) {
      const floors = Number($('#hw-floors').value);
      if (!Number.isInteger(floors) || floors < 1 || floors > 80) { showHwError(2, 'Ingresa el número de pisos (entre 1 y 80).', $('#hw-floors')); return; }
      if (!$('#hw-zone').value) { showHwError(2, 'Selecciona si la zona es Urbana o Rural.', $('#hw-zone')); return; }
      const yr = Number($('#hw-year').value);
      if (!Number.isInteger(yr) || yr < 1900 || yr > 2030) { showHwError(2, 'Ingresa un año de construcción válido (1900–2030).', $('#hw-year')); return; }
      if (!$('#hw-material').value) { showHwError(2, 'Selecciona el material de construcción.', $('#hw-material')); return; }
      if (!$('#hw-gated').value) { showHwError(2, 'Indica si está en conjunto cerrado.', $('#hw-gated')); return; }
      if (!$('#hw-usage').value) { showHwError(2, 'Selecciona el uso actual de la vivienda.', $('#hw-usage')); return; }
      const bVal = Number($('#hw-building-value').value);
      if (!Number.isFinite(bVal) || bVal <= 0) { showHwError(2, 'Ingresa un valor positivo para el inmueble en COP.', $('#hw-building-value')); return; }
      if (hwIncludeContents === null) { showHwError(2, 'Elige si deseas incluir muebles y electrodomésticos o asegurar solo la vivienda.', $('#hw-inc-yes')); return; }
    }
    if (hwIncludeContents === true) {
      const cVal = Number($('#hw-contents-value').value);
      if (!Number.isFinite(cVal) || cVal <= 0) { showHwError(2, 'Ingresa un valor positivo para tus muebles y electrodomésticos en COP.', $('#hw-contents-value')); return; }
    }
    showHwError(2, '');
    showHogarStep(3);
  });

  $('#hw-pane-3').addEventListener('submit', event => {
    event.preventDefault();
    const phone = $('#hw-phone').value.trim();
    const email = $('#hw-email').value.trim();
    if (!/^[+0-9 ]{7,20}$/.test(phone)) { showHwError(3, 'Ingresa un número de celular válido (7 a 20 dígitos).', $('#hw-phone')); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showHwError(3, 'Ingresa un correo electrónico válido (ej. nombre@correo.com).', $('#hw-email')); return; }
    if (!$('#hw-consent').checked) { showHwError(3, 'Debes autorizar el tratamiento de tus datos personales para continuar.', $('#hw-consent')); return; }

    const active = hwActiveConcepts();
    const { includeBuilding, modalidad, concepts, totalVal } = active;
    if (totalVal <= 0) { showHwError(3, 'Debes declarar un importe mayor a $0 antes de preparar el borrador.'); return; }
    showHwError(3, '');

    const sec = $$('[data-hw-security]:checked').map(i => i.dataset.hwSecurity).join(', ') || 'No especificado';
    const visibleBuckets = contentsOnly ? ['interior', 'id', 'rph'] : ['interior', 'exterior', 'id', 'rph'];
    const docList = visibleBuckets.flatMap(k => hwFiles[k].length ? [`${k}: ${hwFiles[k].map(f => f.name).join(', ')}`] : []);
    const lines = [
      `Hola, equipo de Sky. Quiero solicitar una cotización de seguro de Hogar (${modalidad}).`,
      '',
      `Titular: ${$('#hw-name').value.trim()}`,
      `Documento: ${$('#hw-id-type').value} ${$('#hw-id-number').value.trim()}`,
      `Celular: ${phone}`,
      `Correo: ${email}`,
      `Ciudad: ${$('#hw-city').value.trim()}`,
      `Tipo de vivienda: ${$('#hw-property-type').value}`,
      `Dirección: ${$('#hw-address').value.trim()}${$('#hw-address-extra').value.trim() ? ' · ' + $('#hw-address-extra').value.trim() : ''}`
    ];
    if (includeBuilding) {
      lines.push(
        `Pisos: ${$('#hw-floors').value}${$('#hw-apt-floor').value.trim() ? ' · Piso apto: ' + $('#hw-apt-floor').value.trim() : ''}`,
        `Zona: ${$('#hw-zone').value} · Año: ${$('#hw-year').value} · Material: ${$('#hw-material').value}`,
        `Conjunto cerrado: ${$('#hw-gated').value} · Uso: ${$('#hw-usage').value} · Seguridad: ${sec}`
      );
    }
    for (const c of concepts) {
      lines.push(`${c.label}: ${homeCurrency.format(c.value)}`);
    }
    lines.push(`Valor total declarado: ${homeCurrency.format(totalVal)}`);
    if (preferredInsurer) lines.push(`Aseguradora elegida: ${preferredInsurer}`);
    else lines.push('Preferencia de aseguradora: Comparar HDI, Seguros del Estado y Seguros Mundial');
    if (docList.length) lines.push(`Soportes listos para adjuntar: ${docList.join(' | ')}`);

    const body = encodeURIComponent(lines.join('\n'));
    const channel = event.submitter?.value === 'whatsapp' ? 'whatsapp' : 'email';
    const href = channel === 'whatsapp'
      ? `https://wa.me/${WHATSAPP_NUMBER}?text=${body}`
      : `mailto:${skyQuoteEmail}?subject=${encodeURIComponent('Solicitud de cotización de Hogar · Sky Insurance')}&body=${body}`;
    const reopen = $('#hw-finale-reopen');
    reopen.href = href;
    reopen.textContent = channel === 'whatsapp' ? 'Abrir borrador en WhatsApp de nuevo ↗' : 'Abrir borrador de correo de nuevo ↗';
    if (channel === 'whatsapp') {
      reopen.target = '_blank';
      reopen.rel = 'noopener noreferrer';
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      reopen.removeAttribute('target');
      reopen.removeAttribute('rel');
      window.location.assign(href);
    }
    showHogarStep(4);
  });

  $('#hw-finale-city').addEventListener('click', exitHomeDirectlyToCity);
  $('#hw-finale-secondary').addEventListener('click', async () => {
    if (hwFinaleTab !== 'received') {
      renderHwFinale('received');
      return;
    }
    if (contentsOnly) await playHomeVideo('assets/home/leave-interior.mp4');
    showHomeChoice();
  });

  const homeSkip = $('#home-skip');
  function playHomeVideo(source) {
    if (reducedMotion.matches) return Promise.resolve();
    homeState = 'transition';
    homeView.classList.add('is-transitioning');
    homeTransition.src = source;
    homeTransition.classList.add('is-playing');
    homeTransition.currentTime = 0;
    if (homeSkip) {
      homeSkip.hidden = false;
      homeSkip.focus();
    }
    return new Promise(resolve => {
      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        homeTransition.removeEventListener('ended', done);
        homeTransition.removeEventListener('error', done);
        homeSkip?.removeEventListener('click', done);
        homeTransition.pause();
        homeTransition.classList.remove('is-playing');
        homeView.classList.remove('is-transitioning');
        if (homeSkip) homeSkip.hidden = true;
        homeTransition.removeAttribute('src');
        homeTransition.load();
        resolve();
      };
      homeTransition.addEventListener('ended', done, { once:true });
      homeTransition.addEventListener('error', done, { once:true });
      homeSkip?.addEventListener('click', done, { once:true });
      homeTransition.play().catch(done);
    });
  }

  function showHomeChoice() {
    homeState = 'choice';
    homeView.classList.remove('is-interior', 'is-wizard');
    homeView.classList.add('is-choosing');
    hogarWizard.hidden = true;
    homeBackground.src = 'assets/home/portal.webp';
    homeBackground.alt = 'Entrada a la vivienda';
    $('#home-choice').hidden = false;
    $('#home-back').textContent = companyDestination ? '← Volver a Empresarial' : '← Volver al Mundo Sky';
    $(contentsOnly ? '#choose-contents' : '#choose-building').focus({preventScroll:true});
  }

  async function startHomeJourney() {
    if (homeState !== 'idle') return;
    contentsOnly = false;
    hwIncludeContents = null;
    setView('home');
    await playHomeVideo('assets/home/enter-home.mp4');
    showHomeChoice();
  }

  function openHogarForm(onlyContents) {
    const switchingBranch = contentsOnly !== Boolean(onlyContents);
    contentsOnly = Boolean(onlyContents);
    if (contentsOnly) {
      hwIncludeContents = true;
    } else if (switchingBranch) {
      hwIncludeContents = null;
    }
    setHwGroupDisabled('#hw-building-details-card', contentsOnly);
    setHwGroupDisabled('#hw-building-value-wrap', contentsOnly);
    homeView.classList.toggle('is-interior', contentsOnly);
    homeBackground.src = contentsOnly ? 'assets/home/interior.webp' : 'assets/home/facade.webp';
    homeBackground.alt = contentsOnly ? 'Sala del mundo Hogar' : 'Fachada del mundo Hogar';
    showHogarStep(1);
  }

  // Coberturas de Mundo Hogar según Canva Página 2 (vivienda y muebles/enseres)
  const benefits = $('#home-benefits');
  const HOME_BENEFIT_DATA = {
    building: {
      title: 'Protege tu casa o apartamento',
      subtitle: 'Conoce las coberturas que puedes solicitar para tu vivienda.',
      helper: '',
      moreLabel: 'Ver alcance y notas generales →',
      moreCopy: 'Aspectos clave que revisarás con tu asesor antes de emitir la póliza:',
      morePoints: [
        'Exclusiones habituales: desgaste normal, humedad gradual o falta de mantenimiento.',
        'Deducibles: varían según el evento (incendio, terremoto, daños por agua o vidrios).',
        'El valor asegurado corresponde a reconstrucción y no incluye el terreno.'
      ],
      items: [
        {
          title: 'Incendio y explosión',
          detailTitle: 'Incendio y explosión',
          subtitle: 'Protección para la construcción.',
          icon: 'flame-house',
          protects: 'La construcción y sus instalaciones frente a daños por eventos amparados.',
          note: 'Los eventos cubiertos, límites y deducibles se confirman en tu cotización.'
        },
        {
          title: 'Terremoto',
          detailTitle: 'Terremoto',
          subtitle: 'Solicita este amparo.',
          icon: 'quake-house',
          protects: 'La construcción y sus instalaciones frente a daños por terremoto o temblor, cuando el amparo esté contratado.',
          note: 'Su inclusión, límites y deducibles se confirman en tu cotización.'
        },
        {
          title: 'Vidrios',
          detailTitle: 'Vidrios',
          subtitle: 'Rotura accidental.',
          icon: 'window-crack',
          protects: 'Los vidrios asegurados de la vivienda frente a rotura accidental, según las condiciones del amparo.',
          note: 'Los elementos cubiertos, las exclusiones y los deducibles se confirman en tu cotización.'
        },
        {
          title: 'Daños por agua',
          detailTitle: 'Daños por agua',
          subtitle: 'Según el origen del daño.',
          icon: 'droplet',
          protects: 'Daños en tu vivienda por escapes de agua u otros eventos incluidos en el plan contratado.',
          note: 'No toda filtración o humedad está cubierta. Se confirman las causas, exclusiones y deducibles.'
        },
        {
          title: 'Fenómenos naturales',
          detailTitle: 'Vientos fuertes y granizo',
          subtitle: 'Según los eventos cubiertos.',
          icon: 'wind',
          protects: 'Daños en la construcción por fenómenos naturales como vientos fuertes o granizo, cuando estos eventos estén incluidos en tu plan.',
          note: 'Otros eventos naturales se revisan por separado. Terremoto tiene su propio amparo.'
        },
        {
          title: 'Alojamiento temporal',
          detailTitle: 'Un lugar donde quedarte',
          subtitle: 'Por un siniestro cubierto.',
          icon: 'bed',
          protects: 'Gastos de alojamiento temporal si un daño cubierto impide habitar tu vivienda, según el plan.',
          note: 'El valor, el tiempo de alojamiento y las condiciones se confirman en tu cotización.'
        }
      ]
    },
    contents: {
      title: 'Protege lo que tienes en tu hogar',
      subtitle: 'Muebles, electrodomésticos y otros bienes.',
      helper: 'Pulsa + para conocer cada cobertura.',
      moreLabel: 'Ver notas sobre asistencias y límites ›',
      moreCopy: 'Puntos importantes sobre bienes, asistencias y objetos especiales:',
      morePoints: [
        'Las asistencias domiciliarias (plomería, electricidad, cerrajería) dependen del plan.',
        'Hurto con violencia y sin violencia tienen condiciones y límites distintos.',
        'Portátiles, joyas u obras de arte suelen requerir declaración individual y soporte.'
      ],
      items: [
        {
          title: 'Incendio y explosión',
          detailTitle: 'Incendio y explosión',
          subtitle: 'Protección para tus bienes.',
          icon: 'flame-house',
          protects: 'Tus muebles y otros bienes asegurados frente a daños por incendio o explosión, según el plan contratado.',
          note: 'Los eventos cubiertos, límites y deducibles se confirman en tu cotización.'
        },
        {
          title: 'Daños por agua',
          detailTitle: 'Daños por agua',
          subtitle: 'Según la causa y el plan.',
          icon: 'droplet',
          protects: 'Daños en tus bienes por escapes de agua u otros eventos incluidos en el plan contratado.',
          note: 'No toda filtración o humedad está cubierta. Las causas y exclusiones dependen del plan.'
        },
        {
          title: 'Robo de tus bienes',
          detailTitle: 'Robo de tus bienes',
          subtitle: 'Hurto según el plan.',
          icon: 'burglar',
          protects: 'Pérdida de bienes asegurados por hurto, según la modalidad incluida en tu plan.',
          note: 'Hurto con y sin violencia tienen condiciones distintas. Revisa los bienes y límites cubiertos.'
        },
        {
          title: 'Daños eléctricos',
          detailTitle: 'Daños eléctricos',
          subtitle: 'Para tus equipos asegurados.',
          icon: 'plug',
          protects: 'Daños eléctricos en tus equipos asegurados por causas incluidas en el plan contratado.',
          note: 'El desgaste y las fallas no están cubiertos automáticamente. Se revisan causas y exclusiones.'
        },
        {
          title: 'Terremoto',
          detailTitle: 'Terremoto',
          subtitle: 'Si contrataste este amparo.',
          icon: 'quake-house',
          protects: 'Daños en tus muebles y otros bienes asegurados por terremoto o temblor, si contrataste este amparo.',
          note: 'Su inclusión, límites y deducibles se confirman en tu cotización.'
        },
        {
          title: 'Bienes fuera del hogar',
          detailTitle: 'Bienes fuera del hogar',
          subtitle: 'Para bienes específicos.',
          icon: 'suitcase',
          protects: 'Protección de bienes específicos fuera de la vivienda, cuando se contrate este amparo.',
          note: 'Se deben confirmar los bienes, eventos y lugares cubiertos, junto con sus límites y deducibles.'
        }
      ]
    }
  };
  let benefitsPlayedInterior = false;
  let benefitsReturnState = 'choice';
  let benefitsAdvance = false;

  async function previewBenefits(contents, fromQuestion = false) {
    if (homeState === 'transition') return;
    benefitsReturnState = fromQuestion ? 'facade' : 'choice';
    benefitsPlayedInterior = false;
    benefitsAdvance = false;
    if (fromQuestion) closeHomeQuestion();
    if (contents) {
      await playHomeVideo('assets/home/enter-interior.mp4');
      homeState = benefitsReturnState;
      homeBackground.src = 'assets/home/interior.webp';
      homeBackground.alt = 'Sala del mundo Hogar';
      benefitsPlayedInterior = true;
    } else {
      homeBackground.src = 'assets/home/facade.webp';
      homeBackground.alt = 'Fachada del mundo Hogar';
    }

    const cfg = contents ? HOME_BENEFIT_DATA.contents : HOME_BENEFIT_DATA.building;
    benefits.dataset.mode = contents ? 'contents' : 'building';
    $('#benefits-title').textContent = cfg.title;
    $('#benefits-subtitle').textContent = cfg.subtitle;
    const helper = $('#benefits-helper');
    helper.textContent = cfg.helper;
    helper.hidden = !cfg.helper;

    const moreToggle = $('#benefits-more-toggle');
    const morePanel = $('#benefits-more-panel');
    moreToggle.textContent = cfg.moreLabel;
    moreToggle.setAttribute('aria-expanded', 'false');
    morePanel.hidden = true;
    $('#benefits-more-copy').textContent = cfg.moreCopy;
    $('#benefits-more-list').replaceChildren(...(cfg.morePoints || []).map(pt => {
      const li = document.createElement('li');
      li.textContent = pt;
      return li;
    }));

    const addBuildingBtn = $('#benefits-add-building');
    addBuildingBtn.hidden = !(contents && benefitsReturnState === 'choice');

    const leftCol = $('#benefit-options-left');
    const rightCol = $('#benefit-options-right');
    const detailCard = $('#benefit-detail-card');
    const buttons = [];

    const selectTopic = (item, btn, userInitiated = false) => {
      for (const other of buttons) {
        const isCurrent = other === btn;
        other.setAttribute('aria-pressed', String(isCurrent));
        const plus = other.querySelector('.benefit-pill-plus');
        if (plus) plus.textContent = isCurrent ? '✓' : '+';
      }
      $('#benefit-detail-icon').innerHTML = iconSvg(item.icon);
      $('#benefit-detail-title').textContent = item.detailTitle;
      $('#benefit-detail-protects').textContent = item.protects;
      $('#benefit-detail-note').textContent = item.note;
      detailCard.hidden = false;
      if (userInitiated && window.innerWidth <= 1080) {
        detailCard.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'nearest' });
      }
    };

    const makeCard = (item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'benefit-pill-card';
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `<span class="benefit-pill-icon" aria-hidden="true">${iconSvg(item.icon)}</span><span class="benefit-pill-copy"><strong>${item.title}</strong><small>${item.subtitle}</small></span><span class="benefit-pill-plus" aria-hidden="true">+</span>`;
      btn.addEventListener('click', () => selectTopic(item, btn, true));
      buttons.push(btn);
      return btn;
    };

    leftCol.replaceChildren(...cfg.items.slice(0, 3).map(makeCard));
    rightCol.replaceChildren(...cfg.items.slice(3, 6).map(makeCard));
    selectTopic(cfg.items[0], buttons[0]);

    $('#benefits-next').onclick = () => {
      benefitsAdvance = true;
      benefits.close();
      openHogarForm(contents);
    };
    addBuildingBtn.onclick = async () => {
      benefitsAdvance = true;
      benefits.close();
      if (benefitsPlayedInterior) {
        benefitsPlayedInterior = false;
        await playHomeVideo('assets/home/leave-interior.mp4');
      }
      openHogarForm(false);
    };

    benefits.showModal();
    buttons[0].focus();
  }

  $('#benefits-more-toggle')?.addEventListener('click', () => {
    const panelEl = $('#benefits-more-panel');
    const open = panelEl.hidden;
    panelEl.hidden = !open;
    $('#benefits-more-toggle').setAttribute('aria-expanded', String(open));
  });
  const collapseBenefitDetail = () => {
    $('#benefit-detail-card').hidden = true;
    $$('#home-benefits .benefit-pill-card').forEach(b => b.setAttribute('aria-pressed', 'false'));
    $('#benefits-next').focus();
  };
  $('#benefit-detail-close')?.addEventListener('click', collapseBenefitDetail);
  $('#benefit-understood')?.addEventListener('click', collapseBenefitDetail);
  $('#benefits-logo-exit')?.addEventListener('click', () => {
    benefitsAdvance = true;
    benefits.close();
    exitHomeDirectlyToCity();
  });
  benefits.addEventListener('close', async () => {
    if (benefitsAdvance) {
      benefitsAdvance = false;
      return;
    }
    if (benefitsPlayedInterior) {
      benefitsPlayedInterior = false;
      await playHomeVideo('assets/home/leave-interior.mp4');
      showHomeChoice();
      $('#choose-contents').focus({ preventScroll: true });
    } else if (homeState === 'choice') {
      homeBackground.src = 'assets/home/portal.webp';
      homeBackground.alt = 'Entrada a la vivienda';
      $('#choose-building').focus({ preventScroll: true });
    }
  });

  $('#choose-building').addEventListener('click', () => previewBenefits(false));
  $('#choose-contents').addEventListener('click', () => previewBenefits(true));

  async function leaveHomeJourney() {
    if (homeState === 'transition') return;
    if (homeState === 'step3') { showHogarStep(2); return; }
    if (homeState === 'step2') { showHogarStep(1); return; }
    if (homeState === 'step1' || homeState === 'done') {
      if (contentsOnly) await playHomeVideo('assets/home/leave-interior.mp4');
      showHomeChoice();
      return;
    }
    await playHomeVideo('assets/home/leave-home.mp4');
    homeState = 'idle';
    returnFromChild('#hotspot-hogar');
  }

  async function exitHomeDirectlyToCity() {
    if (homeState === 'transition') return;
    const wasInterior = contentsOnly && ['step1', 'step2', 'step3', 'done'].includes(homeState);
    hogarWizard.hidden = true;
    homeView.classList.remove('is-wizard');
    if (wasInterior) {
      await playHomeVideo('assets/home/leave-interior-city.mp4');
    } else if (homeState !== 'idle') {
      await playHomeVideo('assets/home/leave-home.mp4');
    }
    homeState = 'idle';
    companyDestination = false;
    companyState = 'idle';
    preferredInsurer = '';
    initialPreferredInsurer = '';
    companyView.classList.remove('is-arrived');
    arrival.hidden = true;
    clearZoneSelection();
    setView('city');
    $('#hotspot-hogar').focus();
  }

  $('#home-logo-exit')?.addEventListener('click', exitHomeDirectlyToCity);
  $('#hw-logo-exit')?.addEventListener('click', exitHomeDirectlyToCity);
  $('#home-back').addEventListener('click', leaveHomeJourney);
  $('#hw-back').addEventListener('click', leaveHomeJourney);

  const WORLD_FOCUS = {
    construccion: [920 / 1600, 360 / 800],
    transporte: [510 / 1600, 470 / 800],
    vida: [1355 / 1600, 425 / 800],
    pymes: [1035 / 1600, 440 / 800]
  };
  let savedWorldPan = null;
  async function enterWorldWithZoom(zoneKey) {
    const focus = WORLD_FOCUS[zoneKey];
    if (!focus || reducedMotion.matches || cityView.hidden) {
      openProduct(ZONES[zoneKey].product);
      return;
    }
    savedWorldPan = { ...pan };
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    const targetScale = Math.min(2.3, Math.max(pan.scale * 1.45, 1.85));
    pan.scale = targetScale;
    pan.x = w / 2 - focus[0] * sceneSize.width * targetScale;
    pan.y = h / 2 - focus[1] * sceneSize.height * targetScale;
    clampPan();
    scene.classList.add('is-world-zooming');
    updateScene();
    await sleep(380);
    openProduct(ZONES[zoneKey].product);
  }
  $('#quote-wizard').addEventListener('close', async () => {
    if (!savedWorldPan) return;
    pan = { ...savedWorldPan };
    savedWorldPan = null;
    clampPan();
    updateScene();
    await sleep(380);
    scene.classList.remove('is-world-zooming');
  });

  /* Eventos de interfaz */
  document.addEventListener('click', event => {
    if (suppressClick) { event.preventDefault(); return; }
    if (event.target.closest('[data-close-guide]')) { closeGuide(); return; }
    if (event.target.closest('[data-close-panel]')) { closePanel(); return; }
    const zoneTarget = event.target.closest('[data-zone]');
    if (zoneTarget) {
      if (zoneTarget.dataset.zone === 'empresa') startCompanyJourney();
      else if (zoneTarget.dataset.zone === 'hogar') startHomeJourney();
      else if (zoneTarget.dataset.zone === 'vehiculos') setView('vehicles');
      else if (ZONES[zoneTarget.dataset.zone]?.vehicle) goToVehicle(ZONES[zoneTarget.dataset.zone].vehicle);
      else if (['construccion', 'transporte', 'vida', 'pymes'].includes(zoneTarget.dataset.zone)) {
        selectZone(zoneTarget.dataset.zone, false);
        enterWorldWithZoom(zoneTarget.dataset.zone);
      }
      else selectZone(zoneTarget.dataset.zone);
      return;
    }
    const target = event.target.closest('[data-product],[data-route]');
    if (!target) return;
    if (target.dataset.route) {
      companyDestination = !companyView.hidden;
      if (target.dataset.route === 'hogar') startHomeJourney();
      else setView('vehicles');
      return;
    }
    openProduct(target.dataset.product);
  });
  $('#zone-action').addEventListener('click', activateSelectedZone);
  $('#advisor-button').addEventListener('click', () => {
    if (hasExplicitZone && ZONES[selectedZone]) {
      openProduct(ZONES[selectedZone].product);
    } else {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola, equipo de Sky. Quiero recibir asesoría sobre sus seguros.')}`, '_blank', 'noopener,noreferrer');
    }
  });
  $('#quick-quote').addEventListener('click', activateSelectedZone);
  $('#open-guide').addEventListener('click', openGuide);
  $('#close-guide-cta').addEventListener('click', closeGuide);
  const menuToggle = $('#menu-toggle');
  function setMenuOpen(open) {
    worldMenu.classList.toggle('is-open', open);
    worldMenu.inert = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Ocultar menú de mundos' : 'Abrir menú de mundos');
    if (!cityView.hidden) layoutScene();
  }
  setMenuOpen(autoOpenMenu.matches);
  autoOpenMenu.addEventListener('change', () => setMenuOpen(autoOpenMenu.matches));
  menuToggle.addEventListener('click', () => {
    setMenuOpen(worldMenu.inert);
    if (!worldMenu.inert) $('#close-world-menu').focus();
  });
  $('#close-world-menu').addEventListener('click', () => {
    setMenuOpen(false);
    menuToggle.focus();
  });
  $('#close-zone-panel').addEventListener('click', () => {
    zonePanel.classList.remove('is-open');
    if (!cityView.hidden) layoutScene();
  });
  $('#sound-toggle').addEventListener('click', event => {
    uiSounds = !uiSounds;
    event.currentTarget.setAttribute('aria-pressed', String(uiSounds));
    event.currentTarget.setAttribute('aria-label', uiSounds ? 'Desactivar sonidos' : 'Activar sonidos');
    event.currentTarget.classList.toggle('is-muted', !uiSounds);
    playUiSound(680);
  });
  $('#home-link').addEventListener('click', event => {
    event.preventDefault();
    if (!overlay.hidden) closePanel();
    if (!guide.hidden) closeGuide();
    if (companyState === 'arrived') { returnCompanyJourney(); return; }
    if (!homeView.hidden) { exitHomeDirectlyToCity(); return; }
    clearZoneSelection();
    setView('city'); layoutScene();
  });
  /* Popover global de ayuda (botón i en preguntas cerradas de vehículos y hogar) */
  let activeHelpPopover = null;
  let activeHelpTrigger = null;
  function closeHelpPopover() {
    if (!activeHelpPopover) return;
    activeHelpPopover.remove();
    activeHelpTrigger?.setAttribute('aria-expanded', 'false');
    activeHelpPopover = null;
    activeHelpTrigger = null;
  }
  function toggleHelpPopover(btn) {
    if (activeHelpTrigger === btn) {
      closeHelpPopover();
      return;
    }
    closeHelpPopover();
    const text = btn.dataset.help;
    if (!text) return;
    const host = btn.closest('dialog') || document.body;
    const pop = document.createElement('div');
    pop.className = 'field-help-popover';
    pop.setAttribute('role', 'tooltip');
    const copy = document.createElement('p');
    copy.textContent = text;
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'field-help-close';
    close.setAttribute('aria-label', 'Cerrar explicación');
    close.textContent = '×';
    close.addEventListener('click', closeHelpPopover);
    pop.append(copy, close);
    host.append(pop);

    const rect = btn.getBoundingClientRect();
    const popW = Math.min(300, window.innerWidth - 24);
    pop.style.width = popW + 'px';
    const left = Math.min(window.innerWidth - popW - 12, Math.max(12, rect.left + rect.width / 2 - popW / 2));
    pop.style.left = left + 'px';
    const popH = pop.offsetHeight || 110;
    const above = rect.top - popH - 10;
    pop.style.top = (above > 12 ? above : Math.min(window.innerHeight - popH - 12, rect.bottom + 10)) + 'px';

    btn.setAttribute('aria-expanded', 'true');
    activeHelpPopover = pop;
    activeHelpTrigger = btn;
  }

  document.addEventListener('click', event => {
    const helpBtn = event.target.closest('.field-help-btn');
    if (helpBtn) {
      event.preventDefault();
      event.stopPropagation();
      toggleHelpPopover(helpBtn);
      return;
    }
    if (activeHelpPopover && !event.target.closest('.field-help-popover')) {
      closeHelpPopover();
    }
  }, true);
  window.addEventListener('resize', closeHelpPopover);

  $('#vehicles-view').addEventListener('click', event => {
    const card = event.target.closest('[data-vehicle-product]');
    if (!card) return;
    openProduct(card.dataset.vehicleProduct);
  });
  vehicleFilmVideo.addEventListener('ended', () => closeVehicleFilm(true));
  vehicleFilmVideo.addEventListener('error', () => closeVehicleFilm(true));
  $('#vehicle-film-skip').addEventListener('click', () => closeVehicleFilm(true));
  $('#vehicle-film-close').addEventListener('click', () => closeVehicleFilm(false));
  document.addEventListener('sky:vehicle-exit', event => {
    if (event.detail === 'vehicles') setView('vehicles');
    else if (companyDestination) returnCompanyJourney();
    else { clearZoneSelection(); setView('city'); $('#hotspot-vehiculos').focus(); }
  });
  const leaveVehicles = () => {
    closeVehicleFilm(false);
    returnFromChild('#hotspot-vehiculos');
  };
  $('#back-to-city').addEventListener('click', leaveVehicles);
  $('#vehicles-close-x')?.addEventListener('click', leaveVehicles);
  $('#vehicles-home-btn').addEventListener('click', () => {
    if (companyDestination) returnCompanyJourney();
    else leaveVehicles();
  });
  $('#company-back').addEventListener('click', returnCompanyJourney);
  const INSURER_LOGOS = {
    'Seguros del Estado': 'assets/company/estado.svg',
    'Seguros Mundial': 'assets/company/mundial.svg',
    'HDI Seguros': 'assets/company/hdi.svg'
  };
  $('#company-allies').addEventListener('click', event => {
    const option = event.target.closest('[data-insurer]');
    if (!option) return;
    preferredInsurer = option.dataset.insurer;
    initialPreferredInsurer = preferredInsurer;
    $('#company-selected').textContent = preferredInsurer || 'Sin preferencia';
    const logoImg = $('#company-selected-logo');
    const logoSrc = INSURER_LOGOS[preferredInsurer] || '';
    if (logoSrc) {
      logoImg.src = logoSrc;
      logoImg.alt = preferredInsurer;
      logoImg.hidden = false;
    } else {
      logoImg.removeAttribute('src');
      logoImg.hidden = true;
    }
    $('#company-allies').hidden = true;
    $('#company-services').hidden = false;
    $('#company-services [data-route]').focus();
  });
  $('#change-insurer').addEventListener('click', showCompanyAllies);
  $('#zoom-in').addEventListener('click', () => zoomAt(1.2));
  $('#zoom-out').addEventListener('click', () => zoomAt(1/1.2));
  $('#zoom-reset').addEventListener('click', layoutScene);
  /* Catálogo accesible en texto y rutas profundas por hash (Revisión Jean §3 SEO) */
  const catalogOverlay = $('#catalog-overlay');
  let catalogTrigger = null;
  function openCatalog() {
    catalogTrigger = document.activeElement;
    if (!guide.hidden) closeGuide();
    catalogOverlay.classList.add('is-open');
    catalogOverlay.setAttribute('aria-hidden', 'false');
    catalogOverlay.querySelector('[data-close-catalog]')?.focus();
  }
  function closeCatalog() {
    if (!catalogOverlay.classList.contains('is-open')) return;
    catalogOverlay.classList.remove('is-open');
    catalogOverlay.setAttribute('aria-hidden', 'true');
    catalogTrigger?.focus?.();
  }
  $('#open-catalog-menu')?.addEventListener('click', openCatalog);
  $('#open-catalog-guide')?.addEventListener('click', openCatalog);
  $$('[data-close-catalog]').forEach(el => el.addEventListener('click', closeCatalog));

  const ROUTE_TITLES = {
    city: 'Mundo Sky Insurance 360° · Seguros de Hogar, Vehículos, Motos y Empresas',
    empresa: 'Empresarial y Aliados · Sky Insurance 360°',
    hogar: 'Seguro de Hogar (Vivienda y Muebles) · Sky Insurance 360°',
    vehiculos: 'Seguros de Vehículos y Motos · Sky Insurance 360°'
  };
  function routeFromCatalog(routeKey) {
    closeCatalog();
    if (routeKey === 'hogar-vivienda') {
      document.title = ROUTE_TITLES.hogar;
      setView('home');
      openHogarForm(false);
    } else if (routeKey === 'hogar-muebles') {
      document.title = ROUTE_TITLES.hogar;
      setView('home');
      openHogarForm(true);
    } else if (routeKey === 'vehiculos') {
      document.title = ROUTE_TITLES.vehiculos;
      setView('vehicles');
    } else if (routeKey === 'moto') {
      document.title = 'Seguro de Motos · Sky Insurance 360°';
      goToVehicle('moto');
    } else if (routeKey === 'empresa') {
      document.title = ROUTE_TITLES.empresa;
      startCompanyJourney();
    } else if (['construccion', 'transporte', 'vida', 'pymes'].includes(routeKey)) {
      selectZone(routeKey, false);
      enterWorldWithZoom(routeKey);
    } else if (routeKey === 'responsabilidad') {
      selectZone('responsabilidad', true);
    }
  }
  $$('[data-catalog-route]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      routeFromCatalog(link.dataset.catalogRoute);
    });
  });

  function applyHashRoute() {
    const hash = window.location.hash.replace(/^#/, '').toLowerCase();
    const map = {
      hogar: 'hogar-vivienda',
      muebles: 'hogar-muebles',
      vehiculos: 'vehiculos',
      motos: 'moto',
      empresarial: 'empresa',
      'vida-salud': 'vida',
      pymes: 'pymes',
      construccion: 'construccion',
      transporte: 'transporte',
      'responsabilidad-civil': 'responsabilidad'
    };
    if (map[hash]) routeFromCatalog(map[hash]);
  }
  window.addEventListener('hashchange', applyHashRoute);

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && catalogOverlay.classList.contains('is-open')) {
      closeCatalog();
      return;
    }
    if (event.key === 'Escape' && activeHelpPopover) {
      closeHelpPopover();
      return;
    }
    if ($('#quote-wizard').open || benefits.open) return;
    if (companyState === 'reverse' || companyState === 'forward') {
      if (event.key === 'Escape') companySkip.click();
      return;
    }
    if (event.key === 'Escape' && !vehicleFilm.hidden) { closeVehicleFilm(false); return; }
    if (event.key === 'Escape' && !overlay.hidden) { closePanel(); return; }
    if (event.key === 'Escape' && !guide.hidden) { closeGuide(); return; }
    if (event.key === 'Escape' && !cityView.hidden && worldMenu.classList.contains('is-open')) {
      $('#close-world-menu').click();
      return;
    }
    if (event.key === 'Escape' && zonePanel.classList.contains('is-open')) { zonePanel.classList.remove('is-open'); return; }
    if (event.key === 'Escape' && !companyView.hidden && companyState === 'arrived') { returnCompanyJourney(); return; }
    if (event.key === 'Escape' && !homeView.hidden) {
      leaveHomeJourney(); return;
    }
    if (event.key === 'Escape' && !vehiclesView.hidden) { returnFromChild('#hotspot-vehiculos'); return; }
    if (document.activeElement === viewport && ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) {
      event.preventDefault();
      if(event.key==='ArrowLeft')pan.x+=65;if(event.key==='ArrowRight')pan.x-=65;if(event.key==='ArrowUp')pan.y+=65;if(event.key==='ArrowDown')pan.y-=65;
      clampPan();updateScene();return;
    }
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.hotspot-control,.vehicle-option,.service-hotspot')) {
      event.preventDefault();
      event.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      return;
    }
    const activeDrawer = !overlay.hidden ? panel : !guide.hidden ? guide.querySelector('.guide-panel') : null;
    if (event.key === 'Tab' && activeDrawer) {
      const focusable = $$('button:not([hidden]),input:not([hidden])').filter(el => activeDrawer.contains(el) && el.offsetParent !== null);
      const first=focusable[0],last=focusable[focusable.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    }
  });

  quoteButton.addEventListener('click', () => { quoteButton.hidden=true;quoteForm.hidden=false;nameInput.focus(); });
  quoteForm.addEventListener('submit', event => {
    event.preventDefault();
    const name=nameInput.value.trim().replace(/\s+/g,' ');
    if(!name){nameInput.setCustomValidity('Escribe tu nombre.');nameInput.reportValidity();return;}
    nameInput.setCustomValidity('');
    const coverage=panel.querySelector('input[name="coverage"]:checked')?.value;
    if(!coverage||!currentProduct)return;
    const homeDetail = '';
    const insurerDetail = preferredInsurer ? ` Mi aseguradora de preferencia es ${preferredInsurer}.` : '';
    const message=`Hola, equipo de Sky. Soy ${name}, estoy interesado en adquirir un ${coverage} y me gustaría recibir una cotización.${homeDetail}${insurerDetail}`;
    window.location.assign(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`);
  });
  nameInput.addEventListener('input',()=>nameInput.setCustomValidity(''));

  /* Orden de entrada: carga -> video -> puntos uno a uno -> señal de paneo -> interfaz completa */
  const loadingScreen=$('#loading-screen'),progress=$('#loading-progress'),loadingMessage=$('#loading-message'),retry=$('#loading-retry');
  const introFilm=$('#intro-film'),introVideo=$('#intro-video'),playFilm=$('#play-film'),introSoundBtn=$('#intro-sound-btn');
  let introFinished=false;
  function syncIntroSoundBtn() {
    if (!introSoundBtn) return;
    const unmuted = !introVideo.muted;
    introSoundBtn.setAttribute('aria-pressed', String(unmuted));
    introSoundBtn.classList.toggle('is-unmuted', unmuted);
    introSoundBtn.querySelector('span').textContent = unmuted ? 'Sonido activo' : 'Activar sonido';
  }
  introSoundBtn?.addEventListener('click', () => {
    introVideo.muted = !introVideo.muted;
    if (!introVideo.muted) introVideo.volume = 1;
    syncIntroSoundBtn();
  });
  function mediaReady(element,successEvent) {
    return new Promise(resolve => {
      if (element instanceof HTMLMediaElement && element.error) { resolve(false); return; }
      if (element instanceof HTMLImageElement && element.complete) { resolve(element.naturalWidth > 0); return; }
      if (element instanceof HTMLVideoElement && element.readyState >= 2) { resolve(true); return; }
      const ok=()=>{cleanup();resolve(true);},bad=()=>{cleanup();resolve(false);};
      const cleanup=()=>{element.removeEventListener(successEvent,ok);element.removeEventListener('error',bad);};
      element.addEventListener(successEvent,ok,{once:true});element.addEventListener('error',bad,{once:true});
    });
  }
  async function enterDiscovery() {
    if(introFinished)return;
    introFinished=true;
    introVideo.pause();
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-discovering');
    setView('city');
    layoutDiscoveryScene();
    const hotspots=$$('.hotspot-control');
    hotspots.forEach(item=>item.classList.remove('is-revealed'));
    // Fundir sobre la ciudad ya encuadrada, sin mostrar el zoom de navegación.
    introFilm.style.opacity='0';
    await sleep(reducedMotion.matches || introFilm.hidden ? 0 : 700);
    introFilm.hidden=true;
    for(const hotspot of hotspots){
      hotspot.classList.add('is-revealed');
      await sleep(reducedMotion.matches?20:260);
    }
    const cue=$('#discovery-cue');
    cue.classList.add('is-visible');
    await sleep(reducedMotion.matches?50:1450);
    cue.classList.remove('is-visible');
    scene.classList.add('is-entering-world');
    layoutScene();
    await sleep(reducedMotion.matches?20:720);
    scene.classList.remove('is-entering-world');
    document.body.classList.remove('is-discovering');
    document.body.classList.add('is-ready');
    worldHeader.inert=false;worldFooter.inert=false;main.inert=false;
    clearZoneSelection();
    layoutScene();
    const firstPin = $('#hotspot-empresa');
    if (firstPin) {
      firstPin.classList.add('is-suggested');
      document.addEventListener('click', () => firstPin.classList.remove('is-suggested'), { once: true });
    }
    if (window.location.hash && window.location.hash !== '#inicio') applyHashRoute();
  }
  async function showFilm(videoAvailable) {
    progress.style.width='100%';
    loadingMessage.textContent='Todo listo';
    await sleep(450);
    loadingScreen.hidden=true;
    if(!videoAvailable || introVideo.error || reducedMotion.matches){enterDiscovery();return;}
    introFilm.hidden=false;
    introFilm.style.opacity='1';
    if (introSoundBtn) introSoundBtn.hidden = false;
    // Intentar reproducir con sonido; si el navegador exige interacción previa, iniciar en silencio con botón visible para activar sonido.
    introVideo.muted = false;
    try {
      await introVideo.play();
      syncIntroSoundBtn();
    } catch (_) {
      if (introFinished) return;
      introVideo.muted = true;
      syncIntroSoundBtn();
      try {
        await introVideo.play();
      } catch (_) {
        if (introFinished) return;
        playFilm.hidden=false;
        playFilm.focus();
      }
    }
  }
  async function loadExperience() {
    retry.hidden=true;progress.style.width='8%';loadingMessage.textContent='Preparando tu experiencia 360°';
    const cityImage = new Image();
    cityImage.src = $('#city-svg image').getAttribute('href');
    progress.style.width='52%';
    const videoPromise=reducedMotion.matches ? Promise.resolve(false) : mediaReady(introVideo,'loadeddata');
    const imagePromise=mediaReady(cityImage,'load');
    const [imageOkay,videoOkay]=await Promise.all([imagePromise,Promise.race([videoPromise,sleep(8000).then(()=>false)])]);
    if(!imageOkay){loadingMessage.textContent='No se pudo cargar la ciudad';retry.hidden=false;return;}
    progress.style.width='86%';
    try{await cityImage.decode?.();}catch(_){}
    showFilm(videoOkay);
  }
  introVideo.addEventListener('ended',enterDiscovery);
  introVideo.addEventListener('error',()=>{if(!loadingScreen.hidden)return;enterDiscovery();});
  $('#skip-film').addEventListener('click',enterDiscovery);
  playFilm.addEventListener('click',async()=>{playFilm.hidden=true;introVideo.muted=false;syncIntroSoundBtn();try{await introVideo.play();}catch(_){enterDiscovery();}});
  retry.addEventListener('click',loadExperience);

  layoutScene();
  loadExperience();
})();
