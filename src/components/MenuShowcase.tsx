"use client";

/**
 * 🍽️ MENU SHOWCASE - Demostración del Sistema de Carrito
 *
 * Sección que muestra productos de ejemplo usando MenuCard
 * para demostrar el flujo completo del "Carrito de Experiencias"
 */

import MenuCard from "./MenuCard";
import { themeConfig } from "@/theme/config";
import VoiceAdvice from "./VoiceAdvice";

// Datos de ejemplo - En producción vendrán de Sanity.io
const menuItems = [
  {
    id: "banqueteria-premium-1",
    name: "Estación de Sushi de Autor",
    category: "Banquetería",
    price: 18500,
    imageUrl:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop",
    description:
      "Sushi rolls premium preparados en vivo por chef especializado",
    videoUrl: "https://www.instagram.com/reel/C123456/",
  },
  {
    id: "cocteleria-1",
    name: "Barra de Gin Tonic Premium",
    category: "Coctelería",
    price: 14000,
    imageUrl:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&h=600&fit=crop",
    description:
      "Gin tonics personalizados con botanicos frescos y hielos artesanales",
  },
  {
    id: "carritos-1",
    name: "Carrito de Tacos Gourmet",
    category: "Carritos Gourmet",
    price: 16500,
    imageUrl:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=600&fit=crop",
    description: "Tacos artesanales con rellenos premium y salsas de la casa",
    videoUrl: "https://www.instagram.com/reel/C789012/",
  },
  {
    id: "banqueteria-premium-2",
    name: "Estación de Carnes a la Parrilla",
    category: "Banquetería",
    price: 22000,
    imageUrl:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=600&fit=crop",
    description: "Cortes premium asados al momento con guarniciones gourmet",
  },
  {
    id: "cocteleria-2",
    name: "Mojitos de Autor",
    category: "Coctelería",
    price: 12500,
    imageUrl:
      "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&h=600&fit=crop",
    description: "Mojitos artesanales con frutas de estación y hierbas frescas",
  },
  {
    id: "carritos-2",
    name: "Carrito de Quesos Artesanales",
    category: "Carritos Gourmet",
    price: 19500,
    imageUrl:
      "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800&h=600&fit=crop",
    description: "Selección de quesos premium con acompañamientos gourmet",
    videoUrl: "https://www.instagram.com/reel/C345678/",
  },
];

export default function MenuShowcase() {
  return (
    <section className="py-24 bg-gradient-to-b from-stone-50 to-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-rose-100 text-rose-900 text-sm font-semibold rounded-full mb-4">
            🛒 DEMO DEL CARRITO DE EXPERIENCIAS
          </span>
          <h2 className="text-5xl font-serif font-bold text-stone-900 mb-6">
            Selecciona tus Experiencias Favoritas
          </h2>
          <p className="text-lg text-stone-600">
            Haz clic en el botón <strong>+</strong> para agregar experiencias a
            tu carrito. Luego presiona el botón flotante para ver tu selección y
            generar una cotización personalizada.
          </p>
        </div>

        {/* Audio-Concierge: Consejo General */}
        <div className="max-w-2xl mx-auto mb-12">
          <VoiceAdvice
            audioSrc={themeConfig.voiceAdvice.audioSources.general}
            founderName={themeConfig.voiceAdvice.founderName}
            message={themeConfig.voiceAdvice.messages.general}
          />
        </div>

        {/* Grid de MenuCards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <MenuCard key={item.id} {...item} />
          ))}
        </div>

        {/* Instrucciones */}
        <div className="mt-16 bg-gradient-to-r from-rose-50 to-amber-50 rounded-3xl p-8 border border-rose-200">
          <h3 className="text-2xl font-serif font-bold text-stone-900 mb-4 text-center">
            ✨ Cómo Funciona el Sistema
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-rose-900 text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                1
              </div>
              <h4 className="font-semibold text-stone-900 mb-2">
                Añade Experiencias
              </h4>
              <p className="text-sm text-stone-600">
                Haz clic en el botón + en las experiencias que te interesen
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-rose-900 text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                2
              </div>
              <h4 className="font-semibold text-stone-900 mb-2">
                Revisa tu Selección
              </h4>
              <p className="text-sm text-stone-600">
                Abre el carrito flotante para ver el resumen y total
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-rose-900 text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                3
              </div>
              <h4 className="font-semibold text-stone-900 mb-2">
                Solicita Cotización
              </h4>
              <p className="text-sm text-stone-600">
                Identifícate y envía tu selección por WhatsApp
              </p>
            </div>
          </div>

          {/* Nota de Simulación */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 text-xs text-amber-700 bg-amber-50 rounded-full py-2 px-4 border border-amber-200">
              <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
              MODO SIMULACIÓN - Los datos se guardan en localStorage
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
