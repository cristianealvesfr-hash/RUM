import React from 'react';
import { Smartphone, Activity, Award, CheckCircle2, ArrowRight, UploadCloud, MapPin, Zap } from 'lucide-react';

export const HowItWorksSection = ({ onOpenAthleteArea }) => {
  const steps = [
    {
      step: '01',
      title: 'Escolha seu Desafio',
      desc: 'Selecione sua modalidade (Corrida, Bike, Natação ou Caminhada) e a distância que deseja superar.',
      icon: <Award className="w-7 h-7 text-brand-green" />
    },
    {
      step: '02',
      title: 'Treine Onde e Quando Quiser',
      desc: 'Registre suas atividades no Strava, Garmin, Apple Watch, Polar ou até foto da esteira.',
      icon: <Activity className="w-7 h-7 text-brand-green" />
    },
    {
      step: '03',
      title: 'Valide em 3 Cliques',
      desc: 'Envie o print da sua atividade no site. Sua barra de progresso enche até atingir os 100%.',
      icon: <UploadCloud className="w-7 h-7 text-brand-green" />
    },
    {
      step: '04',
      title: 'Receba a Medalha em Casa',
      desc: 'Medalha oficial 3D em alto-relevo e kit exclusivo enviados via Correios com código de rastreio.',
      icon: <MapPin className="w-7 h-7 text-brand-green" />
    }
  ];

  const appLogos = ['Strava', 'Garmin Connect', 'Nike Run Club', 'Polar Flow', 'Apple Fitness', 'Coros'];

  return (
    <section id="como-funciona" className="py-20 bg-brand-black text-white relative overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-green/10 text-brand-green text-xs font-bold uppercase tracking-wider mb-4 border border-brand-green/30">
            <Zap className="w-4 h-4 text-brand-green" />
            <span>Processo 100% Descomplicado</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Como Funciona a Validação dos Desafios
          </h2>

          <p className="text-base sm:text-lg text-gray-400">
            Simplicidade máxima inspirada nas melhores plataformas de endurance do mundo. Sem burocracia.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((item, index) => (
            <div
              key={item.step}
              className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10 hover:border-brand-green/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-brand-green/20 transition-colors">
                    {item.icon}
                  </div>
                  <span className="text-2xl font-black text-white/30 group-hover:text-brand-green transition-colors">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-white mb-2 group-hover:text-brand-green transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-1.5 text-xs text-brand-green font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Passo validado</span>
              </div>
            </div>
          ))}
        </div>

        {/* Integration Bar */}
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Smartphone className="w-6 h-6 text-brand-green flex-shrink-0" />
            <div className="text-left">
              <span className="text-xs text-gray-400 font-bold uppercase block">Compatível com qualquer app:</span>
              <div className="flex flex-wrap items-center gap-2.5 mt-1">
                {appLogos.map((app, idx) => (
                  <span key={idx} className="text-xs font-bold bg-white/10 px-2.5 py-1 rounded-md text-gray-200">
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={onOpenAthleteArea}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-hover text-black font-extrabold text-sm px-6 py-3 rounded-xl shadow-glow-green-sm transition-all"
          >
            <span>Testar Validação na Área do Atleta</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
