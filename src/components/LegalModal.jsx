import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, FileText, Lock, Cookie, Trophy, UserCheck, Mail, Phone, ChevronRight, CheckCircle2 } from 'lucide-react';

export const LegalModal = ({ isOpen, onClose, initialTab = 'privacy' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  if (!isOpen) return null;

  const tabs = [
    { id: 'terms', name: 'Termos de Serviço & Uso (2026)', icon: <FileText className="w-4 h-4" /> },
    { id: 'privacy', name: 'Política de Privacidade (LGPD)', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'cookies', name: 'Política de Cookies & Rastreamento', icon: <Cookie className="w-4 h-4" /> },
    { id: 'rules', name: 'Regulamento dos Desafios Virtuais', icon: <Trophy className="w-4 h-4" /> },
    { id: 'children', name: 'Privacidade de Menores & Saúde', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'dpo', name: 'Canal do DPO & Encarregado', icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-5xl w-full overflow-hidden border border-gray-200 flex flex-col h-[90vh]">
        
        {/* Top Header Bar */}
        <div className="bg-brand-black text-white px-6 py-4 flex items-center justify-between border-b border-brand-green/20 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-black p-0.5 border border-brand-green/40 overflow-hidden flex items-center justify-center">
              <img src="/logo.jpg" alt="FAM RUN" className="w-full h-full object-contain" />
            </div>
            <div>
              <h2 className="font-extrabold text-base sm:text-lg text-white leading-tight">
                Central Jurídica & Privacidade FAM RUN
              </h2>
              <p className="text-[11px] text-gray-400">
                Conformidade com a LGPD (Lei Federal nº 13.709/2018) • CNPJ: 32.811.201/0001-65
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Content: Split Sidebar & Document Body (Strava Layout Inspired) */}
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          
          {/* Left Sidebar Navigation */}
          <aside className="w-full md:w-72 bg-brand-surface border-r border-gray-200 p-4 overflow-y-auto flex-shrink-0">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 block px-3 mb-2">
              Documentos Oficiais
            </span>
            <nav className="space-y-1">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-left transition-all ${
                    activeTab === t.id
                      ? 'bg-brand-black text-white shadow-sm ring-1 ring-brand-green/40'
                      : 'text-gray-600 hover:bg-gray-200/60 hover:text-black'
                  }`}
                >
                  <span className={activeTab === t.id ? 'text-brand-green' : 'text-gray-400'}>
                    {t.icon}
                  </span>
                  <span className="line-clamp-1">{t.name}</span>
                </button>
              ))}
            </nav>

            {/* Quick Contact Box in Sidebar */}
            <div className="mt-8 p-3.5 bg-white rounded-2xl border border-gray-200 text-xs">
              <span className="font-extrabold text-black block mb-1">Dúvidas sobre seus dados?</span>
              <p className="text-gray-500 text-[11px] leading-relaxed mb-2.5">
                Fale com o nosso Encarregado de Proteção de Dados (DPO).
              </p>
              <a
                href="https://wa.me/5531995486043?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20o%20DPO%20sobre%20a%20Pol%C3%ADtica%20de%20Privacidade%20FAM%20RUN."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-brand-dark font-bold hover:underline"
              >
                <Phone className="w-3.5 h-3.5 text-brand-green" />
                <span>(31) 99548-6043</span>
              </a>
            </div>
          </aside>

          {/* Right Document Scrollable Content */}
          <main className="flex-1 p-6 sm:p-8 overflow-y-auto text-gray-800 leading-relaxed text-sm">
            
            {/* TAB 1: TERMOS DE SERVIÇO */}
            {activeTab === 'terms' && (
              <div className="space-y-6 max-w-3xl">
                <div>
                  <span className="text-xs font-bold text-brand-dark bg-brand-green/20 px-2.5 py-0.5 rounded-full uppercase">
                    Vigência: 2026
                  </span>
                  <h3 className="text-2xl font-black text-brand-black mt-2">
                    Termos de Serviço & Uso da Plataforma FAM RUN
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Última atualização: 01 de Janeiro de 2026 • FAM RUN Assessoria Esportiva & Eventos Virtuais LTDA
                  </p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-gray-700">
                  <h4 className="font-extrabold text-base text-black">1. Objeto e Aceite</h4>
                  <p>
                    Estes Termos de Serviço regulam o acesso e a utilização dos serviços oferecidos pela <strong>FAM RUN Assessoria Esportiva & Eventos Virtuais LTDA</strong> (CNPJ: 32.811.201/0001-65), com sede em Contagem - MG. Ao utilizar nossa plataforma, inscrever-se em desafios virtuais ou contratar planos de assessoria esportiva, você concorda expressamente com todos os termos aqui estipulados.
                  </p>

                  <h4 className="font-extrabold text-base text-black">2. Serviços Prestados</h4>
                  <p>
                    A FAM RUN disponibiliza:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-gray-600">
                    <li>Assessoria esportiva individualizada para corrida, ciclismo, natação e fortalecimento funcional;</li>
                    <li>Organização, gestão e apuração de desafios esportivos virtuais e acumulativos;</li>
                    <li>Produção e envio de kits colecionáveis e medalhas oficiais em metal fundido 3D;</li>
                    <li>Ambiente online de validação de atividades via integração e envio de comprovantes de GPS.</li>
                  </ul>

                  <h4 className="font-extrabold text-base text-black">3. Cadastro e Responsabilidades do Atleta</h4>
                  <p>
                    O usuário se compromete a fornecer informações verdadeiras e atualizadas (nome, endereço de entrega e dados de contato). O atleta é o único responsável por garantir que suas condições de saúde estejam aptas para a prática de atividade física.
                  </p>

                  <h4 className="font-extrabold text-base text-black">4. Envio de Kits e Prazos</h4>
                  <p>
                    Os kits e medalhas dos desafios virtuais são postados via Correios com código de rastreio oficial. O prazo de entrega varia de acordo com o CEP de destino informado no momento da inscrição.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 2: POLÍTICA DE PRIVACIDADE LGPD */}
            {activeTab === 'privacy' && (
              <div className="space-y-6 max-w-3xl">
                <div>
                  <span className="text-xs font-bold text-brand-dark bg-brand-green/20 px-2.5 py-0.5 rounded-full uppercase">
                    LGPD • Lei nº 13.709/2018
                  </span>
                  <h3 className="text-2xl font-black text-brand-black mt-2">
                    Política de Privacidade & Proteção de Dados Pessoais
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Como a FAM RUN coleta, trata, protege e compartilha seus dados pessoais.
                  </p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-gray-700">
                  <h4 className="font-extrabold text-base text-black">1. Informações que Coletamos</h4>
                  <p>
                    Para prestar nossos serviços esportivos de excelência, coletamos as seguintes categorias de dados:
                  </p>
                  <div className="space-y-2">
                    <div className="p-3 bg-brand-surface rounded-xl border border-gray-200">
                      <strong className="text-black block text-xs">Dados Cadastrais e de Identificação:</strong>
                      <span className="text-xs text-gray-600">Nome completo, e-mail, telefone WhatsApp, data de nascimento e endereço completo para envio dos kits e medalhas.</span>
                    </div>
                    <div className="p-3 bg-brand-surface rounded-xl border border-gray-200">
                      <strong className="text-black block text-xs">Dados de Atividades Esportivas:</strong>
                      <span className="text-xs text-gray-600">Quilometragem percorrida, tempo de duração, ritmo (pace), data do treino, modalidade esportiva e capturas de tela/prints de aplicativos (Strava, Garmin, Polar, Apple Watch).</span>
                    </div>
                    <div className="p-3 bg-brand-surface rounded-xl border border-gray-200">
                      <strong className="text-black block text-xs">Dados de Comunicação & Atendimento:</strong>
                      <span className="text-xs text-gray-600">Mensagens trocadas no WhatsApp oficial de suporte e prescrição de treinos com a equipe técnica.</span>
                    </div>
                  </div>

                  <h4 className="font-extrabold text-base text-black">2. Finalidade do Tratamento de Dados</h4>
                  <p>
                    Seus dados pessoais são utilizados para:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-gray-600">
                    <li>Montagem e ajuste de planilhas de treinamento personalizadas;</li>
                    <li>Validação e cômputo da quilometragem nos Desafios Virtuais;</li>
                    <li>Emissão de certificados digitais e personalização de número de peito;</li>
                    <li>Logística, postagem e rastreamento da entrega da medalha e kit;</li>
                    <li>Comunicação sobre o andamento do desafio e novidades esportivas.</li>
                  </ul>

                  <h4 className="font-extrabold text-base text-black">3. Bases Legais da LGPD (Art. 7º)</h4>
                  <p>
                    O tratamento de seus dados é respaldado pelas seguintes bases legais:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-gray-600">
                    <li><strong>Execução de Contrato:</strong> Para cumprir a inscrição no desafio ou o contrato de assessoria esportiva.</li>
                    <li><strong>Consentimento:</strong> Para o uso de cookies opcionais e comunicações de marketing esportivo.</li>
                    <li><strong>Legítimo Interesse:</strong> Para aprimoramento da segurança e da usabilidade da plataforma.</li>
                    <li><strong>Cumprimento de Obrigação Legal:</strong> Emissão de documentos fiscais e registros contábeis.</li>
                  </ul>

                  <h4 className="font-extrabold text-base text-black">4. Seus Direitos como Titular de Dados (Art. 18 LGPD)</h4>
                  <p>
                    Você pode, a qualquer momento e gratuitamente, solicitar: confirmação da existência de tratamento, acesso aos seus dados, correção de dados incompletos ou inexatos, eliminação dos dados tratados com consentimento e revogação do consentimento, através do nosso canal de DPO no WhatsApp ou e-mail.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 3: POLÍTICA DE COOKIES */}
            {activeTab === 'cookies' && (
              <div className="space-y-6 max-w-3xl">
                <div>
                  <span className="text-xs font-bold text-brand-dark bg-brand-green/20 px-2.5 py-0.5 rounded-full uppercase">
                    Cookies & Rastreamento
                  </span>
                  <h3 className="text-2xl font-black text-brand-black mt-2">
                    Política de Cookies & Tecnologias Similares
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Entenda como utilizamos cookies para otimizar sua experiência na FAM RUN.
                  </p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-gray-700">
                  <p>
                    Cookies são pequenos arquivos de texto armazenados no seu navegador que nos ajudam a reconhecer você, lembrar suas preferências de desafios e garantir o bom funcionamento do site.
                  </p>

                  <h4 className="font-extrabold text-base text-black">Categorias de Cookies Utilizados:</h4>
                  
                  <div className="space-y-3">
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                      <div className="flex items-center gap-2 font-bold text-black mb-1">
                        <Lock className="w-4 h-4 text-brand-dark" />
                        <span>1. Cookies Estritamente Necessários (Essenciais)</span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Permitem navegar no site, manter seu progresso salvo na Área do Atleta e garantir a segurança das transações. Não podem ser desativados.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                      <div className="flex items-center gap-2 font-bold text-black mb-1">
                        <ShieldCheck className="w-4 h-4 text-brand-dark" />
                        <span>2. Cookies de Desempenho e Estatísticas</span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Coletam informações anônimas sobre páginas visitadas e tempo de resposta para que possamos aprimorar constantemente as ferramentas do atleta.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                      <div className="flex items-center gap-2 font-bold text-black mb-1">
                        <Trophy className="w-4 h-4 text-brand-dark" />
                        <span>3. Cookies de Marketing & Comunicação</span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Utilizados para apresentar desafios virtuais relevantes de acordo com o seu esporte preferido (corrida, bike ou natação).
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 pt-2">
                    Você pode alterar ou revogar suas preferências de cookies a qualquer momento clicando no link "Preferências de Cookies" no rodapé do nosso site.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 4: REGULAMENTO DOS DESAFIOS */}
            {activeTab === 'rules' && (
              <div className="space-y-6 max-w-3xl">
                <div>
                  <span className="text-xs font-bold text-brand-dark bg-brand-green/20 px-2.5 py-0.5 rounded-full uppercase">
                    Regulamento Oficial 2026
                  </span>
                  <h3 className="text-2xl font-black text-brand-black mt-2">
                    Regulamento Geral dos Desafios Virtuais FAM RUN
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Normas de participação, apuração de resultados e envio de kits.
                  </p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-gray-700">
                  <h4 className="font-extrabold text-base text-black">1. Da Participação</h4>
                  <p>
                    Poderão participar dos Desafios Virtuais FAM RUN pessoas de qualquer localidade do Brasil que efetuarem sua inscrição regular e aceitarem o presente regulamento.
                  </p>

                  <h4 className="font-extrabold text-base text-black">2. Modalidades e Comprovação</h4>
                  <p>
                    As atividades válidas são: Corrida de rua, esteira, caminhada, ciclismo (estrada, MTB ou rolo) e natação (piscina ou águas abertas).
                  </p>
                  <p>
                    A comprovação é realizada mediante o envio de fotos/prints de relógios com GPS ou aplicativos esportivos (Strava, Garmin, Nike Run Club, Polar, Apple Watch etc.) através da Área do Atleta ou WhatsApp oficial.
                  </p>

                  <h4 className="font-extrabold text-base text-black">3. Entrega das Medalhas</h4>
                  <p>
                    As medalhas oficiais em metal fundido 3D e os kits correspondentes são despachados aos atletas após a confirmação do cumprimento da meta ou conforme a modalidade do kit contratado, com código de rastreamento enviado diretamente ao atleta.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 5: PRIVACIDADE DE MENORES E SAÚDE */}
            {activeTab === 'children' && (
              <div className="space-y-6 max-w-3xl">
                <div>
                  <span className="text-xs font-bold text-brand-dark bg-brand-green/20 px-2.5 py-0.5 rounded-full uppercase">
                    Proteção Especial & Saúde
                  </span>
                  <h3 className="text-2xl font-black text-brand-black mt-2">
                    Privacidade de Menores & Proteção de Dados de Saúde
                  </h3>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-gray-700">
                  <h4 className="font-extrabold text-base text-black">Privacidade de Crianças e Menores de Idade</h4>
                  <p>
                    Nossos serviços são voltados para o público em geral. Não coletamos intencionalmente dados de crianças menores de 13 anos sem a supervisão e o consentimento explícito de seus pais ou responsáveis legais.
                  </p>
                  <p>
                    Para participantes entre 13 e 17 anos que desejem participar dos desafios de incentivo esportivo (como a caminhada familiar ou primeiros passos), a inscrição deve ser realizada ou autorizada por um responsável legal.
                  </p>

                  <h4 className="font-extrabold text-base text-black">Declaração de Aptidão Física e Dados de Saúde</h4>
                  <p>
                    Ao se inscrever em qualquer desafio ou assessoria esportiva da FAM RUN, o atleta autodeclara estar em plenas condições de saúde física e mental para a realização de exercícios físicos, isentando a organização de quaisquer intercorrências decorrentes de esforços desmedidos ou condições clínicas pré-existentes.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 6: DPO E ENCARREGADO */}
            {activeTab === 'dpo' && (
              <div className="space-y-6 max-w-3xl">
                <div>
                  <span className="text-xs font-bold text-brand-dark bg-brand-green/20 px-2.5 py-0.5 rounded-full uppercase">
                    Canal Oficial de Atendimento LGPD
                  </span>
                  <h3 className="text-2xl font-black text-brand-black mt-2">
                    Contato do Encarregado de Proteção de Dados (DPO)
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Exerça seus direitos de privacidade com rapidez e transparência.
                  </p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-gray-700">
                  <p>
                    Em atendimento ao Artigo 41 da Lei Geral de Proteção de Dados (LGPD), a <strong>FAM RUN</strong> disponibiliza um canal direto para que os titulares de dados pessoais tirem dúvidas, solicitem alterações ou exerçam seus direitos de privacidade.
                  </p>

                  <div className="p-5 bg-brand-surface rounded-2xl border-2 border-brand-green/30 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-brand-green text-black flex items-center justify-center font-bold">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs text-gray-500 block">Encarregado pelo Tratamento de Dados (DPO):</span>
                        <strong className="text-black text-sm">Comitê de Privacidade & DPO FAM RUN</strong>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-200 text-xs space-y-1.5">
                      <div><strong>Empresa:</strong> FAM RUN Assessoria Esportiva & Eventos Virtuais LTDA</div>
                      <div><strong>CNPJ:</strong> 32.811.201/0001-65</div>
                      <div><strong>Sede:</strong> Contagem - MG • Atendimento em todo o Brasil</div>
                      <div><strong>WhatsApp do DPO:</strong> (31) 99548-6043</div>
                    </div>

                    <div className="pt-3">
                      <a
                        href="https://wa.me/5531995486043?text=Ol%C3%A1%20DPO%20FAM%20RUN!%20Gostaria%20de%20fazer%20uma%20solicita%C3%A7%C3%A3o%20relacionada%20aos%20meus%20dados%20pessoais%20(LGPD)."
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-md transition-all"
                      >
                        <img src="/whatsapp.jpg" alt="WhatsApp" className="w-4 h-4 rounded-full object-cover" />
                        <span>Falar com o DPO no WhatsApp Oficial</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </main>

        </div>

        {/* Modal Bottom Close Bar */}
        <div className="bg-gray-50 px-6 py-3.5 border-t border-gray-200 flex items-center justify-between flex-shrink-0">
          <div className="text-[11px] text-gray-500 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-green" />
            <span>Documento certificado e atualizado conforme a legislação brasileira.</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="bg-brand-black hover:bg-gray-800 text-white font-extrabold px-6 py-2 rounded-xl text-xs transition-colors"
          >
            Fechar
          </button>
        </div>

      </div>
    </div>
  );
};
