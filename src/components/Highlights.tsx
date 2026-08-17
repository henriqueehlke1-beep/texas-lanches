import React from 'react';
import { Flame, Plus, Star, Sparkles, Clock, Heart } from 'lucide-react';
import { menuItems } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { MenuItem } from '../types';

export const Highlights: React.FC = () => {
  const { setSelectedProductForModal, addItem } = useCart();

  // Filter top highlight items
  const featuredItems = menuItems.filter(
    item => item.badge === 'Especial da Casa' || item.badge === 'Mais Vendido' || item.badge === 'Combo'
  ).slice(0, 3);

  const handleQuickAdd = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    if (item.addons && item.addons.length > 0) {
      setSelectedProductForModal(item);
    } else {
      addItem(item, 1);
    }
  };

  return (
    <section id="destaques" className="py-16 md:py-24 bg-neutral-950 border-t border-neutral-800/80 relative">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-500 mb-2">
              <Flame className="w-4 h-4 text-red-500" />
              <span>Nossos Campeões de Pedidos</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Destaques da <span className="text-red-500">Casa</span>
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-xl">
              Os lanches e porções mais amados pelos nossos clientes. Preparados com muito amor e carinho na chapa!
            </p>
          </div>

          <a
            href="#cardapio"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-400 hover:text-amber-300 transition shrink-0"
          >
            <span>Ver Cardápio Completo</span>
            <span className="text-base">→</span>
          </a>
        </div>

        {/* Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {featuredItems.map(item => (
            <div
              key={item.id}
              onClick={() => setSelectedProductForModal(item)}
              className="group bg-neutral-900/90 rounded-3xl overflow-hidden border border-neutral-800 hover:border-red-500/50 shadow-xl hover:shadow-2xl hover:shadow-red-950/40 transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Image & Badges Container */}
                <div className="relative h-60 overflow-hidden bg-neutral-950">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-black/20" />

                  {/* Badge */}
                  {item.badge && (
                    <span className="absolute top-3 left-3 bg-red-600 text-white text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-lg border border-red-400/40 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      {item.badge}
                    </span>
                  )}

                  {/* Rating */}
                  {item.rating && (
                    <span className="absolute top-3 right-3 bg-neutral-950/80 backdrop-blur-md text-amber-400 text-xs font-black px-2.5 py-1 rounded-full border border-neutral-700/80 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {item.rating.toFixed(1)}
                    </span>
                  )}

                  {/* Serves / Time */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-neutral-300 font-semibold bg-neutral-950/70 backdrop-blur-sm px-3 py-1.5 rounded-xl">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-neutral-400" />
                      {item.preparationTime || '15-20 min'}
                    </span>
                    <span>{item.servesCount || '1 pessoa'}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-white group-hover:text-red-400 transition-colors line-clamp-1 mb-2">
                    {item.name}
                  </h3>

                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed line-clamp-2 mb-4">
                    {item.description}
                  </p>

                  {item.ingredients && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {item.ingredients.slice(0, 4).map((ing, i) => (
                        <span key={i} className="text-[10px] bg-neutral-950 text-neutral-400 border border-neutral-800 px-2 py-0.5 rounded-md">
                          {ing}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Price & Action Button */}
              <div className="p-6 pt-0 flex items-center justify-between border-t border-neutral-800/60 mt-2">
                <div>
                  <span className="text-[11px] uppercase font-bold text-neutral-400 block">Preço</span>
                  <span className="text-2xl font-black text-white">
                    R$ {item.price.toFixed(2).replace('.', ',')}
                  </span>
                </div>

                <button
                  onClick={(e) => handleQuickAdd(e, item)}
                  className="bg-red-600 hover:bg-red-500 active:scale-95 text-white font-extrabold text-xs uppercase tracking-wider py-2.5 px-4 rounded-xl flex items-center gap-1.5 shadow-lg shadow-red-600/30 transition cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Pedir</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
