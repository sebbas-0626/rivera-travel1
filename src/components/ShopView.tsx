import React, { useState } from "react";
import { ShoppingCart, Award, CheckCircle, Smartphone, ArrowRight, Star, Heart, Trash2, ShieldCheck, RefreshCw, Layers } from "lucide-react";
import { PRODUCTS } from "../data";
import { Product, ProductGroup } from "../types";

interface ShopViewProps {
  onAddToCart: (p: Product) => void;
  cartItemsCount: number;
  openCart: () => void;
}

export const ShopView: React.FC<ShopViewProps> = ({ onAddToCart, cartItemsCount, openCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  const categories = ["Todos", "Café de Origen", "Artesanías", "Orgánicos"];

  const filteredProducts = selectedCategory === "Todos"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const formatCOP = (num: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(num);
  };

  const handleOrderDirectWhatsApp = (p: Product) => {
    const text = `Hola Rivera Travel, me interesa comprar directamente el producto: "${p.name}" (${p.unit}) por valor de ${formatCOP(p.priceCOP)}. ¿Me indican los medios de pago y envío? Generado desde la web.`;
    const url = `https://wa.me/573000000000?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="flex-1 bg-stone-warm py-12" id="shop-view-container">
      
      {/* 1. Hero Promo */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12">
        <div className="relative overflow-hidden rounded-3xl bg-green-jungle text-white px-8 py-12 md:p-16 shadow-xl">
          {/* Subtle background decoration */}
          <div className="absolute inset-0 bg-[#0f5132]/30 mix-blend-multiply" />
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-emerald-500/15" />
          
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-block rounded-full bg-emerald-500/20 px-3.5 py-1.5 text-xs font-bold tracking-widest text-emerald-350 uppercase">
              100% Comercio Justo Directo
            </span>
            <h1 className="font-serif text-3xl font-bold sm:text-5xl tracking-tight leading-tight">
              Artesanía y Sabor <br />
              <span className="text-gold-sand">con Impacto Social</span>
            </h1>
            <p className="text-stone-200 text-base leading-relaxed sm:text-lg">
              El 100% del margen de utilidad se transfiere directamente a cooperativas y asociaciones autónomas campesinas e indígenas colombianas. Reabastecemos despensas e identidades ancestrales de forma responsable.
            </p>
            <div className="pt-4 flex items-center gap-2">
              <button
                id="view-cart-on-top-btn"
                onClick={openCart}
                className="flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white shadow-lg shadow-orange-600/25 hover:bg-orange-700 transition-all text-sm cursor-pointer"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Ver Mi Carrito ({cartItemsCount})</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Collection Filters */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              Nuestra Colección Curada
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">Materia prima pura elaborada individualmente</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`shop-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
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
      </div>

      {/* 3. Products Grid with elegant & compact boutique styling */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          
          {filteredProducts.map((p) => {
            return (
              <div
                key={p.id}
                id={`product-card-${p.id}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                {/* Compact square image viewport */}
                <div className="relative w-full aspect-square bg-stone-100 overflow-hidden shrink-0">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category badge */}
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-stone-900/75 backdrop-blur-xs px-2.5 py-0.5 text-[9px] font-mono font-bold text-white uppercase tracking-wider">
                    {p.category}
                  </span>
                  {/* Organic certificate badge */}
                  {p.organicCertified && (
                    <span className="absolute top-2.5 right-2.5 rounded-full bg-emerald-600 px-2 py-0.5 text-[8.5px] font-bold text-white uppercase tracking-wider">
                      Bio-Certificado
                    </span>
                  )}
                </div>

                {/* Info and action panel */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <span className="block text-[10px] font-mono font-semibold text-stone-450 tracking-wider">
                      {p.unit}
                    </span>
                    <h3 className="font-serif text-base font-bold text-stone-900 line-clamp-2 leading-snug">
                      {p.name}
                    </h3>
                    <p className="text-xs text-stone-550 leading-relaxed line-clamp-2">
                      {p.description}
                    </p>
                    {/* Tiny community benefit indicator */}
                    {p.familiesBenefited && (
                      <div className="inline-flex items-center gap-1 text-[10px] text-emerald-800 font-semibold bg-emerald-50/75 border border-emerald-500/10 rounded px-2 py-0.5 mt-1">
                        <span>✓ {p.familiesBenefited} familias aliadas</span>
                      </div>
                    )}
                  </div>

                  {/* Pricing and buttons row */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                    <div className="shrink-0">
                      <span className="block text-[8.5px] font-mono uppercase tracking-wider text-stone-400">Precio Justo</span>
                      <span className="text-base font-bold text-green-jungle block -mt-0.5">
                        {formatCOP(p.priceCOP)}
                      </span>
                    </div>

                    <div className="flex gap-1 flex-1 justify-end">
                      <button
                        id={`buy-direct-wa-${p.id}`}
                        onClick={() => handleOrderDirectWhatsApp(p)}
                        className="rounded-lg border border-stone-200 bg-white p-2 text-stone-500 hover:text-green-jungle hover:border-green-jungle transition-all cursor-pointer flex items-center justify-center shrink-0"
                        title="Comprar por WhatsApp"
                      >
                        <Smartphone className="h-4 w-4" />
                      </button>
                      <button
                        id={`add-cart-btn-${p.id}`}
                        onClick={() => onAddToCart(p)}
                        className="rounded-lg bg-orange-600 px-3 py-2 text-[11px] font-bold text-white shadow-xs hover:bg-orange-700 transition-all flex-1 text-center cursor-pointer"
                      >
                        Agregar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

        </div>
      </div>

      {/* 4. Nuestra Promesa Rivera Panel */}
      <section className="bg-stone-100 border-t border-b border-stone-200/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-green-jungle">
              Nuestra Promesa Rivera
            </h2>
            <p className="mt-2 text-stone-600 text-sm sm:text-base">
              Establecemos lazos de mutuo progreso biológico y patrimonial con cada familia aliada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6 border border-stone-200/50 text-center space-y-3 shadow-xs">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <RefreshCw className="h-6 w-6 animate-spin-slow" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 font-serif">Trato 100% Directo</h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Suprimimos todos los intermediarios comerciales. Toda retribución se destina de forma íntegra a cooperativas y resguardos gestores oficiales.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-stone-200/50 text-center space-y-3 shadow-xs">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#ecf5fa] text-[#0369a1]">
                <Layers className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 font-serif">Bio-Diversidad Activa</h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Fomentamos métodos agrícolas de policultivo bajo sombra, impidiendo el uso abusivo de pesticidas y conservando las reservas de agua locales.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-stone-200/50 text-center space-y-3 shadow-xs">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 font-serif">Preservación Cultural</h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Sostenemos y documentamos con dignidad las técnicas artesanales de filado, tallado y tejido, respetando la propiedad intelectual comunitaria.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
