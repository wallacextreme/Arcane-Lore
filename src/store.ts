/**
 * ARCANE LORE - CENTRAL REACTIVE STORE & LOCAL-FIRST PERSISTENCE
 * Zero dependencies, pure vanilla Pub/Sub, LocalStorage synchronization
 */

import { debounce, showToast } from './utils/helpers';
import type {
  AppSettings,
  ArcaneStoreState,
  CharacterState,
  CombatState,
  DiceRollRecord,
  QuestItem,
} from './types/arcane';

const STORAGE_KEY = 'ARCANE_LORE_CODEX_STATE_V1';

const DEFAULT_STATE: ArcaneStoreState = {
  character: {
    name: 'Valeros Nyx',
    race: 'Meio-Elfo',
    class: 'Feiticeiro',
    subclass: 'Magia da Tempestade',
    level: 5,
    alignment: 'Caótico e Bom',
    xp: 6500,
    background: 'Erudito Arcano',
    hp: {
      current: 38,
      max: 38,
      temp: 5
    },
    ac: 15,
    speed: '9m',
    inspiration: true,
    stats: {
      str: 10,
      dex: 16,
      con: 14,
      int: 13,
      wis: 12,
      cha: 18
    },
    saves: ['con', 'cha'],
    deathSaves: {
      successes: 0,
      failures: 0
    },
    spellcasting: {
      ability: 'cha',
      saveDc: 15,
      attackBonus: 7,
      slots: {
        1: { total: 4, used: 1 },
        2: { total: 3, used: 1 },
        3: { total: 2, used: 0 },
        4: { total: 0, used: 0 },
        5: { total: 0, used: 0 },
        6: { total: 0, used: 0 },
        7: { total: 0, used: 0 },
        8: { total: 0, used: 0 },
        9: { total: 0, used: 0 }
      }
    },
    attacks: [
      {
        id: 'atk_1',
        name: 'Raio de Fogo (Fire Bolt)',
        type: 'Magia / Distância',
        bonus: '+7',
        damageFormula: '2d10',
        damageType: 'Fogo'
      },
      {
        id: 'atk_2',
        name: 'Adaga de Cristal Aetherial',
        type: 'Corpo-a-Corpo',
        bonus: '+6',
        damageFormula: '1d4+3',
        damageType: 'Perfurante'
      },
      {
        id: 'atk_3',
        name: 'Bola de Fogo (Fireball)',
        type: 'Magia (3º Nível)',
        bonus: 'CD 15 Des',
        damageFormula: '8d6',
        damageType: 'Fogo em Área'
      },
      {
        id: 'atk_4',
        name: 'Lâmina Flamejante Rúnica',
        type: 'Arma Mágica (Composta)',
        bonus: '+7',
        damageFormula: '1d8+3 cortante + 1d6 fogo',
        damageType: 'Cortante + Fogo'
      }
    ],
    currency: {
      cp: 45,
      sp: 80,
      ep: 0,
      gp: 320,
      pp: 5
    },
    inventory: [
      { id: 'eq_studded_leather', name: 'Couro Batido Élfico', type: 'armor', armorCategory: 'light', baseAC: 12, equipped: true, weight: '6 kg', qty: 1, desc: 'Armadura de couro flexível reforçada com rebites de mithril (+3 DES = 15 CA).' },
      { id: 'eq_shield_runic', name: 'Escudo Rúnico de Carvalho', type: 'shield', bonusAC: 2, equipped: false, weight: '3 kg', qty: 1, desc: 'Escudo rúnico que desvia ataques (+2 CA quando equipado).' },
      { id: 'eq_ring_prot', name: 'Anel de Proteção das Sombras', type: 'magic_item', attunement: true, bonusAC: 1, equipped: false, weight: '0.1 kg', qty: 1, desc: 'Item Mágico: Sintonização que concede +1 CA e +1 em todas as salvaguardas.' },
      { id: 'eq_plate_armor', name: 'Armadura de Placas de Pedra Alta', type: 'armor', armorCategory: 'heavy', baseAC: 18, equipped: false, weight: '30 kg', qty: 1, desc: 'Armadura pesada de placas de aço rúnico. Define CA fixa em 18.' },
      { id: 'inv_1', name: 'Foco Arcano (Varinha de Cristal)', type: 'weapon', weight: '0.5 kg', qty: 1, equipped: true, desc: 'Canalizador arcano.' },
      { id: 'inv_3', name: 'Poção de Cura Maior', type: 'consumable', weight: '0.6 kg', qty: 3, equipped: false, desc: 'Recupera 4d4+4 PV.' },
      { id: 'inv_5', name: 'Capa de Viajante Élfica', type: 'gear', weight: '1 kg', qty: 1, equipped: false, desc: 'Capa resistente ao frio.' }
    ],
    notes: 'Investigando a presença do Culto do Dragão próximo ao Baluarte de Pedra Alta. O taverneiro Borok avisou sobre espiões mascarados na Taverna do Javali.'
  },
  quests: [
    {
      id: 'quest_1',
      title: 'A Ascensão da Tirania Dracônica',
      category: 'main',
      status: 'active',
      patron: 'Conselho de Val-Arcano',
      location: 'Montanhas da Espada / Abismo',
      difficulty: 'Mortal',
      rewards: '2.500 PO, Pergaminho de Desejo, Artefato Rúnico',
      description: 'O Culto do Dragão está coletando máscaras dracônicas para libertar Tiamat de seu cárcere nos Nove Infernos.',
      objectives: [
        { id: 'obj_1', text: 'Infiltrar-se no acampamento do Culto na ravina', completed: true },
        { id: 'obj_2', text: 'Recuperar o tomo secreto de rituais de invocação', completed: false },
        { id: 'obj_3', text: 'Impedir o ritual de sangue no templo vulcânico', completed: false }
      ]
    },
    {
      id: 'quest_2',
      title: 'O Enigma da Estalagem Última Luz',
      category: 'side',
      status: 'active',
      patron: 'Guardião Silvestre Elenor',
      location: 'Floresta dos Elfos',
      difficulty: 'Adepto',
      rewards: '400 PO, Manto do Deslocador',
      description: 'Estranhas sombras têm cercado a barreira mágica da estalagem após o pôr do sol. Os animais da floresta fogem em pânico.',
      objectives: [
        { id: 'obj_2_1', text: 'Interrogar os viajantes refugiados na taverna', completed: true },
        { id: 'obj_2_2', text: 'Investigar os totens de corrupção ao redor do perímetro', completed: false }
      ]
    },
    {
      id: 'quest_3',
      title: 'Caçada: O Olho Espreitador',
      category: 'bounty',
      status: 'active',
      patron: 'Guilda dos Harpas',
      location: 'Subsolo de Pedra Alta',
      difficulty: 'Mestre',
      rewards: '1.200 PO, Reconhecimento dos Harpas',
      description: 'Um Beholder solitário tomou controle das catacumbas abandonadas e está escravizando guardas locais.',
      objectives: [
        { id: 'obj_3_1', text: 'Localizar a entrada secreta no esgoto', completed: true },
        { id: 'obj_3_2', text: 'Derrotar o Tirano dos Olhos e libertar os reféns', completed: false }
      ]
    }
  ],
  combat: {
    active: true,
    round: 1,
    currentTurnIndex: 0,
    combatants: [
      {
        id: 'c_valeros',
        name: 'Valeros (Jogador)',
        isPlayer: true,
        initiative: 19,
        hp: 38,
        maxHp: 38,
        ac: 15,
        conditions: ['Concentrando'],
        deathSaves: { successes: 0, failures: 0 },
        damageImmunities: [],
        damageResistances: [],
        damageVulnerabilities: []
      },
      {
        id: 'c_patrulheiro',
        name: 'Patrulheiro Elfo Silvestre',
        isPlayer: false,
        initiative: 16,
        hp: 52,
        maxHp: 52,
        ac: 16,
        conditions: [],
        deathSaves: { successes: 0, failures: 0 },
        damageImmunities: ['Veneno'],
        damageResistances: ['Frio'],
        damageVulnerabilities: []
      },
      {
        id: 'c_cultista',
        name: 'Fanático do Culto do Dragão',
        isPlayer: false,
        initiative: 12,
        hp: 33,
        maxHp: 33,
        ac: 13,
        conditions: ['Amedrontado'],
        deathSaves: { successes: 0, failures: 0 },
        damageImmunities: [],
        damageResistances: ['Cortante'],
        damageVulnerabilities: ['Fogo']
      }
    ]
  },
  diceHistory: [],
  settings: {
    soundMuted: false,
    theme: 'dark-arcane',
    activeTab: 'character'
  }
};

