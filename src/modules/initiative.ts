/**
 * ARCANE LORE - INITIATIVE & COMBAT ENCOUNTER TRACKER
 * D&D 5e turn-based combat management, conditions status,
 * round counting, HP quick adjustment, compendium integration
 */

import { store } from '../store';
import { sound, generateId, escapeHtml, showToast } from '../utils/helpers';
import { dice } from './dice';
import { combatEngine, CombatEngine } from './combat-engine';

const DND_CONDITIONS = [
  'Amedrontado',
  'Atordoado',
  'Caído',
  'Cego',
  'Concentrando',
  'Enfeitiçado',
  'Envenenado',
  'Incapacitado',
  'Inconsciente',
  'Invisível',
  'Paralisado',
  'Petrificado',
  'Surdo'
];

class InitiativeTrackerModule {
  container: HTMLElement | null = null;

  constructor() {
    this.container = null;
  }

  init(containerId = 'combat-view') {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.render();
    this.bindEvents();

    store.subscribe('combat:updated', () => {
      this.render();
      this.bindEvents();
    });

    combatEngine.subscribe(() => {
      this.render();
      this.bindEvents();
    });
  }

  render() {
    const combat = store.getState().combat || { round: 1, currentTurnIndex: 0, combatants: [] };
    const sortedCombatants = [...combat.combatants].sort((a, b) => (b.initiative || 0) - (a.initiative || 0));
    const activeCombatant = sortedCombatants[combat.currentTurnIndex] || null;

    this.container.innerHTML = `
      <div class="space-y-6">

        <!-- Combat Header & Turn Tracker Bar -->
        <div class="arcane-panel p-5 rounded-xl border border-amber-500/20">
          <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            
            <!-- Round & Active Turn Indicator -->
            <div class="flex items-center gap-4">
              <div class="px-4 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-center">
                <span class="text-[10px] uppercase font-bold text-slate-400 block">Rodada</span>
                <span class="text-2xl font-black font-arcane text-amber-400">${combat.round || 1}</span>
              </div>

              <div>
                <div class="text-xs text-slate-400 font-semibold uppercase tracking-wider">Turno Atual</div>
                <div class="text-lg sm:text-xl font-black font-arcane ${activeCombatant ? 'text-amber-300' : 'text-slate-400'} flex items-center gap-2">
                  <span>⚔️</span> ${activeCombatant ? escapeHtml(activeCombatant.name) : 'Nenhum combatente'}
                </div>
              </div>
            </div>

            <!-- Turn Management Buttons -->
            <div class="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-end">
              <button 
                id="btn-prev-turn" 
                class="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 border border-slate-700 transition-all">
                ⏮ Turno Anterior
              </button>

              <button 
                id="btn-next-turn" 
                class="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider shadow-lg transition-all flex items-center gap-1.5">
                Próximo Turno ⏭
              </button>

              <button 
                id="btn-roll-all-init" 
                class="px-3 py-2 rounded-lg bg-purple-900/60 hover:bg-purple-800 border border-purple-500/40 text-xs font-semibold text-purple-200 transition-all">
                🎲 Rolar Iniciativas
              </button>

              <button 
                id="btn-add-combatant-modal" 
                class="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold text-slate-200 transition-all">
                + Combatente
              </button>
            </div>

          </div>

          <!-- Quick Info Bar -->
          <div class="flex items-center justify-between pt-3 text-xs text-slate-400">
            <span>Total de Combatentes: <strong class="text-slate-200">${combat.combatants.length}</strong></span>
            <button id="btn-reset-encounter" class="text-red-400 hover:text-red-300">Reiniciar Combate</button>
          </div>
        </div>

        <!-- Combatants Order List -->
        <div class="space-y-3">
          ${sortedCombatants.length === 0 ? `
            <div class="text-center py-16 arcane-panel rounded-xl border border-slate-800">
              <span class="text-4xl block mb-2">🛡️</span>
              <p class="text-slate-400 text-sm font-semibold">Nenhum combatente ativo no encontro.</p>
              <p class="text-slate-500 text-xs mt-1">Clique em "+ Combatente" ou adicione criaturas diretamente do Compêndio.</p>
            </div>
          ` : sortedCombatants.map((c, index) => {
            const isActive = index === combat.currentTurnIndex;
            const hpPct = c.maxHp > 0 ? Math.max(0, Math.min(100, Math.round((c.hp / c.maxHp) * 100))) : 0;
            let hpBarColor = 'from-emerald-600 to-emerald-400';
            if (hpPct <= 25) hpBarColor = 'from-red-600 to-red-400';
            else if (hpPct <= 50) hpBarColor = 'from-amber-600 to-amber-400';

            return `
              <div class="arcane-card arcane-panel p-4 rounded-xl border transition-all ${isActive ? 'border-amber-500 shadow-xl shadow-amber-500/10 bg-slate-900/95 ring-1 ring-amber-500/40' : 'border-slate-800 bg-slate-900/70'}">
                
                <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                  
                  <!-- Left: Initiative Rank & Name -->
                  <div class="flex items-center gap-3 min-w-0 flex-1">
                    
                    <!-- Initiative Score Badge -->
                    <div class="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-slate-950 border ${isActive ? 'border-amber-500 text-amber-300' : 'border-slate-700 text-slate-300'} font-arcane shrink-0">
                      <span class="text-[9px] text-slate-500 uppercase font-bold">INIT</span>
                      <input 
                        type="number" 
                        data-combatant-id="${c.id}" 
                        data-field="initiative" 
                        value="${c.initiative || 0}" 
                        class="w-8 text-center text-sm font-black bg-transparent focus:outline-none"
                      />
                    </div>

                    <!-- Name, Type Badge & AC -->
                    <div class="min-w-0">
                      <div class="flex items-center gap-2">
                        <h4 class="font-arcane font-bold text-sm sm:text-base ${isActive ? 'text-amber-300 glow-gold' : 'text-slate-200'} truncate">
                          ${escapeHtml(c.name)}
                        </h4>
                        <span class="px-2 py-0.5 text-[10px] font-bold rounded-full ${c.isPlayer ? 'bg-amber-950 text-amber-300 border border-amber-500/40' : 'bg-red-950 text-red-300 border border-red-500/40'}">
                          ${c.isPlayer ? 'Jogador' : 'Inimigo/NPC'}
                        </span>
                      </div>

                      <div class="text-xs text-slate-400 flex items-center gap-3 mt-0.5 flex-wrap">
                        <span>CA: <strong class="text-amber-400">${c.ac || 10}</strong></span>
                        <span>•</span>
                        <span>PV: <strong class="${c.hp === 0 ? 'text-red-400 font-bold' : 'text-slate-200'}">${c.hp} / ${c.maxHp}</strong></span>
                        ${(c.damageImmunities && c.damageImmunities.length > 0) ? `
                          <span class="text-[9px] text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 px-1.5 py-0.5 rounded font-mono" title="Imunidade a Dano">
                            Imune: ${escapeHtml(c.damageImmunities.join(', '))}
                          </span>
                        ` : ''}
                        ${(c.damageResistances && c.damageResistances.length > 0) ? `
                          <span class="text-[9px] text-blue-300 bg-blue-950/80 border border-blue-500/40 px-1.5 py-0.5 rounded font-mono" title="Resistência a Dano (Metade)">
                            Resist: ${escapeHtml(c.damageResistances.join(', '))}
                          </span>
                        ` : ''}
                        ${(c.damageVulnerabilities && c.damageVulnerabilities.length > 0) ? `
                          <span class="text-[9px] text-red-300 bg-red-950/80 border border-red-500/40 px-1.5 py-0.5 rounded font-mono" title="Vulnerabilidade a Dano (Dobro)">
                            Vuln: ${escapeHtml(c.damageVulnerabilities.join(', '))}
                          </span>
                        ` : ''}
                      </div>
                    </div>

                  </div>

                  <!-- Middle: HP Bar & Quick Modifiers -->
                  <div class="w-full lg:w-72 space-y-1.5">
                    <div class="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div class="h-full bg-gradient-to-r ${hpBarColor} transition-all duration-300" style="width: ${hpPct}%"></div>
                    </div>

                    <div class="flex items-center gap-1 justify-center">
                      <button data-hp-mod="${c.id}" data-delta="-10" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-red-950 text-slate-300 hover:text-red-300 text-[10px] font-bold border border-slate-700">-10</button>
                      <button data-hp-mod="${c.id}" data-delta="-5" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-red-950 text-slate-300 hover:text-red-300 text-[10px] font-bold border border-slate-700">-5</button>
                      <button data-hp-mod="${c.id}" data-delta="-1" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-red-950 text-slate-300 hover:text-red-300 text-[10px] font-bold border border-slate-700">-1</button>
                      <button data-hp-mod="${c.id}" data-delta="+1" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-emerald-950 text-slate-300 hover:text-emerald-300 text-[10px] font-bold border border-slate-700">+1</button>
                      <button data-hp-mod="${c.id}" data-delta="+5" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-emerald-950 text-slate-300 hover:text-emerald-300 text-[10px] font-bold border border-slate-700">+5</button>
                      <button data-hp-mod="${c.id}" data-delta="+10" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-emerald-950 text-slate-300 hover:text-emerald-300 text-[10px] font-bold border border-slate-700">+10</button>
                    </div>
                  </div>

                  <!-- Right: Conditions & Actions (Survival or Attack) -->
                  <div class="flex flex-wrap items-center gap-1.5 self-end lg:self-center">
                    <!-- Conditions Badges -->
                    ${(c.conditions || []).map(cond => `
                      <span class="px-2 py-0.5 text-[10px] font-semibold bg-purple-950/80 text-purple-300 border border-purple-500/40 rounded-full flex items-center gap-1">
                        ${escapeHtml(cond)}
                        <button data-remove-condition="${c.id}" data-condition="${escapeHtml(cond)}" class="hover:text-red-400 ml-0.5">&times;</button>
                      </span>
                    `).join('')}

                    <!-- Tactical Survival or Attack Panel -->
                    ${(() => {
                      const isDead = (c.conditions || []).includes('Morto') || (c.conditions || []).includes('dead') || (c.deathSaves?.failures || 0) >= 3;
                      const isStable = (c.conditions || []).includes('Estável') || (c.conditions || []).includes('stable') || (c.deathSaves?.successes || 0) >= 3;
                      const isDying = c.isPlayer && c.hp === 0 && !isDead;

                      if (isDead) {
                        return `
                          <span class="px-2.5 py-1 text-[11px] font-black bg-red-950 text-red-300 border border-red-500/50 rounded-lg flex items-center gap-1 shadow">
                            <span>💀</span> Morto
                          </span>
                        `;
                      }

                      if (isDying) {
                        return `
                          <!-- Widget de Salvaguarda Contra a Morte (SRD 5.1) -->
                          <div class="death-save-widget flex flex-col sm:flex-row items-center gap-2 p-1.5 rounded-xl bg-slate-950/90 border border-red-500/50 shadow-inner">
                            <div class="flex items-center gap-2.5 text-xs">
                              <!-- Sucessos -->
                              <div class="flex items-center gap-1" title="Sucessos (10-19: +1, Nat 20: recupera 1 PV)">
                                <span class="text-[9px] text-emerald-400 font-bold uppercase tracking-wider">Sucessos:</span>
                                <div class="flex items-center gap-1">
                                  ${[1, 2, 3].map(i => `
                                    <div class="w-3.5 h-3.5 rounded-full border transition-all ${i <= (c.deathSaves?.successes || 0) ? 'bg-emerald-500 border-emerald-400 shadow-sm shadow-emerald-500/50 scale-110' : 'bg-slate-900 border-slate-700'}"></div>
                                  `).join('')}
                                </div>
                              </div>

                              <!-- Falhas -->
                              <div class="flex items-center gap-1" title="Falhas (2-9: +1, Nat 1: +2, 3 falhas = Morte)">
                                <span class="text-[9px] text-red-400 font-bold uppercase tracking-wider">Falhas:</span>
                                <div class="flex items-center gap-1">
                                  ${[1, 2, 3].map(i => {
                                    const filled = i <= (c.deathSaves?.failures || 0);
                                    return `
                                      <div class="w-3.5 h-3.5 rounded-full border transition-all flex items-center justify-center text-[8px] ${filled ? 'bg-red-600 border-red-400 text-white shadow-sm shadow-red-600/50 scale-110 font-black' : 'bg-slate-900 border-slate-700 text-transparent'}">
                                        💀
                                      </div>
                                    `;
                                  }).join('')}
                                </div>
                              </div>
                            </div>

                            ${isStable ? `
                              <span class="px-2.5 py-1 text-[10px] font-black bg-emerald-950 text-emerald-300 border border-emerald-500/50 rounded-lg flex items-center gap-1 shadow">
                                <span>🛡️</span> Estável
                              </span>
                            ` : `
                              <button 
                                data-roll-death-save="${c.id}" 
                                class="px-2.5 py-1 text-[11px] font-bold bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-600 text-white rounded-lg shadow-md border border-red-400/40 flex items-center gap-1 transition-all active:scale-95"
                                title="Rolar d20 Salvaguarda Contra a Morte">
                                <span>🎲</span> Rolar Salvaguarda (d20)
                              </button>
                            `}
                          </div>
                        `;
                      }

                      return `
                        <!-- Attack Target Button (Combat Engine) -->
                        <button 
                          data-attack-target="${c.id}" 
                          class="px-2.5 py-1 text-[11px] font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/50 rounded-lg transition-all flex items-center gap-1 shadow"
                          title="Resolver Ataque Canônico vs CA ${c.ac || 10}">
                          <span>⚔️</span> Atacar
                        </button>
                      `;
                    })()}

                    <!-- Add Condition Button -->
                    <button 
                      data-add-condition-prompt="${c.id}" 
                      class="px-2 py-0.5 text-[10px] font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-full transition-all">
                      + Condição
                    </button>

                    <button 
                      data-remove-combatant="${c.id}" 
                      class="p-1 text-slate-500 hover:text-red-400 text-xs ml-1" title="Remover do Combate">
                      ✕
                    </button>
                  </div>

                </div>

              </div>
            `;
          }).join('')}
        <!-- Tactical Combat Log (SRD 5.1) -->
        <div class="arcane-panel p-5 rounded-xl border border-amber-500/20 space-y-3">
          <div class="flex items-center justify-between pb-2 border-b border-slate-800">
            <h4 class="font-arcane font-bold text-amber-300 text-sm flex items-center gap-2">
              <span>📜</span> Log de Combate Tático (SRD 5.1)
            </h4>
            <button id="btn-clear-combat-log" class="text-xs text-slate-400 hover:text-red-400 transition-colors">
              Limpar Log
            </button>
          </div>

          <div id="combat-log-list" class="space-y-2 max-h-56 overflow-y-auto pr-1 text-xs">
            ${this.renderCombatLog()}
          </div>
        </div>

      </div>

      <!-- Attack Target vs CA Modal -->
      <div id="modal-combat-attack" class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden">
        <div id="modal-combat-attack-content" class="arcane-panel p-6 rounded-2xl border border-amber-500/40 w-full max-w-lg shadow-2xl relative">
          <!-- Dynamically populated -->
        </div>
      </div>

      <!-- Add Combatant Modal -->
      <div id="modal-new-combatant" class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden">
        <div class="arcane-panel p-6 rounded-2xl border border-amber-500/40 w-full max-w-md shadow-2xl relative">
          <div class="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
            <h4 class="font-arcane font-bold text-amber-300 text-base flex items-center gap-2">
              <span>⚔️</span> Adicionar Combatente
            </h4>
            <button id="btn-close-combatant-modal" class="text-slate-400 hover:text-white text-xl">&times;</button>
          </div>

          <form id="form-new-combatant" class="space-y-4 text-xs">
            <div>
              <label class="block font-semibold text-slate-300 mb-1">Nome do Combatente *</label>
              <input type="text" id="combatant-name" required placeholder="Ex: Guerreiro Orc ou Herói" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-300 mb-1">Iniciativa</label>
                <input type="number" id="combatant-init" placeholder="Ex: 15 (ou vazio para rolar)" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label class="block font-semibold text-slate-300 mb-1">Classe de Armadura (CA)</label>
                <input type="number" id="combatant-ac" value="13" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-300 mb-1">Pontos de Vida Máximos</label>
                <input type="number" id="combatant-hp" value="30" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label class="block font-semibold text-slate-300 mb-1">Tipo de Combatente</label>
                <select id="combatant-is-player" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500">
                  <option value="false">Inimigo / Monstro</option>
                  <option value="true">Jogador / Aliado</option>
                </select>
              </div>
            </div>

            <div class="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button type="button" id="btn-cancel-combatant" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg">Cancelar</button>
              <button type="submit" class="px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 text-slate-950 font-bold rounded-lg shadow">Inserir no Combate</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  bindEvents() {
    const combat = store.getState().combat;

    // Next Turn Button
    document.getElementById('btn-next-turn')?.addEventListener('click', () => {
      const sorted = [...combat.combatants].sort((a, b) => (b.initiative || 0) - (a.initiative || 0));
      if (sorted.length === 0) return;

      let nextIndex = combat.currentTurnIndex + 1;
      let round = combat.round || 1;

      if (nextIndex >= sorted.length) {
        nextIndex = 0;
        round++;
        sound.playTurnChime();
        showToast(`Início da Rodada ${round}!`, 'info');
      } else {
        sound.playClick();
      }

      store.updateCombat({ currentTurnIndex: nextIndex, round });
    });

    // Previous Turn Button
    document.getElementById('btn-prev-turn')?.addEventListener('click', () => {
      const sorted = [...combat.combatants].sort((a, b) => (b.initiative || 0) - (a.initiative || 0));
      if (sorted.length === 0) return;

      let prevIndex = combat.currentTurnIndex - 1;
      let round = combat.round || 1;

      if (prevIndex < 0) {
        prevIndex = Math.max(0, sorted.length - 1);
        round = Math.max(1, round - 1);
      }

      sound.playClick();
      store.updateCombat({ currentTurnIndex: prevIndex, round });
    });

    // Roll all initiatives
    document.getElementById('btn-roll-all-init')?.addEventListener('click', () => {
      sound.playDiceRoll();
      const updated = combat.combatants.map(c => {
        const roll = Math.floor(Math.random() * 20) + 1;
        return { ...c, initiative: roll };
      });
      store.updateCombat({ combatants: updated, currentTurnIndex: 0 });
      showToast('Todas as iniciativas foram roladas!', 'success');
    });

    // Reset encounter
    document.getElementById('btn-reset-encounter')?.addEventListener('click', () => {
      if (!confirm('Deseja reiniciar a rodada e zerar as posições do combate?')) return;
      store.updateCombat({ round: 1, currentTurnIndex: 0 });
      showToast('Encontro reiniciado na rodada 1.', 'info');
    });

    // HP Delta Steppers
    this.container.querySelectorAll<any>('button[data-hp-mod]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.hpMod;
        const delta = parseInt(btn.dataset.delta, 10);
        const combatants = combat.combatants.map(c => {
          if (c.id === id) {
            const newHp = Math.max(0, Math.min(c.maxHp * 2, c.hp + delta));
            return { ...c, hp: newHp };
          }
          return c;
        });
        sound.playClick();
        store.updateCombat({ combatants });
      });
    });

    // Remove Combatant
    this.container.querySelectorAll<any>('button[data-remove-combatant]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.removeCombatant;
        const combatants = combat.combatants.filter(c => c.id !== id);
        store.updateCombat({ combatants, currentTurnIndex: 0 });
        showToast('Combatente removido.', 'info');
      });
    });

    // Add Condition Prompt
    this.container.querySelectorAll<any>('button[data-add-condition-prompt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.addConditionPrompt;
        const condition = prompt(`Selecione a condição:\n${DND_CONDITIONS.join(', ')}`, 'Concentrando');
        if (!condition) return;

        const combatants = combat.combatants.map(c => {
          if (c.id === id) {
            const conds = c.conditions || [];
            if (!conds.includes(condition)) {
              return { ...c, conditions: [...conds, condition] };
            }
          }
          return c;
        });

        store.updateCombat({ combatants });
        sound.playClick();
      });
    });

    // Remove Condition
    this.container.querySelectorAll<any>('button[data-remove-condition]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.removeCondition;
        const condName = btn.dataset.condition;

        const combatants = combat.combatants.map(c => {
          if (c.id === id) {
            return { ...c, conditions: (c.conditions || []).filter(cn => cn !== condName) };
          }
          return c;
        });

        store.updateCombat({ combatants });
      });
    });

    // Inline Initiative input update
    this.container.querySelectorAll<HTMLInputElement>('input[data-field="initiative"]').forEach(input => {
      input.addEventListener('change', (e) => {
        const id = input.dataset.combatantId;
        const val = parseInt((e.target as any).value, 10) || 0;
        const combatants = combat.combatants.map(c => {
          if (c.id === id) return { ...c, initiative: val };
          return c;
        });
        store.updateCombat({ combatants });
      });
    });

    // Modal Handling
    const modal = document.getElementById('modal-new-combatant');
    const openBtn = document.getElementById('btn-add-combatant-modal');
    const closeBtn = document.getElementById('btn-close-combatant-modal');
    const cancelBtn = document.getElementById('btn-cancel-combatant');

    openBtn?.addEventListener('click', () => modal?.classList.remove('hidden'));
    const closeModal = () => modal?.classList.add('hidden');
    closeBtn?.addEventListener('click', closeModal);
    cancelBtn?.addEventListener('click', closeModal);

    const form = document.getElementById('form-new-combatant');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('combatant-name') as any)?.value.trim();
      if (!name) return;

      const initVal = (document.getElementById('combatant-init') as any)?.value;
      const initiative = initVal !== '' ? parseInt(initVal, 10) : Math.floor(Math.random() * 20) + 1;
      const ac = parseInt((document.getElementById('combatant-ac') as any)?.value, 10) || 12;
      const hp = parseInt((document.getElementById('combatant-hp') as any)?.value, 10) || 20;
      const isPlayer = (document.getElementById('combatant-is-player') as any)?.value === 'true';

      const newCombatant = {
        id: generateId('c'),
        name,
        isPlayer,
        initiative,
        ac,
        hp,
        maxHp: hp,
        conditions: []
      };

      store.updateCombat({ combatants: [...combat.combatants, newCombatant] });
      sound.playClick();
      showToast(`${name} adicionado ao combate!`, 'success');
      closeModal();
      (form as HTMLFormElement).reset();
    });

    // Clear combat log
    document.getElementById('btn-clear-combat-log')?.addEventListener('click', () => {
      combatEngine.clearLog();
    });

    // Attack Target Button Listener
    this.container.querySelectorAll<any>('button[data-attack-target]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.attackTarget;
        const target = combat.combatants.find(c => c.id === targetId);
        if (target) {
          this.openAttackModal(target);
        }
      });
    });

    // Death Save Roll Listener (CombatEngine.rollDeathSave)
    this.container.querySelectorAll<any>('button[data-roll-death-save]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.rollDeathSave;
        const target = combat.combatants.find(c => c.id === id);
        if (target) {
          CombatEngine.rollDeathSave(target);
          this.render();
          this.bindEvents();
        }
      });
    });
  }

  renderCombatLog() {
    const log = combatEngine.getLog();
    if (log.length === 0) {
      return `
        <div class="text-center py-6 text-slate-500 text-xs">
          Nenhuma ação de combate registrada. Clique em "Atacar" em qualquer combatente para testar a CA!
        </div>
      `;
    }

    return log.map(entry => {
      // 1. Dedicated Death Save Log Card
      if (entry.type === 'death_save') {
        let statusBadge = '';
        if (entry.status === 'revived') {
          statusBadge = '<span class="px-2 py-0.5 text-[10px] font-black bg-amber-400 text-slate-950 rounded uppercase shadow">⚡ REVIVEU (1 PV)</span>';
        } else if (entry.status === 'dead') {
          statusBadge = '<span class="px-2 py-0.5 text-[10px] font-black bg-red-600 text-white rounded uppercase shadow">💀 MORTO</span>';
        } else if (entry.status === 'stable') {
          statusBadge = '<span class="px-2 py-0.5 text-[10px] font-bold bg-emerald-900 text-emerald-300 border border-emerald-500/40 rounded uppercase">🛡️ ESTÁVEL</span>';
        } else if (entry.isNat1) {
          statusBadge = '<span class="px-2 py-0.5 text-[10px] font-black bg-red-700 text-white rounded uppercase shadow">💀 NAT 1 (+2 FALHAS)</span>';
        } else if (entry.deltaSuccesses > 0) {
          statusBadge = '<span class="px-2 py-0.5 text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40 rounded uppercase">🎲 SUCESSO</span>';
        } else {
          statusBadge = '<span class="px-2 py-0.5 text-[10px] font-bold bg-red-950 text-red-300 border border-red-500/40 rounded uppercase">⚠️ FALHA</span>';
        }

        return `
          <div class="p-3 rounded-lg bg-slate-950/90 border ${entry.isNat20 ? 'border-amber-500/50 shadow-amber-500/10' : entry.isNat1 || entry.status === 'dead' ? 'border-red-500/50' : 'border-slate-800'} space-y-1">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                ${statusBadge}
                <span class="font-bold text-slate-200">${escapeHtml(entry.targetName)}</span>
                <span class="text-slate-400 font-medium">Salvaguarda Contra a Morte</span>
              </div>
              <span class="text-[10px] text-slate-500 font-mono">${entry.timestamp}</span>
            </div>

            <div class="text-[11px] text-slate-300 flex items-center gap-3 flex-wrap font-mono">
              <span>Rolagem: <strong class="${entry.isNat20 ? 'text-amber-300 font-black text-sm' : entry.isNat1 ? 'text-red-400 font-black text-sm' : 'text-slate-100 font-bold'}">${entry.roll}</strong></span>
              <span>•</span>
              <span class="text-emerald-400 font-bold">Sucessos: ${entry.totalSuccesses}/3</span>
              <span>•</span>
              <span class="text-red-400 font-bold">Falhas: ${entry.totalFailures}/3</span>
            </div>

            <div class="text-[10px] ${entry.isNat20 ? 'text-amber-300 font-bold' : entry.status === 'dead' ? 'text-red-400 font-bold' : 'text-slate-400'}">
              ${escapeHtml(entry.message)}
            </div>
          </div>
        `;
      }

      // 2. Attack vs AC Log Card
      let badge = '';
      if (entry.isCrit) {
        badge = '<span class="px-2 py-0.5 text-[10px] font-black bg-amber-500 text-slate-950 rounded uppercase shadow">⚡ CRÍTICO</span>';
      } else if (entry.isFumble) {
        badge = '<span class="px-2 py-0.5 text-[10px] font-black bg-red-600 text-white rounded uppercase shadow">💀 FALHA</span>';
      } else if (entry.isHit) {
        badge = '<span class="px-2 py-0.5 text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40 rounded uppercase">ACERTO</span>';
      } else {
        badge = '<span class="px-2 py-0.5 text-[10px] font-bold bg-slate-800 text-slate-400 rounded uppercase">ERROU</span>';
      }

      return `
        <div class="p-3 rounded-lg bg-slate-950/80 border ${entry.isCrit ? 'border-amber-500/50' : entry.isHit ? 'border-emerald-500/30' : 'border-slate-800'} space-y-1">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              ${badge}
              <span class="font-bold text-slate-200">${escapeHtml(entry.attackerName)} ➔ ${escapeHtml(entry.targetName)}</span>
              <span class="text-purple-400">(${escapeHtml(entry.attackName)})</span>
            </div>
            <span class="text-[10px] text-slate-500 font-mono">${entry.timestamp}</span>
          </div>

          <div class="text-[11px] text-slate-300 flex items-center gap-3 flex-wrap font-mono">
            <span>Ataque: <strong class="text-amber-300">${entry.attackTotal}</strong> (${entry.chosenRoll} + ${entry.bonus}) vs CA ${entry.targetAC}</span>
            ${entry.mode !== 'normal' ? `<span class="text-slate-400">[Modo: ${entry.mode}]</span>` : ''}
            ${entry.isHit ? `
              <span class="text-red-300 font-bold">Dano: ${entry.damageTotal} ${entry.damageBreakdown ? `(${entry.damageBreakdown})` : ''}</span>
            ` : ''}
          </div>

          <!-- Elemental Affinities Applied -->
          ${(entry.affinityNotes || []).map(note => `
            <div class="text-[10px] text-amber-300 font-bold flex items-center gap-1">
              <span>🛡️</span> ${escapeHtml(note)}
            </div>
          `).join('')}

          <!-- Temp HP absorption notice -->
          ${entry.tempHpAbsorbed > 0 ? `
            <div class="text-[10px] text-blue-300">
              🛡️ ${entry.tempHpAbsorbed} de dano absorvido por PV Temporário! (PV restante: ${entry.targetRemainingHp})
            </div>
          ` : ''}

          <!-- 0 HP Damage Warning -->
          ${entry.zeroHpDamageTaken ? `
            <div class="text-[10px] text-red-400 font-black flex items-center gap-1">
              <span>💀</span> DANO A 0 PV: +${entry.addedDeathFailures} Falha(s) de Morte adicionada(s) (Total: ${entry.totalDeathFailures}/3)!
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  openAttackModal(target) {
    const modal = document.getElementById('modal-combat-attack');
    const content = document.getElementById('modal-combat-attack-content');
    if (!modal || !content) return;

    sound.playClick();

    const char = store.getState().character;
    const combat = store.getState().combat;
    const activeCombatant = combat.combatants[combat.currentTurnIndex] || null;

    const availableAttacks = [
      ...(char.attacks || [
        { name: 'Raio de Fogo', bonus: '+7', damageFormula: '2d10', damageType: 'Fogo', type: 'Magia' },
        { name: 'Adaga de Cristal', bonus: '+6', damageFormula: '1d4+3', damageType: 'Perfurante', type: 'Corpo-a-Corpo' }
      ]),
      {
        name: 'Lâmina Flamejante Rúnica',
        bonus: '+7',
        damageFormula: '1d8+3 cortante + 1d6 fogo',
        damageType: 'Cortante + Fogo',
        type: 'Arma Mágica (Composta)'
      },
      {
        name: 'Martelo Tempestuoso de Thorin',
        bonus: '+6',
        damageFormula: '2d6 contundente + 1d4 eletrico',
        damageType: 'Contundente + Elétrico',
        type: 'Elemental'
      }
    ];

    const affinitySummary = [
      (target.damageImmunities && target.damageImmunities.length > 0) ? `Imunidades: ${target.damageImmunities.join(', ')}` : '',
      (target.damageResistances && target.damageResistances.length > 0) ? `Resistências: ${target.damageResistances.join(', ')}` : '',
      (target.damageVulnerabilities && target.damageVulnerabilities.length > 0) ? `Vulnerabilidades: ${target.damageVulnerabilities.join(', ')}` : ''
    ].filter(Boolean).join(' | ');

    content.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-amber-500/40 mb-4">
        <div>
          <h4 class="font-arcane font-bold text-amber-300 text-base flex items-center gap-2">
            <span>⚔️</span> Resolução de Ataque vs CA (SRD 5.1)
          </h4>
          <span class="text-xs text-slate-400">Alvo: <strong class="text-slate-200">${escapeHtml(target.name)}</strong> (CA ${target.ac}, PV ${target.hp}/${target.maxHp})</span>
          ${affinitySummary ? `
            <div class="text-[10px] text-amber-300/90 font-mono mt-0.5">🛡️ ${escapeHtml(affinitySummary)}</div>
          ` : ''}
        </div>
        <button id="btn-close-attack-modal" class="text-slate-400 hover:text-white text-xl">&times;</button>
      </div>

      <form id="form-resolve-attack" class="space-y-4 text-xs">
        <div>
          <label class="block font-semibold text-slate-300 mb-1">Atacante</label>
          <select id="atk-source" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500">
            <option value="player" selected>${escapeHtml(char.name)} (Personagem do Jogador)</option>
            ${activeCombatant && !activeCombatant.isPlayer ? `
              <option value="active">${escapeHtml(activeCombatant.name)} (Combatente Ativo)</option>
            ` : ''}
          </select>
        </div>

        <div>
          <label class="block font-semibold text-slate-300 mb-1">Golpe / Arma / Magia</label>
          <select id="atk-preset" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500">
            ${availableAttacks.map((a, idx) => `
              <option value="${idx}" data-name="${escapeHtml(a.name)}" data-bonus="${escapeHtml(a.bonus)}" data-formula="${escapeHtml(a.damageFormula)}" data-type="${escapeHtml(a.damageType)}">
                ${escapeHtml(a.name)} (Bônus: ${escapeHtml(a.bonus)} | Dano: ${escapeHtml(a.damageFormula)} ${escapeHtml(a.damageType)})
              </option>
            `).join('')}
            <option value="custom">-- Ataque Customizado --</option>
          </select>
        </div>

        <div id="custom-attack-fields" class="hidden grid grid-cols-2 gap-3 p-3 rounded-lg bg-slate-950 border border-slate-800">
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Bônus de Ataque</label>
            <input type="number" id="custom-atk-bonus" value="6" class="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded text-slate-200 focus:outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Fórmula de Dano</label>
            <input type="text" id="custom-atk-formula" value="1d8+3" class="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded text-slate-200 focus:outline-none" />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Alcance</label>
            <select id="atk-range" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500">
              <option value="melee">Corpo-a-Corpo (1,5m)</option>
              <option value="ranged">À Distância</option>
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Condições do Alvo</label>
            <div class="p-2 bg-slate-950 rounded border border-slate-800 text-[11px] text-purple-300 truncate">
              ${(target.conditions || []).join(', ') || 'Nenhuma'}
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-3 border-t border-slate-800">
          <button type="button" id="btn-cancel-attack" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg">Cancelar</button>
          <button type="submit" class="px-4 py-2 bg-gradient-to-r from-red-800 to-red-600 hover:from-red-700 text-white font-bold rounded-lg shadow-lg flex items-center gap-1.5">
            <span>🎲</span> Executar Ataque vs CA
          </button>
        </div>
      </form>
    `;

    modal.classList.remove('hidden');

    const closeModal = () => modal.classList.add('hidden');
    content.querySelector('#btn-close-attack-modal')?.addEventListener('click', closeModal);
    content.querySelector('#btn-cancel-attack')?.addEventListener('click', closeModal);

    const presetSelect = content.querySelector('#atk-preset');
    const customFields = content.querySelector('#custom-attack-fields');
    presetSelect?.addEventListener('change', (e) => {
      if ((e.target as any).value === 'custom') {
        customFields?.classList.remove('hidden');
      } else {
        customFields?.classList.add('hidden');
      }
    });

    const form = content.querySelector('#form-resolve-attack');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();

      const sourceVal = (content.querySelector('#atk-source') as any)?.value;
      const attacker = sourceVal === 'active' && activeCombatant ? activeCombatant : { name: char.name, isPlayer: true };
      const rangeType = (content.querySelector('#atk-range') as any)?.value || 'melee';

      let attackName = 'Ataque';
      let attackBonus = 6;
      let damageFormula = '1d8+3';
      let damageType = 'Cortante';

      if ((presetSelect as HTMLSelectElement | null)?.value === 'custom') {
        attackName = 'Ataque Customizado';
        attackBonus = parseInt((content.querySelector('#custom-atk-bonus') as any)?.value, 10) || 0;
        damageFormula = (content.querySelector('#custom-atk-formula') as any)?.value.trim() || '1d8';
      } else {
        const opt = (presetSelect as HTMLSelectElement | null)?.selectedOptions?.[0];
        if (opt) {
          attackName = opt.dataset.name || 'Ataque';
          const bMatch = (opt.dataset.bonus || '').match(/[+-]?\d+/);
          attackBonus = bMatch ? parseInt(bMatch[0], 10) : 5;
          damageFormula = opt.dataset.formula || '1d8+3';
          damageType = opt.dataset.type || 'Dano';
        }
      }

      combatEngine.resolveAttack({
        attacker,
        target,
        attackName,
        attackBonus,
        damageFormula,
        damageType,
        rangeType
      });

      closeModal();
      this.render();
      this.bindEvents();
    });
  }

  addFromCompendium(monster) {
    const roll = Math.floor(Math.random() * 20) + 1;
    const newCombatant = {
      id: generateId('c_monster'),
      name: monster.name,
      isPlayer: false,
      initiative: roll,
      ac: monster.ac || 14,
      hp: monster.hp || 50,
      maxHp: monster.hp || 50,
      conditions: [],
      deathSaves: { successes: 0, failures: 0 },
      damageImmunities: monster.damageImmunities || [],
      damageResistances: monster.damageResistances || [],
      damageVulnerabilities: monster.damageVulnerabilities || []
    };

    const currentCombatants = store.getState().combat.combatants;
    store.updateCombat({ combatants: [...currentCombatants, newCombatant] });
    sound.playClick();
    showToast(`${monster.name} convocado para o combate! (Init: ${roll})`, 'success');
  }
}

export const initiative = new InitiativeTrackerModule();
