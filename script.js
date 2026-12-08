/* ==========================================================================
   ELIA.S DETAILING — JavaScript Vanilla ES6+, sin dependencias
   --------------------------------------------------------------------------
   Secciones editables:
   1. WHATSAPP_NUMBER: número internacional, solo dígitos (sin + ni espacios).
   2. WHATSAPP_GENERAL_MESSAGE: mensaje de consulta / reserva general.
   3. INSTAGRAM_URL / MAPS_URL: perfiles externos (enlace Maps también en HTML).
   4. SERVICES_DATA: vehículos, planes, precios, features y mensajes exactos.
   5. Rutas de imágenes: logo/hero/galería se editan en index.html; si agregás
      imágenes desde magnific.com, usá rutas locales verificadas bajo assets/img/.
   No se construye HTML desde strings. Todo contenido dinámico se inserta
   con textContent / createElement y atributos controlados.
   ========================================================================== */

"use strict";

/* --------------------------------------------------------------------------
   CONFIGURACIÓN EDITABLE
   -------------------------------------------------------------------------- */

// EDITAR NÚMERO DE WHATSAPP: formato internacional sin "+", sin espacios ni guiones.
// Ejemplo provisto por SPEC.md: 5492235963210
const WHATSAPP_NUMBER = "5492233058867";

// Mensaje usado por CTA principal, header, footer y botón flotante.
// No incluye precios ni horarios inventados; siempre pide reserva de turno.
const WHATSAPP_GENERAL_MESSAGE =
  "Hola Elias Detailing! Quiero consultar disponibilidad y reservar un turno.";

// Perfil oficial de Instagram. Este enlace también aparece en index.html.
const INSTAGRAM_URL = "https://www.instagram.com/elia.sdetailing";

// Enlace externo a Google Maps. El iframe de mapa se edita en index.html.
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Wilde%202830%2C%20Mar%20del%20Plata";

/* --------------------------------------------------------------------------
   SERVICES_DATA — catálogo completo para editar textos, precios y mensajes
   --------------------------------------------------------------------------
   Una entrada por vehículo. Cada vehículo tiene exactamente dos planes.
   - price: string literal; no se calcula ni se convierte moneda.
   - recommended: true marca Plan Premium con insignia RECOMENDADO + gradiente.
   - features: array de strings; cada item se renderiza con check ✓.
   - whatsappMessage: mensaje exacto que WhatsApp recibirá ya decodificado.
   - id / tabId / panelId: no cambiar sin actualizar ids ARIA en index.html.
   - label / serviceName: nombre visible y nombre usado en reservas.
   -------------------------------------------------------------------------- */

