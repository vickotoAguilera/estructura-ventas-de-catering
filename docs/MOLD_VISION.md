# 🏗️ MOLDE MAESTRO PREMIUM - Arquitectura para PYMES de Lujo

> **Versión:** 1.0.0  
> **Fecha:** 13 de febrero de 2026  
> **Objetivo:** Sistema 100% reutilizable para cambiar de industria ajustando solo la capa de datos y tema visual

---

## 🚀 Stack Tecnológico

| Componente        | Tecnología                         | Propósito                               |
| ----------------- | ---------------------------------- | --------------------------------------- |
| **Frontend**      | Next.js 15 (App Router) + React 19 | SSR, RSC, optimización automática       |
| **Estilos**       | Tailwind CSS 4.0 (CSS-first)       | Utilidades modulares, tema centralizado |
| **CMS**           | Sanity.io                          | Gestión de contenido (Plan gratuito)    |
| **Hosting**       | Cloudflare Pages                   | Hosting global ultra-rápido             |
| **Auth**          | Google Cloud Identity (OAuth 2.0)  | Autenticación sin fricción              |
| **Estado Global** | Zustand + Persist                  | Carrito persistente sin DB pesada       |

---

## 🛠️ Capas del Molde

### 1️⃣ Capa de Tematización (`src/theme/config.ts`)

**Toda la identidad visual está centralizada aquí.** Cambiar de "Catering" a "Pastelería" implica:

- ✅ Cambiar el objeto `colors` (ej: de Rose-900 a Pastel-Pink)
- ✅ Cambiar el objeto `content` (textos base y placeholders)
- ✅ Cambiar los esquemas de Sanity (tipos de productos)

```typescript
// Ejemplo de configuración intercambiable
export const themeConfig = {
  brand: "Catering Coctel", // Cambiar a "Pastelería Dulce"
  colors: {
    primary: "#881337", // Rose-900 → #FFC0CB (Pastel Pink)
    secondary: "#B08D57", // Gold Matte → #FFD700 (Gold)
    accent: "#F59E0B", // Amber-600 → #E91E63 (Pink)
  },
  content: {
    hero: {
      title: "Experiencias Gastronómicas Únicas",
      subtitle: "Catering de lujo para eventos inolvidables",
    },
  },
};
```

### 2️⃣ Motor de "Carrito de Experiencias"

En lugar de una compra tradicional, el molde usa un sistema de **Cotización Dinámica**:

- 🛒 El usuario agrega "ítems" a una lista de deseos
- 🔑 Se genera un **UUID** (ID único) para cada sesión de carrito
- 🔒 **Lógica de Cierre:** El sistema obliga a una auto-identificación rápida con Google para generar el link final

**Flujo de Usuario:**

```
1. Usuario navega → 2. Añade items al carrito → 3. Presiona "Consultar Presupuesto"
   ↓
4. Si no está logueado → Modal de Google Login (Simulado)
   ↓
5. Se genera link único de WhatsApp con cartID
   ↓
6. Administrador recibe link y accede al dashboard para ver selección
```

### 3️⃣ Sistema de Envío Inteligente

**WhatsApp Bridge:** Genera mensajes dinámicos que incluyen el link del carrito simulado.

```javascript
// Ejemplo de mensaje generado
const message = `Hola, mi ID de pedido es ${cartID}. 
Puedes ver mi selección en: ${baseURL}/admin/view/${cartID}`;

const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
```

**Admin View:** El dueño del negocio recibe el link, entra a su dashboard y ve exactamente lo que el cliente eligió, filtrado por su ID único.

---

## 🧪 Fase Actual: Modo SIMULACIÓN

Para el desarrollo inicial del molde, el sistema opera de forma aislada:

| Componente        | Implementación Simulada             | Implementación Final            |
| ----------------- | ----------------------------------- | ------------------------------- |
| **Base de Datos** | `localStorage` (Zustand Persist)    | Sanity.io + PostgreSQL (Vercel) |
| **Autenticación** | Modal simulado → `isLoggedIn: true` | Google Cloud Identity OAuth 2.0 |
| **Contenido**     | Archivos JSON locales               | API de Sanity.io                |
| **Hosting**       | `npm run dev`                       | Cloudflare Pages                |

---

## 📋 Reglas de Oro para la IA

### 1. **Modularidad Absoluta**

- ❌ No "hardcodear" textos en componentes
- ✅ Todo debe venir del archivo de configuración del tema (`src/theme/config.ts`)

### 2. **Quiet Luxury UX**

