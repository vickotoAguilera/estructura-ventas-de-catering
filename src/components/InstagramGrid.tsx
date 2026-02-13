"use client";

const images = [
  "https://source.unsplash.com/800x800/?cocktail,bar",
  "https://source.unsplash.com/800x800/?gourmet,food",
  "https://source.unsplash.com/800x800/?event,party",
  "https://source.unsplash.com/800x800/?mixology,drink",
];

const InstagramGrid = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((src, index) => (
            <div
              key={`${src}-${index}`}
              className="group relative h-72 md:h-80 rounded-3xl overflow-hidden"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundImage: `url(${src})` }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  Ver en Instagram
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            className="rounded-full bg-rose-900 px-10 py-4 text-white text-lg hover:bg-rose-800 transition-colors"
          >
            Siguenos @cateringcoctel
          </button>
        </div>
      </div>
    </section>
  );
};

export default InstagramGrid;
