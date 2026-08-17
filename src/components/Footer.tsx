import React from 'react';
import { 
  Flame, Heart, Phone, MapPin, Clock, 
  Instagram, MessageCircle, ArrowUp 
} from 'lucide-react';
import { useCart } from '../context/CartContext';

interface FooterProps {
  onOpenAdminConfig: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdminConfig }) => {
  const { config } = useCart();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cleanPhone = config.whatsappNumber.replace(/\D/g, '');

  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 pt-16 pb-12 text-neutral-400 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-column footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand & Slogan */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/30 border border-red-500/40">
                <Flame className="w-6 h-6 text-amber-300 animate-flame" />
              </div>
              <div>
                <span className="font-display text-2xl font-black tracking-wider text-white leading-none block">
                  TEXAS <span className="text-red-600">LANCHES</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 block -mt-0.5">
                  Hamburgueria Artesanal
                </span>
              </div>
            </div>

            <p className="text-neutral-400 text-xs leading-relaxed">
              {config.tagline} Hambúrgueres artesanais 100% bovinos, batatas crocantes e porções bem caprichadas. Peça online e receba com rapidez!
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={`https://api.whatsapp.com/send?phone=${cleanPhone}`}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-neutral-900 hover:bg-emerald-600 text-white flex items-center justify-center transition border border-neutral-800"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={config.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-neutral-900 hover:bg-pink-600 text-white flex items-center justify-center transition border border-neutral-800"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="font-heading text-sm font-black text-white uppercase tracking-wider mb-4">
              Navegação Rápida
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <a href="#inicio" className="hover:text-red-500 transition">
                  Início
                </a>
              </li>
              <li>
                <a href="#destaques" className="hover:text-red-500 transition">
                  Destaques da Casa
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-red-500 transition">
                  Conheça Nossos Lanches (Fotos)
                </a>
              </li>
              <li>
                <a href="#cardapio" className="hover:text-red-500 transition">
                  Cardápio & Preços
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-red-500 transition">
                  Sobre a Hamburgueria
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-red-500 transition">
                  Localização & Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Operating Hours & Address */}
          <div>
            <h4 className="font-heading text-sm font-black text-white uppercase tracking-wider mb-4">
              Atendimento & Horários
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">{config.operatingHours.days}</span>
                  <span className="text-neutral-400">{config.operatingHours.hours}</span>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Endereço</span>
                  <span className="text-neutral-400">{config.address.street}, {config.address.number} - {config.address.city}</span>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Pedidos & Dúvidas</span>
                  <span className="text-neutral-400">{config.displayPhone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Payment Methods Accepted */}
          <div>
            <h4 className="font-heading text-sm font-black text-white uppercase tracking-wider mb-4">
              Formas de Pagamento
            </h4>
            <p className="text-xs text-neutral-400 mb-3">
              Aceitamos as principais bandeiras no delivery e no balcão:
            </p>

            <div className="flex flex-wrap gap-2 text-[11px] font-bold text-neutral-300">
              <span className="bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded-lg">⚡ PIX</span>
              <span className="bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded-lg">💳 Cartão de Crédito</span>
              <span className="bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded-lg">💳 Cartão de Débito</span>
              <span className="bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded-lg">💵 Dinheiro com Troco</span>
            </div>

            <div className="mt-4 pt-3 border-t border-neutral-900">
              <button
                onClick={onOpenAdminConfig}
                className="text-[11px] text-neutral-500 hover:text-neutral-300 transition underline cursor-pointer"
              >
                ⚙️ Alterar dados cadastrais da loja
              </button>
            </div>
          </div>

        </div>

        {/* Bottom bar with copyright & Back to top */}
        <div className="pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-1">
            <span>© {currentYear} {config.name}. Todos os direitos reservados. Feito com amor</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition group cursor-pointer"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
};
