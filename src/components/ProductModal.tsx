import React, { useState, useEffect } from 'react';
import { 
  X, Plus, Minus, Check, Flame, ShoppingBag, 
  Sparkles, Clock, MessageSquare 
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CartItemAddon } from '../types';

export const ProductModal: React.FC = () => {
  const { 
    selectedProductForModal, 
    setSelectedProductForModal, 
    addItem 
  } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<CartItemAddon[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');

  useEffect(() => {
    if (selectedProductForModal) {
      setQuantity(1);
      setSelectedAddons([]);
      setSpecialInstructions('');
    }
  }, [selectedProductForModal]);

  if (!selectedProductForModal) return null;

  const handleToggleAddon = (addon: { id: string; name: string; price: number }) => {
    setSelectedAddons(prev => {
      const exists = prev.find(a => a.id === addon.id);
      if (exists) {
        return prev.filter(a => a.id !== addon.id);
      } else {
        return [...prev, addon];
      }
    });
  };

  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitTotal = selectedProductForModal.price + addonsTotal;
  const grandTotal = unitTotal * quantity;

  const handleAddToCart = () => {
    addItem(
      selectedProductForModal,
      quantity,
      selectedAddons,
      specialInstructions
    );
    setSelectedProductForModal(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-xl bg-neutral-950 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedProductForModal(null)}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-neutral-950/80 backdrop-blur-md border border-neutral-700 text-white flex items-center justify-center hover:bg-red-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          {/* Product Header Image */}
          <div className="relative h-64 sm:h-72 w-full bg-neutral-900 overflow-hidden">
            <img
              src={selectedProductForModal.image}
              alt={selectedProductForModal.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
            
            {selectedProductForModal.badge && (
              <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-lg border border-red-400/30 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                {selectedProductForModal.badge}
              </span>
            )}
          </div>

          {/* Product Info */}
          <div className="p-6">
            <div className="flex items-baseline justify-between gap-4 mb-2">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-white">
                {selectedProductForModal.name}
              </h2>
              <span className="text-xl sm:text-2xl font-black text-red-500 shrink-0">
                R$ {selectedProductForModal.price.toFixed(2).replace('.', ',')}
              </span>
            </div>

            <p className="text-neutral-300 text-sm leading-relaxed mb-6">
              {selectedProductForModal.description}
            </p>

            {/* Ingredients list if any */}
            {selectedProductForModal.ingredients && (
              <div className="mb-6 p-3.5 bg-neutral-900/70 rounded-2xl border border-neutral-800">
                <span className="text-xs font-black uppercase tracking-wider text-neutral-400 block mb-2">
                  Ingredientes inclusos:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProductForModal.ingredients.map((ing, i) => (
                    <span key={i} className="text-xs bg-neutral-950 text-neutral-200 border border-neutral-800 px-2.5 py-1 rounded-lg">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Addons Section */}
            {selectedProductForModal.addons && selectedProductForModal.addons.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-black uppercase tracking-widest text-white flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-red-500" />
                    <span>Deseja Adicionais? (Opcional)</span>
                  </h3>
                  <span className="text-[11px] text-neutral-500">Selecione quantos quiser</span>
                </div>

                <div className="space-y-2">
                  {selectedProductForModal.addons.map(addon => {
                    const isSelected = selectedAddons.some(a => a.id === addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => handleToggleAddon(addon)}
                        className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition ${
                          isSelected
                            ? 'bg-red-950/40 border-red-500/80 text-white'
                            : 'bg-neutral-900/60 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-lg flex items-center justify-center text-xs font-black border transition ${
                            isSelected ? 'bg-red-600 border-red-500 text-white' : 'border-neutral-700 bg-neutral-950'
                          }`}>
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="text-xs sm:text-sm font-semibold">{addon.name}</span>
                        </div>

                        <span className="text-xs sm:text-sm font-black text-amber-400">
                          + R$ {addon.price.toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Special Instructions */}
            <div className="mb-6">
              <label className="block text-xs font-black uppercase tracking-widest text-neutral-400 mb-2 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-neutral-400" />
                <span>Alguma observação? (Ex: Sem cebola, ponto da carne, etc)</span>
              </label>
              <textarea
                value={specialInstructions}
                onChange={e => setSpecialInstructions(e.target.value)}
                placeholder="Ex: Por favor tirar o picles e caprichar no molho verde!"
                rows={2}
                maxLength={140}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-3 text-xs text-white placeholder:text-neutral-600 focus:outline-none focus:border-red-500 transition"
              />
            </div>
          </div>
        </div>

        {/* Footer with Quantity & Add Button */}
        <div className="p-4 sm:p-6 bg-neutral-900 border-t border-neutral-800 flex items-center gap-4">
          {/* Quantity selector */}
          <div className="flex items-center bg-neutral-950 border border-neutral-800 rounded-2xl p-1 shrink-0">
            <button
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-900 disabled:opacity-30 disabled:hover:bg-transparent transition cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-black text-white text-sm">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(q => q + 1)}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-900 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Order Button */}
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-red-600 hover:bg-red-500 active:scale-98 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider py-3.5 px-4 rounded-2xl shadow-xl shadow-red-600/30 flex items-center justify-between transition cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              <span>Adicionar ao Pedido</span>
            </div>
            <span className="text-amber-300 font-black">
              R$ {grandTotal.toFixed(2).replace('.', ',')}
            </span>
          </button>
        </div>

      </div>
    </div>
  );
};
