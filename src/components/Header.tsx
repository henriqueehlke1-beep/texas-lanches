import React, { useState, useEffect } from 'react';
import { 
  Flame, ShoppingBag, Phone, Clock, MapPin, Menu, X, 
  Settings, ChevronRight, Sparkles 
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { isRestaurantOpenNow } from '../config/restaurantConfig';

interface HeaderProps {
  onOpenAdminConfig: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAdminConfig }) => {
  const { totalItemsCount, setIsCartOpen, config } = useCart();
  const [isOpen, setIsOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setIsOpen(isRestaurantOpenNow(config));
    const interval = setInterval(() => {
      setIsOpen(isRestaurantOpenNow(config));
    }, 60000);
    return () => clearInterval(interval);
  }, [config]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cleanPhone = config.whatsappNumber.replace(/\D/g, '');

  return (
    <>
      {/* Top Notification Bar: Free delivery / Status */}
      <div className="bg-neutral-900 border-b border-neutral-800 text-xs py-2 px-4 text-neutral-300">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
              isOpen 
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} />
              {isOpen ? 'ABERTO AGORA' : 'FECHADO NO MOMENTO'}
            </span>

            <span className="hidden sm:inline-flex items-center gap-1 text-neutral-400 text-xs">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              <span>{config.operatingHours.days}: {config.operatingHours.hours}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-amber-400 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Entrega Grátis acima de R$ {config.freeDeliveryThreshold?.toFixed(2).replace('.', ',')}!</span>
            </div>

            <button
              onClick={onOpenAdminConfig}
              className="text-neutral-400 hover:text-white flex items-center gap-1 text-[11px] hover:underline"
              title="Configurar Dados da Hamburgueria"
            >
              <Settings className="w-3.5 h-3.5 text-neutral-400" />
              <span className="hidden md:inline">Painel</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800 shadow-2xl py-3' 
            : 'bg-neutral-950 border-b border-neutral-900 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="w-11 h-11 sm:w-12 sm:h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/30 border border-red-500/40 group-hover:scale-105 transition-transform">
              <Flame className="w-6 h-6 sm:w-7 sm:h-7 text-amber-300 animate-flame" />
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-black tracking-wider text-white leading-none flex items-center gap-1.5">
                <span>TEXAS</span>
                <span className="text-red-600">LANCHES</span>
              </div>
              <span className="text-[10px] sm:text-xs uppercase font-extrabold tracking-widest text-amber-400 block -mt-0.5">
                Hamburgueria Artesanal
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-bold text-neutral-300">
            <a href="#inicio" className="hover:text-red-500 transition-colors uppercase tracking-wider">
              Início
            </a>
            <a href="#destaques" className="hover:text-red-500 transition-colors uppercase tracking-wider">
              Destaques
            </a>
            <a href="#galeria" className="hover:text-red-500 transition-colors uppercase tracking-wider flex items-center gap-1">
              <span>Nossos Lanches</span>
              <span className="bg-red-600 text-white text-[9px] px-1.5 py-0.5 rounded font-black">FOTOS</span>
            </a>
            <a href="#cardapio" className="hover:text-red-500 transition-colors uppercase tracking-wider">
              Cardápio
            </a>
            <a href="#sobre" className="hover:text-red-500 transition-colors uppercase tracking-wider">
              Sobre Nós
            </a>
            <a href="#contato" className="hover:text-red-500 transition-colors uppercase tracking-wider">
              Contato
            </a>
          </nav>

          {/* Right Action buttons */}
          <div className="flex items-center gap-3">
            {/* Direct Phone/WhatsApp fast contact */}
            <a
              href={`https://api.whatsapp.com/send?phone=${cleanPhone}&text=Ol%C3%A1%2C%20gostaria%20de%20fazer%20um%20pedido%20na%20Texas%20Lanches!`}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700/80 text-white text-xs font-extrabold px-3.5 py-2.5 rounded-xl transition"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{config.displayPhone}</span>
            </a>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-lg shadow-red-600/30 active:scale-95 transition cursor-pointer"
              aria-label="Abrir Carrinho de Pedidos"
            >
              <ShoppingBag className="w-4 h-4 text-white" />
              <span className="hidden sm:inline">Meu Pedido</span>
              
              {totalItemsCount > 0 && (
                <span className="bg-white text-red-700 font-black text-xs px-1.5 py-0.2 rounded-full min-w-[20px] text-center shadow">
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white"
              aria-label="Abrir menu mobile"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-neutral-950 border-b border-neutral-800 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-2 gap-2 text-xs font-bold text-neutral-200">
              <a
                href="#inicio"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-neutral-900 p-3 rounded-xl hover:bg-red-600 hover:text-white transition flex items-center justify-between"
              >
                <span>Início</span>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500" />
              </a>
              <a
                href="#destaques"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-neutral-900 p-3 rounded-xl hover:bg-red-600 hover:text-white transition flex items-center justify-between"
              >
                <span>Destaques</span>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500" />
              </a>
              <a
                href="#galeria"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-neutral-900 p-3 rounded-xl hover:bg-red-600 hover:text-white transition flex items-center justify-between col-span-2 text-amber-300 font-black"
              >
                <span>🔥 Conheça Nossos Lanches (Fotos Reais)</span>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500" />
              </a>
              <a
                href="#cardapio"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-neutral-900 p-3 rounded-xl hover:bg-red-600 hover:text-white transition flex items-center justify-between"
              >
                <span>Cardápio</span>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500" />
              </a>
              <a
                href="#sobre"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-neutral-900 p-3 rounded-xl hover:bg-red-600 hover:text-white transition flex items-center justify-between"
              >
                <span>Sobre Nós</span>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500" />
              </a>
              <a
                href="#contato"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-neutral-900 p-3 rounded-xl hover:bg-red-600 hover:text-white transition flex items-center justify-between col-span-2"
              >
                <span>Localização & Contato</span>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500" />
              </a>
            </div>

            <div className="pt-2 border-t border-neutral-900 flex items-center justify-between">
              <a
                href={`https://api.whatsapp.com/send?phone=${cleanPhone}`}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-center py-2.5 rounded-xl text-xs flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Pedir no WhatsApp ({config.displayPhone})</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
