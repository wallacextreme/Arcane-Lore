/**
 * ARCANE LORE - COMPENDIUM & BESTIARY CODEX MODULE
 * Searchable D&D 5e Bestiary, Spells, Magical Relics, Locations and Factions
 * Integrated statblock modal with combat summoner & dice roller
 */

import { initiative } from './initiative';
import { dice } from './dice';
import { sound, escapeHtml, showToast } from '../utils/helpers';

class CompendiumModule {
  container: HTMLElement | null = null;
  data: Record<string, any[]> = { monsters: [], locations: [], spells: [], items: [], factions: [] };
  activeCategory = 'all';
  spellCircleFilter: string | number = 'all';
  spellSchoolFilter = 'all';
  searchQuery = '';
  selectedItem: any = null;

  constructor() {
    this.container = null;
    this.data = {
      monsters: [],
      locations: [],
      spells: [],
      items: [],
      factions: []
    };
    this.activeCategory = 'all'; // 'all' | 'monsters' | 'locations' | 'spells' | 'items' | 'factions'
    this.spellCircleFilter = 'all'; // 'all' | 0..9
    this.spellSchoolFilter = 'all'; // 'all' | 'Evocação' etc.
    this.searchQuery = '';
    this.selectedItem = null;
  }

  async init(containerId = 'compendium-view') {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    await this.loadData();
    this.render();
    this.bindEvents();
  }

  setCategory(category, circle = 'all', school = 'all') {
    this.activeCategory = category;
    this.spellCircleFilter = circle;
    this.spellSchoolFilter = school;
    if (this.container) {
      this.render();
      this.bindEvents();
    }
  }

  async loadData() {
    try {
      const [resLore, resMonsters, resSpells] = await Promise.all([
        fetch('data/lore.json'),
        fetch('data/monsters.json').catch(() => null),
        fetch('data/spells.json').catch(() => null)
      ]);

      let loreJson: Record<string, any> = {};
      if (resLore && resLore.ok) loreJson = await resLore.json();

      let monstersList = loreJson.monsters || [];
      if (resMonsters && resMonsters.ok) {
        const mData = await resMonsters.json();
        const srdMonsters = mData.monsters || [];
        const map = new Map();
        // Priority to srdMonsters which have full canonical statblocks
        srdMonsters.forEach(m => map.set(m.id || m.name, m));
        monstersList.forEach(m => {
          const key = m.id || m.name;
          if (!map.has(key)) map.set(key, m);
        });
        monstersList = Array.from(map.values());
      }

      let spellsList = loreJson.spells || [];
      if (resSpells && resSpells.ok) {
        const sData = await resSpells.json();
        const rawSpells = sData.spells || (Array.isArray(sData) ? sData : []);
        const map = new Map();
        rawSpells.forEach(s => map.set(s.id || s.name, s));
        spellsList.forEach(s => {
          const key = s.id || s.name;
          if (!map.has(key)) map.set(key, s);
        });
        spellsList = Array.from(map.values());
      }

      this.data = {
        monsters: monstersList,
        locations: loreJson.locations || [],
        spells: spellsList,
        items: loreJson.items || [],
        factions: loreJson.factions || []
      };
    } catch (err) {
      console.error('Falha ao carregar compêndio:', err);
      showToast('Aviso: Falha ao carregar compêndio', 'warning');
    }
  }

