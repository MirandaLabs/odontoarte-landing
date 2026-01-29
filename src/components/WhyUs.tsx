import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Building2 } from 'lucide-react';
const features = [
{
  icon: <Sparkles className="w-8 h-8 text-tiffany" />,
  title: 'Odontopediatria Lúdica',
  description:
  'Um ambiente decorado e mágico para seus filhos, com orientações que encantam e educam desde cedo.',
  delay: 0.2
},
{
  icon: <Heart className="w-8 h-8 text-rosegold" />,
  title: 'Cuidado Humano',
  description:
  'Profissionais que ouvem você. Paciência, explicações claras e empatia extrema em cada etapa do tratamento.',
  delay: 0.4
},
{
  icon: <Building2 className="w-8 h-8 text-gold-start" />,
  title: 'Estrutura Premium',
  description:
  'Ambiente climatizado, organizado e localização privilegiada com estacionamento conveniado para seu conforto.',
  delay: 0.6
}];

export function WhyUs() {
  return (
    <section className="py-24 bg-clinical-light relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-tiffany/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rosegold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="text-tiffany font-medium tracking-widest uppercase text-sm">

            Nossa Filosofia
          </motion.span>
          <motion.h2
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: 0.1
            }}
            className="mt-3 text-3xl md:text-5xl font-serif text-charcoal">

            Muito Mais que Odontologia
          </motion.h2>
          <motion.div
            initial={{
              scaleX: 0
            }}
            whileInView={{
              scaleX: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: 0.3,
              duration: 0.8
            }}
            className="h-1 w-24 bg-gold-gradient mx-auto mt-6 rounded-full" />

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) =>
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
              delay: feature.delay,
              duration: 0.6
            }}
            whileHover={{
              y: -10
            }}
            className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">

              <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-charcoal mb-4 group-hover:text-tiffany transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}