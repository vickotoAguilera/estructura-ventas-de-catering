"use client";

import Image from "next/image";

const AboutSkeleton = () => {
  return (
    <section className="bg-stone-100 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-serif text-4xl text-stone-900">
              20 Años Transformando Celebraciones
            </h2>
            <p className="text-lg text-stone-700 mt-4">
              Somos una empresa familiar liderada por sus fundadores, dedicada a
              crear experiencias memorables con una obsesión elegante por cada
              detalle. Nuestro equipo combina tradición, calidez y una mirada
              contemporánea para sorprender en cada celebración.
            </p>
          </div>
          <div className="relative w-full max-w-md mx-auto lg:mx-0">
            <Image
              src="https://source.unsplash.com/700x900/?wedding,event"
              alt="Historia de Catering Cocktail"
              width={700}
              height={900}
              className="rounded-3xl object-cover shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSkeleton;
