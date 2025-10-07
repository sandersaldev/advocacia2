import { Briefcase, Users, Building2, Shield, Heart, FileText } from 'lucide-react';

const areas = [
  {
    icon: Briefcase,
    title: 'Direito Civil',
    description: 'Atuação em contratos, responsabilidade civil, direito de propriedade e sucessões.',
  },
  {
    icon: Users,
    title: 'Direito Trabalhista',
    description: 'Defesa de direitos trabalhistas, processos e consultoria preventiva empresarial.',
  },
  {
    icon: Building2,
    title: 'Direito Empresarial',
    description: 'Consultoria jurídica para empresas, contratos comerciais e recuperação judicial.',
  },
  {
    icon: Shield,
    title: 'Direito Penal',
    description: 'Defesa criminal, júri popular e acompanhamento em todas as fases processuais.',
  },
  {
    icon: Heart,
    title: 'Direito de Família',
    description: 'Divórcios, guarda de menores, pensão alimentícia e inventários.',
  },
  {
    icon: FileText,
    title: 'Direito Contratual',
    description: 'Elaboração, revisão e análise de contratos com segurança jurídica.',
  },
];

export default function PracticeAreas() {
  return (
    <section id="areas" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#D4AF37] mb-4">
            Áreas de Atuação
          </h2>
          <p className="text-gray-300 text-lg">
            Expertise jurídica em diversas áreas do direito
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div
                key={index}
                className="bg-gray-900 p-8 rounded-lg hover:bg-[#003B46] transition-all duration-300 hover:scale-105 cursor-pointer group"
              >
                <Icon className="w-12 h-12 text-[#D4AF37] mb-4 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-[#D4AF37] mb-3">
                  {area.title}
                </h3>
                <p className="text-gray-300">{area.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
