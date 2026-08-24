import React, { useState } from 'react';
import { X, MessageCircle, Check, Phone, User, Flame, Dumbbell, Sparkles } from 'lucide-react';

export const CoachModal = ({ isOpen, onClose, selectedService }) => {
  if (!isOpen) return null;

  const [sportGoal, setSportGoal] = useState(selectedService ? selectedService.title : 'Assessoria de corrida');
  const [currentLevel, setCurrentLevel] = useState('Iniciante');
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleOpenWhatsappDirect = () => {
    let msg = `Olá, equipe FAM RUN! Gostaria de mais informações sobre a Assessoria Esportiva em Contagem MG (${sportGoal}). Meu nível atual é ${currentLevel}.`;
    if (name) msg += ` Meu nome é ${name}.`;
    if (whatsapp) msg += ` Meu contato é ${whatsapp}.`;
    
    const text = encodeURIComponent(msg);
    window.open(`https://wa.me/5531995486043?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-100 flex flex-col">
        
        {/* Header */}
        <div className="bg-brand-black text-white p-5 flex items-center justify-between border-b border-brand-green/30">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-green text-black flex items-center justify-center font-bold">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">Fale com um Treinador</h3>
              <p className="text-[11px] text-gray-400">Assessoria Personalizada FAM RUN</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full overflow-hidden mx-auto shadow-md border-2 border-brand-green p-0.5">
                <img src="/whatsapp.jpg" alt="WhatsApp" className="w-full h-full object-cover rounded-full" />
              </div>
              <h4 className="text-xl font-extrabold text-black">Tudo Pronto!</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Clique no botão abaixo para abrir a conversa no WhatsApp oficial da FAM RUN com seu treinador.
              </p>
              
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleOpenWhatsappDirect}
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2.5 shadow-lg transition-all"
                >
                  <img src="/whatsapp.jpg" alt="WhatsApp" className="w-5 h-5 rounded-full object-cover" />
                  <span>Abrir WhatsApp (31 99548-6043)</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Qual seu objetivo esportivo?</label>
                <select
                  value={sportGoal}
                  onChange={(e) => setSportGoal(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold focus:border-brand-green focus:outline-none bg-white"
                >
                  <optgroup label="🏃 Assessoria & Treinamento">
                    <option value="Assessoria de corrida">Assessoria de corrida</option>
                    <option value="Assessoria de ciclismo">Assessoria de ciclismo</option>
                    <option value="Assessoria de natação">Assessoria de natação</option>
                    <option value="Treinamento de força">Treinamento de força</option>
                    <option value="Preparação física">Preparação física</option>
                    <option value="Treinamento personalizado">Treinamento personalizado</option>
                    <option value="Prescrição e acompanhamento de treinos">Prescrição e acompanhamento de treinos</option>
                  </optgroup>
                  <optgroup label="🏆 Desafios Virtuais & Eventos">
                    <option value="Desafios virtuais de corrida e caminhada">Desafios virtuais de corrida e caminhada</option>
                    <option value="Desafios virtuais de ciclismo">Desafios virtuais de ciclismo</option>
                    <option value="Desafios virtuais de natação">Desafios virtuais de natação</option>
                    <option value="Organização de desafios esportivos">Organização de desafios esportivos</option>
                    <option value="Comercialização de inscrições para desafios">Comercialização de inscrições para desafios</option>
                  </optgroup>
                  <optgroup label="📦 Kits, Medalhas & Comunidade">
                    <option value="Kits esportivos personalizados">Kits esportivos personalizados</option>
                    <option value="Camisetas e medalhas dos desafios">Camisetas e medalhas dos desafios</option>
                    <option value="Comunidade e acompanhamento online de atletas">Comunidade e acompanhamento online de atletas</option>
                    <option value="Validação de atividades e resultados dos desafios">Validação de atividades e resultados dos desafios</option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Seu nível atual:</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Iniciante', 'Intermediário', 'Avançado'].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setCurrentLevel(lvl)}
                      className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                        currentLevel === lvl
                          ? 'border-brand-green bg-brand-green/20 text-brand-dark'
                          : 'border-gray-200 text-gray-600 bg-white'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Seu Nome</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nome e Sobrenome"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-brand-green focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Seu WhatsApp (com DDD)</label>
                <input
                  type="text"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="(31) 99999-9999"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-brand-green focus:outline-none"
                />
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="submit"
                  className="w-full bg-brand-green hover:bg-brand-green-hover text-black font-extrabold py-3.5 rounded-xl shadow-md text-sm transition-all"
                >
                  Solicitar Avaliação com Treinador
                </button>

                <button
                  type="button"
                  onClick={handleOpenWhatsappDirect}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <img src="/whatsapp.jpg" alt="WhatsApp" className="w-4 h-4 rounded-full object-cover" />
                  <span>Ou abra o WhatsApp agora</span>
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
