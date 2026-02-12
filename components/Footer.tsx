import React from 'react';
import { Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center font-serif font-bold shadow-lg">
                DR
              </div>
              <span className="font-serif font-bold text-xl">Dr. Ricardo Silva</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Medicina focada em longevidade e bem-estar. Cuidando de você de forma integral para uma vida mais saudável e plena.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#home" className="hover:text-primary-400 transition-colors">Início</a></li>
              <li><a href="#about" className="hover:text-primary-400 transition-colors">Sobre o Dr. Ricardo</a></li>
              <li><a href="#services" className="hover:text-primary-400 transition-colors">Tratamentos</a></li>
              <li><a href="#testimonials" className="hover:text-primary-400 transition-colors">Depoimentos</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-lg mb-6">Legal</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Política de Cookies</a></li>
              <li><span className="text-slate-600">CRM/SP 123.456</span></li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-bold text-lg mb-6">Emergências?</h4>
            <p className="text-slate-400 text-sm mb-4">
              Para urgências médicas, dirija-se imediatamente ao pronto-socorro mais próximo.
            </p>
            <p className="text-slate-500 text-xs">
              Este site obedece às normas do Conselho Federal de Medicina.
            </p>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Dr. Ricardo Silva. Todos os direitos reservados.</p>
          <p>Desenvolvido com excelência.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;