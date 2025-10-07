import { Scale, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Áreas de Atuação', href: '#areas' },
    { name: 'Equipe', href: '#equipe' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2">
            <Scale className="w-8 h-8 text-[#D4AF37]" strokeWidth={1.5} />
            <span className="text-white text-xl font-bold">Advocacia & Justiça</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-white hover:text-[#D4AF37] transition-colors duration-300"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contato"
              className="bg-[#D4AF37] text-black px-6 py-2 rounded hover:bg-[#003B46] hover:text-white transition-all duration-300"
            >
              Fale Conosco
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X className="w-6 h-6" strokeWidth={1.5} /> : <Menu className="w-6 h-6" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black/95">
          <div className="px-4 py-6 space-y-4">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block text-white hover:text-[#D4AF37] transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contato"
              className="block bg-[#D4AF37] text-black px-6 py-2 rounded text-center hover:bg-[#003B46] hover:text-white transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              Fale Conosco
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
