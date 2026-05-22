import React, { useState } from "react";
import { Maximize2, X, Download, Camera, Heart, Mail } from "lucide-react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";

export const GalleryView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [newsEmail, setNewsEmail] = useState("");
  const [newsSuccess, setNewsSuccess] = useState(false);

  const filterCategories = ["Todos", "Paisajes", "Comunidad", "Artesanías", "Fauna"];

  const filteredItems = selectedCategory === "Todos"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const handleSubscribeNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsEmail) {
      setNewsSuccess(true);
      setTimeout(() => {
        setNewsSuccess(false);
        setNewsEmail("");
      }, 4000);
    }
  };

  return (
    <div className="flex-1 bg-stone-warm py-12" id="gallery-view-container">
      {/* Hero Banner */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center max-w-3xl mb-12">
        <span className="text-xs font-mono font-bold tracking-widest text-[#6c757d] uppercase bg-stone-100 px-3 py-1.5 rounded-full inline-block">
          Arte Visual
        </span>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-green-jungle sm:text-5xl mt-3">
          Colombia a través del Lente
        </h1>
        <p className="mt-4 text-lg text-stone-600">
          Explora retratos íntimos terrestres, marinos y comunitarios capturados por fotógrafos locales y viajeros durante nuestras inmersiones Rivera Travel.
        </p>
      </div>

      {/* Category filters */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-wrap justify-center gap-2 border-b border-stone-200 pb-6">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              id={`gallery-filter-${cat.toLowerCase()}`}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? "bg-green-jungle text-white shadow-xs"
                  : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Layout of Gallery items with high-end mouse overlays */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              id={`gallery-card-${item.id}`}
              onClick={() => setLightboxItem(item)}
              className="group relative overflow-hidden rounded-2xl bg-stone-900 border border-stone-200 h-80 cursor-zoom-in"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Hover screen overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] font-mono font-bold tracking-widest text-gold-sand uppercase">
                  {item.location}
                </span>
                <h3 className="font-serif text-xl font-bold text-white mt-1">
                  {item.title}
                </h3>
                <div className="mt-4 flex items-center justify-between">
                  <span className="rounded bg-white/20 px-2 py-0.5 text-[10px] text-white">
                    {item.category}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-stone-900 shadow-sm">
                    <Maximize2 className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription Callout with Polaroid Style snapshots */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-24">
        <div className="rounded-3xl border border-stone-250/60 bg-white p-8 md:p-12 shadow-lg grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          
          {/* Polaroid Snapshots collage */}
          <div className="flex justify-center gap-4 relative py-6 select-none">
            
            {/* Left polaroid */}
            <div className="bg-white border border-stone-200 p-3 shadow-md rounded-xs transform -rotate-6 h-56 w-44 shrink-0 hover:rotate-0 transition-transform duration-350">
              <div className="h-40 bg-stone-100 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=400"
                  alt="Valle de Cocora Polaroid"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-center font-serif text-[11px] font-bold text-stone-700 mt-2.5">
                Valle de Cocora • 15:40
              </p>
            </div>

            {/* Right polaroid */}
            <div className="bg-white border border-stone-200 p-3 shadow-md rounded-xs transform rotate-6 h-56 w-44 shrink-0 hover:rotate-0 transition-transform duration-350">
              <div className="h-40 bg-stone-100 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=400"
                  alt="La Tatacoa Polaroid"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-center font-serif text-[11px] font-bold text-stone-700 mt-2.5">
                Cielo Tatacoa • 22:15
              </p>
            </div>

          </div>

          {/* Form Description */}
          <div className="space-y-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-[#6c757d]">
              <Camera className="h-3.5 w-3.5 text-green-jungle" /> Envío Mensual
            </span>
            <h2 className="font-serif text-3xl font-bold text-stone-900 leading-tight">
              Tu próxima historia de viaje comienza hoy
            </h2>
            <p className="text-sm text-stone-605 leading-relaxed">
              Únete a nuestro club consciente. Recibe mensualmente un folleto fotográfico selecto con consejos de conservación, historias comunitarias de Colombia y cupones de preventas exclusivas.
            </p>

            <form onSubmit={handleSubscribeNews} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  placeholder="Escribe tu correo electrónico"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none focus:border-green-jungle text-sm flex-1"
                />
                <button
                  type="submit"
                  id="gallery-newsletter-subscribe-btn"
                  className="rounded-xl bg-green-jungle px-5 py-3 text-xs font-bold text-white hover:bg-green-700 cursor-pointer flex items-center justify-center gap-1.5 transition-all shadow-xs"
                >
                  <Mail className="h-4 w-4" />
                  <span>Suscribirme</span>
                </button>
              </div>

              {newsSuccess && (
                <p className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-500/10 rounded-lg p-2.5">
                  ¡Excelente elección! Revisa tu bandeja de entrada en los próximos minutos para descargar el PDF de Regalo de Bienvenida.
                </p>
              )}
            </form>
          </div>

        </div>
      </section>

      {/* Lightbox Modal Dialog */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/85 p-4" onClick={() => setLightboxItem(null)}>
          <div className="relative max-w-4xl max-h-[90vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <button
              id="close-lightbox-btn"
              onClick={() => setLightboxItem(null)}
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
              referrerPolicy="no-referrer"
            />

            <div className="text-center mt-4 text-white space-y-1">
              <span className="text-xs font-mono text-gold-sand uppercase tracking-wider">
                {lightboxItem.location}
              </span>
              <h3 className="font-serif text-xl font-bold">{lightboxItem.title}</h3>
              <p className="text-xs text-stone-400">Categoría: {lightboxItem.category}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
