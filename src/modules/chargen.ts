/**
 * ARCANE LORE - D&D 5E CHARACTER GENERATOR (CHARGEN) MODULE
 * Step-by-step canonical SRD 5.1 character creator wizard
 * Race, Class, Point-Buy / 4d6 Dice Roller, Background & Instant Sheet Integration
 */

import { store } from '../store';
import { 
  calculateModifier, 
  calculateModifierNum, 
  calculateProficiency, 
  sound, 
  generateId, 
  escapeHtml, 
  showToast 
} from '../utils/helpers';

// ============================================================================
// CANONICAL SRD 5.1 DATA
// ============================================================================
export const RACES_DATA = [
  {
    id: 'humano',
    name: 'Humano',
    bonusDesc: '+1 em todos os 6 atributos',
    bonuses: { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 },
    speed: '9m',
    size: 'Médio',
    traits: ['Versatilidade Humana', 'Idiomas Extras: Comum + 1 à escolha'],
    desc: 'Os mais adaptáveis e ambiciosos entre as raças comuns. Expandem impérios, constroem lendas e desbravam o desconhecido com determinação inabalável.'
  },
  {
    id: 'humano_var',
    name: 'Humano Variante',
    bonusDesc: '+1 em dois atributos distintos, 1 Perícia extra, 1 Talento inicial',
    bonuses: { str: 1, dex: 1 },
    speed: '9m',
    size: 'Médio',
    traits: ['1 Talento Inicial', '1 Perícia Adicional', 'Adaptabilidade Prodígio'],
    desc: 'Humanos moldados por ambientes extremos ou vocações precoces, exibindo especialização excepcional logo no início da jornada.'
  },
  {
    id: 'alto_elfo',
    name: 'Alto Elfo (High Elf)',
    bonusDesc: '+2 Destreza, +1 Inteligência',
    bonuses: { dex: 2, int: 1 },
    speed: '9m',
    size: 'Médio',
    traits: ['Visão no Escuro (18m)', 'Ancestral Feérico (Vantagem vs Encantamento)', 'Transe (4h de descanso)', '1 Truque de Mago gratuito'],
    desc: 'Elegantes e mestres natos das artes arcanas. Possuem mentes refinadas e afinidade mística que atravessa milênios.'
  },
  {
    id: 'elfo_floresta',
    name: 'Elfo da Floresta (Wood Elf)',
    bonusDesc: '+2 Destreza, +1 Sabedoria',
    bonuses: { dex: 2, wis: 1 },
    speed: '10.5m',
    size: 'Médio',
    traits: ['Visão no Escuro', 'Pés Ligeiros (10.5m)', 'Máscara da Natureza (Esconder-se em folhagens)', 'Ancestral Feérico'],
    desc: 'Ágeis e vigilantes, vivem em simbiose com as matas ancestrais e desferem flechas com precisão cirúrgica.'
  },
  {
    id: 'drow',
    name: 'Drow (Elfo Negro)',
    bonusDesc: '+2 Destreza, +1 Carisma',
    bonuses: { dex: 2, cha: 1 },
    speed: '9m',
    size: 'Médio',
    traits: ['Visão no Escuro Superior (36m)', 'Sensibilidade à Luz Solar', 'Magia Drow (Globos de Luz, Escuridão)'],
    desc: 'Habitantes das profundezas do Subterrâneo, dotados de graça letal e magia inata sombria.'
  },
  {
    id: 'anao_colina',
    name: 'Anão da Colina (Hill Dwarf)',
    bonusDesc: '+2 Constituição, +1 Sabedoria',
    bonuses: { con: 2, wis: 1 },
    speed: '7.5m',
    size: 'Médio',
    traits: ['Visão no Escuro (18m)', 'Resiliência Anã (Vantagem & Resistência a Veneno)', 'Tenacidade Anã (+1 PV por nível)', 'Treinamento com Machados/Martelos'],
    desc: 'Resistentes e sábios, com sentidos aguçados e profundo respeito pelos ancestrais e tradições clânicas.'
  },
  {
    id: 'anao_montanha',
    name: 'Anão da Montanha (Mountain Dwarf)',
    bonusDesc: '+2 Constituição, +2 Força',
    bonuses: { con: 2, str: 2 },
    speed: '7.5m',
    size: 'Médio',
    traits: ['Visão no Escuro', 'Resiliência Anã', 'Proficiência com Armaduras Leves e Médias', 'Treinamento de Combate Anão'],
    desc: 'Guerreiros robustos forjados no coração de montanhas rochosas, capazes de empunhar aço pesado com facilidade natural.'
  },
  {
    id: 'halfling_pesleves',
    name: 'Halfling Pés-Leves (Lightfoot)',
    bonusDesc: '+2 Destreza, +1 Carisma',
    bonuses: { dex: 2, cha: 1 },
    speed: '7.5m',
    size: 'Pequeno',
    traits: ['Sortudo (Rerrola 1s naturais no d20)', 'Bravura (Vantagem vs Amedrontado)', 'Furtividade Natural (Esconde-se atrás de criaturas maiores)'],
    desc: 'Aventureiros esguios, amigáveis e incrivelmente sortudos, capazes de passar despercebidos nas situações mais perigosas.'
  },
  {
    id: 'halfling_robusto',
    name: 'Halfling Robusto (Stout)',
    bonusDesc: '+2 Destreza, +1 Constituição',
    bonuses: { dex: 2, con: 1 },
    speed: '7.5m',
    size: 'Pequeno',
    traits: ['Sortudo', 'Bravura', 'Resiliência dos Robustos (Vantagem & Resistência a Veneno)'],
    desc: 'Dizem possuir sangue anão em suas veias; são atarracados, vigorosos e de estômago inquebrável.'
  },
  {
    id: 'draconato',
    name: 'Draconato (Dragonborn)',
    bonusDesc: '+2 Força, +1 Carisma',
    bonuses: { str: 2, cha: 1 },
    speed: '9m',
    size: 'Médio',
    traits: ['Ancestral Dracônico (Escolha de elemento)', 'Arma de Sopro Elemental (2d6 em área)', 'Resistência a Dano Elemental'],
    desc: 'Nobres descendentes de dragões com escamas cintilantes, orgulho guerreiro e a fúria das tempestades primordiais.'
  },
  {
    id: 'gnomo_floresta',
    name: 'Gnomo da Floresta (Forest Gnome)',
    bonusDesc: '+2 Inteligência, +1 Destreza',
    bonuses: { int: 2, dex: 1 },
    speed: '7.5m',
    size: 'Pequeno',
    traits: ['Esperteza Gnômica (Vantagem vs Magias de Int/Sab/Car)', 'Ilusionista Nato (Truque Ilusão Menor)', 'Falar com Feras Pequenas'],
    desc: 'Curiosos e brincalhões, habitam bosques encantados e manipulam ilusões arcanas com vivacidade espantosa.'
  },
  {
    id: 'gnomo_rochas',
    name: 'Gnomo das Rochas (Rock Gnome)',
    bonusDesc: '+2 Inteligência, +1 Constituição',
    bonuses: { int: 2, con: 1 },
    speed: '7.5m',
    size: 'Pequeno',
    traits: ['Esperteza Gnômica', 'Conhecimento de Artífice (Dobro de proficiência em História com itens)', 'Engenhoqueiro (Cria dispositivos mecânicos)'],
    desc: 'Inventores geniais obcecados por engrenagens, alquimia e maravilhas mecânicas.'
  },
  {
    id: 'meio_elfo',
    name: 'Meio-Elfo (Half-Elf)',
    bonusDesc: '+2 Carisma, +1 em dois outros atributos à escolha',
    bonuses: { cha: 2, dex: 1, con: 1 },
    speed: '9m',
    size: 'Médio',
    traits: ['Visão no Escuro (18m)', 'Ancestral Feérico', 'Versatilidade em Perícias (2 perícias livres à escolha)'],
    desc: 'Combinam a graça reflexiva dos elfos com a paixão e ímpeto dos humanos. Diplomáticos e carismáticos natos.'
  },
  {
    id: 'meio_orc',
    name: 'Meio-Orc (Half-Orc)',
    bonusDesc: '+2 Força, +1 Constituição',
    bonuses: { str: 2, con: 1 },
    speed: '9m',
    size: 'Médio',
    traits: ['Visão no Escuro', 'Ameaçador (Proficiência em Intimidação)', 'Resistência Implacável (Cai a 1 PV em vez de 0 uma vez por descanso longo)', 'Ataques Selvagens (Dado extra em crítico corpo-a-corpo)'],
    desc: 'Criaturas de força indomável e espírito resiliente, transformando dor e desafio em combustível para a glória.'
  },
  {
    id: 'tiefling',
    name: 'Tiefling',
    bonusDesc: '+2 Carisma, +1 Inteligência',
    bonuses: { cha: 2, int: 1 },
    speed: '9m',
    size: 'Médio',
    traits: ['Visão no Escuro (18m)', 'Resistência Infernal (Resistência a dano de Fogo)', 'Legado Infernal (Truque Taumaturgia, Repreensão Infernal)'],
    desc: 'Marcados pela herança dos Nove Infernos, possuem chifres coroados, olhos flamejantes e comando inato sobre chamas.'
  }
];

