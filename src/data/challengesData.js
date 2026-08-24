export const challengesData = [
  {
    id: 'desafio-50k-superacao',
    title: 'Desafio Virtual 50K Superação FAM RUN',
    subtitle: 'Acumule 50km no seu ritmo durante o mês e conquiste a medalha oficial.',
    category: 'Corrida & Caminhada',
    type: 'corrida',
    status: 'Inscrições Abertas',
    isHot: true,
    period: 'Válido até 31 de Outubro',
    distances: ['21 km', '50 km', '100 km', '150 km'],
    defaultDistance: 50,
    enrolledCount: 842,
    rating: 4.9,
    reviewsCount: 312,
    images: {
      cover: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80',
      medal: 'https://images.unsplash.com/photo-1618517351616-38fb9c5210c6?auto=format&fit=crop&w=800&q=80',
      shirt: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=80',
      kitPreview: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=800&q=80'
    },
    medalSpecs: {
      material: 'Zamak Maciço com Acabamento 3D (85g)',
      finish: 'Esmaltada em Alto-Relevo com Verde Elétrico e Grafite',
      diameter: '90 mm x 85 mm',
      ribbon: 'Fita acetinada premium 25mm com estampa sublimada'
    },
    kits: [
      {
        id: 'kit-digital',
        name: 'Kit Digital',
        price: 29.90,
        originalPrice: 39.90,
        features: [
          'Acesso completo ao Desafio no App',
          'Validação automática de treinos Strava/Garmin',
          'Certificado Digital de Conclusão com QR Code',
          'Número de Peito Digital Personalizado'
        ]
      },
      {
        id: 'kit-medalha',
        name: 'Kit Oficial Medalha',
        isPopular: true,
        price: 69.90,
        originalPrice: 89.90,
        features: [
          'Tudo do Kit Digital',
          'Medalha Oficial 3D em Alto-Relevo FAM RUN',
          'Fita acetinada sublimada',
          'Número de peito impresso colecionável',
          'Envio com rastreio para todo o Brasil'
        ]
      },
      {
        id: 'kit-premium',
        name: 'Kit Premium Campeão',
        isBestValue: true,
        price: 129.90,
        originalPrice: 169.90,
        features: [
          'Tudo do Kit Oficial Medalha',
          'Camiseta Dry-Fit Tech FAM RUN com Proteção UV50+',
          'Viseira esportiva respirável refletiva',
          'Sacochila impermeável para treinos',
          'Par de meias de alta performance',
          'Frete Prioritário com Seguro'
        ]
      }
    ],
    rules: [
      'Atividades válidas: Corrida de rua, esteira, trilha ou caminhada.',
      'Você pode somar os quilômetros em quantos treinos desejar ao longo do mês.',
      'Comprovação simples: basta enviar o print do Strava, Garmin, Polar ou Apple Watch.',
      'Medalha enviada diretamente para sua casa assim que você atingir a meta.'
    ]
  },
  {
    id: 'desafio-iron-bike',
    title: 'Desafio Ciclismo Pedal Sem Limites',
    subtitle: 'Conquiste 100km, 250km ou 500km no pedal e garanta a medalha hexagonal de metal.',
    category: 'Ciclismo & MTB',
    type: 'ciclismo',
    status: 'Inscrições Abertas',
    isHot: false,
    period: 'Válido até 15 de Novembro',
    distances: ['100 km', '250 km', '500 km', '1.000 km'],
    defaultDistance: 250,
    enrolledCount: 620,
    rating: 5.0,
    reviewsCount: 198,
    images: {
      cover: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
      medal: 'https://images.unsplash.com/photo-1569517282132-25d22f4573e6?auto=format&fit=crop&w=800&q=80',
      shirt: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
      kitPreview: 'https://images.unsplash.com/photo-1474962558142-9ca83af74bb7?auto=format&fit=crop&w=800&q=80'
    },
    medalSpecs: {
      material: 'Metal Zamak Dourado Envelhecido (110g)',
      finish: 'Geometria Hexagonal com textura de engrenagem e corrente em 3D',
      diameter: '95 mm x 95 mm',
      ribbon: 'Fita esportiva 30mm antialérgica'
    },
    kits: [
      {
        id: 'kit-medalha',
        name: 'Kit Medalha Ciclismo',
        isPopular: true,
        price: 74.90,
        originalPrice: 94.90,
        features: [
          'Medalha Hexagonal Pesada de Ciclismo',
          'Fita sublimada comemorativa',
          'Certificado Digital de Performance',
          'Envio para todo o Brasil'
        ]
      },
      {
        id: 'kit-premium',
        name: 'Kit Rider Pro',
        isBestValue: true,
        price: 139.90,
        originalPrice: 179.90,
        features: [
          'Medalha Hexagonal Oficial',
          'Camiseta Dry-Fit Tech FAM RUN UV50+',
          'Caramanhola Térmica 700ml anti-vazamento',
          'Par de Meias Cano Alto Ciclismo Aerodinâmicas',
          'Frete Prioritário para todo o Brasil'
        ]
      }
    ],
    rules: [
      'Atividades válidas: Speed, Mountain Bike, Gravel ou Rolo Indoor.',
      'Soma acumulativa no mês: pedale 10km por dia ou longões nos fins de semana.',
      'Validação direta com print do aplicativo de GPS.'
    ]
  },
  {
    id: 'desafio-aguas-abertas',
    title: 'Desafio Aquathlon & Águas Abertas',
    subtitle: 'Nade 3km, 5km ou 10km na piscina ou no mar e supere as correntes.',
    category: 'Natação & Triathlon',
    type: 'natacao',
    status: 'Lote Especial',
    isHot: true,
    period: 'Válido até 30 de Novembro',
    distances: ['3 km', '5 km', '10 km', '20 km'],
    defaultDistance: 5,
    enrolledCount: 395,
    rating: 4.9,
    reviewsCount: 142,
    images: {
      cover: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1200&q=80',
      medal: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=800&q=80',
      shirt: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
      kitPreview: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?auto=format&fit=crop&w=800&q=80'
    },
    medalSpecs: {
      material: 'Metal Maciço com Resina Translúcida Azul Oceano (95g)',
      finish: 'Ondas em relevo escovado e acabamento brilhante',
      diameter: '90 mm',
      ribbon: 'Fita azul oceano e verde neon'
    },
    kits: [
      {
        id: 'kit-medalha',
        name: 'Kit Medalha Aquática',
        isPopular: true,
        price: 69.90,
        originalPrice: 89.90,
        features: [
          'Medalha Exclusiva Resina & Metal',
          'Certificado Digital de Travessia',
          'Número de Peito Digital',
          'Envio Nacional'
        ]
      },
      {
        id: 'kit-premium',
        name: 'Kit Swimmer Champion',
        isBestValue: true,
        price: 124.90,
        originalPrice: 159.90,
        features: [
          'Medalha Exclusiva Resina & Metal',
          'Touca de Silicone Alta Densidade FAM RUN',
          'Toalha de Secagem Rápida Microfibra Tech',
          'Camiseta Dry-Fit UV50+',
          'Frete com Seguro Nacional'
        ]
      }
    ],
    rules: [
      'Nado livre em piscina (25m/50m) ou águas abertas (mar, lago, represa).',
      'Registre pelo Garmin Swim, Apple Watch ou planilha do relógio.'
    ]
  },
  {
    id: 'desafio-21k-meia-maratona',
    title: 'Meia Maratona Virtual 21K Elite',
    subtitle: 'Encare os 21.097 metros em tiro único ou dividido e garanta o troféu no peito.',
    category: 'Corrida',
    type: 'corrida',
    status: 'Inscrições Abertas',
    isHot: false,
    period: 'Válido até 10 de Dezembro',
    distances: ['21.1 km'],
    defaultDistance: 21.1,
    enrolledCount: 710,
    rating: 5.0,
    reviewsCount: 285,
    images: {
      cover: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=1200&q=80',
      medal: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80',
      shirt: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80',
      kitPreview: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80'
    },
    medalSpecs: {
      material: 'Metal Duplo Bicolor Preto Fosco e Verde Neon (120g)',
      finish: 'Design de Asa de Velocidade com corte a laser',
      diameter: '100 mm x 90 mm',
      ribbon: 'Fita larga 35mm premium'
    },
    kits: [
      {
        id: 'kit-medalha',
        name: 'Kit 21K Medalha',
        price: 79.90,
        originalPrice: 99.90,
        features: [
          'Medalha Gigante 100mm 21K',
          'Número de Peito Físico com seu Nome',
          'Certificado de Tempo Oficial',
          'Envio para todo o Brasil'
        ]
      },
      {
        id: 'kit-premium',
        name: 'Kit 21K Finisher Pro',
        isPopular: true,
        isBestValue: true,
        price: 139.90,
        originalPrice: 189.90,
        features: [
          'Medalha Gigante 100mm 21K',
          'Camiseta 21K Finisher Dry-Fit Tech',
          'Viseira FAM RUN Racing',
          'Gel Energético de Brinde',
          'Porta-Medalhas Acrílico comemorativo'
        ]
      }
    ],
    rules: [
      'Pode ser feito em treino único de 21.1km ou fracionado conforme sua estratégia.',
      'Validação instantânea através de foto do relógio ou print do Strava.'
    ]
  },
  {
    id: 'desafio-primeiros-passos',
    title: 'Desafio Primeiros Passos 30 Dias (Caminhada & Start)',
    subtitle: 'Perfeito para iniciantes. Crie o hábito da atividade física com 30km no mês.',
    category: 'Caminhada & Bem-Estar',
    type: 'caminhada',
    status: 'Inscrições Abertas',
    isHot: false,
    period: 'Válido o ano todo',
    distances: ['30 km', '60 km'],
    defaultDistance: 30,
    enrolledCount: 520,
    rating: 4.9,
    reviewsCount: 164,
    images: {
      cover: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1200&q=80',
      medal: 'https://images.unsplash.com/photo-1584466977772-e59e1515b31c?auto=format&fit=crop&w=800&q=80',
      shirt: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=800&q=80',
      kitPreview: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=800&q=80'
    },
    medalSpecs: {
      material: 'Metal Maciço Prateado Brilhante (80g)',
      finish: 'Frase motivacional "Todo Gigante Começou com o Primeiro Passo"',
      diameter: '85 mm',
      ribbon: 'Fita verde vibrante FAM RUN'
    },
    kits: [
      {
        id: 'kit-medalha',
        name: 'Kit Medalha Start',
        isPopular: true,
        price: 59.90,
        originalPrice: 79.90,
        features: [
          'Medalha de Incentivo e Conquista',
          'Guia Digital "Como Começar a Correr com Segurança"',
          'Certificado Digital',
          'Envio Nacional'
        ]
      }
    ],
    rules: [
      '100% voltado para quem quer sair do sedentarismo e começar a se movimentar.',
      'Caminhe 1km por dia no seu bairro, parque ou esteira.'
    ]
  }
];
