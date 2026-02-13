"use client";

/**
 * 🥂 CRISTALERÍA BADGE - Micro-interacción de Lujo
 *
 * Badge flotante que aparece en estaciones de coctelería
 * con animación de brillo simulando cristal fino.
 *
 * Diferenciador clave: "100% Cristal - Sin plásticos, sin ruidos químicos"
 */

import { motion } from "framer-motion";
import { Sparkles, Award } from "lucide-react";
import { useState } from "react";

interface CristaleriaBadgeProps {
  variant?: "default" | "compact";
}

export default function CristaleriaBadge({
  variant = "default",
}: CristaleriaBadgeProps) {
  const [isHovering, setIsHovering] = useState(false);

  if (variant === "compact") {
    return (
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="inline-flex items-center gap-2 bg-gradient-to-r from-slate-100 to-slate-200 rounded-full px-3 py-1.5 border border-slate-300 shadow-sm"
      >
        <Sparkles className="w-3 h-3 text-slate-600" />
        <span className="text-xs font-medium text-slate-800">100% Cristal</span>
      </motion.div>
    );
  }

  return (
    <motion.div
      onHoverStart={() => setIsHovering(true)}
      onHoverEnd={() => setIsHovering(false)}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group cursor-pointer"
    >
      {/* Badge Principal */}
      <motion.div
        whileHover={{ scale: 1.05, y: -2 }}
        className="relative bg-gradient-to-br from-slate-50 via-white to-slate-100 rounded-2xl p-4 shadow-lg border border-slate-200 overflow-hidden"
      >
        {/* Brillo Animado (Simula Cristal) */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30"
          initial={{ x: "-100%" }}
          animate={isHovering ? { x: "100%" } : { x: "-100%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />

        {/* Contenido */}
        <div className="relative z-10 flex items-center gap-3">
          {/* Icono con Efecto de Destello */}
          <motion.div
            className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center"
            animate={isHovering ? { rotate: [0, 5, -5, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            <Award className="w-5 h-5 text-slate-700" />
          </motion.div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-sm font-bold text-slate-900">
                Compromiso 100% Cristal
              </h4>
              <motion.div
                animate={{ scale: isHovering ? [1, 1.2, 1] : 1 }}
                transition={{
                  duration: 0.3,
                  repeat: isHovering ? Infinity : 0,
                  repeatDelay: 0.5,
                }}
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
              </motion.div>
            </div>
            <p className="text-xs text-slate-600">
              Sin plásticos, sin ruidos químicos
            </p>
          </div>
        </div>

        {/* Reflejo de Cristal (Efecto Sutil) */}
        <motion.div
          className="absolute -top-1 -right-1 w-12 h-12 bg-white rounded-full blur-xl opacity-0 group-hover:opacity-40"
          animate={isHovering ? { scale: [1, 1.5, 1] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
        />
      </motion.div>

      {/* Tooltip Expandido al Hover */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={
          isHovering
            ? { opacity: 1, height: "auto" }
            : { opacity: 0, height: 0 }
        }
        className="overflow-hidden"
      >
        <div className="mt-2 bg-gradient-to-r from-slate-50 to-white rounded-xl p-3 border border-slate-200 shadow-sm">
          <ul className="space-y-1.5 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-0.5">✓</span>
              <span>Cristalería Riedel importada para realzar aromas</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-0.5">✓</span>
              <span>Copas lavadas con jabón neutro (sin químicos)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-0.5">✓</span>
              <span>Sonido elegante: no más "clink" de plástico barato</span>
            </li>
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Efecto de Brillo de Copa (Para usar en imágenes de estaciones)
 */
export function GlassShineEffect() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      initial={{ opacity: 0 }}
      whileHover={{ opacity: 1 }}
    >
      {/* Destello Diagonal */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/0 via-white/40 to-white/0"
        initial={{ x: "-100%", y: "-100%" }}
        whileHover={{ x: "100%", y: "100%" }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      {/* Partículas de Brillo */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${20 + i * 15}%`,
            top: `${10 + i * 10}%`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          whileHover={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 0.8,
            delay: i * 0.1,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        />
      ))}
    </motion.div>
  );
}
