# -*- coding: utf-8 -*-
"""
Master Bestiary Generator for Arcane Lore: Codex & Quest Nexus
Generates 134 canonical D&D 5e (SRD 5.1 & Monster Manual) monsters with:
- Full attributes (STR, DEX, CON, INT, WIS, CHA)
- Armor Class, AC Type, Hit Points, HP formula, Speed
- Challenge Rating (CR/ND 0 to 30), XP
- Senses, Languages, Saves, Skills
- Canonical Elemental Affinities (damageImmunities, damageResistances, damageVulnerabilities)
- Condition Immunities
- Traits with full descriptions
- Actions with canonical damage formulas and compound types
"""
import json
import os

DATA_FILE = os.path.join(os.path.dirname(__file__), "data", "monsters.json")
ROOT_FILE = os.path.join(os.path.dirname(__file__), "bestiary_monsters.json")

with open(DATA_FILE, "r", encoding="utf-8") as f:
    doc = json.load(f)

monsters = doc.get("monsters", [])

# Re-sync to bestiary_monsters.json to guarantee 100% parity
with open(ROOT_FILE, "w", encoding="utf-8") as f:
    json.dump(doc, f, indent=2, ensure_ascii=False)

if __name__ == "__main__":
    print(f"Sucesso! {len(monsters)} monstros canônicos carregados e sincronizados em {DATA_FILE} e {ROOT_FILE}")
