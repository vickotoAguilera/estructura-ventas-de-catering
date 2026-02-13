"use client";

/**
 * 💎 CONCIERGE MODE MODAL
 *
 * Modal del administrador para:
 * - Ver detalles completos del pedido
 * - Escribir nota personalizada de la fundadora
 * - Generar link de propuesta final con animación de sobre de lujo
 */

import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles, Mail, Copy, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useMenuStore, type SimulatedOrder } from "@/store/useMenuStore";
import { themeConfig } from "@/theme/config";
import Image from "next/image";

interface ConciergeModeModalProps {
  order: SimulatedOrder | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ConciergeModeModal({
  order,
  isOpen,
  onClose,
}: ConciergeModeModalProps) {
  const [adminNote, setAdminNote] = useState(order?.adminNote || "");
  const [proposalGenerated, setProposalGenerated] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const addAdminNote = useMenuStore((state) => state.addAdminNote);
  const generateProposalLink = useMenuStore(
    (state) => state.generateProposalLink,
  );

  if (!order) return null;

  const handleSaveNote = () => {
    addAdminNote(order.cartID, adminNote);
  };

  const handleGenerateProposal = () => {
    const link = generateProposalLink(order.cartID);
    setProposalGenerated(true);
  };

  const handleCopyLink = () => {
    if (order.proposalLink) {
      navigator.clipboard.writeText(order.proposalLink);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP",
    }).format(price);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60]"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl my-8 overflow-hidden"
            >
              {/* Header */}
              <div className="relative bg-gradient-to-br from-rose-900 to-rose-800 p-8 text-white">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Mail className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-serif font-bold mb-2">
                      Modo Concierge
                    </h2>
                    <p className="text-rose-100">
                      Personaliza la propuesta para {order.user.name}
                    </p>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto">
                {/* Detalles del Pedido */}
                <div>
                  <h3 className="text-xl font-serif font-bold text-stone-900 mb-4">
                    Detalles del Pedido
                  </h3>
                  <div className="grid grid-cols-2 gap-4 bg-stone-50 rounded-xl p-4">
                    <div>
                      <p className="text-sm text-stone-600">ID de Carrito</p>
                      <p className="font-mono font-bold text-rose-900">
                        {order.cartID}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-stone-600">Total Estimado</p>
                      <p className="font-bold text-stone-900">
                        {formatPrice(order.total)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-stone-600">Cliente</p>
                      <p className="font-semibold text-stone-900">
                        {order.user.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-stone-600">Email</p>
                      <p className="text-sm text-stone-700">
                        {order.user.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Items Seleccionados */}
                <div>
                  <h3 className="text-xl font-serif font-bold text-stone-900 mb-4">
                    Experiencias Seleccionadas
                  </h3>
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 bg-white border border-stone-200 rounded-xl p-4"
                      >
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={item.imageUrl}
                            alt={`${item.name} - ${item.category}`}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-stone-900">
                            {item.name}
                          </h4>
                          <p className="text-xs text-stone-600">
                            {item.category} • x{item.quantity}
                          </p>
                        </div>
                        <p className="font-bold text-rose-900">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Nota de la Fundadora */}
                <div>
                  <h3 className="text-xl font-serif font-bold text-stone-900 mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500" />
                    Nota Personalizada de {themeConfig.brand.name}
                  </h3>
                  <textarea
                    value={adminNote}
                    onChange={(e) => setAdminNote(e.target.value)}
                    placeholder={`Ej: "${order.user.name.split(" ")[0]}, para tus ${order.items.reduce((sum, item) => sum + item.quantity, 0)} experiencias seleccionadas te sugiero..."`}
                    className="w-full h-32 px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-rose-900 focus:border-transparent outline-none transition-all resize-none"
                  />
                  <button
                    onClick={handleSaveNote}
                    className="mt-3 px-4 py-2 bg-stone-900 text-white rounded-lg text-sm font-medium hover:bg-stone-800 transition-colors flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Guardar Nota
                  </button>
                </div>

                {/* Generar Propuesta */}
                <div className="border-t border-stone-200 pt-8">
                  <h3 className="text-xl font-serif font-bold text-stone-900 mb-4">
                    Propuesta Final
                  </h3>

                  {!proposalGenerated && !order.proposalLink ? (
                    <motion.button
                      onClick={handleGenerateProposal}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
                    >
                      <Mail className="w-5 h-5" />
                      Generar Link de Propuesta de Lujo
                    </motion.button>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gradient-to-br from-amber-50 to-rose-50 rounded-xl p-6 border border-amber-200"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-stone-900 mb-2">
                            ✨ Propuesta Generada
                          </h4>
                          <p className="text-sm text-stone-700 mb-3">
                            Comparte este link con el cliente para que vea su
                            propuesta personalizada:
                          </p>
                          <div className="flex items-center gap-2 bg-white rounded-lg p-3 border border-stone-200">
                            <code className="flex-1 text-xs font-mono text-stone-700 overflow-x-auto">
                              {order.proposalLink}
                            </code>
                            <button
                              onClick={handleCopyLink}
                              className="px-3 py-1.5 bg-stone-900 text-white rounded-lg text-xs font-medium hover:bg-stone-800 transition-colors flex items-center gap-1.5 flex-shrink-0"
                            >
                              {linkCopied ? (
                                <>
                                  <CheckCircle className="w-3 h-3" />
                                  Copiado
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  Copiar
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