export const CLASSES_DATA = [
  {
    id: 'guerreiro',
    name: 'Guerreiro (Fighter)',
    hitDie: 'd10',
    hpBase: 10,
    primaryStat: 'str',
    primaryStatName: 'Força ou Destreza',
    saves: ['str', 'con'],
    armorProf: 'Todas as armaduras, escudos',
    weaponProf: 'Armas simples, armas marciais',
    subclassDefault: 'Campeão',
    spellcaster: false,
    startingAttacks: [
      { name: 'Espada Longa', type: 'Corpo-a-corpo', bonusStat: 'str', formula: '1d8', dmgType: 'Cortante', versatile: '1d10' },
      { name: 'Arco Curto', type: 'Distância (24/96m)', bonusStat: 'dex', formula: '1d6', dmgType: 'Perfurante' }
    ],
    features: ['Estilo de Luta (+1 CA Defesa ou +2 Dano)', 'Retomar o Fôlego (Cura 1d10 + Nível)'],
    desc: 'Mestres supremos das armas e armaduras, disciplinados em táticas marciais e inabaláveis na vanguarda do combate.'
  },
  {
    id: 'mago',
    name: 'Mago (Wizard)',
    hitDie: 'd6',
    hpBase: 6,
    primaryStat: 'int',
    primaryStatName: 'Inteligência',
    saves: ['int', 'wis'],
    armorProf: 'Nenhuma',
    weaponProf: 'Adagas, dardos, fundas, bordões, bestas leves',
    subclassDefault: 'Escola de Evocação',
    spellcaster: true,
    spellcastingAbility: 'int',
    startingAttacks: [
      { name: 'Raio de Fogo (Fire Bolt)', type: 'Magia de Ataque', bonusStat: 'int', formula: '1d10', dmgType: 'Fogo' },
      { name: 'Adaga de Prata', type: 'Corpo-a-corpo / Acuidade', bonusStat: 'dex', formula: '1d4', dmgType: 'Perfurante' }
    ],
    features: ['Grimório de Magias Arcanas', 'Recuperação Arcana (Recupera slots no descanso curto)', 'Ritual Casting'],
    desc: 'Estudiosos supremos que moldam o próprio tecido da realidade através de fórmulas, tomos e disciplina intelectual.'
  },
  {
    id: 'ladino',
    name: 'Ladino (Rogue)',
    hitDie: 'd8',
    hpBase: 8,
    primaryStat: 'dex',
    primaryStatName: 'Destreza',
    saves: ['dex', 'int'],
    armorProf: 'Armaduras leves',
    weaponProf: 'Armas simples, bestas de mão, espadas longas, rapieiras, espadas curtas',
    subclassDefault: 'Ladrão',
    spellcaster: false,
    startingAttacks: [
      { name: 'Rapieira Élfica', type: 'Acuidade', bonusStat: 'dex', formula: '1d8', dmgType: 'Perfurante' },
      { name: 'Arco Curto de Precisão', type: 'Distância (24/96m)', bonusStat: 'dex', formula: '1d6', dmgType: 'Perfurante' },
      { name: 'Ataque Furtivo (Sneak Attack)', type: 'Bônus Tático', bonusStat: 'dex', formula: '1d6 extra', dmgType: 'Dano Adicional' }
    ],
    features: ['Ataque Furtivo (+1d6 de dano com vantagem)', 'Ladinagem & Especialização em Perícias', 'Gíria de Ladrão'],
    desc: 'Especialistas em precisão, subterfúgio e exploração, atacando quando o oponente menos espera com letalidade cirúrgica.'
  },
  {
    id: 'clerigo',
    name: 'Clérigo (Cleric)',
    hitDie: 'd8',
    hpBase: 8,
    primaryStat: 'wis',
    primaryStatName: 'Sabedoria',
    saves: ['wis', 'cha'],
    armorProf: 'Armaduras leves, médias, escudos',
    weaponProf: 'Armas simples',
    subclassDefault: 'Domínio da Vida',
    spellcaster: true,
    spellcastingAbility: 'wis',
    startingAttacks: [
      { name: 'Chama Sagrada (Sacred Flame)', type: 'Magia (CD Salvaguarda Des)', bonusStat: 'wis', formula: '1d8', dmgType: 'Radiante' },
      { name: 'Maça de Aço Abençoada', type: 'Corpo-a-corpo', bonusStat: 'str', formula: '1d6', dmgType: 'Concussão' }
    ],
    features: ['Domínio Divino (Bônus de Cura ou Guerra)', 'Canalizar Divindade', 'Conjuração Divina'],
    desc: 'Condutores do poder divino dos deuses, trazendo cura milagrosa aos aliados e retribuição sagrada aos pecadores.'
  },
  {
    id: 'barbaro',
    name: 'Bárbaro (Barbarian)',
    hitDie: 'd12',
    hpBase: 12,
    primaryStat: 'str',
    primaryStatName: 'Força & Constituição',
    saves: ['str', 'con'],
    armorProf: 'Armaduras leves, médias, escudos',
    weaponProf: 'Armas simples, armas marciais',
    subclassDefault: 'Caminho do Furioso',
    spellcaster: false,
    startingAttacks: [
      { name: 'Machado Grande dos Ermos', type: 'Corpo-a-corpo Pesado', bonusStat: 'str', formula: '1d12', dmgType: 'Cortante' },
      { name: 'Machadinha de Arremesso', type: 'Corpo-a-corpo / Distância', bonusStat: 'str', formula: '1d6', dmgType: 'Cortante' }
    ],
    features: ['Fúria Primordial (Resistência a concussão/cortante/perfurante, +2 dano)', 'Defesa Sem Armadura (10 + DES + CON)'],
    desc: 'Guerreiros impetuosos alimentados por instinto puro e fúria primal, resistindo a ferimentos fatais com pura tenacidade.'
  },
  {
    id: 'paladino',
    name: 'Paladino (Paladin)',
    hitDie: 'd10',
    hpBase: 10,
    primaryStat: 'str',
    primaryStatName: 'Força & Carisma',
    saves: ['wis', 'cha'],
    armorProf: 'Todas as armaduras, escudos',
    weaponProf: 'Armas simples, armas marciais',
    subclassDefault: 'Juramento de Devoção',
    spellcaster: true,
    spellcastingAbility: 'cha',
    startingAttacks: [
      { name: 'Espada Longa Consagrada', type: 'Corpo-a-corpo Versátil', bonusStat: 'str', formula: '1d8', dmgType: 'Cortante', versatile: '1d10' },
      { name: 'Destruição Divina (Divine Smite)', type: 'Aura Radiante', bonusStat: 'cha', formula: '2d8 extra', dmgType: 'Radiante' }
    ],
    features: ['Sentido Divino (Detecta celestiais/íncubos/mortos-vivos)', 'Cura pelas Mãos (Reserva de cura)', 'Juramento Sagrado'],
    desc: 'Campeões jurados que unem maestria em armaduras pesadas com poder sagrado para purgar a escuridão.'
  },
  {
    id: 'bardo',
    name: 'Bardo (Bard)',
    hitDie: 'd8',
    hpBase: 8,
    primaryStat: 'cha',
    primaryStatName: 'Carisma & Destreza',
    saves: ['dex', 'cha'],
    armorProf: 'Armaduras leves',
    weaponProf: 'Armas simples, bestas de mão, espadas longas, rapieiras, espadas curtas',
    subclassDefault: 'Colégio da Bravura',
    spellcaster: true,
    spellcastingAbility: 'cha',
    startingAttacks: [
      { name: 'Zombaria Viciosa (Vicious Mockery)', type: 'Magia de Encantamento', bonusStat: 'cha', formula: '1d4 + Desvantagem', dmgType: 'Psíquico' },
      { name: 'Rapieira Decorada', type: 'Acuidade', bonusStat: 'dex', formula: '1d8', dmgType: 'Perfurante' }
    ],
    features: ['Inspiração de Bardo (Concede d6 aos aliados)', 'Pau pra Toda Obra (+1/2 proficiência em testes sem perícia)', 'Conjuração de Carisma'],
    desc: 'Artistas e contadores de histórias que despertam a magia presente nas cordas do universo e no coração das pessoas.'
  },
  {
    id: 'patrulheiro',
    name: 'Patrulheiro (Ranger)',
    hitDie: 'd10',
    hpBase: 10,
    primaryStat: 'dex',
    primaryStatName: 'Destreza & Sabedoria',
    saves: ['str', 'dex'],
    armorProf: 'Armaduras leves, médias, escudos',
    weaponProf: 'Armas simples, armas marciais',
    subclassDefault: 'Caçador',
    spellcaster: true,
    spellcastingAbility: 'wis',
    startingAttacks: [
      { name: 'Arco Longo Recurvado', type: 'Distância (45/180m)', bonusStat: 'dex', formula: '1d8', dmgType: 'Perfurante' },
      { name: 'Duas Espadas Curtas', type: 'Combate com Duas Armas', bonusStat: 'dex', formula: '1d6 / 1d6', dmgType: 'Perfurante' }
    ],
    features: ['Inimigo Favorito (Rastreio e conhecimento tático)', 'Explorador Natural (Terreno favorável, não se perde)', 'Rastreamento Rápido'],
    desc: 'Mestres das fronteiras selvagens e caçadores implacáveis que protegem a civilização dos perigos além do mapa.'
  },
  {
    id: 'monge',
    name: 'Monge (Monk)',
    hitDie: 'd8',
    hpBase: 8,
    primaryStat: 'dex',
    primaryStatName: 'Destreza & Sabedoria',
    saves: ['str', 'dex'],
    armorProf: 'Nenhuma',
    weaponProf: 'Armas simples, espadas curtas',
    subclassDefault: 'Caminho da Palma Aberta',
    spellcaster: false,
    startingAttacks: [
      { name: 'Golpe Desarmado Marcial', type: 'Artes Marciais', bonusStat: 'dex', formula: '1d4', dmgType: 'Concussão' },
      { name: 'Bordão de Bambu Reforçado', type: 'Versátil / Acuidade', bonusStat: 'dex', formula: '1d6', dmgType: 'Concussão', versatile: '1d8' }
    ],
    features: ['Defesa Sem Armadura (10 + DES + SAB)', 'Artes Marciais (Usa Destreza para ataques desarmados, ataque bônus)', 'Reserva de Energia Ki'],
    desc: 'Guerreiros espirituais que canalizam a energia ki de seus corpos em golpes rápidos como o relâmpago.'
  },
  {
    id: 'druida',
    name: 'Druida (Druid)',
    hitDie: 'd8',
    hpBase: 8,
    primaryStat: 'wis',
    primaryStatName: 'Sabedoria',
    saves: ['int', 'wis'],
    armorProf: 'Armaduras leves, médias, escudos (não metálicos)',
    weaponProf: 'Clavas, adagas, dardos, azagaias, maças, bordões, cimitarras, foices, fundas, lanças',
    subclassDefault: 'Círculo da Terra',
    spellcaster: true,
    spellcastingAbility: 'wis',
    startingAttacks: [
      { name: 'Bordão de Carvalho Shillelagh', type: 'Magia de Foco', bonusStat: 'wis', formula: '1d8', dmgType: 'Mágico de Concussão' },
      { name: 'Chicote de Espinhos (Thorn Whip)', type: 'Magia de Ataque (9m)', bonusStat: 'wis', formula: '1d6', dmgType: 'Perfurante + Puxão' }
    ],
    features: ['Druídico (Idioma secreto da natureza)', 'Forma Selvagem (Transformação em feras)', 'Magia Primordial'],
    desc: 'Guardiões da ordem ancestral do mundo natural, capazes de assumir formas de feras e conjurar tempestades da terra.'
  },
  {
    id: 'feiticeiro',
    name: 'Feiticeiro (Sorcerer)',
    hitDie: 'd6',
    hpBase: 6,
    primaryStat: 'cha',
    primaryStatName: 'Carisma & Constituição',
    saves: ['con', 'cha'],
    armorProf: 'Nenhuma',
    weaponProf: 'Adagas, dardos, fundas, bordões, bestas leves',
    subclassDefault: 'Linhagem Dracônica',
    spellcaster: true,
    spellcastingAbility: 'cha',
    startingAttacks: [
      { name: 'Raio de Fogo Dracônico', type: 'Magia de Ataque', bonusStat: 'cha', formula: '1d10', dmgType: 'Fogo' },
      { name: 'Adaga Ritualística', type: 'Acuidade', bonusStat: 'dex', formula: '1d4', dmgType: 'Perfurante' }
    ],
    features: ['Origem de Feitiçaria (Poder no sangue)', 'Pontos de Feitiçaria & Metamagia', 'Conjuração Inata'],
    desc: 'Portadores de magia inata transmitida por linhagens míticas, dragões ancestrais ou toques cósmicos extraordinários.'
  },
  {
    id: 'bruxo',
    name: 'Bruxo (Warlock)',
    hitDie: 'd8',
    hpBase: 8,
    primaryStat: 'cha',
    primaryStatName: 'Carisma',
    saves: ['wis', 'cha'],
    armorProf: 'Armaduras leves',
    weaponProf: 'Armas simples',
    subclassDefault: 'O Corruptor (Fiend)',
    spellcaster: true,
    spellcastingAbility: 'cha',
    startingAttacks: [
      { name: 'Disparo Místico (Eldritch Blast)', type: 'Magia de Ataque (36m)', bonusStat: 'cha', formula: '1d10', dmgType: 'Energia' },
      { name: 'Adaga de Pacto', type: 'Acuidade', bonusStat: 'dex', formula: '1d4', dmgType: 'Perfurante' }
    ],
    features: ['Patrono Transcendental (Pacto secreto)', 'Magia de Pacto (Slots que recuperam em descanso curto)', 'Invocações Místicas'],
    desc: 'Buscadores de conhecimento proibido que firmam barganhas arcanas com entidades colossais de outros planos.'
  }
];

