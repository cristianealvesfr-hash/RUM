import React from 'react';
import { Flame, Trophy, Award, CheckCircle2, Upload, Calendar, ArrowRight, ShieldCheck, Clock, MapPin, Sparkles, Zap, ChevronRight } from 'lucide-react';

export const AthleteAreaSection = ({
  currentDistance,
  targetDistance,
  workoutHistory,
  onOpenValidationModal,
  onExploreMoreChallenges
}) => {
  const percentage = Math.min(Math.round((currentDistance / targetDistance) * 100), 100);
  const remainingKm = Math.max((targetDistance - currentDistance), 0).toFixed(1);
  const isCompleted = percentage >= 100;

  return (
    <section id="area-atleta" className="py-20 bg-white relative overflow-hidden">
      
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-brand-green/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-green/20 text-brand-dark text-xs font-extrabold uppercase tracking-wider mb-3 border border-brand-green/30">
              <Zap className="w-4 h-4 text-brand-dark" />
              <span>Painel do Atleta • Gamificação Strava Vibes</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-black tracking-tight">
              Sua Área de Conquistas
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-1">
              Acompanhe sua barra de evolução em tempo real, valide treinos e desbloqueie sua medalha.
            </p>
          </div>

          {/* Big Action Button */}
          <button
            onClick={onOpenValidationModal}
            className="inline-flex items-center justify-center gap-3 bg-brand-green hover:bg-brand-green-hover text-brand-black font-black text-base px-8 py-4 rounded-2xl shadow-lg hover:shadow-glow-green transition-all duration-300 transform active:scale-95 group"
          >
            <Upload className="w-5 h-5 text-black group-hover:-translate-y-0.5 transition-transform" />
            <span>VALIDAR TREINO (3 CLIQUES)</span>
          </button>
        </div>

        {/* Gamified Athlete Dashboard Card */}
        <div className="bg-brand-surface rounded-3xl border-2 border-brand-green/30 p-6 sm:p-8 lg:p-10 shadow-sport-card relative overflow-hidden">
          
          {/* Top Athlete Profile Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-gray-200/80 gap-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                  alt="Atleta FAM RUN"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border-2 border-brand-green shadow-md"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-brand-green rounded-full border-2 border-white flex items-center justify-center">
                  <CheckCircle2 className="w-3.5 h-3.5 text-black stroke-[3]" />
                </div>
              </div>
              
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-lg sm:text-xl text-black">Juliana Mendes</h3>
                  <span className="text-[10px] font-extrabold uppercase bg-black text-brand-green px-2 py-0.5 rounded-full">
                    Atleta PRO
                  </span>
                </div>
                <div className="text-xs text-gray-500 font-medium">
                  ID: #FR-8842 • São Paulo - SP • Membro desde 2024
                </div>
              </div>
            </div>

            {/* Status Pills */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold bg-white text-gray-700 px-3 py-1.5 rounded-xl border border-gray-200 shadow-sm flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-green" /> Inscrição Confirmada
              </span>
              <span className={`text-xs font-extrabold px-3 py-1.5 rounded-xl shadow-sm flex items-center gap-1.5 ${
                isCompleted 
                  ? 'bg-brand-green text-black' 
                  : 'bg-black text-white'
              }`}>
                <Trophy className={`w-4 h-4 ${isCompleted ? 'text-black' : 'text-brand-green'}`} />
                {isCompleted ? 'Medalha Desbloqueada!' : 'Em Andamento'}
              </span>
            </div>
          </div>

          {/* Active Challenge Progress Section */}
          <div className="my-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
              <div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                  Desafio Ativo no Mês
                </span>
                <h4 className="text-xl sm:text-2xl font-black text-brand-black">
                  Desafio Virtual 50K Superação FAM RUN
                </h4>
              </div>

              <div className="text-left md:text-right">
                <span className="text-xs text-gray-500 font-semibold block">Progresso da Meta:</span>
                <span className="text-2xl sm:text-3xl font-black text-brand-black">
                  {currentDistance.toFixed(1)} km <span className="text-sm text-gray-500 font-bold">/ {targetDistance} km</span>
                </span>
              </div>
            </div>

            {/* Giant Green Animated Progress Bar */}
            <div className="relative w-full bg-gray-200 h-6 sm:h-7 rounded-2xl overflow-hidden p-1 shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-brand-green via-emerald-400 to-brand-green rounded-xl transition-all duration-700 shadow-glow-green-sm flex items-center justify-end pr-3"
                style={{ width: `${Math.max(percentage, 5)}%` }}
              >
                <span className="text-[11px] font-black text-black tracking-wider drop-shadow-sm">
                  {percentage}%
                </span>
              </div>
            </div>

            {/* Status Footer */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs font-semibold text-gray-600 mt-3 gap-2">
              <span>
                {isCompleted ? (
                  <strong className="text-brand-dark flex items-center gap-1">
                    🎉 Parabéns! Meta de {targetDistance}km 100% atingida. Seu kit oficial está em rota de envio.
                  </strong>
                ) : (
                  <span>
                    Faltam apenas <strong className="text-black font-extrabold">{remainingKm} km</strong> para desbloquear a sua medalha oficial 3D de colecionador!
                  </span>
                )}
              </span>

              <span className="text-gray-500">
                Atualizado via Strava/Garmin em tempo real
              </span>
            </div>
          </div>

          {/* Activity History Feed & Unlocked Medal Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-gray-200/80">
            
            {/* Left: Recent Activity Feed */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between mb-4">
                <h5 className="font-extrabold text-sm uppercase tracking-wider text-brand-black flex items-center gap-2">
                  <Flame className="w-4 h-4 text-brand-green" /> Treinos Validados Neste Desafio
                </h5>
                <span className="text-xs text-gray-500 font-semibold">{workoutHistory.length} treinos registrados</span>
              </div>

              <div className="space-y-2.5">
                {workoutHistory.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-white rounded-2xl border border-gray-200 flex items-center justify-between shadow-sm hover:border-brand-green/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-brand-green/10 text-brand-dark flex items-center justify-center font-bold">
                        <Flame className="w-5 h-5 text-brand-dark" />
                      </div>
                      <div>
                        <div className="font-extrabold text-sm text-black">{item.sport} • {item.distance} km</div>
                        <div className="text-[11px] text-gray-500 font-medium flex items-center gap-2">
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.duration} min</span>
                          <span>•</span>
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {item.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold bg-brand-green/20 text-brand-dark px-2.5 py-1 rounded-lg flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-green" /> Validado
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Unlocked Kit / Medal Showcase */}
            <div className="lg:col-span-4">
              <div className="bg-white p-5 rounded-2xl border border-gray-200 flex flex-col justify-between h-full shadow-sm text-center">
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">
                    Sua Conquista Oficial
                  </span>
                  <h6 className="font-extrabold text-sm text-black mb-3">
                    Medalha 3D Zamak 85g
                  </h6>

                  <div className="relative w-28 h-28 mx-auto rounded-2xl overflow-hidden shadow-md bg-black mb-3 border-2 border-brand-green/40">
                    <img
                      src="https://images.unsplash.com/photo-1618517351616-38fb9c5210c6?auto=format&fit=crop&w=300&q=80"
                      alt="Medalha Oficial"
                      className="w-full h-full object-cover"
                    />
                    {isCompleted && (
                      <div className="absolute inset-0 bg-brand-green/20 flex items-center justify-center">
                        <span className="bg-black/90 text-brand-green text-[10px] font-extrabold px-2 py-1 rounded">
                          LIBERADA
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <button
                    onClick={onOpenValidationModal}
                    className="w-full bg-brand-black hover:bg-gray-800 text-white text-xs font-bold py-2.5 rounded-xl transition-colors mb-2"
                  >
                    + Validar Novo Treino
                  </button>
                  <button
                    onClick={onExploreMoreChallenges}
                    className="text-[11px] text-gray-500 hover:text-black font-semibold underline"
                  >
                    Explorar outros desafios disponíveis
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
