# 🎨 MOLDE MAESTRO PREMIUM - Guía de Inicio Rápido

> **Sistema reutilizable para PYMES de lujo** - Cambia de industria en minutos, no en semanas.

---

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Abrir en navegador
# http://localhost:3000
```

---

## 📁 Estructura del Proyecto

```
src/
├── theme/
│   └── config.ts              # ⚙️ CONFIGURACIÓN CENTRAL - Empieza aquí
├── store/
│   └── useMenuStore.ts        # 🛒 Estado global del carrito
├── components/
│   ├── MenuCard.tsx           # 📦 Tarjeta de producto
│   ├── CartIndicator.tsx      # 🛍️ Carrito flotante
│   ├── AuthModal.tsx          # 🔐 Modal de autenticación
│   ├── VoiceAdvice.tsx        # 🎤 Audio-Concierge (voz fundadora)
│   └── MenuShowcase.tsx       # ✨ Demostración del sistema
├── app/
│   ├── admin/simulacion/      # 👨‍💼 Panel de administración
│   ├── layout.tsx             # 🏗️ Layout global
│   └── page.tsx               # 🏠 Página principal
├── docs/
│   └── MOLD_VISION.md         # 📖 Documentación completa
└── public/
    └── audio/                 # 🔊 Clips de voz para Audio-Concierge
```

---

## 🎯 Cómo Cambiar de Rubro (Catering → Pastelería)

### 1️⃣ Edita `src/theme/config.ts`

```typescript
export const themeConfig = {
  brand: {
    name: "Pastelería Dulce", // ✏️ Cambiar nombre
    tagline: "Dulces que Enamoran", // ✏️ Cambiar slogan
    industry: "pasteleria", // ✏️ Cambiar industria
  },
  colors: {
    primary: "#FFC0CB", // 🎨 Rosa pastel (en vez de Rose-900)
    secondary: "#FFD700", // 🎨 Dorado
    accent: "#E91E63", // 🎨 Pink vibrante
  },
  contact: {
    phone: "+56912345678", // 📞 Tu teléfono
    whatsapp: "+56912345678", // 💬 Tu WhatsApp
    instagram: "@pasteleriadulce", // 📸 Tu Instagram
  },
};
```

### 2️⃣ Actualiza el contenido en `config.ts`

```typescript
content: {
  hero: {
    title: "Tartas de Autor para Ocasiones Especiales",
    subtitle: "Pastelería artesanal con ingredientes premium",
  },
  cart: {
    title: "Tu Orden",
    ctaButton: "Solicitar Cotización",
  },
}
```

### 3️⃣ Cambia los productos de ejemplo

En `MenuShowcase.tsx`, actualiza el array `menuItems`:

```typescript
const menuItems = [
  {
    id: "tarta-chocolate",
    name: "Tarta de Chocolate Premium",
    category: "Tartas",
    price: 45000,
    imageUrl: "https://tu-imagen.jpg",
    description: "Tarta de chocolate belga con ganache",
  },
  // ... más productos
];
```

¡Listo! 🎉 **Tu sitio de pastelería está funcionando**.

---

## 🛒 Sistema de "Carrito de Experiencias"

### Flujo Completo

```mermaid
graph LR
    A[Usuario navega] --> B[Añade items al carrito]
    B --> C[Presiona "Consultar Presupuesto"]
    C --> D{¿Está logueado?}
    D -->|No| E[Modal de Auth]
    E --> F[Simula login con Google]
    F --> G[Genera link de WhatsApp]
    D -->|Sí| G
    G --> H[Admin recibe pedido]
    H --> I[Dashboard /admin/simulacion]
```

### Componentes Clave

#### 📦 **MenuCard** - Tarjeta de Producto

```tsx
<MenuCard
  id="item-1"
  name="Producto Demo"
  category="Categoría"
  price={15000}
  imageUrl="/imagen.jpg"
  description="Descripción breve"
/>
```

#### 🛍️ **CartIndicator** - Carrito Flotante

- Botón flotante en esquina inferior derecha
- Badge con cantidad de items
- Drawer lateral con resumen
- Botón de checkout con WhatsApp

#### 🔐 **AuthModal** - Autenticación Simulada

- Modal premium con formulario
- Simula Google OAuth 2.0
- Guarda datos en Zustand store

---

## 🎨 Personalización de Estilos

### Paleta Quiet Luxury (Actual)

```css
--color-primary: #881337 /* Rose-900 */ --color-secondary: #b08d57
  /* Gold Matte */ --color-accent: #f59e0b /* Amber-600 */
  --color-ivory: #faf9f6 --color-charcoal: #2a2926;
