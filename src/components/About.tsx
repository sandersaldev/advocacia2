export default function About() {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-[#003B46] mb-6">
              Sobre o Escritório
            </h2>
            <p className="text-[#003B46] mb-4 leading-relaxed">
              Com mais de duas décadas de experiência, nosso escritório é reconhecido pela excelência na prestação de serviços jurídicos. Construímos nossa reputação baseada em valores sólidos: ética, transparência e compromisso com resultados.
            </p>
            <p className="text-[#003B46] mb-4 leading-relaxed">
              Nossa equipe é formada por profissionais altamente qualificados, com especialização nas mais diversas áreas do direito. Trabalhamos com dedicação para oferecer soluções jurídicas personalizadas, sempre priorizando os interesses de nossos clientes.
            </p>
            <p className="text-[#003B46] leading-relaxed">
              Acreditamos que o sucesso de nossos clientes é o nosso sucesso. Por isso, atuamos com estratégia, conhecimento técnico e uma visão humanizada do direito.
            </p>
          </div>

          <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
            <img
              src="https://images.pexels.com/photos/5668481/pexels-photo-5668481.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Escritório de Advocacia"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
