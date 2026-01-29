import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
export function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/"
      target="_blank"
      rel="noopener noreferrer"
      initial={{
        scale: 0,
        opacity: 0
      }}
      animate={{
        scale: 1,
        opacity: 1
      }}
      transition={{
        delay: 1,
        type: 'spring'
      }}
      className="fixed bottom-6 right-6 z-50 md:hidden">

      <div className="relative">
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20" />
        <div className="bg-[#25D366] text-white p-4 rounded-full shadow-xl flex items-center justify-center hover:bg-[#128C7E] transition-colors">
          <MessageCircle className="w-8 h-8" />
        </div>
      </div>
    </motion.a>);

}