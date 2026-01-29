import React from 'react';
import { MapPin, Phone, Instagram, Facebook, Mail } from 'lucide-react';
import { Button } from './ui/Button';
export function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-2">
            <h2 className="text-3xl font-serif text-white mb-6">Odontoarte</h2>
            <p className="text-gray-400 max-w-md mb-8 leading-relaxed">
              Uma boutique de sorrisos onde a arte encontra a ciência. Dedicados
              a transformar vidas através da excelência em odontologia estética
              e humanizada.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-tiffany transition-colors">

                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-tiffany transition-colors">

                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-tiffany transition-colors">

                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-serif mb-6 text-rosegold">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-tiffany mt-1 flex-shrink-0" />
                <span>
                  Av. Paulista, 1000 - Bela Vista
                  <br />
                  São Paulo - SP
                </span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-tiffany flex-shrink-0" />
                <span>(11) 99999-9999</span>
              </li>
            </ul>
          </div>

          {/* Fast Track */}
          <div>
            <h3 className="text-lg font-serif mb-6 text-rosegold">
              Agendamento
            </h3>
            <p className="text-gray-400 mb-6 text-sm">
              Prioridade no atendimento para novos pacientes.
            </p>
            <Button variant="tiffany" className="w-full">
              Fast Track
            </Button>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Odontoarte. Todos os direitos
            reservados.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacidade
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Termos
            </a>
          </div>
        </div>
      </div>
    </footer>);

}