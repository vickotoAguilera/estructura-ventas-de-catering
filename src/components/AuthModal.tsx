"use client";

/**
 * 🔐 AUTH MODAL - Modal de Simulación de Google Login
 *
 * Modal premium que aparece cuando el usuario intenta hacer checkout sin estar autenticado.
 * Simula el flujo de Google OAuth 2.0 para propósitos de desarrollo.
 */

import { motion, AnimatePresence } from "framer-motion";
import { X, Shield, CheckCircle2 } from "lucide-react";
import { useMenuStore } from "@/store/useMenuStore";
import { themeConfig } from "@/theme/config";
import { useState } from "react";

export default function AuthModal() {
  const isAuthModalOpen = useMenuStore((state) => state.isAuthModalOpen);
  const closeAuthModal = useMenuStore((state) => state.closeAuthModal);
  const simulateLogin = useMenuStore((state) => state.simulateLogin);
  const openCart = useMenuStore((state) => state.openCart);

  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  /**
   * Simula el inicio de sesión con datos ingresados
   */
  const handleSimulateLogin = () => {
    if (!userName.trim() || !userEmail.trim()) {
      alert("Por favor completa todos los campos");
      return;
    }

    simulateLogin({
      name: userName.trim(),
      email: userEmail.trim(),
    });

    // Reiniciar campos
    setUserName("");
    setUserEmail("");

    // Reabrir carrito para continuar con checkout
    setTimeout(() => {
      openCart();
    }, 300);
  };

  return (
    <AnimatePresence>
      {isAuthModalOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAuthModal}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-[60]"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
            >
              {/* Header */}
              <div className="relative bg-gradient-to-br from-rose-900 to-rose-800 p-8 text-white">
                <button
                  onClick={closeAuthModal}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-serif font-bold">
                      {themeConfig.content.auth.title}
                    </h2>
                  </div>
                </div>

                <p className="text-rose-100 text-sm">
                  {themeConfig.content.auth.description}
                </p>
              </div>

              {/* Body */}
              <div className="p-8 space-y-6">
                {/* Beneficios */}
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-stone-900">
                        Link único personalizado
                      </p>
                      <p className="text-sm text-stone-600">
                        Accede a tu carrito desde cualquier dispositivo
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-stone-900">
                        Cotización rápida
                      </p>
                      <p className="text-sm text-stone-600">
                        Envía tu selección directamente por WhatsApp
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-stone-900">
                        Sin pérdida de datos
                      </p>
                      <p className="text-sm text-stone-600">
                        Tu selección se guarda automáticamente
                      </p>
                    </div>
                  </div>
                </div>

                {/* Formulario de Simulación */}
                <div className="border-t border-stone-200 pt-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Nombre Completo
                    </label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="Ej: María González"
                      className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-rose-900 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      placeholder="Ej: maria@ejemplo.cl"
                      className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-rose-900 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Botón de Google (Simulado) */}
                <motion.button
                  onClick={handleSimulateLogin}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-rose-900 to-rose-800 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-3"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  {themeConfig.content.auth.simulateButton}
                </motion.button>

                {/* Nota de Privacidad */}
                <p className="text-xs text-center text-stone-500">
                  🔒 {themeConfig.content.auth.privacyNote}
                </p>

                {/* Modo Simulación Badge */}
                <div className="flex items-center justify-center gap-2 text-xs text-amber-700 bg-amber-50 rounded-lg py-2 px-3">
                  <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                  MODO SIMULACIÓN - Sin conexión a Google real
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
