import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
          'url("https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80")'
        }}>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/80 via-primary-900/60 to-primary-900/90"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center mt-20">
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
            delay: 0.2
          }}>
          
          <span className="text-accent-light font-semibold tracking-[0.2em] uppercase text-sm md:text-base mb-4 block">
            Tradição & Resultados
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white font-bold leading-tight mb-6 max-w-4xl mx-auto">
            Excelência Jurídica ao{' '}
            <span className="text-accent-light italic">Seu Alcance</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            Mais de 25 anos de experiência defendendo seus direitos com ética,
            transparência e dedicação incansável.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#consulta"
              className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent-hover text-white font-semibold rounded-sm transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-accent/20">
              
              Agende uma Consulta
            </a>
            <a
              href="#areas"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white text-white hover:bg-white hover:text-primary-900 font-semibold rounded-sm transition-all duration-300">
              
              Conheça Nossos Serviços
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-white/50 flex flex-col items-center"
        animate={{
          y: [0, 10, 0]
        }}
        transition={{
          repeat: Infinity,
          duration: 2
        }}>
        
        <span className="text-xs tracking-widest uppercase mb-2">Rolar</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>);

}