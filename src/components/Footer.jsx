import React from 'react';
import { MessageCircle, ShieldCheck, Truck, CreditCard, Award, ArrowUp, Heart, Share2 } from 'lucide-react';

export const Footer = ({ onOpenLegalModal, onOpenCookieSettings }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-black text-white border-t border-brand-green/20 relative overflow-hidden">
      
      {/* Top Banner Accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-brand-green via-emerald-400 to-brand-green" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand and Mission */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-black p-1 border border-brand-green/40 flex items-center justify-center shadow-glow-green-sm">
                <img src="/logo.jpg" alt="FAM RUN" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-extrabold text-2xl tracking-tight text-white">
                  FAM <span className="text-brand-green">RUN</span>
                </span>
                <span className="text-[11px] block font-semibold text-gray-400">
                  Assessoria Esportiva & Desafios Virtuais
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-md">
              Inspiramos pessoas de todas as idades a superarem limites e conquistarem suas medalhas. 
              Tecnologia de ponta, comunidade ativa e assessoria técnica personalizada para você ir mais longe.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/a_famrun?igsi=YmxxcHUzeGh5cWU5"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-brand-green hover:text-black flex items-center justify-center text-gray-300 transition-colors shadow-sm"
                aria-label="Instagram Oficial FAM RUN"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://wa.me/5531995486043?text=Ol%C3%A1%2C%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20a%20FAM%20RUN%20em%20Contagem%20MG!"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl overflow-hidden shadow-sm hover:scale-110 transition-transform"
                aria-label="WhatsApp Oficial FAM RUN"
              >
                <img src="/whatsapp.jpg" alt="WhatsApp" className="w-full h-full object-cover" />
              </a>
            </div>
          </div>

          {/* Col 2: Desafios Virtuais Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-extrabold text-sm uppercase tracking-wider text-brand-green">
              Desafios Virtuais
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
              <li><a href="#desafios" className="hover:text-white transition-colors">Desafio 50K Superação</a></li>
              <li><a href="#desafios" className="hover:text-white transition-colors">Pedal Sem Limites 250K</a></li>
              <li><a href="#desafios" className="hover:text-white transition-colors">Aquathlon & Águas Abertas</a></li>
              <li><a href="#desafios" className="hover:text-white transition-colors">Meia Maratona 21K Finisher</a></li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('rules')}
                  className="hover:text-brand-green transition-colors text-left font-medium"
                >
                  Regulamento dos Desafios
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Políticas Legais & LGPD */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-extrabold text-sm uppercase tracking-wider text-brand-green">
              Políticas & LGPD
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('terms')}
                  className="hover:text-white transition-colors text-left"
                >
                  Termos de Serviço & Uso
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('privacy')}
                  className="hover:text-white transition-colors text-left"
                >
                  Política de Privacidade (LGPD)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('cookies')}
                  className="hover:text-white transition-colors text-left"
                >
                  Política de Cookies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('children')}
                  className="hover:text-white transition-colors text-left"
                >
                  Privacidade de Menores
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="text-brand-green hover:underline font-bold text-left block"
                >
                  Preferências de Cookies
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4 text-center sm:text-left">
          <div>
            <span>© 2026 FAM RUN Assessoria Esportiva & Eventos Virtuais LTDA</span>
            <span className="mx-2 hidden sm:inline">•</span>
            <span className="block sm:inline font-semibold text-gray-400">CNPJ: 32.811.201/0001-65</span>
            <span className="mx-2 hidden sm:inline">•</span>
            <span className="block sm:inline">Todos os direitos reservados.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-gray-400 hover:text-brand-green transition-colors font-bold"
            >
              <span>Voltar ao topo</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
