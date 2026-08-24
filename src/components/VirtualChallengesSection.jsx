import React, { useState } from 'react';
import { challengesData } from '../data/challengesData';
import { Trophy, Award, Truck, Sparkles, Flame, Eye, ArrowRight, CheckCircle2, Shield } from 'lucide-react';

export const VirtualChallengesSection = ({ onSelectChallenge }) => {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [activeViews, setActiveViews] = useState({}); // { challengeId: 'medal' | 'shirt' | 'cover' }

  const categories = [
    { id: 'todos', label: 'Todos os Desafios' },
    { id: 'corrida', label: '🏃 Corrida & Caminhada' },
    { id: 'ciclismo', label: '🚴 Ciclismo & MTB' },
    { id: 'natacao', label: '🏊 Natação & Águas Abertas' },
  ];

  const filteredChallenges = activeCategory === 'todos' 
    ? challengesData 
    : challengesData.filter(c => c.type === activeCategory);

  const handleToggleView = (challengeId, viewType) => {
    setActiveViews(prev => ({ ...prev, [challengeId]: viewType }));
  };

  return (
    <section id="desafios" className="py-20 bg-brand-surface relative overflow-hidden border-t border-gray-200/60">
      
      {/* Subtle athletic background elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-green/20 text-brand-dark text-xs font-bold uppercase tracking-wider mb-4 border border-brand-green/40">
            <Trophy className="w-4 h-4 text-brand-dark" />
            <span>Desafios Virtuais Oficiais • Edição 2026</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black tracking-tight mb-4">
            Escolha seu Desafio. <br />
            <span className="gradient-text-green">Receba a Medalha no seu Peito.</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600">
            Treine no seu ritmo, em qualquer lugar do Brasil. Registre seus treinos no Strava ou relógio GPS 
            e receba uma medalha oficial de <strong className="text-black">metal fundido em alto-relevo 3D</strong> com acabamento de colecionador.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-brand-black text-white shadow-md ring-2 ring-brand-green'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredChallenges.map((challenge) => {
            const currentView = activeViews[challenge.id] || 'medal';
            const displayImage = currentView === 'shirt' 
              ? challenge.images.shirt 
              : currentView === 'cover' 
                ? challenge.images.cover 
                : challenge.images.medal;

            const popularKit = challenge.kits.find(k => k.isPopular) || challenge.kits[0];

            return (
              <div
                key={challenge.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sport-card hover:shadow-sport-hover transition-all duration-300 border border-gray-100 flex flex-col group"
              >
                {/* Card Top / Digital Unboxing Media Preview */}
                <div className="relative aspect-[4/3] bg-black overflow-hidden perspective-1000">
                  <img
                    src={displayImage}
                    alt={challenge.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 transform-style-3d filter brightness-95 group-hover:brightness-105"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                    <span className="text-[11px] font-extrabold uppercase bg-brand-green text-black px-2.5 py-1 rounded-full shadow-md">
                      {challenge.status}
                    </span>
                    <span className="text-[10px] font-bold bg-black/80 backdrop-blur-md text-white px-2.5 py-1 rounded-full border border-white/20 flex items-center gap-1">
                      <Truck className="w-3 h-3 text-brand-green" /> Envio Brasil
                    </span>
                  </div>

                  {/* Digital Unboxing Switcher Tabs */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-1.5 bg-black/70 backdrop-blur-md p-1 rounded-xl border border-white/10 z-10">
                    <button
                      type="button"
                      onClick={() => handleToggleView(challenge.id, 'medal')}
                      className={`flex-1 text-center text-xs py-1 px-2 rounded-lg font-bold transition-all ${
                        currentView === 'medal' 
                          ? 'bg-brand-green text-black shadow-sm' 
                          : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      🏅 Medalha 3D
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleView(challenge.id, 'shirt')}
                      className={`flex-1 text-center text-xs py-1 px-2 rounded-lg font-bold transition-all ${
                        currentView === 'shirt' 
                          ? 'bg-brand-green text-black shadow-sm' 
                          : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      👕 Camiseta Tech
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleView(challenge.id, 'cover')}
                      className={`flex-1 text-center text-xs py-1 px-2 rounded-lg font-bold transition-all ${
                        currentView === 'cover' 
                          ? 'bg-brand-green text-black shadow-sm' 
                          : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      📸 Ação
                    </button>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Category & Period */}
                    <div className="flex items-center justify-between text-xs text-gray-500 font-semibold mb-2">
                      <span className="text-brand-dark uppercase tracking-wider font-bold">
                        {challenge.category}
                      </span>
                      <span>{challenge.period}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-extrabold text-brand-black group-hover:text-brand-dark transition-colors line-clamp-1 mb-2">
                      {challenge.title}
                    </h3>

                    {/* Subtitle */}
                    <p className="text-xs text-gray-600 leading-relaxed mb-4 line-clamp-2">
                      {challenge.subtitle}
                    </p>

                    {/* Medal Specs Box */}
                    <div className="p-3 bg-brand-surface rounded-xl border border-gray-200/80 mb-4 text-xs">
                      <div className="font-extrabold text-brand-black flex items-center gap-1 mb-1">
                        <Award className="w-3.5 h-3.5 text-brand-green" />
                        <span>{challenge.medalSpecs.material}</span>
                      </div>
                      <p className="text-gray-500 text-[11px] leading-tight">
                        {challenge.medalSpecs.finish} • Tam: {challenge.medalSpecs.diameter}
                      </p>
                    </div>

                    {/* Distance Badges */}
                    <div className="mb-4">
                      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">
                        Metas Disponíveis (Acumulativo):
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {challenge.distances.map((dist) => (
                          <span
                            key={dist}
                            className="text-xs font-extrabold bg-gray-100 text-gray-800 px-2.5 py-1 rounded-lg border border-gray-200"
                          >
                            {dist}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing & CTA */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-gray-500 font-medium block">Kits a partir de</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-brand-black">
                          R$ {popularKit.price.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectChallenge(challenge)}
                      className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-brand-black font-extrabold text-sm px-5 py-3 rounded-xl shadow-md hover:shadow-glow-green-sm transition-all duration-200 transform active:scale-95"
                    >
                      <span>Garantir Vaga</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-14 p-6 bg-white rounded-3xl border-2 border-brand-green/30 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="w-14 h-14 rounded-2xl bg-brand-green/20 text-brand-dark flex items-center justify-center flex-shrink-0">
              <Shield className="w-8 h-8 text-brand-dark" />
            </div>
            <div>
              <h4 className="text-lg font-extrabold text-brand-black">Garantia Total de Entrega FAM RUN</h4>
              <p className="text-sm text-gray-600">
                Seus treinos são validados pelo nosso time técnico e sua medalha é despachada com código de rastreamento oficial.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <a
              href="#como-funciona"
              className="w-full md:w-auto text-center px-6 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-brand-black font-bold text-sm transition-colors"
            >
              Como Funciona a Validação
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
