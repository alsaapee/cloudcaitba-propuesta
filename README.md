# CLOUDCAITBA — Propuesta de rediseño del front-end

Propuesta de diseño moderno para la plataforma de control de accesos
**CLOUDCAITBA** (CAITBA). Prototipo estático en HTML + CSS + JavaScript
vanilla, sin frameworks ni dependencias de build, pensado para:

1. **Enseñarse tal cual** a Caitba como propuesta navegable (flujo completo:
   portada → login → panel con todas sus pantallas).
2. **Portarse después** a las vistas Razor del back-end ASP.NET existente.

## Cómo verlo

Abrir cualquier `.html` en el navegador, o servir la carpeta:

```bash
python -m http.server 4173
# → http://localhost:4173
```

## Páginas

### Sitio público
| Página | Archivo | Equivalente actual |
|---|---|---|
| Portada | `index.html` | Home |
| Contacto | `contacto.html` | Contact — ahora con formulario |
| Iniciar sesión | `login.html` | Log in |
| Recuperar contraseña | `recuperar.html` | slogin.aspx |

### Panel interno (las 17 pantallas de la aplicación real)
| Página | Archivo | Menú real |
|---|---|---|
| Movimientos (inicio) | `accesos.html` | Inicio |
| Empresas | `empresas.html` | Archivo → Empresas |
| Abonados | `abonados.html` | Archivo → Abonados |
| Configuración | `configuracion.html` | Archivo → Configuración |
| Perfiles | `perfiles.html` | Accesos → Perfiles |
| Horarios | `horarios.html` | Accesos → Horarios |
| Equipos | `equipos.html` | Accesos → Equipos |
| Grupos | `grupos.html` | Accesos → Grupos |
| Calendario de festivos | `festivos.html` | Accesos → Calendario festivos |
| Marcajes manuales | `marcajes.html` | Accesos → Gestión de marcajes manuales |
| Informe de movimientos | `informe-movimientos.html` | Accesos → Informe de movimientos |
| Informe de estancias | `informe-estancias.html` | Accesos → Informe de estancias |
| Informe estadístico | `informe-estadistico.html` | Accesos → Informe estadístico |
| QR genérico | `qr-generico.html` | Accesos → QR genérico |
| Importar abonados | `importar.html` | Accesos → Importar abonados |
| Plantillas | `plantillas.html` | Accesos → Plantillas |
| Mi perfil | `mi-perfil.html` | Mis datos → Mi perfil |

La estructura, menús y campos de cada pantalla están documentados en
[`docs/mapa-aplicacion.md`](docs/mapa-aplicacion.md) (capturados de la
aplicación real con un usuario demo).

## Estructura

```
├── *.html                Páginas (públicas + panel)
├── docs/
│   └── mapa-aplicacion.md  Mapa de la app real, pantalla a pantalla
├── assets/
│   ├── css/
│   │   ├── main.css      Tokens de diseño + base + páginas públicas
│   │   └── app.css       Panel: shell, sidebar, KPIs, CRUD, informes, calendario
│   └── js/
│       ├── site.js       Público: menú móvil, validación accesible, éxito persistente
│       ├── app-shell.js  Panel: cabecera+menús y árbol de accesos compartidos (≈ _Layout)
│       └── accesos.js    Página de movimientos: KPIs, filtros, tabla (datos demo)
└── README.md
```

**app-shell.js** genera la cabecera (menús reales de la aplicación) y la barra
lateral (árbol de accesos con estado) en todas las páginas del panel — un solo
sitio donde tocar la navegación, como el `_Layout` de Razor. Pulsar un acceso
del árbol desde cualquier pantalla lleva al registro filtrado
(`accesos.html?dispositivo=<id>`).

## Decisiones de diseño

- **Se mantiene la identidad**: azul marino corporativo (`#0a2240`).
- **El código verde/rojo se conserva** pero suavizado: borde + icono ✓/✕ +
  tinte suave en vez de filas macizas; selects semánticos (Activo SÍ verde,
  Acceso permitido/denegado) como en la aplicación real.
- **Resultados en lenguaje llano** en la tabla ("QR ya utilizado — no permitir
  el paso"); el código técnico (46…) queda en el detalle expandible.
- **Patrón ficha/tabla modernizado**: pestañas Ficha|Tabla, barra CRUD con
  navegación de registros, sub-pestañas tipo píldora — la misma estructura que
  el personal ya conoce, con mejor jerarquía visual.
- **Sencillez ante todo**: sin animaciones decorativas, tipografía y objetivos
  de clic generosos, lenguaje llano con trato de usted, accesibilidad AA.
- **Responsive**: de móvil a escritorio; en móvil el árbol arranca plegado y
  las tablas priorizan columnas + indicador de scroll.

### Tokens principales (`:root` de `main.css`)

| Token | Valor | Uso |
|---|---|---|
| `--brand-900` | `#0a2240` | Marca, cabeceras, botones primarios |
| `--accent-600` | `#2563eb` | Enlaces, foco, acentos |
| `--ok-600` / `--ok-50` | `#16a34a` / `#f0fdf4` | Permitido / en línea |
| `--err-600` / `--err-50` | `#dc2626` / `#fef2f2` | Denegado / sin conexión |
| `--on-dark-*` | 5 valores | Texto sobre fondos de marca |
| `--text-xs…lg` | 12.5–17px | Escala tipográfica |

Regla de contraste: `--gray-400` solo decorativo; texto informativo ≥ `--gray-500`.

## Qué es demo y qué falta por conectar

- **Todos los datos son ficticios** (nombres, emails, códigos) aunque la
  estructura replica fielmente la aplicación real.
- Los botones de acción sobre datos (Nuevo, Grabar, Borrar, Filtrar, Excel…)
  muestran un aviso "disponible en la aplicación real" — dan feedback honesto
  sin operar sobre nada.
- El login no autentica (navega al panel); el formulario de contacto y el de
  recuperación simulan el envío con un estado de éxito persistente.
- Los enlaces legales del pie apuntan a `#`: la web actual no tiene páginas
  legales reales (pendiente de contenido de Caitba).

## Siguientes pasos sugeridos

- Enseñar la propuesta a Caitba y recoger feedback.
- Portar a vistas Razor: `app-shell.js` → `_Layout.cshtml`; cada página → su
  vista; los datos demo → modelos del back.
- Páginas legales (aviso legal, privacidad, cookies) cuando haya contenido.
- Estados de error del login (credenciales incorrectas).
