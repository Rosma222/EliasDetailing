# ELIAS DETAILING

Sitio web **One-Page, responsive y mobile-first** para un negocio de lavado artesanal
y detailing de vehículos en Mar del Plata.

El proyecto presenta servicios y precios de referencia para **autos, motos y
camionetas**, planes **Básico y Premium**, galería de trabajos, ubicación,
contacto, WhatsApp, Instagram y un mapa. La reserva de turno se realiza por
WhatsApp; no existe reserva online ni backend.

**Repositorio:** https://github.com/Rosma222/EliasDetailing

## Demo

**Sitio publicado en GitHub Pages:** [Probar sitio web](URL_GITHUB_PAGES_AQUI)

> Reemplazar `URL_GITHUB_PAGES_AQUI` con la URL real cuando el sitio esté
> publicado en GitHub Pages.

---

## Características principales

- **HTML5 semántico:** landmarks, navegación accesible, imágenes con `alt`,
  `loading="lazy"`, SEO básico y metaetiquetas para redes sociales.
- **CSS3 moderno:** variables CSS, Flexbox, CSS Grid, diseño responsive,
  tarjetas, pestañas, glassmorphism, transiciones y soporte para
  `prefers-reduced-motion`.
- **JavaScript Vanilla ES6+:** sin frameworks, librerías ni bundlers.
- **Catálogo interactivo:** pestañas accesibles para Autos, Motos y Camionetas;
  dos planes por categoría; contenido renderizado desde `SERVICES_DATA`.
- **Accesibilidad en pestañas:** `aria-selected`, `aria-controls`, `aria-live`,
  navegación con flechas, `Home`, `End`, y pestaña activa controlada con JS.
- **Menú móvil:** botón hamburguesa, `aria-expanded`, cierre con `Escape`,
  cierre al navegar, cierre por clic externo y adaptación al viewport.
- **WhatsApp:** CTAs con mensajes prellenados, reserva general y reserva por
  servicio; enlaces `wa.me` codificados con `encodeURIComponent`.
- **Enlaces externos seguros:** `target="_blank"` con
  `rel="noopener noreferrer"`; sin eventos inline.
- **Renderizado seguro:** se utiliza `createElement`, `textContent`,
  `replaceChildren` y atributos controlados; no se inyecta HTML dinámico con
  `innerHTML`.
- **Cloudflare Pages:** sitio completamente estático, sin paso de compilación;
  incluye `_headers` con Content-Security-Policy, `X-Frame-Options`,
  `X-Content-Type-Options`, `Referrer-Policy`, HSTS, `Permissions-Policy` y
  otras cabeceras de seguridad.
- **Contenido editable:** datos de servicios, precios, mensajes, contacto e
  imágenes separados para facilitar actualizaciones.

---

## Tecnologías

- HTML5
- CSS3
- JavaScript ES6+ (Vanilla)
- GitHub Pages para la demo
- Cloudflare Pages como hosting con cabeceras `_headers`
- Git / GitHub

No requiere `package.json`, `node_modules`, Vite, Webpack, React, Vue, Tailwind,
Bootstrap, jQuery ni Sass.

---

## Estructura

```text
.
├── index.html          # Estructura y contenido principal
├── styles.css          # Estilos, variables, responsive y componentes
├── script.js           # Interactividad, SERVICES_DATA y renderizado seguro
├── _headers            # Cabeceras de seguridad para Cloudflare Pages
├── assets/
│   └── img/            # Logo, imágenes hero, galería y material gráfico
├── licence.md          # Condiciones propietarias y permisos
├── SPEC.md             # Requisitos funcionales del proyecto
├── AGENTS.md           # Reglas y convenciones del proyecto
└── README.md
```

---

## Ejecutar localmente

```bash
git clone https://github.com/Rosma222/EliasDetailing.git
cd EliasDetailing
```

Abrir `index.html` en el navegador. No hay que instalar dependencias ni ejecutar
un build.

Opcionalmente, se puede servir la raíz con cualquier servidor HTTP estático.
El sitio funciona como archivos estáticos; el catálogo interactivo requiere
JavaScript.

---

## Publicar demo en GitHub Pages

