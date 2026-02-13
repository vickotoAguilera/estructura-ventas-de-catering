"use client";

import { motion } from "framer-motion";
import { Utensils, GlassWater, Briefcase } from "lucide-react";

const cards = [
  {
    title: "Estaciones Gourmet",
    description:
      "Carritos de hamburguesas premium, fajitas y hot dogs gourmet.",
    icon: Utensils,
  },
  {
    title: "Open Bar Pro",
    description:
      "Cristalería propia, cero plástico y estaciones de coctelería móviles.",
    icon: GlassWater,
  },
  {
    title: "Snack Bar Corporativo",
    description: "Ensaladas y almuerzos ligeros para oficinas.",
    icon: Briefcase,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const StationsShowroom = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-serif text-4xl md:text-5xl">
            Experiencias de Autor
          </h2>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                className="bg-white border border-stone-200 rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all duration-200"
                variants={itemVariants}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-stone-50">
                    <Icon className="text-rose-900" size={24} />
                  </span>
                </div>
                <h3 className="font-serif text-2xl mb-3 text-rose-900">
                  {card.title}
                </h3>
                <p className="text-stone-700 leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default StationsShowroom;
