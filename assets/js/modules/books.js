/**
 * ARCANE LORE - D&D 5.1 SRD BOOK TRIAD MODULE
 * Interactive Reader & Indexer for Player's Handbook, Monster Manual, and Dungeon Master's Guide
 * Creative Commons CC-BY-4.0 compliant, search, table of contents and bookmarking.
 */

import { initiative } from './initiative.js';
import { sound, escapeHtml, showToast } from '../utils/helpers.js';

const BOOKMARKS_STORAGE_KEY = 'ARCANE_BOOK_BOOKMARKS_V1';

class BookTriadModule {
  constructor() {
    this.container = null;
    this.activeBook = 'player'; // 'player' | 'monsters' | 'dm'
    this.booksData = {
      player: null,
      monsters: null,
      dm: null
    };
    this.searchQuery = '';
    this.bookmarks = this._loadBookmarks();
  }

  _loadBookmarks() {
    try {
      const stored = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  _saveBookmarks() {
    localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(this.bookmarks));
  }

  async init(containerId = 'books-view') {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    await this.loadAllBooks();
    this.render();
    this.bindEvents();
  }

  async loadAllBooks() {
    try {
      const [resPlayer, resMonsters, resDm] = await Promise.all([
        fetch('data/player_rules.json'),
        fetch('data/monsters.json'),
        fetch('data/dm_rules.json')
      ]);

      if (resPlayer.ok) this.booksData.player = await resPlayer.json();
      if (resMonsters.ok) this.booksData.monsters = await resMonsters.json();
      if (resDm.ok) this.booksData.dm = await resDm.json();
    } catch (e) {
      console.warn('Falha ao carregar livros SRD:', e);
    }
  }

  render() {
    const activeData = this.booksData[this.activeBook];
    const q = (this.searchQuery || '').trim().toLowerCase();

    this.container.innerHTML = `
      <div class="space-y-6">

        <!-- Top Header & Book Selection -->
        <div class="arcane-panel p-5 rounded-xl border border-amber-500/20">
          <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h3 class="text-lg font-bold font-arcane text-amber-400 flex items-center gap-2">
                <span>📚</span> Tríade de Livros D&D (SRD 5.1)
              </h3>
              <p class="text-xs text-slate-400">Regras oficiais abertas sob licença Creative Commons CC-BY-4.0 da Wizards of the Coast</p>
            </div>

            <!-- Instant Search across the current book -->
            <div class="w-full md:w-80">
              <input 
                type="text" 
                id="books-search-input" 
                placeholder="Buscar regras, monstros, itens..." 
                value="${escapeHtml(this.searchQuery)}"
                class="w-full px-3.5 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 shadow-inner"
              />
            </div>
          </div>

          <!-- Book Selector Tabs -->
          <div class="flex flex-wrap gap-2 pt-4">
            <button data-select-book="player" class="book-sel-btn px-4 py-2 rounded-lg font-arcane text-xs font-bold transition-all flex items-center gap-2 ${this.activeBook === 'player' ? 'bg-amber-500 text-slate-950 shadow-md' : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'}">
              <span>📖</span> Livro do Jogador
            </button>
            <button data-select-book="monsters" class="book-sel-btn px-4 py-2 rounded-lg font-arcane text-xs font-bold transition-all flex items-center gap-2 ${this.activeBook === 'monsters' ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'}">
              <span>🐉</span> Livro dos Monstros
            </button>
            <button data-select-book="dm" class="book-sel-btn px-4 py-2 rounded-lg font-arcane text-xs font-bold transition-all flex items-center gap-2 ${this.activeBook === 'dm' ? 'bg-cyan-600 text-white shadow-md' : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'}">
              <span>🏰</span> Livro do Mestre
            </button>
          </div>
        </div>

        <!-- Book Reading Stage -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- Table of Contents Sidebar (Col 4) -->
          <div class="lg:col-span-4 arcane-panel p-5 rounded-xl border border-amber-500/20 max-h-[750px] overflow-y-auto">
            <h4 class="font-arcane font-bold text-amber-300 text-sm mb-3 flex items-center gap-2">
              <span>📑</span> Sumário & Capítulos
            </h4>
            <div class="space-y-1 text-xs" id="book-toc">
              ${this.renderTOC(activeData, q)}
            </div>
          </div>

          <!-- Main Content Stage (Col 8) -->
          <div class="lg:col-span-8 arcane-panel p-6 rounded-xl border border-amber-500/20 min-h-[600px] max-h-[750px] overflow-y-auto" id="book-stage">
            ${this.renderBookContent(activeData, q)}
          </div>

        </div>

      </div>
    `;
  }

  renderTOC(data, q) {
    if (!data) return '<p class="text-slate-500">Nenhum dado carregado.</p>';

    if (this.activeBook === 'player') {
      const sections = data.sections || [];
      return sections.map(sec => `
        <a href="#sec_${sec.id}" class="block p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-amber-300 transition-colors">
          <div class="font-bold flex items-center gap-1.5">
            <span>${sec.icon || '📜'}</span>
            <span>${escapeHtml(sec.title)}</span>
          </div>
          <span class="text-[10px] text-slate-500 block pl-5">${escapeHtml(sec.category)}</span>
        </a>
      `).join('');
    }

    if (this.activeBook === 'monsters') {
      const monsters = data.monsters || [];
      return monsters.map(m => `
        <a href="#monster_${m.id}" class="block p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-amber-300 transition-colors">
          <div class="font-bold truncate">${escapeHtml(m.name)}</div>
          <span class="text-[10px] text-purple-400">ND ${m.cr} • ${escapeHtml(m.type)}</span>
        </a>
      `).join('');
    }

    if (this.activeBook === 'dm') {
      const sections = data.sections || [];
      return sections.map(sec => `
        <a href="#sec_${sec.id}" class="block p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-amber-300 transition-colors">
          <div class="font-bold flex items-center gap-1.5">
            <span>${sec.icon || '🏰'}</span>
            <span>${escapeHtml(sec.title)}</span>
          </div>
          <span class="text-[10px] text-slate-500 block pl-5">${escapeHtml(sec.category)}</span>
        </a>
      `).join('');
    }

    return '';
  }

  renderBookContent(data, q) {
    if (!data) {
      return `
        <div class="text-center py-20 text-slate-500 text-sm">
          Carregando páginas do tomo arcano...
        </div>
      `;
    }

    // 1. Livro do Jogador (Player's Handbook)
    if (this.activeBook === 'player') {
      const sections = data.sections || [];
      return `
        <div class="space-y-8">
          <div class="pb-4 border-b border-amber-500/30">
            <h2 class="font-arcane font-black text-2xl text-amber-300">
              ${escapeHtml(data.book)}
            </h2>
            <div class="text-xs text-slate-400 mt-1">${escapeHtml(data.edition)}</div>
            <p class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(data.attribution)}</p>
          </div>

          ${sections.map(sec => `
            <div id="sec_${sec.id}" class="space-y-4 pt-2">
              <div class="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 class="font-arcane font-bold text-lg text-slate-100 flex items-center gap-2">
                  <span>${sec.icon || '📜'}</span>
                  <span>${escapeHtml(sec.title)}</span>
                </h3>
                <button data-copy-text="${escapeHtml(sec.title)}" class="copy-rule-btn text-[11px] text-slate-400 hover:text-amber-300">
                  Copiar 📋
                </button>
              </div>

              <div class="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                ${escapeHtml(sec.content || '')}
              </div>

              ${(sec.subsections || []).map(sub => `
                <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2">
                  <h4 class="font-arcane font-bold text-sm text-purple-300">
                    ${escapeHtml(sub.title)}
                  </h4>
                  <div class="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                    ${escapeHtml(sub.text)}
                  </div>
                </div>
              `).join('')}
            </div>
          `).join('')}
        </div>
      `;
    }

    // 2. Livro dos Monstros (Monster Manual)
    if (this.activeBook === 'monsters') {
      const monsters = (data.monsters || []).filter(m => {
        if (!q) return true;
        return m.name.toLowerCase().includes(q) || m.type.toLowerCase().includes(q) || m.cr.includes(q);
      });

      return `
        <div class="space-y-8">
          <div class="pb-4 border-b border-purple-500/30">
            <h2 class="font-arcane font-black text-2xl text-purple-300">
              ${escapeHtml(data.book)}
            </h2>
            <div class="text-xs text-slate-400 mt-1">${escapeHtml(data.edition)}</div>
            <p class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(data.attribution)}</p>
          </div>

          ${monsters.map(m => `
            <div id="monster_${m.id}" class="p-5 rounded-xl bg-slate-950/80 border border-purple-500/30 space-y-4">
              <div class="flex items-start justify-between gap-4 pb-3 border-b border-slate-800">
                <div>
                  <h3 class="font-arcane font-black text-xl text-amber-300">${escapeHtml(m.name)}</h3>
                  <div class="text-xs text-slate-400">${escapeHtml(m.size)} ${escapeHtml(m.type)}, ${escapeHtml(m.alignment)}</div>
                </div>
                <div class="flex items-center gap-2">
                  <span class="px-2.5 py-1 text-xs font-black bg-amber-500 text-slate-950 rounded-full shadow">
                    ND ${m.cr}
                  </span>
                  <button data-summon-book-monster="${m.id}" class="px-3 py-1 bg-red-950 hover:bg-red-900 border border-red-700/60 text-red-200 text-xs font-bold rounded-lg transition-all flex items-center gap-1 shadow">
                    <span>⚔️</span> Combate
                  </button>
                </div>
              </div>

              <!-- AC, HP, Speed -->
              <div class="grid grid-cols-3 gap-2 text-center text-xs">
                <div class="p-2 bg-slate-900 rounded border border-slate-800">CA: <strong class="text-amber-400">${m.ac}</strong> (${escapeHtml(m.acType)})</div>
                <div class="p-2 bg-slate-900 rounded border border-slate-800">PV: <strong class="text-red-400">${m.hp}</strong> (${m.hpFormula})</div>
                <div class="p-2 bg-slate-900 rounded border border-slate-800">Deslocamento: <strong class="text-slate-200">${escapeHtml(m.speed)}</strong></div>
              </div>

              <!-- Attributes -->
              <div class="grid grid-cols-6 gap-2 text-center text-xs font-mono">
                ${['str', 'dex', 'con', 'int', 'wis', 'cha'].map(k => `
                  <div class="p-1.5 bg-slate-900 rounded border border-slate-800">
                    <span class="text-[10px] text-slate-500 uppercase block font-bold">${k}</span>
                    <span class="font-bold text-slate-200">${m.stats[k]}</span>
                  </div>
                `).join('')}
              </div>

              <!-- Elemental Affinities & Senses -->
              ${(m.damageImmunities?.length > 0 || m.damageResistances?.length > 0 || m.damageVulnerabilities?.length > 0 || m.conditionImmunities?.length > 0) ? `
                <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] space-y-1">
                  ${m.damageImmunities?.length > 0 ? `<div><strong class="text-emerald-400">Imunidades a Dano:</strong> <span class="text-slate-200 font-mono">${escapeHtml(m.damageImmunities.join(', '))}</span></div>` : ''}
                  ${m.damageResistances?.length > 0 ? `<div><strong class="text-blue-400">Resistências a Dano:</strong> <span class="text-slate-200 font-mono">${escapeHtml(m.damageResistances.join(', '))}</span></div>` : ''}
                  ${m.damageVulnerabilities?.length > 0 ? `<div><strong class="text-red-400">Vulnerabilidades a Dano:</strong> <span class="text-slate-200 font-mono">${escapeHtml(m.damageVulnerabilities.join(', '))}</span></div>` : ''}
                  ${m.conditionImmunities?.length > 0 ? `<div><strong class="text-purple-400">Imunidades a Condições:</strong> <span class="text-slate-200">${escapeHtml(m.conditionImmunities.join(', '))}</span></div>` : ''}
                </div>
              ` : ''}

              <!-- Traits and Actions -->
              <div class="space-y-2 text-xs text-slate-300">
                ${(m.traits || []).map(t => `
                  <div><strong class="text-amber-300">${escapeHtml(t.name)}.</strong> ${escapeHtml(t.desc)}</div>
                `).join('')}
                ${(m.actions || []).map(a => `
                  <div class="p-2 rounded bg-slate-900/60 border border-slate-800"><strong class="text-amber-200">${escapeHtml(a.name)}.</strong> ${escapeHtml(a.desc)}</div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    // 3. Livro do Mestre (Dungeon Master's Guide)
    if (this.activeBook === 'dm') {
      const sections = data.sections || [];
      return `
        <div class="space-y-8">
          <div class="pb-4 border-b border-cyan-500/30">
            <h2 class="font-arcane font-black text-2xl text-cyan-300">
              ${escapeHtml(data.book)}
            </h2>
            <div class="text-xs text-slate-400 mt-1">${escapeHtml(data.edition)}</div>
            <p class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(data.attribution)}</p>
          </div>

          ${sections.map(sec => `
            <div id="sec_${sec.id}" class="space-y-4 pt-2">
              <h3 class="font-arcane font-bold text-lg text-slate-100 flex items-center gap-2 pb-2 border-b border-slate-800">
                <span>${sec.icon || '🏰'}</span>
                <span>${escapeHtml(sec.title)}</span>
              </h3>

              <!-- Magic Items -->
              ${sec.items ? `
                <div class="space-y-3">
                  ${sec.items.map(i => `
                    <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1">
                      <div class="flex items-center justify-between text-xs">
                        <h4 class="font-arcane font-bold text-sm text-amber-300">${escapeHtml(i.name)}</h4>
                        <span class="text-purple-400 font-semibold">${escapeHtml(i.rarity)} • ${escapeHtml(i.type)}</span>
                      </div>
                      <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(i.desc)}</p>
                    </div>
                  `).join('')}
                </div>
              ` : ''}

              <!-- Traps -->
              ${sec.traps ? `
                <div class="space-y-3">
                  ${sec.traps.map(tr => `
                    <div class="p-4 rounded-xl bg-slate-950/70 border border-red-950/60 space-y-1">
                      <div class="flex items-center justify-between text-xs">
                        <h4 class="font-arcane font-bold text-sm text-red-400">${escapeHtml(tr.name)}</h4>
                        <span class="text-slate-400">${escapeHtml(tr.danger)}</span>
                      </div>
                      <div class="text-xs text-slate-300 space-y-0.5 pt-1">
                        <div><strong>Detecção:</strong> ${escapeHtml(tr.detection)}</div>
                        <div><strong>Gatilho:</strong> ${escapeHtml(tr.trigger)}</div>
                        <div class="text-red-200"><strong>Efeito:</strong> ${escapeHtml(tr.effect)}</div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              ` : ''}

              <!-- Guidelines -->
              ${sec.guidelines ? `
                <div class="space-y-3">
                  ${sec.guidelines.map(g => `
                    <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2">
                      <h4 class="font-arcane font-bold text-sm text-cyan-300">${escapeHtml(g.topic)}</h4>
                      <div class="text-xs text-slate-300 leading-relaxed whitespace-pre-line">${escapeHtml(g.text)}</div>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }

    return '';
  }

  bindEvents() {
    // Book selector tabs
    this.container.querySelectorAll('[data-select-book]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeBook = btn.dataset.selectBook;
        sound.playClick();
        this.render();
        this.bindEvents();
      });
    });

    // Search bar
    const searchInput = document.getElementById('books-search-input');
    searchInput?.addEventListener('input', (e) => {
      this.searchQuery = e.target.value;
      this.render();
      this.bindEvents();
      const el = document.getElementById('books-search-input');
      if (el) {
        el.focus();
        el.selectionStart = el.selectionEnd = el.value.length;
      }
    });

    // Summon Monster to Combat
    this.container.querySelectorAll('[data-summon-book-monster]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.summonBookMonster;
        const monsters = this.booksData.monsters?.monsters || [];
        const monster = monsters.find(m => m.id === id);
        if (monster) {
          initiative.addFromCompendium(monster);
        }
      });
    });

    // Copy rule button
    this.container.querySelectorAll('.copy-rule-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const title = btn.dataset.copyText;
        navigator.clipboard?.writeText(title);
        showToast(`Regra "${title}" copiada para a área de transferência!`, 'info');
      });
    });
  }
}

export const books = new BookTriadModule();
