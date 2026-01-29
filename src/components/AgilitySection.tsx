import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { Clock, MessageCircle } from 'lucide-react';
export function AgilitySection() {
  return (
    <section className="py-20 bg-clinical-soft border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-16 shadow-xl relative overflow-hidden">
          {/* Decorative accent line */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-tiffany to-tiffany-light" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{
                opacity: 0,
                x: -30
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tiffany/10 text-tiffany text-sm font-medium mb-6">
                <Clock className="w-4 h-4" />
                <span>Respeitamos seu tempo</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-serif text-charcoal mb-6">
                Atendimento Ágil <br />
                <span className="text-tiffany">e Digital.</span>
              </h2>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
                Esqueça a espera. Nosso sistema de agendamento é direto e
                respeita o seu tempo. Tecnologia a favor do seu conforto, desde
                o primeiro contato.
              </p>

              <Button
                variant="whatsapp"
                size="lg"
                icon={<MessageCircle className="w-5 h-5" />}>

                WhatsApp Preferencial
              </Button>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              whileInView={{
                opacity: 1,
                scale: 1
              }}
              viewport={{
                once: true
              }}
              className="relative">

              <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1974&auto=format&fit=crop"
                  alt="Recepção digital"
                  className="w-full h-full object-cover" />

                {/* Floating card */}
                <motion.div
                  initial={{
                    y: 20,
                    opacity: 0
                  }}
                  whileInView={{
                    y: 0,
                    opacity: 1
                  }}
                  transition={{
                    delay: 0.4
                  }}
                  className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-100">

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">
                        Tempo médio de resposta
                      </p>
                      <p className="text-xl font-bold text-charcoal">
                        Menos de 5 min
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Background decoration */}
              <div className="absolute -top-10 -right-10 w-full h-full border-2 border-tiffany/20 rounded-2xl z-0" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>);

}