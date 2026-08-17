import React from 'react';
import { Star, MessageSquareQuote, CheckCircle } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const reviews = [
    {
      id: 1,
      name: 'Lucas Matheus',
      city: 'Cliente Frequente',
      text: 'O Texas Duplo Bacon é simplesmente sensacional! Carne suculenta, bacon muito crocante e o pão chega macio e quentinho. Melhor lanche da região sem dúvidas.',
      rating: 5,
      date: 'Há 2 dias',
    },
    {
      id: 2,
      name: 'Camila Fernandes',
      city: 'Pedido pelo WhatsApp',
      text: 'A porção de fritas com calabresa e salada é gigante e maravilhosa! Pedi para comer com meu marido e sobrou de tão bem servida. Atendimento nota 10!',
      rating: 5,
      date: 'Há 5 dias',
    },
    {
      id: 3,
      name: 'Rodrigo Silveira',
      city: 'Entrega Rápida',
      text: 'Entrega super pontual, lanche quentinho e a maionese verde da casa é surreal de boa. O Texas Cheddar Melt virou meu vício de domingo à noite.',
      rating: 5,
      date: 'Há 1 semana',
    },
  ];

  return (
    <section className="py-20 bg-neutral-950 border-t border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-amber-500 mb-2">
            <Star className="w-4 h-4 fill-amber-400" />
            <span>Opinião de Quem Já Provou</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            Quem Come, <span className="text-red-500">Recomenda & Repete</span>
          </h2>

          <p className="text-neutral-400 text-xs sm:text-sm mt-2">
            Mais de 1.500 clientes satisfeitos em nossa região com média 4.9 estrelas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map(rev => (
            <div
              key={rev.id}
              className="bg-neutral-900/70 p-6 rounded-3xl border border-neutral-800 hover:border-amber-500/40 transition flex flex-col justify-between"
            >
              <div>
                {/* Rating stars & Quote */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <MessageSquareQuote className="w-6 h-6 text-neutral-700" />
                </div>

                <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed mb-6 italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Author info */}
              <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-white text-xs sm:text-sm">
                    <span>{rev.name}</span>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <span className="text-[11px] text-neutral-500">{rev.city}</span>
                </div>

                <span className="text-[10px] text-neutral-600 font-semibold">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
