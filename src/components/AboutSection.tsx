import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Briefcase, TrendingUp } from 'lucide-react';
const stats = [
{
  icon: <Award className="w-6 h-6 text-accent" />,
  value: '25+',
  label: 'Anos de Experiência'
},
{
  icon: <Briefcase className="w-6 h-6 text-accent" />,
  value: '500+',
  label: 'Casos Resolvidos'
},
{
  icon: <TrendingUp className="w-6 h-6 text-accent" />,
  value: '98%',
  label: 'Taxa de Sucesso'
},
{
  icon: <Users className="w-6 h-6 text-accent" />,
  value: '150+',
  label: 'Clientes Ativos'
}];

export function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-light-warm">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Text Content */}
          <motion.div
            className="lg:w-1/2"
            initial={{
              opacity: 0,
              x: -50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true,
              margin: '-100px'
            }}
            transition={{
              duration: 0.6
            }}>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-[2px] bg-accent"></div>
              <span className="text-accent-dark font-semibold tracking-wider uppercase text-sm">
                Nossa História
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-900 mb-6 leading-tight">
              Compromisso inabalável com a{' '}
              <span className="italic text-accent-dark">justiça</span>.
            </h2>
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              Fundada em 2001, a Monteiro & Associados Advocacia construiu um
              legado de excelência e integridade. Nossa missão é fornecer
              soluções jurídicas estratégicas e personalizadas, compreendendo
              profundamente as necessidades de cada cliente.
            </p>
            <p className="text-gray-600 mb-10 text-lg leading-relaxed">
              Acreditamos que a verdadeira advocacia vai além dos tribunais;
              trata-se de construir relacionamentos de confiança, oferecer
              clareza em momentos complexos e lutar incansavelmente pelos
              melhores resultados.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, index) =>
              <div key={index} className="flex flex-col">
                  <div className="flex items-center gap-3 mb-2">
                    {stat.icon}
                    <span className="text-3xl font-serif font-bold text-primary-900">
                      {stat.value}
                    </span>
                  </div>
                  <span className="text-gray-500 text-sm font-medium">
                    {stat.label}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            className="lg:w-1/2 relative"
            initial={{
              opacity: 0,
              x: 50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true,
              margin: '-100px'
            }}
            transition={{
              duration: 0.6,
              delay: 0.2
            }}>
            
            <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                alt="Escritório moderno de advocacia"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" />
              
            </div>
            {/* Decorative background element */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-accent z-0 rounded-sm"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/10 z-0 rounded-full blur-2xl"></div>
          </motion.div>
        </div>
      </div>
    </section>);

}