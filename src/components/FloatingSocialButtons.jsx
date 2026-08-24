import React, { useState, useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';

export const FloatingSocialButtons = () => {
  const [showWhatsappTooltip, setShowWhatsappTooltip] = useState(false);
  const [showInstaTooltip, setShowInstaTooltip] = useState(false);

  useEffect(() => {
    // Show WhatsApp tooltip callout 2.5 seconds after page loads
    const timer1 = setTimeout(() => {
      setShowWhatsappTooltip(true);
    }, 2500);

    // Show Instagram tooltip briefly on hover or after 5 seconds
    const timer2 = setTimeout(() => {
      setShowInstaTooltip(true);
    }, 5000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const whatsappNumber = '5531995486043';
  const defaultMessage = encodeURIComponent(
    'Olá! Gostaria de informações sobre os Desafios Virtuais e Assessoria Esportiva da FAM RUN!'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;
  const instagramUrl = 'https://www.instagram.com/a_famrun?igsi=YmxxcHUzeGh5cWU5';

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3.5 pointer-events-auto select-none">
      
      {/* 1. INSTAGRAM FLOATING BUTTON */}
      <div className="relative flex flex-col items-end group">
        
        {/* Instagram Tooltip */}
        {showInstaTooltip && (
          <div className="mb-2 max-w-[240px] bg-gradient-to-r from-purple-600 via-pink-600 to-rose-500 text-white p-3 rounded-2xl shadow-2xl relative animate-bounce duration-1000 flex items-start gap-2 border border-white/20">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowInstaTooltip(false);
              }}
              className="absolute -top-2 -left-2 w-5 h-5 bg-black text-white rounded-full flex items-center justify-center text-xs hover:scale-110 transition-transform"
              title="Fechar aviso"
            >
              <X className="w-3 h-3" />
            </button>
            <div className="text-xs leading-tight">
              <span className="font-extrabold block mb-0.5">📸 Instagram @a_famrun</span>
              <p className="text-white/90 text-[11px] font-medium">
                Siga nossos atletas, bastidores e novidades diárias!
              </p>
            </div>
          </div>
        )}

        {/* Animated Instagram Button */}
        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 group-hover:-rotate-6 p-0.5 overflow-hidden"
          aria-label="Instagram Oficial FAM RUN"
        >
          {/* Animated Glow Aura */}
          <span className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 animate-ping opacity-60 duration-1000" />
          <span className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 animate-pulse opacity-40" />

          {/* Official Instagram Icon */}
          <img
            src="/instagram.png"
            alt="Instagram FAM RUN"
            className="relative z-10 w-full h-full rounded-xl object-cover shadow-md transition-transform duration-300 group-hover:scale-105"
          />
        </a>
      </div>

      {/* 2. WHATSAPP FLOATING BUTTON */}
      <div className="relative flex flex-col items-end group">
        
        {/* WhatsApp Tooltip */}
        {showWhatsappTooltip && (
          <div className="mb-2 max-w-[260px] sm:max-w-xs bg-white text-gray-800 p-3.5 rounded-2xl shadow-2xl border-2 border-[#25D366] relative animate-bounce duration-1000 flex items-start gap-2.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowWhatsappTooltip(false);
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

        {/* Animated WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="relative flex items-center justify-center w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#25D366] hover:bg-[#20bd5a] shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 group-hover:rotate-6"
          aria-label="Atendimento via WhatsApp FAM RUN"
        >
          {/* Animated Ripple Pulse Aura */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75 duration-1000" />
          <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 animate-pulse" />

          {/* Online Notification Badge */}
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

    </div>
  );
};
