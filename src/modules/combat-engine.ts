/**
 * ARCANE LORE - CANONICAL D&D 5E COMBAT ENGINE (SRD 5.1)
 * Automated Attack vs. Armor Class (CA) resolution, natural 20 criticals
 * with doubled damage dice, natural 1 fumbles, compound damage parsing,
 * elemental affinities (resistances, immunities, vulnerabilities),
 * Temporary HP absorption pipeline, 0 HP damage death save penalties,
 * canonical Death Saves (rollDeathSave), and tactical combat logs.
 */

import { store } from '../store';
import { dice } from './dice';
import { sound, generateId, escapeHtml, showToast, parseDiceFormula } from '../utils/helpers';
import type { Combatant } from '../types/arcane';

export interface DamageComponent {
  count: number;
  sides: number;
  modifier: number;
  type: string;
}

/**
 * Parses compound damage formulas such as:
 * "1d8+3 cortante + 1d6 fogo"
 * "2d6 contundente + 1d4 eletrico"
 * "2d10" (inheriting defaultType "Fogo")
 * "1d4+3" (inheriting defaultType "Perfurante")
 */
export function parseCompoundDamage(formula: string | undefined | null, defaultType = 'Cortante'): DamageComponent[] {
  if (!formula || typeof formula !== 'string') {
    return [{ count: 1, sides: 8, modifier: 0, type: defaultType }];
  }

  // Split components separated by '+' followed by a dice formula
  const parts = formula.split(/\s*\+\s*(?=\d*d\d+)/i);
  const components = parts.map(part => {
    const clean = part.trim();
    // Matches dice formula, e.g. "1d8+3 cortante", "d6 fogo", "2d6 contundente"
    const diceMatch = clean.match(/^(\d*)d(\d+)(?:\s*([+-]\s*\d+))?\s*(.*)$/i);
    if (diceMatch) {
      const count = diceMatch[1] ? parseInt(diceMatch[1], 10) : 1;
      const sides = parseInt(diceMatch[2], 10);
      const mod = diceMatch[3] ? parseInt(diceMatch[3].replace(/\s+/g, ''), 10) : 0;
      const type = diceMatch[4] && diceMatch[4].trim() ? diceMatch[4].trim() : defaultType;
      return { count, sides, modifier: mod, type };
    }

    // Flat damage component fallback (e.g. "+3 fogo" or "5 cortante")
    const flatMatch = clean.match(/^([+-]?\d+)\s*(.*)$/);
    if (flatMatch) {
      return {
        count: 0,
        sides: 0,
        modifier: parseInt(flatMatch[1], 10),
        type: flatMatch[2]?.trim() || defaultType
      };
    }

    return null;
  }).filter((c): c is DamageComponent => c !== null);

  return components.length > 0 ? components : [{ count: 1, sides: 8, modifier: 0, type: defaultType }];
}

/**
 * Case-insensitive affinity matching helper
 */
export function matchesAffinity(affinityList: string[] | undefined | null, damageType: string): boolean {
  if (!affinityList || !Array.isArray(affinityList)) return false;
  const target = damageType.toLowerCase().trim();
  return affinityList.some(item => {
    const it = String(item).toLowerCase().trim();
    return it === target || it.includes(target) || target.includes(it);
  });
}

export class CanonicalCombatEngine {
  combatLog: Record<string, any>[];
  subscribers: Set<(log: Record<string, any>[]) => void>;

  constructor() {
    this.combatLog = [];
    this.subscribers = new Set();
  }

  getLog(): Record<string, any>[] {
    return this.combatLog;
  }

