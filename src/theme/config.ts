/**
 * 🎨 CONFIGURACIÓN CENTRALIZADA DE TEMATIZACIÓN
 *
 * Este archivo es el corazón del "Molde Maestro".
 * Para cambiar de rubro (Catering → Pastelería), solo ajusta:
 * 1. brand: Nombre de la empresa
 * 2. colors: Paleta de colores (primario, secundario, acento)
 * 3. content: Textos, títulos y descripciones base
 * 4. contact: Información de contacto
 * 5. menu: Estructura de categorías y productos
 */

// ============================================
// 🏢 IDENTIDAD DE MARCA
// ============================================
export const themeConfig = {
  brand: {
    name: "Catering Coctel",
    tagline: "Experiencias Gastronómicas Únicas",
    description: "Catering de lujo para eventos inolvidables",
    industry: "catering", // catering | pasteleria | hotel | joyeria
  },

  // ============================================
  // 🎨 PALETA DE COLORES (Quiet Luxury)
  // ============================================
  colors: {
    primary: "#881337", // Rose-900 (para catering elegante)
    secondary: "#B08D57", // Gold Matte (acentos metálicos)
    accent: "#F59E0B", // Amber-600 (llamadas a la acción)
    neutral: {
      ivory: "#FAF9F6", // Fondo principal
      charcoal: "#2A2926", // Textos oscuros
      stone: "#78716C", // Textos secundarios
    },
  },

  // ============================================
  // ✍️ TIPOGRAFÍA
  // ============================================
  typography: {
    serif: "Playfair Display, Georgia, serif",
    sans: "Inter, -apple-system, sans-serif",
    mono: "JetBrains Mono, monospace",
  },

  // ============================================
  // 📞 INFORMACIÓN DE CONTACTO
  // ============================================
  contact: {
    phone: "+56912345678",
    email: "contacto@cateringcoctel.cl",
    whatsapp: "+56912345678",
    instagram: "@cateringcoctel",
    address: "Las Condes, Santiago, Chile",
  },

  // ============================================
  // 📋 CONTENIDO BASE (Textos Reutilizables)
  // ============================================
  content: {
    hero: {
      title: "Experiencias Gastronómicas que Transforman tus Eventos",
      subtitle:
        "Catering de lujo con estaciones interactivas y coctelería de autor",
      cta: "Cotizar Evento",
    },
    about: {
      title: "Más de 15 Años Creando Experiencias Únicas",
      description:
        "Especializados en catering premium para eventos corporativos y sociales de alto nivel.",
    },
    cart: {
      title: "Tu Selección",
      empty: "Aún no has agregado experiencias a tu carrito",
      ctaButton: "Consultar Presupuesto",
      continueButton: "Seguir Explorando",
    },
    auth: {
      title: "Identifícate para No Perder tu Selección",
      description:
        "Para enviarte un link único con tu carrito personalizado, necesitamos identificarte con Google.",
      simulateButton: "Simular Google Login",
      privacyNote: "Solo usamos tus datos para personalizar tu experiencia.",
    },
    admin: {
      title: "Panel de Administración - Pedidos Recibidos",
      filterPlaceholder: "Buscar por ID de carrito...",
      emptyState: "No hay pedidos en el sistema",
    },
  },

  // ============================================
  // � AUDIO-CONCIERGE (Voice-Driven Trust)
  // ============================================
  voiceAdvice: {
    founderName: "Catherine",
    founderRole: "Fundadora & Chef Ejecutiva",
    audioSources: {
      cart: "/audio/advice-cart.mp3",
      stations: "/audio/advice-stations.mp3",
      dietary: "/audio/advice-dietary.mp3",
      general: "/audio/advice-general.mp3",
    },
    messages: {
      cart: "Escuchar recomendación de Catherine para tu evento",
      stations: "¿Por qué elegimos esta cristalería?",
      dietary: "Consejos sobre opciones veganas y sin gluten",
      general: "Consejo personalizado de la fundadora",
    },
  },

  // ============================================
  // �🍽️ ESTRUCTURA DE MENÚ (Ejemplo Base)
  // ============================================
  menuCategories: [
    {
      id: "banqueteria",
      name: "Banquetería",
      description: "Platos principales para eventos formales",
      icon: "UtensilsCrossed",
    },
    {
      id: "cocteleria",
      name: "Coctelería",
      description: "Tragos de autor y bebidas premium",
      icon: "Wine",
    },
    {
      id: "carritos",
      name: "Carritos Gourmet",
      description: "Estaciones interactivas móviles",
      icon: "ShoppingCart",
    },
  ],

  // ============================================
  // 🎯 CONFIGURACIÓN UX
  // ============================================
  ux: {
    animationSpeed: "0.5s", // Duración de transiciones
    easing: "cubic-bezier(0.4, 0, 0.2, 1)", // Curva de animación
    mobileBreakpoint: "768px", // Breakpoint para móvil
    maxContentWidth: "1280px", // Ancho máximo de contenido
    borderRadius: {
      small: "0.5rem",
      medium: "1rem",
      large: "1.5rem",
    },
  },

  // ============================================
  // 💎 CONFIGURACIÓN QUIET LUXURY
  // ============================================
  quietLuxury: {
    spacing: {
      section: "8rem", // Espaciado entre secciones
      element: "2rem", // Espaciado entre elementos
    },
    shadows: {
      subtle: "0 1px 3px rgba(0,0,0,0.05)",
      medium: "0 4px 6px rgba(0,0,0,0.07)",
      large: "0 10px 15px rgba(0,0,0,0.1)",
    },
  },
};

// ============================================
// 🔄 HELPERS DE CONFIGURACIÓN
// ============================================

/**
 * Obtiene el color primario del tema
 */
export const getPrimaryColor = () => themeConfig.colors.primary;

/**
 * Obtiene el número de WhatsApp formateado
 */
export const getWhatsAppURL = (message: string) => {
  const phone = themeConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};

/**
 * Genera un mensaje de WhatsApp con el ID del carrito
 */
export const generateCartMessage = (cartID: string, itemsCount: number) => {
  const baseURL = typeof window !== "undefined" ? window.location.origin : "";
  return (
    `Hola ${themeConfig.brand.name}! 👋\n\n` +
    `Mi ID de pedido es: *${cartID}*\n` +
    `Tengo ${itemsCount} ${itemsCount === 1 ? "experiencia seleccionada" : "experiencias seleccionadas"}.\n\n` +
    `Puedes ver mi selección completa en:\n${baseURL}/admin/simulacion?cart=${cartID}`
  );
};

/**
 * Tipo auxiliar para validar industrias soportadas
 */
export type Industry = "catering" | "pasteleria" | "hotel" | "joyeria";

export default themeConfig;