const SERVICES_DATA = {
  autos: {
    id: "autos",
    label: "Autos",
    serviceName: "Lavado de Auto",
    tabId: "tab-autos",
    panelId: "panel-autos",
    plans: [
      {
        id: "basico",
        name: "Plan Básico",
        price: "$15.000", // EDITAR PRECIO + el precio incluido en whatsappMessage
        recommended: false,
        features: [
          "Aspirado completo",
          "Lavado con shampoo pH neutro",
          "Encerado rápido",
        ],
        whatsappMessage:
          "Hola Elias Detailing! Quiero reservar turno para Lavado de Auto - Plan Básico ($15.000)", // EDITAR MENSAJE
      },
      {
        id: "premium",
        name: "Plan Premium",
        price: "$20.000", // EDITAR PRECIO + el precio incluido en whatsappMessage
        recommended: true,
        features: [
          "Pre-lavado con shampoo pH neutro",
          "Lavado detallado de llantas",
          "Limpieza de guardabarros",
          "Encerado protector",
          "Aspirado profundo",
          "Limpieza externa con aire",
          "Acondicionado externo e interno",
        ],
        whatsappMessage:
          "Hola Elias Detailing! Quiero reservar turno para Lavado de Auto - Plan Premium ($20.000)", // EDITAR MENSAJE
      },
    ],
  },

  motos: {
    id: "motos",
    label: "Motos",
    serviceName: "Lavado de Moto",
    tabId: "tab-motos",
    panelId: "panel-motos",
    plans: [
      {
        id: "basico",
        name: "Plan Básico",
        price: "$6.000", // EDITAR PRECIO + el precio incluido en whatsappMessage
        recommended: false,
        features: [
          "Lavado con shampoo pH neutro",
          "Acondicionado de cubiertas y plásticos",
        ],
        whatsappMessage:
          "Hola Elias Detailing! Quiero reservar turno para Lavado de Moto - Plan Básico ($6.000)", // EDITAR MENSAJE
      },
      {
        id: "premium",
        name: "Plan Premium",
        price: "$8.000", // EDITAR PRECIO + el precio incluido en whatsappMessage
        recommended: true,
        features: [
          "Pre-lavado con shampoo pH neutro",
          "Encerado protector",
          "Acondicionado de cubiertas y plásticos",
        ],
        whatsappMessage:
          "Hola Elias Detailing! Quiero reservar turno para Lavado de Moto - Plan Premium ($8.000)", // EDITAR MENSAJE
      },
    ],
  },

  camionetas: {
    id: "camionetas",
    label: "Camionetas",
    serviceName: "Lavado de Camioneta",
    tabId: "tab-camionetas",
    panelId: "panel-camionetas",
    plans: [
      {
        id: "basico",
        name: "Plan Básico",
        price: "$20.000", // EDITAR PRECIO + el precio incluido en whatsappMessage
        recommended: false,
        features: [
          "Lavado con shampoo pH neutro",
          "Limpieza de llantas",
          "Acondicionado de llantas, plásticos exteriores e interiores",
          "Encerado protector",
          "Aspirado completo",
        ],
        whatsappMessage:
          "Hola Elias Detailing! Quiero reservar turno para Lavado de Camioneta - Plan Básico ($20.000)", // EDITAR MENSAJE
      },
      {
        id: "premium",
        name: "Plan Premium",
        price: "$25.000", // EDITAR PRECIO + el precio incluido en whatsappMessage
        recommended: true,
        features: [
          "Pre-lavado con shampoo pH neutro",
          "Limpieza de llantas",
          "Encerado protector",
          "Aspirado profundo",
          "Limpieza con aire",
          "Acondicionado externo e interno",
        ],
        whatsappMessage:
          "Hola Elias Detailing! Quiero reservar turno para Lavado de Camioneta - Plan Premium ($25.000)", // EDITAR MENSAJE
      },
    ],
  },
};

/* --------------------------------------------------------------------------
   UTILIDADES SEGURAS DE DOM
   -------------------------------------------------------------------------- */

/**
 * Crea un elemento sin construir HTML. El texto siempre se asigna a textContent.
 * @param {string} tagName
 * @param {string} [className=""]
 * @param {string} [text=""]
 * @returns {HTMLElement}
 */
function createElementSafe(tagName, className = "", text = "") {
  const element = document.createElement(tagName);

  if (className) {
    element.className = className;
  }

  if (text !== "") {
    element.textContent = text;
  }

  return element;
}

function hasVehicle(vehicleId) {
  return Object.prototype.hasOwnProperty.call(SERVICES_DATA, vehicleId);
}

/* --------------------------------------------------------------------------
   WHATSAPP
   -------------------------------------------------------------------------- */

/**
 * Normaliza el número a dígitos internacionales. No valida país; configurar
 * WHATSAPP_NUMBER con código país + código área + número local (ej. 549...).
 */
function normalizeWhatsAppNumber(value) {
  return String(value ?? "").replace(/\D/g, "");
}

/**
 * Construye un enlace wa.me. El mensaje se codifica con encodeURIComponent,
 * conservando tildes, signos, precios, espacios y signos de exclamación.
 * @param {string} message Mensaje completo que recibirá el chat.
 * @returns {string}
 */
function buildWhatsAppUrl(message = WHATSAPP_GENERAL_MESSAGE) {
  const phone = normalizeWhatsAppNumber(WHATSAPP_NUMBER);
  const messageText = String(message ?? "");
  const encodedMessage = encodeURIComponent(messageText);
  const phonePart = phone ? `/${phone}` : "";

  // Si se vacía WHATSAPP_NUMBER, wa.me permite elegir contacto; configurar
  // el número para que los reservas vayan directamente al lavadero.
  return `https://wa.me${phonePart}?text=${encodedMessage}`;
}

/**
 * @param {string} vehicleId autos | motos | camionetas
 * @param {string} planId basico | premium
 * @returns {string|null}
 */
function buildServiceWhatsAppUrl(vehicleId, planId) {
  if (!hasVehicle(vehicleId)) {
    return null;
  }

  const vehicle = SERVICES_DATA[vehicleId];
  const plan = vehicle.plans.find((item) => item.id === planId);

  return plan ? buildWhatsAppUrl(plan.whatsappMessage) : null;
}

