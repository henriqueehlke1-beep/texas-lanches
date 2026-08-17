import React, { useState } from 'react';
import { Flame, Camera, Sparkles, ZoomIn, X, ShoppingBag } from 'lucide-react';
import { galleryItems } from '../data/galleryData';
import { GalleryItem } from '../types';
import { useCart } from '../context/CartContext';

export const GallerySection: React.FC = () => {
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const { setIsCartOpen } = useCart();

  const scrollToMenu = () => {
    const el = document.getElementById('cardapio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="galeria" className="py-20 md:py-28 bg-neutral-900/60 border-t border-neutral-800 relative">
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-red-500 mb-3">
            <Camera className="w-4 h-4" />
            <span>Nossas Fotos Reais</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight leading-none">
            Conheça Nossos <span className="text-red-500">Lanches</span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg mt-3">
            Fotos reais preparadas direto da nossa cozinha. Veja a suculência, o queijo derretido e a fartura das porções que chegam até você!
          </p>
        </div>

        {/* Gallery 4-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleryItems.map(item => (
            <div
              key={item.id}
              onClick={() => setSelectedGalleryItem(item)}
              className="group relative bg-neutral-950 rounded-3xl overflow-hidden border border-neutral-800 hover:border-amber-500/60 shadow-2xl transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-72 sm:h-80 overflow-hidden bg-neutral-900">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />

                {/* Tag Pill */}
                <div className="absolute top-4 left-4 bg-red-600/90 backdrop-blur-md text-white text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg border border-red-400/30 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-amber-300" />
                  <span>{item.tag}</span>
                </div>

                {/* Zoom icon on hover */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-neutral-950/70 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-neutral-700">
                  <ZoomIn className="w-4 h-4 text-amber-400" />
                </div>
              </div>

              {/* Text Information Box */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-2xl font-black text-white group-hover:text-amber-400 transition-colors mb-1">
                    {item.title}
                  </h3>
                  
                  <h4 className="text-xs sm:text-sm font-bold text-red-400 uppercase tracking-wide mb-3">
                    {item.subtitle}
                  </h4>

                  <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-900 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-neutral-400 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Padrão Texas Lanches</span>
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      scrollToMenu();
                    }}
                    className="text-xs font-black uppercase tracking-wider text-amber-400 hover:text-amber-300 flex items-center gap-1"
                  >
                    <span>Ver no Cardápio</span>
                    <span>→</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 bg-gradient-to-r from-red-950/80 via-neutral-900 to-neutral-950 p-6 sm:p-8 rounded-3xl border border-red-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-red-600/40">
              <Flame className="w-7 h-7 text-amber-300" />
            </div>
            <div>
              <h4 className="text-lg font-black text-white uppercase tracking-tight">
                Ficou com água na boca?
              </h4>
              <p className="text-xs sm:text-sm text-neutral-300">
                Monte seu pedido agora mesmo e receba quentinho na sua porta!
              </p>
            </div>
          </div>

          <button
            onClick={scrollToMenu}
            className="w-full sm:w-auto bg-red-600 hover:bg-red-500 active:scale-95 text-white font-extrabold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl shadow-xl shadow-red-600/30 transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Fazer Pedido Agora</span>
          </button>
        </div>

      </div>

      {/* Fullscreen Photo Zoom Modal */}
      {selectedGalleryItem && (
        <div 
          onClick={() => setSelectedGalleryItem(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <div 
            onClick={e => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-neutral-950 rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl"
          >
            <button
              onClick={() => setSelectedGalleryItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-neutral-950/80 border border-neutral-700 text-white flex items-center justify-center hover:bg-red-600 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={selectedGalleryItem.image}
              alt={selectedGalleryItem.title}
              referrerPolicy="no-referrer"
              className="w-full h-80 sm:h-[450px] object-cover object-center"
            />

            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-black uppercase bg-red-600 text-white px-2.5 py-0.5 rounded-full">
                  {selectedGalleryItem.tag}
                </span>
                <h3 className="text-2xl font-black text-white font-heading">
                  {selectedGalleryItem.title}
                </h3>
              </div>
              <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                {selectedGalleryItem.description}
              </p>

              <button
                onClick={() => {
                  setSelectedGalleryItem(null);
                  scrollToMenu();
                }}
                className="w-full bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs uppercase tracking-wider py-3 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Ver Opções no Cardápio</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
