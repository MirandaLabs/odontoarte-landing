import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { ChevronDown } from 'lucide-react';
export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-charcoal">
      {/* Video Placeholder Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-transparent z-10" />
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop')] bg-cover bg-center opacity-60 scale-105 animate-slow-zoom" />
        {/* Note: In a real implementation, this would be a <video> tag */}
      </div>

      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8,
            ease: 'easeOut'
          }}
          className="max-w-3xl">

          <motion.span
            initial={{
              opacity: 0,
              x: -20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              delay: 0.5,
              duration: 0.6
            }}
            className="inline-block text-rosegold tracking-[0.2em] uppercase text-sm font-medium mb-6">

            Odontoarte Smile Boutique
          </motion.span>

          <h1 className="text-4xl md:text-6xl lg:text-7xl text-white font-serif leading-tight mb-6">
            Sua Autoestima é a <br />
            <span className="text-transparent bg-clip-text bg-gold-gradient italic">
              Nossa Obra de Arte.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl font-light leading-relaxed">
            Excelência clínica com a Dra. Flávia e equipe. Um ambiente acolhedor
            onde técnica e empatia se encontram para transformar sorrisos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="gold" size="lg" className="min-w-[200px]">
              Agendar Avaliação Exclusiva
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-white border-white/30 hover:bg-white/10 hover:border-white">

              Conheça a Clínica
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 1.5,
          duration: 1
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center text-white/50">

        <span className="text-xs uppercase tracking-widest mb-2">Descubra</span>
        <motion.div
          animate={{
            y: [0, 8, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: 'easeInOut'
          }}>

          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>);

}