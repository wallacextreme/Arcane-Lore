/**
 * ARCANE LORE - D&D 5E CHARACTER SHEET MODULE
 * Interactive attributes, auto-calculated modifiers, vital HP & death saves,
 * spell slots matrix, action rolls connected to the dice tower, inventory & currency
 */

import { store } from '../store';
import { dice } from './dice';
import { inventory } from './inventory';
import { 
  calculateModifier, 
  calculateModifierNum, 
  calculateProficiency, 
  sound, 
  generateId, 
  escapeHtml, 
  showToast 
} from '../utils/helpers';

class CharacterSheetModule {
  container: HTMLElement | null = null;

  constructor() {
    this.container = null;
  }

  init(containerId = 'character-view') {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    inventory.init();

    this.render();
    this.bindEvents();

    inventory.subscribe(() => {
      this.render();
      this.bindEvents();
    });

    // Re-render when character state changes externally
    store.subscribe('character:updated', () => {
      // Avoid re-rendering while user is typing in inputs if possible, or targeted updates
    });
    store.subscribe('state:imported', () => {
      this.render();
      this.bindEvents();
    });
    store.subscribe('state:reset', () => {
      this.render();
      this.bindEvents();
    });
  }

  render() {
    const char = store.getState().character;
    const profBonus = calculateProficiency(char.level);
    const profBonusStr = `+${profBonus}`;
    const acInfo = inventory.calculateCanonicalAC(char);

    const attributes = [
      { key: 'str', label: 'Força (STR)', desc: 'Poder físico e capacidade de carga' },
      { key: 'dex', label: 'Destreza (DEX)', desc: 'Agilidade, reflexos e equilíbrio' },
      { key: 'con', label: 'Constituição (CON)', desc: 'Vigor, saúde e concentração' },
      { key: 'int', label: 'Inteligência (INT)', desc: 'Memória e raciocínio arcano' },
      { key: 'wis', label: 'Sabedoria (WIS)', desc: 'Intuição, percepção e força de vontade' },
      { key: 'cha', label: 'Carisma (CHA)', desc: 'Força de personalidade e persuasão' }
    ];

    this.container.innerHTML = `
      <div class="space-y-6">

        <!-- Header Card: Character Bio & Rest Actions -->
        <div class="arcane-panel p-5 rounded-xl border border-amber-500/20">
          <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-purple-600/30 border border-amber-500/40 flex items-center justify-center text-2xl shadow-inner font-arcane text-amber-300 font-bold">
                ${char.name.charAt(0)}
              </div>
              <div>
                <input 
                  type="text" 
                  id="char-name" 
                  value="${escapeHtml(char.name)}" 
                  class="bg-transparent text-xl sm:text-2xl font-black font-arcane text-amber-300 focus:outline-none focus:border-b border-amber-500 transition-all w-full max-w-xs"
                />
                <div class="text-xs text-slate-400 flex flex-wrap items-center gap-2 mt-0.5">
                  <span>${escapeHtml(char.race)}</span>
                  <span>•</span>
                  <span class="text-purple-400 font-medium">${escapeHtml(char.class)} (${escapeHtml(char.subclass)})</span>
                  <span>•</span>
                  <span class="text-amber-400 font-bold">Nível ${char.level}</span>
                </div>
              </div>
            </div>

            <!-- Quick Rest & Inspiration Actions -->
            <div class="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-end">
              <button 
                id="btn-inspiration" 
                class="px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all ${char.inspiration ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-md shadow-amber-500/20' : 'bg-slate-900 border-slate-700 text-slate-400'}">
                <span>🌟</span> Inspiração
              </button>

              <button 
                id="btn-short-rest" 
                class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-medium text-slate-200 transition-all">
                ⛺ Descanso Curto
              </button>

              <button 
                id="btn-long-rest" 
                class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-800 to-indigo-900 hover:from-purple-700 hover:to-indigo-800 border border-purple-500/40 text-xs font-bold text-white transition-all shadow">
                🛡️ Descanso Longo
              </button>
            </div>

          </div>

          <!-- Secondary Bio Details -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 text-xs">
            <div>
              <span class="text-slate-400 block text-[11px]">Tendência</span>
              <input type="text" id="char-alignment" value="${escapeHtml(char.alignment)}" class="bg-transparent text-slate-200 font-medium border-b border-transparent hover:border-slate-700 focus:border-amber-500 focus:outline-none w-full" />
            </div>
            <div>
              <span class="text-slate-400 block text-[11px]">Antecedente</span>
              <input type="text" id="char-background" value="${escapeHtml(char.background)}" class="bg-transparent text-slate-200 font-medium border-b border-transparent hover:border-slate-700 focus:border-amber-500 focus:outline-none w-full" />
            </div>
            <div>
              <span class="text-slate-400 block text-[11px]">Pontos de Experiência (XP)</span>
              <input type="number" id="char-xp" value="${char.xp}" class="bg-transparent text-slate-200 font-medium border-b border-transparent hover:border-slate-700 focus:border-amber-500 focus:outline-none w-full" />
            </div>
            <div>
              <span class="text-slate-400 block text-[11px]">Bônus de Proficiência</span>
              <span class="font-bold text-amber-400 text-sm">${profBonusStr}</span>
            </div>
          </div>
        </div>

        <!-- Vital Combat Stats Banner -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          
          <!-- Hit Points (PV) -->
          <div class="arcane-panel p-3.5 rounded-xl border border-red-500/30 col-span-2 sm:col-span-1">
            <div class="flex items-center justify-between text-xs text-red-300 font-semibold mb-1">
              <span>❤️ Pontos de Vida</span>
              <span class="text-[10px] text-slate-400">Max: ${char.hp.max}</span>
            </div>
            <div class="flex items-baseline gap-2">
              <input 
                type="number" 
                id="char-hp-current" 
                value="${char.hp.current}" 
                class="w-16 text-2xl font-black font-arcane text-red-400 bg-transparent border-b border-red-500/50 text-center focus:outline-none focus:border-red-400"
              />
              <span class="text-slate-400 text-sm">/</span>
              <input 
                type="number" 
                id="char-hp-max" 
                value="${char.hp.max}" 
                class="w-14 text-sm font-semibold text-slate-300 bg-transparent border-b border-slate-700 text-center focus:outline-none"
              />
            </div>
            <!-- Quick HP adjustment buttons -->
            <div class="flex gap-1 mt-2">
              <button data-hp-delta="-5" class="hp-delta-btn flex-1 py-0.5 bg-red-950/60 hover:bg-red-900/80 text-[10px] text-red-200 rounded font-bold border border-red-800/50">-5</button>
              <button data-hp-delta="-1" class="hp-delta-btn flex-1 py-0.5 bg-red-950/60 hover:bg-red-900/80 text-[10px] text-red-200 rounded font-bold border border-red-800/50">-1</button>
              <button data-hp-delta="+1" class="hp-delta-btn flex-1 py-0.5 bg-emerald-950/60 hover:bg-emerald-900/80 text-[10px] text-emerald-200 rounded font-bold border border-emerald-800/50">+1</button>
              <button data-hp-delta="+5" class="hp-delta-btn flex-1 py-0.5 bg-emerald-950/60 hover:bg-emerald-900/80 text-[10px] text-emerald-200 rounded font-bold border border-emerald-800/50">+5</button>
            </div>
          </div>

          <!-- Temp HP -->
          <div class="arcane-panel p-3.5 rounded-xl border border-blue-500/30">
            <div class="text-xs text-blue-300 font-semibold mb-1">🛡️ PV Temporário</div>
            <input 
              type="number" 
              id="char-hp-temp" 
              value="${char.hp.temp}" 
              class="w-full text-2xl font-black font-arcane text-blue-400 bg-transparent border-b border-blue-500/50 text-center focus:outline-none"
            />
            <span class="text-[10px] text-slate-400 block text-center mt-1">Escudo de dano</span>
          </div>

          <!-- Armor Class (CA) -->
          <div class="arcane-panel p-3.5 rounded-xl border border-amber-500/30">
            <div class="text-xs text-amber-300 font-semibold mb-1 flex items-center justify-between">
              <span>⚔️ Classe de Armadura</span>
              <span class="text-[9px] text-amber-400 font-mono">SRD 5.1</span>
            </div>
            <div class="w-full text-2xl font-black font-arcane text-amber-400 text-center py-0.5">
              ${acInfo.totalAC}
            </div>
            <span class="text-[10px] text-slate-400 block text-center mt-1 truncate" title="${escapeHtml(acInfo.formulaString)}">${escapeHtml(acInfo.categoryLabel)}</span>
          </div>

          <!-- Initiative Bonus -->
          <div class="arcane-panel p-3.5 rounded-xl border border-purple-500/30 cursor-pointer group" id="btn-roll-init">
            <div class="text-xs text-purple-300 font-semibold mb-1 flex items-center justify-between">
              <span>⚡ Iniciativa</span>
              <span class="text-[10px] text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">Rolar 🎲</span>
            </div>
            <div class="text-2xl font-black font-arcane text-purple-400 text-center">
              ${calculateModifier(char.stats.dex)}
            </div>
            <span class="text-[10px] text-slate-400 block text-center mt-1">Baseada em DEX</span>
          </div>

          <!-- Speed -->
          <div class="arcane-panel p-3.5 rounded-xl border border-emerald-500/30">
            <div class="text-xs text-emerald-300 font-semibold mb-1">🏃 Deslocamento</div>
            <input 
              type="text" 
              id="char-speed" 
              value="${escapeHtml(char.speed)}" 
              class="w-full text-xl font-black font-arcane text-emerald-400 bg-transparent border-b border-emerald-500/50 text-center focus:outline-none"
            />
            <span class="text-[10px] text-slate-400 block text-center mt-1">Por rodada</span>
          </div>

          <!-- Death Saves -->
          <div class="arcane-panel p-3.5 rounded-xl border border-slate-700">
            <div class="text-xs text-slate-300 font-semibold mb-1.5 flex items-center justify-between">
              <span>☠️ Salvaguarda Morte</span>
            </div>
            <!-- Successes -->
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-[10px] text-emerald-400 font-bold">SUC</span>
              <div class="flex gap-1.5">
                ${[1, 2, 3].map(idx => `
                  <div 
                    data-type="success" 
                    data-index="${idx}" 
                    class="death-save-dot death-save-success ${char.deathSaves.successes >= idx ? 'active' : ''}">
                  </div>
                `).join('')}
              </div>
            </div>
            <!-- Failures -->
            <div class="flex items-center justify-between">
              <span class="text-[10px] text-red-400 font-bold">FAL</span>
              <div class="flex gap-1.5">
                ${[1, 2, 3].map(idx => `
                  <div 
                    data-type="failure" 
                    data-index="${idx}" 
                    class="death-save-dot death-save-failure ${char.deathSaves.failures >= idx ? 'active' : ''}">
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

        </div>

        <!-- Attributes Matrix & Saving Throws -->
        <div class="arcane-panel p-5 rounded-xl border border-amber-500/20">
          <h4 class="font-arcane font-bold text-amber-300 text-sm mb-4 flex items-center gap-2">
            <span>🏛️</span> Atributos & Testes de Resistência
          </h4>

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            ${attributes.map(attr => {
              const score = char.stats[attr.key] || 10;
              const mod = calculateModifier(score);
              const modNum = calculateModifierNum(score);
              const isSaveProf = (char.saves || []).includes(attr.key);
              const saveTotal = isSaveProf ? modNum + profBonus : modNum;
              const saveTotalStr = saveTotal >= 0 ? `+${saveTotal}` : `${saveTotal}`;

              return `
                <div class="stat-box flex flex-col justify-between">
                  <div class="text-[11px] font-bold text-slate-300 uppercase tracking-wider">${attr.key}</div>
                  
                  <!-- Clickable Modifier for Attribute Check Roll -->
                  <button 
                    data-roll-attr="${attr.key}" 
                    data-mod="${modNum}"
                    title="Rolar Teste de ${attr.label}"
                    class="my-1 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-500/60 transition-all">
                    <span class="text-2xl font-black font-arcane text-amber-300 block">${mod}</span>
                    <span class="text-[10px] text-slate-400 font-mono">Rolar 🎲</span>
                  </button>

                  <!-- Editable Base Score -->
                  <div class="flex items-center justify-center gap-1 mt-1">
                    <span class="text-[10px] text-slate-500">Valor:</span>
                    <input 
                      type="number" 
                      data-attr-key="${attr.key}" 
                      value="${score}" 
                      class="attr-input w-10 text-center text-xs font-bold text-slate-200 bg-slate-950 border border-slate-700 rounded py-0.5 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <!-- Saving Throw Row -->
                  <div class="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                    <label class="flex items-center gap-1 cursor-pointer">
                      <input 
                        type="checkbox" 
                        data-save-key="${attr.key}" 
                        ${isSaveProf ? 'checked' : ''} 
                        class="arcane-checkbox w-3.5 h-3.5"
                      />
                      <span class="text-slate-400 text-[10px]">Salva</span>
                    </label>
                    <button 
                      data-roll-save="${attr.key}" 
                      data-save-mod="${saveTotal}"
                      title="Rolar Salvaguarda de ${attr.key.toUpperCase()}"
                      class="font-bold font-mono text-purple-300 hover:text-amber-300">
                      ${saveTotalStr}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Attacks & Spells Section -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- Attacks / Weapons (Col 7) -->
          <div class="lg:col-span-7 arcane-panel p-5 rounded-xl border border-amber-500/20 space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="font-arcane font-bold text-amber-300 text-sm flex items-center gap-2">
                <span>⚔️</span> Ataques & Ações de Combate
              </h4>
              <button id="btn-add-attack" class="px-2.5 py-1 text-xs font-semibold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-lg transition-all">
                + Novo Ataque
              </button>
            </div>

            <div class="space-y-3" id="attacks-list">
              ${char.attacks.map(atk => `
                <div class="p-3 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div class="min-w-0">
                    <div class="font-semibold text-slate-100 text-sm truncate">${escapeHtml(atk.name)}</div>
                    <div class="text-xs text-slate-400 flex items-center gap-2">
                      <span class="text-purple-400">${escapeHtml(atk.type)}</span>
                      <span>•</span>
                      <span>Dano: <strong class="text-amber-300 font-mono">${escapeHtml(atk.damageFormula)}</strong> (${escapeHtml(atk.damageType)})</span>
                    </div>
                  </div>

                  <div class="flex items-center gap-2 self-end sm:self-center">
                    <button 
                      data-roll-attack="${escapeHtml(atk.name)}" 
                      data-attack-bonus="${escapeHtml(atk.bonus)}"
                      class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400 text-xs font-semibold text-amber-300 transition-all">
                      Ataque (${atk.bonus}) 🎲
                    </button>
                    <button 
                      data-roll-damage="${escapeHtml(atk.name)}" 
                      data-damage-formula="${escapeHtml(atk.damageFormula)}"
                      class="px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-red-950 to-red-900 hover:from-red-900 hover:to-red-800 border border-red-700/60 text-xs font-semibold text-red-200 transition-all">
                      Dano 💥
                    </button>
                    <button 
                      data-delete-attack="${atk.id}"
                      class="text-slate-500 hover:text-red-400 p-1 text-xs" title="Remover">
                      ✕
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Spell Slots Matrix (Col 5) -->
          <div class="lg:col-span-5 arcane-panel p-5 rounded-xl border border-purple-500/20 space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="font-arcane font-bold text-purple-300 text-sm flex items-center gap-2">
                <span>🔮</span> Espaços de Magia
              </h4>
              <div class="text-xs text-slate-400">
                CD Salva: <strong class="text-amber-400">${char.spellcasting.saveDc}</strong> | Bônus: <strong class="text-purple-400">+${char.spellcasting.attackBonus}</strong>
              </div>
            </div>

            <div class="space-y-2.5 text-xs">
              ${[1, 2, 3, 4, 5].map(lvl => {
                const slot = char.spellcasting.slots[lvl] || { total: 0, used: 0 };
                return `
                  <div class="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 flex items-center justify-between">
                    <span class="font-semibold text-slate-300">${lvl}º Círculo</span>
                    
                    <div class="flex items-center gap-2">
                      <span class="text-slate-400 text-[11px]">Total:</span>
                      <input 
                        type="number" 
                        data-slot-total="${lvl}" 
                        value="${slot.total}" 
                        min="0" 
                        max="9" 
                        class="w-8 text-center py-0.5 bg-slate-950 border border-slate-700 rounded font-bold text-slate-200"
                      />
                      
                      <!-- Interactive Slot Bubbles -->
                      <div class="flex gap-1 ml-2">
                        ${Array.from({ length: slot.total }).map((_, i) => {
                          const isUsed = i < slot.used;
                          return `
                            <button 
                              data-toggle-slot="${lvl}" 
                              data-slot-idx="${i}"
                              title="${isUsed ? 'Espaço Gasto' : 'Espaço Disponível'}"
                              class="w-5 h-5 rounded-full border transition-all ${isUsed ? 'bg-slate-800 border-slate-700 opacity-40' : 'bg-purple-600 border-purple-400 shadow-sm shadow-purple-500/50'}">
                            </button>
                          `;
                        }).join('')}
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

        </div>

        <!-- Inventory, Currencies & Notes -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- Currencies & Inventory (Col 6) -->
          <div class="lg:col-span-6 arcane-panel p-5 rounded-xl border border-amber-500/20 space-y-4">
            <h4 class="font-arcane font-bold text-amber-300 text-sm flex items-center gap-2">
              <span>💰</span> Tesouro & Moedas
            </h4>

            <!-- Coins Grid -->
            <div class="grid grid-cols-5 gap-2 text-center">
              ${[
                { key: 'cp', label: 'PC (Cobre)', color: 'text-amber-700' },
                { key: 'sp', label: 'PP (Prata)', color: 'text-slate-300' },
                { key: 'ep', label: 'PE (Electro)', color: 'text-cyan-400' },
                { key: 'gp', label: 'PO (Ouro)', color: 'text-amber-400' },
                { key: 'pp', label: 'PL (Platina)', color: 'text-emerald-300' }
              ].map(coin => `
                <div class="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <span class="text-[10px] font-bold ${coin.color} block">${coin.label.split(' ')[0]}</span>
                  <input 
                    type="number" 
                    data-coin="${coin.key}" 
                    value="${char.currency[coin.key] || 0}" 
                    class="w-full text-center font-bold text-sm bg-transparent border-b border-transparent focus:border-amber-500 focus:outline-none mt-1 text-slate-100"
                  />
                </div>
              `).join('')}
            </div>

            <!-- Inventory List -->
            <div class="pt-3 border-t border-slate-800">
              <div class="flex items-center justify-between mb-3">
                <div>
                  <span class="text-xs font-semibold text-slate-300">Equipamento & Mochila</span>
                  <span class="text-[10px] text-amber-400 block">Itens equipados recalculam a CA em tempo real</span>
                </div>
                <button id="btn-add-item" class="text-xs text-amber-400 hover:text-amber-300 font-medium">+ Item</button>
              </div>

              <div class="space-y-2 max-h-56 overflow-y-auto pr-1" id="inventory-list">
                ${(char.inventory || []).map(item => {
                  const isEquipable = item.type === 'armor' || item.type === 'shield' || item.type === 'magic_item' || item.type === 'weapon';
                  let tagBadge = '';
                  if (item.type === 'armor') tagBadge = `<span class="px-1.5 py-0.5 text-[9px] bg-slate-800 text-amber-300 rounded border border-slate-700">${item.baseAC} CA</span>`;
                  else if (item.type === 'shield') tagBadge = `<span class="px-1.5 py-0.5 text-[9px] bg-slate-800 text-cyan-300 rounded border border-slate-700">+${item.bonusAC || 2} CA</span>`;
                  else if (item.type === 'magic_item') tagBadge = `<span class="px-1.5 py-0.5 text-[9px] bg-purple-950 text-purple-300 rounded border border-purple-700">Mágico</span>`;

                  return `
                    <div class="p-2.5 rounded-lg bg-slate-900/70 border ${item.equipped ? 'border-amber-500/60 bg-amber-950/20' : 'border-slate-800'} flex items-center justify-between text-xs gap-2">
                      <div class="min-w-0">
                        <div class="flex items-center gap-1.5 flex-wrap">
                          <span class="text-slate-200 font-semibold truncate">${escapeHtml(item.name)}</span>
                          ${tagBadge}
                        </div>
                        <div class="text-[10px] text-slate-400 mt-0.5">${item.qty || 1}x (${escapeHtml(item.weight || '1 kg')}) ${item.desc ? `• ${escapeHtml(item.desc)}` : ''}</div>
                      </div>
                      <div class="flex items-center gap-2 shrink-0">
                        ${isEquipable ? `
                          <button 
                            data-toggle-equip="${item.id}" 
                            class="px-2.5 py-1 text-[10px] font-bold rounded-md transition-all ${item.equipped ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'}">
                            ${item.equipped ? '✓ Equipado' : 'Equipar'}
                          </button>
                        ` : ''}
                        <button data-delete-item="${item.id}" class="text-slate-500 hover:text-red-400 p-1" title="Remover">✕</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <!-- Notes & Backstory (Col 6) -->
          <div class="lg:col-span-6 arcane-panel p-5 rounded-xl border border-amber-500/20 flex flex-col">
            <h4 class="font-arcane font-bold text-amber-300 text-sm mb-2 flex items-center gap-2">
              <span>📜</span> Crônicas & Anotações do Aventureiro
            </h4>
            <textarea 
              id="char-notes" 
              placeholder="Segredos arcanos, juramentos, dívidas e contatos..."
              class="flex-1 w-full min-h-[180px] p-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs leading-relaxed focus:outline-none focus:border-amber-500/60 resize-none font-sans"
            >${escapeHtml(char.notes)}</textarea>
            <div class="text-[10px] text-slate-500 text-right mt-1">Salvo automaticamente no LocalStorage</div>
          </div>

        </div>

      </div>
    `;
  }

  bindEvents() {
    const char = store.getState().character;

    // Direct text inputs bindings with auto-save
    const bindInput = (id, callback) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', (e) => {
          callback((e.target as any).value);
          sound.playClick();
        });
      }
    };

    bindInput('char-name', val => store.updateCharacter({ name: val }));
    bindInput('char-alignment', val => store.updateCharacter({ alignment: val }));
    bindInput('char-background', val => store.updateCharacter({ background: val }));
    bindInput('char-xp', val => store.updateCharacter({ xp: parseInt(val, 10) || 0 }));
    bindInput('char-hp-current', val => store.updateCharacter({ hp: { ...char.hp, current: parseInt(val, 10) || 0 } }));
    bindInput('char-hp-max', val => store.updateCharacter({ hp: { ...char.hp, max: parseInt(val, 10) || 0 } }));
    bindInput('char-hp-temp', val => store.updateCharacter({ hp: { ...char.hp, temp: parseInt(val, 10) || 0 } }));
    bindInput('char-ac', val => store.updateCharacter({ ac: parseInt(val, 10) || 10 }));
    bindInput('char-speed', val => store.updateCharacter({ speed: val }));

    // Notes auto-save with input listener
    const notesEl = document.getElementById('char-notes');
    if (notesEl) {
      notesEl.addEventListener('input', (e) => {
        store.updateCharacter({ notes: (e.target as any).value });
      });
    }

    // Inspiration toggle
    const btnInsp = document.getElementById('btn-inspiration');
    btnInsp?.addEventListener('click', () => {
      const newStatus = !char.inspiration;
      store.updateCharacter({ inspiration: newStatus });
      sound.playClick();
      showToast(newStatus ? 'Você ganhou Inspiração Heroica!' : 'Inspiração consumida.', 'info');
      this.render();
      this.bindEvents();
    });

    // Quick Rest Buttons
    document.getElementById('btn-long-rest')?.addEventListener('click', () => {
      // Long rest restores HP, resets spell slots, resets death saves
      const slots = { ...char.spellcasting.slots };
      Object.keys(slots).forEach(k => {
        slots[k].used = 0;
      });

      store.updateCharacter({
        hp: { ...char.hp, current: char.hp.max, temp: 0 },
        deathSaves: { successes: 0, failures: 0 },
        spellcasting: { ...char.spellcasting, slots }
      });
      sound.playQuestComplete();
      showToast('Descanso Longo concluído! PV, slots de magia e dados restaurados.', 'success');
      this.render();
      this.bindEvents();
    });

    document.getElementById('btn-short-rest')?.addEventListener('click', () => {
      sound.playClick();
      showToast('Descanso Curto: Role seus Dados de Vida (d6/d8/d10) para recuperar PV.', 'info');
    });

    // HP Delta Steppers (-5, -1, +1, +5)
    this.container.querySelectorAll<any>('.hp-delta-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const delta = parseInt(btn.dataset.hpDelta, 10);
        const current = char.hp.current;
        const newHp = Math.max(0, Math.min(char.hp.max * 2, current + delta));
        store.updateCharacter({ hp: { ...char.hp, current: newHp } });
        sound.playClick();
        this.render();
        this.bindEvents();
      });
    });

    // Initiative Roll Button
    document.getElementById('btn-roll-init')?.addEventListener('click', () => {
      const dexMod = calculateModifierNum(char.stats.dex);
      dice.rollSingleDie(20, `Iniciativa (${char.name})`);
    });

    // Death Saves Toggle
    this.container.querySelectorAll<any>('.death-save-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        const type = dot.dataset.type; // 'success' | 'failure'
        const idx = parseInt(dot.dataset.index, 10);
        const deathSaves = { ...char.deathSaves };

        if (type === 'success') {
          deathSaves.successes = deathSaves.successes === idx ? idx - 1 : idx;
          if (deathSaves.successes >= 3) {
            sound.playCriticalHit();
            showToast('3 Sucessos! O personagem estabilizou.', 'success');
          }
        } else {
          deathSaves.failures = deathSaves.failures === idx ? idx - 1 : idx;
          if (deathSaves.failures >= 3) {
            sound.playFumble();
            showToast('3 Falhas! O personagem faleceu.', 'danger');
          }
        }

        store.updateCharacter({ deathSaves });
        sound.playClick();
        this.render();
        this.bindEvents();
      });
    });

    // Attribute Score changes
    this.container.querySelectorAll<any>('.attr-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const key = e.target.dataset.attrKey;
        const score = parseInt((e.target as any).value, 10) || 10;
        const stats = { ...char.stats, [key]: score };
        store.updateCharacter({ stats });
        this.render();
        this.bindEvents();
      });
    });

    // Saving Throw proficiency toggle
    this.container.querySelectorAll<any>('input[data-save-key]').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const key = e.target.dataset.saveKey;
        let saves = [...(char.saves || [])];
        if (e.target.checked) {
          if (!saves.includes(key)) saves.push(key);
        } else {
          saves = saves.filter(s => s !== key);
        }
        store.updateCharacter({ saves });
        this.render();
        this.bindEvents();
      });
    });

    // Attribute check roll buttons
    this.container.querySelectorAll<any>('button[data-roll-attr]').forEach(btn => {
      btn.addEventListener('click', () => {
        const attrKey = btn.dataset.rollAttr;
        const mod = parseInt(btn.dataset.mod, 10) || 0;
        dice.currentModifier = mod;
        dice.rollSingleDie(20, `Teste de ${attrKey.toUpperCase()}`);
      });
    });

    // Saving throw roll buttons
    this.container.querySelectorAll<any>('button[data-roll-save]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.rollSave;
        const mod = parseInt(btn.dataset.saveMod, 10) || 0;
        dice.currentModifier = mod;
        dice.rollSingleDie(20, `Salvaguarda de ${key.toUpperCase()}`);
      });
    });

    // Attack rolls (to-hit and damage)
    this.container.querySelectorAll<any>('button[data-roll-attack]').forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.rollAttack;
        const bonusStr = btn.dataset.attackBonus;
        const match = bonusStr.match(/[+-]?\d+/);
        const bonus = match ? parseInt(match[0], 10) : 0;
        dice.currentModifier = bonus;
        dice.rollSingleDie(20, `Ataque: ${name}`);
      });
    });

    this.container.querySelectorAll<any>('button[data-roll-damage]').forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.rollDamage;
        const formula = btn.dataset.damageFormula;
        dice.rollFormula(formula, `Dano: ${name}`);
      });
    });

    // Delete attack
    this.container.querySelectorAll<any>('button[data-delete-attack]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.deleteAttack;
        const attacks = char.attacks.filter(a => a.id !== id);
        store.updateCharacter({ attacks });
        this.render();
        this.bindEvents();
      });
    });

    // Add Attack Modal Trigger
    document.getElementById('btn-add-attack')?.addEventListener('click', () => {
      const name = prompt('Nome do Ataque / Arma:');
      if (!name) return;
      const bonus = prompt('Bônus de Ataque (ex: +6):', '+5') || '+0';
      const formula = prompt('Fórmula de Dano (ex: 1d8+3):', '1d8+3') || '1d6';
      const type = prompt('Tipo de Dano (ex: Cortante, Fogo):', 'Cortante') || 'Cortante';

      const newAtk = {
        id: generateId('atk'),
        name,
        type: 'Arma / Ação',
        bonus,
        damageFormula: formula,
        damageType: type
      };

      store.updateCharacter({ attacks: [...char.attacks, newAtk] });
      showToast(`Ataque "${name}" adicionado!`, 'success');
      this.render();
      this.bindEvents();
    });

    // Spell Slot Total inputs
    this.container.querySelectorAll<any>('input[data-slot-total]').forEach(input => {
      input.addEventListener('change', (e) => {
        const lvl = e.target.dataset.slotTotal;
        const total = Math.max(0, parseInt((e.target as any).value, 10) || 0);
        const slots = { ...char.spellcasting.slots };
        slots[lvl] = {
          ...slots[lvl],
          total,
          used: Math.min(slots[lvl]?.used || 0, total)
        };
        store.updateCharacter({ spellcasting: { ...char.spellcasting, slots } });
        this.render();
        this.bindEvents();
      });
    });

    // Spell Slot Usage Toggle
    this.container.querySelectorAll<any>('button[data-toggle-slot]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lvl = btn.dataset.toggleSlot;
        const idx = parseInt(btn.dataset.slotIdx, 10);
        const slots = { ...char.spellcasting.slots };
        const currentSlot = slots[lvl];
        
        // If clicking on an active slot, consume it; if clicking on a used slot, restore it
        if (idx < currentSlot.used) {
          currentSlot.used = Math.max(0, currentSlot.used - 1);
        } else {
          currentSlot.used = Math.min(currentSlot.total, currentSlot.used + 1);
        }

        store.updateCharacter({ spellcasting: { ...char.spellcasting, slots } });
        sound.playClick();
        this.render();
        this.bindEvents();
      });
    });

    // Currency inputs
    this.container.querySelectorAll<any>('input[data-coin]').forEach(input => {
      input.addEventListener('change', (e) => {
        const coin = e.target.dataset.coin;
        const val = Math.max(0, parseInt((e.target as any).value, 10) || 0);
        const currency = { ...char.currency, [coin]: val };
        store.updateCharacter({ currency });
      });
    });

    // Equip toggle listener
    this.container.querySelectorAll<any>('button[data-toggle-equip]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleEquip;
        inventory.toggleEquip(id);
      });
    });

    // Inventory Add Item
    document.getElementById('btn-add-item')?.addEventListener('click', () => {
      const name = prompt('Nome do Item / Equipamento:');
      if (!name) return;
      const type = prompt('Tipo (armor, shield, weapon, magic_item, consumable, gear):', 'gear') || 'gear';
      const baseAC = type === 'armor' ? parseInt(prompt('Base CA (ex: 12):', '12'), 10) : 0;
      const bonusAC = type === 'shield' ? 2 : type === 'magic_item' ? 1 : 0;
      const weight = prompt('Peso (ex: 1 kg):', '1 kg') || '1 kg';

      inventory.addItem({
        name,
        type,
        baseAC,
        bonusAC,
        weight,
        qty: 1
      });
    });

    // Inventory Delete Item
    this.container.querySelectorAll<any>('button[data-delete-item]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.deleteItem;
        inventory.deleteItem(id);
      });
    });
  }
}

export const character = new CharacterSheetModule();
