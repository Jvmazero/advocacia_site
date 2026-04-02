import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
const testimonials = [
{
  quote:
  'A equipe da Monteiro & Associados foi fundamental na reestruturação societária da nossa empresa. Profissionalismo e visão de negócios impecáveis.',
  name: 'Ricardo Mendes',
  company: 'CEO, TechLogistics Brasil'
},
{
  quote:
  'Encontrei não apenas advogados brilhantes, mas parceiros estratégicos que nos deram total segurança jurídica em uma negociação internacional complexa.',
  name: 'Ana Carolina Silva',
  company: 'Diretora Financeira, Grupo Varejo Sul'
},
{
  quote:
  'A dedicação e o conhecimento técnico demonstrados no nosso contencioso tributário resultaram em uma economia milionária para a nossa indústria.',
  name: 'Fernando Oliveira',
  company: 'Presidente, Indústrias Oliveira'
}];

const logos = [
'TECHLOG',
'GRUPO VAREJO',
'INDÚSTRIAS OLIVEIRA',
'CONSTRUTORA APEX',
'BANCO MERIDIONAL'];

export function ClientsSection() {
  return (
    <section id="clientes" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        {/* Testimonials */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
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
                Confiança
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-900 mb-6">
                O Que Dizem Nossos Clientes
              </h2>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) =>
            <motion.div
              key={index}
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
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.2
              }}
              className="bg-light-warm p-8 rounded-sm relative">
              
                <Quote className="text-accent/20 w-16 h-16 absolute top-4 right-4" />
                <div className="relative z-10">
                  <p className="text-gray-600 italic mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <h4 className="font-bold text-primary-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-accent-dark font-medium">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Logos */}
        <div className="border-t border-gray-200 pt-16">
          <p className="text-center text-gray-400 text-sm font-semibold uppercase tracking-widest mb-8">
            Empresas que confiam em nosso trabalho
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {logos.map((logo, index) =>
            <motion.div
              key={index}
              initial={{
                opacity: 0
              }}
              whileInView={{
                opacity: 1
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: index * 0.1
              }}
              className="text-xl md:text-2xl font-serif font-bold text-gray-400 hover:text-primary-900 transition-colors">
              
                {logo}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}