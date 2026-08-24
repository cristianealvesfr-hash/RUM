export const servicesData = [
  {
    id: 'assessoria-corrida',
    title: 'Assessoria de Corrida',
    tagline: 'Do primeiro 5K à Maratona e além',
    category: 'Corrida de Rua & Trilha',
    iconName: 'Flame',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80',
    description: 'Planilhas de treinamento periodizadas quinzenalmente ou mensalmente no aplicativo com análise de ritmo, frequência cardíaca e zonas de potência.',
    targetAudience: 'Iniciantes que querem correr sem lesão, corredores buscando RP (Recorde Pessoal) nos 5k, 10k, 21k ou 42k.',
    highlights: [
      'Planilha individualizada no TrainingPeaks / App Próprio',
      'Ajuste semanal conforme sua rotina e evolução',
      'Feedback contínuo via WhatsApp com treinador credenciado',
      'Estratégia nutricional e hidratação para provas-alvo'
    ],
    plans: [
      { name: 'Mensal', price: 'R$ 149,90/mês' },
      { name: 'Semestral', price: 'R$ 129,90/mês', badge: 'Mais Escolhido' },
      { name: 'Anual VIP', price: 'R$ 99,90/mês', badge: 'Melhor Valor' }
    ]
  },
  {
    id: 'assessoria-ciclismo',
    title: 'Ciclismo & Mountain Bike',
    tagline: 'Potência, cadência e endurance sobre duas rodas',
    category: 'Ciclismo (Speed & MTB)',
    iconName: 'Bike',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
    description: 'Treinamento estruturado baseado em FTP (Functional Threshold Power), frequência cardíaca e percepção de esforço para provas de estrada e trilha.',
    targetAudience: 'Ciclistas amadores, atletas de Gran Fondo, cicloturistas e competidores de MTB XCM/XCO.',
    highlights: [
      'Treinos indoor (Zwift/Rolo) e outdoor (estrada/trilha)',
      'Periodização para ganho de potência e subidas',
      'Análise de dados de telemetria Garmin/Wahoo',
      'Orientações de bike fit e mecânica preventiva'
    ],
    plans: [
      { name: 'Mensal', price: 'R$ 169,90/mês' },
      { name: 'Semestral', price: 'R$ 139,90/mês', badge: 'Recomendado' }
    ]
  },
  {
    id: 'assessoria-natacao',
    title: 'Natação & Águas Abertas',
    tagline: 'Eficiência de braçada e confiança no mar',
    category: 'Natação & Travessias',
    iconName: 'Waves',
    image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=800&q=80',
    description: 'Desenvolvimento técnico de nado, ganho de volume aeróbico, ritmo e técnicas específicas para orientação e navegação em águas abertas.',
    targetAudience: 'Nadadores de piscina querendo migrar para o mar, atletas de Triathlon e travessias aquáticas.',
    highlights: [
      'Correção postural e economia de energia no nado',
      'Treinos para piscina (25m/50m) e estratégias para mar',
      'Exercícios de respiração bilateral e viradas',
      'Preparação para provas de 1km, 3km e Travessias de 5k+'
    ],
    plans: [
      { name: 'Mensal', price: 'R$ 159,90/mês' },
      { name: 'Semestral', price: 'R$ 134,90/mês' }
    ]
  },
  {
    id: 'treinamento-forca',
    title: 'Força & Funcional para Endurance',
    tagline: 'O escudo invisível contra lesões no esporte',
    category: 'Preparação Física & Core',
    iconName: 'Dumbbell',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    description: 'Fortalecimento específico de glúteos, quadríceps, panturrilhas, posteriores e core, calibrado para não sobrecarregar sua rotina aeróbica.',
    targetAudience: 'Corredores e ciclistas que sentem dores no joelho, canelite ou fadiga postural.',
    highlights: [
      'Treinos que podem ser feitos em casa ou na academia',
      'Vídeos demonstrativos de cada exercício com boa postura',
      'Foco em estabilidade pélvica, tornozelo e mobilidade',
      'Sincronizado perfeitamente com os dias de tiro e longão'
    ],
    plans: [
      { name: 'Mensal', price: 'R$ 119,90/mês' },
      { name: 'Combo c/ Corrida', price: 'R$ 199,90/mês', badge: 'Super Combo' }
    ]
  },
  {
    id: 'treino-personalizado-vip',
    title: 'Assessoria Triathlon & Multiesporte VIP',
    tagline: 'Acompanhamento 360° para metas ambiciosas',
    category: 'Triathlon & Performance Total',
    iconName: 'Trophy',
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=80',
    description: 'Planejamento integrado das três modalidades (Natação + Ciclismo + Corrida) mais treinamento de força e transições T1/T2.',
    targetAudience: 'Atletas de Sprint Triathlon, Olímpico, 70.3 e Ironman, ou multiesportistas.',
    highlights: [
      'Planejamento milimétrico de cargas e semanas de choque/regenerativo',
      'Chamada de alinhamento mensal por vídeo com treinador sênior',
      'Simulação de ritmo e transição pré-prova',
      'Acompanhamento presencial em provas selecionadas'
    ],
    plans: [
      { name: 'Trimestral', price: 'R$ 299,90/mês' },
      { name: 'Semestral Pro', price: 'R$ 249,90/mês', badge: 'Alta Performance' }
    ]
  }
];
