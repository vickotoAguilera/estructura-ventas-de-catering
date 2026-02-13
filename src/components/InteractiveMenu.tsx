"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
import VideoModal, { type VideoItem } from "./VideoModal";

const tabs = [
  {
    label: "Banquetería",
    items: [
      {
        name: "Hamburguesas Premium",
        description: "Blend artesanal, pan brioche y toppings de autor.",
        image: "https://source.unsplash.com/500x400/?burger,gourmet",
        videoUrl: "https://www.instagram.com/reels/videos/1/",
      },
      {
        name: "Fajitas Estilo Casa",
        description: "Proteínas jugosas y vegetales salteados al momento.",
        image: "https://source.unsplash.com/500x400/?fajitas,food",
        videoUrl: "https://www.instagram.com/reels/videos/2/",
      },
      {
        name: "Bocados de Temporada",
        description: "Selecciones frescas pensadas para eventos premium.",
        image: "https://source.unsplash.com/500x400/?canape,food",
        videoUrl: "https://www.instagram.com/reels/videos/3/",
      },
    ],
  },
  {
    label: "Coctelería",
    items: [
      {
        name: "Mojitos de Autor",
        description: "Hierbas frescas, frutas locales y destilados premium.",
        image: "https://source.unsplash.com/500x400/?mojito,cocktail",
        videoUrl: "https://www.instagram.com/reels/videos/4/",
      },
      {
        name: "Negronis Signature",
        description: "Equilibrio perfecto con bitters seleccionados.",
        image: "https://source.unsplash.com/500x400/?negroni,bar",
        videoUrl: "https://www.instagram.com/reels/videos/5/",
      },
      {
        name: "Spritz Botánico",
        description: "Aperitivos luminosos con burbuja delicada.",
        image: "https://source.unsplash.com/500x400/?spritz,cocktail",
        videoUrl: "https://www.instagram.com/reels/videos/6/",
      },
    ],
  },
  {
    label: "Carritos Gourmet",
    items: [
      {
        name: "Hot Dogs Gourmet",
        description: "Salsas artesanales y toppings premium.",
        image: "https://source.unsplash.com/500x400/?hotdog,gourmet",
        videoUrl: "https://www.instagram.com/reels/videos/1/",
      },
      {
        name: "Churrascos Urbanos",
        description: "Cortes jugosos con pan recién horneado.",
        image: "https://source.unsplash.com/500x400/?steak,sandwich",
        videoUrl: "https://www.instagram.com/reels/videos/2/",
      },
      {
        name: "Carritos de Fajitas",
        description: "Servicio en vivo con montaje impecable.",
        image: "https://source.unsplash.com/500x400/?tacos,streetfood",
        videoUrl: "https://www.instagram.com/reels/videos/3/",
      },
    ],
  },
];

const InteractiveMenu = () => {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-serif text-4xl">Menú de Autor</h2>
          <p className="text-stone-600 mt-3">
            Selecciones curadas para eventos sociales y corporativos.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full border px-5 py-2 text-sm transition-colors ${
                activeTab.label === tab.label
                  ? "border-rose-900 bg-rose-900 text-white"
                  : "border-stone-200 text-stone-700 hover:border-stone-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.label}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            {activeTab.items.map((item) => (
              <div
                key={item.name}
                className="rounded-3xl border border-stone-200 bg-white shadow-sm overflow-hidden"
              >
                <div
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-rose-900">
                    {item.name}
                  </h3>
                  <p className="text-stone-600 mt-2">{item.description}</p>
                  <p className="text-sm text-stone-500 mt-4">
                    Consultar por volumen
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveVideo({ title: item.name, url: item.videoUrl })
                    }
                    className="mt-4 inline-flex items-center gap-2 text-sm text-amber-600 hover:text-amber-700"
                    data-cursor="interactive"
                  >
                    <Play size={14} />
                    Ver en Accion
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      </div>
    </section>
  );
};

export default InteractiveMenu;
