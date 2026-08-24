import React, { useState } from 'react';
import { faqData } from '../data/testimonialsData';
import { HelpCircle, ChevronDown, MessageSquare } from 'lucide-react';

export const FAQSection = ({ onOpenCoachModal }) => {
  const [openIndex, setOpenIndex] = useState(0); // first item open by default

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-green/20 text-brand-dark text-xs font-extrabold uppercase tracking-wider mb-3 border border-brand-green/30">
            <HelpCircle className="w-4 h-4 text-brand-dark" />
            <span>Tire Suas Dúvidas</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-black tracking-tight mb-3">
            Perguntas Frequentes
          </h2>

          <p className="text-sm sm:text-base text-gray-600">
            Tudo o que você precisa saber sobre validação de treinos, envio das medalhas e assessoria esportiva.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-gray-200 overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-5 text-left bg-brand-surface hover:bg-gray-100 flex items-center justify-between gap-4 font-extrabold text-base text-brand-black transition-colors"
                >
                  <span>{faq.question}</span>
                  <div className={`w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-brand-green text-black' : 'text-gray-500'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="p-5 bg-white text-sm text-gray-700 leading-relaxed border-t border-gray-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Additional Help Callout */}
        <div className="mt-12 p-6 bg-brand-surface rounded-2xl border border-brand-green/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-extrabold text-base text-black">Ainda com alguma dúvida específica?</h4>
            <p className="text-xs text-gray-600 mt-0.5">
              Nosso time de atendimento e treinadores estão prontos para ajudar no WhatsApp.
            </p>
          </div>

          <button
            onClick={onOpenCoachModal}
            className="inline-flex items-center gap-2.5 bg-brand-black hover:bg-gray-800 text-white text-xs font-bold px-5 py-3 rounded-xl shadow-sm flex-shrink-0"
          >
            <img src="/whatsapp.jpg" alt="WhatsApp" className="w-4 h-4 rounded-full object-cover" />
            <span>Falar no WhatsApp</span>
          </button>
        </div>

      </div>
    </section>
  );
};
