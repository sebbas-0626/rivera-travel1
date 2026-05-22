import React, { useState } from "react";
import { Send, MapPin, Phone, Mail, Award, Anchor, CheckCircle, Navigation } from "lucide-react";

interface AboutViewProps {
  onSelectEcosystem: (ecoName: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onSelectEcosystem }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "Cualquiera",
    message: ""
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [activePin, setActivePin] = useState<string | null>(null);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        destination: "Cualquiera",
        message: ""
      });
    }, 4500);
  };

  // Colombian Travel Pins coordinates on our Vector SVG Map
  const mapHotspots = [
    {
      id: "guajira",
      name: "La Guajira (Uribia)",
      eco: "Desiertos de Ensueño",
      x: "58%",
      y: "14%",
      desc: "Hogar de la mística comunidad Wayuu y dunas de arena naranja acariciadas por el Caribe."
    },
    {
      id: "sierra",
      name: "Sierra Nevada (Santa Marta)",
      eco: "Playas y Océanos",
      x: "50%",
      y: "18%",
      desc: "El macizo montañoso costero más alto del mundo, cuna nativa de los pueblos arhuacos y kogui."
    },
    {
      id: "cocora",
      name: "Eje Cafetero (Cocora)",
      eco: "Bosques y Montañas",
      x: "38%",
      y: "48%",
      desc: "Valle místico custodiado por gigantescas palmas de cera y aromas a cafetales orgánicos selectos."
    },
    {
      id: "amazonas",
      name: "Río Amazonas (Puerto Nariño)",
      eco: "Selva Salvaje",
      x: "54%",
      y: "88%",
      desc: "Inmensa selva biodiversa regada por el gran río, custodiado por delfines rosados y saberes Ticuna."
    }
  ];

  return (
    <div className="flex-1 bg-stone-warm py-12" id="about-us-view">
      
      {/* 1. History & Story */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Story Image with organic framed look */}
          <div className="relative">
            <div className="aspect-h-4 aspect-w-3 overflow-hidden rounded-3xl bg-stone-100 shadow-xl border border-stone-200">
              <img
                src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800"
                alt="Caficultores Rivera Travel"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-green-jungle text-white p-6 rounded-2xl shadow-2xl max-w-xs border border-green-800/10">
              <p className="font-serif italic text-lg leading-relaxed text-stone-100">
                &ldquo;El turismo no debe ser una huella que destruye, sino una semilla que hace florecer el saber nativo.&rdquo;
              </p>
              <span className="block text-xs font-mono tracking-widest uppercase text-gold-sand mt-3 font-semibold text-right">
                — Fundadores Rivera Travel
              </span>
            </div>
          </div>

          {/* Story Text details */}
          <div className="space-y-6">
            <span className="text-xs font-mono font-bold tracking-widest text-[#6c757d] uppercase bg-stone-100 px-3 py-1.5 rounded-full inline-block">
              Nuestros Orígenes
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-green-jungle leading-tight">
              Tejiendo el futuro del turismo consciente
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Rivera Travel nació como un experimento comunitario liderado por biólogos, maestros baristas y guías nativos en el año 2020. Constatamos cómo las agencias comerciales convencionales explotaban los espacios protegidos de Colombia sin retribuir de forma justa a sus verdaderos cuidadores. 
            </p>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Con esta premisa en mente, forjamos un modelo híbrido inédito: combinamos el turismo de expedición prémium con la comercialización justa de café de origen, panela campesina y tejidos Wayuu. Hoy, el 100% de nuestros beneficios de tienda se destina al autoabastecimiento soberano de 4 comunidades piloto en La Guajira, Sierra Nevada, Cundinamarca y el Amazonas.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-200">
              <div>
                <span className="block text-3xl font-bold text-green-jungle font-serif">100%</span>
                <span className="text-xs text-stone-550 font-medium">Comercio Local Humano</span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-orange-600 font-serif">Neutral</span>
                <span className="text-xs text-stone-550 font-medium">Bajo en Carbono</span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-[#0369a1] font-serif">4</span>
                <span className="text-xs text-stone-550 font-medium font-serif">Ecosistemas Piloto</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Interactive stylized Vector Map of Colombia */}
      <section className="bg-stone-100 border-t border-b border-stone-200/50 py-20 mb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Map sidebar guide */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono font-bold tracking-widest text-emerald-600 uppercase">
                Geografía de Origen
              </span>
              <h2 className="font-serif text-3xl font-bold text-green-jungle leading-tight">
                Nuestros Santos de Conservación
              </h2>
              <p className="text-stone-650 text-sm sm:text-base leading-relaxed">
                Opere con confianza. Hacemos presencia directa en las regiones más salvajes y custodiadas de Colombia. Haz clic en los pines interactivos del mapa para revelar los detalles de conservación y explorar su ecosistema.
              </p>

              {/* Dynamic hotspot cards */}
              <div className="space-y-3">
                {mapHotspots.map((pin) => (
                  <button
                    key={pin.id}
                    id={`hotspot-selector-${pin.id}`}
                    onClick={() => setActivePin(pin.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                      activePin === pin.id
                        ? "bg-white border-green-jungle shadow-md ring-1 ring-green-jungle"
                        : "bg-transparent border-stone-200 hover:bg-stone-50"
                    }`}
                  >
                    <MapPin className={`h-5 w-5 shrink-0 mt-0.5 ${activePin === pin.id ? "text-green-jungle" : "text-stone-400"}`} />
                    <div>
                      <span className="block text-sm font-bold text-stone-900">{pin.name}</span>
                      <span className="block text-xs font-semibold text-orange-600 font-mono uppercase mt-0.5">{pin.eco}</span>
                      {activePin === pin.id && (
                        <p className="text-xs text-stone-550 mt-2 leading-relaxed animate-fade-in">
                          {pin.desc}
                          <button
                            onClick={() => onSelectEcosystem(pin.eco)}
                            className="block text-[11px] font-bold text-green-jungle underline mt-2 hover:text-green-700"
                          >
                            Filtrar paquetes de {pin.eco} &rarr;
                          </button>
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Map SVG container */}
            <div className="lg:col-span-7 flex justify-center">
              <div className="relative w-full max-w-[460px] aspect-h-4 aspect-w-3 bg-white/80 border border-stone-250/60 rounded-3xl p-6 sm:p-10 shadow-lg overflow-hidden select-none">
                
                {/* Visual Abstract SVG map outline resembling Colombia layout */}
                <svg
                  viewBox="0 0 200 240"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full text-emerald-100 stroke-emerald-800/25"
                >
                  {/* Styled minimalist Colombia outline */}
                  <path
                    d="M 120,20 C 130,10 145,15 155,25 C 165,35 150,45 160,55 C 170,65 155,75 145,80 C 135,85 140,95 130,105 C 120,115 135,125 125,135 C 115,145 125,160 115,175 C 105,190 120,210 110,225 C 100,240 85,235 75,225 C 65,215 55,210 60,195 C 65,180 75,170 70,160 C 65,150 50,145 55,135 C 60,125 45,115 50,105 C 55,95 65,90 60,80 C 55,70 65,65 75,70 C 85,75 90,65 95,55 C 100,45 110,30 120,20 Z"
                    fill="#edf5f0"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                    className="transition-colors hover:fill-emerald-100"
                  />
                  
                  {/* Major cities guidance grids for premium feel */}
                  <text x="78" y="172" fill="#adb5bd" fontSize="5" fontFamily="monospace">BOGOTÁ</text>
                  <circle cx="95" cy="168" r="1.5" fill="#ca8a04" />

                  <text x="32" y="152" fill="#adb5bd" fontSize="5" fontFamily="monospace">CALI</text>
                  <circle cx="58" cy="148" r="1" fill="#adb5bd" />

                  <text x="38" y="125" fill="#adb5bd" fontSize="5" fontFamily="monospace">MEDELLÍN</text>
                  <circle cx="62" cy="122" r="1.5" fill="#adb5bd" />
                </svg>

                {/* Hotspot pins superimposed absolutely over custom map */}
                {mapHotspots.map((pin) => {
                  const isActive = activePin === pin.id;
                  return (
                    <div
                      key={pin.id}
                      style={{ left: pin.x, top: pin.y }}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                    >
                      <button
                        id={`map-pin-${pin.id}`}
                        onClick={() => setActivePin(isActive ? null : pin.id)}
                        className={`relative flex h-8 w-8 items-center justify-center rounded-full transition-all border outline-none cursor-pointer ${
                          isActive
                            ? "bg-green-jungle text-white border-white scale-110 shadow-lg ring-4 ring-green-jungle/20"
                            : "bg-white text-green-jungle border-stone-200 hover:scale-110 hover:shadow-md"
                        }`}
                      >
                        <Navigation className={`h-3.5 w-3.5 transform rotate-45 ${isActive ? "text-white" : "text-green-jungle"}`} />
                        
                        {/* Ring pulses animation */}
                        <span className="absolute -inset-1 rounded-full border border-emerald-500/35 animate-ping opacity-75 pointer-events-none" />
                      </button>

                      {/* Small floating hover tooltip name */}
                      <span className="absolute left-1/2 -bottom-6 transform -translate-x-1/2 bg-stone-900/90 text-[9px] font-mono font-bold text-white px-1.5 py-0.5 rounded shadow-xs whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                        {pin.name}
                      </span>
                    </div>
                  );
                })}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Contact Form & Sede cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Contact Form Column */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-stone-200/80 shadow-md">
            <span className="text-xs font-mono font-bold tracking-widest text-emerald-600 uppercase">
              Asistencia Inmediata
            </span>
            <h2 className="font-serif text-3xl font-bold text-stone-950 mt-1.5 mb-2">
              Ponte en contacto
            </h2>
            <p className="text-stone-550 text-sm leading-relaxed mb-8">
              Cuéntanos sobre tus fechas deseadas e ideas de viaje. Te asignaremos un planificador experto para estructurar tu ruta.
            </p>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Nombre Completo</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Sofía Restrepo"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 bg-[#fbfbf9] px-4 py-2.5 text-sm outline-none focus:border-green-jungle focus:ring-1 focus:ring-green-jungle transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Correo Electrónico</label>
                  <input
                    type="email"
                    required
                    placeholder="sofia@correo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 bg-[#fbfbf9] px-4 py-2.5 text-sm outline-none focus:border-green-jungle focus:ring-1 focus:ring-green-jungle transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">WhatsApp / Teléfono</label>
                  <input
                    type="tel"
                    placeholder="Ej. +57 300 123 4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 bg-[#fbfbf9] px-4 py-2.5 text-sm outline-none focus:border-green-jungle focus:ring-1 focus:ring-green-jungle transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Ecosistema Preferido</label>
                  <select
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 bg-[#fbfbf9] px-4 py-2.5 text-sm outline-none focus:border-green-jungle focus:ring-1 focus:ring-green-jungle transition-all"
                  >
                    <option value="Cualquiera">Cualquiera (Preguntar a Nacho Guide)</option>
                    <option value="Playas y Océanos">Playas y Océanos (Tayrona)</option>
                    <option value="Bosques y Montañas">Bosques y Montañas (Cocora)</option>
                    <option value="Desiertos de Ensueño">Desiertos de Ensueño (Tatacoa)</option>
                    <option value="Selva Salvaje">Selva Salvaje (Amazonas)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Mensaje / Especificaciones particulares</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Detalla fechas tentativas de viaje, condiciones de salud, número de niños, si te interesa hospedar en eco-habs o fincas orgánicas tiernas."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 bg-[#fbfbf9] px-4 py-2.5 text-sm outline-none focus:border-green-jungle focus:ring-1 focus:ring-green-jungle transition-all"
                />
              </div>

              <button
                type="submit"
                id="about-contact-submit-btn"
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-green-jungle px-8 py-3.5 font-bold text-white hover:bg-green-700 transition-all cursor-pointer shadow-xs"
              >
                <Send className="h-4 w-4" />
                <span>Enviar Mi Consulta</span>
              </button>

              {submitSuccess && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-500/10 p-4 text-xs font-semibold text-emerald-800 animate-fade-in">
                  ¡Excelente, {formData.name}! Tu consulta ha sido consolidada en nuestra estación de operaciones. Te contactaremos vía WhatsApp o correo en un lapso no mayor a 2 horas en días hábiles.
                </div>
              )}
            </form>
          </div>

          {/* Right: Oficina / Live Chat Contacts */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-xs space-y-4">
              <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2 border-b border-stone-100 pb-2">
                <MapPin className="h-5 w-5 text-emerald-700 shrink-0" />
                <span>Nuestra Sede Administrativa</span>
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Calle 72 # 5 - 28, Piso 4 <br />
                La Merced, Bogotá D.C. - Colombia <br />
                <span className="block text-xs text-stone-400 mt-1">Sugerido agendar cita de asesoría personalizada previa.</span>
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-xs space-y-4">
              <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2 border-b border-stone-100 pb-2">
                <Phone className="h-5 w-5 text-emerald-700 shrink-0" />
                <span>Contacto Directo 24 Siete</span>
              </h3>
              <p className="text-stone-650 text-sm space-y-1">
                <span className="block"><strong>Línea Nacional:</strong> +57 (1) 321-4567</span>
                <span className="block"><strong>Móvil / WhatsApp Concierge:</strong> +57 300 000 0000</span>
                <span className="block"><strong>Correo de operaciones:</strong> soporte@riveratravel.co</span>
              </p>
            </div>

            <div className="bg-emerald-800 text-[#fbfbf9] rounded-2xl p-6 shadow-md border border-emerald-900/10 space-y-3 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-15 translate-x-4 translate-y-4">
                <Award className="h-32 w-32" />
              </div>
              <h3 className="font-serif text-lg font-bold">Llamada de Emergencia Local</h3>
              <p className="text-xs text-emerald-250 leading-relaxed">
                Nuestros clientes con paquetes en curso reciben el número telefónico satelital encriptado del guía asignado asignado, además de acceso preferente de rescate montañero o fluvial coordinado.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
