import React, { useEffect, useState } from 'react';
import { Menu, X, Scale } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
const navLinks = [
{
  name: 'Início',
  href: '#inicio'
},
{
  name: 'Sobre',
  href: '#sobre'
},
{
  name: 'Áreas de Atuação',
  href: '#areas'
},
{
  name: 'Equipe',
  href: '#equipe'
},
{
  name: 'Clientes',
  href: '#clientes'
},
{
  name: 'Processos',
  href: '#processos'
},
{
  name: 'Consulta',
  href: '#consulta'
},
{
  name: 'Contato',
  href: '#contato'
}];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-primary-900/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#inicio" className="flex items-center gap-2 group">
          <Scale className="text-accent-light w-8 h-8 group-hover:text-accent transition-colors" />
          <div className="flex flex-col">
            <span className="font-serif text-xl md:text-2xl font-bold text-white leading-none tracking-wide">
              MONTEIRO & ASSOCIADOS
            </span>
            <span className="text-accent-light text-[10px] md:text-xs tracking-[0.2em] uppercase mt-1">
              Advocacia e Consultoria
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) =>
          <a
            key={link.name}
            href={link.href}
            className="text-sm font-medium text-gray-300 hover:text-accent-light transition-colors relative group">
            
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent-light transition-all duration-300 group-hover:w-full"></span>
            </a>
          )}
          <a
            href="#consulta"
            className="ml-4 px-5 py-2 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-sm transition-colors">
            
            Agendar Consulta
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.nav
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="lg:hidden bg-primary-900 border-t border-primary-800 overflow-hidden">
          
            <div className="flex flex-col px-6 py-4 space-y-4">
              {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-300 hover:text-accent-light font-medium py-2 border-b border-primary-800">
              
                  {link.name}
                </a>
            )}
            </div>
          </motion.nav>
        }
      </AnimatePresence>
    </header>);

}