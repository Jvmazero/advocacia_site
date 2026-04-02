import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Phone } from 'lucide-react';
export function ConsultationSection() {
  return (
    <section
      id="consulta"
      className="py-24 bg-primary-900 text-white relative overflow-hidden">
      
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-800 transform skew-x-12 translate-x-32 hidden lg:block"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Form Side */}
          <motion.div
            className="lg:w-3/5 bg-white text-primary-900 p-8 md:p-12 rounded-sm shadow-2xl"
            initial={{
              opacity: 0,
              y: 30
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}>
            
            <h3 className="text-3xl font-serif font-bold mb-2">
              Agende sua Consulta
            </h3>
            <p className="text-gray-500 mb-8">
              Preencha os dados abaixo e nossa equipe entrará em contato em até
              24 horas úteis.
            </p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-light-warm border border-gray-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    placeholder="Seu nome" />
                  
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 bg-light-warm border border-gray-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    placeholder="(00) 00000-0000" />
                  
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-light-warm border border-gray-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    placeholder="seu@email.com" />
                  
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Área de Interesse
                  </label>
                  <select className="w-full px-4 py-3 bg-light-warm border border-gray-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-gray-600">
                    <option value="">Selecione uma área</option>
                    <option value="empresarial">Direito Empresarial</option>
                    <option value="trabalhista">Direito Trabalhista</option>
                    <option value="civil">Direito Civil</option>
                    <option value="tributario">Direito Tributário</option>
                    <option value="imobiliario">Direito Imobiliário</option>
                    <option value="familia">Direito de Família</option>
                    <option value="outros">Outros</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Breve relato do caso (opcional)
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-light-warm border border-gray-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
                  placeholder="Descreva brevemente como podemos ajudar...">
                </textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-accent hover:bg-accent-hover text-white font-bold rounded-sm transition-colors shadow-lg shadow-accent/20 flex justify-center items-center gap-2">
                
                <Calendar size={20} />
                Solicitar Agendamento
              </button>
            </form>
          </motion.div>

          {/* Info Side */}
          <motion.div
            className="lg:w-2/5 flex flex-col justify-center"
            initial={{
              opacity: 0,
              x: 30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: 0.2
            }}>
            
            <h2 className="text-4xl font-serif font-bold mb-8">
              Atendimento Personalizado
            </h2>
            <p className="text-gray-300 mb-10 text-lg leading-relaxed">
              Entendemos que cada caso é único. Nossa equipe está pronta para
              ouvir sua situação com total sigilo e propor as melhores
              estratégias jurídicas.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-800 rounded-full flex items-center justify-center text-accent shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-semibold mb-1">
                    Horário de Funcionamento
                  </h4>
                  <p className="text-gray-400">Segunda a Sexta: 09h às 18h</p>
                  <p className="text-gray-400">Plantão para emergências 24h</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-800 rounded-full flex items-center justify-center text-accent shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-semibold mb-1">
                    Contato Direto
                  </h4>
                  <p className="text-gray-400">+55 (11) 3000-0000</p>
                  <p className="text-gray-400">contato@monteiroadv.com.br</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-800 rounded-full flex items-center justify-center text-accent shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-semibold mb-1">
                    Localização Premium
                  </h4>
                  <p className="text-gray-400">
                    Av. Brigadeiro Faria Lima, 3000
                  </p>
                  <p className="text-gray-400">Itaim Bibi, São Paulo - SP</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}