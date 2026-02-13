"use client";

/**
 * ⏱️ EVENT TIMELINE - Planificador Inmersivo
 *
 * Visualiza la línea de tiempo del evento según los items del carrito.
 * El cliente deja de comprar "comida" y empieza a comprar un "evento planificado".
 *
 * Lógica:
 * - Lee items del carrito
 * - Asigna horarios automáticamente basándose en el tipo de item
 * - Dibuja línea de tiempo animada con Framer Motion
 * - Efecto: Hiper-personalización y visualización del flujo del evento
 */

import { motion, AnimatePresence } from "framer-motion";
import { Clock, Sparkles, UtensilsCrossed, Wine, Cake } from "lucide-react";
import { useMenuStore } from "@/store/useMenuStore";
import { useMemo } from "react";

interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  items: string[];
}

// Mapeo de categorías a momentos del evento
const categoryTimeMapping: Record<string, { time: string; moment: string }> = {
  Coctelería: { time: "19:00", moment: "Cóctel de Bienvenida" },
  Banquetería: { time: "21:30", moment: "Cena Principal" },
  "Carritos Gourmet": { time: "23:30", moment: "Bajón Gourmet" },
};

export default function EventTimeline() {
  const items = useMenuStore((state) => state.items);

  /**
   * Genera la línea de tiempo basándose en los items del carrito
   */
  const timeline = useMemo(() => {
    const events: TimelineEvent[] = [];

    // Agrupar items por categoría
    const groupedByCategory: Record<string, string[]> = {};
    items.forEach((item) => {
      if (!groupedByCategory[item.category]) {
        groupedByCategory[item.category] = [];
      }
      groupedByCategory[item.category].push(item.name);
    });

    // Generar eventos de timeline
    Object.entries(groupedByCategory).forEach(([category, itemNames]) => {
      const mapping = categoryTimeMapping[category];
      if (mapping) {
        events.push({
          time: mapping.time,
          title: mapping.moment,
          description: `${itemNames.length} experiencia${itemNames.length > 1 ? "s" : ""} seleccionada${itemNames.length > 1 ? "s" : ""}`,
          icon:
            category === "Coctelería"
              ? Wine
              : category === "Banquetería"
                ? UtensilsCrossed
                : Cake,
          color:
            category === "Coctelería"
              ? "rose"
              : category === "Banquetería"
                ? "amber"
                : "violet",
          items: itemNames,
        });
      }
    });

    // Ordenar por horario
    events.sort((a, b) => a.time.localeCompare(b.time));

    return events;
  }, [items]);

  if (timeline.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-stone-50 to-stone-100 rounded-3xl p-8 shadow-lg"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-900 to-rose-800 flex items-center justify-center">
          <Clock className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-serif font-bold text-stone-900">
            Tu Evento Planificado
          </h3>
          <p className="text-sm text-stone-600">
            Cronograma estimado basado en tu selección
          </p>
        </div>
      </div>

      {/* Timeline Visual */}
      <div className="relative">
        {/* Línea Vertical Conectora */}
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "100%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute left-6 top-0 w-0.5 bg-gradient-to-b from-rose-900 via-amber-500 to-violet-600"
        />

        {/* Eventos */}
        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {timeline.map((event, index) => (
              <motion.div
                key={`${event.time}-${index}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.15 }}
                className="relative flex gap-6 items-start"
              >
                {/* Icono con Pulso */}
                <div className="relative flex-shrink-0">
                  <motion.div
                    className={`w-12 h-12 rounded-full bg-${event.color}-100 flex items-center justify-center z-10 relative`}
                    whileHover={{ scale: 1.1 }}
                  >
                    <event.icon className={`w-6 h-6 text-${event.color}-900`} />
                  </motion.div>

                  {/* Efecto de Pulso */}
                  <motion.div
                    className={`absolute inset-0 rounded-full bg-${event.color}-400`}
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>

                {/* Contenido */}
                <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`text-2xl font-bold text-${event.color}-900`}
                        >
                          {event.time}
                        </span>
                        <Sparkles className="w-4 h-4 text-amber-500" />
                      </div>
                      <h4 className="text-xl font-serif font-bold text-stone-900">
                        {event.title}
                      </h4>
                      <p className="text-sm text-stone-600 mt-1">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Lista de Items */}
                  <div className="mt-4 space-y-2">
                    {event.items.map((itemName, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.15 + idx * 0.05 }}
                        className="flex items-center gap-2 text-sm text-stone-700"
                      >
                        <div
                          className={`w-2 h-2 rounded-full bg-${event.color}-500`}
                        />
                        {itemName}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer con Nota */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: timeline.length * 0.15 + 0.3 }}
        className="mt-8 bg-gradient-to-r from-amber-50 to-rose-50 rounded-xl p-4 border border-amber-200"
      >
        <p className="text-xs text-center text-stone-700">
          ⏱️ <strong>Horarios estimados.</strong> Tu event planner ajustará los
          tiempos exactos según el flujo de tu evento.
        </p>
      </motion.div>

      {/* Badge de Diferenciación */}
      <div className="mt-4 text-center">
        <span className="inline-flex items-center gap-2 text-xs text-rose-900 bg-rose-50 rounded-full py-2 px-4 border border-rose-200">
          <Sparkles className="w-3 h-3" />
          Planificación Inmersiva - No compras comida, diseñas una experiencia
        </span>
      </div>
    </motion.div>
  );
}

/**
 * Versión Compacta para el Carrito Lateral
 */
export function EventTimelineCompact() {
  const items = useMenuStore((state) => state.items);

  const timeline = useMemo(() => {
    const events: { time: string; title: string }[] = [];
    const categories = new Set(items.map((item) => item.category));

    categories.forEach((category) => {
      const mapping = categoryTimeMapping[category];
      if (mapping) {
        events.push({ time: mapping.time, title: mapping.moment });
      }
    });

    return events.sort((a, b) => a.time.localeCompare(b.time));
  }, [items]);

  if (timeline.length === 0) return null;

  return (
    <div className="bg-stone-50 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-4 h-4 text-stone-700" />
        <span className="text-sm font-semibold text-stone-900">Cronograma</span>
      </div>
      <div className="space-y-2">
        {timeline.map((event, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center gap-2 text-xs text-stone-700"
          >
            <span className="font-mono font-bold text-rose-900">
              {event.time}
            </span>
            <span>→</span>
            <span>{event.title}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
