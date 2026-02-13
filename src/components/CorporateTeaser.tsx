"use client";

const CorporateTeaser = () => {
  return (
    <section className="bg-white py-14">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto border border-stone-200 rounded-3xl p-8 md:p-10 shadow-sm">
          <h3 className="font-serif text-3xl text-stone-900">
            Servicios Corporativos Premium
          </h3>
          <p className="text-stone-600 mt-3">
            Logistica puntual, montajes profesionales y snack bars pensados para
            oficinas que valoran la excelencia.
          </p>
          <button
            type="button"
            className="mt-6 rounded-full border border-stone-300 px-6 py-2 text-sm text-stone-700 hover:border-stone-400"
          >
            Ver Propuesta Empresas
          </button>
        </div>
      </div>
    </section>
  );
};

export default CorporateTeaser;
