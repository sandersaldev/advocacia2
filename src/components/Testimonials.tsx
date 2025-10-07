import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Maria Santos',
    role: 'Empresária',
    text: 'Profissionais extremamente competentes e dedicados. Resolveram meu caso com maestria e agilidade.',
    rating: 5,
  },
  {
    name: 'João Oliveira',
    role: 'Executivo',
    text: 'Atendimento excepcional e resultado acima das expectativas. Recomendo com toda confiança.',
    rating: 5,
  },
  {
    name: 'Carla Pereira',
    role: 'Advogada',
    text: 'Equipe altamente qualificada. Ética, transparência e excelência em cada etapa do processo.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#D4AF37] mb-4">
            Depoimentos de Clientes
          </h2>
          <p className="text-gray-300 text-lg">
            A satisfação de nossos clientes é nossa maior conquista
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-900 p-8 rounded-lg hover:bg-[#003B46] transition-all duration-300 hover:scale-105"
            >
              <Quote className="w-10 h-10 text-[#D4AF37] mb-4" strokeWidth={1.5} />
              <p className="text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#D4AF37] font-semibold">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                </div>
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-[#D4AF37]">★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
