import React, { useState } from "react";
import { Compass, Sparkles, MapPin, CheckCircle, ChevronLeft, ChevronRight, ArrowRight, Shield, Award, Users, Ship } from "lucide-react";
import { Ecosystem } from "../types";

interface HomeViewProps {
  onExplorePackages: (filterCat?: string) => void;
  onGoToShop: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onExplorePackages, onGoToShop }) => {
  // Products featured in index carousel
  const featuredProducts = [
    {
      id: "cafe-sierra",
      name: "Café de Origen (Sierra Nevada)",
      desc: "Cultivado bajo sombra por familias indígenas Arhuacas. Notas de chocolate y almendras tostadas.",
      price: "$45.000 COP",
      img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600",
      tag: "Arhuaco"
    },
    {
      id: "panela-miel",
      name: "Panela Orgánica de trapiche",
      desc: "Producida en Utica mediante molienda artesanal de caña libre de aditivos. Rica en minerales.",
      price: "$18.000 COP",
      img: "https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=600",
      tag: "Sabor local"
    },
    {
      id: "bolso-fique",
      name: "Bolsos de Fique Extraordinarios",
      desc: "Tejidos a mano por artesanas de Curití, Santander. Tintes 100% orgánicos de plantas campesinas.",
      price: "$120.000 COP",
      img: "https://images.unsplash.com/photo-1565192647048-f997ded87970?q=80&w=600",
      tag: "Curití"
    }
  ];

  const [activeCarouselIndex, setActiveCarouselIndex] = useState(0);

  const prevCarousel = () => {
    setActiveCarouselIndex((prev) => (prev === 0 ? featuredProducts.length - 1 : prev - 1));
  };

  const nextCarousel = () => {
    setActiveCarouselIndex((prev) => (prev === featuredProducts.length - 1 ? 0 : prev + 1));
  };

  const ecosystems = [
    {
      title: "Playas y Océanos",
      param: Ecosystem.PLAYAS_OCEANOS,
      desc: "Playas vírgenes de arena blanca protegidas por arrecifes caribeños.",
      img: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=600",
      count: "Tayrona & Pacífco"
    },
    {
      title: "Bosques y Montañas",
      param: Ecosystem.BOSQUES_MONTANAS,
      desc: "Santuarios de selva nublada, palmas gigantescas y cafetales tradicionales.",
      img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=600",
      count: "Valle de Cocora"
    },
    {
      title: "Desiertos de Ensueño",
      param: Ecosystem.DESIERTOS,
      desc: "Laberintos esculpidos de tierra roja y cielos para ver las estrellas.",
      img: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=600",
      count: "La Tatacoa"
    },
    {
      title: "Selva Salvaje",
      param: Ecosystem.SELVA_SALVAJE,
      desc: "Hogar de delfines rosados, comunidades Ticuna e infinitos ríos.",
      img: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=600",
      count: "Joya Fluvial Amazonas"
    }
  ];

  return (
    <div className="flex-1 bg-stone-warm" id="home-view-container">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-stone-900 text-white py-24 md:py-36 px-4 sm:px-6 lg:px-8">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=1600"
            alt="Fondo de Colombia Rivera Travel"
            className="h-full w-full object-cover opacity-45 transform scale-102 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-emerald-400 uppercase border border-emerald-500/20 mb-6">
            <Sparkles className="h-3 w-3" /> Turismo y Comercio Justo Sostenible
          </span>
          <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl leading-tight">
            Rivera Travel: Descubre la Colombia <br />
            <span className="text-gold-sand italic font-normal">que late</span> en cada rincón
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-stone-300 leading-relaxed md:text-xl">
            Diseñamos aventuras conscientes de la mano de verdaderos expertos locales. 
            Conecta con el alma de los territorios y apoya directamente a las comunidades guardias de la bio-diversidad.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button
              id="hero-explore-packages"
              onClick={() => onExplorePackages()}
              className="group flex items-center gap-2 rounded-xl bg-orange-600 px-8 py-4 font-semibold text-white shadow-lg transition-all hover:bg-orange-700 hover:scale-103 cursor-pointer"
            >
              <span>Explorar Paquetes</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              id="hero-go-to-shop"
              onClick={onGoToShop}
              className="rounded-xl border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white hover:bg-white/20 transition-all cursor-pointer"
            >
              Ir a la Tienda Social
            </button>
          </div>
        </div>
      </section>

      {/* 2. Explora por Ecosistema */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-green-jungle sm:text-4xl">
            Explora por Ecosistema Colombiano
          </h2>
          <p className="mt-3 text-lg text-stone-600">
            Cada rincón de nuestro país es único. Elige el ecosistema que deseas explorar para filtrar tu experiencia de ensueño.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ecosystems.map((eco) => (
            <div
              key={eco.title}
              id={`eco-card-${eco.title.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => onExplorePackages(eco.param)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl bg-stone-900 text-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl h-96"
            >
              <div className="absolute inset-0">
                <img
                  src={eco.img}
                  alt={eco.title}
                  className="h-full w-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end h-full">
                <span className="text-xs font-mono text-gold-sand tracking-widest uppercase font-semibold">
                  {eco.count}
                </span>
                <h3 className="font-serif text-2xl font-bold mt-1 text-white group-hover:text-gold-sand transition-colors">
                  {eco.title}
                </h3>
                <p className="mt-2 text-xs text-stone-300 line-clamp-2 opacity-90">
                  {eco.desc}
                </p>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-orange-400 group-hover:underline">
                  <span>Ver paquetes</span>
                  <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Confianza y Expertos Locales */}
      <section className="bg-stone-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            {/* Left Content Column */}
            <div className="space-y-8">
              <div>
                <span className="text-xs font-mono font-bold tracking-widest text-[#6c757d] uppercase">
                  Garantía de Viaje
                </span>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-green-jungle sm:text-4xl mt-2">
                  Viaja con la confianza de los mejores expertos locales
                </h2>
                <p className="mt-4 text-lg text-stone-600 leading-relaxed">
                  Rompe los límites del turismo convencional. Diseñamos planes con bioseguridad, comercio directo y respeto etnográfico absoluto.
                </p>
              </div>

              {/* Verified features */}
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-jungle text-white">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-stone-900">Guías Bilingües Especializados</h3>
                    <p className="mt-1 text-stone-600">
                      Certificados oficialmente por el SENA con más de 10 años de experiencia de campo, rescatando leyendas e historia indígena.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-600 text-white">
                    <Ship className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-stone-900">Transporte Privado de Alta Gama</h3>
                    <p className="mt-1 text-stone-600">
                      Vehículos SUV 4x4 modernos, lanchas fluviales de doble motor con chalecos de seguridad y pilotos fluviales altamente calificados.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-ocean text-white">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-stone-900">Soporte Concierge 24/7</h3>
                    <p className="mt-1 text-stone-600">
                      Mantente cubierto ante cualquier retraso técnico. Agentes de monitoreo locales disponibles en tiempo real durante todo tu trayecto.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image layout with badge */}
            <div className="relative">
              <div className="aspect-h-2 aspect-w-3 overflow-hidden rounded-3xl bg-stone-200 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=800"
                  alt="Cartagena Rivera Travel"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-6 shadow-2xl border border-stone-100 hidden sm:block max-w-[280px]">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-150 text-emerald-700 font-bold">
                    ✓
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-stone-900">Certificación Sostenible</span>
                    <span className="text-xs text-stone-500">Avalado por entes de comercio justo colombianos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Pedacito de Colombia / Product Slider */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-mono font-bold tracking-widest text-emerald-600 uppercase">
              Economía Circular Colectiva
            </span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-green-jungle sm:text-4xl mt-2">
              Lleva un pedacito de Colombia a casa
            </h2>
            <p className="mt-3 text-stone-600">
              Artesanías auténticas y sabores orgánicos directos de pequeños productores de comercio justo.
            </p>
          </div>

          <div className="mt-6 md:mt-0 flex gap-3">
            <button
              id="slider-prev-button"
              onClick={prevCarousel}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 hover:bg-stone-50 transition-colors shadow-xs"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              id="slider-next-button"
              onClick={nextCarousel}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 hover:bg-stone-50 transition-colors shadow-xs"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Highlight Product Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((prod, index) => {
            // Highlighting based on slider index
            const isSelected = activeCarouselIndex === index;
            return (
              <div
                key={prod.id}
                id={`featured-prod-card-${prod.id}`}
                className={`flex flex-col rounded-2xl border bg-white p-5 transition-all duration-300 ${
                  isSelected 
                    ? "ring-2 ring-orange-600 scale-102 shadow-lg"
                    : "border-stone-200/80 hover:border-stone-300 shadow-xs"
                }`}
              >
                <div className="relative aspect-h-4 aspect-w-5 mb-4 overflow-hidden rounded-xl bg-stone-100 h-52">
                  <img
                    src={prod.img}
                    alt={prod.name}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-stone-900/85 px-2.5 py-1 text-[11px] font-semibold text-white tracking-wider uppercase">
                    {prod.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-stone-900 font-serif">
                  {prod.name}
                </h3>
                <p className="mt-2 text-stone-600 text-sm flex-1 leading-relaxed">
                  {prod.desc}
                </p>
                <div className="mt-5 flex items-center justify-between pt-4 border-t border-stone-100">
                  <span className="text-lg font-bold text-green-jungle">
                    {prod.price}
                  </span>
                  <button
                    onClick={onGoToShop}
                    className="flex items-center gap-1.5 rounded-lg bg-green-jungle px-3.5 py-2 text-xs font-semibold text-white hover:bg-green-700"
                  >
                    <span>Comprar</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-12 text-center">
          <button
            onClick={onGoToShop}
            id="browse-full-catalog-btn"
            className="rounded-xl border border-stone-300 bg-white px-8 py-3.5 text-sm font-semibold text-stone-700 hover:bg-stone-50 shadow-xs cursor-pointer inline-flex items-center gap-2"
          >
            <span>Ver Catálogo Completo</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
