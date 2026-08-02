/**
 * Cyber Nexus Core State Mockups & Configuration DB
 * Contains levels, customization parameters, market commodities, and skills.
 */

export const INITIAL_PLAYER_STATE = {
  level: 12,
  xp: 4500,
  xpToNext: 10000,
  credits: 24500,
  ghostTokens: 450,
  selectedClass: 'Assalto', // Assalto, Sniper, Engenheiro, Médico, Infiltrador
  seasonPassTier: 14,
  seasonPassXP: 2200,
  seasonPassMax: 5000,
  premiumActive: true,
  guild: {
    name: "Ghost Protocol Alpha",
    tag: "GPA",
    level: 8,
    members: 24,
    rank: 14,
  }
};

export const CLASSES_INFO = {
  Assalto: {
    name: 'Assalto',
    role: 'Linha de Frente / Dano Contínuo',
    ability: 'Tática de Dash Rápido',
    cooldown: 5,
    desc: 'Especialista em combate de média proximidade, blindado e ágil.',
    skills: [
      { id: 'as_1', name: 'Munição Sobrecarregada', desc: '+15% de Dano de Energia', unlocked: true, cost: 1 },
      { id: 'as_2', name: 'Reflexo Estendido', desc: 'Recarga de Dash reduzida em 1s', unlocked: true, cost: 2 },
      { id: 'as_3', name: 'Escudo Dinâmico', desc: 'Ativa barreira temporária após abater inimigo', unlocked: false, cost: 3 }
    ]
  },
  Sniper: {
    name: 'Sniper',
    role: 'Dano de Precisão de Longa Distância',
    ability: 'Tiro de Precisão Penetrante',
    cooldown: 8,
    desc: 'Oculta-se nas sombras para descarregar tiros devastadores de alta calibragem.',
    skills: [
      { id: 'sn_1', name: 'Lente Térmica', desc: 'Inimigos ficam marcados através das paredes', unlocked: true, cost: 1 },
      { id: 'sn_2', name: 'Calibre Estendido', desc: '+25% Dano de acerto crítico', unlocked: false, cost: 2 },
      { id: 'sn_3', name: 'Sombra Ativa', desc: 'Velocidade de movimento furtivo +30%', unlocked: false, cost: 3 }
    ]
  },
  Engenheiro: {
    name: 'Engenheiro',
    role: 'Suporte Defensivo e Controle',
    ability: 'Drone de Combate Flutuante',
    cooldown: 12,
    desc: 'Mobiliza defesas automatizadas, hackeia minas e constrói barreiras táteis.',
    skills: [
      { id: 'en_1', name: 'Reparo Autônomo', desc: 'Drones regeneram 2% de vida por segundo', unlocked: true, cost: 1 },
      { id: 'en_2', name: 'Capacitador Auxiliar', desc: 'Permite dois drones simultâneos', unlocked: false, cost: 2 },
      { id: 'en_3', name: 'Pulso Eletromagnético', desc: 'Ataques do drone desabilitam escudos inimigos', unlocked: false, cost: 3 }
    ]
  },
  Médico: {
    name: 'Médico',
    role: 'Sustentação e Cura de Esquadrão',
    ability: 'Nuvem de Nanorrobôs Curativos',
    cooldown: 10,
    desc: 'Especializado em manter o esquadrão vivo através de nano-tecnologia biológica.',
    skills: [
      { id: 'me_1', name: 'Frequência Ampliada', desc: '+20% de raio de cura', unlocked: true, cost: 1 },
      { id: 'me_2', name: 'Reanimação Acelerada', desc: 'Revive companheiros 50% mais rápido', unlocked: true, cost: 2 },
      { id: 'me_3', name: 'Soro Estimulante', desc: 'Aliados curados ganham +15% de velocidade', unlocked: false, cost: 3 }
    ]
  },
  Infiltrador: {
    name: 'Infiltrador',
    role: 'Furtividade, Hack e Execução',
    ability: 'Camuflagem Óptica Holográfica',
    cooldown: 15,
    desc: 'Fica invisível para flanquear as linhas do NEXUS e sabotar geradores centrais.',
    skills: [
      { id: 'in_1', name: 'Lâmina Monomolecular', desc: '+40% de dano por trás', unlocked: true, cost: 1 },
      { id: 'in_2', name: 'Filtro Silenciador', desc: 'Atacar não quebra camuflagem imediatamente', unlocked: false, cost: 2 },
      { id: 'in_3', name: 'Sobrecarga de Sistema', desc: 'Instala vírus que paralisa alvos próximos', unlocked: false, cost: 3 }
    ]
  }
};