export const BACKGROUNDS_DATA = [
  {
    id: 'acolito',
    name: 'Acólito',
    skills: ['Intuição', 'Religião'],
    gold: 15,
    equipment: 'Símbolo sagrado, livro de orações, 5 varetas de incenso, vestimentas cerimoniais, 15 PO',
    feature: 'Abrigo dos Fiéis: Acesso a templos e curas espirituais para si e companheiros de fé.'
  },
  {
    id: 'soldado',
    name: 'Soldado',
    skills: ['Atletismo', 'Intimidação'],
    gold: 10,
    equipment: 'Insígnia de patente, adaga de serviço, conjunto de dados, uniforme comum, 10 PO',
    feature: 'Patente Militar: Soldados e guardas reconhecem sua autoridade ou concedem passagem segura.'
  },
  {
    id: 'criminoso',
    name: 'Criminoso',
    skills: ['Enganação', 'Furtividade'],
    gold: 15,
    equipment: 'Pé de cabra, roupas escuras com capuz, ferramentas de ladrão, 15 PO',
    feature: 'Contato no Submundo: Rede de mensageiros e receptadores ilegais em qualquer cidade grande.'
  },
  {
    id: 'sabio',
    name: 'Sábio / Erudito',
    skills: ['Arcanismo', 'História'],
    gold: 10,
    equipment: 'Vidro de tinta, pena, faca pequena, carta com pergunta filosófica não respondida, 10 PO',
    feature: 'Pesquisador: Sabe exatamente onde e como desenterrar informações sobre tomos antigos.'
  },
  {
    id: 'heroi_povo',
    name: 'Herói do Povo',
    skills: ['Adestrar Animais', 'Sobrevivência'],
    gold: 10,
    equipment: 'Ferramentas de artesão, pá, panela de ferro, roupas rústicas, 10 PO',
    feature: 'Hospitalidade Rústica: Camponeses e fazendeiros sempre oferecem abrigo seguro e comida.'
  },
  {
    id: 'nobre',
    name: 'Nobre',
    skills: ['História', 'Persuasão'],
    gold: 25,
    equipment: 'Conjunto de roupas finas, anel de sinete, pergaminho de linhagem, bolsa com 25 PO',
    feature: 'Posição de Privilégio: Pessoas assumem que você tem direito de ser tratado com deferência e audiência com regentes.'
  },
  {
    id: 'orfao',
    name: 'Órfão',
    skills: ['Prestidigitação', 'Furtividade'],
    gold: 10,
    equipment: 'Faca pequena, mapa da cidade natal, pequeno rato de estimação, roupas comuns, 10 PO',
    feature: 'Segredos da Cidade: Conhece atalhos, becos e passagens secretas para se locomover o dobro da velocidade urbana.'
  },
  {
    id: 'artista',
    name: 'Artista',
    skills: ['Acrobacia', 'Atuação'],
    gold: 15,
    equipment: 'Instrumento musical à escolha, fantasia extravagante, 15 PO',
    feature: 'Por Demanda Popular: Encontra hospedagem e comida gratuitas em tavernas oferecendo apresentações.'
  }
];

export const POINT_BUY_COSTS = {
  8: 0,
  9: 1,
  10: 2,
  11: 3,
  12: 4,
  13: 5,
  14: 7,
  15: 9
};

// ============================================================================
// CHARGEN WIZARD CONTROLLER CLASS
// ============================================================================
class CharacterGeneratorModule {
  container: HTMLElement | null = null;
  currentStep = 1;
  selectedRace: any = null;
  selectedClass: any = null;
  selectedBg: any = null;
  statMethod = 'pointbuy';
  baseStats: Record<string, number> = { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 };
  pointsRemaining = 27;
  rolledPool: number[] = [];
  name = '';
  alignment = 'Neutro e Bom';
  level = 1;
  customBackstory = '';
  [key: string]: any;

