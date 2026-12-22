import { describe, expect, test } from 'bun:test';
import {
  calculateModifier,
  calculateModifierNum,
  calculateProficiency,
  parseDiceFormula,
} from '../../src/utils/helpers';
import { hashPassword, verifyPassword } from '../../src/utils/crypto';
import { inventory } from '../../src/modules/inventory';
import {
  combatEngine,
  matchesAffinity,
  parseCompoundDamage,
} from '../../src/modules/combat-engine';
import type { CharacterState } from '../../src/types/arcane';

describe('D&D 5e Math Helpers', () => {
  test('calculates ability modifiers accurately across the SRD 5.1 range', () => {
    expect(calculateModifierNum(1)).toBe(-5);
    expect(calculateModifierNum(8)).toBe(-1);
    expect(calculateModifierNum(10)).toBe(0);
    expect(calculateModifierNum(15)).toBe(2);
    expect(calculateModifierNum(18)).toBe(4);
    expect(calculateModifierNum(20)).toBe(5);
    expect(calculateModifier(18)).toBe('+4');
    expect(calculateModifier(8)).toBe('-1');
    expect(calculateModifier(10)).toBe('+0');
  });

  test('calculates proficiency bonus by character level', () => {
    expect(calculateProficiency(1)).toBe(2);
    expect(calculateProficiency(4)).toBe(2);
    expect(calculateProficiency(5)).toBe(3);
    expect(calculateProficiency(9)).toBe(4);
    expect(calculateProficiency(13)).toBe(5);
    expect(calculateProficiency(17)).toBe(6);
    expect(calculateProficiency(20)).toBe(6);
  });

  test('parses standard dice formulas', () => {
    expect(parseDiceFormula('2d6+4')).toEqual({ count: 2, sides: 6, modifier: 4 });
    expect(parseDiceFormula('1d20-2')).toEqual({ count: 1, sides: 20, modifier: -2 });
    expect(parseDiceFormula('d10')).toEqual({ count: 1, sides: 10, modifier: 0 });
    expect(parseDiceFormula('invalid')).toBeNull();
  });
});

describe('Canonical D&D 5e Armor Class (SRD 5.1)', () => {
  const baseChar = (dex: number, items: CharacterState['inventory']): CharacterState => ({
    name: 'Test Hero',
    race: 'Humano',
    class: 'Guerreiro',
    subclass: 'Campeão',
    level: 5,
    alignment: 'Neutro',
    xp: 0,
    background: 'Soldado',
    hp: { current: 40, max: 40, temp: 0 },
    ac: 10,
    speed: '9m',
    inspiration: false,
    stats: { str: 16, dex, con: 14, int: 10, wis: 10, cha: 10 },
    saves: ['str', 'con'],
    deathSaves: { successes: 0, failures: 0 },
    spellcasting: { ability: 'int', saveDc: 10, attackBonus: 2, slots: {} },
    attacks: [],
    currency: { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 },
    inventory: items,
    notes: '',
  });

  test('unarmored AC equals 10 + full DEX modifier', () => {
    const res = inventory.calculateCanonicalAC(baseChar(16, []));
    expect(res.totalAC).toBe(13);
  });

  test('light armor adds full DEX modifier', () => {
    const res = inventory.calculateCanonicalAC(
      baseChar(18, [
        { id: 'a1', name: 'Couro Batido', type: 'armor', armorCategory: 'light', baseAC: 12, equipped: true },
      ])
    );
    expect(res.totalAC).toBe(16);
  });

  test('medium armor caps DEX modifier at +2', () => {
    const res = inventory.calculateCanonicalAC(
      baseChar(18, [
        { id: 'a2', name: 'Cota de Escamas', type: 'armor', armorCategory: 'medium', baseAC: 14, equipped: true },
      ])
    );
    expect(res.totalAC).toBe(16);
  });

  test('heavy armor ignores DEX and stacks shield + magic ring', () => {
    const res = inventory.calculateCanonicalAC(
      baseChar(16, [
        { id: 'a3', name: 'Placas', type: 'armor', armorCategory: 'heavy', baseAC: 18, equipped: true },
        { id: 's1', name: 'Escudo', type: 'shield', bonusAC: 2, equipped: true },
        { id: 'm1', name: 'Anel +1', type: 'magic_item', bonusAC: 1, equipped: true },
      ])
    );
    expect(res.totalAC).toBe(21);
  });
});

describe('Canonical Combat Engine & Elemental Affinities', () => {
  test('parses compound multi-element damage formulas', () => {
    const parts = parseCompoundDamage('1d8+3 cortante + 1d6 fogo');
    expect(parts).toHaveLength(2);
    expect(parts[0]).toEqual({ count: 1, sides: 8, modifier: 3, type: 'cortante' });
    expect(parts[1]).toEqual({ count: 1, sides: 6, modifier: 0, type: 'fogo' });
  });

  test('matches damage affinities case-insensitively', () => {
    expect(matchesAffinity(['Fogo', 'Veneno'], 'fogo')).toBe(true);
    expect(matchesAffinity(['Fogo'], 'gelo')).toBe(false);
  });

  test('evaluates advantage/disadvantage based on target conditions', () => {
    expect(combatEngine.evaluateAdvantageMode({ conditions: [] }, { conditions: ['Paralisado'] }, 'melee')).toBe(
      'advantage'
    );
    expect(combatEngine.evaluateAdvantageMode({ conditions: [] }, { conditions: ['Caído'] }, 'ranged')).toBe(
      'disadvantage'
    );
    expect(combatEngine.evaluateAdvantageMode({ conditions: [] }, { conditions: ['Cego'] }, 'melee')).toBe(
      'advantage'
    );
  });
});

describe('Local-First Password Hashing & Legacy Migration', () => {
  test('hashes passwords with SHA-256 prefix and verifies accurately', async () => {
    const hash = await hashPassword('segredo-arcano');
    expect(hash.startsWith('sha256:')).toBe(true);
    const ok = await verifyPassword('segredo-arcano', hash);
    expect(ok).toEqual({ valid: true, needsUpgrade: false });
    const bad = await verifyPassword('errado', hash);
    expect(bad).toEqual({ valid: false, needsUpgrade: false });
  });

  test('accepts legacy plaintext password once and signals hash upgrade', async () => {
    const legacy = await verifyPassword('arcanelore123', 'arcanelore123');
    expect(legacy).toEqual({ valid: true, needsUpgrade: true });
    const badLegacy = await verifyPassword('outra', 'arcanelore123');
    expect(badLegacy).toEqual({ valid: false, needsUpgrade: false });
  });
});
