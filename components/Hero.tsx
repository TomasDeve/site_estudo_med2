import React from 'react';
import { CalendarCheck, ArrowRight } from 'lucide-react';
import Button from './Button';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2864&auto=format&fit=crop" 
          alt="Consultório Médico Moderno" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 bg-primary-600/30 border border-primary-500/50 rounded-full text-primary-200 text-sm font-semibold mb-6 backdrop-blur-sm">
              Dr. Ricardo Silva • CRM/SP 123.456
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
              Sua saúde merece um olhar <span className="text-primary-400">integrativo</span> e humano.
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 leading-relaxed max-w-xl">
              Unimos o melhor da medicina tradicional com abordagens modernas para promover longevidade, bem-estar e performance em todas as fases da sua vida.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="primary" 
                size="lg" 
                icon={<CalendarCheck size={20} />}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Agendar Consulta
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                icon={<ArrowRight size={20} />}
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Conhecer Tratamentos
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-12 flex items-center gap-8 text-slate-300 text-sm"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary-500"></div>
              <span>Atendimento Personalizado</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary-500"></div>
              <span>Tecnologia de Ponta</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;