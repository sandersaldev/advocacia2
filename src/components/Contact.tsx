import { Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contato" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#003B46] mb-4">
            Entre em Contato
          </h2>
          <p className="text-[#003B46] text-lg">
            Estamos prontos para atendê-lo
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[#003B46] font-semibold mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#D4AF37] transition-colors duration-300"
                />
              </div>

              <div>
                <label className="block text-[#003B46] font-semibold mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#D4AF37] transition-colors duration-300"
                />
              </div>

              <div>
                <label className="block text-[#003B46] font-semibold mb-2">
                  Assunto
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#D4AF37] transition-colors duration-300"
                />
              </div>

              <div>
                <label className="block text-[#003B46] font-semibold mb-2">
                  Mensagem
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#D4AF37] transition-colors duration-300"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#D4AF37] text-black py-3 rounded font-semibold hover:bg-[#003B46] hover:text-white transition-all duration-300"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 text-[#D4AF37] mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="text-xl font-bold text-[#003B46] mb-2">Telefone</h3>
                <p className="text-gray-600">(11) 3456-7890</p>
                <p className="text-gray-600">(11) 98765-4321</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Mail className="w-6 h-6 text-[#D4AF37] mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="text-xl font-bold text-[#003B46] mb-2">E-mail</h3>
                <p className="text-gray-600">contato@advocaciajustica.com.br</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-[#D4AF37] mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="text-xl font-bold text-[#003B46] mb-2">Endereço</h3>
                <p className="text-gray-600">
                  Av. Paulista, 1234 - Conjunto 567<br />
                  Bela Vista, São Paulo - SP<br />
                  CEP 01310-100
                </p>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden shadow-lg h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1976359447544!2d-46.656559!3d-23.561414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Localização do escritório"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
