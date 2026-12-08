# Contexto y Reglas del Proyecto: Lavadero Artesanal

## 1. Objetivo
Construir un sitio web tipo One-Page moderno, rápido, responsivo (Mobile-First) y seguro para un lavadero artesanal de vehículos.

## 2. Stack Tecnológico (Estricto)
- **HTML5 semántico** (`index.html`).
- **CSS3 moderno** (`styles.css`) usando Variables CSS (`:root`), Flexbox y CSS Grid.
- **JavaScript Vanilla (ES6+)** (`script.js`) puro, modular y limpio.
- **Hosting destino:** Cloudflare Pages (archivos 100% estáticos listos para desplegar sin paso de compilación/build).

## 3. GUARDRAILS (Lo que ESTÁ PROHIBIDO hacer)
- **NO** instalar ni usar frameworks o librerías de JS/CSS (Prohibido React, Vue, Next.js, Tailwind, Bootstrap, jQuery, Sass).
- **NO** crear archivos `package.json`, `node_modules` ni usar bundlers (Vite, Webpack). Debe funcionar abriendo `index.html` directamente o subiendo la carpeta a Cloudflare Pages.
- **NO** dejar claves de API, tokens privados ni secretos en el código frontend.
- **NO** inventar URLs de imágenes rotas. Utilizar placeholders semánticos con atributos `alt` descriptivos donde irán las imágenes descargadas de `magnific.com` (ej. `assets/img/hero-auto.webp`, `assets/img/servicio-moto.webp`).
- **NO** usar `innerHTML` con datos dinámicos sin sanitizar para evitar vulnerabilidades XSS.

## 4. Seguridad y Buenas Prácticas (Cloudflare Pages)
- Incluir metaetiquetas de seguridad básicas y buenas prácticas SEO en `index.html`.
- Todo enlace externo (`target="_blank"` para WhatsApp, Instagram y Maps) debe incluir obligatoriamente `rel="noopener noreferrer"`.
- Incluir un archivo `_headers` en la raíz compatible con Cloudflare Pages con cabeceras de seguridad básicas (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`).

## 5. Estructura de Archivos Esperada
/
├── index.html
├── styles.css
├── script.js
├── _headers
└── assets/
    └── img/ (carpeta lista para las imágenes de magnific.com)