  constructor() {
    this.container = null;
    this.currentStep = 1; // 1: Race, 2: Class, 3: Stats, 4: Background & Bio, 5: Review
    
    this.state = {
      raceId: 'humano',
      classId: 'guerreiro',
      subclass: 'Campeão',
      backgroundId: 'soldado',
      alignment: 'Neutro e Bom',
      characterName: '',
      level: 1,
      statMode: 'pointbuy', // 'pointbuy' | 'dice' | 'standard'
      baseStats: {
        str: 8,
        dex: 8,
        con: 8,
        int: 8,
        wis: 8,
        cha: 8
      },
      pointBuyRemaining: 27,
      diceRolls: [15, 14, 13, 12, 10, 8], // available rolled numbers
      assignedDice: {
        str: null,
        dex: null,
        con: null,
        int: null,
        wis: null,
        cha: null
      }
    };
  }

  init(containerId = 'chargen-view') {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.resetToDefaults();
    this.render();
  }

  resetToDefaults() {
    this.currentStep = 1;
    this.state = {
      raceId: 'humano',
      classId: 'guerreiro',
      subclass: 'Campeão',
      backgroundId: 'soldado',
      alignment: 'Neutro e Bom',
      characterName: 'Aventureiro Sem Nome',
      level: 1,
      statMode: 'pointbuy',
      baseStats: {
        str: 10,
        dex: 10,
        con: 10,
        int: 10,
        wis: 10,
        cha: 10
      },
      pointBuyRemaining: 15, // 27 - (2*6) = 15
      diceRolls: [15, 14, 13, 12, 10, 8],
      assignedDice: {
        str: 15,
        dex: 14,
        con: 13,
        int: 12,
        wis: 10,
        cha: 8
      }
    };
  }

  // --- RENDER DISPATCHER ---
  render() {
    if (!this.container) return;

    this.container.innerHTML = `
      <div class="space-y-6 max-w-5xl mx-auto">

        <!-- Wizard Top Header & Breadcrumb -->
        <div class="arcane-panel p-5 rounded-2xl border border-amber-500/30 shadow-2xl relative overflow-hidden">
          <div class="absolute -right-10 -top-10 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <span class="text-[11px] font-mono tracking-widest text-amber-400 font-bold uppercase block mb-1">
                ✦ Motor de Criação Canônico SRD 5.1
              </span>
              <h2 class="text-xl sm:text-2xl font-black font-arcane text-slate-100 flex items-center gap-2">
                <span>🎲</span> Gerador de Fichas de Personagem
              </h2>
            </div>

            <!-- Quick Action: Roll Random Character -->
            <div class="flex items-center gap-2">
              <button 
                id="btn-chargen-random" 
                class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-950/80 to-purple-900/80 hover:from-purple-800 hover:to-purple-700 border border-purple-500/50 text-xs font-bold text-purple-200 transition-all flex items-center gap-1.5 shadow"
                title="Gera instantaneamente uma combinação válida de Raça, Classe e Atributos">
                <span>⚡</span> Gerar Aleatório Rápido
              </button>
            </div>
          </div>

          <!-- Wizard Progress Bar & Step Tabs -->
          <div class="grid grid-cols-5 gap-2 pt-4">
            ${this.renderStepTab(1, '1. Raça', '🧬')}
            ${this.renderStepTab(2, '2. Classe', '⚔️')}
            ${this.renderStepTab(3, '3. Atributos', '📊')}
            ${this.renderStepTab(4, '4. Detalhes', '📜')}
            ${this.renderStepTab(5, '5. Revisão', '✨')}
          </div>
        </div>

        <!-- Wizard Dynamic Step Content Container -->
        <div id="chargen-step-stage" class="min-h-[420px]">
          ${this.renderCurrentStepContent()}
        </div>

        <!-- Wizard Navigation Controls (Back / Next) -->
        <div class="flex items-center justify-between p-4 rounded-xl bg-slate-950/80 border border-slate-800">
          <button 
            id="btn-chargen-prev" 
            class="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 transition-all flex items-center gap-1.5 ${this.currentStep === 1 ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''}">
            <span>&larr;</span> Voltar
          </button>

          <div class="text-xs text-slate-400 font-medium">
            Passo <strong class="text-amber-300 font-bold">${this.currentStep}</strong> de 5
          </div>

          ${this.currentStep < 5 ? `
            <button 
              id="btn-chargen-next" 
              class="px-5 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-lg shadow-amber-500/20">
              Próximo Passo <span>&rarr;</span>
            </button>
          ` : `
            <button 
              id="btn-chargen-finish" 
              class="px-6 py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-xl shadow-emerald-500/30 animate-pulse">
              <span>⚡</span> Salvar & Jogar com esta Ficha!
            </button>
          `}
        </div>

      </div>
    `;

    this.bindEvents();
  }

  renderStepTab(stepNum, title, icon) {
    const isActive = this.currentStep === stepNum;
    const isPast = this.currentStep > stepNum;

    let style = 'bg-slate-950/60 border-slate-800 text-slate-500';
    if (isActive) {
      style = 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold shadow-md shadow-amber-500/10';
    } else if (isPast) {
      style = 'bg-slate-900/80 border-slate-700 text-slate-300 hover:border-amber-500/50 cursor-pointer';
    }

    return `
      <div 
        data-step-btn="${stepNum}" 
        class="p-2.5 rounded-xl border text-center transition-all ${style} flex flex-col sm:flex-row items-center justify-center gap-1.5">
        <span class="text-base">${icon}</span>
        <span class="text-[11px] truncate">${escapeHtml(title)}</span>
      </div>
    `;
  }

  renderCurrentStepContent() {
    switch (this.currentStep) {
      case 1:
        return this.renderStep1Race();
      case 2:
        return this.renderStep2Class();
      case 3:
        return this.renderStep3Stats();
      case 4:
        return this.renderStep4Background();
      case 5:
        return this.renderStep5Review();
      default:
        return '';
    }
  }

