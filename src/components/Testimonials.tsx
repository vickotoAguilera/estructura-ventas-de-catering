"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Andrés G. - Vitacura",
    quote:
      "Una experiencia impecable. La presentación fue elegante y el servicio impecable.",
  },
  {
    name: "Camila F. - Matrimonio Civil",
    quote:
      "Nuestros invitados quedaron fascinados con la coctelería y la calidez del equipo.",
  },
  {
    name: "Rodrigo M. - Evento Corporativo",
    quote:
      "Puntualidad, montaje premium y sabores que destacan. Excelente elección.",
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-serif text-4xl">Testimonios</h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              className="rounded-full border border-stone-200 px-4 py-2 text-sm text-stone-600 hover:border-stone-300"
            >
              Anterior
            </button>
            <button
              type="button"
              onClick={next}
              className="rounded-full border border-stone-200 px-4 py-2 text-sm text-stone-600 hover:border-stone-300"
            >
              Siguiente
            </button>
          </div>
        </div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              className="rounded-3xl bg-white shadow-sm border border-stone-200 p-8"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <Quote className="text-rose-900" size={32} />
              <p className="text-lg text-stone-700 mt-4">{current.quote}</p>
              <div className="flex items-center gap-2 mt-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className="text-amber-500 fill-amber-500"
                  />
                ))}
              </div>
              <p className="text-sm text-stone-500 mt-4">{current.name}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
