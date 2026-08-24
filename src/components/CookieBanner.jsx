import React, { useState, useEffect } from 'react';
import { ChevronRight, ShieldCheck } from 'lucide-react';

export const CookieBanner = ({ onOpenSettings, onOpenLegalModal }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const savedConsent = localStorage.getItem('famrun_cookie_consent');
    if (!savedConsent) {
      // Delay display slightly for smooth entrance
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const preferences = { essential: true, analytics: true, marketing: true, timestamp: new Date().toISOString() };
    localStorage.setItem('famrun_cookie_consent', JSON.stringify(preferences));
    setIsVisible(false);
  };

  const handleRejectNonEssential = () => {
    const preferences = { essential: true, analytics: false, marketing: false, timestamp: new Date().toISOString() };
    localStorage.setItem('famrun_cookie_consent', JSON.stringify(preferences));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black text-white border-t border-white/10 shadow-2xl animate-in slide-in-from-bottom duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          
          {/* Left: Brand & Notice Text */}
          <div className="flex flex-col sm:flex-row items-start gap-4 flex-1">
            
            {/* Logo Stamp */}
            <div className="flex items-center gap-2.5 flex-shrink-0 pt-0.5">
              <div className="w-9 h-9 rounded-xl bg-black p-0.5 border border-brand-green/40 overflow-hidden flex items-center justify-center">
                <img src="/logo.jpg" alt="FAM RUN" className="w-full h-full object-contain" />
              </div>
              <span className="font-black text-base tracking-tight text-white sm:hidden">
                FAM <span className="text-brand-green">RUN</span>
              </span>
            </div>

            {/* Description Text */}
            <div className="space-y-1.5 text-xs sm:text-sm text-gray-300 leading-relaxed max-w-4xl">
              <div className="font-extrabold text-white text-sm sm:text-base mb-1">
                Este website utiliza cookies
              </div>
              <p>
                Utilizamos cookies essenciais para o funcionamento do nosso site e da Área do Atleta. 
                Também definimos cookies adicionais para melhorar a sua experiência, para análise e desempenho 
                do site e para fins de comunicação esportiva direcionada. Estes cookies adicionais só serão definidos 
                se clicar em <strong className="text-white">"Aceitar tudo"</strong>. Para mais informações ou para alterar 
                suas preferências a qualquer momento, consulte a nossa{' '}
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('cookies')}
                  className="text-brand-green hover:underline font-bold inline"
                >
                  Política de Cookies
                </button>{' '}
                e{' '}
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('privacy')}
                  className="text-brand-green hover:underline font-bold inline"
                >
                  Política de Privacidade (LGPD)
                </button>.
              </p>

              <div>
                <button
                  type="button"
                  onClick={onOpenSettings}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-brand-green hover:text-brand-green-hover transition-colors pt-1"
                >
                  <span>Mostrar detalhes</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* Right: Actions Buttons (Strava Inspired) */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto flex-shrink-0">
            
            {/* Primary: Accept All */}
            <button
              type="button"
              onClick={handleAcceptAll}
              className="px-6 py-3 rounded-xl bg-white hover:bg-gray-100 text-black font-extrabold text-xs sm:text-sm transition-all shadow-md active:scale-95 text-center min-w-[140px]"
            >
              Aceitar tudo
            </button>

            {/* Secondary: Customize */}
            <button
              type="button"
              onClick={onOpenSettings}
              className="px-5 py-3 rounded-xl bg-transparent hover:bg-white/10 text-white font-extrabold text-xs sm:text-sm border border-white/30 hover:border-white transition-all flex items-center justify-center gap-1.5 min-w-[140px]"
            >
              <span>Personalizar</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Tertiary: Reject Non-Essential */}
            <button
              type="button"
              onClick={handleRejectNonEssential}
              className="px-5 py-3 rounded-xl bg-transparent hover:bg-white/10 text-gray-300 hover:text-white font-semibold text-xs sm:text-sm border border-white/20 transition-all text-center min-w-[160px]"
            >
              Rejeitar não essenciais
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};