  render() {
    const q = this.searchQuery.toLowerCase();

    // Prepare unified or filtered list
    const itemsToDisplay = [];

    if (this.activeCategory === 'all' || this.activeCategory === 'monsters') {
      this.data.monsters.forEach(m => {
        if (!q || m.name.toLowerCase().includes(q) || m.type.toLowerCase().includes(q) || (m.cr && m.cr.includes(q))) {
          itemsToDisplay.push({ ...m, _category: 'monsters', _categoryLabel: 'Monstro / Bestiário' });
        }
      });
    }

    if (this.activeCategory === 'all' || this.activeCategory === 'locations') {
      this.data.locations.forEach(l => {
        if (!q || l.name.toLowerCase().includes(q) || (l.summary && l.summary.toLowerCase().includes(q)) || (l.type && l.type.toLowerCase().includes(q))) {
          itemsToDisplay.push({ ...l, _category: 'locations', _categoryLabel: 'Plano & Local' });
        }
      });
    }

    if (this.activeCategory === 'all' || this.activeCategory === 'spells') {
      this.data.spells.forEach(s => {
        const matchCircle = this.spellCircleFilter === 'all' || String(s.level) === String(this.spellCircleFilter);
        const matchSchool = this.spellSchoolFilter === 'all' || (s.school && s.school.toLowerCase() === this.spellSchoolFilter.toLowerCase());
        if (matchCircle && matchSchool) {
          if (!q || s.name.toLowerCase().includes(q) || (s.school && s.school.toLowerCase().includes(q)) || (s.desc && s.desc.toLowerCase().includes(q)) || (s.classes && s.classes.some(c => c.toLowerCase().includes(q)))) {
            itemsToDisplay.push({ ...s, _category: 'spells', _categoryLabel: 'Magia Arcana' });
          }
        }
      });
    }

    if (this.activeCategory === 'all' || this.activeCategory === 'items') {
      this.data.items.forEach(i => {
        if (!q || i.name.toLowerCase().includes(q) || (i.rarity && i.rarity.toLowerCase().includes(q)) || (i.desc && i.desc.toLowerCase().includes(q))) {
          itemsToDisplay.push({ ...i, _category: 'items', _categoryLabel: 'Item Mágico' });
        }
      });
    }

    if (this.activeCategory === 'all' || this.activeCategory === 'factions') {
      this.data.factions.forEach(f => {
        if (!q || f.name.toLowerCase().includes(q) || (f.leader && f.leader.toLowerCase().includes(q)) || (f.desc && f.desc.toLowerCase().includes(q))) {
          itemsToDisplay.push({ ...f, _category: 'factions', _categoryLabel: 'Facção' });
        }
      });
    }

    this.container.innerHTML = `
      <div class="space-y-6">

        <!-- Compendium Header & Search Bar -->
        <div class="arcane-panel p-5 rounded-xl border border-amber-500/20">
          <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h3 class="text-lg font-bold font-arcane text-amber-400 flex items-center gap-2">
                <span>📜</span> Compêndio Arcano & Bestiário
              </h3>
              <p class="text-xs text-slate-400">Grimório tático de criaturas lendárias, magias, itens mágicos e geografia dos reinos</p>
            </div>

            <!-- Global Search Box -->
            <div class="w-full md:w-80">
              <input 
                type="text" 
                id="compendium-search" 
                placeholder="Buscar no compêndio (Tiamat, Beholder, Bola de Fogo...)" 
                value="${escapeHtml(this.searchQuery)}"
                class="w-full px-3.5 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 shadow-inner"
              />
            </div>
          </div>

          <!-- Category Filter Pills -->
          <div class="flex flex-wrap gap-2 pt-4">
            ${[
              { id: 'all', label: 'Todos os Registros' },
              { id: 'monsters', label: '🐉 Bestiário' },
              { id: 'locations', label: '🏰 Planos & Locais' },
              { id: 'spells', label: '🔮 Magias' },
              { id: 'items', label: '⚔️ Itens Mágicos' },
              { id: 'factions', label: '🛡️ Facções' }
            ].map(cat => `
              <button 
                data-comp-cat="${cat.id}" 
                class="comp-cat-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${this.activeCategory === cat.id ? 'bg-amber-500 text-slate-950 shadow-md font-bold' : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'}">
                ${cat.label}
              </button>
            `).join('')}
          </div>

          <!-- Sub-filters for Spells (Circle & School) -->
          ${this.activeCategory === 'spells' ? `
            <div class="space-y-2 pt-3 border-t border-purple-500/20 mt-3">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[11px] text-purple-400 font-bold mr-1">Círculo:</span>
                ${[
                  { id: 'all', label: 'Todos os Círculos' },
                  { id: '0', label: 'Truques (0)' },
                  { id: '1', label: '1º Círculo' },
                  { id: '2', label: '2º Círculo' },
                  { id: '3', label: '3º Círculo' },
                  { id: '4', label: '4º Círculo' },
                  { id: '5', label: '5º Círculo' },
                  { id: '6', label: '6º Círculo' },
                  { id: '7', label: '7º Círculo' },
                  { id: '8', label: '8º Círculo' },
                  { id: '9', label: '9º Círculo' }
                ].map(cir => `
                  <button 
                    data-spell-circle="${cir.id}" 
                    class="px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${this.spellCircleFilter === cir.id ? 'bg-purple-600 text-white shadow font-bold' : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'}">
                    ${cir.label}
                  </button>
                `).join('')}
              </div>

              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[11px] text-purple-400 font-bold mr-1">Escola:</span>
                ${[
                  'all', 'Abjuração', 'Adivinhação', 'Conjuração', 'Encantamento', 'Evocação', 'Ilusão', 'Necromancia', 'Transmutação'
                ].map(sch => `
                  <button 
                    data-spell-school="${sch}" 
                    class="px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${this.spellSchoolFilter === sch ? 'bg-amber-500 text-slate-950 shadow font-bold' : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'}">
                    ${sch === 'all' ? 'Todas as Escolas' : sch}
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <!-- Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          ${itemsToDisplay.length === 0 ? `
            <div class="col-span-full text-center py-16 arcane-panel rounded-xl border border-slate-800">
              <span class="text-4xl block mb-2">🔍</span>
              <p class="text-slate-400 text-sm font-semibold">Nenhum tomo arcano encontrado para "${escapeHtml(this.searchQuery)}".</p>
              <p class="text-slate-500 text-xs mt-1">Experimente outros termos de busca ou selecione outra categoria.</p>
            </div>
          ` : itemsToDisplay.map(item => this.renderCard(item)).join('')}
        </div>

      </div>

      <!-- Statblock / Lore Detail Modal -->
      <div id="modal-compendium-detail" class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden">
        <div id="modal-compendium-content" class="arcane-panel p-6 rounded-2xl border border-amber-500/40 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
          <!-- Dynamic detail content -->
        </div>
      </div>
    `;
  }

  renderCard(item) {
    if (item._category === 'monsters') {
      return `
        <div class="arcane-card arcane-panel rounded-xl border border-amber-500/20 flex flex-col justify-between overflow-hidden">
          ${item.image ? `
            <div class="h-48 w-full overflow-hidden relative group bg-slate-950/80 flex items-center justify-center border-b border-amber-500/10">
              <img src="${item.image}" alt="${escapeHtml(item.name)}" class="h-full w-full object-contain p-2 group-hover:scale-110 transition-transform duration-500" loading="lazy" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none"></div>
              <span class="absolute top-3 right-3 px-2.5 py-0.5 text-xs font-black bg-amber-500 text-slate-950 rounded-full shadow">
                ND ${item.cr}
              </span>
            </div>
          ` : ''}

          <div class="p-4 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between text-xs text-purple-400 font-semibold mb-1">
                <span>${escapeHtml(item.type)}</span>
                <span>${escapeHtml(item.size)}</span>
              </div>

              <h4 class="font-arcane font-bold text-base text-slate-100 mb-2">
                ${escapeHtml(item.name)}
              </h4>

              <div class="grid grid-cols-2 gap-2 p-2 rounded-lg bg-slate-950/70 border border-slate-800/80 text-xs mb-3">
                <div>CA: <strong class="text-amber-400">${item.ac}</strong> (${escapeHtml(item.acType || 'Armadura')})</div>
                <div>PV: <strong class="text-red-400">${item.hp}</strong> <span class="text-[10px] text-slate-400">(${item.hpFormula})</span></div>
              </div>

              <p class="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-4">
                ${escapeHtml(item.description)}
              </p>
            </div>

            <div class="flex items-center gap-2 pt-3 border-t border-slate-800">
              <button 
                data-view-monster="${item.id}" 
                class="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all">
                Ver Statblock 📖
              </button>
              <button 
                data-summon-monster="${item.id}" 
                class="px-3 py-1.5 rounded-lg bg-red-950/80 hover:bg-red-900 border border-red-700/60 text-xs font-bold text-red-200 transition-all flex items-center gap-1 shadow">
                <span>⚔️</span> Combate
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (item._category === 'locations') {
      return `
        <div class="arcane-card arcane-panel rounded-xl border border-amber-500/20 flex flex-col justify-between overflow-hidden">
          ${item.image ? `
            <div class="h-44 w-full overflow-hidden relative group">
              <img src="${item.image}" alt="${escapeHtml(item.name)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
              <span class="absolute top-3 right-3 px-2 py-0.5 text-[10px] font-bold bg-purple-950/90 text-purple-200 border border-purple-500/40 rounded-full shadow">
                ${escapeHtml(item.dangerLevel)}
              </span>
            </div>
          ` : ''}

          <div class="p-4 flex-1 flex flex-col justify-between">
            <div>
              <span class="text-[11px] font-semibold text-cyan-400 block mb-1">${escapeHtml(item.type)}</span>
              <h4 class="font-arcane font-bold text-base text-slate-100 mb-2">
                ${escapeHtml(item.name)}
              </h4>
              <p class="text-xs text-slate-300 leading-relaxed mb-4">
                ${escapeHtml(item.summary)}
              </p>
            </div>

            <button 
              data-view-location="${item.id}" 
              class="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all">
              Explorar Crônicas 📜
            </button>
          </div>
        </div>
      `;
    }

    if (item._category === 'spells') {
      return `
        <div class="arcane-card arcane-panel p-5 rounded-xl border border-purple-500/30 flex flex-col justify-between hover:border-purple-400/60 transition-colors">
          <div>
            <div class="flex items-center justify-between text-xs text-purple-300 font-semibold mb-1">
              <span class="px-2 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-800/60 text-[10px] font-bold">
                ${item.level === 0 ? 'Truque' : `${item.level}º Círculo`}
              </span>
              <span class="text-amber-400 font-medium text-[11px]">${escapeHtml(item.school)}</span>
            </div>

            <h4 class="font-arcane font-bold text-base text-slate-100 mb-2 mt-1">
              ${escapeHtml(item.name)}
            </h4>

            <div class="text-[11px] text-slate-400 space-y-1 mb-3 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800/80">
              <div>Tempo: <strong class="text-slate-200">${escapeHtml(item.castTime)}</strong></div>
              <div>Alcance: <strong class="text-slate-200">${escapeHtml(item.range)}</strong></div>
              <div>Duração: <strong class="text-slate-200">${escapeHtml(item.duration)}</strong></div>
              ${item.components ? `<div>Comp.: <span class="font-mono text-slate-300">${escapeHtml(item.components)}</span></div>` : ''}
            </div>

            <p class="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-3 font-sans">
              ${escapeHtml(item.desc)}
            </p>

            ${item.classes && item.classes.length > 0 ? `
              <div class="flex flex-wrap gap-1 mb-4">
                ${item.classes.map(c => `<span class="px-1.5 py-0.5 rounded bg-slate-900 border border-purple-900/40 text-[9px] text-purple-300 font-medium">${escapeHtml(c)}</span>`).join('')}
              </div>
            ` : ''}
          </div>

          <button 
            data-view-spell="${item.id}" 
            class="w-full py-2 rounded-lg bg-purple-950/60 hover:bg-purple-900 border border-purple-700/60 hover:border-purple-500 text-xs font-bold text-purple-200 transition-all flex items-center justify-center gap-1.5 shadow">
            <span>🔮</span> Detalhes da Invocação
          </button>
        </div>
      `;
    }

    if (item._category === 'items') {
      return `
        <div class="arcane-card arcane-panel p-5 rounded-xl border border-amber-500/25 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-xs font-semibold mb-1 text-amber-400">
              <span>${escapeHtml(item.rarity)}</span>
              <span class="text-slate-400 font-mono">${escapeHtml(item.value || '')}</span>
            </div>

            <h4 class="font-arcane font-bold text-base text-slate-100 mb-2">
              ${escapeHtml(item.name)}
            </h4>

            <div class="text-[11px] text-slate-400 mb-3">${escapeHtml(item.type)}</div>

            <p class="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-4">
              ${escapeHtml(item.desc)}
            </p>
          </div>

          <button 
            data-view-item="${item.id}" 
            class="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-amber-200 transition-all">
            Inspecionar Relíquia ⚔️
          </button>
        </div>
      `;
    }

    // Factions
    return `
      <div class="arcane-card arcane-panel p-5 rounded-xl border border-slate-700 flex flex-col justify-between">
        <div>
          <span class="text-[10px] uppercase font-bold text-cyan-400 tracking-wider block mb-1">Facção & Guilda</span>
          <h4 class="font-arcane font-bold text-base text-slate-100 mb-2">
            ${escapeHtml(item.name)}
          </h4>
          <div class="text-[11px] text-slate-400 mb-2">Líder: <strong class="text-amber-300">${escapeHtml(item.leader)}</strong></div>
          <p class="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-4">
            ${escapeHtml(item.desc)}
          </p>
        </div>

        <div class="text-[11px] text-slate-400 pt-2 border-t border-slate-800">
          Influência: <strong class="text-slate-200">${escapeHtml(item.influence)}</strong>
        </div>
      </div>
    `;
  }

  bindEvents() {
    // Category tabs
    this.container.querySelectorAll<any>('.comp-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeCategory = btn.dataset.compCat;
        sound.playClick();
        this.render();
        this.bindEvents();
      });
    });

    // Spell circle filter
    this.container.querySelectorAll<any>('[data-spell-circle]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.spellCircleFilter = btn.dataset.spellCircle;
        sound.playClick();
        this.render();
        this.bindEvents();
      });
    });

    // Spell school filter
    this.container.querySelectorAll<any>('[data-spell-school]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.spellSchoolFilter = btn.dataset.spellSchool;
        sound.playClick();
        this.render();
        this.bindEvents();
      });
    });

    // Search bar
    const search = document.getElementById('compendium-search');
    search?.addEventListener('input', (e) => {
      this.searchQuery = (e.target as any).value;
      this.render();
      this.bindEvents();
      const el = document.getElementById('compendium-search');
      if (el) {
        el.focus();
        (el as HTMLInputElement).selectionStart = (el as HTMLInputElement).selectionEnd = (el as HTMLInputElement).value.length;
      }
    });

    // Summon Monster to Combat directly
    this.container.querySelectorAll<any>('button[data-summon-monster]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.summonMonster;
        const monster = this.data.monsters.find(m => m.id === id);
        if (monster) {
          initiative.addFromCompendium(monster);
        }
      });
    });

    // View Monster Statblock Modal
    this.container.querySelectorAll<any>('button[data-view-monster]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.viewMonster;
        const monster = this.data.monsters.find(m => m.id === id);
        if (monster) this.openMonsterModal(monster);
      });
    });

    // View Location
    this.container.querySelectorAll<any>('button[data-view-location]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.viewLocation;
        const loc = this.data.locations.find(l => l.id === id);
        if (loc) this.openLocationModal(loc);
      });
    });

    // View Spell
    this.container.querySelectorAll<any>('button[data-view-spell]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.viewSpell;
        const spell = this.data.spells.find(s => s.id === id);
        if (spell) this.openSpellModal(spell);
      });
    });

    // View Item
    this.container.querySelectorAll<any>('button[data-view-item]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.viewItem;
        const item = this.data.items.find(i => i.id === id);
        if (item) this.openItemModal(item);
      });
    });
  }

  openMonsterModal(m) {
    const modal = document.getElementById('modal-compendium-detail');
    const content = document.getElementById('modal-compendium-content');
    if (!modal || !content) return;

    sound.playClick();

    const stats = m.stats || { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 };
    const getMod = (val) => {
      const num = Math.floor((val - 10) / 2);
      return num >= 0 ? `+${num}` : `${num}`;
    };

    content.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-amber-500/40 mb-4">
        <div>
          <h3 class="font-arcane font-black text-xl text-amber-300">${escapeHtml(m.name)}</h3>
          <div class="text-xs text-slate-400">${escapeHtml(m.size)} ${escapeHtml(m.type)}, ${escapeHtml(m.alignment)}</div>
        </div>
        <button id="btn-close-statblock" class="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>

      ${m.image ? `
        <div class="mb-4 rounded-xl overflow-hidden border border-amber-500/30 bg-slate-950/90 h-64 md:h-72 flex items-center justify-center p-3 relative shadow-inner group">
          <img src="${m.image}" alt="${escapeHtml(m.name)}" class="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" />
          <span class="absolute bottom-2 right-3 text-[10px] font-mono text-amber-400/80 bg-slate-900/90 px-2 py-0.5 rounded border border-amber-500/20 backdrop-blur">
            Ilustração Canônica • Manual dos Monstros 5e
          </span>
        </div>
      ` : ''}

      <!-- Armor & Hit Points -->
      <div class="grid grid-cols-3 gap-3 text-center mb-4 text-xs">
        <div class="p-2 bg-slate-950 rounded-lg border border-slate-800">
          <span class="text-slate-400 block text-[10px]">Classe de Armadura</span>
          <span class="text-base font-bold text-amber-400">${m.ac}</span> (${escapeHtml(m.acType || '')})
        </div>
        <div class="p-2 bg-slate-950 rounded-lg border border-slate-800">
          <span class="text-slate-400 block text-[10px]">Pontos de Vida</span>
          <span class="text-base font-bold text-red-400">${m.hp}</span> (${escapeHtml(m.hpFormula || '')})
        </div>
        <div class="p-2 bg-slate-950 rounded-lg border border-slate-800">
          <span class="text-slate-400 block text-[10px]">Deslocamento</span>
          <span class="text-xs font-bold text-slate-200">${escapeHtml(m.speed)}</span>
        </div>
      </div>

      <!-- Attributes Row -->
      <div class="grid grid-cols-6 gap-2 text-center mb-4 text-xs font-mono">
        ${['str', 'dex', 'con', 'int', 'wis', 'cha'].map(k => `
          <div class="p-2 bg-slate-950 rounded border border-slate-800">
            <span class="text-[10px] text-slate-500 uppercase block font-bold">${k}</span>
            <span class="font-bold text-slate-200">${stats[k]}</span>
            <span class="text-amber-400 block text-[10px]">(${getMod(stats[k])})</span>
          </div>
        `).join('')}
      </div>

      <!-- Saves & Senses -->
      <div class="text-xs space-y-1 mb-4 text-slate-300">
        ${m.saves ? `<div><strong>Testes de Resistência:</strong> ${escapeHtml(m.saves)}</div>` : ''}
        ${m.skills ? `<div><strong>Perícias:</strong> ${escapeHtml(m.skills)}</div>` : ''}
        ${m.senses ? `<div><strong>Sentidos:</strong> ${escapeHtml(m.senses)}</div>` : ''}
        ${m.languages ? `<div><strong>Idiomas:</strong> ${escapeHtml(m.languages)}</div>` : ''}
        <div><strong>Nível de Desafio:</strong> <span class="text-amber-400 font-bold">${m.cr}</span> (${m.xp} XP)</div>
        ${(m.damageImmunities && m.damageImmunities.length > 0) ? `<div><strong>Imunidades a Dano:</strong> <span class="text-emerald-300 font-mono">${escapeHtml(m.damageImmunities.join(', '))}</span></div>` : ''}
        ${(m.damageResistances && m.damageResistances.length > 0) ? `<div><strong>Resistências a Dano:</strong> <span class="text-blue-300 font-mono">${escapeHtml(m.damageResistances.join(', '))}</span></div>` : ''}
        ${(m.damageVulnerabilities && m.damageVulnerabilities.length > 0) ? `<div><strong>Vulnerabilidades a Dano:</strong> <span class="text-red-300 font-mono">${escapeHtml(m.damageVulnerabilities.join(', '))}</span></div>` : ''}
        ${(m.conditionImmunities && m.conditionImmunities.length > 0) ? `<div><strong>Imunidades a Condições:</strong> <span class="text-purple-300">${escapeHtml(m.conditionImmunities.join(', '))}</span></div>` : ''}
      </div>

      <!-- Traits -->
      ${(m.traits || []).length > 0 ? `
        <div class="border-t border-slate-800 pt-3 mb-4 space-y-2">
          <h4 class="font-arcane font-bold text-sm text-purple-300">Habilidades Especiais</h4>
          ${m.traits.map(t => `
            <div class="text-xs text-slate-300">
              <strong class="text-amber-300">${escapeHtml(t.name)}.</strong> ${escapeHtml(t.desc)}
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- Actions -->
      ${(m.actions || []).length > 0 ? `
        <div class="border-t border-slate-800 pt-3 mb-4 space-y-2">
          <h4 class="font-arcane font-bold text-sm text-amber-300">Ações</h4>
          ${m.actions.map(a => `
            <div class="text-xs text-slate-300 p-2 rounded bg-slate-950/60 border border-slate-800/80">
              <strong class="text-amber-200">${escapeHtml(a.name)}.</strong> ${escapeHtml(a.desc)}
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- Modal Footer -->
      <div class="flex justify-end gap-3 pt-3 border-t border-slate-800">
        <button id="btn-modal-summon" class="px-4 py-2 bg-gradient-to-r from-red-800 to-red-600 hover:from-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow">
          ⚔️ Enviar ao Encontro
        </button>
      </div>
    `;

    modal.classList.remove('hidden');

    document.getElementById('btn-close-statblock')?.addEventListener('click', () => {
      modal.classList.add('hidden');
    });

    document.getElementById('btn-modal-summon')?.addEventListener('click', () => {
      initiative.addFromCompendium(m);
      modal.classList.add('hidden');
    });
  }

  openLocationModal(loc) {
    const modal = document.getElementById('modal-compendium-detail');
    const content = document.getElementById('modal-compendium-content');
    if (!modal || !content) return;

    sound.playClick();

    content.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-amber-500/40 mb-4">
        <div>
          <h3 class="font-arcane font-black text-xl text-amber-300">${escapeHtml(loc.name)}</h3>
          <span class="text-xs text-purple-400 font-semibold">${escapeHtml(loc.type)} • Perigo: ${escapeHtml(loc.dangerLevel)}</span>
        </div>
        <button id="btn-close-loc" class="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>

      ${loc.image ? `
        <div class="mb-4 rounded-xl overflow-hidden border border-amber-500/30 max-h-64">
          <img src="${loc.image}" alt="${escapeHtml(loc.name)}" class="w-full h-full object-cover" />
        </div>
      ` : ''}

      <div class="text-xs text-slate-300 space-y-3 leading-relaxed">
        <p class="font-medium text-slate-200">${escapeHtml(loc.summary)}</p>
        <p class="text-slate-400">${escapeHtml(loc.details || '')}</p>
      </div>
    `;

    modal.classList.remove('hidden');
    document.getElementById('btn-close-loc')?.addEventListener('click', () => modal.classList.add('hidden'));
  }

  openSpellModal(s) {
    const modal = document.getElementById('modal-compendium-detail');
    const content = document.getElementById('modal-compendium-content');
    if (!modal || !content) return;

    sound.playClick();

    content.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-purple-500/40 mb-4">
        <div>
          <h3 class="font-arcane font-black text-xl text-amber-300">${escapeHtml(s.name)}</h3>
          <span class="text-xs text-purple-400 font-semibold">${s.level === 0 ? 'Truque' : `${s.level}º Círculo`} • Escola de ${escapeHtml(s.school)}</span>
        </div>
        <button id="btn-close-spell" class="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>

      ${s.classes && s.classes.length > 0 ? `
        <div class="mb-4 flex items-center gap-1.5 flex-wrap p-2 rounded-lg bg-slate-950/80 border border-slate-800">
          <span class="text-[11px] text-slate-400 font-semibold mr-1">Classes Conjuradoras:</span>
          ${s.classes.map(c => `<span class="px-2 py-0.5 rounded-md bg-purple-950 text-purple-300 border border-purple-700/50 text-[10px] font-bold">${escapeHtml(c)}</span>`).join('')}
        </div>
      ` : ''}

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs p-3 rounded-lg bg-slate-950 border border-slate-800 mb-4">
        <div><span class="text-slate-500 block">Tempo:</span> <strong class="text-slate-200">${escapeHtml(s.castTime)}</strong></div>
        <div><span class="text-slate-500 block">Alcance:</span> <strong class="text-slate-200">${escapeHtml(s.range)}</strong></div>
        <div><span class="text-slate-500 block">Componentes:</span> <strong class="text-slate-200">${escapeHtml(s.components)}</strong></div>
        <div><span class="text-slate-500 block">Duração:</span> <strong class="text-slate-200">${escapeHtml(s.duration)}</strong></div>
      </div>

      <div class="text-xs text-slate-300 leading-relaxed mb-4 font-sans space-y-2">
        <p>${escapeHtml(s.desc)}</p>
      </div>

      ${s.higherLevels ? `
        <div class="text-xs p-3 rounded-lg bg-purple-950/50 border border-purple-700/60 text-purple-200 leading-relaxed font-sans">
          <strong class="text-purple-300 flex items-center gap-1 mb-1"><span>✨</span> Em Níveis Superiores:</strong>
          <span>${escapeHtml(s.higherLevels)}</span>
        </div>
      ` : ''}
    `;

    modal.classList.remove('hidden');
    document.getElementById('btn-close-spell')?.addEventListener('click', () => modal.classList.add('hidden'));
  }

  openItemModal(i) {
    const modal = document.getElementById('modal-compendium-detail');
    const content = document.getElementById('modal-compendium-content');
    if (!modal || !content) return;

    sound.playClick();

    content.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-amber-500/40 mb-4">
        <div>
          <h3 class="font-arcane font-black text-xl text-amber-300">${escapeHtml(i.name)}</h3>
          <span class="text-xs text-amber-400 font-semibold">${escapeHtml(i.rarity)} • ${escapeHtml(i.type)}</span>
        </div>
        <button id="btn-close-item" class="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>

      <div class="flex items-center gap-4 text-xs p-3 rounded-lg bg-slate-950 border border-slate-800 mb-4">
        <div>Valor Estimado: <strong class="text-amber-400">${escapeHtml(i.value || 'Inestimável')}</strong></div>
        <div>Peso: <strong class="text-slate-200">${escapeHtml(i.weight || 'N/A')}</strong></div>
      </div>

      <div class="text-xs text-slate-300 leading-relaxed">
        ${escapeHtml(i.desc)}
      </div>
    `;

    modal.classList.remove('hidden');
    document.getElementById('btn-close-item')?.addEventListener('click', () => modal.classList.add('hidden'));
  }
}

export const compendium = new CompendiumModule();
