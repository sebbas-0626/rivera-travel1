import React from "react";
import { X, Trash2, Smartphone, HelpCircle, ShieldAlert, ShoppingBag } from "lucide-react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (prodId: string) => void;
  onUpdateQuantity: (prodId: string, diff: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, cartItems, onRemoveItem, onUpdateQuantity }) => {
  if (!isOpen) return null;

  const totalCost = cartItems.reduce((acc, curr) => acc + curr.product.priceCOP * curr.quantity, 0);

  const formatCOP = (num: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(num);
  };

  const handleCheckoutWhatsApp = () => {
    if (cartItems.length === 0) return;

    let itemsText = "";
    cartItems.forEach((item) => {
      itemsText += `- ${item.product.name} [x${item.quantity}] : Tarifa: ${formatCOP(item.product.priceCOP * item.quantity)}\n`;
    });

    const text = `Hola Rivera Travel, me interesa consolidar mi orden de compra de comercio justo con estos productos de la tienda:\n\n${itemsText}\nTotal: ${formatCOP(totalCost)}\n\n¿Por favor me indican disponibilidad y método de pago rápido? Muchas gracias.`;
    const url = `https://wa.me/573000000000?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-900/60 backdrop-blur-xs select-none">
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl overflow-hidden flex flex-col border-l border-stone-200">
        
        {/* Header */}
        <div className="p-5 border-b border-stone-100 flex items-center justify-between shrink-0 bg-stone-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-green-jungle" />
            <h3 className="font-serif text-lg font-bold text-stone-950">Mi Carrito de Compras</h3>
          </div>
          <button
            id="close-cart-drawer-btn"
            onClick={onClose}
            className="h-8 w-8 rounded-full hover:bg-stone-200 flex items-center justify-center text-stone-600 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <ShoppingBag className="h-16 w-16 text-stone-200 animate-pulse" />
              <div>
                <h4 className="font-bold text-stone-800 font-serif">Tu carrito está vacío</h4>
                <p className="text-xs text-stone-500 mt-1 leading-relaxed max-w-[200px] mx-auto">
                  Agrega deliciosos cafés de origen o artesanías auténticas para apoyar comunidades colombianas.
                </p>
              </div>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.product.id}
                id={`cart-item-${item.product.id}`}
                className="flex gap-3 bg-[#fbfbf9] p-3 rounded-xl border border-stone-200/65"
              >
                <div className="h-16 w-16 rounded-lg overflow-hidden bg-stone-100 shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <span className="block text-[10px] uppercase font-mono tracking-widest text-[#6c757d]">
                    {item.product.category}
                  </span>
                  <h4 className="text-sm font-bold text-stone-900 truncate font-serif">
                    {item.product.name}
                  </h4>
                  <span className="block text-xs text-green-jungle font-semibold">
                    {formatCOP(item.product.priceCOP)} COP
                  </span>

                  {/* Quantity and Actions */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center border border-stone-250 bg-white rounded-lg">
                      <button
                        id={`quantity-dec-${item.product.id}`}
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="px-2 py-0.5 text-xs text-stone-600 font-bold hover:bg-stone-50 rounded-l-lg"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-bold text-stone-800 font-mono">
                        {item.quantity}
                      </span>
                      <button
                        id={`quantity-inc-${item.product.id}`}
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="px-2 py-0.5 text-xs text-stone-600 font-bold hover:bg-stone-50 rounded-r-lg"
                      >
                        +
                      </button>
                    </div>

                    <button
                      id={`remove-item-${item.product.id}`}
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-stone-400 hover:text-red-650 p-1 rounded-md"
                      title="Eliminar producto"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Checkout panel */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-stone-200 bg-stone-50 space-y-4 shrink-0">
            <div className="flex items-center justify-between text-base font-bold text-stone-900 border-b border-stone-150 pb-3">
              <span>Gran Total Reserva:</span>
              <span className="text-xl font-bold text-green-jungle">{formatCOP(totalCost)} COP</span>
            </div>

            <div className="bg-emerald-50 text-emerald-800 border border-emerald-500/10 rounded-xl p-3 flex gap-2.5 items-start">
              <ShieldAlert className="h-4.5 w-4.5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs font-semibold">Despacho 100% Garantizado</span>
                <span className="block text-[10px] text-emerald-600 leading-relaxed mt-0.5">
                  Una vez realices el pago directo por WhatsApp, nuestro concierge local consolidará el envío prioritario nacional e internacional.
                </span>
              </div>
            </div>

            <button
              id="cart-whatsapp-checkout-btn"
              onClick={handleCheckoutWhatsApp}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-green-jungle py-3.5 font-bold text-white hover:bg-green-700 hover:scale-101 transition-all cursor-pointer shadow-md shadow-green-jungle/10"
            >
              <Smartphone className="h-4 w-4" />
              <span>Comprar pedido por WhatsApp</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
