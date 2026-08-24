import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { X, Flame, Bike, Waves, Footprints, Upload, CheckCircle2, Trophy, Clock, MapPin, Sparkles, ShieldCheck } from 'lucide-react';

export const ValidateWorkoutModal = ({ isOpen, onClose, currentDistance, targetDistance, onWorkoutAdded }) => {
  if (!isOpen) return null;

  const [step, setStep] = useState(1); // 1: Modalidade, 2: Distância/Tempo, 3: Print/Upload, 4: Concluído
  const [sport, setSport] = useState('Corrida');
  const [distance, setDistance] = useState('5.0');
  const [durationMinutes, setDurationMinutes] = useState('28');
  const [selectedFile, setSelectedFile] = useState(null);
  const [isCompletedState, setIsCompletedState] = useState(false);

  const sports = [
    { name: 'Corrida', icon: <Flame className="w-5 h-5" />, desc: 'Rua ou Esteira' },
    { name: 'Ciclismo', icon: <Bike className="w-5 h-5" />, desc: 'Estrada ou MTB' },
    { name: 'Natação', icon: <Waves className="w-5 h-5" />, desc: 'Piscina ou Mar' },
    { name: 'Caminhada', icon: <Footprints className="w-5 h-5" />, desc: 'Livre ou Trilha' },
  ];

  const handleSimulateUpload = (e) => {
    e.preventDefault();
    const addedKm = parseFloat(distance) || 0;
    const newTotal = currentDistance + addedKm;
    const reached100 = newTotal >= targetDistance;

    if (reached100) {
      // Trigger full confetti celebration
      triggerConfetti();
      setIsCompletedState(true);
    }

    if (onWorkoutAdded) {
      onWorkoutAdded({
        sport,
        distance: addedKm,
        duration: durationMinutes,
        date: new Date().toLocaleDateString('pt-BR'),
        newTotal: Math.min(newTotal, targetDistance),
        reached100
      });
    }

    setStep(4);
  };

  const triggerConfetti = () => {
    const end = Date.now() + 3 * 1000;
    const colors = ['#00E65B', '#10B981', '#FFD700', '#FFFFFF', '#000000'];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-100 flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-brand-black text-white p-5 flex items-center justify-between border-b border-brand-green/30">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-brand-green/20 text-brand-green flex items-center justify-center">
              <Upload className="w-5 h-5 text-brand-green" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white">Validar Treino</h3>
              <p className="text-[11px] text-gray-400">Fluxo em 3 Cliques (Strava / Garmin)</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Dots */}
        {step < 4 && (
          <div className="bg-gray-50 px-6 py-2.5 border-b border-gray-100 flex items-center justify-between text-xs font-bold text-gray-600">
            <div className={`flex items-center gap-1.5 ${step >= 1 ? 'text-brand-dark' : 'text-gray-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                step >= 1 ? 'bg-brand-green text-black font-extrabold' : 'bg-gray-200'
              }`}>1</span>
              <span>Modalidade</span>
            </div>
            <div className="w-6 h-0.5 bg-gray-200" />
            <div className={`flex items-center gap-1.5 ${step >= 2 ? 'text-brand-dark' : 'text-gray-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                step >= 2 ? 'bg-brand-green text-black font-extrabold' : 'bg-gray-200'
              }`}>2</span>
              <span>Distância</span>
            </div>
            <div className="w-6 h-0.5 bg-gray-200" />
            <div className={`flex items-center gap-1.5 ${step >= 3 ? 'text-brand-dark' : 'text-gray-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                step >= 3 ? 'bg-brand-green text-black font-extrabold' : 'bg-gray-200'
              }`}>3</span>
              <span>Comprovante</span>
            </div>
          </div>
        )}

        {/* Modal Content */}
        <div className="p-6">
          
          {/* Step 1: Select Sport */}
          {step === 1 && (
            <div className="space-y-4">
              <label className="block text-sm font-extrabold text-brand-black uppercase tracking-wider">
                1. Selecione a Modalidade do Treino Realizado
              </label>
              
              <div className="grid grid-cols-2 gap-3">
                {sports.map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => setSport(s.name)}
                    className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center text-center transition-all ${
                      sport === s.name
                        ? 'border-brand-green bg-brand-surface ring-2 ring-brand-green/20 text-black font-extrabold shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white'
                    }`}
                  >
                    <div className={`p-2 rounded-xl mb-2 ${
                      sport === s.name ? 'bg-brand-green text-black' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {s.icon}
                    </div>
                    <span className="text-sm font-bold">{s.name}</span>
                    <span className="text-[11px] text-gray-500 font-medium">{s.desc}</span>
                  </button>
                ))}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full bg-brand-green hover:bg-brand-green-hover text-black font-extrabold py-3.5 rounded-xl shadow-md text-sm transition-all"
                >
                  Continuar para Distância &rarr;
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Distance and Duration */}
          {step === 2 && (
            <div className="space-y-4">
              <label className="block text-sm font-extrabold text-brand-black uppercase tracking-wider">
                2. Informe a Distância e o Tempo do Treino
              </label>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Distância (km)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      min="0.1"
                      value={distance}
                      onChange={(e) => setDistance(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 text-lg font-black focus:border-brand-green focus:outline-none"
                      placeholder="Ex: 5.0"
                    />
                    <span className="absolute right-3.5 top-3.5 text-xs font-bold text-gray-400">KM</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Duração (minutos)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="1"
                      value={durationMinutes}
                      onChange={(e) => setDurationMinutes(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 text-lg font-black focus:border-brand-green focus:outline-none"
                      placeholder="Ex: 28"
                    />
                    <span className="absolute right-3.5 top-3.5 text-xs font-bold text-gray-400">MIN</span>
                  </div>
                </div>
              </div>

              {/* Quick Distance Presets */}
              <div>
                <span className="text-xs font-semibold text-gray-500 block mb-1.5">Atalhos rápidos:</span>
                <div className="flex gap-2">
                  {['3.0', '5.0', '10.0', '15.0', '21.1'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDistance(preset)}
                      className="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-brand-green/20 text-xs font-bold text-gray-700 hover:text-black border border-gray-200"
                    >
                      +{preset} km
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-3 rounded-xl border border-gray-300 font-bold text-sm text-gray-700"
                >
                  Voltar
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="flex-1 bg-brand-green hover:bg-brand-green-hover text-black font-extrabold py-3.5 rounded-xl shadow-md text-sm transition-all"
                >
                  Continuar para Comprovante &rarr;
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Print Upload */}
          {step === 3 && (
            <form onSubmit={handleSimulateUpload} className="space-y-4">
              <label className="block text-sm font-extrabold text-brand-black uppercase tracking-wider">
                3. Anexe o Print do seu Treino (Strava / Garmin / Foto)
              </label>

              <div className="border-2 border-dashed border-gray-300 hover:border-brand-green rounded-2xl p-6 text-center bg-gray-50 hover:bg-brand-green/5 transition-all cursor-pointer">
                <Upload className="w-10 h-10 text-brand-green mx-auto mb-2" />
                <span className="text-sm font-bold text-gray-800 block mb-1">
                  Arraste o print ou clique para selecionar
                </span>
                <span className="text-xs text-gray-500 block mb-3">
                  JPG, PNG ou captura de tela do app de corrida
                </span>
                <div className="inline-flex items-center gap-1.5 bg-white border border-gray-200 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-green" />
                  <span>Exemplo: strava_corrida_5k.png anexado</span>
                </div>
              </div>

              <div className="p-3 bg-brand-surface rounded-xl border border-brand-green/30 text-xs text-gray-700 flex items-center justify-between">
                <div>
                  <span className="font-bold text-black block">{sport} • {distance} km em {durationMinutes} min</span>
                  <span className="text-gray-500">Soma automática na meta FAM RUN</span>
                </div>
                <span className="text-brand-dark font-extrabold bg-brand-green/20 px-2 py-1 rounded">
                  + {distance} km
                </span>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-3 rounded-xl border border-gray-300 font-bold text-sm text-gray-700"
                >
                  Voltar
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-brand-green hover:bg-brand-green-hover text-black font-extrabold py-3.5 rounded-xl shadow-md text-sm transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-black" />
                  <span>Validar e Somar Quilômetros</span>
                </button>
              </div>
            </form>
          )}

          {/* Step 4: Success & Celebration */}
          {step === 4 && (
            <div className="text-center py-6 space-y-4">
              {isCompletedState ? (
                <>
                  <div className="w-20 h-20 bg-brand-green text-black rounded-3xl flex items-center justify-center mx-auto shadow-glow-green animate-bounce">
                    <Trophy className="w-10 h-10 stroke-[2.5]" />
                  </div>
                  <div className="inline-block px-3 py-1 bg-black text-brand-green rounded-full text-xs font-black uppercase tracking-wider">
                    🎉 100% DA META ALCANÇADA!
                  </div>
                  <h4 className="text-2xl font-black text-black">
                    Medalha Desbloqueada!
                  </h4>
                  <p className="text-sm text-gray-600 max-w-sm mx-auto leading-relaxed">
                    Parabéns, Campeão! Você completou os <strong>{targetDistance} km</strong> do desafio. 
                    Seu kit oficial FAM RUN e sua medalha oficial 3D em alto-relevo já estão sendo preparados para envio!
                  </p>
                  
                  <div className="p-4 bg-brand-surface rounded-2xl border border-brand-green/40 text-left text-xs space-y-1">
                    <div className="flex items-center gap-2 font-bold text-brand-dark">
                      <ShieldCheck className="w-4 h-4 text-brand-green" />
                      <span>Status do Envio: Em Separação e Embalagem</span>
                    </div>
                    <p className="text-gray-500">
                      Você receberá o código de rastreamento dos Correios por e-mail e WhatsApp em até 24h.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 bg-brand-green/20 text-brand-dark rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-brand-green" />
                  </div>
                  <h4 className="text-xl font-extrabold text-black">Treino Validado com Sucesso!</h4>
                  <p className="text-sm text-gray-600 max-w-xs mx-auto">
                    Adicionamos <strong>+{distance} km</strong> à sua barra de progresso. Faltam poucos quilômetros para desbloquear sua medalha!
                  </p>
                </>
              )}

              <div className="pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full bg-brand-green hover:bg-brand-green-hover text-black font-extrabold py-3.5 rounded-xl shadow-md text-sm"
                >
                  Ver Meu Progresso Atualizado
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
