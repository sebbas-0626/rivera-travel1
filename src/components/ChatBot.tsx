import React, { useState, useRef, useEffect } from "react";
import { HelpCircle, Send, MessageSquare, X, RefreshCw, Compass, ShieldAlert } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "nacho";
  text: string;
  timestamp: Date;
}

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToPackages: (ecoName?: string) => void;
  onNavigateToShop: () => void;
}

export const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose, onNavigateToPackages, onNavigateToShop }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "nacho",
      text: "¡Hola, parce! Qué alegría saludarte. Soy Nacho, tu guía local de Rivera Travel. Estoy listo para sugerirte destinos mágicos de Colombia, contarte sobre el impacto de nuestro café de origen Arhuaco, o ayudarte a armar una aventura consciente a tu medida. ¿A dónde te gustaría viajar hoy?",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const quickPrompts = [
    { text: "Háblame de Tayrona 🏖️", action: () => handleSend("Háblame del paquete turístico del Tayrona") },
    { text: "Café Orgánico ☕", action: () => handleSend("¿Por qué el café de Rivera Travel es especial?") },
    { text: "Ver Desierto Tatacoa 🌌", action: () => handleSend("Cuéntame qué se hace en el Desierto de la Tatacoa") },
    { text: "Cómo compro artesanías 🛍️", action: () => handleSend("¿Cómo puedo comprar artesanías en la tienda?") }
  ];

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      sender: "user",
      text: text,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setLoading(true);
    setErrorText(null);

    try {
      // Build server-compliant JSON request body with recent chat history
      const historyContext = messages.map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: text,
          history: historyContext
        })
      });

      if (!res.ok) {
        throw new Error(`Error en el servidor: código de respuesta ${res.status}`);
      }

      const data = await res.json();
      
      const nachoMsg: ChatMessage = {
        id: `msg-${Date.now()}-nacho`,
        sender: "nacho",
        text: data.reply || "¡Hola, de una! Cuéntame un poco más de tu idea de viaje y armamos un plan.",
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, nachoMsg]);
    } catch (err: any) {
      console.error("No se pudo conectar con Nacho Guide AI:", err);
      
      // Sophisticated offline local responses based on keywords in case of network discrepancies
      let fallbackText = "¡Qué pena, parce! Se me cayó un momento la comunicación radial aquí en la cordillera. ";
      const cleanLower = text.toLowerCase();

      if (cleanLower.includes("tayrona") || cleanLower.includes("playa") || cleanLower.includes("mar")) {
        fallbackText += "El Parque Tayrona es una locura selvática al lado del mar Caribe. Quédate en nuestros eco-habs tradicionales, caminamos hasta Cabo San Juan, y hacemos careteo guiado en los arrecifes. ¡Pulsa el botón 'Paquetes' arriba para ver los precios de una!";
      } else if (cleanLower.includes("cafe") || cleanLower.includes("café") || cleanLower.includes("compra") || cleanLower.includes("bebida")) {
        fallbackText += "¡Uff, nuestro café de origen cosechado bajo sombra de la Sierra Nevada de Santa Marta! Lo siembran las familias indígenas Arhuacas de manera 150% biológica. Tiene unas notas a cacao espectaculares. Puedes agregarlo al carrito en 'Tienda' y te lo despachamos directo a tu casa con envío gratis en Colombia.";
      } else if (cleanLower.includes("tatacoa") || cleanLower.includes("desierto") || cleanLower.includes("estrellas")) {
        fallbackText += "El desierto de la Tatacoa te va a encantar, el cielo más limpio de Colombia. El plan incluye camionetas 4x4 privadas, caminadas por el cañón ocre de Cuzco, y una noche de estrellas guiada por un astrofísico nativo en el observatorio municipal. ¡Mira todos los detalles en la pestaña Paquetes!";
      } else if (cleanLower.includes("amazonas") || cleanLower.includes("selva")) {
        fallbackText += "La Amazonía es un viaje espiritual completo. Buscamos delfines rosados en los lagos Tarapoto, dormimos en un eco-lodge que flota sobre el río, y compartimos de manera respetuosa con artesanos de la comunidad Ticuna en Puerto Nariño. ¡Espectacular!";
      } else {
        fallbackText += "Pero de una, escríbeme directamente al WhatsApp (+57 300 000 0000) o consulta a nuestros planificadores de viajes conscientes en la sección de 'Nosotros' para pasarte tarifas actualizadas. ¡Te esperamos con un tintico caliente!";
      }

      setErrorText("Operando bajo guía de respaldo local (offline)");
      
      const fallbackMsg: ChatMessage = {
        id: `msg-${Date.now()}-fallback`,
        sender: "nacho",
        text: fallbackText,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    // Hidden state: just list floating trigger with indicator
    return null;
  }

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 w-[350px] sm:w-[410px] h-[550px] bg-white rounded-3xl border border-stone-250/70 shadow-2xl overflow-hidden flex flex-col transition-all animate-fade-in"
      id="nacho-chatbot-panel"
    >
      {/* Drawer Header */}
      <div className="bg-green-jungle text-white p-5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-emerald-700/80 border border-emerald-500/35 flex items-center justify-center font-bold text-white relative">
            <Compass className="h-5 w-5 animate-pulse text-gold-sand" />
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-white" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold">Guía Local Nacho</h3>
            <span className="text-[10px] font-semibold text-emerald-300 uppercase tracking-widest block -mt-1">
              Asesor IA • Rivera Travel
            </span>
          </div>
        </div>
        <button
          id="close-chatbot-btn"
          onClick={onClose}
          className="h-8 w-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition-all cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Messages Scroll viewport */}
      <div className="flex-1 overflow-y-auto p-4 bg-stone-light/50 space-y-4">
        {messages.map((m) => {
          const isUser = m.sender === "user";
          return (
            <div
              key={m.id}
              className={`flex ${isUser ? "justify-end" : "justify-start"} items-start gap-2.5 max-w-[85%] ${
                isUser ? "ml-auto" : "mr-auto"
              }`}
            >
              {!isUser && (
                <div className="h-7 w-7 rounded-full bg-green-jungle shrink-0 flex items-center justify-center text-[10px] font-bold text-white">
                  N
                </div>
              )}
              <div
                className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                  isUser
                    ? "bg-orange-600 text-white rounded-tr-xs"
                    : "bg-white text-stone-850 border border-stone-200 shadow-xs rounded-tl-xs"
                }`}
              >
                p.p {m.text}
                <span className={`block text-[9px] mt-1 text-right ${isUser ? "text-orange-200" : "text-stone-400"}`}>
                  {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          );
        })}

        {/* Loading Bubble Dot indicators */}
        {loading && (
          <div className="flex justify-start items-center gap-2 max-w-[85%]">
            <div className="h-7 w-7 rounded-full bg-green-jungle shrink-0 flex items-center justify-center text-[10px] text-white">
              N
            </div>
            <div className="p-3 bg-white border border-stone-200 rounded-2xl rounded-tl-xs flex items-center gap-1.5 shadow-xs">
              <span className="block h-2 w-2 rounded-full bg-stone-405 animate-bounce" />
              <span className="block h-2 w-2 rounded-full bg-stone-405 animate-bounce delay-100" />
              <span className="block h-2 w-2 rounded-full bg-stone-405 animate-bounce delay-200" />
            </div>
          </div>
        )}

        {/* Offline Back-up Label Indicator */}
        {errorText && (
          <div className="flex items-center justify-center py-1.5 bg-yellow-50 text-yellow-800 rounded-xl text-[10px] font-bold border border-yellow-200 gap-1 opacity-75">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
            <span>{errorText}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Panel */}
      <div className="px-4 py-2 border-t border-stone-200/50 bg-stone-light/40 shrink-0 select-none overflow-x-auto no-scrollbar whitespace-nowrap space-x-2">
        {quickPrompts.map((el, i) => (
          <button
            key={i}
            onClick={el.action}
            disabled={loading}
            className="inline-block py-1.5 px-3 rounded-full border border-stone-200 bg-white text-xs text-stone-700 font-medium hover:border-green-jungle hover:text-green-jungle cursor-pointer transition-colors disabled:opacity-45"
          >
            {el.text}
          </button>
        ))}
      </div>

      {/* Input Composer Footer */}
      <div className="p-4 border-t border-stone-200 bg-white shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputText);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Pregunta a Nacho..."
            disabled={loading}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none focus:border-green-jungle text-sm flex-1 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || loading}
            className="h-11 w-11 rounded-xl bg-green-jungle text-white flex items-center justify-center hover:bg-green-700 transition-all cursor-pointer disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
        <p className="text-[9px] text-center text-stone-400 mt-2 font-mono uppercase tracking-wider">
          Impulsado de forma inteligente por Rivera Travel IA
        </p>
      </div>

    </div>
  );
};
