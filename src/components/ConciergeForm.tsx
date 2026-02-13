"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const steps = [
  {
    title: "Vision del Evento",
    description: "Cuéntanos el estilo, tono y numero de invitados.",
    placeholder: "Ej: boda intima, 80 invitados, ambiente editorial",
    field: "vision",
  },
  {
    title: "Arquitectura Gastronomica",
    description: "Elige el formato de servicio que imaginas.",
    options: ["Carritos Gourmet", "Plato Servido", "Estaciones Mixtas"],
    field: "architecture",
  },
  {
    title: "Restricciones y Alergias",
    description: "Indicanos necesidades alimentarias especiales.",
    placeholder: "Ej: sin gluten, vegano, alergia a frutos secos",
    field: "restrictions",
  },
];

const ConciergeForm = () => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    vision: "",
    architecture: "",
    restrictions: "",
  });

  const current = steps[step];
  const progress = ((step + 1) / steps.length) * 100;

  const updateField = (value: string) => {
    setFormData((prev) => ({ ...prev, [current.field]: value }));
  };

  return (
    <section className="bg-stone-100 py-16">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto rounded-3xl border border-stone-200 bg-white shadow-2xl shadow-stone-300/20 p-8 md:p-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm uppercase tracking-wide text-stone-400">
                Concierge Experience
              </p>
              <h2 className="font-serif text-3xl text-stone-900">
                Onboarding Personalizado
              </h2>
            </div>
            <span className="text-sm text-stone-500">
              Paso {step + 1} de {steps.length}
            </span>
          </div>

          <div className="h-2 w-full rounded-full bg-stone-100 overflow-hidden">
            <motion.div
              className="h-full bg-amber-600"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              className="mt-8"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <h3 className="font-serif text-2xl text-stone-900">
                {current.title}
              </h3>
              <p className="text-stone-600 mt-2">{current.description}</p>

              {current.options ? (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {current.options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => updateField(option)}
                      className={`rounded-2xl border px-4 py-3 text-sm transition-colors ${
                        formData[current.field as keyof typeof formData] ===
                        option
                          ? "border-amber-600 bg-amber-600 text-white"
                          : "border-stone-200 text-stone-700 hover:border-stone-300"
                      }`}
                      data-cursor="interactive"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              ) : (
                <textarea
                  rows={3}
                  placeholder={current.placeholder}
                  value={formData[current.field as keyof typeof formData]}
                  onChange={(event) => updateField(event.target.value)}
                  className="mt-6 w-full rounded-2xl border border-stone-200 px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-600/30"
                />
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep((prev) => Math.max(prev - 1, 0))}
              className="rounded-full border border-stone-200 px-5 py-2 text-sm text-stone-600 hover:border-stone-300"
              disabled={step === 0}
              data-cursor="interactive"
            >
              Volver
            </button>
            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setStep((prev) => Math.min(prev + 1, steps.length - 1))
                }
                className="rounded-full bg-stone-900 px-6 py-2 text-sm text-stone-100 hover:bg-stone-800"
                data-cursor="interactive"
              >
                Continuar
              </button>
            ) : (
              <button
                type="button"
                className="rounded-full bg-amber-600 px-6 py-2 text-sm text-white hover:bg-amber-500"
                data-cursor="interactive"
              >
                Enviar Consulta
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConciergeForm;
