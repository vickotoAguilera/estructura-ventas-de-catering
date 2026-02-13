/**
 * 🛒 STORE DE CARRITO DE EXPERIENCIAS
 *
 * Gestiona el estado global del "Carrito de Experiencias" usando Zustand con persistencia.
 * - Genera un UUID único para cada sesión de carrito
 * - Simula autenticación de usuario
 * - Persiste datos en localStorage
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";

// ============================================
// 📦 TIPOS DE DATOS
// ============================================

export interface CartItem {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  imageUrl: string;
  description?: string;
  videoUrl?: string;
}

export interface User {
  isLoggedIn: boolean;
  name: string;
  email: string;
  avatarUrl?: string;
}

export interface SimulatedOrder {
  cartID: string;
  timestamp: number;
  items: CartItem[];
  user: User;
  total: number;
  status: "pending" | "viewed" | "quoted";
  adminNote?: string; // Nota personalizada del admin
  proposalLink?: string; // Link de propuesta final
}

interface MenuStore {
  // Estado
  cartID: string;
  items: CartItem[];
  user: User;
  orders: SimulatedOrder[]; // Para la vista de admin
  isCartOpen: boolean;
  isAuthModalOpen: boolean;

  // Acciones del Carrito
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemsCount: () => number;

  // Acciones de UI
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  openAuthModal: () => void;
  closeAuthModal: () => void;

  // Acciones de Autenticación
  simulateLogin: (userData: Partial<User>) => void;
  logout: () => void;

  // Acciones de Administración
  submitOrder: () => void;
  getOrderByID: (cartID: string) => SimulatedOrder | undefined;
  getAllOrders: () => SimulatedOrder[];
  updateOrderStatus: (
    cartID: string,
    status: "pending" | "viewed" | "quoted",
  ) => void;
  addAdminNote: (cartID: string, note: string) => void;
  generateProposalLink: (cartID: string) => string;
}

// ============================================
// 🎲 UTILIDADES
// ============================================

/**
 * Genera un UUID versión 4 simplificado
 */
const generateUUID = (): string => {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

/**
 * Genera un ID de carrito corto y legible
 */
const generateCartID = (): string => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 7);
  return `CART-${timestamp}-${random}`.toUpperCase();
};

// ============================================
// 🏪 STORE PRINCIPAL
// ============================================

export const useMenuStore = create<MenuStore>()(
  persist(
    (set, get) => ({
      // ============================================
      // ESTADO INICIAL
      // ============================================
      cartID: generateCartID(),
      items: [],
      user: {
        isLoggedIn: false,
        name: "",
        email: "",
      },
      orders: [],
      isCartOpen: false,
      isAuthModalOpen: false,

      // ============================================
      // ACCIONES DEL CARRITO
      // ============================================

      /**
       * Añade un item al carrito (o incrementa cantidad si ya existe)
       */
      addItem: (item) => {
        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id);

          if (existingItem) {
            // Si el item ya existe, incrementar cantidad
            return {
              items: state.items.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
              ),
            };
          } else {
            // Si es nuevo, agregarlo con quantity: 1
            return {
              items: [...state.items, { ...item, quantity: 1 }],
            };
          }
        });
      },

      /**
       * Elimina un item del carrito
       */
      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }));
      },

      /**
       * Actualiza la cantidad de un item
       */
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity } : item,
          ),
        }));
      },

      /**
       * Vacía el carrito completamente
       */
      clearCart: () => {
        set({ items: [], cartID: generateCartID() });
      },

      /**
       * Calcula el total del carrito
       */
      getTotal: () => {
        const state = get();
        return state.items.reduce(
          (total, item) => total + item.price * item.quantity,
          0,
        );
      },

      /**
       * Cuenta la cantidad total de items
       */
      getItemsCount: () => {
        const state = get();
        return state.items.reduce((count, item) => count + item.quantity, 0);
      },

      // ============================================
      // ACCIONES DE UI
      // ============================================

      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      openAuthModal: () => set({ isAuthModalOpen: true }),
      closeAuthModal: () => set({ isAuthModalOpen: false }),

      // ============================================
      // ACCIONES DE AUTENTICACIÓN
      // ============================================

      /**
       * Simula el inicio de sesión con Google
       */
      simulateLogin: (userData) => {
        set({
          user: {
            isLoggedIn: true,
            name: userData.name || "Usuario Demo",
            email: userData.email || "demo@cateringcoctel.cl",
            avatarUrl:
              userData.avatarUrl ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name || "Usuario Demo")}&background=881337&color=fff`,
          },
          isAuthModalOpen: false,
        });
      },

      /**
       * Cierra sesión y limpia el carrito
       */
      logout: () => {
        set({
          user: {
            isLoggedIn: false,
            name: "",
            email: "",
          },
          items: [],
          cartID: generateCartID(),
        });
      },

      // ============================================
      // ACCIONES DE ADMINISTRACIÓN
      // ============================================

      /**
       * Envía el pedido (lo guarda en la lista de órdenes)
       */
      submitOrder: () => {
        const state = get();

        if (state.items.length === 0) {
          console.warn("No se puede enviar un pedido vacío");
          return;
        }

        const newOrder: SimulatedOrder = {
          cartID: state.cartID,
          timestamp: Date.now(),
          items: [...state.items],
          user: { ...state.user },
          total: state.getTotal(),
          status: "pending",
        };

        set((state) => ({
          orders: [...state.orders, newOrder],
        }));
      },

      /**
       * Obtiene un pedido por su ID
       */
      getOrderByID: (cartID) => {
        const state = get();
        return state.orders.find((order) => order.cartID === cartID);
      },

      /**
       * Obtiene todos los pedidos (para el dashboard de admin)
       */
      getAllOrders: () => {
        return get().orders;
      },

      /**
       * Actualiza el estado de un pedido
       */
      updateOrderStatus: (cartID, status) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.cartID === cartID ? { ...order, status } : order,
          ),
        }));
      },

      /**
       * Agrega una nota personalizada del admin
       */
      addAdminNote: (cartID, note) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.cartID === cartID ? { ...order, adminNote: note } : order,
          ),
        }));
      },

      /**
       * Genera un link de propuesta final
       */
      generateProposalLink: (cartID) => {
        const baseURL =
          typeof window !== "undefined" ? window.location.origin : "";
        const proposalLink = `${baseURL}/propuesta/${cartID}`;

        set((state) => ({
          orders: state.orders.map((order) =>
            order.cartID === cartID
              ? { ...order, proposalLink, status: "quoted" }
              : order,
          ),
        }));

        return proposalLink;
      },
    }),
    {
      name: "catering-cart-storage", // Nombre de la clave en localStorage
      partialize: (state) => ({
        // Solo persiste estos campos
        cartID: state.cartID,
        items: state.items,
        user: state.user,
        orders: state.orders,
      }),
    },
  ),
);

// ============================================
// 🎣 HOOKS AUXILIARES
// ============================================

/**
 * Hook para verificar si el carrito está vacío
 */
export const useIsCartEmpty = () => {
  return useMenuStore((state) => state.items.length === 0);
};

/**
 * Hook para obtener el estado de autenticación
 */
export const useIsAuthenticated = () => {
  return useMenuStore((state) => state.user.isLoggedIn);
};

/**
 * Hook para obtener el total formateado
 */
export const useFormattedTotal = () => {
  const total = useMenuStore((state) => state.getTotal());
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
  }).format(total);
};
