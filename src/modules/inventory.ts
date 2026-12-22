/**
 * ARCANE LORE - REACTIVE INVENTORY & CANONICAL D&D 5E AC SYSTEM
 * Real-time Armor Class recalculation, equipable gear (Light, Medium, Heavy, Shields,
 * Magical Attunements), attribute modifiers and equipment management.
 */

import { store } from '../store';
import { calculateModifierNum, sound, generateId, escapeHtml, showToast } from '../utils/helpers';
import type { CharacterState, InventoryItem } from '../types/arcane';

// Starter set of rich equipable items for the adventurer
export const STARTER_EQUIPMENT: InventoryItem[] = [
  {
    id: 'eq_studded_leather',
    name: 'Couro Batido Élfico',
    type: 'armor',
    armorCategory: 'light', // 'light' | 'medium' | 'heavy'
    baseAC: 12,
    equipped: true,
    weight: '6 kg',
    qty: 1,
    desc: 'Armadura de couro flexível reforçada com rebites de mithril. Permite agilidade total.'
  },
  {
    id: 'eq_shield_runic',
    name: 'Escudo Rúnico de Carvalho',
    type: 'shield',
    bonusAC: 2,
    equipped: false,
    weight: '3 kg',
    qty: 1,
    desc: 'Escudo reforçado com brasão arcano que desvia flechas e lâminas (+2 CA).'
  },
  {
    id: 'eq_plate_armor',
    name: 'Armadura de Placas de Pedra Alta',
    type: 'armor',
    armorCategory: 'heavy',
    baseAC: 18,
    equipped: false,
    weight: '30 kg',
    qty: 1,
    desc: 'Placas de aço negro polido que cobrem todo o corpo. Ignora bônus de destreza.'
  },
  {
    id: 'eq_scale_mail',
    name: 'Cota de Escamas Dracônicas',
    type: 'armor',
    armorCategory: 'medium',
    baseAC: 14,
    equipped: false,
    weight: '20 kg',
    qty: 1,
    desc: 'Armadura média feita de anéis e placas entrelaçadas. Bônus de Destreza limitado a +2.'
  },
  {
    id: 'eq_ring_prot',
    name: 'Anel de Proteção das Sombras',
    type: 'magic_item',
    attunement: true,
    bonusAC: 1,
    equipped: false,
    weight: '0.1 kg',
    qty: 1,
    desc: 'Item Mágico (Sintonização): Concede +1 na Classe de Armadura e em todas as salvaguardas.'
  },
  {
    id: 'eq_staff_crystal',
    name: 'Cajado de Cristal Aetherial',
    type: 'weapon',
    bonusAttack: '+7',
    damageFormula: '1d6+3',
    damageType: 'Contundente / Arcano',
    equipped: true,
    weight: '2 kg',
    qty: 1,
    desc: 'Foco arcano canalizador de energia elemental e arma de combate corpo-a-corpo.'
  },
  {
    id: 'eq_potion_heal',
    name: 'Poção de Cura Maior',
    type: 'consumable',
    healFormula: '4d4+4',
    equipped: false,
    weight: '0.5 kg',
    qty: 3,
    desc: 'Líquido vermelho rubi. Recupera 4d4 + 4 pontos de vida instantaneamente.'
  }
];

class ReactiveInventoryManager {
  subscribers: Set<() => void>;
  _lastDexMod: number;

  constructor() {
    this.subscribers = new Set();
    this._lastDexMod = 0;
  }

  init(): void {
    // Ensure character has properly structured equipment in inventory
    const char = store.getState().character;
    this._lastDexMod = calculateModifierNum(char.stats?.dex);
    if (!char.inventory || char.inventory.length === 0 || !char.inventory[0].type) {
      this._seedInitialInventory();
    } else {
      // Recalculate AC to make sure it matches current inventory
      this.recalculateAndSync();
    }

    // When character stats change (e.g. DEX score updated), recalculate AC
    store.subscribe('character:updated', (newChar: CharacterState) => {
      // Check if Dex changed, if so recalculate without infinite loop
      const dexMod = calculateModifierNum(newChar.stats?.dex);
      if (this._lastDexMod !== dexMod) {
        this._lastDexMod = dexMod;
        this.recalculateAndSync(false);
      }
    });
  }

  _seedInitialInventory(): void {
    store.updateCharacter({
      inventory: JSON.parse(JSON.stringify(STARTER_EQUIPMENT))
    });
    this.recalculateAndSync(true);
  }

