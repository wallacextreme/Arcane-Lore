export type AbilityKey = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha';

export interface CharacterStats {
  str: number;
  dex: number;
  con: number;
  int: number;
  wis: number;
  cha: number;
}

export interface CharacterHP {
  current: number;
  max: number;
  temp: number;
}

export interface DeathSaves {
  successes: number;
  failures: number;
}

export interface SpellSlotLevel {
  total: number;
  used: number;
}

export interface SpellcastingState {
  ability: AbilityKey;
  saveDc: number;
  attackBonus: number;
  slots: Record<number, SpellSlotLevel>;
}

export interface AttackEntry {
  id: string;
  name: string;
  type: string;
  bonus: string;
  damageFormula: string;
  damageType: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  type: 'armor' | 'shield' | 'magic_item' | 'weapon' | 'consumable' | 'gear' | string;
  armorCategory?: 'light' | 'medium' | 'heavy' | string;
  baseAC?: number;
  bonusAC?: number;
  attunement?: boolean;
  bonusAttack?: string;
  damageFormula?: string;
  damageType?: string;
  healFormula?: string;
  equipped?: boolean;
  weight?: string;
  qty?: number;
  desc?: string;
}

export interface CurrencyState {
  cp: number;
  sp: number;
  ep: number;
  gp: number;
  pp: number;
}

export interface CharacterState {
  name: string;
  race: string;
  class: string;
  subclass: string;
  level: number;
  alignment: string;
  xp: number;
  background: string;
  hp: CharacterHP;
  ac: number;
  speed: string;
  inspiration: boolean;
  stats: CharacterStats;
  saves: AbilityKey[] | string[];
  deathSaves: DeathSaves;
  spellcasting: SpellcastingState;
  attacks: AttackEntry[];
  currency: CurrencyState;
  inventory: InventoryItem[];
  notes: string;
  conditions?: string[];
}

export interface QuestObjective {
  id: string;
  text: string;
  completed: boolean;
}

export interface QuestItem {
  id: string;
  title: string;
  category: 'main' | 'side' | 'bounty' | string;
  status: 'active' | 'completed' | string;
  patron?: string;
  location?: string;
  difficulty?: string;
  rewards?: string;
  description: string;
  objectives: QuestObjective[];
}

export interface Combatant {
  id: string;
  name: string;
  isPlayer: boolean;
  initiative: number;
  hp: number;
  maxHp: number;
  tempHp?: number;
  ac: number;
  conditions: string[];
  deathSaves?: DeathSaves;
  damageImmunities?: string[];
  damageResistances?: string[];
  damageVulnerabilities?: string[];
  attacks?: AttackEntry[];
  cr?: string;
  image?: string;
}

export interface CombatState {
  active: boolean;
  round: number;
  currentTurnIndex: number;
  combatants: Combatant[];
}

export interface DiceRollRecord {
  id: string;
  timestamp: string;
  label?: string;
  formula?: string;
  die?: number;
  mode?: 'normal' | 'advantage' | 'disadvantage' | string;
  rolls: number[];
  chosen?: number;
  modifier: number;
  total: number;
  isCrit?: boolean;
  isFumble?: boolean;
}

export interface AppSettings {
  soundMuted: boolean;
  theme: string;
  activeTab: string;
}

export interface ArcaneStoreState {
  character: CharacterState;
  quests: QuestItem[];
  combat: CombatState;
  diceHistory: DiceRollRecord[];
  settings: AppSettings;
}

export interface AdventurerAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  classType: string;
  title?: string;
  avatar?: string;
  level?: number;
  campaign?: string;
  joinedDate?: string;
  sessionStart?: string;
}

export interface CanonicalACResult {
  totalAC: number;
  base: number;
  dexMod: number;
  dexApplied: number;
  shieldBonus: number;
  magicBonus: number;
  armorName: string;
  formulaText: string;
  breakdown: string[];
}

export interface CompendiumData {
  monsters: Record<string, any>[];
  locations: Record<string, any>[];
  spells: Record<string, any>[];
  items: Record<string, any>[];
  factions: Record<string, any>[];
}
