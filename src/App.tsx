import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { HomeView } from "./components/HomeView";
import { PackagesView } from "./components/PackagesView";
import { ShopView } from "./components/ShopView";
import { GalleryView } from "./components/GalleryView";
import { BlogView } from "./components/BlogView";
import { AboutView } from "./components/AboutView";
import { ChatBot } from "./components/ChatBot";
import { CartDrawer } from "./components/CartDrawer";
import { Product, CartItem, Ecosystem } from "./types";
import { Compass, Instagram, Twitter, Mail, Landmark, Sparkles, HelpCircle } from "lucide-react";

export default function App() {
  const [currentTab, setTab] = useState<string>("inicio");
  const [packageFilter, setPackageFilter] = useState<string | null>(null);
  
  // Floating Interactive States
  const [chatbotOpen, setChatbotOpen] = useState<boolean>(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState<boolean>(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Local storage synchronization for shopping cart
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("rivera_travel_cart");
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error("No se pudo cargar el carrito de compras desde el almacenamiento local:", e);
    }
  }, []);

  const saveCartToLocalStorage = (items: CartItem[]) => {
    try {
      localStorage.setItem("rivera_travel_cart", JSON.stringify(items));
    } catch (e) {
      console.error("No se pudo guardar el carrito de compras en el almacenamiento local:", e);
    }
  };

  // Add item to cart
  const handleAddToCart = (product: Product) => {
    const existing = cartItems.find((item) => item.product.id === product.id);
    let updated: CartItem[];
    if (existing) {
      updated = cartItems.map((item) =>
        item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updated = [...cartItems, { product, quantity: 1 }];
    }
    setCartItems(updated);
    saveCartToLocalStorage(updated);
    setCartDrawerOpen(true); // Open the drawer so user sees immediate feedback!
  };

  // Remove item from cart
  const handleRemoveItem = (prodId: string) => {
    const updated = cartItems.filter((item) => item.product.id !== prodId);
    setCartItems(updated);
    saveCartToLocalStorage(updated);
  };

  // Update item quantity
  const handleUpdateQuantity = (prodId: string, diff: number) => {
    const updated = cartItems
      .map((item) => {
        if (item.product.id === prodId) {
          const newQty = item.quantity + diff;
          return { ...item, quantity: newQty };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);
    setCartItems(updated);
    saveCartToLocalStorage(updated);
  };

  // Navigate to packages and preset specific ecosystem filters
  const handleNavigateToPackages = (ecoName?: string) => {
    if (ecoName) {
      setPackageFilter(ecoName);
    } else {
      setPackageFilter("Todos");
    }
    setTab("paquetes");
  };

  const handleNavigateToShop = () => {
    setTab("tienda");
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-stone-warm">
      
      {/* Polished Site Header */}
      <Header
        currentTab={currentTab}
        setTab={(tab) => {
          setTab(tab);
          setPackageFilter(null); // Reset filter when clicking normal nav packages
        }}
        openChat={() => setChatbotOpen(true)}
        cartItemsCount={cartItems.reduce((acc, curr) => acc + curr.quantity, 0)}
        openCart={() => setCartDrawerOpen(true)}
      />

      {/* Main Dynamically Rendered Content Views with neat alignment spacing */}
      <main className="flex-1 flex flex-col">
        {currentTab === "inicio" && (
          <HomeView
            onExplorePackages={handleNavigateToPackages}
            onGoToShop={handleNavigateToShop}
          />
        )}
        {currentTab === "paquetes" && (
          <PackagesView initialFilter={packageFilter} />
        )}
        {currentTab === "tienda" && (
          <ShopView
            onAddToCart={handleAddToCart}
            cartItemsCount={cartItems.reduce((acc, curr) => acc + curr.quantity, 0)}
            openCart={() => setCartDrawerOpen(true)}
          />
        )}
        {currentTab === "galeria" && <GalleryView />}
        {currentTab === "blog" && <BlogView />}
        {currentTab === "nosotros" && (
          <AboutView onSelectEcosystem={handleNavigateToPackages} />
        )}
      </main>

      {/* Persistent floating triggers when panels are closed */}
      {!chatbotOpen && (
        <button
          id="floating-nacho-btn"
          onClick={() => setChatbotOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-jungle text-white shadow-2xl hover:scale-110 hover:bg-green-700 transition-all cursor-pointer ring-4 ring-green-jungle/10 group"
          title="Hablar con Nacho Guía IA"
        >
          <HelpCircle className="h-6 w-6 group-hover:rotate-12 transition-transform text-gold-sand" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500" />
          </span>
        </button>
      )}

      {/* Sliding Dialog drawers and widgets */}
      <ChatBot
        isOpen={chatbotOpen}
        onClose={() => setChatbotOpen(false)}
        onNavigateToPackages={handleNavigateToPackages}
        onNavigateToShop={handleNavigateToShop}
      />

      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveItem}
        onUpdateQuantity={handleUpdateQuantity}
      />

      {/* Polished Footing with Multi-columns */}
      <footer className="bg-stone-900 text-white border-t border-stone-800" id="site-footer">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Branding Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-jungle text-white">
                  <Compass className="h-4 w-4" />
                </div>
                <span className="font-serif text-xl font-bold tracking-tight text-white">
                  Rivera <span className="text-gold-sand">Travel</span>
                </span>
              </div>
              <p className="text-stone-400 text-xs leading-relaxed">
                Operador oficial de turismo consciente y comercio justo consolidado en Colombia. Registro Nacional de Turismo (RNT) N° 48190-CO.
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="space-y-3">
              <h4 className="font-serif text-sm font-bold tracking-wider text-gold-sand uppercase">Nuestras Rutas</h4>
              <ul className="space-y-1.5 text-xs text-stone-300">
                <li><button onClick={() => handleNavigateToPackages(Ecosystem.PLAYAS_OCEANOS)} className="hover:text-white hover:underline text-left">Paraíso Tayrona ({Ecosystem.PLAYAS_OCEANOS})</button></li>
                <li><button onClick={() => handleNavigateToPackages(Ecosystem.DESIERTOS)} className="hover:text-white hover:underline text-left">Mística Tatacoa ({Ecosystem.DESIERTOS})</button></li>
                <li><button onClick={() => handleNavigateToPackages(Ecosystem.SELVA_SALVAJE)} className="hover:text-white hover:underline text-left">Amazonía Profunda ({Ecosystem.SELVA_SALVAJE})</button></li>
                <li><button onClick={() => handleNavigateToPackages(Ecosystem.BOSQUES_MONTANAS)} className="hover:text-white hover:underline text-left">Secretos de Cocora ({Ecosystem.BOSQUES_MONTANAS})</button></li>
              </ul>
            </div>

            {/* Social Responsibility Column */}
            <div className="space-y-3">
              <h4 className="font-serif text-sm font-bold tracking-wider text-gold-sand uppercase">Impacto</h4>
              <ul className="space-y-1.5 text-xs text-stone-400">
                <li className="flex gap-2 items-center">
                  <Landmark className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>Cero intermediarios comerciales</span>
                </li>
                <li className="flex gap-2 items-center">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>Cultura indígena dignificada</span>
                </li>
                <li className="flex gap-2 items-center text-stone-300">
                  <span>✓ 100% Compensación de carbono</span>
                </li>
              </ul>
            </div>

            {/* Contact Support Column */}
            <div className="space-y-3">
              <h4 className="font-serif text-sm font-bold tracking-wider text-gold-sand uppercase">Involúcrate</h4>
              <p className="text-xs text-stone-400 leading-relaxed">¿Deseas vender tus artesanías comunitarias o registrarte como guía bilingüe local? Escríbenos.</p>
              <div className="flex gap-3 text-stone-300">
                <a href="#" className="hover:text-white" title="Instagram"><Instagram className="h-4 w-4" /></a>
                <a href="#" className="hover:text-white" title="Twitter"><Twitter className="h-4 w-4" /></a>
                <a href="mailto:operaciones@riveratravel.co" className="hover:text-white" title="Email"><Mail className="h-4 w-4" /></a>
              </div>
            </div>

          </div>

          <div className="mt-8 pt-8 border-t border-stone-800 text-center text-xs text-stone-400 flex flex-col sm:flex-row justify-between gap-4">
            <p>&copy; {new Date().getFullYear()} Rivera Travel S.A.S. Todos los derechos reservados.</p>
            <div className="flex justify-center gap-4">
              <a href="#" className="hover:underline">Políticas de Privacidad</a>
              <a href="#" className="hover:underline">Términos y Condiciones</a>
              <a href="#" className="hover:underline">Código Ético del Turismo</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
