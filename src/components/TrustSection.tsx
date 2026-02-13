"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";

const highlights = [
  "Sabor Casero Profesionalizado",
  "Gestión Integral del Anfitrión",
  "Compromiso Cero Plástico",
];

const TrustSection = () => {
  return (
    <section className="bg-stone-100 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="relative w-full max-w-md mx-auto lg:mx-0">
            <Image
              src="https://source.unsplash.com/700x900/?luxury,event"
              alt="Evento premium de Catering Cocktail"
              width={700}
              height={900}
              className="rounded-3xl object-cover shadow-lg"
            />
          </div>
          <div>
            <h2 className="font-serif text-4xl text-stone-900">
              La Excelencia de un Legado Familiar
            </h2>
            <p className="text-lg text-stone-700 mt-4">
              20 años de trayectoria individual y 7 años construyendo la marca
              Catering Cocktail con un sello artesanal y elegante.
            </p>
            <div className="mt-6 space-y-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-amber-500 shadow-sm">
                    <Sparkles size={20} />
                  </span>
                  <span className="text-stone-800 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
