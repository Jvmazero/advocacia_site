import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Users,
  Scale,
  Landmark,
  Home,
  HeartHandshake } from
'lucide-react';
const areas = [
{
  title: 'Direito Empresarial',
  description:
  'Assessoria jurídica completa para empresas, contratos comerciais, fusões e aquisições, e governança corporativa.',
  icon: <Building2 className="w-8 h-8" />
},
{
  title: 'Direito Trabalhista',
  description:
  'Defesa de interesses em litígios trabalhistas, consultoria preventiva e adequação às normas vigentes.',
  icon: <Users className="w-8 h-8" />
},
{
  title: 'Direito Civil',
  description:
  'Atuação em responsabilidade civil, contratos, obrigações e resolução de conflitos patrimoniais.',
  icon: <Scale className="w-8 h-8" />
},
{
  title: 'Direito Tributário',
  description:
  'Planejamento tributário, contencioso administrativo e judicial, e recuperação de créditos fiscais.',
  icon: <Landmark className="w-8 h-8" />
},
{
  title: 'Direito Imobiliário',
  description:
  'Assessoria em compra, venda, locação, regularização de imóveis e incorporações imobiliárias.',
  icon: <Home className="w-8 h-8" />
},
{
  title: 'Direito de Família',
  description:
  'Tratamento humanizado em divórcios, pensão alimentícia, guarda, inventários e planejamento sucessório.',
  icon: <HeartHandshake className="w-8 h-8" />
}];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};
export function PracticeAreas() {
  return (
    <section
      id="areas"
      className="py-24 bg-primary-900 text-white relative overflow-hidden">
      
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(#C4A35A 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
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
            
            <span className="text-accent-light font-semibold tracking-wider uppercase text-sm mb-4 block">
              Especialidades
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Áreas de Atuação
            </h2>
            <p className="text-gray-400 text-lg">
              Oferecemos representação legal de alto nível em diversas áreas do
              direito, combinando conhecimento técnico profundo com visão
              estratégica.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-50px'
          }}>
          
          {areas.map((area, index) =>
          <motion.div
            key={index}
            variants={itemVariants}
            className="bg-primary-800 p-8 rounded-sm border border-primary-700 hover:border-accent transition-all duration-300 group hover:-translate-y-2">
            
              <div className="w-16 h-16 bg-primary-900 rounded-full flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                {area.icon}
              </div>
              <h3 className="text-2xl font-serif font-semibold mb-4 text-white group-hover:text-accent-light transition-colors">
                {area.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {area.description}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}