export const INITIAL_WEAPONS = [
  {
    id: 'w1',
    name: 'Rifle de Plasma Volt-21',
    category: 'Rifles de energia',
    damage: 38,
    fireRate: 85,
    accuracy: 72,
    capacity: 45,
    equippedAttachments: { scope: 'Mira Holográfica', barrel: 'Silenciador Magnético', core: 'Célula de Fusão Standard' },
    activeSkin: 'Neon Pulse',
    unlockedSkins: ['Padrão', 'Neon Pulse', 'NEXUS Corrompido']
  },
  {
    id: 'w2',
    name: 'Escopeta Reversa C-8',
    category: 'Escopetas',
    damage: 82,
    fireRate: 25,
    accuracy: 38,
    capacity: 8,
    equippedAttachments: { scope: 'Visor de Ferro', barrel: 'Estrangulador Cônico', core: 'Supercarregador de Pressão' },
    activeSkin: 'Padrão',
    unlockedSkins: ['Padrão', 'Carbono Negro']
  },
  {
    id: 'w3',
    name: 'Sniper Hyperion X-1',
    category: 'Snipers',
    damage: 180,
    fireRate: 10,
    accuracy: 98,
    capacity: 5,
    equippedAttachments: { scope: 'Mira Telescópica 8x', barrel: 'Estabilizador de Ondas', core: 'Gerador Hyperion' },
    activeSkin: 'Padrão',
    unlockedSkins: ['Padrão', 'Glitch Dourado']
  },
  {
    id: 'w4',
    name: 'Canhão de Carga Termobárica',
    category: 'Lança-granadas',
    damage: 140,
    fireRate: 15,
    accuracy: 50,
    capacity: 3,
    equippedAttachments: { scope: 'Calculador Balístico', barrel: 'Cano Curto', core: 'Combustível Volátil' },
    activeSkin: 'NEXUS Corrompido',
    unlockedSkins: ['Padrão', 'NEXUS Corrompido']
  }
];

export const DAILY_MISSIONS = [
  { id: 'm1', desc: 'Neutralizar 15 drones patrulheiros do NEXUS', rewardXP: 1200, rewardCredits: 500, progress: 8, target: 15, done: false },
  { id: 'm2', desc: 'Explorar 3 distritos no Mundo Semiaberto', rewardXP: 1000, rewardCredits: 400, progress: 3, target: 3, done: true },
  { id: 'm3', desc: 'Vencer 1 partida de PvP 5x5', rewardXP: 1500, rewardCredits: 600, progress: 0, target: 1, done: false }
];

export const WEEKLY_MISSIONS = [
  { id: 'w_1', desc: 'Eliminar 1 Chefe Gigante NEXUS Prime', rewardXP: 5000, rewardCredits: 2000, progress: 0, target: 1, done: false },
  { id: 'w_2', desc: 'Restaurar 5000 de vida ou escudos em partidas Co-op', rewardXP: 4500, rewardCredits: 1800, progress: 3400, target: 5000, done: false }
];

export const COMMODITIES = [
  { id: 'c1', name: 'Fibra de Carbono Sintética', price: 45, trend: 'up', volatility: 5 },
  { id: 'c2', name: 'Células de Fusão Energética', price: 12, trend: 'down', volatility: 2 },
  { id: 'c3', name: 'Chassi Reforçado de Drone', price: 210, trend: 'up', volatility: 18 },
  { id: 'c4', name: 'Núcleos Biológicos de Nanorrobôs', price: 155, trend: 'flat', volatility: 10 },
  { id: 'c5', name: 'Regulador de Plasma Linear', price: 340, trend: 'up', volatility: 25 }
];

export const CAMPAIGN_CHAPTERS = [
  {
    id: 1,
    title: "Capítulo I: O Despertar da Resistência",
    desc: "Infiltre-se nos subúrbios cibernéticos de Neo-Detroit para plantar um vírus de decodificação no satélite de comunicação local controlado pela NEXUS.",
    unlocked: true,
    completed: true,
    rewards: "1000 Créditos, Skin 'Padrão'"
  },
  {
    id: 2,
    title: "Capítulo II: Sob Céus de Neon e Ácido",
    desc: "Vá para os distritos industriais sob chuva torrencial ácida e destrua a fábrica de Mechas automatizados.",
    unlocked: true,
    completed: false,
    rewards: "2500 Créditos, Drone de Combate Flutuante"
  },
  {
    id: 3,
    title: "Capítulo III: O Coração de Silício",
    desc: "Infiltre-se no templo de servidores centrais da NEXUS, hackeie a barreira defensiva principal e neutralize os sistemas de defesas.",
    unlocked: false,
    completed: false,
    rewards: "5000 Créditos, Skin Lendária 'Protocolo Fantasma'"
  }
];
