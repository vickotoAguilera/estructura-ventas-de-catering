"use client";

const LeadMagnet = () => {
  return (
    <section className="bg-white py-14">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto rounded-3xl border border-stone-200 bg-white p-8 md:p-10 shadow-sm">
          <div className="text-center">
            <h3 className="font-serif text-3xl text-stone-900">
              Descarga nuestra Guía de Planificación de Eventos Premium
            </h3>
            <p className="mt-3 text-stone-600">
              Un checklist exclusivo para planificar tu evento con confianza.
            </p>
          </div>
          <form className="mt-8 grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-4">
            <input
              type="text"
              name="name"
              placeholder="Tu nombre"
              className="w-full rounded-2xl border border-stone-200 px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30"
            />
            <input
              type="email"
              name="email"
              placeholder="Tu correo"
              className="w-full rounded-2xl border border-stone-200 px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30"
            />
            <button
              type="submit"
              className="rounded-2xl bg-amber-600 px-6 py-3 text-white font-semibold hover:bg-amber-500 transition-colors"
            >
              Enviar Guía
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default LeadMagnet;
