/* ============================================================
   CLOUDCAITBA — Página de movimientos (Inicio del panel)
   Requiere app-shell.js (cabecera, sidebar y utilidades).
   Genera KPIs y el registro de movimientos con datos de
   ejemplo. En producción, estos datos vendrán del back-end.

   NOTA: todos los nombres de personas son ficticios.
   ============================================================ */
(function () {
  'use strict';

  var esc = AppShell.esc;
  var buscarDispositivo = AppShell.buscarDispositivo;

  /* ------------------------------------------------------------
     1. DATOS DE EJEMPLO
     texto: lenguaje llano orientado a la acción (tabla)
     tecnico: código + descripción original (detalle, soporte)
     ------------------------------------------------------------ */
  var RES = {
    OK: {
      ok: true, codigo: '02',
      texto: 'Acceso permitido',
      tecnico: '02 — Ok, acceso permitido'
    },
    DUPLICADO: {
      ok: false, codigo: '46',
      texto: 'QR ya utilizado — no permitir el paso',
      tecnico: '46 — No tiene acceso, QR duplicado'
    },
    FECHA: {
      ok: false, codigo: '44',
      texto: 'Reloj del dispositivo desajustado — avise a soporte',
      tecnico: '44 — Fecha/hora dispositivo no válido'
    },
    SIN_ACCESO: {
      ok: false, codigo: '40',
      texto: 'Sin permiso de acceso',
      tecnico: '40 — No tiene acceso'
    }
  };

  var MOVIMIENTOS = [
    { dispositivo: 'piscina-salida',  fecha: '13/07/26', hora: '19:59', abonado: 'Marta Serra Vidal',   num: 'A-1042', medio: 'QR172927',          res: RES.OK },
    { dispositivo: 'piscina-salida',  fecha: '13/07/26', hora: '19:59', abonado: null,                  num: null,     medio: 'QR',                res: RES.DUPLICADO },
    { dispositivo: 'piscina-entrada', fecha: '13/07/26', hora: '19:58', abonado: 'Jordi Pons Ribas',    num: 'A-0387', medio: 'QR172704',          res: RES.OK },
    { dispositivo: 'piscina-salida',  fecha: '13/07/26', hora: '19:58', abonado: null,                  num: null,     medio: 'QR',                res: RES.DUPLICADO },
    { dispositivo: 'piscina-salida',  fecha: '13/07/26', hora: '19:58', abonado: null,                  num: null,     medio: 'QR-DINAMIC-173314', res: RES.FECHA },
    { dispositivo: 'piscina-entrada', fecha: '13/07/26', hora: '19:57', abonado: 'Lucía Amengual Mas',  num: 'A-0915', medio: 'QR171502',          res: RES.OK },
    { dispositivo: 'pb-entrada',      fecha: '13/07/26', hora: '19:56', abonado: 'Miquel Torres Nadal', num: 'A-0221', medio: 'TARJETA-04821',     res: RES.OK },
    { dispositivo: 'piscina-entrada', fecha: '13/07/26', hora: '19:55', abonado: 'Pau Ferrer Colom',    num: 'A-0658', medio: 'QR170218',          res: RES.OK },
    { dispositivo: 'piscina-salida',  fecha: '13/07/26', hora: '19:54', abonado: null,                  num: null,     medio: 'QR',                res: RES.SIN_ACCESO },
    { dispositivo: 'piscina-entrada', fecha: '13/07/26', hora: '19:52', abonado: 'Aina Bosch Terrassa', num: 'A-1156', medio: 'QR169844',          res: RES.OK },
    { dispositivo: 'pb-salida',       fecha: '13/07/26', hora: '19:51', abonado: 'Rosa Llull Serra',    num: 'A-0473', medio: 'TARJETA-03310',     res: RES.OK },
    { dispositivo: 'piscina-salida',  fecha: '13/07/26', hora: '19:50', abonado: 'Marc Oliver Pujol',   num: 'A-0790', medio: 'QR169501',          res: RES.OK },
    { dispositivo: 'piscina-entrada', fecha: '13/07/26', hora: '19:48', abonado: null,                  num: null,     medio: 'QR-DINAMIC-168977', res: RES.FECHA },
    { dispositivo: 'piscina-entrada', fecha: '13/07/26', hora: '19:45', abonado: 'Núria Camps Alzina',  num: 'A-0534', medio: 'QR168320',          res: RES.OK },
    { dispositivo: 'piscina-salida',  fecha: '13/07/26', hora: '19:43', abonado: null,                  num: null,     medio: 'QR',                res: RES.DUPLICADO },
    { dispositivo: 'piscina-entrada', fecha: '13/07/26', hora: '19:41', abonado: 'Xavier Roca Beltrán', num: 'A-0299', medio: 'QR167905',          res: RES.OK },
    { dispositivo: 'piscina-salida',  fecha: '13/07/26', hora: '19:38', abonado: 'Carla Mestre Font',   num: 'A-0861', medio: 'QR167512',          res: RES.OK },
    { dispositivo: 'piscina-entrada', fecha: '13/07/26', hora: '19:36', abonado: null,                  num: null,     medio: 'QR',                res: RES.SIN_ACCESO },
    { dispositivo: 'piscina-salida',  fecha: '13/07/26', hora: '19:33', abonado: 'Toni Salas Ginard',   num: 'A-0112', medio: 'QR166808',          res: RES.OK },
    { dispositivo: 'piscina-entrada', fecha: '13/07/26', hora: '19:30', abonado: 'Laura Vidal Camps',   num: 'A-0644', medio: 'QR166245',          res: RES.OK }
  ];

  /* ------------------------------------------------------------
     2. UTILIDADES
     ------------------------------------------------------------ */
  /* '13/07/26' + '19:59' → '2026-07-13T19:59' (atributo datetime) */
  function isoFecha(fecha, hora) {
    var p = fecha.split('/');
    return '20' + p[2] + '-' + p[1] + '-' + p[0] + 'T' + hora;
  }

  /* Sentido del movimiento deducido del nombre del acceso */
  function sentido(dev) {
    if (!dev) { return '—'; }
    if (dev.nombre.indexOf('Entrada') !== -1) { return 'Entrada'; }
    if (dev.nombre.indexOf('Salida') !== -1) { return 'Salida'; }
    return '—';
  }

  /* Estado de los filtros (admite ?dispositivo=<id> en la URL) */
  var filtro = { texto: '', resultado: '', dispositivo: '' };
  var paramDispositivo = new URLSearchParams(window.location.search).get('dispositivo');
  if (paramDispositivo && buscarDispositivo(paramDispositivo)) {
    filtro.dispositivo = paramDispositivo;
  }

  /* ------------------------------------------------------------
     3. KPIs
     ------------------------------------------------------------ */
  function renderKpis() {
    var total = MOVIMIENTOS.length;
    var permitidos = MOVIMIENTOS.filter(function (m) { return m.res.ok; }).length;

    var totalDev = 0;
    var onlineDev = 0;
    AppShell.GRUPOS.forEach(function (g) {
      g.dispositivos.forEach(function (d) {
        totalDev++;
        if (d.online) { onlineDev++; }
      });
    });

    document.getElementById('kpi-total').textContent = total;
    document.getElementById('kpi-ok').textContent = permitidos;
    document.getElementById('kpi-err').textContent = total - permitidos;
    document.getElementById('kpi-dev').innerHTML =
      onlineDev + ' <small>/ ' + totalDev + '</small>';

    var ico = document.getElementById('kpi-dev-ico');
    ico.classList.remove('ok', 'warn');
    ico.classList.add(onlineDev === totalDev ? 'ok' : 'warn');

    var hint = document.getElementById('kpi-dev-hint');
    if (hint) { hint.hidden = onlineDev === totalDev; }
  }

  function initKpiDispositivos() {
    var btn = document.getElementById('kpi-dev-btn');
    var sidebar = document.getElementById('app-sidebar');
    if (!btn || !sidebar) { return; }

    btn.addEventListener('click', function () {
      sidebar.classList.remove('is-collapsed');
      var collapseBtn = sidebar.querySelector('.sidebar-collapse');
      if (collapseBtn) { collapseBtn.setAttribute('aria-expanded', 'true'); }
      sidebar.scrollIntoView({ block: 'nearest' });
      var primero = sidebar.querySelector('.tree-item .status-dot.off');
      if (primero) { primero.closest('.tree-item').focus(); }
    });
  }

  /* ------------------------------------------------------------
     4. REGISTRO DE MOVIMIENTOS
     ------------------------------------------------------------ */
  var ICON_OK =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var ICON_ERR =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  var ICON_CHEVRON =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  function filaMovimiento(mov, index) {
    var dev = buscarDispositivo(mov.dispositivo);
    var clase = mov.res.ok ? 'ok' : 'err';
    var estadoTxt = mov.res.ok ? 'Acceso permitido' : 'Acceso denegado';
    var detalleId = 'detalle-' + index;
    var etiquetaDetalle = 'Ver detalle: ' + (mov.abonado || 'sin identificar') + ', ' + mov.hora;

    var fila =
      '<tr class="mov-row ' + clase + '" data-index="' + index + '">' +
        '<td class="cell-state">' +
          '<span class="state-ico ' + clase + '" role="img" aria-label="' + estadoTxt + '">' +
            (mov.res.ok ? ICON_OK : ICON_ERR) +
          '</span>' +
        '</td>' +
        '<td class="device">' +
          '<span class="dev-name">' + esc(dev ? dev.nombre : mov.dispositivo) + '</span>' +
          '<span class="dev-code">' + esc(dev ? dev.codigo : '') + '</span>' +
        '</td>' +
        '<td><time datetime="' + isoFecha(mov.fecha, mov.hora) + '">' + esc(mov.fecha) + ' · ' + esc(mov.hora) + '</time></td>' +
        '<td>' +
          (mov.abonado
            ? '<span class="abonado">' + esc(mov.abonado) + '</span>'
            : '<span class="abonado empty">Sin identificar</span>') +
        '</td>' +
        '<td><span class="badge-medio">' + esc(mov.medio) + '</span></td>' +
        '<td>' +
          '<span class="result-cell">' +
            '<span class="result-text">' + esc(mov.res.texto) + '</span>' +
          '</span>' +
        '</td>' +
        '<td class="cell-actions">' +
          '<button class="expand-btn" type="button" aria-expanded="false" aria-controls="' + detalleId + '" aria-label="' + esc(etiquetaDetalle) + '">' +
            ICON_CHEVRON +
          '</button>' +
        '</td>' +
      '</tr>';

    var detalle =
      '<tr class="detail-row" data-detail="' + index + '" id="' + detalleId + '" hidden>' +
        '<td colspan="7">' +
          '<dl class="detail-grid">' +
            '<div><dt>Código de resultado</dt><dd class="mono">' + esc(mov.res.tecnico) + '</dd></div>' +
            '<div><dt>Nº de abonado</dt><dd>' + esc(mov.num || '—') + '</dd></div>' +
            '<div><dt>Sentido</dt><dd>' + esc(sentido(dev)) + '</dd></div>' +
            '<div><dt>Medio de acceso</dt><dd class="mono">' + esc(mov.medio) + '</dd></div>' +
          '</dl>' +
        '</td>' +
      '</tr>';

    return fila + detalle;
  }

  function aplicarFiltros() {
    var tbody = document.getElementById('mov-tbody');
    if (!tbody) { return; }

    var texto = filtro.texto.toLowerCase();

    var visibles = MOVIMIENTOS.filter(function (mov) {
      if (filtro.dispositivo && mov.dispositivo !== filtro.dispositivo) { return false; }
      if (filtro.resultado === 'ok' && !mov.res.ok) { return false; }
      if (filtro.resultado === 'err' && mov.res.ok) { return false; }
      if (texto) {
        var dev = buscarDispositivo(mov.dispositivo);
        var pajar = ((mov.abonado || '') + ' ' + (dev ? dev.nombre : '') + ' ' + mov.medio).toLowerCase();
        if (pajar.indexOf(texto) === -1) { return false; }
      }
      return true;
    });

    var html = '';
    visibles.forEach(function (mov) {
      html += filaMovimiento(mov, MOVIMIENTOS.indexOf(mov));
    });
    tbody.innerHTML = html;

    document.getElementById('feed-empty').hidden = visibles.length > 0;
    document.getElementById('feed-count').textContent =
      visibles.length === MOVIMIENTOS.length
        ? 'Mostrando los ' + MOVIMIENTOS.length + ' movimientos más recientes'
        : 'Mostrando ' + visibles.length + ' de ' + MOVIMIENTOS.length + ' movimientos';

    var hayFiltros = Boolean(filtro.texto || filtro.resultado || filtro.dispositivo);
    document.getElementById('filtro-limpiar').classList.toggle('is-visible', hayFiltros);

    var nota = document.getElementById('nota-dispositivo');
    if (filtro.dispositivo) {
      var dev = buscarDispositivo(filtro.dispositivo);
      document.getElementById('nota-dispositivo-txt').textContent =
        'Mostrando solo los movimientos de: ' + (dev ? dev.nombre : filtro.dispositivo);
      nota.classList.add('is-visible');
    } else {
      nota.classList.remove('is-visible');
    }

    actualizarScrollFade();
  }

  /* Expandir / contraer detalle (delegación de eventos) */
  function initExpandir() {
    var tbody = document.getElementById('mov-tbody');
    if (!tbody) { return; }

    tbody.addEventListener('click', function (event) {
      var btn = event.target.closest('.expand-btn');
      if (!btn) { return; }
      var fila = btn.closest('.mov-row');
      var index = fila.getAttribute('data-index');
      var detalle = tbody.querySelector('[data-detail="' + index + '"]');
      var abierto = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!abierto));
      if (detalle) { detalle.hidden = abierto; }
    });
  }

  /* Indicador de desplazamiento horizontal de la tabla */
  var feedScroll = document.getElementById('feed-scroll');
  var scrollFade = document.getElementById('scroll-fade');

  function actualizarScrollFade() {
    if (!feedScroll || !scrollFade) { return; }
    var falta = feedScroll.scrollWidth - feedScroll.clientWidth - feedScroll.scrollLeft;
    scrollFade.hidden = falta <= 2;
  }

  function initScrollFade() {
    if (!feedScroll) { return; }
    feedScroll.addEventListener('scroll', actualizarScrollFade);
    window.addEventListener('resize', actualizarScrollFade);
  }

  /* ------------------------------------------------------------
     5. FILTROS (barra superior)
     ------------------------------------------------------------ */
  function initFiltros() {
    var inputTexto = document.getElementById('filtro-texto');
    var selectResultado = document.getElementById('filtro-resultado');
    var btnLimpiar = document.getElementById('filtro-limpiar');
    var btnQuitarDispositivo = document.getElementById('nota-dispositivo-quitar');

    inputTexto.addEventListener('input', function () {
      filtro.texto = inputTexto.value.trim();
      aplicarFiltros();
    });

    selectResultado.addEventListener('change', function () {
      filtro.resultado = selectResultado.value;
      aplicarFiltros();
    });

    btnLimpiar.addEventListener('click', function () {
      filtro.texto = '';
      filtro.resultado = '';
      filtro.dispositivo = '';
      inputTexto.value = '';
      selectResultado.value = '';
      AppShell.marcarActivo('');
      aplicarFiltros();
    });

    btnQuitarDispositivo.addEventListener('click', function () {
      filtro.dispositivo = '';
      AppShell.marcarActivo('');
      aplicarFiltros();
    });
  }

  /* ------------------------------------------------------------
     6. ARRANQUE
     ------------------------------------------------------------ */
  /* En esta página, el árbol filtra en el propio registro */
  AppShell.onDeviceClick(function (id) {
    filtro.dispositivo = (filtro.dispositivo === id) ? '' : id;
    AppShell.marcarActivo(filtro.dispositivo);
    aplicarFiltros();
  });

  renderKpis();
  AppShell.marcarActivo(filtro.dispositivo);
  aplicarFiltros();
  initExpandir();
  initScrollFade();
  initFiltros();
  initKpiDispositivos();

  var updated = document.getElementById('feed-updated');
  if (updated && MOVIMIENTOS.length) {
    updated.textContent = MOVIMIENTOS[0].hora;
  }
})();
