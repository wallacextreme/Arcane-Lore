/**
 * ARCANE LORE - QUEST & NEXUS BOARD MODULE
 * Quest management, interactive objective checklists, progress tracking,
 * difficulty categorization, rewards and celebration fanfare
 */

import { store } from '../store';
import { sound, generateId, escapeHtml, showToast } from '../utils/helpers';

class QuestsModule {
  container: HTMLElement | null = null;
  activeFilter = 'all';
  searchQuery = '';

  constructor() {
    this.container = null;
    this.activeFilter = 'all'; // 'all' | 'main' | 'side' | 'bounty' | 'completed'
    this.searchQuery = '';
  }

  init(containerId = 'quests-view') {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.render();
    this.bindEvents();

    store.subscribe('quests:updated', () => {
      this.render();
      this.bindEvents();
    });
  }

  render() {
    const allQuests = store.getState().quests || [];

    // Filter quests
    const filteredQuests = allQuests.filter(q => {
      // Category filter
      if (this.activeFilter === 'completed') {
        if (q.status !== 'completed') return false;
      } else if (this.activeFilter !== 'all') {
        if (q.category !== this.activeFilter || q.status === 'completed') return false;
      } else {
        // 'all' shows active quests first
      }

      // Search filter
      if (this.searchQuery) {
        const qStr = this.searchQuery.toLowerCase();
        const matchesTitle = q.title.toLowerCase().includes(qStr);
        const matchesDesc = q.description.toLowerCase().includes(qStr);
        const matchesPatron = (q.patron || '').toLowerCase().includes(qStr);
        const matchesLoc = (q.location || '').toLowerCase().includes(qStr);
        return matchesTitle || matchesDesc || matchesPatron || matchesLoc;
      }

      return true;
    });

    const counts = {
      all: allQuests.length,
      main: allQuests.filter(q => q.category === 'main' && q.status !== 'completed').length,
      side: allQuests.filter(q => q.category === 'side' && q.status !== 'completed').length,
      bounty: allQuests.filter(q => q.category === 'bounty' && q.status !== 'completed').length,
      completed: allQuests.filter(q => q.status === 'completed').length
    };

    this.container.innerHTML = `
      <div class="space-y-6">

        <!-- Top Header & Filter Bar -->
        <div class="arcane-panel p-5 rounded-xl border border-amber-500/20">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h3 class="text-lg font-bold font-arcane text-amber-400 flex items-center gap-2">
                <span>🗺️</span> Quadro de Missões & Contratos
              </h3>
              <p class="text-xs text-slate-400">Gerenciamento tático de objetivos, recompensas e crônicas de campanha</p>
            </div>

            <button 
              id="btn-create-quest-modal" 
              class="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2">
              <span>+</span> Nova Missão
            </button>
          </div>

          <!-- Filters and Search -->
          <div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4">
            
            <!-- Category Pills -->
            <div class="flex flex-wrap gap-1.5 w-full sm:w-auto">
              <button data-filter="all" class="filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${this.activeFilter === 'all' ? 'bg-amber-500 text-black shadow' : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'}">
                Todas (${counts.all})
              </button>
              <button data-filter="main" class="filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${this.activeFilter === 'main' ? 'bg-purple-600 text-white shadow' : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'}">
                Principais (${counts.main})
              </button>
              <button data-filter="side" class="filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${this.activeFilter === 'side' ? 'bg-cyan-600 text-white shadow' : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'}">
                Secundárias (${counts.side})
              </button>
              <button data-filter="bounty" class="filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${this.activeFilter === 'bounty' ? 'bg-amber-600 text-white shadow' : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'}">
                Contratos (${counts.bounty})
              </button>
              <button data-filter="completed" class="filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${this.activeFilter === 'completed' ? 'bg-emerald-600 text-white shadow' : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'}">
                Concluídas (${counts.completed})
              </button>
            </div>

            <!-- Search input -->
            <div class="w-full sm:w-64">
              <input 
                type="text" 
                id="input-quest-search" 
                placeholder="Buscar missões..." 
                value="${escapeHtml(this.searchQuery)}"
                class="w-full px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

          </div>
        </div>

        <!-- Quests Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${filteredQuests.length === 0 ? `
            <div class="col-span-full text-center py-16 arcane-panel rounded-xl border border-slate-800">
              <span class="text-4xl block mb-2">📜</span>
              <p class="text-slate-400 text-sm font-semibold">Nenhuma missão encontrada neste filtro.</p>
              <p class="text-slate-500 text-xs mt-1">Crie um novo contrato ou alterne as categorias acima.</p>
            </div>
          ` : filteredQuests.map(quest => {
            const isCompleted = quest.status === 'completed';
            const totalObj = quest.objectives.length;
            const completedObj = quest.objectives.filter(o => o.completed).length;
            const progressPct = totalObj > 0 ? Math.round((completedObj / totalObj) * 100) : 0;

            let categoryBadge = 'bg-purple-950/80 text-purple-300 border-purple-500/40';
            let catLabel = 'Missão Principal';
            if (quest.category === 'side') {
              categoryBadge = 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40';
              catLabel = 'Secundária';
            } else if (quest.category === 'bounty') {
              categoryBadge = 'bg-amber-950/80 text-amber-300 border-amber-500/40';
              catLabel = 'Contrato de Caça';
            }

            let difficultyColor = 'text-slate-400';
            if (quest.difficulty === 'Mortal') difficultyColor = 'text-red-400';
            else if (quest.difficulty === 'Mestre') difficultyColor = 'text-amber-400';
            else if (quest.difficulty === 'Adepto') difficultyColor = 'text-cyan-400';

            return `
              <div class="arcane-card arcane-panel p-5 rounded-xl border ${isCompleted ? 'border-emerald-500/40 opacity-75' : 'border-amber-500/20'} flex flex-col justify-between">
                
                <div>
                  <!-- Card Header: Category & Difficulty -->
                  <div class="flex items-center justify-between gap-2 mb-3">
                    <span class="px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${categoryBadge} uppercase tracking-wider">
                      ${catLabel}
                    </span>
                    <span class="text-xs font-semibold ${difficultyColor}">
                      ${escapeHtml(quest.difficulty || 'Moderado')}
                    </span>
                  </div>

                  <!-- Title & Meta -->
                  <h4 class="font-arcane font-bold text-base text-slate-100 mb-1.5 ${isCompleted ? 'line-through text-slate-400' : ''}">
                    ${escapeHtml(quest.title)}
                  </h4>

                  <div class="text-[11px] text-slate-400 space-y-0.5 mb-3">
                    ${quest.patron ? `<div>Contratante: <strong class="text-amber-300">${escapeHtml(quest.patron)}</strong></div>` : ''}
                    ${quest.location ? `<div>Localização: <strong class="text-slate-300">${escapeHtml(quest.location)}</strong></div>` : ''}
                  </div>

                  <!-- Description -->
                  <p class="text-xs text-slate-300 mb-4 leading-relaxed line-clamp-3">
                    ${escapeHtml(quest.description)}
                  </p>

                  <!-- Objectives Checklist -->
                  <div class="space-y-2 mb-4">
                    <div class="flex items-center justify-between text-[11px]">
                      <span class="font-bold text-slate-300 uppercase tracking-wider">Objetivos (${completedObj}/${totalObj})</span>
                      <span class="text-amber-400 font-mono">${progressPct}%</span>
                    </div>

                    <!-- Progress Bar -->
                    <div class="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div class="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300" style="width: ${progressPct}%"></div>
                    </div>

                    <!-- Checklist items -->
                    <div class="space-y-1.5 pt-1">
                      ${quest.objectives.map(obj => `
                        <label class="flex items-start gap-2 text-xs text-slate-300 cursor-pointer select-none">
                          <input 
                            type="checkbox" 
                            data-quest-id="${quest.id}" 
                            data-obj-id="${obj.id}" 
                            ${obj.completed ? 'checked' : ''} 
                            class="arcane-checkbox mt-0.5 shrink-0"
                          />
                          <span class="${obj.completed ? 'line-through text-slate-500' : ''}">${escapeHtml(obj.text)}</span>
                        </label>
                      `).join('')}
                    </div>
                  </div>

                  <!-- Rewards Box -->
                  ${quest.rewards ? `
                    <div class="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80 mb-4 text-xs">
                      <span class="text-[10px] uppercase font-bold text-amber-400 block mb-0.5">Recompensas</span>
                      <span class="text-slate-300 font-medium">${escapeHtml(quest.rewards)}</span>
                    </div>
                  ` : ''}
                </div>

                <!-- Footer Actions -->
                <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <button 
                    data-toggle-quest-status="${quest.id}" 
                    class="px-2.5 py-1 text-xs font-semibold rounded-lg border transition-all ${isCompleted ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700' : 'bg-emerald-950/80 text-emerald-300 border-emerald-600/50 hover:bg-emerald-900'}">
                    ${isCompleted ? '↩ Reabrir' : '✓ Concluir'}
                  </button>

                  <div class="flex items-center gap-1">
                    <button 
                      data-add-obj-prompt="${quest.id}" 
                      class="p-1 text-xs text-slate-400 hover:text-amber-300" title="Adicionar Objetivo">
                      + Objetivo
                    </button>
                    <button 
                      data-delete-quest="${quest.id}" 
                      class="p-1 text-xs text-slate-500 hover:text-red-400" title="Excluir Missão">
                      ✕
                    </button>
                  </div>
                </div>

              </div>
            `;
          }).join('')}
        </div>

      </div>

      <!-- Add Quest Modal (Hidden by default) -->
      <div id="modal-new-quest" class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden">
        <div class="arcane-panel p-6 rounded-2xl border border-amber-500/40 w-full max-w-lg shadow-2xl relative">
          <div class="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
            <h4 class="font-arcane font-bold text-amber-300 text-base flex items-center gap-2">
              <span>📜</span> Registrar Nova Missão
            </h4>
            <button id="btn-close-quest-modal" class="text-slate-400 hover:text-white text-xl">&times;</button>
          </div>

          <form id="form-new-quest" class="space-y-4 text-xs">
            <div>
              <label class="block font-semibold text-slate-300 mb-1">Título da Missão *</label>
              <input type="text" id="quest-input-title" required placeholder="Ex: O Resgate do Cálice Prateado" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-300 mb-1">Categoria</label>
                <select id="quest-input-category" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500">
                  <option value="main">Principal</option>
                  <option value="side">Secundária</option>
                  <option value="bounty">Contrato / Caçada</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold text-slate-300 mb-1">Dificuldade</label>
                <select id="quest-input-difficulty" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500">
                  <option value="Iniciante">Iniciante</option>
                  <option value="Adepto">Adepto</option>
                  <option value="Mestre">Mestre</option>
                  <option value="Mortal">Mortal</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-300 mb-1">Contratante / Patrono</label>
                <input type="text" id="quest-input-patron" placeholder="Ex: Borok Taverneiro" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label class="block font-semibold text-slate-300 mb-1">Localização</label>
                <input type="text" id="quest-input-location" placeholder="Ex: Catacumbas de Pedra Alta" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-300 mb-1">Recompensas Prometidas</label>
              <input type="text" id="quest-input-rewards" placeholder="Ex: 500 PO, Poção de Invisibilidade" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
            </div>

            <div>
              <label class="block font-semibold text-slate-300 mb-1">Descrição & Pistas</label>
              <textarea id="quest-input-desc" rows="3" placeholder="Detalhes da missão, rumores ouvidos..." class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500 resize-none"></textarea>
            </div>

            <div>
              <label class="block font-semibold text-slate-300 mb-1">Objetivo Inicial</label>
              <input type="text" id="quest-input-obj" placeholder="Ex: Falar com o vigia da torre norte" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
            </div>

            <div class="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button type="button" id="btn-cancel-quest" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg">Cancelar</button>
              <button type="submit" class="px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 text-slate-950 font-bold rounded-lg shadow">Salvar Missão</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  bindEvents() {
    // Filter buttons
    this.container.querySelectorAll<any>('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeFilter = btn.dataset.filter;
        sound.playClick();
        this.render();
        this.bindEvents();
      });
    });

    // Search input
    const searchInput = document.getElementById('input-quest-search');
    searchInput?.addEventListener('input', (e) => {
      this.searchQuery = (e.target as any).value;
      this.render();
      this.bindEvents();
      // Keep focus on input
      const el = document.getElementById('input-quest-search');
      if (el) {
        el.focus();
        (el as HTMLInputElement).selectionStart = (el as HTMLInputElement).selectionEnd = (el as HTMLInputElement).value.length;
      }
    });

    // Toggle objective checkbox
    this.container.querySelectorAll<any>('input[data-quest-id][data-obj-id]').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const questId = chk.dataset.questId;
        const objId = chk.dataset.objId;
        const isChecked = e.target.checked;

        const quests = [...store.getState().quests];
        const quest = quests.find(q => q.id === questId);
        if (!quest) return;

        const obj = quest.objectives.find(o => o.id === objId);
        if (obj) obj.completed = isChecked;

        // Check if all objectives are completed
        const allCompleted = quest.objectives.length > 0 && quest.objectives.every(o => o.completed);
        if (allCompleted && quest.status !== 'completed') {
          quest.status = 'completed';
          sound.playQuestComplete();
          showToast(`Missão "${quest.title}" concluída com sucesso!`, 'success');
        } else {
          sound.playClick();
        }

        store.updateQuests(quests);
      });
    });

    // Toggle Quest Status (Complete / Reopen)
    this.container.querySelectorAll<any>('button[data-toggle-quest-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        const questId = btn.dataset.toggleQuestStatus;
        const quests = [...store.getState().quests];
        const quest = quests.find(q => q.id === questId);
        if (!quest) return;

        if (quest.status === 'completed') {
          quest.status = 'active';
          showToast(`Missão "${quest.title}" reaberta.`, 'info');
        } else {
          quest.status = 'completed';
          // Mark all objectives completed as well
          quest.objectives.forEach(o => o.completed = true);
          sound.playQuestComplete();
          showToast(`Missão "${quest.title}" concluída!`, 'success');
        }

        store.updateQuests(quests);
      });
    });

    // Add objective prompt
    this.container.querySelectorAll<any>('button[data-add-obj-prompt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const questId = btn.dataset.addObjPrompt;
        const text = prompt('Novo Objetivo:');
        if (!text || !text.trim()) return;

        const quests = [...store.getState().quests];
        const quest = quests.find(q => q.id === questId);
        if (quest) {
          quest.objectives.push({
            id: generateId('obj'),
            text: text.trim(),
            completed: false
          });
          store.updateQuests(quests);
          showToast('Objetivo adicionado!', 'info');
        }
      });
    });

    // Delete Quest
    this.container.querySelectorAll<any>('button[data-delete-quest]').forEach(btn => {
      btn.addEventListener('click', () => {
        const questId = btn.dataset.deleteQuest;
        if (!confirm('Deseja realmente remover esta missão?')) return;

        const quests = store.getState().quests.filter(q => q.id !== questId);
        store.updateQuests(quests);
        showToast('Missão removida.', 'info');
      });
    });

    // Modal open / close
    const modal = document.getElementById('modal-new-quest');
    const openBtn = document.getElementById('btn-create-quest-modal');
    const closeBtn = document.getElementById('btn-close-quest-modal');
    const cancelBtn = document.getElementById('btn-cancel-quest');

    openBtn?.addEventListener('click', () => {
      modal?.classList.remove('hidden');
      sound.playClick();
    });

    const closeModal = () => modal?.classList.add('hidden');
    closeBtn?.addEventListener('click', closeModal);
    cancelBtn?.addEventListener('click', closeModal);

    // Form submit
    const form = document.getElementById('form-new-quest');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();

      const title = (document.getElementById('quest-input-title') as any)?.value.trim();
      if (!title) return;

      const category = (document.getElementById('quest-input-category') as any)?.value || 'main';
      const difficulty = (document.getElementById('quest-input-difficulty') as any)?.value || 'Adepto';
      const patron = (document.getElementById('quest-input-patron') as any)?.value.trim() || '';
      const location = (document.getElementById('quest-input-location') as any)?.value.trim() || '';
      const rewards = (document.getElementById('quest-input-rewards') as any)?.value.trim() || '';
      const desc = (document.getElementById('quest-input-desc') as any)?.value.trim() || '';
      const firstObj = (document.getElementById('quest-input-obj') as any)?.value.trim();

      const objectives = [];
      if (firstObj) {
        objectives.push({
          id: generateId('obj'),
          text: firstObj,
          completed: false
        });
      }

      const newQuest = {
        id: generateId('quest'),
        title,
        category,
        difficulty,
        patron,
        location,
        rewards,
        description: desc,
        objectives,
        status: 'active'
      };

      const quests = [newQuest, ...store.getState().quests];
      store.updateQuests(quests);
      sound.playQuestComplete();
      showToast(`Missão "${title}" registrada no Nexus!`, 'success');
      closeModal();
      (form as HTMLFormElement).reset();
    });
  }
}

export const quests = new QuestsModule();
