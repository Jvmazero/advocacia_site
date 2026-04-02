import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Mail } from 'lucide-react';
const team = [
{
  name: 'Dr. Carlos Monteiro',
  role: 'Sócio Fundador | Direito Empresarial',
  bio: 'Doutor em Direito pela USP, com mais de 30 anos de experiência em litígios corporativos complexos.',
  oab: 'OAB/SP 123.456',
  image:
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80'
},
{
  name: 'Dra. Helena Vasconcelos',
  role: 'Sócia | Direito Civil e Família',
  bio: 'Especialista em resolução de conflitos e planejamento sucessório, reconhecida por sua abordagem humanizada.',
  oab: 'OAB/SP 234.567',
  image:
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80'
},
{
  name: 'Dr. Roberto Almeida',
  role: 'Advogado Sênior | Direito Tributário',
  bio: 'Ex-conselheiro do CARF, especialista em planejamento tributário e recuperação de créditos.',
  oab: 'OAB/SP 345.678',
  image:
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80'
},
{
  name: 'Dra. Mariana Costa',
  role: 'Advogada Sênior | Direito Trabalhista',
  bio: 'Mestre em Direito do Trabalho, atua na defesa estratégica de empresas em tribunais superiores.',
  oab: 'OAB/SP 456.789',
  image:
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80'
}];

export function TeamSection() {
  return (
    <section id="equipe" className="py-24 bg-light-cream">
      <div className="container mx-auto px-6 md:px-12">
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
              Nossos Profissionais
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-900 mb-6">
              Equipe de Excelência
            </h2>
            <p className="text-gray-600 text-lg">
              Advogados altamente qualificados, dedicados a oferecer as melhores
              estratégias jurídicas para cada caso.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) =>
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
              delay: index * 0.1
            }}
            className="bg-white rounded-sm overflow-hidden shadow-lg group">
            
              <div className="relative overflow-hidden h-80">
                <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-4">
                  <a
                  href="#"
                  className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white hover:bg-white hover:text-accent transition-colors">
                  
                    <Linkedin size={18} />
                  </a>
                  <a
                  href="#"
                  className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white hover:bg-white hover:text-accent transition-colors">
                  
                    <Mail size={18} />
                  </a>
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-serif font-bold text-primary-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-accent-dark text-sm font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-500 text-sm mb-4 line-clamp-3">
                  {member.bio}
                </p>
                <div className="inline-block px-3 py-1 bg-light-cream text-gray-600 text-xs font-semibold rounded-sm border border-gray-200">
                  {member.oab}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}