  subscribe(callback: (log: Record<string, any>[]) => void): () => boolean {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  _notify(): void {
    this.subscribers.forEach(cb => {
      try {
        cb(this.combatLog);
      } catch (err) {
        console.error('Erro no listener do combatEngine:', err);
      }
    });
  }

  clearLog(): void {
    this.combatLog = [];
    this._notify();
  }

  /**
   * Evaluates D&D 5e condition advantage / disadvantage
   */
  evaluateAdvantageMode(attacker: Partial<Combatant>, target: Partial<Combatant>, rangeType = 'melee') {
    const targetConds = target.conditions || [];
    const attackerConds = attacker.conditions || [];

    let hasAdvantage = false;
    let hasDisadvantage = false;

    // Target conditions
    if (targetConds.includes('Paralisado') || targetConds.includes('Inconsciente') || targetConds.includes('Atordoado')) {
      hasAdvantage = true; // Auto-advantage on stunned/paralyzed/unconscious
    }
    if (targetConds.includes('Caído')) {
      if (rangeType === 'melee') hasAdvantage = true;
      else hasDisadvantage = true;
    }
    if (targetConds.includes('Cego')) {
      hasAdvantage = true;
    }
    if (targetConds.includes('Invisível')) {
      hasDisadvantage = true;
    }

    // Attacker conditions
    if (attackerConds.includes('Amedrontado') || attackerConds.includes('Cego') || attackerConds.includes('Envenenado')) {
      hasDisadvantage = true;
    }
    if (attackerConds.includes('Invisível')) {
      hasAdvantage = true;
    }

    if (hasAdvantage && !hasDisadvantage) return 'advantage';
    if (hasDisadvantage && !hasAdvantage) return 'disadvantage';
    return 'normal';
  }

  /**
   * Main Attack vs. AC Resolution Pipeline (SRD 5.1)
   */
  resolveAttack({
    attacker,
    target,
    attackName = 'Golpe Marcial',
    attackBonus = 0,
    damageFormula = '1d8+3',
    damageType = 'Cortante',
    rangeType = 'melee' // 'melee' | 'ranged'
  }) {
    const targetAC = target.ac || 10;
    const mode = this.evaluateAdvantageMode(attacker, target, rangeType);

    // Roll d20 with mode
    const rollA = Math.floor(Math.random() * 20) + 1;
    const rollB = Math.floor(Math.random() * 20) + 1;

    let chosenRoll = rollA;
    if (mode === 'advantage') chosenRoll = Math.max(rollA, rollB);
    else if (mode === 'disadvantage') chosenRoll = Math.min(rollA, rollB);

    const bonusNum = parseInt(String(attackBonus), 10) || 0;
    const attackTotal = chosenRoll + bonusNum;

    // Canonical D&D 5e checks
    const targetConds = target.conditions || [];
    const isTargetHelpless = targetConds.includes('Paralisado') || targetConds.includes('Inconsciente');

    const isNat20 = chosenRoll === 20;
    const isNat1 = chosenRoll === 1;

    let isHit = false;
    let isCrit = false;
    let isFumble = false;

    if (isNat20) {
      isHit = true;
      isCrit = true;
    } else if (isNat1) {
      isHit = false;
      isFumble = true;
    } else {
      isHit = attackTotal >= targetAC;
      // Auto-crit if target is paralyzed/unconscious and attacker hits within melee
      if (isHit && isTargetHelpless && rangeType === 'melee') {
        isCrit = true;
      }
    }

    let damageTotal = 0;
    let rawDamageTotal = 0;
    const damageBreakdownParts = [];
    const affinityNotes = [];
    let tempHpAbsorbed = 0;
    let hpDamage = 0;
    let zeroHpDamageTaken = false;
    let addedDeathFailures = 0;
    const targetPriorHp = target.hp || 0;

    if (isHit) {
      // 1. Parse compound damage components
      const components = parseCompoundDamage(damageFormula, damageType);

      components.forEach(comp => {
        // Nat 20 Critical Hit: double only the dice count for ALL components; modifiers remain unchanged
        const diceCount = isCrit ? comp.count * 2 : comp.count;
        const rolls = [];
        for (let i = 0; i < diceCount; i++) {
          rolls.push(Math.floor(Math.random() * comp.sides) + 1);
        }

        const diceSubtotal = rolls.reduce((a, b) => a + b, 0);
        const compRaw = diceSubtotal + comp.modifier;
        rawDamageTotal += compRaw;

        // 2. Evaluate target elemental affinities (Immunities, Resistances, Vulnerabilities)
        let compEffective = compRaw;
        const compType = comp.type;

        if (matchesAffinity(target.damageImmunities, compType)) {
          compEffective = 0;
          affinityNotes.push(`[Imunidade a ${compType}: dano de ${compRaw} anulado]`);
        } else if (matchesAffinity(target.damageResistances, compType)) {
          compEffective = Math.floor(compRaw / 2);
          affinityNotes.push(`[Resistência a ${compType}: dano reduzido de ${compRaw} para ${compEffective}]`);
        } else if (matchesAffinity(target.damageVulnerabilities, compType)) {
          compEffective = compRaw * 2;
          affinityNotes.push(`[Vulnerabilidade a ${compType}: dano duplicado de ${compRaw} para ${compEffective}]`);
        }

        damageTotal += compEffective;

        // Format breakdown string
        const diceStr = rolls.length > 0 ? `[${rolls.join('+')}]` : '';
        const modStr = comp.modifier !== 0 ? (comp.modifier > 0 ? `+${comp.modifier}` : `${comp.modifier}`) : '';
        damageBreakdownParts.push(`${diceStr}${modStr} (${compType}: ${compEffective})`);
      });

      // 3. Temporary HP Absorption Pipeline
      const currentTempHp = target.tempHp || 0;
      if (currentTempHp > 0) {
        tempHpAbsorbed = Math.min(currentTempHp, damageTotal);
        target.tempHp = currentTempHp - tempHpAbsorbed;
        hpDamage = damageTotal - tempHpAbsorbed;
      } else {
        hpDamage = damageTotal;
      }

      // 4. Damage to Target at 0 HP (Canonical SRD 5.1 Death Save Failure)
      if (targetPriorHp === 0 && hpDamage > 0) {
        zeroHpDamageTaken = true;
        addedDeathFailures = isCrit ? 2 : 1;
        target.deathSaves = target.deathSaves || { successes: 0, failures: 0 };
        target.deathSaves.failures = Math.min(3, (target.deathSaves.failures || 0) + addedDeathFailures);

        // Breaking stability if target was stable
        target.conditions = (target.conditions || []).filter(c => c !== 'Estável' && c !== 'stable');

        if (target.deathSaves.failures >= 3) {
          if (!target.conditions.includes('Morto')) {
            target.conditions.push('Morto');
          }
        }
      } else {
        // Normal HP reduction
        target.hp = Math.max(0, targetPriorHp - hpDamage);

        // If dropped to 0 HP for the first time, apply Unconscious & init death saves
        if (target.hp === 0) {
          target.conditions = target.conditions || [];
          if (!target.conditions.includes('Inconsciente')) {
            target.conditions.push('Inconsciente');
          }
          if (!target.deathSaves) {
            target.deathSaves = { successes: 0, failures: 0 };
          }
        }
      }
    }

    // Sound FX
    if (isCrit) {
      sound.playCriticalHit();
    } else if (isFumble) {
      sound.playFumble();
    } else if (isHit) {
      sound.playDiceRoll();
    } else {
      sound.playClick();
    }

    // Sync updated target state to central store
    this._syncTargetToStore(target);

    // Build tactical event report
    const outcome = {
      id: generateId('combat_log'),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      type: 'attack',
      attackerName: attacker.name,
      targetName: target.name,
      attackName,
      chosenRoll,
      bonus: bonusNum,
      attackTotal,
      targetAC,
      mode,
      isHit,
      isCrit,
      isFumble,
      rawDamageTotal,
      damageTotal,
      damageType,
      damageBreakdown: damageBreakdownParts.join(' + '),
      affinityNotes,
      tempHpAbsorbed,
      hpDamage,
      targetRemainingHp: target.hp,
      targetRemainingTempHp: target.tempHp || 0,
      zeroHpDamageTaken,
      addedDeathFailures,
      totalDeathFailures: target.deathSaves?.failures || 0
    };

    this.combatLog.unshift(outcome);
    if (this.combatLog.length > 30) this.combatLog.pop();

    this._notify();

    // Feedback Toasts
    if (zeroHpDamageTaken) {
      showToast(`DANO A 0 PV! ${target.name} sofreu ${addedDeathFailures} Falha(s) de Morte (${target.deathSaves.failures}/3)!`, 'danger');
    } else if (isCrit) {
      showToast(`CRÍTICO! ${attacker.name} atingiu ${target.name} com ${damageTotal} de dano! (CA ${targetAC})`, 'critical');
    } else if (isHit) {
      showToast(`ACERTOU! ${attackTotal} vs CA ${targetAC}: ${damageTotal} de dano em ${target.name}.`, 'success');
    } else if (isFumble) {
      showToast(`FALHA CRÍTICA! ${attacker.name} tirou 1 natural contra ${target.name}.`, 'danger');
    } else {
      showToast(`ERROU! ${attackTotal} vs CA ${targetAC} de ${target.name}.`, 'info');
    }

    return outcome;
  }

  /**
   * Canonical Death Save Mechanics (SRD 5.1)
   * 1 Natural: 2 Failures
   * 2 to 9: 1 Failure
   * 10 to 19: 1 Success
   * 20 Natural: Regains 1 HP, revives (removes unconscious), resets saves
   * 3 Failures: Dead
   * 3 Successes: Stable
   */
  rollDeathSave(target) {
    if (!target) return null;

    target.deathSaves = target.deathSaves || { successes: 0, failures: 0 };
    target.conditions = target.conditions || [];

    const isDead = target.conditions.includes('Morto') || target.deathSaves.failures >= 3;
    const isStable = target.conditions.includes('Estável') || target.conditions.includes('stable') || target.deathSaves.successes >= 3;

    if (isDead) {
      showToast(`${target.name} já faleceu e não pode mais fazer salvaguardas.`, 'danger');
      return {
        roll: 0,
        status: 'dead',
        totalSuccesses: target.deathSaves.successes,
        totalFailures: 3,
        message: `${target.name} está Morto.`
      };
    }

    const roll = Math.floor(Math.random() * 20) + 1;
    let deltaSuccesses = 0;
    let deltaFailures = 0;
    let status = 'in_progress';
    let message = '';

    if (roll === 20) {
      // 20 Natural: Recovers 1 HP, removes unconscious, clears saves
      target.hp = 1;
      target.deathSaves = { successes: 0, failures: 0 };
      target.conditions = target.conditions.filter(c => c !== 'Inconsciente' && c !== 'unconscious' && c !== 'Estável' && c !== 'stable');
      status = 'revived';
      message = `NATURAL 20! ${target.name} recuperou 1 PV e despertou da inconsciência!`;
      sound.playCriticalHit();
      showToast(message, 'critical');
    } else if (roll === 1) {
      // 1 Natural: 2 Failures
      deltaFailures = 2;
      target.deathSaves.failures = Math.min(3, (target.deathSaves.failures || 0) + 2);
      sound.playFumble();

      if (target.deathSaves.failures >= 3) {
        status = 'dead';
        if (!target.conditions.includes('Morto')) target.conditions.push('Morto');
        message = `FALHA CRÍTICA (Nat 1)! 2 Falhas adicionadas. ${target.name} sucumbiu e está MORTO(A)!`;
        showToast(message, 'danger');
      } else {
        message = `FALHA CRÍTICA (Nat 1)! 2 Falhas registradas (${target.deathSaves.failures}/3).`;
        showToast(message, 'danger');
      }
    } else if (roll >= 2 && roll <= 9) {
      // 2 to 9: 1 Failure
      deltaFailures = 1;
      target.deathSaves.failures = Math.min(3, (target.deathSaves.failures || 0) + 1);
      sound.playClick();

      if (target.deathSaves.failures >= 3) {
        status = 'dead';
        if (!target.conditions.includes('Morto')) target.conditions.push('Morto');
        message = `Falha na Salvaguarda (${roll})! (${target.deathSaves.failures}/3). ${target.name} está MORTO(A)!`;
        showToast(message, 'danger');
      } else {
        message = `Falha na Salvaguarda (${roll})! Total: ${target.deathSaves.failures}/3 falhas.`;
        showToast(message, 'warning');
      }
    } else {
      // 10 to 19: 1 Success
      deltaSuccesses = 1;
      target.deathSaves.successes = Math.min(3, (target.deathSaves.successes || 0) + 1);
      sound.playDiceRoll();

      if (target.deathSaves.successes >= 3) {
        status = 'stable';
        if (!target.conditions.includes('Estável')) target.conditions.push('Estável');
        message = `Sucesso na Salvaguarda (${roll})! 3 Sucessos acumulados: ${target.name} agora está ESTÁVEL!`;
        showToast(message, 'success');
      } else {
        message = `Sucesso na Salvaguarda (${roll})! Total: ${target.deathSaves.successes}/3 sucessos.`;
        showToast(message, 'info');
      }
    }

    // Sync target state to store
    this._syncTargetToStore(target);

    // Record in tactical log
    const logEntry = {
      id: generateId('death_save'),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      type: 'death_save',
      targetName: target.name,
      roll,
      isNat20: roll === 20,
      isNat1: roll === 1,
      deltaSuccesses,
      deltaFailures,
      totalSuccesses: target.deathSaves.successes,
      totalFailures: target.deathSaves.failures,
      status,
      message
    };

    this.combatLog.unshift(logEntry);
    if (this.combatLog.length > 30) this.combatLog.pop();

    this._notify();

    return {
      roll,
      isNat1: roll === 1,
      isNat20: roll === 20,
      deltaSuccesses,
      deltaFailures,
      totalSuccesses: target.deathSaves.successes,
      totalFailures: target.deathSaves.failures,
      status,
      message
    };
  }

  static rollDeathSave(target) {
    return combatEngine.rollDeathSave(target);
  }

  _syncTargetToStore(target) {
    const combat = store.getState().combat;
    const isCombatant = (combat.combatants || []).some(c => c.id === target.id);

    if (isCombatant) {
      const updatedCombatants = combat.combatants.map(c => {
        if (c.id === target.id) {
          return {
            ...c,
            hp: target.hp,
            tempHp: target.tempHp,
            conditions: target.conditions,
            deathSaves: target.deathSaves,
            damageImmunities: target.damageImmunities,
            damageResistances: target.damageResistances,
            damageVulnerabilities: target.damageVulnerabilities
          };
        }
        return c;
      });
      store.updateCombat({ combatants: updatedCombatants });
    }

    // If target is the player character, also sync central character state
    if (target.isPlayer || target.id === 'char_player' || target.id === 'c_valeros') {
      const char = store.getState().character;
      store.updateCharacter({
        hp: {
          ...char.hp,
          current: target.hp,
          temp: target.tempHp || 0
        },
        deathSaves: target.deathSaves || char.deathSaves,
        conditions: target.conditions || []
      });
    }
  }
}

export const CombatEngine = CanonicalCombatEngine;
export const combatEngine = new CanonicalCombatEngine();
