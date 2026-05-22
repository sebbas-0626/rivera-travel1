import React, { useState } from "react";
import { Star, Clock, Heart, Check, HelpCircle, Phone, Sparkles, Filter, X } from "lucide-react";
import { TOUR_PACKAGES } from "../data";
import { TourPackage, Ecosystem } from "../types";

interface PackagesViewProps {
  initialFilter?: string | null;
}

export const PackagesView: React.FC<PackagesViewProps> = ({ initialFilter }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialFilter || "Todos");
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(null);
  
  // Custom Dynamic Travel Quote Form state
  const [customDestination, setCustomDestination] = useState("");
  const [customDays, setCustomDays] = useState("4");
  const [customTravelers, setCustomTravelers] = useState("2");
  const [customStyle, setCustomStyle] = useState("Eco-Lujo Consciente");

  const categories = [
    "Todos",
    Ecosystem.PLAYAS_OCEANOS,
    Ecosystem.BOSQUES_MONTANAS,
    Ecosystem.DESIERTOS,
    Ecosystem.SELVA_SALVAJE
  ];

  const filteredPackages = selectedCategory === "Todos"
    ? TOUR_PACKAGES
    : TOUR_PACKAGES.filter(p => p.ecosystem === selectedCategory);

  const formatCOP = (num: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(num);
  };

  const handleOpenWhatsApp = (p: TourPackage) => {
    const text = `Hola Rivera Travel, me interesa reservar el paquete "${p.title}" de ${p.duration}. Me gustaría que me brinden disponibilidad y tarifa de viaje. ¡Gracias!`;
    const url = `https://wa.me/573000000000?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const handleCustomQuoteWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola Rivera Travel, me gustaría cotizar un viaje a la medida con estas especificaciones:
- Destino/Ecosistema de interés: ${customDestination || "Cualquiera"}
- Duración estimada: ${customDays} Días
- Número de viajeros: ${customTravelers} personas
- Estilo de hospedaje: ${customStyle}
¡Agradezco que sus asesores locales me envíen propuestas!`;
    const url = `https://wa.me/573000000000?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="flex-1 py-12 bg-stone-warm" id="packages-view-container">
      {/* Hero Banner */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center max-w-3xl mb-12">
        <span className="text-xs font-mono font-bold tracking-widest text-[#6c757d] uppercase bg-stone-100 px-3 py-1.5 rounded-full inline-block">
          Catálogo Oficial
        </span>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-green-jungle sm:text-5xl mt-3">
          Descubre Colombia
        </h1>
        <p className="mt-4 text-lg text-stone-600">
          Explora nuestros recorridos sustentables liderados por custodios de saberes locales. 
          Diseñados milimétricamente con huella de carbono neutralizada y hospedaje autóctono de lujo.
        </p>
      </div>

      {/* Category filters */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-wrap justify-center gap-2 border-b border-stone-200 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-btn-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setSelectedCategory(cat)}
              className={`flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? "bg-green-jungle text-white shadow-md shadow-green-jungle/10"
                  : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-50"
              }`}
            >
              <Filter className="h-3.5 w-3.5 opacity-60" />
              <span>{cat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Packages Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              id={`pkg-card-${pkg.id}`}
              className="group flex flex-col rounded-2xl bg-white border border-stone-200/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300"
            >
              {/* Image & Badges */}
              <div className="relative aspect-h-3 aspect-w-4 h-60 bg-stone-100 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-stone-900/85 px-3 py-1 text-xs font-semibold text-white tracking-wide">
                  {pkg.ecosystem}
                </span>

                <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded bg-white/95 px-2.5 py-1 text-xs font-semibold text-stone-800 shadow-xs">
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                  <span>{pkg.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-1.5 text-xs text-orange-600 font-mono font-bold uppercase tracking-wider">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{pkg.duration}</span>
                </div>

                <h3 className="font-serif text-2xl font-bold mt-2 text-stone-900 group-hover:text-green-jungle transition-colors">
                  {pkg.title}
                </h3>
                
                <p className="mt-3 text-sm text-stone-500 line-clamp-2 leading-relaxed">
                  {pkg.description}
                </p>

                {/* Highlights List preview */}
                <div className="mt-5 space-y-2 flex-1">
                  {pkg.highlights.slice(0, 2).map((high, index) => (
                    <div key={index} className="flex gap-2 text-xs text-stone-600 align-top">
                      <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{high}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing & CTA */}
                <div className="mt-6 pt-5 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[11px] uppercase font-mono tracking-widest text-[#6c757d]">Desde</span>
                    <span className="text-xl font-bold text-green-jungle">
                      {formatCOP(pkg.priceCOP)}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      id={`pkg-detail-btn-${pkg.id}`}
                      onClick={() => setSelectedPackage(pkg)}
                      className="rounded-lg border border-stone-200 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
                    >
                      Ver Detalles
                    </button>
                    <button
                      id={`pkg-book-btn-${pkg.id}`}
                      onClick={() => handleOpenWhatsApp(pkg)}
                      className="rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors flex items-center gap-1.5 shadow-sm shadow-emerald-500/10"
                    >
                      <Phone className="h-3.5 w-3.5 fill-white text-emerald-600 scale-90" />
                      <span>Cotizar</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Custom Quote Form module */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24">
        <div className="rounded-3xl bg-[#edf5f0] border border-emerald-800/10 p-8 md:p-12 overflow-hidden relative shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            
            {/* Left promo info */}
            <div className="space-y-6">
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-bold text-green-jungle uppercase tracking-wide">
                <Sparkles className="h-3 w-3" /> Exclusividad a Medida
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-green-jungle sm:text-4xl">
                ¿No encuentras el paquete ideal?
              </h2>
              <p className="text-stone-700 leading-relaxed">
                Armemos un itinerario milimétrico a tus deseos en conjunto con nuestros asesores certificados en biodiversidad nacional. 
                Adaptamos días, tipo de hospedaje y actividades locales.
              </p>
              
              <div className="space-y-3">
                <div className="flex gap-2.5 items-center text-sm text-stone-700 font-medium">
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span>Soporte total prémium durante toda la ruta</span>
                </div>
                <div className="flex gap-2.5 items-center text-sm text-stone-700 font-medium">
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span>Compensación certificada de tu huella de carbono</span>
                </div>
                <div className="flex gap-2.5 items-center text-sm text-stone-700 font-medium">
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span>Flexibilidad absoluta de reservas</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Custom Form */}
            <form onSubmit={handleCustomQuoteWhatsApp} className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-stone-100 space-y-4">
              <h3 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-100 pb-3">
                Diseña Tu Viaje
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Destino sugerido</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Bahía Solano, Sierra Nevada..."
                    value={customDestination}
                    onChange={(e) => setCustomDestination(e.target.value)}
                    className="w-full rounded-xl border border-stone-200 bg-[#fbfbf9] px-4 py-2.5 text-sm outline-none focus:border-green-jungle focus:ring-1 focus:ring-green-jungle transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Duración (Días)</label>
                  <select
                    value={customDays}
                    onChange={(e) => setCustomDays(e.target.value)}
                    className="w-full rounded-xl border border-stone-200 bg-[#fbfbf9] px-4 py-2.5 text-sm outline-none focus:border-green-jungle focus:ring-1 focus:ring-green-jungle transition-all"
                  >
                    <option value="3">3 Días (Fin de semana)</option>
                    <option value="4">4 Días (Estándar)</option>
                    <option value="5">5 Días (Inmersión)</option>
                    <option value="7">7+ Días (Gran Aventura)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Número de viajeros</label>
                  <input
                    type="number"
                    min="1"
                    max="15"
                    required
                    value={customTravelers}
                    onChange={(e) => setCustomTravelers(e.target.value)}
                    className="w-full rounded-xl border border-stone-200 bg-[#fbfbf9] px-4 py-2.5 text-sm outline-none focus:border-green-jungle focus:ring-1 focus:ring-green-jungle transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Estilo de viaje</label>
                  <select
                    value={customStyle}
                    onChange={(e) => setCustomStyle(e.target.value)}
                    className="w-full rounded-xl border border-stone-200 bg-[#fbfbf9] px-4 py-2.5 text-sm outline-none focus:border-green-jungle focus:ring-1 focus:ring-green-jungle transition-all"
                  >
                    <option value="Eco-Lujo Consciente">Eco-Lujo Consciente</option>
                    <option value="Inmersión Comunitaria">Inmersión Comunitaria</option>
                    <option value="Aventura Extrema">Aventura Extrema</option>
                    <option value="Observación Científica / Aves">Aves & Fotografía</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                id="custom-plan-quote-submit"
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-green-jungle py-3.5 font-bold text-white hover:bg-green-700 hover:scale-101 shadow-md shadow-green-jungle/10 transition-all cursor-pointer mt-4"
              >
                <Phone className="h-4 w-4 fill-white text-emerald-600" />
                <span>Cotizar Plan por WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Package Detail Modal Dialog */}
      {selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden border border-stone-100 flex flex-col max-h-[90vh]">
            
            {/* Header image with close button */}
            <div className="relative h-48 sm:h-64 bg-stone-150 shrink-0">
              <img
                src={selectedPackage.image}
                alt={selectedPackage.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <button
                id="close-pkg-modal-btn"
                onClick={() => setSelectedPackage(null)}
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-all"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute bottom-4 left-6">
                <span className="rounded-md bg-orange-600/90 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-white px-2.5 py-1">
                  {selectedPackage.ecosystem}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                  {selectedPackage.title}
                </h2>
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <h4 className="font-bold text-stone-900 font-serif text-lg">Descripción de la Experiencia</h4>
                <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">{selectedPackage.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Highlights */}
                <div>
                  <h4 className="font-bold text-stone-900 font-serif text-sm uppercase tracking-wider text-[#6c757d]">Puntos Estelares</h4>
                  <ul className="mt-3 space-y-2">
                    {selectedPackage.highlights.map((item, index) => (
                      <li key={index} className="flex gap-2 text-xs text-stone-700">
                        <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* What's included */}
                <div>
                  <h4 className="font-bold text-stone-900 font-serif text-sm uppercase tracking-wider text-[#6c757d]">¿Qué incluye?</h4>
                  <ul className="mt-3 space-y-2">
                    {selectedPackage.includes.map((item, index) => (
                      <li key={index} className="flex gap-2 text-xs text-stone-700">
                        <div className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 shrink-0 mt-0.5 font-bold text-[10px]">
                          ✓
                        </div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Modal Footer (CTAs) */}
            <div className="p-6 border-t border-stone-100 bg-stone-50/80 shrink-0 flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6c757d]">Tarifa Total</span>
                <span className="text-xl sm:text-2xl font-bold text-green-jungle">
                  {formatCOP(selectedPackage.priceCOP)} COP
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  id="close-pkg-modal-footer-btn"
                  onClick={() => setSelectedPackage(null)}
                  className="rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-stone-600 hover:bg-stone-50 transition-colors"
                >
                  Regresar
                </button>
                <button
                  id="book-pkg-modal-whatsapp-btn"
                  onClick={() => { handleOpenWhatsApp(selectedPackage); setSelectedPackage(null); }}
                  className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700 transition-colors flex items-center gap-1.5 shadow-md shadow-emerald-500/10"
                >
                  <Phone className="h-4 w-4 fill-white text-emerald-600" />
                  <span>Reservar por WhatsApp</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
