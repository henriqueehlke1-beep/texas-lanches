import React from 'react';
import { 
  Flame, ShoppingBag, Utensils, Star, ShieldCheck, 
  Sparkles, Clock, Truck, Award 
} from 'lucide-react';
import { foodImages } from '../assets/images';
import { useCart } from '../context/CartContext';

export const Hero: React.FC = () => {
  const { config, setIsCartOpen } = useCart();

  const scrollToMenu = () => {
    const el = document.getElementById('cardapio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToGallery = () => {
    const el = document.getElementById('galeria');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative pt-6 pb-20 md:py-28 overflow-hidden bg-neutral-950">
      {/* Background Gradients & Glow Effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Call To Action */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Quality Badge */}
            <div className="inline-flex items-center gap-2 bg-neutral-900/90 border border-neutral-800 px-4 py-2 rounded-full shadow-lg">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <Flame className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-black uppercase tracking-wider text-neutral-200">
                Blend 100% Bovino Artesanal & Fritas Crocantes
              </span>
            </div>

            {/* Main Title & Slogan */}
            <div className="space-y-2">
              <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight text-white leading-none">
                TEXAS <span className="text-red-600 drop-shadow-[0_0_25px_rgba(220,38,38,0.4)]">LANCHES</span>
              </h1>
              
              <p className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-amber-400 tracking-tight">
                "{config.tagline}"
              </p>
            </div>

            {/* Short Supporting Paragraph */}
            <p className="text-neutral-300 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {config.subTagline} Carnes grelhadas na chapa no ponto perfeito, queijo derretido, bacon super crocante e porções fartas para quem ama comer bem.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={scrollToMenu}
                className="w-full sm:w-auto bg-red-600 hover:bg-red-500 active:scale-95 text-white font-black text-sm uppercase tracking-wider py-4 px-8 rounded-2xl shadow-xl shadow-red-600/40 hover:shadow-red-600/60 transition-all flex items-center justify-center gap-3 cursor-pointer group"
              >
                <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>FAZER PEDIDO</span>
              </button>

              <button
                onClick={scrollToGallery}
                className="w-full sm:w-auto bg-neutral-900/90 hover:bg-neutral-800 active:scale-95 border border-neutral-700 text-neutral-100 font-extrabold text-sm uppercase tracking-wider py-4 px-7 rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Utensils className="w-4 h-4 text-amber-400" />
                <span>VER FOTOS & CARDÁPIO</span>
              </button>
            </div>

            {/* Trust Highlights / Metrics */}
            <div className="pt-6 border-t border-neutral-900 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1 text-amber-400 font-black text-lg">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>4.9 / 5.0</span>
                </div>
                <span className="text-[11px] text-neutral-400 font-semibold">+1.500 avaliações</span>
              </div>

              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1 text-white font-black text-lg">
                  <Clock className="w-4 h-4 text-red-500" />
                  <span>30-45 min</span>
                </div>
                <span className="text-[11px] text-neutral-400 font-semibold">Entrega rápida</span>
              </div>

              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1 text-emerald-400 font-black text-lg">
                  <Award className="w-4 h-4 text-emerald-400" />
                  <span>100%</span>
                </div>
                <span className="text-[11px] text-neutral-400 font-semibold">Carne artesanal</span>
              </div>
            </div>

          </div>

          {/* Right Column: High Quality Burger Photo Showcase */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Ambient Backlight */}
            <div className="absolute inset-0 bg-gradient-to-tr from-red-600/30 via-amber-500/20 to-transparent rounded-full blur-2xl transform scale-95" />

            {/* Main Featured Photo Container */}
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-none group">
              <div className="relative rounded-3xl overflow-hidden border-2 border-red-500/40 shadow-2xl shadow-red-950/60 bg-neutral-900">
                <img
                  src={foodImages.heroBurger}
                  alt="Texas Duplo Bacon Supremo e Batatas Fritas"
                  referrerPolicy="no-referrer"
                  className="w-full h-80 sm:h-96 lg:h-[460px] object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Dark subtle gradient overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />

                {/* Floating Highlight Card on top of photo */}
                <div className="absolute bottom-4 left-4 right-4 bg-neutral-950/85 backdrop-blur-md p-4 rounded-2xl border border-neutral-700/80 flex items-center justify-between shadow-xl">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 block">
                      Mais Pedido da Noite
                    </span>
                    <h3 className="font-heading text-lg font-bold text-white leading-tight">
                      Texas Duplo Bacon Supremo + Fritas
                    </h3>
                  </div>

                  <button
                    onClick={scrollToMenu}
                    className="bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs uppercase px-3.5 py-2 rounded-xl shrink-0 shadow transition"
                  >
                    Pedir
                  </button>
                </div>
              </div>

              {/* Floating Pill Top Left */}
              <div className="absolute -top-3 -left-3 bg-red-600 text-white text-xs font-black uppercase px-3.5 py-1.5 rounded-2xl shadow-xl border border-red-400 flex items-center gap-1.5 animate-bounce" style={{ animationDuration: '3s' }}>
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>RECEITA ORIGINAL</span>
              </div>

              {/* Floating Badge Bottom Right */}
              <div className="hidden sm:flex absolute -bottom-3 -right-3 bg-neutral-900 border border-neutral-700 text-white text-xs font-bold px-3.5 py-2 rounded-2xl shadow-xl items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-400" />
                <span>Delivery Quentinho</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
