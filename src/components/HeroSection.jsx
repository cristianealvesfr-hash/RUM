import React from 'react';
import { Play, Flame, Trophy, Award, CheckCircle2, ArrowRight, ShieldCheck, Zap, Sparkles } from 'lucide-react';

export const HeroSection = ({ onExploreChallenges, onOpenAthleteArea, onOpenCoachModal }) => {
  return (
    <section id="hero" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-white">
      {/* Background Graphic Lines / Athletic Waves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-80 h-80 bg-brand-green/5 rounded-full blur-2xl" />
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
        
        {/* Athletic speed slash lines */}
        <div className="absolute right-10 top-20 w-72 h-1 bg-gradient-to-r from-transparent via-brand-green/30 to-transparent rotate-[-25deg] hidden lg:block" />
        <div className="absolute right-24 top-28 w-96 h-1.5 bg-gradient-to-r from-transparent via-brand-green/20 to-transparent rotate-[-25deg] hidden lg:block" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Top Micro-Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black text-white text-xs sm:text-sm font-semibold mb-6 shadow-sm border border-brand-green/30">
              <span className="w-2 h-2 rounded-full bg-brand-green animate-ping" />
              <span className="text-brand-green font-bold uppercase tracking-wider text-[11px]">FAM RUN 2026</span>
              <span className="text-gray-300">| Atendimento em Todo o Brasil</span>
            </div>

            {/* Main Headline (Nike Run Club Energy) */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-black tracking-tight leading-[1.1] mb-6">
              SUPERE SEUS LIMITES. <br />
              <span className="relative inline-block mt-1">
                <span className="relative z-10 text-brand-black">CONQUISTE SUAS</span>
                <span className="relative z-10 text-brand-black ml-2 px-2 bg-brand-green inline-block transform -skew-x-6 shadow-sm">
                  MEDALHAS.
                </span>
              </span>
            </h1>

            {/* Subheadline (Inclusive for all ages and sports levels) */}
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 font-normal leading-relaxed mb-8 max-w-2xl">
              Do primeiro passo na caminhada aos <strong className="text-black font-semibold">42km da maratona</strong>, 
              do pedal de fim de semana às travessias de natação. A <strong className="text-black font-semibold">FAM RUN</strong> conecta 
              assessoria esportiva personalizada a desafios virtuais para você treinar com propósito, superar suas metas e conquistar <strong className="text-black font-semibold">medalhas oficiais de colecionador</strong> entregues na sua casa.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <a
                href="#desafios"
                className="inline-flex items-center justify-center gap-3 bg-brand-green hover:bg-brand-green-hover text-brand-black font-extrabold text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-glow-green transition-all duration-300 transform active:scale-95 group text-center"
              >
                <Flame className="w-5 h-5 text-black group-hover:scale-110 transition-transform" />
                <span>Encontre Seu Desafio</span>
                <ArrowRight className="w-5 h-5 text-black group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenCoachModal}
                className="inline-flex items-center justify-center gap-2.5 bg-gray-50 hover:bg-gray-100 text-brand-black border-2 border-gray-200 hover:border-black font-bold text-base px-7 py-4 rounded-xl transition-all duration-200 text-center"
              >
                <span>Conhecer Assessoria</span>
              </button>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-6 border-t border-gray-200/80 w-full grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm font-semibold text-gray-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-green flex-shrink-0" />
                <span>Atendimento em Todo o Brasil</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-brand-green flex-shrink-0" />
                <span>Medalhas 3D em Metal Fundido</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <Zap className="w-5 h-5 text-brand-green flex-shrink-0" />
                <span>Integração Strava & Garmin</span>
              </div>
            </div>

          </div>

          {/* Right Column: Athletic Dynamic Visual Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Visual Card Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-black border-4 border-white aspect-[4/5] sm:aspect-[4/4.5] group">
                <img 
                  src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1000&q=80" 
                  alt="Atleta Correndo com Determinação" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                
                {/* Athletic Logo Stamp on top right */}
                <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md p-2 rounded-xl border border-brand-green/40 shadow-lg flex items-center gap-2">
                  <img src="/logo.jpg" alt="Logo FR" className="w-7 h-7 object-contain" />
                  <span className="text-white text-xs font-bold tracking-wider">OFFICIAL CHALLENGE</span>
                </div>

                {/* Bottom Overlay Card with Challenge Live Data */}
                <div className="absolute bottom-4 left-4 right-4 p-4 sm:p-5 rounded-2xl bg-white/95 backdrop-blur-md text-brand-black shadow-xl border border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-green animate-pulse" />
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Desafio em Destaque</span>
                    </div>
                    <span className="text-xs font-extrabold text-brand-dark bg-brand-green/30 px-2 py-0.5 rounded-full">
                      50K Superação
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between mb-2">
                    <span className="font-extrabold text-lg text-black">Progresso do Desafio</span>
                    <span className="text-sm font-bold text-gray-900">35 km / 50 km (70%)</span>
                  </div>

                  {/* Dynamic Progress Bar */}
                  <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden p-0.5">
                    <div 
                      className="bg-brand-green h-full rounded-full transition-all duration-1000 shadow-sm"
                      style={{ width: '70%' }}
                    />
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
                    <span className="flex items-center gap-1 font-medium">
                      <ShieldCheck className="w-4 h-4 text-brand-green" /> Medalha Reservada
                    </span>
                    <button 
                      onClick={onOpenAthleteArea}
                      className="font-bold text-black hover:text-brand-green transition-colors underline flex items-center gap-1"
                    >
                      Validar Treino &rarr;
                    </button>
                  </div>
                </div>

              </div>

              {/* Floating Social Proof Pill Left */}
              <div className="absolute -left-6 top-1/4 bg-white p-3.5 rounded-2xl shadow-xl border border-gray-100 hidden sm:flex items-center gap-3 animate-float">
                <div className="w-10 h-10 rounded-xl bg-brand-green text-black flex items-center justify-center font-extrabold shadow-sm">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-500">Comunidade Ativa</div>
                  <div className="text-sm font-extrabold text-black">+2.400 Atletas Conectados</div>
                </div>
              </div>

              {/* Floating Delivery Tag Right */}
              <div className="absolute -right-4 bottom-28 bg-black text-white p-3 rounded-2xl shadow-xl border border-brand-green/40 hidden sm:flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-brand-green/20 text-brand-green flex items-center justify-center font-bold">
                  🇧🇷
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-gray-400 font-medium">Frete Seguro</div>
                  <div className="text-xs font-bold text-brand-green">Envio para Todo Brasil</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
