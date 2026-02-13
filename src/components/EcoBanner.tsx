"use client";

import { GlassWater } from "lucide-react";

const EcoBanner = () => {
  return (
    <section className="py-10">
      <div className="container mx-auto px-6">
        <div className="rounded-3xl bg-gradient-to-r from-stone-50 to-stone-200 px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-3xl text-stone-900">
              Elegancia Sostenible: 100% Cristalería, Cero Plástico
            </h3>
            <p className="text-stone-600 mt-2">
              Una experiencia premium con conciencia y estilo.
            </p>
          </div>
          <div className="flex items-center gap-4 text-rose-900">
            <GlassWater size={36} />
            <GlassWater size={28} />
            <GlassWater size={36} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EcoBanner;
