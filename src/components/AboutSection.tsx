import React from 'react';
import { 
  Flame, Beef, Award, ChefHat, 
  HeartHandshake, Sparkles, CheckCircle 
} from 'lucide-react';
import { foodImages } from '../assets/images';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      icon: Beef,
      title: 'Blend 100% Bovino Selecionado',
      description: 'Carnes nobres moídas diariamente, temperadas apenas com sal e pimenta na hora da chapa para garantir máxima suculência.',
    },
    {
      icon: Flame,
      title: 'Chapa Quente & Ponto Perfeito',
      description: 'Aquela crostinha caramelizada irresistível por fora com o interior macio e extremamente suculento.',
    },
    {
      icon: ChefHat,
      title: 'Pães Artesanais & Molhos Secretos',
      description: 'Pães de brioche e australiano macios, selados na manteiga, acompanhados de nossa inconfundível maionese verde artesanal.',
    },
    {
      icon: HeartHandshake,
      title: 'Porções Fartas & Caprichadas',
      description: 'Aqui você não passa vontade. Nossas porções são generosas de verdade, perfeitas para compartilhar com a família ou amigos.',
    },
  ];

  return (
    <section id="sobre" className="py-20 md:py-28 bg-neutral-900/40 border-t border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Photos Composite */}
          <div className="lg:col-span-6 relative">
            <div className="relative">
              {/* Main Image */}
              <div className="rounded-3xl overflow-hidden border-2 border-neutral-800 shadow-2xl bg-neutral-950 max-w-md mx-auto lg:mx-0">
                <img
                  src={foodImages.burgerSaladArtisan}
                  alt="Hambúrguer artesanal Texas Lanches"
                  referrerPolicy="no-referrer"
                  className="w-full h-80 sm:h-96 object-cover object-center"
                />
              </div>

              {/* Overlapping Secondary Image */}
              <div className="hidden sm:block absolute -bottom-8 -right-6 w-60 h-60 rounded-3xl overflow-hidden border-4 border-neutral-950 shadow-2xl">
                <img
                  src={foodImages.friesWithSausage}
                  alt="Porção de batata frita e calabresa"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-center">
                  <span className="text-[11px] font-black uppercase text-amber-300 bg-neutral-950/80 px-2 py-1 rounded-md">
                    Fritas + Calabresa
                  </span>
                </div>
              </div>

              {/* Floating Experience Badge */}
              <div className="absolute -top-4 -left-4 bg-red-600 text-white p-4 rounded-2xl shadow-2xl border border-red-400 flex flex-col items-center">
                <span className="text-2xl font-black font-display leading-none">100%</span>
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-200">Artesanal</span>
              </div>
            </div>
          </div>

          {/* Right: Story & Pillars */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-red-500 mb-2">
                <Flame className="w-4 h-4" />
                <span>Nossa Paixão pelo Sabor</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-black text-white uppercase tracking-tight leading-tight">
                Feito para quem ama um <span className="text-red-500">lanche de verdade</span>
              </h2>

              <p className="text-neutral-300 text-sm sm:text-base mt-4 leading-relaxed">
                A <strong>Texas Lanches</strong> nasceu com uma missão clara: entregar hambúrgueres artesanais de alto nível, com ingredientes de primeira qualidade e aquele sabor marcante que te faz querer repetir sempre.
              </p>
              
              <p className="text-neutral-400 text-sm leading-relaxed mt-2">
                Não economizamos no recheio nem no amor pelo preparo. Da montagem cuidadosa do pão brioche amanteigado até as batatas fritas super crocantes acompanhadas de linguiça calabresa acebolada, tudo é pensado para a melhor experiência gastronômica.
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div 
                    key={idx}
                    className="p-4 bg-neutral-950/80 rounded-2xl border border-neutral-800/80 hover:border-red-500/40 transition"
                  >
                    <div className="w-9 h-9 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-500 mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-white mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
