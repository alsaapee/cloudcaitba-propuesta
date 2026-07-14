# CLOUDCAITBA — Mapa de la aplicación real (capturado el 14/07/2026)

Recorrido con el usuario demo del CLUB TENIS BADALONA. Este documento es la
referencia para rediseñar cada pantalla. Nombres de menú y campos EXACTOS
de la aplicación en producción (ver 1.28.13).

## Estructura general

- **Cabecera**: CLOUDCAITBA - CLUB TENIS BADALONA | Inicio · Archivo ▾ · Accesos ▾ · Mis datos ▾ · Cerrar sesión
- **Sidebar (en TODAS las páginas)**: árbol "Accesos" con grupos y dispositivos,
  punto rojo/verde de estado + icono de persona.
  - ACCESOS PEATONALES: Puerta blanca Entrada, Puerta blanca salida, Puerta Gris Entrada, Puerta Gris Salida, Actividades dirigidas
  - PISCINA: ENTRADA PISCINA, SALIDA PISCINA
- **Patrón "ficha/tabla"** (CRUD) repetido en Empresas, Abonados, Perfiles, Horarios,
  Equipos y Grupos: pestañas **Ficha | Tabla**; barra de herramientas
  `<< < > >>` + Nuevo, Editar, Grabar (desact.), Cancelar (desact.), Borrar, Buscar,
  Imprimir (desact.) + "Registros: N". La Tabla tiene: select de filtro ("Todos"),
  Filtrar, Imprimir, Excel, Configurar; carga al pulsar Filtrar.
- **Patrón "informe"**: Fecha desde/hasta (datetime), botones Filtrar / [Configurar] /
  Imprimir / Excel + filtros específicos; resultados debajo.

## Menús (exactos)

- **Archivo**: Empresas · Abonados · ─ · Configuración
- **Accesos**: Perfiles · Horarios · Equipos · Grupos · Calendario festivos · ─ ·
  Gestión de marcajes manuales · ─ · Informe de movimientos · Informe de estancias ·
  Informe estadístico · ─ · QR genérico · ─ · Importar abonados · ─ · Plantillas
- **Mis datos**: Mi perfil

## Pantallas

### 1. Inicio (`first`)
Árbol + panel "Accesos - Movimientos" (⚙ arriba a la derecha). Columnas:
Dispositivo ("3-1 SALIDA PISCINA"), Fecha (13/07/26 19:59), Abonado, Medio
(QR172927 / QR / QR-DINAMIC-173314), Res. ("02 - Ok, acceso permitido" verde /
"46 - No tiene acceso, QR duplicado" rojo / "44 - Fecha/hora dispositivo no válido").
Cada fila: botón "+" (detalle).

### 2. Archivo → Empresas ("Accesos-Empresas", 2 registros)
Ficha: Código (6672), Nombre* (CLUB TENIS BADALONA), Activa (SI, select verde).
Sub-pestañas: **Datos** (Email, Campo 1, CUOTA) · **Accesos** · **Parking** · **Observaciones**.

### 3. Archivo → Abonados ("Accesos-Abonados", 1573 registros)
Ficha: Código (172661), Nombre (alias)*, Activo (SI select verde), Empresa* (select),
foto (subir/borrar). Sub-pestañas:
- **Datos**: Email, Código socio, Deuda
- **Accesos**: Tipo de acceso ("Definir para este abonado"), Perfil de accesos
  (select, ej. ACTIVIDADES DIRIGIDAS), Fecha desde/hasta, Detalles del perfil
  ("Heredar del perfil de accesos")
- **Soportes**: acordeón Matrícula (Matrícula 1..8) · Rfid UHF · Rfid HF/LF · QR · PIN
- **Parking**: Contabilizar aforo (Por defecto), Max. vehículos presentes,
  botón "Inicializar antipassback/vehículos presentes"
- **OneKey**: Habilitar (No), Estado registro ("No está registrado"), Móvil
  registrado, Móvil referencia, Código de registro + botón "Obtener código",
  Caducidad del código (horas, 24), Caducidad del registro
- **WebOpen**: Acceso a WebOpen (No), Usuario, Contraseña, botón "Enviar email de
  acceso"; sub-pestañas "Accesos directos:" / "QR-dinámico:" con select de perfil + botón +
- **Imprimir**: Plantilla (select)
- **Observaciones**: textarea
- **Movimientos**: informe de movimientos del abonado (Fecha desde/hasta,
  Filtrar/Imprimir/Excel, Grupos, Medio, Cod. resultado)

