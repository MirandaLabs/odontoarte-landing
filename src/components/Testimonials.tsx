import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
const testimonials = [
{
  quote:
  'Melhor clínica que já fui. Desde a recepção ao médico. O ambiente é acolhedor e o tratamento impecável.',
  author: 'Rayza Bispo',
  stars: 5
},
{
  quote:
  'Sou cliente há 10 anos! Só tenho elogios. A equipe sempre se supera em atenção e profissionalismo.',
  author: 'Enzo Carvalho',
  stars: 5
},
{
  quote:
  'Devolveu minha autoestima... recomendo de olhos fechados. O resultado superou todas as minhas expectativas.',
  author: 'G. Vieira',
  stars: 5
}];

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((star) =>
            <Star
              key={star}
              className="w-6 h-6 text-gold-start fill-current" />

            )}
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-charcoal mb-4">
            Histórias de{' '}
            <span className="text-rosegold italic">Transformação</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A satisfação de nossos pacientes é o nosso maior reconhecimento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 30
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: index * 0.2
            }}
            className="bg-clinical-light p-8 rounded-2xl relative group hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100">

              <Quote className="w-10 h-10 text-tiffany/20 mb-6 group-hover:text-tiffany/40 transition-colors" />

              <p className="text-gray-700 text-lg italic mb-8 leading-relaxed">
                "{item.quote}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rosegold to-rosegold-dark flex items-center justify-center text-white font-serif font-bold">
                  {item.author.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-charcoal">{item.author}</p>
                  <p className="text-sm text-gray-500">Paciente Verificado</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}