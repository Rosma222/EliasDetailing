# Especificaciones Funcionales: ELIA.S DETAILING

## 1. Datos del Negocio
- **Nombre:** ELIA.S DETAILING
- **Ubicación:** Wilde 2830 (entre Castelli y Garay), Mar del Plata, Buenos Aires, Argentina.
- **Modalidad de atención:** Atención exclusiva con turno previo (NO incluir grilla de horarios fijos; aclarar siempre que se trabaja con reserva de turno).
- **Archivos gráficos provistos en `assets/img/`:**
  - `assets/img/logo.png` (Logo oficial con efecto tornasolado/holográfico y contorno negro).
  - `assets/img/hero-auto.jpg` (Foto de auto negro con espuma activa para la portada).

## 2. Identidad Visual y Paleta de Colores (Dark Mode Holográfico)
Diseñar una interfaz moderna, oscura y sofisticada que haga resaltar el logo tornasolado y la foto del vehículo:
- **Fondo principal (`--bg-primary`):** `#090A0F` (Negro carbono profundo).
- **Fondo de tarjetas (`--bg-card`):** `#131620` con borde sutil `rgba(255, 255, 255, 0.08)` y efecto glassmorphism suave.
- **Texto principal (`--text-primary`):** `#F8FAFC` (Blanco humo).
- **Texto secundario (`--text-secondary`):** `#94A3B8` (Gris acero).
- **Color de acento principal (`--accent-cyan`):** `#00E5FF` (Cian eléctrico extraído del logo).
- **Color de acento secundario (`--accent-magenta`):** `#FF2A85` (Magenta neón del logo).
- **Degradado holográfico (`--gradient-holo`):** `linear-gradient(135deg, #00E5FF 0%, #A855F7 50%, #FF2A85 100%)` para usar sutilmente en bordes destacados (Plan Premium) y efectos hover.
- **Botón WhatsApp (`--whatsapp-green`):** `#25D366` con texto oscuro/blanco de alto contraste.

## 3. Secciones Obligatorias

### A. Header / Navegación
- Mostrar `assets/img/logo.png` a la izquierda (con altura controlada, ej. `45px` a `55px` para que sea nítido y no ocupe demasiado alto).
- Enlaces suaves (smooth scroll) a: *Servicios*, *Galería*, *Ubicación*.
- Menú hamburguesa funcional en móviles hecho con JS puro.

### B. Hero Section (Portada)
- Usar `assets/img/hero-auto.jpg`. En escritorio, se puede usar un layout dividido (texto y CTA a la izquierda, imagen encuadrada a la derecha con degradado hacia el fondo negro) o fondo completo con overlay oscuro (`rgba(9, 10, 15, 0.72)`) y `object-position: center` para que el frente del auto negro con espuma siempre sea visible.
- **Badge superior:** `"ATENCIÓN EXCLUSIVA CON TURNO PREVIO"`
- **Título H1:** `"Lavado artesanal y detallado para tu vehículo"`
- **Subtítulo:** `"Cuidamos cada superficie con productos pH neutro y terminación de exhibición en Mar del Plata."`
- **Botón CTA Principal:** `"Reservar turno por WhatsApp"` (abre chat general de consulta).

### C. Catálogo de Servicios y Precios (Interactivo con JS)
- **Estructura de Datos:** Definir todos los vehículos, planes, precios y detalles en una constante estructurada (`SERVICES_DATA`) al inicio de `script.js` para facilitar futuras actualizaciones de precios.
- **Interfaz:** Sistema de pestañas (Tabs) en JS puro para alternar entre: **Autos**, **Motos** y **Camionetas** (por defecto activa "Autos").
- **Tarjetas Comparativas:**
  - Mostrar 2 tarjetas por categoría: **Plan Básico** y **Plan Premium**.
  - Destacar la tarjeta **Premium** con un borde con `--gradient-holo` y una insignia `"RECOMENDADO"`.
  - Mostrar el **precio en tamaño grande** debajo del nombre del plan.
  - Listar cada ítem con un check (`✓`) en color `--accent-cyan`.
  - Botón **"Reservar este servicio"** en cada tarjeta que abra WhatsApp con el mensaje exacto codificado.

#### Detalle de Servicios y Precios:
1. **Autos**
   - **Básico — `$15.000`**
     - Aspirado completo
     - Lavado con shampoo pH neutro
     - Encerado rápido
     - *WhatsApp:* `"Hola Elias Detailing! Quiero reservar turno para Lavado de Auto - Plan Básico ($15.000)"`
   - **Premium — `$20.000`** *(Destacado)*
     - Pre-lavado con shampoo pH neutro
     - Lavado detallado de llantas
     - Limpieza de guardabarros
     - Encerado protector
     - Aspirado profundo
     - Limpieza externa con aire
     - Acondicionado externo e interno
     - *WhatsApp:* `"Hola Elias Detailing! Quiero reservar turno para Lavado de Auto - Plan Premium ($20.000)"`

2. **Motos**
   - **Básico — `$6.000`**
     - Lavado con shampoo pH neutro
     - Acondicionado de cubiertas y plásticos
     - *WhatsApp:* `"Hola Elias Detailing! Quiero reservar turno para Lavado de Moto - Plan Básico ($6.000)"`
   - **Premium — `$8.000`** *(Destacado)*
     - Pre-lavado con shampoo pH neutro
     - Encerado protector
     - Acondicionado de cubiertas y plásticos
     - *WhatsApp:* `"Hola Elias Detailing! Quiero reservar turno para Lavado de Moto - Plan Premium ($8.000)"`

3. **Camionetas**
   - **Básico — `$20.000`**
     - Lavado con shampoo pH neutro
     - Limpieza de llantas
     - Acondicionado de llantas, plásticos exteriores e interiores
     - Encerado protector
     - Aspirado completo
     - *WhatsApp:* `"Hola Elias Detailing! Quiero reservar turno para Lavado de Camioneta - Plan Básico ($20.000)"`
   - **Premium — `$25.000`** *(Destacado)*
     - Pre-lavado con shampoo pH neutro
     - Limpieza de llantas
     - Encerado protector
     - Aspirado profundo
     - Limpieza con aire
     - Acondicionado externo e interno
     - *WhatsApp:* `"Hola Elias Detailing! Quiero reservar turno para Lavado de Camioneta - Plan Premium ($25.000)"`

- **Nota aclaratoria al pie:** *"Los precios son de referencia y pueden variar. Trabajamos con turno previo."*

### D. Galería y Comunidad (Instagram)
- Grilla visual de 4 a 6 tarjetas de trabajos realizados (preparada con placeholders para fotos de `magnific.com` o trabajos propios).
- Llamado a la acción claro con el estilo visual del logo para visitar el perfil oficial de Instagram (`const INSTAGRAM_URL = "https://www.instagram.com/elia.sdetailing";`) con texto: `"Seguinos en Instagram para ver más resultados y trabajos"`.

### E. Ubicación y Contacto (Footer)
- **Dirección destacada:** `Wilde 2830 (entre Castelli y Garay), Mar del Plata.`
- **Modalidad:** `Atención personalizada con reserva de turno.` (Sin grilla de horarios).
- **Mapa:** `<iframe>` de Google Maps centrado en **Wilde 2830, Mar del Plata**, responsivo, con `loading="lazy"` y filtro CSS opcional sutil para que no encandile en el modo oscuro.
- **Botón flotante de WhatsApp** fijo en la esquina inferior derecha (`const WHATSAPP_NUMBER = "5492235963210";`).
