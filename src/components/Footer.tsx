import { Scale, Facebook, Instagram, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Scale className="w-8 h-8 text-[#D4AF37]" strokeWidth={1.5} />
              <span className="text-xl font-bold">Advocacia & Justiça</span>
            </div>
            <p className="text-gray-400 text-sm">
              Excelência jurídica com ética e compromisso
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-[#D4AF37] mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#areas" className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300">
                  Áreas de Atuação
                </a>
              </li>
              <li>
                <a href="#equipe" className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300">
                  Equipe
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-[#D4AF37] mb-4">Contato</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>(11) 3456-7890</li>
              <li>(11) 98765-4321</li>
              <li>contato@advocaciajustica.com.br</li>
              <li>Av. Paulista, 1234 - São Paulo/SP</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-[#D4AF37] mb-4">Redes Sociais</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-[#D4AF37] hover:text-white transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-[#D4AF37] hover:text-white transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-[#D4AF37] hover:text-white transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-[#D4AF37] hover:text-white transition-colors duration-300"
                aria-label="E-mail"
              >
                <Mail className="w-6 h-6" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            {currentYear} Advocacia & Justiça. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