- ✨ Espacios blancos amplios (padding generoso)
- 🔤 Tipografía Serif elegante (Playfair Display, Cormorant)
- 🎞️ Animaciones de **60fps** (Framer Motion con GPU acceleration)
- 🎨 Paleta neutra con acentos metálicos (Ivory, Charcoal, Gold Matte)

### 3. **Escalabilidad**

- 📦 Si se agrega una nueva sección, debe adaptarse a cualquier rubro mediante **props**
- 🔧 Componentes deben ser **reutilizables** y **composables**

### 4. **Integración Progresiva**

```
Fase 1: Simulación Local (localStorage)
  ↓
Fase 2: Conexión a Sanity.io (CMS)
  ↓
Fase 3: Autenticación Real (Google OAuth)
  ↓
Fase 4: Despliegue a Cloudflare Pages
```

---

## 🎤 Voice-Driven Trust (Confianza a través de la Voz)

### Concepto

El **Audio-Concierge** es una característica diferenciadora que humaniza la experiencia digital. En lugar de leer texto plano, el usuario puede **escuchar consejos personalizados** de la fundadora (o figura emblemática de la marca) mientras navega.

### Ventaja Competitiva

- 🎯 **Vínculo emocional:** La voz humana crea conexión "tú a tú" que ninguna banquetera industrial puede replicar
- 🔊 **Multisensorial:** Combina visual + audio para una experiencia inmersiva
- 💎 **Señal de lujo:** Solo marcas premium invierten en este nivel de detalle
- 🧠 **Memorabilidad:** La voz genera recordación de marca superior que el texto

### Implementación en el Molde

#### 1️⃣ **Esquemas de Sanity (CMS)**

Cada producto o categoría debe incluir un campo `adviceAudio`:

```typescript
// schemas/product.ts (Sanity Studio)
export default {
  name: "product",
  type: "document",
  fields: [
    {
      name: "name",
      type: "string",
      title: "Nombre del Producto",
    },
    {
      name: "adviceAudio",
      type: "file",
      title: "Audio de Recomendación",
      description:
        "Clip de 15-30 segundos con consejo personalizado de Catherine",
      options: {
        accept: "audio/mp3,audio/wav,audio/mpeg",
      },
    },
    // ... otros campos
  ],
};
```

#### 2️⃣ **Componente VoiceAdvice.tsx**

Botón minimalista con:

- Icono `Volume2` de Lucide React
- Animación de onda de sonido durante reproducción
- Estética Quiet Luxury (stone-100, rounded-full, transiciones suaves)

#### 3️⃣ **Contextos de Uso**

El Audio-Concierge aparece en momentos clave:

| Sección                      | Mensaje de Ejemplo                                                                        |
| ---------------------------- | ----------------------------------------------------------------------------------------- |
| **Carrito (5+ items)**       | "Para 50 invitados, te recomiendo agregar la barra pro de gin tonics..."                  |
| **Estaciones de Coctelería** | "Nuestra barra premium usa cristalería Riedel porque el vaso correcto realza el aroma..." |
| **Dietas Especiales**        | "Tenemos opciones veganas increíbles que sorprenden hasta a los carnívoros..."            |
| **FAQ de Logística**         | "Llegamos 3 horas antes para que tú solo disfrutes tu evento..."                          |

#### 4️⃣ **Generación de Voz (Producción)**

**Modo Desarrollo:** Usa archivo MP3 simulado en `/public/audio/advice.mp3`

**Modo Producción:** Herramientas de IA Voice Cloning:

