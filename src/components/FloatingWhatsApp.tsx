import React from 'react';
import { MessageCircle, ShoppingBag, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const FloatingWhatsApp: React.FC = () => {
  const { config, totalItemsCount, setIsCartOpen } = useCart();
  const cleanPhone = config.whatsappNumber.replace(/\D/g, '');

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Floating Cart Button (if has items) */}
      {totalItemsCount > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="bg-red-600 hover:bg-red-500 text-white p-3.5 sm:px-5 sm:py-3 rounded-full shadow-2xl shadow-red-600/50 flex items-center gap-2.5 transition transform hover:scale-105 active:scale-95 border border-red-400/40 cursor-pointer animate-bounce"
          style={{ animationDuration: '2.5s' }}
          aria-label="Abrir Carrinho"
        >
          <ShoppingBag className="w-5 h-5 text-white" />
          <span className="hidden sm:inline font-extrabold text-xs uppercase tracking-wider">
            Meu Pedido ({totalItemsCount})
          </span>
          <span className="sm:hidden bg-white text-red-600 font-black text-xs px-2 py-0.5 rounded-full">
            {totalItemsCount}
          </span>
        </button>
      )}

      {/* Floating WhatsApp Launcher */}
      <a
        href={`https://api.whatsapp.com/send?phone=${cleanPhone}&text=Ol%C3%A1%2C%20gostaria%20de%20fazer%20um%20pedido%20na%20Texas%20Lanches!`}
        target="_blank"
        rel="noreferrer"
        className="group relative bg-[#25D366] hover:bg-[#20ba59] text-white p-3.5 sm:p-4 rounded-full shadow-2xl shadow-emerald-600/40 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-white text-[#25D366]" />

        {/* Tooltip on desktop hover */}
        <span className="absolute right-full mr-3 bg-neutral-900 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-xl border border-neutral-800 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block">
          💬 Atendimento WhatsApp
        </span>
      </a>
    </div>
  );
};