/** Fija href + seguridad + comportamiento externo sin eliminar la navegación. */
function setWhatsAppLink(anchor, message) {
  if (!(anchor instanceof HTMLAnchorElement)) {
    return;
  }

  anchor.href = buildWhatsAppUrl(message);
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
}

function initWhatsAppLinks(root = document) {
  const generalLinks = root.querySelectorAll("[data-whatsapp-general]");

  for (const link of generalLinks) {
    setWhatsAppLink(link, WHATSAPP_GENERAL_MESSAGE);

    // Reescribir href justo antes de abrir, sin preventDefault ni window.open.
    link.addEventListener("click", () => {
      setWhatsAppLink(link, WHATSAPP_GENERAL_MESSAGE);
    });
  }
}

/* --------------------------------------------------------------------------
   RENDERIZADO DE CADA VEHÍCULO
   -------------------------------------------------------------------------- */

function createFeatureItem(feature) {
  const item = createElementSafe("li", "service-card__feature");
  const check = createElementSafe("span", "service-card__check", "✓");
  const label = createElementSafe("span", "service-card__feature-label", feature);

  check.setAttribute("aria-hidden", "true");
  item.append(check, label);

  return item;
}

function createServiceCard(vehicle, plan) {
  const card = createElementSafe(
    "article",
    `service-card service-card--${plan.id}${plan.recommended ? " service-card--premium" : ""}`,
  );

  const titleId = `${vehicle.id}-${plan.id}-title`;
  card.setAttribute("aria-labelledby", titleId);

  if (plan.recommended) {
    const badge = createElementSafe("span", "service-card__badge", "RECOMENDADO");
    card.append(badge);
  }

  const title = createElementSafe("h3", "service-card__name", plan.name); // EDITAR NOMBRE DEL PLAN en SERVICES_DATA
  title.id = titleId;

  const price = createElementSafe("p", "service-card__price", plan.price); // PRECIO en SERVICES_DATA
  price.setAttribute("aria-label", `Precio ${plan.price}`);

  const featuresTitle = createElementSafe("p", "sr-only", "Incluye");
  const features = createElementSafe("ul", "service-card__features");

  for (const feature of plan.features) {
    features.append(createFeatureItem(feature)); // FEATURES en SERVICES_DATA
  }

  const cta = createElementSafe("a", "button button--whatsapp service-card__cta", "Reservar este servicio");
  const whatsappUrl = buildServiceWhatsAppUrl(vehicle.id, plan.id);

  if (whatsappUrl) {
    cta.href = whatsappUrl; // MENSAJE DE WHATSAPP en SERVICES_DATA
  }

  cta.target = "_blank";
  cta.rel = "noopener noreferrer";
  cta.dataset.whatsappService = "true";
  cta.dataset.vehicle = vehicle.id;
  cta.dataset.plan = plan.id;

  card.append(title, price, featuresTitle, features, cta);

  return card;
}

/**
 * Reemplaza el contenido del panel con dos tarjetas seguras (Básico/Premium).
 * @param {string} vehicleId
 * @param {HTMLElement} panel
 */
function renderVehicle(vehicleId, panel) {
  if (!hasVehicle(vehicleId) || !(panel instanceof HTMLElement)) {
    return false;
  }

  const vehicle = SERVICES_DATA[vehicleId];
  const grid = createElementSafe("div", "service-grid");
  const cards = vehicle.plans.map((plan) => createServiceCard(vehicle, plan));

  grid.append(...cards);
  panel.replaceChildren(grid); // Sustitución segura, nunca inyección HTML

  return true;
}

/* --------------------------------------------------------------------------
   PESTAÑAS AUTOS / MOTOS / CAMIONETAS — ARIA + teclado
   -------------------------------------------------------------------------- */

