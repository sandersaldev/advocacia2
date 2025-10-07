import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

const allPosts = [
  {
    title: 'Mudanças Recentes na Legislação Trabalhista',
    summary: 'Entenda as principais alterações na CLT e como elas afetam empresas e trabalhadores em 2025.',
    image: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Trabalhista',
  },
  {
    title: 'Direitos do Consumidor em 2025',
    summary: 'Conheça os direitos ampliados pelo CDC e como proteger-se em relações de consumo.',
    image: 'https://images.pexels.com/photos/6077447/pexels-photo-6077447.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Civil',
  },
  {
    title: 'Como Proteger sua Empresa Legalmente',
    summary: 'Medidas essenciais de compliance e governança corporativa para evitar riscos jurídicos.',
    image: 'https://images.pexels.com/photos/8111357/pexels-photo-8111357.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Empresarial',
  },
  {
    title: 'Reforma Tributária: Impactos para PMEs',
    summary: 'Análise detalhada das mudanças fiscais e como sua empresa pode se preparar.',
    image: 'https://images.pexels.com/photos/7841468/pexels-photo-7841468.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Empresarial',
  },
  {
    title: 'Guarda Compartilhada: Direitos e Deveres',
    summary: 'Entenda como funciona a guarda compartilhada e os direitos de pais e filhos.',
    image: 'https://images.pexels.com/photos/1250452/pexels-photo-1250452.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Família',
  },
  {
    title: 'Defesa do Consumidor no E-commerce',
    summary: 'Seus direitos em compras online e como reclamar de produtos e serviços digitais.',
    image: 'https://images.pexels.com/photos/4968630/pexels-photo-4968630.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Civil',
  },
  {
    title: 'Crimes Cibernéticos: Como se Proteger',
    summary: 'Conheça os principais crimes digitais e as medidas de proteção necessárias.',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Penal',
  },
  {
    title: 'Rescisão Trabalhista: Seus Direitos',
    summary: 'Guia completo sobre verbas rescisórias, prazos e como proceder em caso de demissão.',
    image: 'https://images.pexels.com/photos/3758105/pexels-photo-3758105.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Trabalhista',
  },
  {
    title: 'Contratos Empresariais: Cláusulas Essenciais',
    summary: 'O que não pode faltar em um contrato comercial para garantir segurança jurídica.',
    image: 'https://images.pexels.com/photos/4427430/pexels-photo-4427430.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Empresarial',
  },
];

const categories = ['Todos', 'Civil', 'Trabalhista', 'Empresarial', 'Penal', 'Família'];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [visiblePosts, setVisiblePosts] = useState(6);

  const filteredPosts = selectedCategory === 'Todos'
    ? allPosts
    : allPosts.filter(post => post.category === selectedCategory);

  const displayedPosts = filteredPosts.slice(0, visiblePosts);
  const hasMore = visiblePosts < filteredPosts.length;

  const handleLoadMore = () => {
    setVisiblePosts(prev => prev + 3);
  };

  return (
    <section id="blog" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003B46] mb-4">
            Blog Jurídico
          </h2>
          <p className="text-[#003B46] text-lg">
            Artigos e notícias sobre o mundo jurídico
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setVisiblePosts(6);
              }}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-[#D4AF37] text-black font-semibold'
                  : 'bg-white text-[#003B46] border border-gray-300 hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedPosts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 text-xs font-semibold text-[#D4AF37] bg-[#D4AF37]/10 rounded-full mb-3">
                  {post.category}
                </span>
                <h3 className="text-xl font-bold text-[#003B46] mb-3">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.summary}
                </p>
                <button className="flex items-center text-[#D4AF37] font-semibold hover:text-[#003B46] transition-colors duration-300 group">
                  Ler mais
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" strokeWidth={1.5} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {hasMore && (
          <div className="text-center">
            <button
              onClick={handleLoadMore}
              className="bg-[#003B46] text-white px-8 py-3 rounded hover:bg-[#D4AF37] hover:text-black transition-all duration-300 font-semibold inline-flex items-center space-x-2"
            >
              <span>Carregar Mais Artigos</span>
              <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
