import React from 'react';
import { Scale } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-primary-900 text-gray-400 pt-20 pb-10 border-t border-primary-800">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <a href="#inicio" className="flex items-center gap-2 mb-6">
              <Scale className="text-accent-light w-8 h-8" />
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-white leading-none tracking-wide">
                  MONTEIRO & ASSOC.
                </span>
              </div>
            </a>
            <p className="text-sm leading-relaxed mb-6">
              Excelência jurídica, ética e resultados concretos. Defendendo seus
              interesses com a máxima dedicação e expertise técnica.
            </p>
            <p className="text-xs text-accent-light font-semibold">
              OAB/SP 12.345
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-6">
              Navegação
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#inicio"
                  className="hover:text-accent-light transition-colors">
                  
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#sobre"
                  className="hover:text-accent-light transition-colors">
                  
                  Sobre Nós
                </a>
              </li>
              <li>
                <a
                  href="#areas"
                  className="hover:text-accent-light transition-colors">
                  
                  Áreas de Atuação
                </a>
              </li>
              <li>
                <a
                  href="#equipe"
                  className="hover:text-accent-light transition-colors">
                  
                  Nossa Equipe
                </a>
              </li>
              <li>
                <a
                  href="#processos"
                  className="hover:text-accent-light transition-colors">
                  
                  Acompanhar Processo
                </a>
              </li>
            </ul>
          </div>

          {/* Áreas */}
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-6">
              Especialidades
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#areas"
                  className="hover:text-accent-light transition-colors">
                  
                  Direito Empresarial
                </a>
              </li>
              <li>
                <a
                  href="#areas"
                  className="hover:text-accent-light transition-colors">
                  
                  Direito Trabalhista
                </a>
              </li>
              <li>
                <a
                  href="#areas"
                  className="hover:text-accent-light transition-colors">
                  
                  Direito Tributário
                </a>
              </li>
              <li>
                <a
                  href="#areas"
                  className="hover:text-accent-light transition-colors">
                  
                  Direito Civil
                </a>
              </li>
              <li>
                <a
                  href="#areas"
                  className="hover:text-accent-light transition-colors">
                  
                  Direito Imobiliário
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-6">
              Informativo Jurídico
            </h4>
            <p className="text-sm mb-4">
              Receba atualizações importantes sobre legislação e artigos de
              nossos especialistas.
            </p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Seu e-mail"
                className="bg-primary-800 text-white px-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-accent rounded-l-sm border border-primary-700" />
              
              <button className="bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-r-sm transition-colors font-medium">
                Assinar
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-primary-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>
            © 2026 Monteiro & Associados Advocacia. Todos os direitos
            reservados.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>);

}