- [ElevenLabs](https://elevenlabs.io/) - Calidad premium, clonación de voz realista
- [Play.ht](https://play.ht/) - Alternativa con mejor pricing
- [Resemble.ai](https://www.resemble.ai/) - Control fino de entonación

**Proceso:**

1. Cliente graba 10-15 minutos de muestra de voz
2. Plataforma de IA entrena modelo personalizado
3. Generas clips específicos con texto customizado
4. Subes archivos a Sanity.io como assets

#### 5️⃣ **Beneficios Técnicos**

- ✅ **Ligero:** Archivos MP3 de 15-30 seg (~200-500KB)
- ✅ **Cacheable:** Cloudflare CDN sirve audio globalmente
- ✅ **Accesibilidad:** Usuarios con dificultades de lectura se benefician
- ✅ **Escalable:** Mismo componente funciona para cualquier rubro

### Ejemplo de Configuración

```typescript
// src/theme/config.ts
export const themeConfig = {
  voiceAdvice: {
    founderName: "Catherine",
    founderRole: "Fundadora & Chef Ejecutiva",
    audioSources: {
      cart: "/audio/advice-cart.mp3",
      stations: "/audio/advice-stations.mp3",
      dietary: "/audio/advice-dietary.mp3",
    },
    messages: {
      cart: "Escuchar recomendación de Catherine para tu evento",
      stations: "¿Por qué elegimos esta cristalería?",
      dietary: "Consejos sobre opciones veganas y sin gluten",
    },
  },
};
```

### Diferenciación en el Mercado

**Banqueteras tradicionales en Santiago:**

- ❌ Formularios web genéricos
- ❌ Emails automáticos sin personalidad
- ❌ Atención telefónica con operadores rotando

**Tu marca con Audio-Concierge:**

- ✅ Voz de la fundadora guiando la experiencia
- ✅ Consejos contextuales basados en la selección
- ✅ Sensación de "tengo a Catherine asesorándome"

---

## 📋 Reglas de Oro para la IA (continuación)

---

## 🎯 Componentes Clave del Sistema

### **Store de Estado Global** (`src/store/useMenuStore.ts`)

```typescript
interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

interface MenuStore {
  cartID: string; // UUID único
  items: CartItem[]; // Items seleccionados
  user: {
    isLoggedIn: boolean;
    name: string;
    email: string;
  };
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  simulateLogin: (userData: User) => void;
}
```

### **Componentes UI Principales**

1. **MenuCard.tsx** - Tarjeta de producto con animación "fly-to-cart"
2. **CartIndicator.tsx** - Botón flotante + Drawer lateral
3. **AuthModal.tsx** - Modal de simulación de Google Login
4. **AdminView** (`/admin/simulacion`) - Dashboard de administración

---

## 🚀 Próximos Pasos

### **Iteración Catering Coctel** (Actual)

- ✅ Implementar sistema de carrito con Zustand
- ✅ Crear componentes reutilizables con animaciones
- ✅ Configurar tematización centralizada
- 🔄 Simular flujo completo de cotización

### **Expansión a Otros Rubros**

1. **Pastelería de Lujo**
   - Cambiar `themeConfig` (Rosa pastel, gold)
   - Ajustar esquemas Sanity (tartas, postres)
   - Mantener misma lógica de carrito

2. **Hotel Boutique**
   - Cambiar a colores tierra (Beige, Terracota)
   - Ajustar esquemas (habitaciones, servicios)
   - Sistema de reservas en lugar de cotización

3. **Joyería Premium**
   - Paleta metálica (Platinum, Gold, Silver)
   - Ajustar esquemas (joyas, piedras)
   - Añadir galería con zoom de alta resolución

---

## 📊 Métricas de Éxito

| Indicador               | Objetivo                                  |
| ----------------------- | ----------------------------------------- |
| **Page Speed Score**    | > 95 (Lighthouse)                         |
| **Time to Interactive** | < 2.5s                                    |
| **Conversion Rate**     | > 15% (usuarios que completan cotización) |
| **Bounce Rate**         | < 30%                                     |
| **Mobile Performance**  | 100% responsive                           |

---

## 🔐 Seguridad y Privacidad

- 🔒 Datos sensibles en variables de entorno (`.env.local`)
- 🛡️ Validación de inputs con Zod
- 🔑 OAuth 2.0 con refresh tokens
- 📝 Cumplimiento GDPR (consentimiento explícito)

---

## 📝 Notas de Implementación

### **Instalación de Dependencias**

```bash
npm install zustand
npm install @sanity/client @sanity/image-url
npm install clsx tailwind-merge
npm install lucide-react framer-motion
```

### **Estructura de Carpetas**

```
src/
├── theme/
│   └── config.ts          # 🎨 Tematización centralizada
├── store/
│   └── useMenuStore.ts    # 🛒 Estado global del carrito
├── components/
│   ├── MenuCard.tsx       # 📦 Tarjeta de producto
│   ├── CartIndicator.tsx  # 🛍️ Indicador flotante
│   └── AuthModal.tsx      # 🔐 Modal de login
├── app/
│   ├── admin/
│   │   └── simulacion/
│   │       └── page.tsx   # 👨‍💼 Vista de administración
│   └── page.tsx           # 🏠 Página principal
└── lib/
    └── sanity.ts          # 📡 Cliente de Sanity
```

---

## � Escalabilidad Multi-SME: De Catering a Cualquier Industria

El "Molde Maestro" fue diseñado con **características premium adaptables** que pueden replicarse en cualquier negocio de servicios de lujo. A continuación, cómo adaptar cada característica de vanguardia:

### 🎨 Adaptive Vibe - Sistema de UI Adaptativa

**Concepto:** La UI cambia de tema según la sección que el usuario explora (+10 segundos = cambio de tema).

| Industria      | Secciones Detectadas                     | Temas Adaptativos                                                    |
| -------------- | ---------------------------------------- | -------------------------------------------------------------------- |
| **Catering**   | Empresas, Bodas, Social, Quinceañeras    | Corporativo (azul), Romántico (rosa), Festivo (dorado)               |
| **Pastelería** | Tortas de Boda, Cumpleaños, Corporativo  | Elegante (blanco/oro), Infantil (pastel), Profesional (gris/negro)   |
| **Hotel**      | Spa, Eventos, Habitaciones, Gastronomía  | Relajante (verde agua), Celebración (dorado), Confort (beige cálido) |
| **Joyería**    | Compromiso, Cumpleaños, Aniv anniversary | Romántico (rosa/oro), Celebración (azul/plata), Lujo (negro/dorado)  |

**Archivo a Modificar:** [`src/hooks/useAdaptiveVibe.tsx`](../src/hooks/useAdaptiveVibe.tsx)

```typescript
// Ejemplo: Pastelería
const themePresets = {
  default: { primary: "#FFC0CB", secondary: "#FFD700", accent: "#E91E63" },
  wedding: { primary: "#FFFFFF", secondary: "#D4AF37", accent: "#F8B500" },
  birthday: { primary: "#FFB6C1", secondary: "#87CEEB", accent: "#FFA07A" },
  corporate: { primary: "#2C3E50", secondary: "#BDC3C7", accent: "#3498DB" },
};
```

**Beneficio:** Los clientes sienten que la web "los entiende" - la UI refleja su intención de compra antes de que la expresen verbalmente.

---

### 📅 Event Timeline - Visualizador de Cronograma

**Concepto:** Genera un cronograma visual del evento basado en las categorías de productos seleccionados.

| Industria      | Categorías → Horarios                                                        | Visualización                                  |
| -------------- | ---------------------------------------------------------------------------- | ---------------------------------------------- |
| **Catering**   | Coctelería → 19:00, Banquetería → 21:30, Carritos de Bar → 23:30             | Línea de tiempo con íconos de copas y platos   |
| **Pastelería** | Torta Principal → 22:00, Mesa Dulce → 20:00, Postres Individuales → 23:00    | Cronograma con íconos de pasteles y cupcakes   |
| **Hotel**      | Check-in → 15:00, Spa → 17:00, Cena → 20:00, Amenities Noche → 22:00         | Timeline con íconos de llaves, spa, restaurant |
| **Florería**   | Ceremonia → 16:00, Cocktail → 18:00, Recepción → 19:00, Bridal Bouquet → TOD | Secuencia con íconos de ramos y arreglos       |

**Archivo a Modificar:** [`src/components/EventTimeline.tsx`](../src/components/EventTimeline.tsx)

```typescript
// Ejemplo: Pastelería
const categoryTimeMapping: Record<string, string> = {
  "Torta Principal": "22:00",
  "Mesa Dulce": "20:00",
  "Postres Individuales": "23:00",
  "Snacks Dulces": "19:30",
};
```

**Beneficio:** El cliente no compra "productos sueltos" - compra una **experiencia cronometrada y profesional**. Esto justifica precios premium.

---

### 💎 Cristalería Real - Micro-Interacción de Lujo

**Concepto:** Badge animado que destaca un compromiso premium diferenciador.

| Industria      | Badge Adaptado                                    | Mensaje de Lujo                                                |
| -------------- | ------------------------------------------------- | -------------------------------------------------------------- |
| **Catering**   | "100% Cristal - Sin plásticos"                    | Riedel cristalería, jabón neutro, sonido elegante              |
| **Pastelería** | "Ingredientes Orgánicos Certificados"             | Harina europea, mantequilla Normandía, chocolate Valrhona      |
| **Hotel**      | "Sábanas Egipcias 1000 Hilos"                     | Algodón egipcio, cambio diario, lavado profesional             |
| **Cosmética**  | "Cruelty-Free Certificado"                        | Sin pruebas en animales, envases reciclables, fórmulas veganas |
| **Joyería**    | "Oro Ético Certificado - Conflicto Free Diamonds" | Oro 18k trazable, diamantes Kimberley Process                  |

**Archivo a Modificar:** [`src/components/CristaleriaBadge.tsx`](../src/components/CristaleriaBadge.tsx)

```typescript
// Ejemplo: Pastelería
export default function OrganicBadge({ variant = "default" }) {
  return (
    <div className="relative group">
      <div className="px-4 py-2 bg-emerald-50 border-2 border-emerald-500 rounded-full">
        <span className="text-xs font-semibold text-emerald-900">
          🌿 Ingredientes Orgánicos Certificados
        </span>
      </div>
      {/* Tooltip con beneficios */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-emerald-900 text-white rounded-lg opacity-0 group-hover:opacity-100">
        <p className="text-xs">
          ✓ Harina europea certificada
          <br />
          ✓ Mantequilla de Normandía
          <br />✓ Chocolate Valrhona premium
        </p>
      </div>
    </div>
  );
}
```

**Beneficio:** Comunicación visual instantánea de **valores premium** - el cliente sabe que está pagando por calidad, no por marketing.

---

### 🎯 Admin Dashboard - Modo Concierge

**Concepto:** El administrador puede escribir notas personalizadas y generar propuestas de lujo.

| Industria      | Nota Personalizada Ejemplo                                                                           | Link de Propuesta                         |
| -------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| **Catering**   | "María, para tus 150 invitados sugiero el Menú Signature con estación de sushi en vivo..."           | `midomain.com/propuesta/signature-sushi`  |
| **Pastelería** | "Valentina, tu torta de 3 pisos en fondant francés estará lista el viernes. Incluyo caja de lujo..." | `midomain.com/propuesta/wedding-3tiers`   |
| **Hotel**      | "Sr. González, reservé la suite presidencial con upgrade a spa incluido para su aniversario..."      | `midomain.com/propuesta/presidential-spa` |
| **Arquitecto** | "Familia Rojas, preparé 3 renders de la remodelación con materiales sustentables. Ver aquí..."       | `midomain.com/propuesta/remodel-eco`      |
| **Fotógrafo**  | "Laura, tu sesión pre-boda incluye álbum italiano y 200 fotos retocadas. Preview aquí..."            | `midomain.com/propuesta/preboda-album`    |

**Archivo a Modificar:** [`src/components/ConciergeModeModal.tsx`](../src/components/ConciergeModeModal.tsx)

```typescript
// La nota se guarda en el store y el link se genera dinámicamente
addAdminNote(orderID, "Tu mensaje personalizado aquí...");
const proposalLink = generateProposalLink(orderID); // Genera URL única
```

**Beneficio:** Convierte una cotización fría en una **experiencia humana y lujosa** - el cliente siente que hay una persona dedicada a su proyecto.

---

### 🔧 Checklist de Adaptación a Nueva Industria

| Paso | Acción                                                     | Archivo(s) a Modificar                                             |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------ |
| 1️⃣   | Cambiar colores y tipografía                               | `src/theme/config.ts`                                              |
| 2️⃣   | Definir categorías de productos/servicios                  | `src/store/useMenuStore.ts` (tipos CartItem)                       |
| 3️⃣   | Configurar temas adaptativos                               | `src/hooks/useAdaptiveVibe.tsx`                                    |
| 4️⃣   | Mapear categorías a cronograma                             | `src/components/EventTimeline.tsx`                                 |
| 5️⃣   | Personalizar badge de lujo                                 | `src/components/CristaleriaBadge.tsx`                              |
| 6️⃣   | Ajustar textos de admin (notas, propuestas)                | `src/components/ConciergeModeModal.tsx`                            |
| 7️⃣   | (Opcional) Conectar a Sanity.io con nuevos esquemas        | `sanity/schemas/` (crear esquemas de productos)                    |
| 8️⃣   | (Opcional) Configurar autenticación real                   | Google Cloud Identity + `src/lib/auth.ts`                          |
| 9️⃣   | (Opcional) Implementar analytics de secciones visitadas    | Integrar Google Analytics 4 o Plausible con eventos personalizados |
| 🔟   | (Opcional) Optimizar imágenes con `next/image` y prioridad | Reemplazar `<img>` por `<Image />` en todos los componentes        |

---

## �🎓 Lecciones Aprendidas

1. **Quiet Luxury** requiere sutileza en cada detalle (colores, animaciones, tipografía)
2. **Modularidad** desde el inicio facilita la reutilización
3. **Simulación primero** permite validar UX sin infraestructura compleja
4. **TypeScript estricto** previene errores en escalabilidad

---

**🔄 Este documento es un organismo vivo** - se actualizará con cada nuevo aprendizaje y proyecto implementado.
