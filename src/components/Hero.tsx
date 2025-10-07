export default function Hero() {
  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/8111831/pexels-photo-8111831.jpeg?auto=compress&cs=tinysrgb&w=1920')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Excelência e Ética na Prática da Advocacia
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-8">
          Comprometidos com a Justiça e com o Sucesso de Cada Cliente
        </p>
        <a
          href="#contato"
          className="inline-block bg-[#D4AF37] text-black px-8 py-4 rounded text-lg font-semibold hover:bg-[#003B46] hover:text-white transition-all duration-300 hover:scale-105"
        >
          Entre em Contato
        </a>
      </div>
    </section>
  );
}
