"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "¿Con cuánto tiempo reservar?",
    answer:
      "Sugerimos reservar con al menos 3 a 4 semanas para asegurar disponibilidad.",
  },
  {
    question: "¿Llevan cristalería propia?",
    answer:
      "Sí, trabajamos con cristalería propia y montaje premium sin plásticos.",
  },
  {
    question: "¿Van a todas las comunas?",
    answer:
      "Cubrimos Santiago y alrededores. Coordinamos traslados especiales si es necesario.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-6">
        <h2 className="font-serif text-4xl text-center mb-10">
          Consultas Frecuentes
        </h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <span className="font-medium text-stone-800">
                    {item.question}
                  </span>
                  <Plus
                    size={18}
                    className={`text-rose-900 transition-transform ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="text-stone-600 mt-3">{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
