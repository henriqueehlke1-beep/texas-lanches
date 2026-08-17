import React, { useState, useEffect } from 'react';
import { 
  MapPin, Clock, Phone, MessageSquare, Instagram, 
  ExternalLink, Sparkles, Flame, CheckCircle, Navigation 
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { isRestaurantOpenNow } from '../config/restaurantConfig';

export const LocationContactSection: React.FC = () => {
  const { config } = useCart();
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    setIsOpen(isRestaurantOpenNow(config));
    const timer = setInterval(() => setIsOpen(isRestaurantOpenNow(config)), 60000);
    return () => clearInterval(timer);
  }, [config]);

  const cleanPhone = config.whatsappNumber.replace(/\D/g, '');

  return (
    <section id="contato" className="py-20 md:py-28 bg-neutral-950 border-t border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-red-500 mb-2">
            <MapPin className="w-4 h-4" />
            <span>Onde Estamos & Como Pedir</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl font-black text-white uppercase tracking-tight">
            Localização & <span className="text-red-500">Contato</span>
          </h2>

          <p className="text-neutral-400 text-sm sm:text-base mt-2">
            Faça seu pedido para entrega rápida no conforto da sua casa ou venha retirar no balcão!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info cards */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            
            {/* Status card */}
            <div className={`p-6 rounded-3xl border transition-all ${
              isOpen 
                ? 'bg-gradient-to-br from-emerald-950/40 to-neutral-900 border-emerald-500/40'
                : 'bg-gradient-to-br from-red-950/40 to-neutral-900 border-red-500/40'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} />
                  <span className={`text-xs font-black uppercase tracking-wider ${isOpen ? 'text-emerald-400' : 'text-red-400'}`}>
                    {isOpen ? 'Estamos Abertos e Atendendo' : 'Fechado no Momento'}
                  </span>
                </div>
                <Clock className="w-4 h-4 text-neutral-400" />
              </div>

              <div className="space-y-1">
                <h4 className="text-lg font-black text-white">Horário de Funcionamento</h4>
                <p className="text-xs sm:text-sm text-neutral-300">
                  <strong>{config.operatingHours.days}:</strong> {config.operatingHours.hours}
                </p>
                <p className="text-[11px] text-neutral-500">
                  *Segundas-feiras fechado para manutenção e descanso da equipe.
                </p>
              </div>
            </div>

            {/* Address card */}
            <div className="p-6 bg-neutral-900/80 rounded-3xl border border-neutral-800 space-y-3">
              <div className="flex items-center gap-2 text-amber-400">
                <MapPin className="w-5 h-5" />
                <h4 className="text-base font-bold text-white">Endereço da Hamburgueria</h4>
              </div>

              <p className="text-sm text-neutral-300">
                {config.address.street}, Nº {config.address.number} - {config.address.neighborhood}
                <br />
                {config.address.city} - {config.address.state} (CEP: {config.address.cep})
              </p>

              <a
                href={config.address.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400 hover:text-red-300 transition underline"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Abrir rota no Google Maps</span>
              </a>
            </div>

            {/* Direct Channels */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`https://api.whatsapp.com/send?phone=${cleanPhone}`}
                target="_blank"
                rel="noreferrer"
                className="p-4 bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-500/40 rounded-2xl flex flex-col justify-between transition group"
              >
                <div className="flex items-center justify-between mb-2">
                  <Phone className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-500" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-400 block">WhatsApp Oficial</span>
                  <span className="text-xs sm:text-sm font-extrabold text-white">{config.displayPhone}</span>
                </div>
              </a>

              <a
                href={config.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="p-4 bg-gradient-to-br from-purple-950/40 to-pink-950/40 hover:from-purple-900/50 hover:to-pink-900/50 border border-pink-500/40 rounded-2xl flex flex-col justify-between transition group"
              >
                <div className="flex items-center justify-between mb-2">
                  <Instagram className="w-5 h-5 text-pink-400 group-hover:scale-110 transition-transform" />
                  <ExternalLink className="w-3.5 h-3.5 text-pink-500" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-pink-400 block">Instagram</span>
                  <span className="text-xs sm:text-sm font-extrabold text-white">{config.instagramHandle}</span>
                </div>
              </a>
            </div>

          </div>

          {/* Right: Embedded Interactive Google Map */}
          <div className="lg:col-span-7 h-80 sm:h-96 lg:h-auto rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl relative bg-neutral-900">
            <iframe
              title="Mapa de Localização da Texas Lanches"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                `${config.name} ${config.address.street} ${config.address.number} ${config.address.city}`
              )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[320px]"
            />
            
            {/* Overlay banner */}
            <div className="absolute top-4 left-4 bg-neutral-950/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-neutral-800 text-xs text-white font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span>{config.name} Delivery & Retirada</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
