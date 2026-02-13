"use client";

/**
 * 🛍️ CART INDICATOR - Indicador Flotante + Drawer Lateral
 *
 * Componente que muestra:
 * - Botón flotante con cantidad de items
 * - Drawer lateral deslizable con resumen del carrito
 * - Lista de items con controles de cantidad
 * - Botón de checkout que activa el flujo de autenticación
 */

import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
} from "lucide-react";
import Image from "next/image";
import { useMenuStore, useFormattedTotal } from "@/store/useMenuStore";
import { themeConfig, generateCartMessage } from "@/theme/config";
import VoiceAdvice from "./VoiceAdvice";
import { EventTimelineCompact } from "./EventTimeline";

export default function CartIndicator() {
  const isCartOpen = useMenuStore((state) => state.isCartOpen);
  const items = useMenuStore((state) => state.items);
  const user = useMenuStore((state) => state.user);
  const cartID = useMenuStore((state) => state.cartID);

  const toggleCart = useMenuStore((state) => state.toggleCart);
  const closeCart = useMenuStore((state) => state.closeCart);
  const updateQuantity = useMenuStore((state) => state.updateQuantity);
  const removeItem = useMenuStore((state) => state.removeItem);
  const getItemsCount = useMenuStore((state) => state.getItemsCount);
  const openAuthModal = useMenuStore((state) => state.openAuthModal);
  const submitOrder = useMenuStore((state) => state.submitOrder);

  const formattedTotal = useFormattedTotal();
  const itemsCount = getItemsCount();

  /**
   * Maneja el proceso de checkout
   */
  const handleCheckout = () => {
    if (!user.isLoggedIn) {
      // Si no está logueado, abrir modal de autenticación
      openAuthModal();
    } else {
      // Si está logueado, enviar pedido y abrir WhatsApp
      submitOrder();
      const message = generateCartMessage(cartID, itemsCount);
      const whatsappURL = `https://wa.me/${themeConfig.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
      window.open(whatsappURL, "_blank");
      closeCart();
    }
  };

  return (
    <>
      {/* ============================================ */}
      {/* BOTÓN FLOTANTE (FAB) */}
      {/* ============================================ */}
      <motion.button
        onClick={toggleCart}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="fixed bottom-8 right-8 z-40 w-16 h-16 bg-gradient-to-br from-rose-900 to-rose-800 text-white rounded-full shadow-2xl flex items-center justify-center hover:shadow-rose-900/50 transition-shadow"
      >
        <ShoppingBag className="w-6 h-6" />

        {/* Badge de Cantidad */}
        {itemsCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-2 -right-2 w-8 h-8 bg-amber-500 text-white text-sm font-bold rounded-full flex items-center justify-center shadow-lg"
          >
            {itemsCount}
          </motion.span>
        )}
      </motion.button>

      {/* ============================================ */}
      {/* DRAWER LATERAL */}
      {/* ============================================ */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Overlay de Fondo */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCart}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            {/* Panel Deslizable */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-stone-50 shadow-2xl z-50 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-stone-200 bg-white">
                <div>
                  <h2 className="text-2xl font-serif font-bold text-stone-900">
                    {themeConfig.content.cart.title}
                  </h2>
                  <p className="text-sm text-stone-600 mt-1">
                    {itemsCount}{" "}
                    {itemsCount === 1 ? "experiencia" : "experiencias"}
                  </p>
                </div>
                <button
                  onClick={closeCart}
                  className="w-10 h-10 rounded-full hover:bg-stone-100 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Lista de Items (Scrollable) */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-12">
                    <ShoppingBag className="w-16 h-16 text-stone-300 mb-4" />
                    <p className="text-stone-600 font-medium">
                      {themeConfig.content.cart.empty}
                    </p>
                  </div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 100 }}
                      className="bg-white rounded-xl p-4 shadow-sm flex gap-4"
                    >
                      {/* Imagen */}
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={item.imageUrl}
                          alt={`${item.name} - ${item.category}`}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1">
                        <h3 className="font-semibold text-stone-900 mb-1">
                          {item.name}
                        </h3>
                        <p className="text-xs text-stone-500 mb-2">
                          {item.category}
                        </p>
                        <p className="text-sm font-bold text-rose-900">
                          {new Intl.NumberFormat("es-CL", {
                            style: "currency",
                            currency: "CLP",
                          }).format(item.price * item.quantity)}
                        </p>
                      </div>

                      {/* Controles */}
                      <div className="flex flex-col items-end justify-between">
                        {/* Botón Eliminar */}
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-stone-400 hover:text-rose-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        {/* Cantidad */}
                        <div className="flex items-center gap-2 bg-stone-100 rounded-lg">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="w-7 h-7 flex items-center justify-center hover:bg-stone-200 rounded-l-lg transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center font-semibold text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="w-7 h-7 flex items-center justify-center hover:bg-stone-200 rounded-r-lg transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Footer: Total + Checkout */}
              {items.length > 0 && (
                <div className="border-t border-stone-200 p-6 bg-white space-y-4">
                  {/* Audio-Concierge: Recomendación Contextual */}
                  {itemsCount >= 3 && (
                    <VoiceAdvice
                      audioSrc={themeConfig.voiceAdvice.audioSources.cart}
                      founderName={themeConfig.voiceAdvice.founderName}
                      message={themeConfig.voiceAdvice.messages.cart}
                    />
                  )}

                  {/* Event Timeline: Visualizador de Cronograma */}
                  {itemsCount >= 2 && <EventTimelineCompact />}

                  {/* Total */}
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium text-stone-700">
                      Total Estimado
                    </span>
                    <span className="text-2xl font-bold text-rose-900">
                      {formattedTotal}
                    </span>
                  </div>

                  {/* Nota de Estimación */}
                  <p className="text-xs text-stone-500 text-center">
                    *Precio referencial. Cotización final sujeta a detalles del
                    evento.
                  </p>

                  {/* Botón de Checkout */}
                  <motion.button
                    onClick={handleCheckout}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-rose-900 to-rose-800 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {themeConfig.content.cart.ctaButton}
                  </motion.button>

                  {/* ID de Carrito (Solo si está logueado) */}
                  {user.isLoggedIn && (
                    <p className="text-xs text-center text-stone-500">
                      ID de pedido: <span className="font-mono">{cartID}</span>
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