```

### Cómo Cambiar Colores

1. Actualiza `themeConfig.colors` en `src/theme/config.ts`
2. Los colores se aplicarán automáticamente en:
   - Botones y CTAs
   - Gradientes
   - Badges
   - Bordes y sombras

---

## 👨‍💼 Panel de Administración

### Acceso

```
http://localhost:3000/admin/simulacion
```

### Funcionalidades

- ✅ Ver todos los pedidos recibidos
- ✅ Filtrar por ID de carrito
- ✅ Ver detalles de cada pedido (items, total, usuario)
- ✅ Estados: Pendiente / Visto / Cotizado

### Datos de Prueba

Los pedidos se almacenan en `localStorage` durante la fase de simulación.
En producción, se sincronizarán con **Sanity.io** + **PostgreSQL**.

---

## 📊 Stack Tecnológico

| Tecnología           | Propósito               | Estado          |
| -------------------- | ----------------------- | --------------- |
| **Next.js 15**       | Framework React con SSR | ✅ Implementado |
| **Tailwind CSS 4**   | Estilos utiliy-first    | ✅ Implementado |
| **Zustand**          | Estado global ligero    | ✅ Implementado |
| **Framer Motion**    | Animaciones 60fps       | ✅ Implementado |
| **Sanity.io**        | CMS headless            | 🔄 Próximo paso |
| **Google OAuth**     | Autenticación real      | 🔄 Próximo paso |
| **Cloudflare Pages** | Hosting global          | 🔄 Próximo paso |

---

## 🎓 Conceptos Clave

### 1. **Tematización Centralizada**

Todo el contenido y colores vienen de un solo archivo (`src/theme/config.ts`).
Sin "hardcoding" en componentes.

### 2. **Quiet Luxury UX**

- Espacios blancos generosos
- Tipografía serif elegante
- Animaciones suaves de 60fps
- Paleta neutra con acentos metálicos

### 3. **Modularidad Absoluta**

Cada componente es reutilizable mediante **props**.
Se adaptan automáticamente al tema configurado.

### 4. **Modo Simulación Primero**

- Desarrolla sin infraestructura compleja
- Valida UX antes de conectar APIs
- localStorage → Sanity.io (cuando estés listo)

---

## 🔄 Próximos Pasos

### Fase 2: Conexión a Sanity.io

```bash
# Instalar cliente de Sanity
npm install @sanity/client @sanity/image-url

# Configurar esquemas en Sanity Studio
# https://www.sanity.io/docs/create-a-schema
```

### Fase 3: Autenticación Real (Google OAuth)

```bash
# Configurar Google Cloud Identity
# https://console.cloud.google.com/
```

### Fase 4: Despliegue a Cloudflare Pages

```bash
# Instalar Wrangler
npm install -D wrangler

# Desplegar
npx wrangler pages deploy ./out
```

---

## 🐛 Troubleshooting

### El carrito no persiste al recargar

- ✅ **Solución:** Zustand Persist está configurado. Verifica que localStorage no esté bloqueado.

### Las animaciones se ven entrecortadas

- ✅ **Solución:** Framer Motion usa GPU acceleration. Verifica que tu navegador tenga aceleración de hardware habilitada.

### Los componentes no muestran el tema correcto

- ✅ **Solución:** Verifica que estés importando `themeConfig` desde `@/theme/config`.

---

## 📝 Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Previsualizar build
npm run start

# Ver estado del store (en DevTools)
# Zustand DevTools: https://github.com/pmndrs/zustand#devtools
```

---

## 🎯 Métricas de Éxito

- ✅ **Page Speed Score:** > 95 (Lighthouse)
- ✅ **Time to Interactive:** < 2.5s
- ✅ **Conversion Rate:** > 15%
- ✅ **Mobile Performance:** 100% responsive

---

## 🤝 Contribuir

Este es un **Molde Maestro** en evolución. Cada proyecto implementado aporta nuevos aprendizajes.

### Para reportar bugs o sugerir mejoras:

1. Documenta el caso de uso
2. Propón una solución modular
3. Valida que funcione en múltiples rubros

---

## 📚 Recursos Adicionales

- [Documentación Completa](./docs/MOLD_VISION.md)
- [Next.js 15 Docs](https://nextjs.org/docs)
- [Tailwind CSS 4](https://tailwindcss.com/docs)
- [Zustand](https://github.com/pmndrs/zustand)
- [Framer Motion](https://www.framer.com/motion/)

---

**🏗️ Construido con pasión por la arquitectura escalable y el diseño atemporal.**

> _"Un sistema bien diseñado es invisible. Solo se nota la experiencia."_