  /**
   * Canonical D&D 5e Armor Class (CA) calculation strictly following SRD 5.1
   */
  calculateCanonicalAC(character?: CharacterState) {
    const char = character || store.getState().character;
    const dexMod = calculateModifierNum(char.stats?.dex || 10);
    const inventory: InventoryItem[] = char.inventory || [];

    // Find equipped armor
    const equippedArmor = inventory.find(i => i.type === 'armor' && i.equipped);
    const equippedShield = inventory.find(i => i.type === 'shield' && i.equipped);
    const magicBonuses = inventory
      .filter(i => i.type === 'magic_item' && i.equipped && (i.bonusAC || 0) > 0)
      .reduce((acc, i) => acc + (i.bonusAC || 0), 0);

    let baseAC = 10;
    let dexContribution = dexMod;
    let categoryLabel = 'Sem Armadura';

    if (equippedArmor) {
      const cat = (equippedArmor.armorCategory || 'light').toLowerCase();
      baseAC = equippedArmor.baseAC || 11;

      if (cat === 'light') {
        categoryLabel = `Armadura Leve (${equippedArmor.name})`;
        dexContribution = dexMod; // Full Dex modifier
      } else if (cat === 'medium') {
        categoryLabel = `Armadura Média (${equippedArmor.name})`;
        dexContribution = Math.min(dexMod, 2); // Max +2 Dex modifier
      } else if (cat === 'heavy') {
        categoryLabel = `Armadura Pesada (${equippedArmor.name})`;
        dexContribution = 0; // No Dex modifier
      }
    }

    const shieldBonus = equippedShield ? (equippedShield.bonusAC || 2) : 0;
    const totalAC = baseAC + dexContribution + shieldBonus + magicBonuses;

    let formulaString = `${baseAC} [Base]`;
    if (dexContribution !== 0) formulaString += ` + ${dexContribution} [Des]`;
    if (shieldBonus > 0) formulaString += ` + ${shieldBonus} [Escudo]`;
    if (magicBonuses > 0) formulaString += ` + ${magicBonuses} [Mágico]`;
    formulaString += ` = ${totalAC} CA`;

    return {
      totalAC,
      baseAC,
      dexContribution,
      shieldBonus,
      magicBonuses,
      categoryLabel,
      equippedArmor,
      equippedShield,
      formulaString
    };
  }

  toggleEquip(itemId: string): void {
    const char = store.getState().character;
    const inventory = [...(char.inventory || [])];
    const targetItem = inventory.find(i => i.id === itemId);

    if (!targetItem) return;

    const willBeEquipped = !targetItem.equipped;

    // Rule: Only one suit of armor can be equipped at a time
    if (willBeEquipped && targetItem.type === 'armor') {
      inventory.forEach(i => {
        if (i.type === 'armor' && i.id !== itemId) i.equipped = false;
      });
    }

    // Rule: Only one shield can be equipped at a time
    if (willBeEquipped && targetItem.type === 'shield') {
      inventory.forEach(i => {
        if (i.type === 'shield' && i.id !== itemId) i.equipped = false;
      });
    }

    targetItem.equipped = willBeEquipped;

    // Recalculate AC immediately
    const acResult = this.calculateCanonicalAC({ ...char, inventory });

    store.updateCharacter({
      ac: acResult.totalAC,
      inventory
    });

    sound.playClick();
    if (willBeEquipped) {
      showToast(`Equipado: ${targetItem.name}! Nova CA: ${acResult.totalAC}`, 'success');
    } else {
      showToast(`Desequipado: ${targetItem.name}. Nova CA: ${acResult.totalAC}`, 'info');
    }

    this._notify();
  }

  addItem(itemData: Record<string, any>): void {
    const char = store.getState().character;
    const newItem: InventoryItem = {
      id: generateId('eq'),
      name: itemData.name,
      type: itemData.type || 'gear',
      armorCategory: itemData.armorCategory || 'light',
      baseAC: parseInt(itemData.baseAC, 10) || 0,
      bonusAC: parseInt(itemData.bonusAC, 10) || 0,
      weight: itemData.weight || '1 kg',
      qty: parseInt(itemData.qty, 10) || 1,
      equipped: false,
      desc: itemData.desc || ''
    };

    const inventory = [...(char.inventory || []), newItem];
    store.updateCharacter({ inventory });
    showToast(`"${newItem.name}" adicionado ao inventário!`, 'info');
    this._notify();
  }

  deleteItem(itemId: string): void {
    const char = store.getState().character;
    const inventory = (char.inventory || []).filter(i => i.id !== itemId);
    const acResult = this.calculateCanonicalAC({ ...char, inventory });

    store.updateCharacter({
      ac: acResult.totalAC,
      inventory
    });

    showToast('Item removido do inventário.', 'info');
    this._notify();
  }

  recalculateAndSync(silent = false): void {
    const char = store.getState().character;
    const acResult = this.calculateCanonicalAC(char);

    if (char.ac !== acResult.totalAC) {
      store.updateCharacter({ ac: acResult.totalAC });
      if (!silent) {
        showToast(`CA atualizada: ${acResult.totalAC} (${acResult.formulaString})`, 'info');
      }
    }
  }

  subscribe(callback: () => void): () => boolean {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  _notify(): void {
    this.subscribers.forEach(cb => cb());
  }
}

export const inventory = new ReactiveInventoryManager();
