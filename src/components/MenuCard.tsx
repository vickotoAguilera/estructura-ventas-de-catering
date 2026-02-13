"use client";

/**
 * 📦 MENUCARD - Tarjeta de Producto con Animación Fly-to-Cart
 *
 * Componente reutilizable para mostrar items del menú con:
 * - Imagen del producto
 * - Información (nombre, categoría, precio)
 * - Botón "+" con animación de partícula volando al carrito
 * - Efecto hover premium (Quiet Luxury)
 */

import { motion, useAnimate } from "framer-motion";
import { Plus, Play } from "lucide-react";
import { useMenuStore } from "@/store/useMenuStore";
import { useState } from "react";
import Image from "next/image";

interface MenuCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
  description?: string;
  videoUrl?: string;
}

export default function MenuCard({
  id,
  name,
  category,
  price,
  imageUrl,
  description,
  videoUrl,
}: MenuCardProps) {
  const addItem = useMenuStore((state) => state.addItem);
  const openCart = useMenuStore((state) => state.openCart);
  const [scope, animate] = useAnimate();
  const [isAnimating, setIsAnimating] = useState(false);

  /**
   * Animación "Fly to Cart" cuando se añade un item
   */
  const handleAddToCart = async () => {
    if (isAnimating) return;

    setIsAnimating(true);

    // Añadir item al store
    addItem({
      id,
      name,
      category,
      price,
      imageUrl,
      description,
      videoUrl,
    });

    // Animación de partícula volando
    if (scope.current) {
      await animate(
        scope.current,
        {
          scale: [1, 1.2, 0.8],
          opacity: [1, 0.8, 0],
          y: [0, -60],
          x: [0, 40],
        },
        {
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1], // easeOutExpo
        },
      );
    }

    // Abrir carrito brevemente para feedback visual
    openCart();

    setIsAnimating(false);
  };

  const formattedPrice = new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
  }).format(price);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
    >
      {/* Imagen del Producto */}
      <div className="relative h-64 overflow-hidden bg-stone-100">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          className="w-full h-full"
        >
          <Image
            src={imageUrl}
            alt={`${name} - ${category}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </motion.div>

        {/* Overlay con Video Button (si existe) */}
        {videoUrl && (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.1, opacity: 1 }}
              className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <Play className="w-5 h-5 text-rose-900 ml-0.5" />
            </motion.button>
          </div>
        )}

        {/* Badge de Categoría */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/95 backdrop-blur-sm rounded-full text-xs font-medium text-stone-700">
            {category}
          </span>
        </div>
      </div>

      {/* Contenido */}
      <div className="p-6">
        <h3 className="text-xl font-serif font-bold text-stone-900 mb-2">
          {name}
        </h3>

        {description && (
          <p className="text-sm text-stone-600 mb-4 line-clamp-2">
            {description}
          </p>
        )}

        {/* Footer: Precio + Botón */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-rose-900">{formattedPrice}</p>
            <p className="text-xs text-stone-500 mt-0.5">por persona</p>
          </div>

          {/* Botón Add to Cart */}
          <motion.button
            ref={scope}
            onClick={handleAddToCart}
            disabled={isAnimating}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-12 h-12 rounded-full bg-gradient-to-br from-rose-900 to-rose-800 text-white shadow-md hover:shadow-xl transition-shadow duration-300 flex items-center justify-center disabled:opacity-50"
          >
            <Plus className="w-6 h-6" />

            {/* Ripple Effect */}
            <motion.span
              className="absolute inset-0 rounded-full bg-rose-800"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={isAnimating ? { scale: 1.5, opacity: 0 } : {}}
              transition={{ duration: 0.4 }}
            />
          </motion.button>
        </div>
      </div>

      {/* Borde Sutil (Quiet Luxury) */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-stone-900/5 pointer-events-none" />
    </motion.div>
  );
}
