import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Mail,
  Phone,
  Instagram,
  Linkedin,
  Facebook } from
'lucide-react';
export function ContactSection() {
  return (
    <section id="contato" className="py-0 bg-white">
      <div className="flex flex-col lg:flex-row min-h-[600px]">
        {/* Contact Info */}
        <div className="lg:w-1/2 p-12 md:p-24 flex flex-col justify-center">
          <motion.div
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
            }}>
            
            <span className="text-accent-dark font-semibold tracking-wider uppercase text-sm mb-4 block">
              Fale Conosco
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-900 mb-10">
              Estamos à Disposição
            </h2>

            <div className="space-y-8 mb-12">
              <a
                href="mailto:contato@monteiroadv.com.br"
                className="flex items-center gap-4 group">
                
                <div className="w-14 h-14 bg-light-cream rounded-full flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium mb-1">
                    E-mail
                  </p>
                  <p className="text-lg font-semibold text-primary-900">
                    contato@monteiroadv.com.br
                  </p>
                </div>
              </a>

              <a
                href="tel:+551130000000"
                className="flex items-center gap-4 group">
                
                <div className="w-14 h-14 bg-light-cream rounded-full flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium mb-1">
                    Telefone
                  </p>
                  <p className="text-lg font-semibold text-primary-900">
                    +55 (11) 3000-0000
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 group">
                <div className="w-14 h-14 bg-light-cream rounded-full flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium mb-1">
                    Endereço
                  </p>
                  <p className="text-lg font-semibold text-primary-900">
                    Av. Brigadeiro Faria Lima, 3000
                    <br />
                    Itaim Bibi, São Paulo - SP
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-200">
              <p className="text-sm font-semibold text-primary-900 mb-4 uppercase tracking-widest">
                Siga nossas redes
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-primary-900 text-white rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                  
                  <Instagram size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-primary-900 text-white rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                  
                  <Linkedin size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-primary-900 text-white rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                  
                  <Facebook size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <div className="lg:w-1/2 relative min-h-[400px] lg:min-h-full bg-gray-200">
          {/* Using an image as a map placeholder for visual purposes */}
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1000&q=80"
            alt="Mapa de localização"
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-80" />
          
          <div className="absolute inset-0 bg-primary-900/10 mix-blend-multiply"></div>

          {/* Map Pin Overlay */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white shadow-xl shadow-accent/40 animate-bounce">
              <MapPin size={32} />
            </div>
            <div className="mt-4 bg-white px-6 py-3 rounded-sm shadow-lg text-center">
              <p className="font-serif font-bold text-primary-900">
                Monteiro & Associados
              </p>
              <p className="text-xs text-gray-500">Faria Lima, SP</p>
            </div>
          </div>
        </div>
      </div>
    </section>);

}