import React, { useState, useEffect } from 'react';
import { Menu, X, Trophy, Activity, Phone, User, Flame, ChevronRight, Award, Compass } from 'lucide-react';

export const Navbar = ({ onOpenAthleteArea, onOpenCoachModal, currentProgress = 70 }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#hero' },
    { name: 'Desafios', href: '#desafios', badge: 'Kits 3D' },
    { name: 'Assessoria', href: '#servicos' },
    { name: 'Como Funciona', href: '#como-funciona' },
    { name: 'Mural da Fama', href: '#mural' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Calculadora', href: '#calculadora' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5 border-b border-gray-100' 
        : 'bg-white/90 backdrop-blur-sm py-3.5 border-b border-gray-100/50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo FAM RUN */}
        <a href="#hero" className="flex items-center gap-2.5 group flex-shrink-0">
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden shadow-sm group-hover:shadow-glow-green transition-all duration-300 bg-black flex items-center justify-center p-1 border border-brand-green/30">
            <img 
              src="/logo.jpg" 
              alt="FAM RUN Logo" 
              className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 leading-none">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-brand-black">
                FAM <span className="text-brand-green">RUN</span>
              </span>
              <span className="text-[9px] uppercase font-extrabold tracking-widest bg-black text-brand-green px-1 py-0.2 rounded">
                PRO
              </span>
            </div>
            <span className="text-[10px] font-semibold text-brand-muted tracking-tight mt-0.5">
              Assessoria & Desafios Virtuais
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-5 2xl:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-xs 2xl:text-sm font-semibold text-gray-700 hover:text-black transition-colors py-1 group flex items-center gap-1"
            >
              {link.name}
              {link.badge && (
                <span className="text-[9px] font-extrabold bg-brand-green/20 text-brand-dark px-1.5 py-0.2 rounded-full border border-brand-green/40">
                  {link.badge}
                </span>
              )}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-green transition-all duration-300 group-hover:w-full rounded-full" />
            </a>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Quick Athlete Badge */}
          <button
            onClick={onOpenAthleteArea}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 hover:border-brand-green hover:bg-brand-green/5 transition-all text-xs font-semibold text-gray-800 shadow-sm group"
            title="Clique para abrir sua Área do Atleta"
          >
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            <span>Meu Progresso:</span>
            <span className="font-bold text-brand-dark bg-brand-green/30 px-1.5 py-0.5 rounded text-[11px]">
              {currentProgress}%
            </span>
          </button>

          {/* Primary CTA Button */}
          <button
            onClick={onOpenAthleteArea}
            className="flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-brand-black font-extrabold px-5 py-2.5 rounded-xl shadow-md hover:shadow-glow-green-sm transition-all duration-300 transform active:scale-95 text-sm"
          >
            <User className="w-4 h-4 text-black" />
            <span>Área do Atleta</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenAthleteArea}
            className="sm:hidden flex items-center gap-1.5 bg-brand-green text-black font-bold text-xs px-3 py-2 rounded-lg shadow-sm"
          >
            <User className="w-3.5 h-3.5" />
            <span>Atleta</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-gray-700 hover:text-black hover:bg-gray-100 transition-colors focus:outline-none"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-white border-b border-gray-200 shadow-2xl p-6 transition-all animate-in slide-in-from-top duration-300 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-4">
            
            {/* Athlete Quick Status Bar */}
            <div 
              onClick={() => { setMobileMenuOpen(false); onOpenAthleteArea(); }}
              className="p-4 bg-brand-surface rounded-xl border border-brand-green/40 flex items-center justify-between cursor-pointer active:scale-98 transition-transform"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-green/20 text-brand-dark flex items-center justify-center font-bold">
                  <Trophy className="w-5 h-5 text-brand-dark" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Desafio Ativo</div>
                  <div className="text-sm font-bold text-black">50K Superação FAM RUN</div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm font-bold text-brand-dark bg-brand-green/30 px-2 py-1 rounded">
                {currentProgress}% <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Nav Links */}
            <div className="divide-y divide-gray-100">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 text-base font-semibold text-gray-800 hover:text-brand-green hover:pl-2 transition-all"
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="text-xs font-bold bg-brand-green/20 text-brand-dark px-2 py-0.5 rounded-full">
                      {link.badge}
                    </span>
                  )}
                </a>
              ))}
            </div>

            {/* Mobile Actions */}
            <div className="pt-2 flex flex-col gap-2.5">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenAthleteArea(); }}
                className="w-full flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-hover text-brand-black font-extrabold py-3 rounded-xl shadow-md text-sm"
              >
                <Flame className="w-4 h-4 text-black" />
                <span>Acessar Área do Atleta / Validar Treino</span>
              </button>

              <button
                onClick={() => { setMobileMenuOpen(false); onOpenCoachModal(); }}
                className="w-full flex items-center justify-center gap-2 bg-brand-black hover:bg-gray-800 text-white font-bold py-3 rounded-xl shadow-sm text-sm"
              >
                <Phone className="w-4 h-4 text-brand-green" />
                <span>Falar com Treinador via WhatsApp</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </header>
  );
};
