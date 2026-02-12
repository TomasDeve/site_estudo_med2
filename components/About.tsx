import React from 'react';
import { Award, BookOpen, Clock } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop" 
                alt="Dr. Ricardo Silva" 
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative background element */}
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-slate-100 rounded-2xl -z-10 hidden md:block"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary-100 rounded-full blur-3xl -z-10"></div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">
              Sobre o Dr. Ricardo Silva
            </h2>
            <h3 className="text-primary-600 font-medium text-lg mb-6">
              Compromisso com sua saúde integral
            </h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Com mais de 15 anos de experiência, o Dr. Ricardo dedica-se a entender o paciente como um todo. Formado pela USP com especialização em Cardiologia e pós-graduação em Nutrologia, ele combina a precisão da ciência com a empatia do cuidado humano.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Acredita que a verdadeira medicina não trata apenas doenças, mas cultiva a saúde. Seu consultório é um espaço de acolhimento onde cada detalhe é pensado para o seu bem-estar.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary-50 rounded-lg text-primary-600">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Excelência</h4>
                  <p className="text-sm text-slate-500">Membro da Sociedade Brasileira de Cardiologia</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary-50 rounded-lg text-primary-600">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Atualização</h4>
                  <p className="text-sm text-slate-500">Constante participação em congressos internacionais</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;