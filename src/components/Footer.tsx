"use client";

import { Instagram, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-100">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <h3 className="font-serif text-2xl">Catering Cocktail</h3>
            <p className="text-sm text-stone-300 mt-2">
              20 años creando momentos memorables
            </p>
          </div>
          <div className="md:text-center">
            <h4 className="text-sm uppercase tracking-wide text-stone-400">
              Enlaces Rápidos
            </h4>
            <div className="mt-3 flex flex-col gap-2 text-stone-200">
              <span>Experiencias</span>
              <span>Nosotros</span>
              <span>Galería</span>
            </div>
          </div>
          <div className="md:text-right">
            <h4 className="text-sm uppercase tracking-wide text-stone-400">
              Contacto
            </h4>
            <p className="mt-3 text-sm text-stone-300">
              Teléfono: +56 9 XXXX XXXX
            </p>
            <p className="text-sm text-stone-300">Email: contacto@ejemplo.cl</p>
            <div className="mt-4 flex gap-3 md:justify-end">
              <button
                type="button"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-stone-700 text-stone-200 hover:text-white"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-stone-700 text-stone-200 hover:text-white"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
