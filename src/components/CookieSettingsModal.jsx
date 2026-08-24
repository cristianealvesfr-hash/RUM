import React, { useState } from 'react';
import { X, ShieldCheck, Check, Lock, BarChart3, Target, Info } from 'lucide-react';

export const CookieSettingsModal = ({ isOpen, onClose, onSavePreferences, initialPreferences }) => {
  if (!isOpen) return null;

  const [preferences, setPreferences] = useState(initialPreferences || {
    essential: true, // Always true
    analytics: true,
    marketing: false
  });

  const handleToggle = (key) => {
    if (key === 'essential') return; // Cannot toggle essential
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    onSavePreferences(preferences);
    onClose();
  };

  const handleAcceptAll = () => {
    const all = { essential: true, analytics: true, marketing: true };
    onSavePreferences(all);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-xl w-full overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-brand-black text-white p-5 sm:p-6 flex items-center justify-between border-b border-brand-green/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-green text-black flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white">Preferências de Cookies & LGPD</h3>
              <p className="text-xs text-gray-400">FAM RUN • Conformidade com a Lei nº 13.709/2018</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body / Categories */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Respeitamos a sua privacidade. Você pode escolher quais categorias de cookies deseja autorizar durante sua navegação na plataforma da FAM RUN.
          </p>

          {/* 1. Cookies Essenciais */}
          <div className="p-4 rounded-2xl border-2 border-gray-200 bg-gray-50 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-gray-200 text-gray-700 mt-0.5">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-black">Cookies Estritamente Necessários</span>
                  <span className="text-[10px] font-extrabold uppercase bg-brand-black text-white px-2 py-0.5 rounded">
                    Sempre Ativos
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Essenciais para o carregamento seguro da página, navegação na Área do Atleta, inscrição em desafios e validação de atividades esportivas.
                </p>
              </div>
            </div>

            <div className="relative inline-flex items-center cursor-not-allowed opacity-70">
              <input type="checkbox" checked={true} disabled className="sr-only peer" />
              <div className="w-11 h-6 bg-brand-green rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-black after:rounded-full after:h-5 after:w-5 after:transition-all" />
            </div>
          </div>

          {/* 2. Cookies de Análise e Desempenho */}
          <div className="p-4 rounded-2xl border-2 border-gray-200 bg-white hover:border-brand-green/40 transition-colors flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-brand-green/10 text-brand-dark mt-0.5">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-black">Desempenho & Estatísticas</span>
                  <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                    Opcional
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Nos ajudam a entender como os atletas interagem com os desafios, tempo de carregamento de treinos e melhorias contínuas de usabilidade.
                </p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
              <input
                type="checkbox"
                checked={preferences.analytics}
                onChange={() => handleToggle('analytics')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-green peer-checked:after:bg-black" />
            </label>
          </div>

          {/* 3. Cookies de Marketing & Redes */}
          <div className="p-4 rounded-2xl border-2 border-gray-200 bg-white hover:border-brand-green/40 transition-colors flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-brand-green/10 text-brand-dark mt-0.5">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-black">Marketing & Publicidade Direcionada</span>
                  <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                    Opcional
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Utilizados para exibir novidades de novos lotes de desafios, medalhas e eventos esportivos de acordo com o seu perfil.
                </p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
              <input
                type="checkbox"
                checked={preferences.marketing}
                onChange={() => handleToggle('marketing')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-green peer-checked:after:bg-black" />
            </label>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleAcceptAll}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-black hover:bg-gray-800 text-white font-bold text-xs transition-colors"
          >
            Aceitar Todos
          </button>

          <div className="flex gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-gray-300 font-bold text-xs text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-brand-green hover:bg-brand-green-hover text-black font-extrabold text-xs shadow-md transition-all"
            >
              Salvar Preferências
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