  // ============================================================================
  // STEP 1: RACE SELECTION
  // ============================================================================
  renderStep1Race() {
    const selected = RACES_DATA.find(r => r.id === this.state.raceId) || RACES_DATA[0];

    return `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
        <!-- Race List Selector -->
        <div class="lg:col-span-2 space-y-3">
          <div class="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 class="font-arcane font-bold text-base text-amber-300">
              Escolha a Linhagem Ancestral (Raça)
            </h3>
            <span class="text-xs text-slate-400">15 Raças SRD 5.1</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[480px] overflow-y-auto pr-1">
            ${RACES_DATA.map(r => {
              const isSelected = r.id === this.state.raceId;
              return `
                <div 
                  data-select-race="${r.id}" 
                  class="p-3.5 rounded-xl border transition-all cursor-pointer ${isSelected ? 'bg-amber-950/40 border-amber-500 shadow-md shadow-amber-500/10 text-amber-200' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-900'}">
                  <div class="flex items-center justify-between mb-1">
                    <h4 class="font-arcane font-bold text-sm text-slate-100 ${isSelected ? 'text-amber-300' : ''}">
                      ${escapeHtml(r.name)}
                    </h4>
                    <span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 font-mono text-slate-400">
                      ${r.speed}
                    </span>
                  </div>
                  <p class="text-[11px] text-amber-400 font-medium line-clamp-1 mb-1.5">
                    ✦ ${escapeHtml(r.bonusDesc)}
                  </p>
                  <p class="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                    ${escapeHtml(r.desc)}
                  </p>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Selected Race Detailed Overview -->
        <div class="arcane-panel p-5 rounded-2xl border border-amber-500/20 flex flex-col justify-between">
          <div>
            <div class="text-[10px] uppercase font-bold text-amber-400 tracking-wider mb-1">Linhagem Selecionada</div>
            <h3 class="font-arcane font-black text-xl text-slate-100 mb-2">
              ${escapeHtml(selected.name)}
            </h3>

            <div class="p-3 rounded-xl bg-slate-950/80 border border-amber-500/30 mb-4">
              <span class="text-[11px] text-slate-400 block font-mono">Bônus de Atributo Inatos:</span>
              <div class="text-xs font-bold text-emerald-400 mt-1">
                ${escapeHtml(selected.bonusDesc)}
              </div>
            </div>

            <div class="space-y-2 mb-4 text-xs text-slate-300">
              <div><strong class="text-slate-400">Deslocamento:</strong> ${selected.speed} (Grid 5 pés)</div>
              <div><strong class="text-slate-400">Tamanho:</strong> ${selected.size}</div>
            </div>

            <div class="border-t border-slate-800 pt-3 mb-4">
              <div class="text-xs font-bold text-purple-300 mb-2">Traços & Peculiaridades Raciais:</div>
              <ul class="space-y-1.5 text-xs text-slate-300">
                ${selected.traits.map(t => `<li class="flex items-start gap-1.5"><span class="text-amber-400 mt-0.5">✦</span><span>${escapeHtml(t)}</span></li>`).join('')}
              </ul>
            </div>

            <p class="text-xs text-slate-400 leading-relaxed italic border-t border-slate-800 pt-3">
              "${escapeHtml(selected.desc)}"
            </p>
          </div>

          <div class="pt-4 mt-4 border-t border-slate-800/80 text-[11px] text-emerald-400 font-mono">
            ✓ Pronto para o Passo 2: Classe
          </div>
        </div>
      </div>
    `;
  }

  // ============================================================================
  // STEP 2: CLASS SELECTION
  // ============================================================================
  renderStep2Class() {
    const selected = CLASSES_DATA.find(c => c.id === this.state.classId) || CLASSES_DATA[0];

    return `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
        <!-- Class List Selector -->
        <div class="lg:col-span-2 space-y-3">
          <div class="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 class="font-arcane font-bold text-base text-amber-300">
              Escolha a Vocação de Combate (Classe)
            </h3>
            <span class="text-xs text-slate-400">12 Classes Oficiais SRD 5.1</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[480px] overflow-y-auto pr-1">
            ${CLASSES_DATA.map(c => {
              const isSelected = c.id === this.state.classId;
              return `
                <div 
                  data-select-class="${c.id}" 
                  class="p-3.5 rounded-xl border transition-all cursor-pointer ${isSelected ? 'bg-purple-950/40 border-purple-500 shadow-md shadow-purple-500/10 text-purple-200' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-900'}">
                  <div class="flex items-center justify-between mb-1">
                    <h4 class="font-arcane font-bold text-sm text-slate-100 ${isSelected ? 'text-purple-300' : ''}">
                      ${escapeHtml(c.name)}
                    </h4>
                    <span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 font-mono text-amber-300 font-bold">
                      ${c.hitDie}
                    </span>
                  </div>
                  <p class="text-[11px] text-purple-400 font-medium mb-1">
                    Atributo Chave: ${escapeHtml(c.primaryStatName)}
                  </p>
                  <p class="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                    ${escapeHtml(c.desc)}
                  </p>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Selected Class Detailed Overview -->
        <div class="arcane-panel p-5 rounded-2xl border border-purple-500/20 flex flex-col justify-between">
          <div>
            <div class="text-[10px] uppercase font-bold text-purple-400 tracking-wider mb-1">Vocação Selecionada</div>
            <h3 class="font-arcane font-black text-xl text-slate-100 mb-2">
              ${escapeHtml(selected.name)}
            </h3>

            <div class="grid grid-cols-2 gap-2 p-3 rounded-xl bg-slate-950/80 border border-slate-800 mb-4 text-xs">
              <div>
                <span class="text-slate-400 block text-[10px]">Dado de Vida:</span>
                <strong class="text-amber-400 text-sm font-mono">${selected.hitDie}</strong> (PV base: ${selected.hpBase})
              </div>
              <div>
                <span class="text-slate-400 block text-[10px]">Salvaguardas:</span>
                <strong class="text-cyan-400 uppercase font-mono">${selected.saves.join(', ')}</strong>
              </div>
            </div>

            <div class="space-y-2 mb-4 text-xs text-slate-300">
              <div><strong class="text-slate-400">Armaduras:</strong> ${escapeHtml(selected.armorProf)}</div>
              <div><strong class="text-slate-400">Armas:</strong> ${escapeHtml(selected.weaponProf)}</div>
              <div><strong class="text-slate-400">Tipo:</strong> ${selected.spellcaster ? '✨ Conjurador de Magias' : '⚔️ Combatente Marcial'}</div>
            </div>

            <div class="border-t border-slate-800 pt-3 mb-4">
              <div class="text-xs font-bold text-amber-300 mb-2">Características Iniciais de 1º Nível:</div>
              <ul class="space-y-1.5 text-xs text-slate-300">
                ${selected.features.map(f => `<li class="flex items-start gap-1.5"><span class="text-purple-400 mt-0.5">✦</span><span>${escapeHtml(f)}</span></li>`).join('')}
              </ul>
            </div>

            <p class="text-xs text-slate-400 leading-relaxed italic border-t border-slate-800 pt-3">
              "${escapeHtml(selected.desc)}"
            </p>
          </div>

          <div class="pt-4 mt-4 border-t border-slate-800/80 text-[11px] text-emerald-400 font-mono">
            ✓ Pronto para o Passo 3: Atributos
          </div>
        </div>
      </div>
    `;
  }

  // ============================================================================
  // STEP 3: ABILITY SCORES (POINT BUY / 4D6 DICE / STANDARD ARRAY)
  // ============================================================================
  renderStep3Stats() {
    const race = RACES_DATA.find(r => r.id === this.state.raceId) || RACES_DATA[0];
    const statKeys = [
      { key: 'str', label: 'Força (STR)', hint: 'Poder físico e ataques corpo-a-corpo' },
      { key: 'dex', label: 'Destreza (DEX)', hint: 'Agilidade, CA, iniciativa e reflexos' },
      { key: 'con', label: 'Constituição (CON)', hint: 'Pontos de vida e resistência' },
      { key: 'int', label: 'Inteligência (INT)', hint: 'Conhecimento arcano e investigação' },
      { key: 'wis', label: 'Sabedoria (WIS)', hint: 'Percepção e intuição' },
      { key: 'cha', label: 'Carisma (CHA)', hint: 'Persuasão, liderança e presença' }
    ];

    return `
      <div class="space-y-6 animate-in fade-in duration-200">
        
        <!-- Mode Switch Header -->
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div>
            <h3 class="font-arcane font-bold text-base text-amber-300">
              Definição de Atributos & Modificadores
            </h3>
            <p class="text-xs text-slate-400">
              Escolha seu método de distribuição preferido para os 6 atributos canônicos.
            </p>
          </div>

          <div class="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800">
            <button 
              data-stat-mode="pointbuy" 
              class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${this.state.statMode === 'pointbuy' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-slate-200'}">
              Point Buy (27 pts)
            </button>
            <button 
              data-stat-mode="dice" 
              class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${this.state.statMode === 'dice' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-slate-200'}">
              Rolagem 4d6 Drop Lowest 🎲
            </button>
            <button 
              data-stat-mode="standard" 
              class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${this.state.statMode === 'standard' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-slate-200'}">
              Array Padrão
            </button>
          </div>
        </div>

        ${this.state.statMode === 'pointbuy' ? `
          <!-- Point Buy Remaining Counter -->
          <div class="flex items-center justify-between p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/40">
            <div class="flex items-center gap-2">
              <span class="text-amber-400 text-lg">⚖️</span>
              <div>
                <span class="text-xs text-amber-300 font-bold">Pontos Restantes de Point Buy:</span>
                <span class="text-sm font-black font-mono ml-2 ${this.state.pointBuyRemaining === 0 ? 'text-emerald-400' : this.state.pointBuyRemaining < 0 ? 'text-red-400' : 'text-amber-300'}">
                  ${this.state.pointBuyRemaining} / 27
                </span>
              </div>
            </div>
            <span class="text-[11px] text-slate-400">Base mínima: 8 | Máxima: 15</span>
          </div>
        ` : this.state.statMode === 'dice' ? `
          <!-- 4d6 Roller Control -->
          <div class="p-3.5 rounded-xl bg-purple-950/30 border border-purple-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <span class="text-purple-400 text-lg">🎲</span>
              <div>
                <span class="text-xs text-purple-300 font-bold">Valores Rolados (4d6 drop lowest):</span>
                <span class="text-sm font-black font-mono ml-2 text-amber-300">
                  [${this.state.diceRolls.join(', ')}]
                </span>
              </div>
            </div>
            <button 
              id="btn-reroll-all-4d6" 
              class="px-3.5 py-1.5 rounded-lg bg-purple-900/80 hover:bg-purple-800 border border-purple-600 text-xs font-bold text-purple-200 transition-all flex items-center gap-1.5 shadow">
              <span>🎲</span> Rolar Todos os Dados Novamente
            </button>
          </div>
        ` : `
          <!-- Standard Array Notice -->
          <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 flex items-center gap-2">
            <span>📋</span> Array Padrão Canônico D&D 5e: <strong>[15, 14, 13, 12, 10, 8]</strong> atribuído estrategicamente à sua classe.
          </div>
        `}

        <!-- 6 Stat Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${statKeys.map(({ key, label, hint }) => {
            const baseVal = this.state.baseStats[key] || 10;
            const racialBonus = race.bonuses?.[key] || 0;
            const finalVal = baseVal + racialBonus;
            const modStr = calculateModifier(finalVal);
            const modNum = calculateModifierNum(finalVal);

            return `
              <div class="arcane-panel p-4 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-amber-500/30 transition-all">
                <div>
                  <div class="flex items-center justify-between mb-1">
                    <h4 class="font-arcane font-bold text-sm text-slate-200">${escapeHtml(label)}</h4>
                    <span class="text-xs font-mono font-black ${modNum >= 0 ? 'text-amber-400' : 'text-red-400'} px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                      Mod ${modStr}
                    </span>
                  </div>
                  <p class="text-[10px] text-slate-400 line-clamp-1 mb-3">${escapeHtml(hint)}</p>
                </div>

                <div class="pt-3 border-t border-slate-800/80">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-xs text-slate-400">Total Final:</span>
                    <div class="flex items-center gap-1 font-mono">
                      <span class="text-base font-black text-slate-100">${finalVal}</span>
                      ${racialBonus > 0 ? `<span class="text-[11px] text-emerald-400 font-bold">(+${racialBonus} ${escapeHtml(race.name)})</span>` : ''}
                    </div>
                  </div>

                  ${this.state.statMode === 'pointbuy' ? `
                    <!-- Point Buy Up / Down Controls -->
                    <div class="flex items-center justify-between pt-1">
                      <span class="text-[11px] text-slate-500">Base: <strong class="text-slate-300">${baseVal}</strong></span>
                      <div class="flex items-center gap-1.5">
                        <button 
                          data-stat-dec="${key}" 
                          class="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold text-xs flex items-center justify-center transition-all ${baseVal <= 8 ? 'opacity-40 pointer-events-none' : ''}">
                          -
                        </button>
                        <span class="w-8 text-center font-mono font-bold text-xs text-amber-300">${baseVal}</span>
                        <button 
                          data-stat-inc="${key}" 
                          class="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold text-xs flex items-center justify-center transition-all ${baseVal >= 15 ? 'opacity-40 pointer-events-none' : ''}">
                          +
                        </button>
                      </div>
                    </div>
                  ` : `
                    <!-- Direct Selector for Dice/Standard Array -->
                    <div class="flex items-center justify-between pt-1">
                      <span class="text-[11px] text-slate-500">Valor Base:</span>
                      <select 
                        data-stat-select="${key}" 
                        class="bg-slate-900 border border-slate-700 text-xs text-amber-300 rounded px-2 py-1 font-mono font-bold focus:outline-none focus:border-amber-500">
                        ${[18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8].map(n => `
                          <option value="${n}" ${baseVal === n ? 'selected' : ''}>${n}</option>
                        `).join('')}
                      </select>
                    </div>
                  `}
                </div>
              </div>
            `;
          }).join('')}
        </div>

      </div>
    `;
  }

  // ============================================================================
  // STEP 4: BACKGROUND, BIO & DETAILS
  // ============================================================================
  renderStep4Background() {
    const selectedBg = BACKGROUNDS_DATA.find(b => b.id === this.state.backgroundId) || BACKGROUNDS_DATA[0];

    return `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
        
        <!-- Backgrounds List Selector -->
        <div class="lg:col-span-2 space-y-4">
          <div class="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 class="font-arcane font-bold text-base text-amber-300">
              Antecedente & Origem Social
            </h3>
            <span class="text-xs text-slate-400">Perícias & Equipamento</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto pr-1">
            ${BACKGROUNDS_DATA.map(b => {
              const isSelected = b.id === this.state.backgroundId;
              return `
                <div 
                  data-select-bg="${b.id}" 
                  class="p-3 rounded-xl border transition-all cursor-pointer ${isSelected ? 'bg-amber-950/40 border-amber-500 shadow-md text-amber-200' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300'}">
                  <div class="flex items-center justify-between mb-1">
                    <h4 class="font-arcane font-bold text-xs text-slate-100 ${isSelected ? 'text-amber-300' : ''}">${escapeHtml(b.name)}</h4>
                    <span class="text-[10px] font-mono text-emerald-400">+${b.gold} PO</span>
                  </div>
                  <p class="text-[10px] text-purple-400 font-medium line-clamp-1 mb-1">
                    Perícias: ${b.skills.join(', ')}
                  </p>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Character Identity Inputs -->
          <div class="arcane-panel p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 class="font-arcane font-bold text-sm text-slate-200 pb-2 border-b border-slate-800">
              Identidade do Personagem
            </h4>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="text-[11px] text-slate-400 block mb-1">Nome do Personagem:</label>
                <input 
                  type="text" 
                  id="chargen-input-name" 
                  value="${escapeHtml(this.state.characterName)}" 
                  placeholder="Ex: Aldor Martelo-de-Ferro" 
                  class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 font-medium"
                />
              </div>

              <div>
                <label class="text-[11px] text-slate-400 block mb-1">Tendência Moral (Alinhamento):</label>
                <select 
                  id="chargen-select-alignment" 
                  class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500 font-medium">
                  <option value="Leal e Bom" ${this.state.alignment === 'Leal e Bom' ? 'selected' : ''}>Leal e Bom (Lawful Good)</option>
                  <option value="Neutro e Bom" ${this.state.alignment === 'Neutro e Bom' ? 'selected' : ''}>Neutro e Bom (Neutral Good)</option>
                  <option value="Caótico e Bom" ${this.state.alignment === 'Caótico e Bom' ? 'selected' : ''}>Caótico e Bom (Chaotic Good)</option>
                  <option value="Leal e Neutro" ${this.state.alignment === 'Leal e Neutro' ? 'selected' : ''}>Leal e Neutro (Lawful Neutral)</option>
                  <option value="Neutro Puro" ${this.state.alignment === 'Neutro Puro' ? 'selected' : ''}>Neutro Puro (True Neutral)</option>
                  <option value="Caótico e Neutro" ${this.state.alignment === 'Caótico e Neutro' ? 'selected' : ''}>Caótico e Neutro (Chaotic Neutral)</option>
                  <option value="Leal e Mau" ${this.state.alignment === 'Leal e Mau' ? 'selected' : ''}>Leal e Mau (Lawful Evil)</option>
                  <option value="Neutro e Mau" ${this.state.alignment === 'Neutro e Mau' ? 'selected' : ''}>Neutro e Mau (Neutral Evil)</option>
                  <option value="Caótico e Mau" ${this.state.alignment === 'Caótico e Mau' ? 'selected' : ''}>Caótico e Mau (Chaotic Evil)</option>
                </select>
              </div>
            </div>
          </div>

        </div>

        <!-- Selected Background Overview -->
        <div class="arcane-panel p-5 rounded-2xl border border-amber-500/20 flex flex-col justify-between">
          <div>
            <div class="text-[10px] uppercase font-bold text-amber-400 tracking-wider mb-1">Antecedente Selecionado</div>
            <h3 class="font-arcane font-black text-xl text-slate-100 mb-2">
              ${escapeHtml(selectedBg.name)}
            </h3>

            <div class="space-y-3 mb-4 text-xs text-slate-300">
              <div>
                <span class="text-slate-400 block text-[10px]">Perícias Treinadas Concedidas:</span>
                <div class="flex items-center gap-1.5 mt-1">
                  ${selectedBg.skills.map(s => `<span class="px-2 py-0.5 rounded bg-purple-950 border border-purple-600/50 text-purple-300 font-medium">${escapeHtml(s)}</span>`).join('')}
                </div>
              </div>

              <div>
                <span class="text-slate-400 block text-[10px]">Ouro Inicial na Algibeira:</span>
                <strong class="text-amber-400 font-mono text-sm">${selectedBg.gold} PO</strong>
              </div>

              <div>
                <span class="text-slate-400 block text-[10px]">Equipamento Inicial Típico:</span>
                <p class="text-slate-300 text-[11px] leading-relaxed">${escapeHtml(selectedBg.equipment)}</p>
              </div>
            </div>

            <div class="border-t border-slate-800 pt-3">
              <div class="text-xs font-bold text-amber-300 mb-1">Característica Especial:</div>
              <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(selectedBg.feature)}</p>
            </div>
          </div>

          <div class="pt-4 mt-4 border-t border-slate-800/80 text-[11px] text-emerald-400 font-mono">
            ✓ Pronto para o Passo 5: Revisão Final
          </div>
        </div>

      </div>
    `;
  }

  // ============================================================================
  // STEP 5: REVIEW & DIRECT PERSISTENCE
  // ============================================================================
  renderStep5Review() {
    const race = RACES_DATA.find(r => r.id === this.state.raceId) || RACES_DATA[0];
    const cls = CLASSES_DATA.find(c => c.id === this.state.classId) || CLASSES_DATA[0];
    const bg = BACKGROUNDS_DATA.find(b => b.id === this.state.backgroundId) || BACKGROUNDS_DATA[0];

    // Calculate final scores & modifiers
    const finalStats: any = {};
    const modifiers: Record<string, number> = {};
    ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(k => {
      const base = this.state.baseStats[k] || 10;
      const bBonus = race.bonuses?.[k] || 0;
      finalStats[k] = base + bBonus;
      modifiers[k] = calculateModifierNum(finalStats[k]);
    });

    // Calculated derived combat values
    const conMod = modifiers.con;
    const dexMod = modifiers.dex;
    const hpMax = cls.hpBase + conMod;
    const acBase = 10 + dexMod; // unarmored base
    const speed = race.speed;
    const profBonus = 2; // Level 1 is always +2

    return `
      <div class="space-y-6 animate-in fade-in duration-200">
        
        <!-- Hero Summary Card -->
        <div class="arcane-panel p-6 rounded-2xl border border-amber-500/30 shadow-2xl relative overflow-hidden">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-purple-600 flex items-center justify-center text-3xl font-black font-arcane text-slate-950 shadow-xl border border-amber-400">
                ${escapeHtml((this.state.characterName || 'H').charAt(0).toUpperCase())}
              </div>
              <div>
                <h3 class="text-xl sm:text-2xl font-black font-arcane text-amber-300">
                  ${escapeHtml(this.state.characterName || 'Aventureiro Sem Nome')}
                </h3>
                <div class="text-xs text-slate-400 flex flex-wrap items-center gap-2 mt-0.5">
                  <span class="text-slate-200 font-medium">${escapeHtml(race.name)}</span>
                  <span>•</span>
                  <span class="text-purple-400 font-bold">${escapeHtml(cls.name)} Nível 1</span>
                  <span>•</span>
                  <span class="text-cyan-400">${escapeHtml(bg.name)}</span>
                  <span>•</span>
                  <span class="text-slate-400">${escapeHtml(this.state.alignment)}</span>
                </div>
              </div>
            </div>

            <!-- Export JSON Button -->
            <button 
              id="btn-chargen-download-json" 
              class="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 transition-all flex items-center gap-1.5 shadow">
              <span>📄</span> Baixar Ficha (JSON)
            </button>
          </div>

          <!-- Tactical Derived Vitals Grid -->
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-4">
            <div class="p-3 rounded-xl bg-slate-950/80 border border-red-500/30 text-center">
              <span class="text-[10px] uppercase font-bold text-red-400 tracking-wider block">Pontos de Vida</span>
              <div class="text-xl font-black font-mono text-slate-100 mt-0.5">${hpMax} PV</div>
              <span class="text-[10px] text-slate-500">Dado: 1${cls.hitDie} + ${conMod}</span>
            </div>

            <div class="p-3 rounded-xl bg-slate-950/80 border border-amber-500/30 text-center">
              <span class="text-[10px] uppercase font-bold text-amber-400 tracking-wider block">Classe de Armadura</span>
              <div class="text-xl font-black font-mono text-slate-100 mt-0.5">${acBase} CA</div>
              <span class="text-[10px] text-slate-500">10 + Mod DES (${calculateModifier(finalStats.dex)})</span>
            </div>

            <div class="p-3 rounded-xl bg-slate-950/80 border border-cyan-500/30 text-center">
              <span class="text-[10px] uppercase font-bold text-cyan-400 tracking-wider block">Iniciativa</span>
              <div class="text-xl font-black font-mono text-slate-100 mt-0.5">${calculateModifier(finalStats.dex)}</div>
              <span class="text-[10px] text-slate-500">Mod Destreza</span>
            </div>

            <div class="p-3 rounded-xl bg-slate-950/80 border border-purple-500/30 text-center">
              <span class="text-[10px] uppercase font-bold text-purple-400 tracking-wider block">Deslocamento</span>
              <div class="text-xl font-black font-mono text-slate-100 mt-0.5">${speed}</div>
              <span class="text-[10px] text-slate-500">Linhagem ${race.name}</span>
            </div>

            <div class="p-3 rounded-xl bg-slate-950/80 border border-emerald-500/30 text-center col-span-2 sm:col-span-1">
              <span class="text-[10px] uppercase font-bold text-emerald-400 tracking-wider block">Bônus Proficiência</span>
              <div class="text-xl font-black font-mono text-slate-100 mt-0.5">+${profBonus}</div>
              <span class="text-[10px] text-slate-500">1º Nível Oficial</span>
            </div>
          </div>
        </div>

        <!-- 6 Final Stats Matrix -->
        <div class="grid grid-cols-2 sm:grid-cols-6 gap-3">
          ${['str', 'dex', 'con', 'int', 'wis', 'cha'].map(k => {
            const val = finalStats[k];
            const mod = calculateModifier(val);
            const isSave = cls.saves.includes(k);
            return `
              <div class="p-3 rounded-xl bg-slate-900/90 border ${isSave ? 'border-amber-500/50 bg-amber-950/20' : 'border-slate-800'} text-center">
                <span class="text-[10px] font-mono font-bold text-slate-400 uppercase block">${k}</span>
                <div class="text-xl font-black font-mono text-slate-100 my-0.5">${val}</div>
                <div class="text-xs font-bold text-amber-400">${mod}</div>
                ${isSave ? `<span class="inline-block mt-1 text-[9px] px-1.5 py-0.2 rounded bg-amber-500/30 text-amber-300 font-mono">Salvaguarda</span>` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <!-- Attacks & Features Preview -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="arcane-panel p-4 rounded-xl border border-slate-800">
            <h4 class="font-arcane font-bold text-sm text-amber-300 mb-2.5 pb-2 border-b border-slate-800 flex items-center gap-1.5">
              <span>⚔️</span> Ações de Ataque Iniciais
            </h4>
            <div class="space-y-2">
              ${cls.startingAttacks.map(atk => {
                const statKey = atk.bonusStat || 'str';
                const modVal = modifiers[statKey] || 0;
                const totalAttackBonus = `+${profBonus + modVal}`;
                return `
                  <div class="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs">
                    <div>
                      <strong class="text-slate-100">${escapeHtml(atk.name)}</strong>
                      <span class="text-[10px] text-slate-400 block">${escapeHtml(atk.type)}</span>
                    </div>
                    <div class="text-right font-mono">
                      <span class="text-amber-400 font-bold">${totalAttackBonus} acerto</span>
                      <span class="text-[11px] text-purple-300 block">${atk.formula} ${escapeHtml(atk.dmgType)}</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="arcane-panel p-4 rounded-xl border border-slate-800">
            <h4 class="font-arcane font-bold text-sm text-purple-300 mb-2.5 pb-2 border-b border-slate-800 flex items-center gap-1.5">
              <span>✨</span> Perícias & Equipamento
            </h4>
            <div class="space-y-2 text-xs text-slate-300">
              <div>
                <strong class="text-slate-400 block text-[11px]">Perícias Treinadas:</strong>
                <div class="flex flex-wrap gap-1 mt-1">
                  ${bg.skills.map(s => `<span class="px-2 py-0.5 rounded bg-purple-950 border border-purple-500/40 text-purple-200 text-[10px] font-medium">${escapeHtml(s)}</span>`).join('')}
                </div>
              </div>
              <div class="pt-2 border-t border-slate-800">
                <strong class="text-slate-400 block text-[11px]">Equipamento & Ouro:</strong>
                <p class="text-[11px] text-slate-300">${escapeHtml(bg.equipment)}</p>
                <span class="text-amber-400 font-mono font-bold mt-1 inline-block">${bg.gold} Peças de Ouro (PO)</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    `;
  }

  // ============================================================================
  // EVENT BINDINGS
  // ============================================================================
  bindEvents() {
    if (!this.container) return;

    // Step navigation tabs
    this.container.querySelectorAll<any>('[data-step-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        const step = parseInt(btn.dataset.stepBtn, 10);
        this.currentStep = step;
        sound.playClick();
        this.render();
      });
    });

    // Prev / Next controls
    const prevBtn = this.container.querySelector('#btn-chargen-prev');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (this.currentStep > 1) {
          this.currentStep--;
          sound.playClick();
          this.render();
        }
      });
    }

    const nextBtn = this.container.querySelector('#btn-chargen-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (this.currentStep < 5) {
          this.currentStep++;
          sound.playClick();
          this.render();
        }
      });
    }

    // Step 1: Race selection
    this.container.querySelectorAll<any>('[data-select-race]').forEach(el => {
      el.addEventListener('click', () => {
        this.state.raceId = el.dataset.selectRace;
        sound.playClick();
        this.render();
      });
    });

    // Step 2: Class selection
    this.container.querySelectorAll<any>('[data-select-class]').forEach(el => {
      el.addEventListener('click', () => {
        this.state.classId = el.dataset.selectClass;
        sound.playClick();
        this.render();
      });
    });

    // Step 3: Stat mode toggle
    this.container.querySelectorAll<any>('[data-stat-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.statMode = btn.dataset.statMode;
        sound.playClick();
        if (this.state.statMode === 'standard') {
          this.state.baseStats = { str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 };
        }
        this.render();
      });
    });

    // Step 3: Point buy inc/dec
    this.container.querySelectorAll<any>('[data-stat-inc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.statInc;
        const current = this.state.baseStats[key];
        if (current < 15) {
          const next = current + 1;
          const costDiff = POINT_BUY_COSTS[next] - POINT_BUY_COSTS[current];
          if (this.state.pointBuyRemaining >= costDiff) {
            this.state.baseStats[key] = next;
            this.state.pointBuyRemaining -= costDiff;
            sound.playClick();
            this.render();
          } else {
            showToast('Pontos insuficientes de Point Buy!', 'warning');
          }
        }
      });
    });

    this.container.querySelectorAll<any>('[data-stat-dec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.statDec;
        const current = this.state.baseStats[key];
        if (current > 8) {
          const prev = current - 1;
          const costDiff = POINT_BUY_COSTS[current] - POINT_BUY_COSTS[prev];
          this.state.baseStats[key] = prev;
          this.state.pointBuyRemaining += costDiff;
          sound.playClick();
          this.render();
        }
      });
    });

    // Step 3: Direct stat select
    this.container.querySelectorAll<any>('[data-stat-select]').forEach(select => {
      select.addEventListener('change', (e) => {
        const key = select.dataset.statSelect;
        this.state.baseStats[key] = parseInt((e.target as any).value, 10) || 10;
        sound.playClick();
        this.render();
      });
    });

    // Step 3: Reroll 4d6 button
    const rerollBtn = this.container.querySelector('#btn-reroll-all-4d6');
    if (rerollBtn) {
      rerollBtn.addEventListener('click', () => {
        sound.playDiceRoll();
        const rolls = [];
        for (let i = 0; i < 6; i++) {
          const dice4 = [
            Math.floor(Math.random() * 6) + 1,
            Math.floor(Math.random() * 6) + 1,
            Math.floor(Math.random() * 6) + 1,
            Math.floor(Math.random() * 6) + 1
          ];
          dice4.sort((a, b) => a - b);
          const sum = dice4[1] + dice4[2] + dice4[3];
          rolls.push(sum);
        }
        rolls.sort((a, b) => b - a);
        this.state.diceRolls = rolls;
        const keys = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
        keys.forEach((k, idx) => {
          this.state.baseStats[k] = rolls[idx];
        });
        showToast('🎲 4d6 Drop Lowest rolados com sucesso!', 'success');
        this.render();
      });
    }

    // Step 4: Background selection
    this.container.querySelectorAll<any>('[data-select-bg]').forEach(el => {
      el.addEventListener('click', () => {
        this.state.backgroundId = el.dataset.selectBg;
        sound.playClick();
        this.render();
      });
    });

    // Step 4: Input name & alignment
    const nameInput = this.container.querySelector('#chargen-input-name');
    if (nameInput) {
      nameInput.addEventListener('input', (e) => {
        this.state.characterName = (e.target as any).value;
      });
    }

    const alignSelect = this.container.querySelector('#chargen-select-alignment');
    if (alignSelect) {
      alignSelect.addEventListener('change', (e) => {
        this.state.alignment = (e.target as any).value;
      });
    }

    // Random generator button
    const randomBtn = this.container.querySelector('#btn-chargen-random');
    if (randomBtn) {
      randomBtn.addEventListener('click', () => {
        sound.playDiceRoll();
        this.generateRandomCharacter();
      });
    }

    // Download JSON button
    const downloadBtn = this.container.querySelector('#btn-chargen-download-json');
    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => {
        this.exportCharacterJSON();
      });
    }

    // Finish and Apply to Character Sheet button
    const finishBtn = this.container.querySelector('#btn-chargen-finish');
    if (finishBtn) {
      finishBtn.addEventListener('click', () => {
        this.applyToActiveCharacterSheet();
      });
    }
  }

  // ============================================================================
  // ONE-CLICK PROCEDURAL RANDOM CHARACTER
  // ============================================================================
  generateRandomCharacter() {
    const randomNames = [
      'Valeros Albor', 'Elysia da Névoa', 'Borok Rompe-Crânios', 'Sylas Noturno', 
      'Kaelen Vento-Gelado', 'Thorin Braço-de-Ferro', 'Lyra Sussurro-da-Lua', 
      'Darian Fogo-Fátuo', 'Zephyr Escama-Rubra', 'Morwen da Floresta'
    ];

    const randomRace = RACES_DATA[Math.floor(Math.random() * RACES_DATA.length)];
    const randomClass = CLASSES_DATA[Math.floor(Math.random() * CLASSES_DATA.length)];
    const randomBg = BACKGROUNDS_DATA[Math.floor(Math.random() * BACKGROUNDS_DATA.length)];
    const randomName = randomNames[Math.floor(Math.random() * randomNames.length)];

    const standardScores = [15, 14, 13, 12, 10, 8];
    // Prioritize primary stats
    const primary = randomClass.primaryStat;
    const baseStats = { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 };

    baseStats[primary] = 15;
    if (primary !== 'con') baseStats.con = 14;
    else baseStats.dex = 14;

    const remainingKeys = ['str', 'dex', 'con', 'int', 'wis', 'cha'].filter(k => k !== primary && k !== (primary !== 'con' ? 'con' : 'dex'));
    const remainingVals = [13, 12, 10, 8];
    remainingKeys.forEach((k, idx) => {
      baseStats[k] = remainingVals[idx];
    });

    this.state.raceId = randomRace.id;
    this.state.classId = randomClass.id;
    this.state.backgroundId = randomBg.id;
    this.state.characterName = randomName;
    this.state.baseStats = baseStats;
    this.currentStep = 5; // Go straight to review

    showToast(`✨ Personagem aleatório forjado: ${randomName} (${randomRace.name} ${randomClass.name})!`, 'success');
    this.render();
  }

  // ============================================================================
  // SAVE & EXPORT LOGIC
  // ============================================================================
  buildCharacterObject() {
    const race = RACES_DATA.find(r => r.id === this.state.raceId) || RACES_DATA[0];
    const cls = CLASSES_DATA.find(c => c.id === this.state.classId) || CLASSES_DATA[0];
    const bg = BACKGROUNDS_DATA.find(b => b.id === this.state.backgroundId) || BACKGROUNDS_DATA[0];

    const finalStats: any = {};
    ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(k => {
      const base = this.state.baseStats[k] || 10;
      const bBonus = race.bonuses?.[k] || 0;
      finalStats[k] = base + bBonus;
    });

    const conMod = calculateModifierNum(finalStats.con);
    const dexMod = calculateModifierNum(finalStats.dex);
    const hpMax = cls.hpBase + conMod;
    const ac = 10 + dexMod;
    const prof = 2;

    const attacks = cls.startingAttacks.map((atk, idx) => {
      const statKey = atk.bonusStat || 'str';
      const mod = calculateModifierNum(finalStats[statKey]);
      const totalBonus = `+${prof + mod}`;
      return {
        id: `atk_${Date.now()}_${idx}`,
        name: atk.name,
        type: atk.type,
        bonus: totalBonus,
        damageFormula: mod > 0 ? `${atk.formula}+${mod}` : atk.formula,
        damageType: atk.dmgType
      };
    });

    return {
      name: this.state.characterName || 'Aventureiro Sem Nome',
      race: race.name,
      class: cls.name.split(' ')[0],
      subclass: cls.subclassDefault,
      level: 1,
      alignment: this.state.alignment,
      xp: 0,
      background: bg.name,
      hp: {
        current: hpMax,
        max: hpMax,
        temp: 0
      },
      ac: ac,
      speed: race.speed,
      inspiration: false,
      stats: finalStats,
      saves: cls.saves,
      deathSaves: { successes: 0, failures: 0 },
      spellcasting: cls.spellcaster ? {
        ability: cls.spellcastingAbility,
        saveDc: 8 + prof + calculateModifierNum(finalStats[cls.spellcastingAbility]),
        attackBonus: prof + calculateModifierNum(finalStats[cls.spellcastingAbility]),
        slots: {
          1: { total: 2, used: 0 },
          2: { total: 0, used: 0 },
          3: { total: 0, used: 0 },
          4: { total: 0, used: 0 },
          5: { total: 0, used: 0 },
          6: { total: 0, used: 0 },
          7: { total: 0, used: 0 },
          8: { total: 0, used: 0 },
          9: { total: 0, used: 0 }
        }
      } : {
        ability: 'int',
        saveDc: 10,
        attackBonus: 2,
        slots: { 1: { total: 0, used: 0 } }
      },
      attacks: attacks,
      currency: {
        cp: 0,
        sp: 0,
        ep: 0,
        gp: bg.gold,
        pp: 0
      },
      inventory: [
        {
          id: generateId('eq'),
          name: 'Kit de Aventureiro',
          type: 'gear',
          weight: '12 kg',
          qty: 1,
          equipped: true,
          desc: bg.equipment
        }
      ],
      notes: `Personagem forjado via Arcane Lore Character Generator. Raça: ${race.name}, Classe: ${cls.name}, Antecedente: ${bg.name}.`
    };
  }

  applyToActiveCharacterSheet() {
    const newChar = this.buildCharacterObject();
    
    // Update store state
    store.updateCharacter(newChar as any);
    store.emit('state:imported', newChar);

    sound.playLevelUp();
    showToast(`⚔️ Personagem ${newChar.name} aplicado com sucesso à sua Ficha!`, 'success');

    // Switch to character view tab
    const charTabBtn = document.querySelector<HTMLButtonElement>('.nav-tab-btn[data-tab="character"]');
    if (charTabBtn) {
      charTabBtn.click();
    }
  }

  exportCharacterJSON() {
    const charData = this.buildCharacterObject();
    const jsonStr = JSON.stringify(charData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `${charData.name.toLowerCase().replace(/\s+/g, '_')}_ficha_dnd5e.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('📥 Ficha exportada em JSON com sucesso!', 'info');
  }
}

export const chargen = new CharacterGeneratorModule();
