"use client";

import Image from "next/image";

const vipEvents = [
  {
    title: "Mauricio Isla - Evento VIP",
    description: "Experiencia privada con montaje editorial.",
    image: "https://source.unsplash.com/900x700/?vip,event",
  },
  {
    title: "Radio Activa - Cocktail Night",
    description: "Cocteleria en vivo y barra premium.",
    image: "https://source.unsplash.com/900x700/?cocktail,party",
  },
  {
    title: "Marca de Lujo - Lanzamiento",
    description: "Estetica minimal y servicio de autor.",
    image: "https://source.unsplash.com/900x700/?luxury,table",
  },
  {
    title: "Celebracion Privada",
    description: "Arquitectura gastronomica a medida.",
    image: "https://source.unsplash.com/900x700/?fine,dining",
  },
];

const VipHorizontalGallery = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="flex items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-serif text-4xl">Eventos VIP en Escena</h2>
            <p className="text-stone-600 mt-2">
              Un recorrido cinematografico por nuestros montajes mas exclusivos.
            </p>
          </div>
          <span className="text-sm text-stone-400">Desliza →</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="flex gap-6 px-6 pb-4 snap-x snap-mandatory">
          {vipEvents.map((event) => (
            <article
              key={event.title}
              className="min-w-[280px] md:min-w-[420px] lg:min-w-[520px] snap-center rounded-3xl bg-white shadow-2xl shadow-stone-300/20 border border-stone-200 overflow-hidden"
            >
              <div className="relative h-64 md:h-72">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 280px, (max-width: 1200px) 420px, 520px"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl text-stone-900">
                  {event.title}
                </h3>
                <p className="text-stone-600 mt-2">{event.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VipHorizontalGallery;
