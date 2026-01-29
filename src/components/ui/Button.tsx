import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'tiffany' | 'outline' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
}
export function Button({
  children,
  variant = 'gold',
  size = 'md',
  isLoading = false,
  icon,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
  'inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed tracking-wide';
  const variants = {
    gold: 'bg-gold-gradient text-white shadow-lg shadow-gold-start/20 hover:shadow-gold-start/40 hover:scale-[1.02]',
    tiffany:
    'bg-tiffany text-white shadow-lg shadow-tiffany/20 hover:bg-tiffany-dark hover:shadow-tiffany/40 hover:scale-[1.02]',
    outline:
    'border border-charcoal/20 text-charcoal hover:border-charcoal hover:bg-charcoal/5',
    whatsapp:
    'bg-[#25D366] text-white shadow-lg shadow-[#25D366]/20 hover:bg-[#128C7E] hover:scale-[1.02]'
  };
  const sizes = {
    sm: 'text-xs px-4 py-2',
    md: 'text-sm px-6 py-3',
    lg: 'text-base px-8 py-4'
  };
  return (
    <motion.button
      whileTap={{
        scale: 0.98
      }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}>

      {isLoading ?
      <Loader2 className="w-4 h-4 mr-2 animate-spin" /> :
      icon ?
      <span className="mr-2">{icon}</span> :
      null}
      {children}
    </motion.button>);

}