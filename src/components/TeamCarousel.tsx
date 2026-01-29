import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
const team = [
{
  name: 'Dra. Flávia Rodrigues',
  role: 'Devolvendo Autoestima',
  image:
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop'
},
{
  name: 'Dra. Raissa Bahia',
  role: 'Cuidado e Paciência',
  image:
  'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=2070&auto=format&fit=crop'
},
{
  name: 'Dra. Amanda Leal',
  role: 'Magia na Pediatria',
  image:
  'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2128&auto=format&fit=crop'
},
{
  name: 'Dra. Evelyn',
  role: 'Autenticidade e Carinho',
  image:
  'https://images.unsplash.com/photo-1527613426441-4da17471b66d?q=80&w=2052&auto=format&fit=crop'
}];

export function TeamCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -300 : 300;
      current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <motion.h2
              initial={{
                opacity: 0,
                x: -20
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              className="text-3xl md:text-5xl font-serif text-charcoal mb-4">

              Conheça os Especialistas <br />
              <span className="text-rosegold italic">do Seu Sorriso.</span>
            </motion.h2>
          </div>

          <div className="flex gap-4 mt-6 md:mt-0">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full border border-gray-200 hover:border-tiffany hover:text-tiffany transition-colors"
              aria-label="Previous">

              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full border border-gray-200 hover:border-tiffany hover:text-tiffany transition-colors"
              aria-label="Next">

              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}>

          {team.map((member, index) =>
          <motion.div
            key={index}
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
              delay: index * 0.1
            }}
            className="min-w-[280px] md:min-w-[350px] snap-start">

              <div className="group relative overflow-hidden rounded-2xl aspect-[3/4] mb-6">
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent opacity-60 z-10" />
                <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

                <div className="absolute bottom-0 left-0 p-6 z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-tiffany text-sm font-medium tracking-wider uppercase mb-1">
                    {member.role}
                  </p>
                  <h3 className="text-2xl font-serif text-white">
                    {member.name}
                  </h3>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}