Tabla: columnas Código, Nombre, DEUDA, Campo 2, Activo, Email, Tag UHF, Tag HF/LF,
BM, matrículas… (scroll horizontal). "Registers: 1573".

### 4. Archivo → Configuración (en la página de Inicio tras login)
Título "Configuración", pestañas **Empresas | Abonados**: Campo1, Campo2 (ej. "CUOTA")
— define las etiquetas de los campos libres. Botón Grabar.

### 5. Accesos → Perfiles ("Accesos-Perfiles", 7 registros)
Ficha: Código (642), Nombre* (ACCESOS PISTA) + matriz por equipo:
Equipo | Tipo de acceso (select VERDE "Acceso permitido" / ROJO "Acceso denegado") | Horario (select).
Los 7 equipos listados siempre.

### 6. Accesos → Horarios ("Accesos-Horarios", 0 registros)
Ficha: Código, Nombre* + 4 franjas: Franja 1..4 | Hora desde | Hora hasta |
checkboxes L M X J V S D.

### 7. Accesos → Equipos ("Accesos-Equipos", 7 registros)
Ficha: Código (457), Nombre* (Puerta blanca Entrada), Activo. Sub-pestañas:
**Propiedades** (Modelo equipo: RASP; Id equipo: 1; Device: 0; Entrada/Salida;
Tipo acceso: Personas; Modelo lector: QR500; Lazo: NO; Pulso: 0…) ·
**Horario de apertura** · **Avanzado**.

### 8. Accesos → Grupos ("Accesos-Grupos", 2 registros)
Ficha: Código (133), Nombre* (ACCESOS PEATONALES), Orden (0). Sub-pestañas:
**Equipos control de accesos** (lista de equipos del grupo) · **Parking-Antipassback**.

### 9. Accesos → Calendario festivos ("CALENDARIO DE FESTIVOS")
Año (2026) con botones < > y "Prog. múltiple". 12 mini-calendarios mensuales
(lu ma mi ju vi sa do); se marcan días festivos.

### 10. Accesos → Gestión de marcajes manuales
Fecha desde/hasta (14/07/2026 00:00–23:59), Filtrar, **Añadir marcaje**,
Abonado (buscador con lupa y ✕), Medio. Lista de marcajes debajo.

### 11. Accesos → Informe de movimientos
Fechas + Filtrar/Configurar/Imprimir/Excel. Filtros: Grupos (select), Empresa
(select), Nombre abonado, Medio, Cod. resultado.

### 12. Accesos → Informe de estancias
Pestaña "Estancias". Fechas + Filtrar/Configurar/Imprimir/Excel. Filtros:
Grupo (PISCINA), Empresa, Nombre abonado, Medio.

### 13. Accesos → Informe estadístico
Periodo (Desde/Hasta, solo fecha) + Filtrar/Imprimir/Excel.
Grupos de acceso (checkboxes: ACCESOS PEATONALES ✓, PISCINA ✓).
Tramos: Número (3) + filas Hora desde/hasta (00:00-07:59, 08:00-15:59, 16:00-23:59).

### 14. Accesos → QR genérico
Fecha/hora desde, Duración (5 horas select), Imprimir. Tipo (QR múltiples usos),
Perfil de accesos (Entrada piscina), Plantilla. Vista previa del QR debajo.

### 15. Accesos → Importar abonados
Pestaña "Importar abonados por matrícula.": Archivo CSV (delimitador ;) con
selector, Campo nombre*, Campo matrícula*, Empresa*, Perfil* (ACCESO ACOMPAÑANTE)…

### 16. Accesos → Plantillas ("Plantillas para imprimir")
Sección Tarjetas: Archivo de plantilla *.PLA (selector), Nombre de la plantilla*,
Estado, botón Importar. Debajo, lista "Plantillas".

### 17. Mis datos → Mi perfil
"Datos personales.": Empresa, Nombre, Email (solo lectura).
"Datos de acceso.": Usuario (solo lectura), Contraseña*, Confirmar contraseña*.
"Los campos con * son obligatorios." + botón guardar.

## Notas para el rediseño

- Todos los datos personales vistos son reales → en el prototipo SIEMPRE ficticios.
- El verde/rojo se usa también en selects (Activo SI verde, Acceso permitido/denegado).
- La tabla de abonados usa scroll horizontal con muchas columnas → aplicar el
  patrón de priorización de columnas + Configurar.
- "Registros: N" y navegación registro a registro son centrales en el flujo actual:
  mantener el concepto pero modernizado (contador "3 de 1573", búsqueda prominente).
- No existen páginas legales reales (los enlaces del pie no son enlaces).
