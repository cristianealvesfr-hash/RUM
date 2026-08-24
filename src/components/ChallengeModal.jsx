import React, { useState } from 'react';
import { X, Check, Truck, ShieldCheck, Trophy, Sparkles, Flame, ArrowRight, MapPin, QrCode } from 'lucide-react';

export const ChallengeModal = ({ challenge, isOpen, onClose, onRegisterSuccess }) => {
  if (!isOpen || !challenge) return null;

  const [selectedDistance, setSelectedDistance] = useState(challenge.distances[0] || '50 km');
  const [selectedKit, setSelectedKit] = useState(challenge.kits[1] || challenge.kits[0]); // default to Medal kit
  const [shirtSize, setShirtSize] = useState('M');
  const [step, setStep] = useState(1); // 1: Configuração do Kit, 2: Dados e WhatsApp, 3: Sucesso

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Contagem - MG',
    address: ''
  });

  const totalAmount = selectedKit.price;

  const handleFinalizeOnWhatsApp = () => {
    // Generate formatted WhatsApp message
    let message = `🏃 *INSCRIÇÃO OFICIAL - FAM RUN*\n\n`;
    message += `🏆 *Desafio:* ${challenge.title}\n`;
    message += `🎯 *Meta de Distância:* ${selectedDistance}\n`;
    message += `📦 *Kit Escolhido:* ${selectedKit.name} (R$ ${selectedKit.price.toFixed(2)})\n`;
    if (selectedKit.id === 'kit-premium' || selectedKit.id === 'kit-21k-premium') {
      message += `👕 *Tamanho da Camiseta:* ${shirtSize}\n`;
    }
    if (formData.name) {
      message += `👤 *Nome do Atleta:* ${formData.name}\n`;
    }
    if (formData.phone) {
      message += `📱 *Telefone:* ${formData.phone}\n`;
    }
    if (formData.city || formData.address) {
      message += `📍 *Entrega:* ${formData.address ? formData.address + ' - ' : ''}${formData.city}\n`;
    }
    message += `\n💰 *Valor Total:* R$ ${totalAmount.toFixed(2)}\n\n`;
    message += `Olá! Gostaria de confirmar minha vaga no desafio e receber a chave PIX para pagamento oficial!`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/5531995486043?text=${encoded}`, '_blank');

    setStep(3);

    if (onRegisterSuccess) {
      onRegisterSuccess({
        challengeTitle: challenge.title,
        distance: selectedDistance,
        kitName: selectedKit.name,
        total: totalAmount.toFixed(2)
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-gray-100 flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="bg-brand-black text-white p-5 sm:p-6 relative flex items-center justify-between border-b border-brand-green/20">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-brand-green uppercase tracking-wider mb-1">
              <Trophy className="w-4 h-4 text-brand-green" /> Inscrição Oficial de Desafio Virtual
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight">
              {challenge.title}
            </h3>
          </div>
          
          <button 
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          
          {step === 1 && (
            <>
              {/* Step 1: Distance Selection */}
              <div>
                <label className="block text-xs sm:text-sm font-extrabold text-brand-black uppercase tracking-wider mb-2.5">
                  1. Escolha a sua Meta de Distância (Acumulativa)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {challenge.distances.map((dist) => (
                    <button
                      key={dist}
                      type="button"
                      onClick={() => setSelectedDistance(dist)}
                      className={`py-3 px-4 rounded-xl font-bold text-sm text-center border-2 transition-all ${
                        selectedDistance === dist
                          ? 'border-brand-green bg-brand-green/10 text-black shadow-sm'
                          : 'border-gray-200 hover:border-gray-300 text-gray-600 bg-white'
                      }`}
                    >
                      {dist}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Kit Selection */}
              <div>
                <label className="block text-xs sm:text-sm font-extrabold text-brand-black uppercase tracking-wider mb-2.5">
                  2. Escolha o seu Kit de Conquista
                </label>
                <div className="space-y-3">
                  {challenge.kits.map((kit) => (
                    <div
                      key={kit.id}
                      onClick={() => setSelectedKit(kit)}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                        selectedKit.id === kit.id
                          ? 'border-brand-green bg-brand-surface ring-2 ring-brand-green/20'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            selectedKit.id === kit.id
                              ? 'border-brand-green bg-brand-green text-black'
                              : 'border-gray-300 bg-white'
                          }`}>
                            {selectedKit.id === kit.id && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-sm sm:text-base text-brand-black">{kit.name}</span>
                              {kit.isPopular && (
                                <span className="text-[10px] uppercase font-extrabold bg-brand-green text-black px-2 py-0.5 rounded-full">
                                  Mais Escolhido
                                </span>
                              )}
                              {kit.isBestValue && (
                                <span className="text-[10px] uppercase font-extrabold bg-black text-brand-green px-2 py-0.5 rounded-full">
                                  Kit Completo Pro
                                </span>
                              )}
                            </div>
                            <ul className="mt-2 space-y-1 text-xs text-gray-600">
                              {kit.features.map((feat, idx) => (
                                <li key={idx} className="flex items-center gap-1.5">
                                  <Check className="w-3.5 h-3.5 text-brand-green flex-shrink-0" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="text-right">
                          {kit.originalPrice && (
                            <span className="text-xs text-gray-400 line-through block">
                              R$ {kit.originalPrice.toFixed(2)}
                            </span>
                          )}
                          <span className="text-lg sm:text-xl font-extrabold text-black">
                            R$ {kit.price.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 3: T-shirt Size if kit includes shirt */}
              {(selectedKit.id === 'kit-premium' || selectedKit.id === 'kit-21k-premium') && (
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                  <label className="block text-xs sm:text-sm font-extrabold text-brand-black uppercase tracking-wider mb-2">
                    3. Tamanho da Camiseta Dry-Fit Tech
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['PP', 'P', 'M', 'G', 'GG', 'XG'].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setShirtSize(size)}
                        className={`w-11 h-11 rounded-xl font-bold text-sm flex items-center justify-center border-2 transition-all ${
                          shirtSize === size
                            ? 'border-brand-green bg-brand-green text-black font-extrabold'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-500 mt-2 block">
                    Modelagem unissex com tecido esportivo respirável e proteção UV50+.
                  </span>
                </div>
              )}
            </>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h4 className="font-extrabold text-lg text-black mb-1">Seus Dados para Inscrição</h4>
                <p className="text-xs text-gray-600">
                  Preencha os dados abaixo para gerarmos seu pedido oficial. A confirmação e pagamento via PIX são feitos diretamente com a FAM RUN no WhatsApp.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Nome Completo</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-brand-green focus:outline-none"
                    placeholder="Seu nome para o certificado e kit"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Seu WhatsApp</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-brand-green focus:outline-none"
                    placeholder="(31) 99548-6043"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Cidade / Estado</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Ex: Contagem - MG ou sua cidade"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-brand-green focus:outline-none"
                />
              </div>

              {selectedKit.id !== 'kit-digital' && (
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1 flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-brand-green" /> Endereço para Envio do Kit e Medalha
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Rua, Número, Bairro e CEP"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-brand-green focus:outline-none"
                  />
                </div>
              )}

              {/* PIX Payment Notice */}
              <div className="p-4 bg-brand-surface rounded-2xl border-2 border-brand-green/30 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-green/20 text-brand-dark flex items-center justify-center flex-shrink-0 mt-0.5">
                  <QrCode className="w-5 h-5 text-brand-dark" />
                </div>
                <div className="text-xs">
                  <span className="font-extrabold text-black block mb-0.5">
                    Pagamento 100% Seguro via Chave PIX Oficial
                  </span>
                  <p className="text-gray-600 leading-relaxed">
                    Ao clicar no botão abaixo, sua inscrição será enviada ao WhatsApp da FAM RUN <strong>(31 99548-6043)</strong> para receber a chave PIX e confirmação imediata.
                  </p>
                </div>
              </div>

            </div>
          )}

          {step === 3 && (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-brand-green text-black rounded-full flex items-center justify-center mx-auto shadow-glow-green animate-bounce">
                <Trophy className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-extrabold text-black">Inscrição Encaminhada com Sucesso!</h4>
              <p className="text-sm text-gray-600 max-w-md mx-auto">
                A conversa foi aberta no WhatsApp da FAM RUN para finalização do pagamento. 
                Seu desafio de <strong className="text-black">{selectedDistance}</strong> já foi pré-ativado!
              </p>
              
              <div className="p-4 bg-brand-surface rounded-2xl border border-brand-green/30 text-left max-w-md mx-auto text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-gray-500">Desafio:</span>
                  <span className="font-bold text-black">{challenge.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Distância:</span>
                  <span className="font-bold text-black">{selectedDistance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Kit Selecionado:</span>
                  <span className="font-bold text-black">{selectedKit.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Valor Total:</span>
                  <span className="font-extrabold text-brand-dark">R$ {totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={handleFinalizeOnWhatsApp}
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold px-6 py-3 rounded-xl shadow-md text-xs flex items-center justify-center gap-2"
                >
                  <img src="/whatsapp.jpg" alt="WhatsApp" className="w-4 h-4 rounded-full object-cover" />
                  <span>Reabrir WhatsApp (31 99548-6043)</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-brand-black hover:bg-gray-800 text-white font-bold px-6 py-3 rounded-xl text-xs"
                >
                  Ir para a Área do Atleta
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer (Steps 1 & 2) */}
        {step < 3 && (
          <div className="bg-gray-50 p-4 sm:p-5 border-t border-gray-200 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 block">Total do Kit:</span>
              <span className="text-xl sm:text-2xl font-extrabold text-brand-black">
                R$ {totalAmount.toFixed(2)}
              </span>
            </div>

            <div className="flex gap-2.5">
              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 rounded-xl border border-gray-300 font-bold text-xs sm:text-sm text-gray-700 hover:bg-gray-100"
                >
                  Voltar
                </button>
              )}

              {step === 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="bg-brand-green hover:bg-brand-green-hover text-black font-extrabold px-5 sm:px-6 py-3 rounded-xl shadow-md flex items-center gap-2 text-xs sm:text-sm"
                >
                  <span>Continuar para Inscrição</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinalizeOnWhatsApp}
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold px-5 sm:px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 text-xs sm:text-sm transition-all active:scale-95"
                >
                  <img src="/whatsapp.jpg" alt="WhatsApp" className="w-5 h-5 rounded-full object-cover" />
                  <span>Finalizar Inscrição no WhatsApp</span>
                </button>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
