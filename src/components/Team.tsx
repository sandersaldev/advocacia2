const team = [
  {
    name: 'Dr. Roberto Silva',
    role: 'Sócio Fundador',
    specialization: 'Direito Civil e Empresarial',
    image: 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Dra. Ana Carolina Mendes',
    role: 'Sócia',
    specialization: 'Direito Trabalhista',
    image: 'https://images.pexels.com/photos/3760607/pexels-photo-3760607.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Dr. Fernando Costa',
    role: 'Advogado Associado',
    specialization: 'Direito Penal',
    image: 'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Dra. Juliana Martins',
    role: 'Advogada Associada',
    specialization: 'Direito de Família',
    image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export default function Team() {
  return (
    <section id="equipe" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#003B46] mb-4">
            Nossa Equipe
          </h2>
          <p className="text-[#003B46] text-lg">
            Profissionais experientes e comprometidos com a excelência
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-[#003B46] mb-2">
                  {member.name}
                </h3>
                <p className="text-[#D4AF37] font-semibold mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.specialization}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
