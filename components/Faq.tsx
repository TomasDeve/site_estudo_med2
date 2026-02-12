import React, { useState } from 'react';
import { FAQS } from '../constants';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">
              Dúvidas Frequentes
            </h2>
            <p className="text-slate-600 mb-8">
              Confira as respostas para as perguntas mais comuns de nossos pacientes. Se ainda tiver dúvidas, nossa equipe está pronta para ajudar.
            </p>
            <a href="#contact" className="text-primary-600 font-bold hover:underline">
              Fale com nossa equipe &rarr;
            </a>
          </div>

          <div className="lg:w-2/3 space-y-4">
            {FAQS.map((faq, index) => (
              <div 
                key={faq.id} 
                className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-primary-200 transition-colors"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-bold text-slate-800 text-lg">{faq.question}</span>
                  <div className={`p-1 rounded-full ${openIndex === index ? 'bg-primary-100 text-primary-600' : 'bg-slate-100 text-slate-500'}`}>
                    {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;