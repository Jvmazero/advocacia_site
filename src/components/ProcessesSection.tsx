import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
const processes = [
{
  id: '0012458-92.2025.8.26.0000',
  area: 'Direito Tributário',
  client: 'Indústria Confidencial',
  status: 'Ganho',
  date: '15 Mar 2026'
},
{
  id: '1045892-33.2024.4.03.6100',
  area: 'Direito Empresarial',
  client: 'Fusão Corporativa',
  status: 'Em Andamento',
  date: '02 Abr 2026'
},
{
  id: '0008945-11.2023.5.02.0014',
  area: 'Direito Trabalhista',
  client: 'Ação Coletiva',
  status: 'Concluído',
  date: '28 Fev 2026'
},
{
  id: '1099823-45.2025.8.26.0100',
  area: 'Direito Civil',
  client: 'Litígio Contratual',
  status: 'Em Andamento',
  date: '10 Abr 2026'
},
{
  id: '0034567-89.2022.8.26.0000',
  area: 'Direito Imobiliário',
  client: 'Regularização de Área',
  status: 'Ganho',
  date: '20 Jan 2026'
}];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'Ganho':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
          <CheckCircle2 size={12} /> Ganho
        </span>);

    case 'Em Andamento':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
          <Clock size={12} /> Em Andamento
        </span>);

    case 'Concluído':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">
          <AlertCircle size={12} /> Concluído
        </span>);

    default:
      return null;
  }
};
export function ProcessesSection() {
  return (
    <section id="processos" className="py-24 bg-light-cream">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-6">
          <motion.div
            initial={{
              opacity: 0,
              x: -20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="max-w-2xl">
            
            <span className="text-accent-dark font-semibold tracking-wider uppercase text-sm mb-4 block">
              Transparência
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-900 mb-4">
              Acompanhamento de Casos
            </h2>
            <p className="text-gray-600">
              Exemplo de painel de acompanhamento. Nossos clientes possuem
              acesso exclusivo a um portal seguro para monitorar o andamento de
              seus processos em tempo real.
            </p>
          </motion.div>
          <motion.div
            initial={{
              opacity: 0,
              x: 20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}>
            
            <button className="px-6 py-3 bg-primary-900 text-white hover:bg-primary-800 transition-colors rounded-sm font-medium flex items-center gap-2">
              <FileText size={18} />
              Acessar Portal do Cliente
            </button>
          </motion.div>
        </div>

        {/* Desktop Table */}
        <motion.div
          className="hidden md:block bg-white rounded-sm shadow-md overflow-hidden border border-gray-100"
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
          
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-primary-900 text-white">
                <th className="py-4 px-6 font-semibold text-sm">
                  Nº do Processo
                </th>
                <th className="py-4 px-6 font-semibold text-sm">Área</th>
                <th className="py-4 px-6 font-semibold text-sm">
                  Assunto/Cliente
                </th>
                <th className="py-4 px-6 font-semibold text-sm">Status</th>
                <th className="py-4 px-6 font-semibold text-sm">
                  Última Atualização
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {processes.map((proc, index) =>
              <tr
                key={index}
                className="hover:bg-light-warm transition-colors">
                
                  <td className="py-4 px-6 text-sm font-medium text-primary-900">
                    {proc.id}
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    {proc.area}
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    {proc.client}
                  </td>
                  <td className="py-4 px-6">{getStatusBadge(proc.status)}</td>
                  <td className="py-4 px-6 text-sm text-gray-500">
                    {proc.date}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {processes.map((proc, index) =>
          <motion.div
            key={index}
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
            }}
            transition={{
              delay: index * 0.1
            }}
            className="bg-white p-5 rounded-sm shadow-sm border border-gray-100">
            
              <div className="flex justify-between items-start mb-3">
                <span className="text-sm font-bold text-primary-900">
                  {proc.id}
                </span>
                {getStatusBadge(proc.status)}
              </div>
              <div className="space-y-2 text-sm text-gray-600">
                <p>
                  <span className="font-semibold">Área:</span> {proc.area}
                </p>
                <p>
                  <span className="font-semibold">Assunto:</span> {proc.client}
                </p>
                <p className="text-xs text-gray-400 mt-3 pt-3 border-t border-gray-100">
                  Atualizado em: {proc.date}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}