import React, { useState } from 'react';
import { servicesData } from '../data/servicesData';
import { Flame, Bike, Waves, Dumbbell, Trophy, Check, ArrowRight, Star, Sparkles, MessageCircle, ShieldCheck } from 'lucide-react';

export const ServicesSection = ({ onSelectServicePlan }) => {
  const [activeServiceId, setActiveServiceId] = useState(servicesData[0].id);

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Flame': return <Flame className="w-6 h-6 text-brand-green" />;
      case 'Bike': return <Bike className="w-6 h-6 text-brand-green" />;
      case 'Waves': return <Waves className="w-6 h-6 text-brand-green" />;
      case 'Dumbbell': return <Dumbbell className="w-6 h-6 text-brand-green" />;
      case 'Trophy': return <Trophy className="w-6 h-6 text-brand-green" />;
      default: return <Flame className="w-6 h-6 text-brand-green" />;
    }
  };

  const selectedService = servicesData.find(s => s.id === activeServiceId) || servicesData[0];

  return (
    <section id="servicos" className="py-20 bg-white relative overflow-hidden">
      
      {/* Background Graphic Lines */}
      <div className="absolute inset-0 bg-speed-lines pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black text-white text-xs font-bold uppercase tracking-wider mb-4 border border-brand-green/30">
            <Sparkles className="w-4 h-4 text-brand-green" />
            <span>Assessoria Esportiva de Alta Precisão</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black tracking-tight mb-4">
            Treine com Método. <br />
            <span className="text-brand-dark bg-brand-green/20 px-2 py-0.5 rounded-lg">Evolua Sem Lesões.</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600">
            Planilhas individualizadas no aplicativo, ajustes contínuos de carga e suporte direto com treinadores credenciados para você alcançar sua melhor versão.
          </p>
        </div>

        {/* Interactive Services Navigation Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {servicesData.map((service) => {
            const isActive = service.id === activeServiceId;
            return (
              <button
                key={service.id}
                onClick={() => setActiveServiceId(service.id)}
                className={`p-4 rounded-2xl border-2 text-left transition-all duration-200 flex flex-col justify-between ${
                  isActive
                    ? 'border-brand-green bg-brand-black text-white shadow-lg ring-2 ring-brand-green/20'
                    : 'border-gray-200 hover:border-gray-300 bg-white text-gray-800'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                  isActive ? 'bg-white/10' : 'bg-gray-100'
                }`}>
                  {getIcon(service.iconName)}
                </div>
                <div>
                  <div className="font-extrabold text-sm leading-snug line-clamp-1">{service.title}</div>
                  <div className={`text-[11px] font-semibold mt-0.5 line-clamp-1 ${
                    isActive ? 'text-brand-green' : 'text-gray-500'
                  }`}>
                    {service.category}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Service Detailed Showcase */}
        <div className="bg-brand-surface rounded-3xl border border-gray-200/80 p-6 sm:p-10 shadow-sport-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Col: Photo & Action Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] bg-black shadow-lg relative group">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-xs font-extrabold text-brand-green uppercase tracking-wider block mb-1">
                    {selectedService.category}
                  </span>
                  <div className="text-xl font-extrabold text-white">
                    {selectedService.tagline}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col: Description, Features & Plans */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1 rounded-lg bg-brand-green/20">
                    {getIcon(selectedService.iconName)}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-black">
                    {selectedService.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
                  {selectedService.description}
                </p>

                {/* Target Audience Box */}
                <div className="p-4 bg-white rounded-2xl border border-gray-200 mb-6">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-brand-dark block mb-1">
                    Para quem é indicado:
                  </span>
                  <p className="text-xs sm:text-sm text-gray-600 font-medium">
                    {selectedService.targetAudience}
                  </p>
                </div>

                {/* Highlights List */}
                <div className="space-y-2.5 mb-8">
                  {selectedService.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-800 font-semibold">
                      <div className="w-5 h-5 rounded-full bg-brand-green/20 text-brand-dark flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing Cards & CTA */}
              <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block mb-1">
                    Planos Disponíveis
                  </span>
                  <div className="flex flex-wrap items-baseline gap-3">
                    {selectedService.plans.map((p, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <span className="text-xs text-gray-600 font-semibold">{p.name}:</span>
                        <span className="font-extrabold text-black text-base sm:text-lg">{p.price}</span>
                        {p.badge && (
                          <span className="text-[10px] bg-brand-green text-black font-extrabold px-1.5 py-0.2 rounded">
                            {p.badge}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onSelectServicePlan(selectedService)}
                  className="inline-flex items-center justify-center gap-2.5 bg-brand-green hover:bg-brand-green-hover text-black font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-md hover:shadow-glow-green-sm transition-all duration-200 transform active:scale-95 flex-shrink-0"
                >
                  <img src="/whatsapp.jpg" alt="WhatsApp" className="w-4 h-4 rounded-full object-cover" />
                  <span>Quero Esta Assessoria</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