type StoreListener = (...args: any[]) => void;

class ArcaneStore {
  subscribers: Map<string, Set<StoreListener>>;
  state: ArcaneStoreState;
  _saveDebounced: () => void;

  constructor() {
    this.subscribers = new Map();
    this.state = this._loadInitialState();
    this._saveDebounced = debounce(() => this._persistState(), 300);
  }

  _loadInitialState(): ArcaneStoreState {
    try {
      const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if (stored) {
        const parsed = JSON.parse(stored);
        // Deep merge with DEFAULT_STATE to preserve backwards compatibility
        return {
          ...DEFAULT_STATE,
          ...parsed,
          character: { ...DEFAULT_STATE.character, ...(parsed.character || {}) },
          combat: { ...DEFAULT_STATE.combat, ...(parsed.combat || {}) },
          settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) }
        };
      }
    } catch (err) {
      console.warn('Erro ao carregar estado do LocalStorage:', err);
    }
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  _persistState(): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      }
    } catch (err) {
      console.error('Falha ao salvar no LocalStorage:', err);
      showToast('Falha no armazenamento local!', 'warning');
    }
  }

  getState(): ArcaneStoreState {
    return this.state;
  }

  subscribe(event: string, callback: StoreListener): () => boolean {
    if (!this.subscribers.has(event)) {
      this.subscribers.set(event, new Set());
    }
    this.subscribers.get(event)!.add(callback);
    return () => this.subscribers.get(event)!.delete(callback);
  }

  emit(event: string, data: any): void {
    if (this.subscribers.has(event)) {
      this.subscribers.get(event)!.forEach(cb => {
        try {
          cb(data, this.state);
        } catch (err) {
          console.error(`Erro no listener do evento ${event}:`, err);
        }
      });
    }
    if (this.subscribers.has('*')) {
      this.subscribers.get('*')!.forEach(cb => cb(event, data, this.state));
    }
  }

  // --- ACTIONS ---

  updateCharacter(updates: Partial<CharacterState>): void {
    this.state.character = {
      ...this.state.character,
      ...updates
    };
    this._saveDebounced();
    this.emit('character:updated', this.state.character);
  }

  updateQuests(quests: QuestItem[]): void {
    this.state.quests = quests;
    this._saveDebounced();
    this.emit('quests:updated', this.state.quests);
  }

  updateCombat(combatUpdates: Partial<CombatState>): void {
    this.state.combat = {
      ...this.state.combat,
      ...combatUpdates
    };
    this._saveDebounced();
    this.emit('combat:updated', this.state.combat);
  }

  addDiceRoll(roll: DiceRollRecord): void {
    this.state.diceHistory.unshift(roll);
    if (this.state.diceHistory.length > 50) {
      this.state.diceHistory.pop();
    }
    this._saveDebounced();
    this.emit('dice:rolled', roll);
  }

  clearDiceHistory(): void {
    this.state.diceHistory = [];
    this._saveDebounced();
    this.emit('dice:history_cleared', null);
  }

  updateSettings(updates: Partial<AppSettings>): void {
    this.state.settings = {
      ...this.state.settings,
      ...updates
    };
    this._saveDebounced();
    this.emit('settings:updated', this.state.settings);
  }

  exportData(): string {
    return JSON.stringify(this.state, null, 2);
  }

  importData(jsonString: string): boolean {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed.character || !parsed.quests) {
        throw new Error('Formato de dados inválido para o Arcane Nexus.');
      }
      this.state = {
        ...DEFAULT_STATE,
        ...parsed
      };
      this._persistState();
      this.emit('state:imported', this.state);
      showToast('Dados restaurados com sucesso!', 'success');
      return true;
    } catch (err) {
      console.error('Falha ao importar dados:', err);
      showToast('Erro ao importar arquivo JSON: formato inválido!', 'danger');
      return false;
    }
  }

  resetToDefaults() {
    this.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    this._persistState();
    this.emit('state:reset', this.state);
    showToast('Base de dados restaurada para o padrão!', 'info');
  }
}

export const store = new ArcaneStore();
