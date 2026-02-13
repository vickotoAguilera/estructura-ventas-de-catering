"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="h-screen relative">
      <Image
        src="https://source.unsplash.com/1600x900/?event,elegant"
        alt="Evento elegante"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40"></div>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="container mx-auto p-4 pt-24 text-center relative z-10"
      >
        <h1 className="font-serif text-5xl mb-4 text-white">
          Experiencias Gastronómicas que Elevan tu Evento
        </h1>
        <p className="text-lg mb-8 text-stone-100">
          Banquetería boutique, estaciones gourmet y barras de coctelería
          profesional con más de 20 años de trayectoria en Santiago.
        </p>
        <div className="flex justify-center space-x-4">
          <motion.button
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-rose-900 text-white rounded-full py-3 px-6"
          >
            Cotizar Ahora
          </motion.button>
          <motion.button
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="border border-amber-600 text-amber-600 rounded-full py-3 px-6"
          >
            Nuestras Estaciones
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
