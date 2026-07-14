/* ============================================================
   CLOUDCAITBA — Shell compartido del panel interno
   Genera la cabecera (menús) y la barra lateral (árbol de
   accesos) en todas las páginas de la aplicación, para
   garantizar consistencia. Equivale al _Layout de Razor.

   Cada página declara en <body>:
     data-page="accesos|empresas|abonados|…"  (para aria-current)
   ============================================================ */
(function () {
  'use strict';

  /* ------------------------------------------------------------
     1. DATOS COMPARTIDOS (demo — en producción vienen del back)
     ------------------------------------------------------------ */
  var GRUPOS = [
    {
      nombre: 'Accesos peatonales',
      dispositivos: [
        { id: 'pb-entrada', codigo: '1-1', nombre: 'Puerta blanca — Entrada', online: true },
        { id: 'pb-salida',  codigo: '1-2', nombre: 'Puerta blanca — Salida',  online: true },
        { id: 'pg-entrada', codigo: '2-1', nombre: 'Puerta gris — Entrada',   online: true },
        { id: 'pg-salida',  codigo: '2-2', nombre: 'Puerta gris — Salida',    online: false },
        { id: 'actividades', codigo: '4-1', nombre: 'Actividades dirigidas',  online: true }
      ]
    },
    {
      nombre: 'Piscina',
      dispositivos: [
        { id: 'piscina-entrada', codigo: '3-2', nombre: 'Entrada piscina', online: true },
        { id: 'piscina-salida',  codigo: '3-1', nombre: 'Salida piscina',  online: true }
      ]
    }
  ];

  /* Menús reales de la aplicación (capturados de producción) */
  var MENUS = [
    { tipo: 'link', texto: 'Inicio', href: 'accesos.html', pagina: 'accesos' },
    {
      tipo: 'menu', texto: 'Archivo', id: 'menu-archivo',
      items: [
        { texto: 'Empresas', href: 'empresas.html', pagina: 'empresas', icono: 'building' },
        { texto: 'Abonados', href: 'abonados.html', pagina: 'abonados', icono: 'users' },
        { sep: true },
        { texto: 'Configuración', href: 'configuracion.html', pagina: 'configuracion', icono: 'settings' }
      ]
    },
    {
      tipo: 'menu', texto: 'Accesos', id: 'menu-accesos',
      items: [
        { texto: 'Perfiles', href: 'perfiles.html', pagina: 'perfiles', icono: 'shield' },
        { texto: 'Horarios', href: 'horarios.html', pagina: 'horarios', icono: 'clock' },
        { texto: 'Equipos', href: 'equipos.html', pagina: 'equipos', icono: 'device' },
        { texto: 'Grupos', href: 'grupos.html', pagina: 'grupos', icono: 'folder' },
        { texto: 'Calendario festivos', href: 'festivos.html', pagina: 'festivos', icono: 'calendar' },
        { sep: true },
        { texto: 'Gestión de marcajes manuales', href: 'marcajes.html', pagina: 'marcajes', icono: 'edit' },
        { sep: true },
        { texto: 'Informe de movimientos', href: 'informe-movimientos.html', pagina: 'informe-movimientos', icono: 'chart' },
        { texto: 'Informe de estancias', href: 'informe-estancias.html', pagina: 'informe-estancias', icono: 'chart' },
        { texto: 'Informe estadístico', href: 'informe-estadistico.html', pagina: 'informe-estadistico', icono: 'chart' },
        { sep: true },
        { texto: 'QR genérico', href: 'qr-generico.html', pagina: 'qr-generico', icono: 'qr' },
        { sep: true },
        { texto: 'Importar abonados', href: 'importar.html', pagina: 'importar', icono: 'upload' },
        { sep: true },
        { texto: 'Plantillas', href: 'plantillas.html', pagina: 'plantillas', icono: 'file' }
      ]
    },
    {
      tipo: 'menu', texto: 'Mis datos', id: 'menu-misdatos',
      items: [
        { texto: 'Mi perfil', href: 'mi-perfil.html', pagina: 'mi-perfil', icono: 'user' }
      ]
    }
  ];

  /* ------------------------------------------------------------
     2. ICONOS (SVG inline, trazo 2, estilo consistente)
     ------------------------------------------------------------ */
  function svg(paths, size) {
    return '<svg aria-hidden="true" width="' + (size || 17) + '" height="' + (size || 17) +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg>';
  }

  var ICONS = {
    building: svg('<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01"/>'),
    users: svg('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
    settings: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
    shield: svg('<path d="M12 3l7 3.2v4.4c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6.2L12 3z"/>'),
    clock: svg('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
    device: svg('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'),
    folder: svg('<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>'),
    calendar: svg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
    edit: svg('<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>'),
    chart: svg('<path d="M3 3v18h18"/><path d="M7 13l3-3 3 2 5-5"/>'),
    qr: svg('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14h1M14 20h1M20 20h1"/>'),
    upload: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>'),
    file: svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>'),
    user: svg('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
    logout: svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>', 16),
    brand: svg('<path d="M12 3l7 3.2v4.4c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6.2L12 3z"/><path d="M9.3 11.8l2 2 3.4-3.6"/>'),
    caret: '<svg class="caret" aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    puerta: svg('<path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h20"/><path d="M13 20V4a1 1 0 0 0-1.2-1l-6 1.2A1 1 0 0 0 5 5.2V20"/><path d="M10 12h.01"/>', 16),
    filtro: svg('<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>', 14)
  };

  /* ------------------------------------------------------------
     3. UTILIDADES
     ------------------------------------------------------------ */
  function esc(text) {
    var div = document.createElement('div');
    div.textContent = text == null ? '' : String(text);
    return div.innerHTML;
  }

  var paginaActual = document.body.getAttribute('data-page') || '';

  /* ------------------------------------------------------------
     4. CABECERA (menús)
     ------------------------------------------------------------ */
  function renderHeader() {
    var cont = document.getElementById('app-header-nav');
    if (!cont) { return; }

    var html =
      '<button class="app-nav-toggle" type="button" aria-label="Menú" aria-expanded="false" aria-controls="app-menu">' +
        svg('<path d="M4 7h16M4 12h16M4 17h16"/>', 24) +
      '</button>' +
      '<nav class="app-nav" id="app-menu" aria-label="Menú principal"><ul>';

    MENUS.forEach(function (item) {
      if (item.tipo === 'link') {
        html += '<li><a href="' + item.href + '"' +
          (item.pagina === paginaActual ? ' aria-current="page"' : '') + '>' +
          esc(item.texto) + '</a></li>';
        return;
      }
      html +=
        '<li class="has-menu">' +
          '<button class="nav-btn" type="button" aria-expanded="false" aria-controls="' + item.id + '">' +
            esc(item.texto) + ICONS.caret +
          '</button>' +
          '<ul class="dropdown" id="' + item.id + '">';
      item.items.forEach(function (sub) {
        if (sub.sep) {
          html += '<li class="sep" role="separator"></li>';
          return;
        }
        html += '<li><a href="' + sub.href + '"' +
          (sub.pagina === paginaActual ? ' aria-current="page"' : '') + '>' +
          (ICONS[sub.icono] || '') + esc(sub.texto) + '</a></li>';
      });
      html += '</ul></li>';
    });

    html +=
      '<li><a class="logout-link nav-btn" href="login.html">' + ICONS.logout + ' Cerrar sesión</a></li>' +
      '</ul></nav>';

    cont.innerHTML = html;
    initMenus(cont);
  }

  function initMenus(scope) {
    var menus = scope.querySelectorAll('.has-menu');

    function cerrarMenus() {
      menus.forEach(function (menu) {
        menu.classList.remove('is-open');
        menu.querySelector('.nav-btn').setAttribute('aria-expanded', 'false');
      });
    }

    menus.forEach(function (menu) {
      var btn = menu.querySelector('.nav-btn');

      btn.addEventListener('click', function (event) {
        event.stopPropagation();
        var abierto = menu.classList.contains('is-open');
        cerrarMenus();
        if (!abierto) {
          menu.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });

      menu.addEventListener('focusout', function (event) {
        if (!menu.contains(event.relatedTarget)) {
          menu.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    document.addEventListener('click', cerrarMenus);
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') { return; }
      var abierto = document.querySelector('.has-menu.is-open');
      cerrarMenus();
      if (abierto) { abierto.querySelector('.nav-btn').focus(); }
    });

    var toggle = scope.querySelector('.app-nav-toggle');
    var nav = scope.querySelector('.app-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
    }
  }

  /* ------------------------------------------------------------
     5. SIDEBAR — árbol de accesos
     Por defecto, pulsar un acceso navega a accesos.html filtrado.
     La página de movimientos lo sustituye con AppShell.onDeviceClick.
     ------------------------------------------------------------ */
  var deviceClickHandler = function (id) {
    window.location.href = 'accesos.html?dispositivo=' + encodeURIComponent(id);
  };

  function renderSidebar() {
    var cont = document.getElementById('app-sidebar');
    if (!cont) { return; }

    var html =
      '<div class="sidebar-head">' +
        '<h2>' + ICONS.puerta + ' Accesos</h2>' +
        '<button class="sidebar-collapse" type="button" aria-expanded="true" aria-label="Mostrar u ocultar la lista de accesos">' +
          ICONS.caret +
        '</button>' +
      '</div>' +
      '<p class="tree-hint">' + ICONS.filtro + ' Pulse un acceso para ver solo sus movimientos en el registro.</p>' +
      '<div class="sidebar-body" id="tree-accesos">';

    GRUPOS.forEach(function (grupo, index) {
      var offline = grupo.dispositivos.filter(function (d) { return !d.online; }).length;
      html +=
        '<div class="tree-group" data-collapsed="false">' +
          '<button class="tree-group-head" type="button" aria-expanded="true" data-group="' + index + '">' +
            ICONS.caret +
            '<span>' + esc(grupo.nombre) + '</span>' +
            '<span class="count">' + grupo.dispositivos.length + '</span>' +
            (offline > 0
              ? '<span class="count count-off" title="' + offline + ' sin conexión">' + offline +
                ' <span class="visually-hidden">' + (offline === 1 ? 'dispositivo' : 'dispositivos') + '</span> sin conexión</span>'
              : '') +
          '</button>' +
          '<ul class="tree-items">';
      grupo.dispositivos.forEach(function (dev) {
        var estado = dev.online ? 'En línea' : 'Sin conexión';
        html +=
          '<li>' +
            '<button class="tree-item" type="button" data-device="' + dev.id + '" aria-pressed="false">' +
              '<span class="status-dot ' + (dev.online ? 'on' : 'off') + '" title="' + estado + '"></span>' +
              ICONS.puerta +
              '<span class="name">' + esc(dev.nombre) + '</span>' +
              '<span class="filter-flag">' + ICONS.filtro + '</span>' +
              '<span class="visually-hidden">(' + estado + '). Filtrar movimientos por este acceso</span>' +
            '</button>' +
          '</li>';
      });
      html += '</ul></div>';
    });

    html +=
      '</div>' +
      '<div class="sidebar-legend" aria-hidden="true">' +
        '<span><span class="status-dot on"></span> En línea</span>' +
        '<span><span class="status-dot off"></span> Sin conexión</span>' +
      '</div>';

    cont.innerHTML = html;

    /* Plegar grupos */
    cont.querySelectorAll('.tree-group-head').forEach(function (head) {
      head.addEventListener('click', function () {
        var group = head.closest('.tree-group');
        var collapsed = group.getAttribute('data-collapsed') === 'true';
        group.setAttribute('data-collapsed', String(!collapsed));
        head.setAttribute('aria-expanded', String(collapsed));
      });
    });

    /* Clic en un acceso */
    cont.querySelectorAll('.tree-item').forEach(function (item) {
      item.addEventListener('click', function () {
        deviceClickHandler(item.getAttribute('data-device'));
      });
    });

    /* Plegado completo en pantallas pequeñas */
    var collapseBtn = cont.querySelector('.sidebar-collapse');
    var card = cont;
    if (window.matchMedia('(max-width: 1024px)').matches) {
      card.classList.add('is-collapsed');
      collapseBtn.setAttribute('aria-expanded', 'false');
    }
    collapseBtn.addEventListener('click', function () {
      var collapsed = card.classList.toggle('is-collapsed');
      collapseBtn.setAttribute('aria-expanded', String(!collapsed));
    });
  }

  /* ------------------------------------------------------------
     6. PESTAÑAS GENÉRICAS
     Estructura: [data-tabs] > [role=tablist] > button[role=tab]
                 + panels [role=tabpanel] (id = aria-controls del tab)
     ------------------------------------------------------------ */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (root) {
      var tabs = root.querySelectorAll(':scope > [role="tablist"] [role="tab"]');
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          tabs.forEach(function (t) {
            t.setAttribute('aria-selected', String(t === tab));
            var panel = document.getElementById(t.getAttribute('aria-controls'));
            if (panel) { panel.hidden = t !== tab; }
          });
          tab.focus();
        });
      });
    });
  }

  /* ------------------------------------------------------------
     7. AVISO DEMO
     Para acciones que en el prototipo no operan sobre datos
     reales (Nuevo, Grabar, Borrar, Exportar…): feedback honesto.
     ------------------------------------------------------------ */
  var demoTimer = null;

  function demoNotice(msg) {
    var toast = document.getElementById('demo-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'demo-toast';
      toast.className = 'demo-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = msg || 'Acción disponible en la aplicación real (esto es una demo de diseño).';
    toast.classList.add('is-visible');
    window.clearTimeout(demoTimer);
    demoTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  function initDemoActions() {
    document.querySelectorAll('[data-demo]').forEach(function (el) {
      el.addEventListener('click', function (event) {
        event.preventDefault();
        demoNotice(el.getAttribute('data-demo') || undefined);
      });
    });
  }

  /* ------------------------------------------------------------
     8. ARRANQUE + API PÚBLICA
     ------------------------------------------------------------ */
  renderHeader();
  renderSidebar();
  initTabs();
  initDemoActions();

  window.AppShell = {
    GRUPOS: GRUPOS,
    esc: esc,
    demoNotice: demoNotice,
    /* Sustituye el comportamiento del clic en el árbol (lo usa accesos.html) */
    onDeviceClick: function (cb) { deviceClickHandler = cb; },
    marcarActivo: function (id) {
      document.querySelectorAll('.tree-item').forEach(function (item) {
        var activo = item.getAttribute('data-device') === id;
        item.classList.toggle('is-active', activo);
        item.setAttribute('aria-pressed', String(activo));
      });
    },
    buscarDispositivo: function (id) {
      for (var g = 0; g < GRUPOS.length; g++) {
        var lista = GRUPOS[g].dispositivos;
        for (var d = 0; d < lista.length; d++) {
          if (lista[d].id === id) { return lista[d]; }
        }
      }
      return null;
    }
  };
})();
