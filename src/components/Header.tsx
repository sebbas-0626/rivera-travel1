import React, { useState } from "react";
import { Compass, ShoppingBag, Image as ImageIcon, BookOpen, Users, Phone, Menu, X, HelpCircle } from "lucide-react";

interface HeaderProps {
  currentTab: string;
  setTab: (tab: string) => void;
  openChat: () => void;
  cartItemsCount: number;
  openCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, setTab, openChat, cartItemsCount, openCart }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "inicio", label: "Inicio", icon: Compass },
    { id: "paquetes", label: "Paquetes", icon: Compass },
    { id: "tienda", label: "Tienda", icon: ShoppingBag },
    { id: "galeria", label: "Galería", icon: ImageIcon },
    { id: "blog", label: "Blog", icon: BookOpen },
    { id: "nosotros", label: "Nosotros", icon: Users },
  ];

  const handleNavClick = (id: string) => {
    setTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/80 bg-stone-light/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick("inicio")} 
          className="flex cursor-pointer items-center gap-2 group"
          id="brand-logo-container"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-jungle text-white transition-transform group-hover:scale-105">
            <Compass className="h-5 w-5 animate-spin-slow" />
          </div>
          <div>
            <span className="font-serif text-2xl font-bold tracking-tight text-green-jungle">
              Rivera <span className="text-gold-sand">Travel</span>
            </span>
            <p className="text-[10px] font-mono tracking-widest text-[#6c757d] uppercase -mt-1 font-semibold">
              Turismo Consciente
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-green-jungle/10 text-green-jungle shadow-xs"
                    : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Cart Icon inside Tienda or global */}
          <button
            id="global-cart-button"
            onClick={openCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 hover:bg-stone-50 hover:text-stone-900 transition-all shadow-xs"
            title="Ver carrito de compras"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[10px] font-bold text-white ring-2 ring-white animate-bounce">
                {cartItemsCount}
              </span>
            )}
          </button>

          {/* AI Guide Nacho Trigger */}
          <button
            id="nacho-guide-trigger"
            onClick={openChat}
            className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 hover:bg-stone-50 hover:text-stone-900 transition-all shadow-xs"
            title="Hablar con Nacho, tu guía IA"
          >
            <HelpCircle className="h-5 w-5 text-green-jungle" />
          </button>

          {/* Direct WhatsApp Action Call */}
          <a
            href="https://wa.me/573000000000?text=Hola%20Rivera%20Travel!%20Me%20encantar%C3%ADa%20cotizar%20un%20viaje%20de%20experiencia%20por%20Colombia."
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            id="whatsapp-direct-link"
            className="hidden sm:flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-emerald-700 hover:scale-102 transition-all"
          >
            <Phone className="h-4 w-4 fill-white text-emerald-600" />
            <span>Asesor WhatsApp</span>
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            id="mobile-drawer-trigger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-stone-light px-4 py-4 shadow-lg transition-all absolute w-full left-0 bg-stone-warm">
          <div className="space-y-2">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-mobile-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-all ${
                    isActive
                      ? "bg-green-jungle text-white"
                      : "text-stone-700 hover:bg-stone-200"
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            
            {/* Mobile CTAs */}
            <div className="grid grid-cols-2 gap-2 pt-4 border-t border-stone-200">
              <button
                onClick={() => { setMobileMenuOpen(false); openChat(); }}
                className="flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white py-3 text-sm font-semibold text-stone-700"
              >
                <HelpCircle className="h-4 w-4 text-green-jungle" />
                <span>Nacho Guía IA</span>
              </button>
              <a
                href="https://wa.me/573000000000?text=Hola%20Rivera%20Travel!%20Me%20encantar%C3%ADa%20cotizar%20un%20viaje%20de%20experiencia%20por%20Colombia."
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <Phone className="h-4 w-4 fill-white text-emerald-600" />
                <span>Asesor WA</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
