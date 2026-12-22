/**
 * ARCANE LORE - TACTICAL DICE TOWER & ROLLER MODULE
 * Complete D&D 5e Polyhedral dice (d4, d6, d8, d10, d12, d20, d100),
 * advantage/disadvantage, canvas particle roll visualizer, history log & sound
 */

import { store } from '../store';
import { sound, generateId, escapeHtml, parseDiceFormula, showToast } from '../utils/helpers';

class DiceRollerModule {
  container: HTMLElement | null = null;
  currentMode = 'normal';
  currentModifier = 0;
  dice3D: { rollDie: (opts: { sides: number; isCrit?: boolean; isFumble?: boolean }) => void; dispose: () => void } | null = null;
  _dice3DLoading = false;

  constructor() {
    this.container = null;
    this.currentMode = 'normal'; // 'normal' | 'advantage' | 'disadvantage'
    this.currentModifier = 0;
  }

  init(containerId = 'dice-view') {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.render();
    this.bindEvents();

    // Subscribe to dice roll events to keep history in sync
    store.subscribe('dice:rolled', () => this.renderHistory());
    store.subscribe('dice:history_cleared', () => this.renderHistory());
  }

  render() {
    this.container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        <!-- Left Column: Dice Selection & Rolling Arena -->
        <div class="lg:col-span-7 space-y-6">
          
          <!-- Mode Selector & Modifier -->
          <div class="arcane-panel p-5 rounded-xl border border-amber-500/20">
            <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div>
                <h3 class="text-lg font-bold font-arcane text-amber-400 flex items-center gap-2">
                  <span>🎲</span> Torre de Dados Tática
                </h3>
                <p class="text-xs text-slate-400">Poliedros do Destino & Fórmulas Arcanas</p>
              </div>

              <!-- Advantage / Disadvantage Mode Buttons -->
              <div class="inline-flex rounded-lg p-1 bg-slate-900 border border-slate-700 text-xs">
                <button id="btn-mode-normal" class="px-3 py-1.5 rounded font-semibold transition-all ${this.currentMode === 'normal' ? 'bg-amber-500 text-black shadow' : 'text-slate-300 hover:text-white'}">
                  Normal
                </button>
                <button id="btn-mode-adv" class="px-3 py-1.5 rounded font-semibold transition-all ${this.currentMode === 'advantage' ? 'bg-emerald-500 text-black shadow' : 'text-slate-300 hover:text-white'}">
                  Vantagem
                </button>
                <button id="btn-mode-disadv" class="px-3 py-1.5 rounded font-semibold transition-all ${this.currentMode === 'disadvantage' ? 'bg-red-500 text-black shadow' : 'text-slate-300 hover:text-white'}">
                  Desvantagem
                </button>
              </div>
            </div>

            <!-- Polyhedral Buttons -->
            <div class="grid grid-cols-4 sm:grid-cols-7 gap-3 mb-6">
              ${[
                { die: 4, label: 'd4', desc: 'Dano / Dardo' },
                { die: 6, label: 'd6', desc: 'Espada / Fogo' },
                { die: 8, label: 'd8', desc: 'Cura / Arco' },
                { die: 10, label: 'd10', desc: 'Raio de Fogo' },
                { die: 12, label: 'd12', desc: 'Machado Grande' },
                { die: 20, label: 'd20', desc: 'Teste / Ataque' },
                { die: 100, label: 'd100', desc: 'Porcentagem' }
              ].map(d => `
                <button 
                  data-die="${d.die}" 
                  class="die-trigger group relative flex flex-col items-center justify-center p-3 rounded-xl bg-slate-900/80 border border-slate-700/80 hover:border-amber-400/70 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10">
                  <span class="text-xl sm:text-2xl font-black font-arcane text-amber-300 group-hover:scale-110 transition-transform">
                    ${d.label}
                  </span>
                  <span class="text-[10px] text-slate-400 mt-1 text-center font-medium">${d.desc}</span>
                </button>
              `).join('')}
            </div>

            <!-- Modifiers & Custom Formula -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
              <!-- Quick Modifier Stepper -->
              <div>
                <label class="block text-xs font-semibold text-slate-300 mb-2">Modificador Rápido</label>
                <div class="flex items-center gap-2">
                  <button id="btn-mod-sub" class="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 text-lg font-bold text-slate-300 hover:text-white hover:border-amber-400/50">-</button>
                  <input 
                    type="number" 
                    id="input-quick-modifier" 
                    value="${this.currentModifier}" 
                    class="w-20 text-center py-2 bg-slate-950 border border-slate-700 rounded-lg text-amber-400 font-bold text-base focus:outline-none focus:border-amber-500" 
                  />
                  <button id="btn-mod-add" class="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 text-lg font-bold text-slate-300 hover:text-white hover:border-amber-400/50">+</button>
                  <span class="text-xs text-slate-400">Aplicado à rolagem</span>
                </div>
              </div>

              <!-- Custom Formula Input -->
              <div>
                <label class="block text-xs font-semibold text-slate-300 mb-2">Fórmula Customizada</label>
                <div class="flex gap-2">
                  <input 
                    type="text" 
                    id="input-custom-formula" 
                    placeholder="Ex: 2d8 + 3 ou 4d6" 
                    class="flex-1 px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-amber-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 font-mono"
                  />
                  <button 
                    id="btn-roll-formula" 
                    class="px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg shadow-md transition-all">
                    Rolar
                  </button>
                </div>
              </div>
            </div>

          </div>

          <!-- Roll Visualizer Stage -->
          <div id="dice-stage" class="arcane-panel p-6 rounded-xl border border-amber-500/20 text-center flex flex-col items-center justify-center min-h-[240px] relative overflow-hidden">
            <div id="dice-3d-wrap" class="absolute inset-0 pointer-events-none w-full h-full opacity-90" aria-hidden="true"></div>
            <canvas id="dice-canvas" class="absolute inset-0 pointer-events-none w-full h-full"></canvas>
            <div id="dice-stage-content" class="relative z-10 transition-all">
              <div class="w-20 h-20 mx-auto mb-3 rounded-2xl border border-amber-500/30 flex items-center justify-center bg-slate-900/90 text-4xl shadow-inner">
                🎲
              </div>
              <p class="text-slate-400 text-sm">Selecione um dado acima ou insira uma fórmula</p>
              <p class="text-xs text-slate-500 mt-1">Os dados respeitam a física e rolagens críticas de D&D 5e</p>
            </div>
          </div>

        </div>

        <!-- Right Column: Roll History -->
        <div class="lg:col-span-5">
          <div class="arcane-panel p-5 rounded-xl border border-amber-500/20 flex flex-col h-full min-h-[460px]">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <h4 class="font-arcane font-bold text-slate-200 text-sm flex items-center gap-2">
                <span>📜</span> Registro de Rolagens
              </h4>
              <button id="btn-clear-history" class="text-xs text-slate-400 hover:text-red-400 transition-colors">
                Limpar Histórico
              </button>
            </div>

            <div id="dice-history-list" class="flex-1 overflow-y-auto space-y-2.5 max-h-[420px] pr-1">
              <!-- Rendered dynamically -->
            </div>
          </div>
        </div>

      </div>
    `;

    this.renderHistory();
    this.initCanvas();
  }

  initCanvas() {
    const canvas = document.getElementById('dice-canvas') as HTMLCanvasElement | null;
    if (canvas && canvas.parentElement) {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    }

    const wrap = document.getElementById('dice-3d-wrap');
    if (wrap && !this._dice3DLoading) {
      this.dice3D?.dispose();
      this.dice3D = null;
      this._dice3DLoading = true;
      import('../three/dice-3d-renderer')
        .then(({ createDice3DRenderer }) => {
          const freshWrap = document.getElementById('dice-3d-wrap');
          if (freshWrap) {
            this.dice3D = createDice3DRenderer(freshWrap);
          }
        })
        .catch(() => {
          // Graceful fallback to 2D particles if WebGL chunk or context fails
        })
        .finally(() => {
          this._dice3DLoading = false;
        });
    }
  }

  bindEvents() {
    // Mode switcher
    const btnNormal = document.getElementById('btn-mode-normal');
    const btnAdv = document.getElementById('btn-mode-adv');
    const btnDisadv = document.getElementById('btn-mode-disadv');

    btnNormal?.addEventListener('click', () => this.setMode('normal'));
    btnAdv?.addEventListener('click', () => this.setMode('advantage'));
    btnDisadv?.addEventListener('click', () => this.setMode('disadvantage'));

    // Die buttons
    this.container.querySelectorAll<any>('.die-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const sides = parseInt(btn.dataset.die, 10);
        this.rollSingleDie(sides);
      });
    });

    // Modifier buttons
    const modInput = document.getElementById('input-quick-modifier') as HTMLInputElement | null;
    document.getElementById('btn-mod-add')?.addEventListener('click', () => {
      this.currentModifier++;
      if (modInput) modInput.value = String(this.currentModifier);
    });
    document.getElementById('btn-mod-sub')?.addEventListener('click', () => {
      this.currentModifier--;
      if (modInput) modInput.value = String(this.currentModifier);
    });
    modInput?.addEventListener('change', (e) => {
      this.currentModifier = parseInt((e.target as any).value, 10) || 0;
    });

    // Formula roll
    document.getElementById('btn-roll-formula')?.addEventListener('click', () => {
      const formulaInput = document.getElementById('input-custom-formula') as HTMLInputElement | null;
      if (formulaInput && formulaInput.value.trim()) {
        this.rollFormula(formulaInput.value.trim(), 'Fórmula Customizada');
        formulaInput.value = '';
      }
    });

    // Clear history
    document.getElementById('btn-clear-history')?.addEventListener('click', () => {
      store.clearDiceHistory();
    });
  }

  setMode(mode) {
    this.currentMode = mode;
    this.render();
    this.bindEvents();
    sound.playClick();
  }

  rollSingleDie(sides, label = null) {
    sound.playDiceRoll();

    let rollA = Math.floor(Math.random() * sides) + 1;
    let rollB = Math.floor(Math.random() * sides) + 1;

    let chosenRoll = rollA;
    let droppedRoll = null;
    let rollType = 'normal';

    if (sides === 20 && this.currentMode === 'advantage') {
      chosenRoll = Math.max(rollA, rollB);
      droppedRoll = Math.min(rollA, rollB);
      rollType = 'advantage';
    } else if (sides === 20 && this.currentMode === 'disadvantage') {
      chosenRoll = Math.min(rollA, rollB);
      droppedRoll = Math.max(rollA, rollB);
      rollType = 'disadvantage';
    }

    const modifier = this.currentModifier;
    const total = chosenRoll + modifier;
    const isCrit = sides === 20 && chosenRoll === 20;
    const isFumble = sides === 20 && chosenRoll === 1;

    const rollData = {
      id: generateId('roll'),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      label: label || `d${sides}`,
      sides,
      rolls: droppedRoll !== null ? [chosenRoll, droppedRoll] : [chosenRoll],
      chosenRoll,
      droppedRoll,
      modifier,
      total,
      rollType,
      isCrit,
      isFumble
    };

    this.displayRollResult(rollData);
    store.addDiceRoll(rollData);
  }

  rollFormula(formula, label = 'Rolagem Manual') {
    const parsed = parseDiceFormula(formula);
    if (!parsed) {
      showToast('Fórmula inválida! Use o formato XdY+Z (ex: 2d6+3)', 'warning');
      return;
    }

    sound.playDiceRoll();

    const rolls = [];
    for (let i = 0; i < parsed.count; i++) {
      rolls.push(Math.floor(Math.random() * parsed.sides) + 1);
    }

    const subtotal = rolls.reduce((a, b) => a + b, 0);
    const total = subtotal + parsed.modifier;

    const isCrit = parsed.sides === 20 && parsed.count === 1 && rolls[0] === 20;
    const isFumble = parsed.sides === 20 && parsed.count === 1 && rolls[0] === 1;

    const rollData = {
      id: generateId('roll'),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      label: `${label} (${formula})`,
      sides: parsed.sides,
      rolls,
      chosenRoll: subtotal,
      droppedRoll: null,
      modifier: parsed.modifier,
      total,
      rollType: 'formula',
      isCrit,
      isFumble
    };

    this.displayRollResult(rollData);
    store.addDiceRoll(rollData);
  }

  displayRollResult(roll) {
    const stage = document.getElementById('dice-stage-content');
    const stageContainer = document.getElementById('dice-stage');
    if (!stage || !stageContainer) return;

    stageContainer.classList.remove('dice-critical', 'dice-fumble');

    if (roll.isCrit) {
      sound.playCriticalHit();
      stageContainer.classList.add('dice-critical');
    } else if (roll.isFumble) {
      sound.playFumble();
      stageContainer.classList.add('dice-fumble');
    }

    let statusBadge = '';
    if (roll.isCrit) {
      statusBadge = '<span class="px-3 py-1 text-xs font-black tracking-widest uppercase bg-amber-500 text-black rounded-full shadow-lg animate-bounce">⚡ ACERTO CRÍTICO! (20 Natural)</span>';
    } else if (roll.isFumble) {
      statusBadge = '<span class="px-3 py-1 text-xs font-black tracking-widest uppercase bg-red-600 text-white rounded-full shadow-lg animate-pulse">💀 FALHA CRÍTICA! (1 Natural)</span>';
    } else if (roll.rollType === 'advantage') {
      statusBadge = '<span class="px-2.5 py-0.5 text-[11px] font-semibold bg-emerald-900/60 text-emerald-300 border border-emerald-500/40 rounded-full">Vantagem</span>';
    } else if (roll.rollType === 'disadvantage') {
      statusBadge = '<span class="px-2.5 py-0.5 text-[11px] font-semibold bg-red-900/60 text-red-300 border border-red-500/40 rounded-full">Desvantagem</span>';
    }

    let formulaBreakdown = '';
    if (roll.droppedRoll !== null) {
      formulaBreakdown = `[Escolhido: <strong class="text-amber-300">${roll.chosenRoll}</strong>, Ignorado: <span class="line-through text-slate-500">${roll.droppedRoll}</span>]`;
    } else if (roll.rolls.length > 1) {
      formulaBreakdown = `[${roll.rolls.join(' + ')}]`;
    } else {
      formulaBreakdown = `[${roll.chosenRoll}]`;
    }

    const modSign = roll.modifier >= 0 ? `+ ${roll.modifier}` : `- ${Math.abs(roll.modifier)}`;
    if (roll.modifier !== 0) {
      formulaBreakdown += ` ${modSign}`;
    }

    stage.innerHTML = `
      <div class="dice-rolling">
        ${statusBadge ? `<div class="mb-3">${statusBadge}</div>` : ''}
        
        <div class="text-6xl sm:text-7xl font-black font-arcane ${roll.isCrit ? 'text-amber-400 glow-gold' : roll.isFumble ? 'text-red-500 glow-crimson' : 'text-slate-100'} mb-2">
          ${roll.total}
        </div>

        <div class="text-sm font-medium text-slate-300 mb-1 font-mono">
          ${formulaBreakdown}
        </div>

        <div class="text-xs font-semibold text-amber-500/80 uppercase tracking-wider">
          ${escapeHtml(roll.label)}
        </div>
      </div>
    `;

    this.dice3D?.rollDie({
      sides: roll.sides || 20,
      isCrit: Boolean(roll.isCrit),
      isFumble: Boolean(roll.isFumble),
    });
    this.burstParticles(roll.isCrit ? '#f59e0b' : roll.isFumble ? '#ef4444' : '#a855f7');
  }

  burstParticles(colorHex: string) {
    const canvas = document.getElementById('dice-canvas') as HTMLCanvasElement | null;
    if (!canvas || !canvas.parentElement) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const width = (canvas.width = canvas.parentElement.clientWidth);
    const height = (canvas.height = canvas.parentElement.clientHeight);

    const particles = [];
    const count = 35;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 5;
      particles.push({
        x: width / 2,
        y: height / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 2 + Math.random() * 3,
        alpha: 1,
        color: colorHex
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.025;

        if (p.alpha > 0) {
          alive = true;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fill();
        }
      });

      if (alive) {
        requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    }

    requestAnimationFrame(animate);
  }

  renderHistory() {
    const list = document.getElementById('dice-history-list');
    if (!list) return;

    const history = store.getState().diceHistory;

    if (history.length === 0) {
      list.innerHTML = `
        <div class="text-center py-12 text-slate-500 text-xs">
          Nenhuma rolagem gravada ainda. Lance os dados!
        </div>
      `;
      return;
    }

    list.innerHTML = history.map(item => `
      <div class="p-2.5 rounded-lg bg-slate-900/90 border ${item.isCrit ? 'border-amber-500/60 bg-amber-950/20' : item.isFumble ? 'border-red-500/60 bg-red-950/20' : 'border-slate-800'} flex items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-8 h-8 rounded-lg flex items-center justify-center font-arcane font-black text-sm ${item.isCrit ? 'bg-amber-500 text-black shadow' : item.isFumble ? 'bg-red-600 text-white shadow' : 'bg-slate-800 text-amber-300'}">
            ${item.total}
          </span>
          <div class="truncate">
            <div class="font-semibold text-slate-200 truncate flex items-center gap-1.5">
              ${escapeHtml(item.label)}
              ${item.isCrit ? '<span class="text-[10px] text-amber-400 font-bold">★ CRÍTICO</span>' : ''}
              ${item.isFumble ? '<span class="text-[10px] text-red-400 font-bold">☠ FALHA</span>' : ''}
            </div>
            <div class="text-[11px] text-slate-400 font-mono">
              [${item.rolls.join(', ')}] ${item.modifier ? (item.modifier > 0 ? `+${item.modifier}` : item.modifier) : ''}
            </div>
          </div>
        </div>
        <span class="text-[10px] text-slate-500 whitespace-nowrap">${item.timestamp}</span>
      </div>
    `).join('');
  }
}

export const dice = new DiceRollerModule();
