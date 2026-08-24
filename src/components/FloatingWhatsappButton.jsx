import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Sparkles } from 'lucide-react';

export const FloatingWhatsappButton = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip callout 3 seconds after page loads to draw immediate attention
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const whatsappNumber = '5531995486043';
  const defaultMessage = encodeURIComponent(
    'Olá! Gostaria de informações sobre os Desafios Virtuais e Assessoria Esportiva da FAM RUN!'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-auto select-none group">
      
      {/* Speech Bubble / Attention Tooltip */}
      {showTooltip && (
        <div className="mb-3 max-w-[260px] sm:max-w-xs bg-white text-gray-800 p-3.5 rounded-2xl shadow-2xl border-2 border-[#25D366] relative animate-bounce duration-1000 flex items-start gap-2.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="absolute -top-2 -left-2 w-5 h-5 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs hover:bg-black transition-colors"
            title="Fechar aviso"
          >
            <X className="w-3 h-3" />
          </button>
          
          <div className="w-8 h-8 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center flex-shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4 text-[#20bd5a]" />
          </div>

          <div className="text-xs leading-snug">
            <span className="font-extrabold text-black block mb-0.5">
              💬 Fale Conosco Agora!
            </span>
            <p className="text-gray-600 font-medium">
              Dúvidas sobre inscrições, medalhas ou treinos? Resposta rápida no WhatsApp!
            </p>
          </div>
        </div>
      )}

      {/* Main Floating Animated Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="relative flex items-center justify-center w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#25D366] hover:bg-[#20bd5a] shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 group-hover:rotate-6"
        aria-label="Atendimento via WhatsApp FAM RUN"
      >
        {/* Animated Ripple Pulse Aura (Outer Rings) */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75 duration-1000" />
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 animate-pulse" />

        {/* Online Status Notification Badge */}
        <span className="absolute top-0 right-0 w-4.5 h-4.5 bg-red-500 border-2 border-white rounded-full flex items-center justify-center text-[10px] font-black text-white shadow-sm z-10 animate-bounce">
          1
        </span>

        {/* Official WhatsApp Logo Image */}
        <img
          src="/whatsapp.jpg"
          alt="WhatsApp FAM RUN"
          className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover shadow-md transition-transform duration-300 group-hover:scale-105"
        />
      </a>
    </div>
  );
};
