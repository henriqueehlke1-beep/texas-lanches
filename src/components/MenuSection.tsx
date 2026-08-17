import React, { useState, useMemo } from 'react';
import { 
  Flame, Search, Sparkles, Star, Plus, 
  SlidersHorizontal, Check, UtensilsCrossed 
} from 'lucide-react';
import { categories, menuItems } from '../data/menuData';
import { CategoryId, MenuItem } from '../types';
import { useCart } from '../context/CartContext';

export const MenuSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { setSelectedProductForModal, addItem } = useCart();

  // Filter items
  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleItemClick = (item: MenuItem) => {
    setSelectedProductForModal(item);
  };

  const handleQuickAdd = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    if (item.addons && item.addons.length > 0) {
      setSelectedProductForModal(item);
    } else {
      addItem(item, 1);
    }
  };

  return (
    <section id="cardapio" className="py-20 md:py-28 bg-neutral-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-500 mb-2">
            <Flame className="w-4 h-4 text-red-500" />
            <span>Cardápio Completo</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight">
            Escolha o Seu <span className="text-red-500">Favorito</span>
          </h2>

          <p className="text-neutral-400 text-sm sm:text-base mt-2">
            Monte seu pedido com adicionais exclusivos, molhos da casa e receba com a melhor qualidade.
          </p>
        </div>

        {/* Search & Categories Bar */}
        <div className="space-y-6 mb-12">
          {/* Search Box */}
          <div className="relative max-w-md mx-auto">
            <Search className="w-5 h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por lanche, porção, bacon, cheddar..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900/90 border border-neutral-800 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-red-500 transition shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white text-xs font-bold"
              >
                Limpar
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 border border-red-500'
                  : 'bg-neutral-900/90 text-neutral-400 hover:text-white hover:bg-neutral-800 border border-neutral-800'
              }`}
            >
              <span>🔥</span>
              <span>Todos os Produtos</span>
              <span className="text-[10px] bg-neutral-950/60 px-1.5 py-0.5 rounded-full">
                {menuItems.length}
              </span>
            </button>

            {categories.map(cat => {
              const count = menuItems.filter(i => i.category === cat.id).length;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 border border-red-500'
                      : 'bg-neutral-900/90 text-neutral-400 hover:text-white hover:bg-neutral-800 border border-neutral-800'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                  <span className="text-[10px] bg-neutral-950/60 px-1.5 py-0.5 rounded-full">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Products Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-neutral-900/40 rounded-3xl border border-neutral-800 max-w-lg mx-auto p-8">
            <UtensilsCrossed className="w-12 h-12 text-neutral-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-1">Nenhum item encontrado</h3>
            <p className="text-sm text-neutral-400 mb-4">
              Não encontramos resultados para "{searchQuery}". Tente pesquisar com outro termo.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl transition"
            >
              Ver Cardápio Completo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => (
              <div
                key={item.id}
                onClick={() => handleItemClick(item)}
                className="group bg-neutral-900/80 rounded-3xl overflow-hidden border border-neutral-800 hover:border-red-500/40 shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Photo with overlay */}
                  <div className="relative h-52 overflow-hidden bg-neutral-950">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-black/20" />

                    {/* Badge */}
                    {item.badge && (
                      <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-lg border border-red-400/30 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-300" />
                        {item.badge}
                      </span>
                    )}

                    {/* Rating */}
                    {item.rating && (
                      <span className="absolute top-3 right-3 bg-neutral-950/80 backdrop-blur-md text-amber-400 text-xs font-black px-2 py-0.5 rounded-full border border-neutral-700/80 flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        {item.rating.toFixed(1)}
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h3 className="font-heading text-lg font-bold text-white group-hover:text-red-400 transition-colors line-clamp-1">
                        {item.name}
                      </h3>
                    </div>

                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed line-clamp-2 mb-3">
                      {item.description}
                    </p>

                    {item.ingredients && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {item.ingredients.slice(0, 3).map((ing, i) => (
                          <span key={i} className="text-[10px] bg-neutral-950 text-neutral-400 border border-neutral-800 px-2 py-0.5 rounded-md">
                            {ing}
                          </span>
                        ))}
                        {item.ingredients.length > 3 && (
                          <span className="text-[10px] text-neutral-500 font-semibold px-1 py-0.5">
                            +{item.ingredients.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Price and Add button */}
                <div className="p-5 pt-0 flex items-center justify-between border-t border-neutral-800/60 mt-1">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-neutral-500 block">Preço</span>
                    <span className="text-xl font-black text-white">
                      R$ {item.price.toFixed(2).replace('.', ',')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {item.addons && item.addons.length > 0 ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProductForModal(item);
                        }}
                        className="bg-neutral-800 hover:bg-neutral-700 text-neutral-200 hover:text-white font-extrabold text-xs uppercase tracking-wider py-2 px-3 rounded-xl border border-neutral-700 flex items-center gap-1.5 transition"
                      >
                        <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
                        <span>Opções</span>
                      </button>
                    ) : null}

                    <button
                      onClick={(e) => handleQuickAdd(e, item)}
                      className="bg-red-600 hover:bg-red-500 active:scale-95 text-white font-extrabold text-xs uppercase tracking-wider py-2 px-3.5 rounded-xl flex items-center gap-1 shadow-lg shadow-red-600/20 transition cursor-pointer"
                    >
                      <Plus className="w-4 h-4 stroke-[3]" />
                      <span>Adicionar</span>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
