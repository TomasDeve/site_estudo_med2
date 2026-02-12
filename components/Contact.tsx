import React, { useState } from 'react';
import Button from './Button';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      // Reset after 3 seconds
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          {/* Contact Info Side */}
          <div className="lg:w-2/5 p-10 md:p-14 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary-600 rounded-full blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-20"></div>

            <div className="relative z-10">
              <h3 className="text-2xl font-serif font-bold mb-6">Informações de Contato</h3>
              <p className="text-slate-300 mb-10 leading-relaxed">
                Estamos prontos para atender você com a excelência que sua saúde merece. Agende uma visita.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-primary-400 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold mb-1">Localização</h4>
                    <p className="text-slate-300 text-sm">Av. Paulista, 1000 - Sala 142<br />Bela Vista, São Paulo - SP</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="text-primary-400 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold mb-1">Telefone / WhatsApp</h4>
                    <p className="text-slate-300 text-sm">(11) 99999-8888</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="text-primary-400 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold mb-1">Email</h4>
                    <p className="text-slate-300 text-sm">contato@drricardosilva.com.br</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="text-primary-400 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold mb-1">Horário de Atendimento</h4>
                    <p className="text-slate-300 text-sm">Seg - Sex: 08h às 19h</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-10 md:p-14 bg-white lg:bg-slate-50">
            <h3 className="text-2xl font-serif font-bold text-slate-800 mb-2">Solicite um Agendamento</h3>
            <p className="text-slate-500 mb-8">Preencha o formulário abaixo e entraremos em contato em breve.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-700">Nome Completo</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="Seu nome"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-slate-700">Telefone</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  placeholder="seu@email.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-700">Mensagem (Opcional)</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Como podemos ajudar?"
                ></textarea>
              </div>

              <Button 
                type="submit" 
                className="w-full" 
                disabled={formStatus === 'submitting' || formStatus === 'success'}
                icon={formStatus === 'success' ? <CheckCircle /> : <Send />}
              >
                {formStatus === 'submitting' ? 'Enviando...' : formStatus === 'success' ? 'Enviado com Sucesso!' : 'Enviar Solicitação'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;