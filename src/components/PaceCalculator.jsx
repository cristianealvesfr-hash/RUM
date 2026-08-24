import React, { useState } from 'react';
import { Calculator, Gauge, Flame, Clock, Sparkles, CheckCircle2 } from 'lucide-react';

export const PaceCalculator = () => {
  const [distanceKm, setDistanceKm] = useState('10.0');
  const [hours, setHours] = useState('0');
  const [minutes, setMinutes] = useState('50');
  const [seconds, setSeconds] = useState('0');

  const presetDistances = [
    { label: '5K', km: '5.0' },
    { label: '10K', km: '10.0' },
    { label: '21.1K (Meia)', km: '21.1' },
    { label: '42.2K (Maratona)', km: '42.2' },
  ];

  // Calculate Pace (min:sec per km)
  const totalSeconds = (parseInt(hours) || 0) * 3600 + (parseInt(minutes) || 0) * 60 + (parseInt(seconds) || 0);
  const dist = parseFloat(distanceKm) || 1;
  const paceSecondsTotal = totalSeconds > 0 && dist > 0 ? totalSeconds / dist : 0;

  const paceMinutes = Math.floor(paceSecondsTotal / 60);
  const paceSeconds = Math.round(paceSecondsTotal % 60);

  // Speed in km/h
  const speedKmh = totalSeconds > 0 && dist > 0 ? ((dist / totalSeconds) * 3600).toFixed(1) : '0.0';

  const formatDoubleDigit = (val) => (val < 10 ? `0${val}` : `${val}`);

  return (
    <section id="calculadora" className="py-20 bg-brand-surface relative overflow-hidden border-t border-gray-200/80">
      
      {/* Graphic background lines */}
      <div className="absolute inset-0 bg-speed-lines opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-green/20 text-brand-dark text-xs font-extrabold uppercase tracking-wider mb-3 border border-brand-green/30">
            <Calculator className="w-4 h-4 text-brand-dark" />
            <span>Ferramenta do Atleta</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-black tracking-tight mb-3">
            Calculadora de Ritmo & Pace
          </h2>

          <p className="text-sm sm:text-base text-gray-600">
            Calcule o ritmo ideal para seus treinos e planeje sua estratégia para os desafios da FAM RUN.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 shadow-sport-card border border-gray-200">
          
          {/* Distance Selectors */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
              1. Selecione ou Digite a Distância (km)
            </label>
            
            <div className="flex flex-wrap gap-2 mb-3">
              {presetDistances.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setDistanceKm(preset.km)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    distanceKm === preset.km
                      ? 'bg-brand-black text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="relative">
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={distanceKm}
                onChange={(e) => setDistanceKm(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-base font-bold focus:border-brand-green focus:outline-none"
                placeholder="Ou digite a distância personalizada em km"
              />
              <span className="absolute right-4 top-3.5 text-xs font-bold text-gray-400">KM</span>
            </div>
          </div>

          {/* Time Inputs (Hours, Minutes, Seconds) */}
          <div className="mb-8">
            <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
              2. Tempo Desejado ou Realizado
            </label>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <span className="text-[11px] text-gray-500 font-semibold block mb-1">Horas</span>
                <input
                  type="number"
                  min="0"
                  max="23"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-center font-bold text-base focus:border-brand-green focus:outline-none"
                />
              </div>

              <div>
                <span className="text-[11px] text-gray-500 font-semibold block mb-1">Minutos</span>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={minutes}
                  onChange={(e) => setMinutes(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-center font-bold text-base focus:border-brand-green focus:outline-none"
                />
              </div>

              <div>
                <span className="text-[11px] text-gray-500 font-semibold block mb-1">Segundos</span>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={seconds}
                  onChange={(e) => setSeconds(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-center font-bold text-base focus:border-brand-green focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Results Showcase Box */}
          <div className="p-6 bg-brand-black text-white rounded-2xl border border-brand-green/30 flex flex-col sm:flex-row items-center justify-around gap-6 text-center">
            
            <div>
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block mb-1">
                Seu Ritmo (Pace Médio)
              </span>
              <div className="text-4xl sm:text-5xl font-black text-brand-green">
                {paceMinutes}'{formatDoubleDigit(paceSeconds)}"
                <span className="text-sm text-gray-400 font-semibold ml-1.5">/km</span>
              </div>
            </div>

            <div className="w-full h-px sm:w-px sm:h-12 bg-white/20" />

            <div>
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block mb-1">
                Velocidade Média
              </span>
              <div className="text-3xl sm:text-4xl font-black text-white">
                {speedKmh}
                <span className="text-sm text-gray-400 font-semibold ml-1.5">km/h</span>
              </div>
            </div>

          </div>

          {/* Practical Tip */}
          <div className="mt-4 text-xs text-gray-600 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
            <span>
              Dica FAM RUN: Para bater seu RP nos desafios de 50km, mantenha 80% dos treinos em ritmo conversacional leve e 20% em ritmo de prova.
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