1. En GitHub, ir a **Settings → Pages**.
2. En **Build and deployment**, elegir **Deploy from a branch**.
3. Seleccionar la rama `main`.
4. Seleccionar la carpeta **`/ (root)`**.
5. Guardar y esperar a que GitHub Pages publique el sitio.
6. Reemplazar `URL_GITHUB_PAGES_AQUI`, en la sección **Demo**, por la URL real.

No se requiere build command ni paso de compilación. La URL definitiva queda
pendiente hasta que el sitio esté publicado.

**Nota:** `_headers` no configura cabeceras HTTP en GitHub Pages. Sirve cuando
el sitio se despliega en Cloudflare Pages. La demo en GitHub Pages puede
funcionar como sitio estático, pero no recibirá las cabeceras definidas en ese
archivo.

---

## Desplegar en Cloudflare Pages

1. Conectar el repositorio de GitHub.
2. Usar `main` como rama de producción.
3. **Build command:** dejar vacío.
4. **Output directory:** publicar la raíz del repositorio.
5. No instalar dependencias ni ejecutar scripts de compilación.

El archivo `_headers`, ubicado en la raíz de salida, será aplicado por
Cloudflare Pages. Verificar en el despliegue real la CSP, el mapa integrado y
los enlaces externos antes de publicar.

---

## Personalización

La configuración editable principal está en `script.js`:

- `SERVICES_DATA`: vehículos, planes, precios, características, `id`, `label`,
  `serviceName`, `tabId`, `panelId`, `recommended` y `whatsappMessage`.
- `WHATSAPP_NUMBER`: número internacional, solo dígitos, sin `+`, espacios ni
  guiones.
- `WHATSAPP_GENERAL_MESSAGE`: mensaje para reserva/consulta general.
- `INSTAGRAM_URL`: perfil oficial.
- `MAPS_URL`: enlace externo a Google Maps.

Al modificar un precio, actualizar también el precio incluido en
`whatsappMessage`. Si se cambia `WHATSAPP_NUMBER`, actualizar también los
`href="https://wa.me/..."` de respaldo sin JavaScript en `index.html`. Los `id`
de las pestañas no deben cambiarse sin actualizar sus `aria-controls` y
`aria-labelledby` correspondientes.

En `index.html` se editan:

- Logo, imágenes, `alt`, `width`, `height` y rutas de `assets/img/`.
- Nombre del negocio, títulos, textos y claims.
- Dirección, referencias, mapa integrado y enlace a Maps.
- Enlaces sociales y de respaldo.
- Metadatos SEO y de redes sociales. Agregar `canonical`, `og:url`, `og:image`
  y URLs absolutas cuando exista un dominio real.

---

## Qué demuestra este trabajo

- Maquetación web moderna sin dependencias.
- Arquitectura sencilla y mantenible para un sitio estático.
- Componentes renderizados dinámicamente con DOM APIs seguras.
- Separación entre estructura (`HTML`), estilos (`CSS`), datos y lógica (`JS`).
- Patrón de pestañas accesible con soporte de teclado.
- Componentes reutilizables para tarjetas y características.
- Integración con WhatsApp, Instagram, Google Maps y enlaces externos.
- SEO, responsive design, accesibilidad y rendimiento básico.
- Preparación para despliegue en GitHub Pages y Cloudflare Pages.
- Seguridad frontend: evitación de XSS, enlaces externos seguros y cabeceras
  adicionales para Cloudflare Pages.

### Fuera de alcance

- Backend
- Base de datos
- Panel de administración
- Reserva automática de turnos
- Pagos
- CMS
- Autenticación
- Multilenguaje

Los precios mostrados son de referencia y pueden variar. La atención se
organiza con turno previo.

---

## Verificación

Validación básica disponible sin instalar dependencias:

```bash
node --check script.js
git diff --check
```

No hay test runner ni suite automatizada. La CSP y el mapa deben verificarse en
el despliegue real, especialmente al usar Cloudflare Pages.

---

## Licencia y derechos

Repositorio público con fines de portfolio y evaluación. **No se concede una
licencia open source ni permiso general de reutilización.**

Consultar [`licence.md`](licence.md). El cliente conserva sus derechos sobre la
marca e imágenes; su permiso se limita a la publicación autorizada y no incluye
descarga, reutilización, modificación, distribución, comercialización ni obras
derivadas sin autorización escrita.