function initVehicleTabs(root = document.querySelector("[data-vehicle-tabs]")) {
  if (!(root instanceof HTMLElement)) {
    return;
  }

  const tabs = Array.from(root.querySelectorAll('[role="tab"][data-vehicle]'));
  const panels = Array.from(root.querySelectorAll("[data-vehicle-panel]"));
  const status = root.querySelector("[data-vehicle-status]");

  if (tabs.length === 0) {
    return;
  }

  let activeVehicleId = "autos";

  function getValidVehicleId(value, fallback = "autos") {
    return typeof value === "string" && hasVehicle(value) ? value : fallback;
  }

  function panelForVehicle(vehicleId) {
    return document.getElementById(SERVICES_DATA[vehicleId].panelId);
  }

  function activateVehicle(vehicleId, { focusTab = false } = {}) {
    const nextVehicleId = getValidVehicleId(vehicleId, activeVehicleId);

    if (!hasVehicle(nextVehicleId)) {
      return false;
    }

    activeVehicleId = nextVehicleId;
    const vehicle = SERVICES_DATA[activeVehicleId];
    const activePanel = panelForVehicle(activeVehicleId);

    for (const tab of tabs) {
      const isActive = tab.dataset.vehicle === activeVehicleId;
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
      tab.classList.toggle("is-active", isActive);
    }

    for (const panel of panels) {
      panel.hidden = panel.dataset.vehiclePanel !== activeVehicleId;
    }

    if (activePanel instanceof HTMLElement) {
      renderVehicle(activeVehicleId, activePanel);
    }

    if (status instanceof HTMLElement) {
      status.textContent = `${vehicle.label} seleccionado`;
    }

    if (focusTab) {
      const activeTab = tabs.find((tab) => tab.dataset.vehicle === activeVehicleId);
      if (activeTab) {
        activeTab.focus();
      }
    }

    return true;
  }

  function handleTabKeydown(event) {
    if (!(event.target instanceof Element)) {
      return;
    }

    const currentTab = event.target.closest('[role="tab"]');

    if (!currentTab || !root.contains(currentTab)) {
      return;
    }

    const currentIndex = tabs.indexOf(currentTab);

    if (currentIndex === -1) {
      return;
    }

    const lastIndex = tabs.length - 1;
    let nextIndex = currentIndex;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = lastIndex;
        break;
      default:
        return; // Enter / Space siguen el comportamiento nativo del <button>.
    }

    event.preventDefault();
    const nextVehicleId = tabs[nextIndex].dataset.vehicle;
    activateVehicle(nextVehicleId, { focusTab: true });
  }

  for (const tab of tabs) {
    tab.addEventListener("click", () => {
      activateVehicle(tab.dataset.vehicle);
    });
  }

  root.addEventListener("keydown", handleTabKeydown);

  const requestedInitial = tabs.find((tab) => tab.getAttribute("aria-selected") === "true");
  activeVehicleId = getValidVehicleId(requestedInitial?.dataset.vehicle, "autos");
  activateVehicle(activeVehicleId);
}

/* --------------------------------------------------------------------------
   MENÚ MÓVIL
   -------------------------------------------------------------------------- */

function initMobileMenu() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");

  if (!(toggle instanceof HTMLButtonElement) || !(menu instanceof HTMLElement)) {
    return;
  }

  let isOpen = false;

  function setOpen(nextOpen) {
    isOpen = nextOpen;
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    menu.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
  }

  toggle.addEventListener("click", () => {
    setOpen(!isOpen);
  });

  for (const link of menu.querySelectorAll("a")) {
    link.addEventListener("click", () => {
      setOpen(false);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!isOpen || !(event.target instanceof Node)) {
      return;
    }

    if (!menu.contains(event.target) && !toggle.contains(event.target)) {
      setOpen(false);
    }
  });

  const desktopQuery = window.matchMedia("(min-width: 48rem)");
  const handleViewportChange = (event) => {
    if (event.matches && isOpen) {
      setOpen(false);
    }
  };

  if (typeof desktopQuery.addEventListener === "function") {
    desktopQuery.addEventListener("change", handleViewportChange);
  }
}

/* --------------------------------------------------------------------------
   UI SECUNDARIA + INICIALIZACIÓN
   -------------------------------------------------------------------------- */

/** Sincroniza Instagram y Maps con una única configuración editable. */
function initExternalLinks(root = document) {
  for (const link of root.querySelectorAll("[data-instagram-link]")) {
    if (!(link instanceof HTMLAnchorElement)) continue;

    link.href = INSTAGRAM_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  for (const link of root.querySelectorAll("[data-maps-link]")) {
    if (!(link instanceof HTMLAnchorElement)) continue;

    link.href = MAPS_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
}

function initCurrentYear() {
  const currentYear = document.querySelector("[data-current-year]");

  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }
}

function init() {
  initMobileMenu();
  initVehicleTabs(document.querySelector("[data-vehicle-tabs]"));
  initWhatsAppLinks(document);
  initExternalLinks(document);
  initCurrentYear();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}

/* INSTAGRAM_URL y MAPS_URL sincronizan los enlaces marcados en index.html.
   Los atributos href estáticos sirven como fallback sin JavaScript. */