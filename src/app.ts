/**
 * ARCANE LORE & CODEX NEXUS - MAIN APPLICATION ORCHESTRATOR
 * Router, Command Palette (Ctrl+K), Audio, Local-First Backup, PWA Service Worker
 */

import { store } from './store';
import { sound, showToast, escapeHtml } from './utils/helpers';
import { hydrateArcaneIcons } from './utils/icons';
import { dice } from './modules/dice';
import { character } from './modules/character';
import { quests } from './modules/quests';
import { initiative } from './modules/initiative';
import { compendium } from './modules/compendium';
import { auth } from './modules/auth';
import { vault } from './modules/vault';
import { books } from './modules/books';
import { guides } from './modules/guides';
import { chargen } from './modules/chargen';
import { mapgen } from './modules/mapgen';

const VALID_TABS = [
  'character',
  'chargen',
  'mapgen',
  'compendium',
  'books',
  'vault',
  'quests',
  'combat',
  'rules-guide',
  'battle-tutorial',
  'dice',
] as const;

type TabId = (typeof VALID_TABS)[number];

interface PaletteResult {
  title: string;
  type: string;
  icon: string;
  action: () => void;
}

class ArcaneLoreApp {
  activeTab: TabId;
  isSearchOpen: boolean;

  constructor() {
    this.activeTab = 'character';
    this.isSearchOpen = false;
  }

  async init(): Promise<void> {
    // Load saved settings
    const state = store.getState();
    const savedTab = state.settings?.activeTab as TabId;
    this.activeTab = VALID_TABS.includes(savedTab) ? savedTab : 'character';
    sound.setMuted(!!state.settings?.soundMuted);

    // Hydrate static Lucide SVG icons in shell
    hydrateArcaneIcons(document);

    // Initialize all modules (core + expansion)
    await compendium.init('compendium-view');
    await books.init('books-view');
    await vault.init('vault-view');
    dice.init('dice-view');
    character.init('character-view');
    quests.init('quests-view');
    initiative.init('combat-view');
    guides.init('rules-guide-view', 'battle-tutorial-view');
    chargen.init('chargen-view');
    mapgen.init('mapgen-view');
    auth.initModal('modal-auth', 'btn-user-profile');
    if (typeof auth.initHeroPortal === 'function') {
      auth.initHeroPortal('hero-auth-portal');
    }

    // Setup global features
    this.setupNavigation();
    this.setupMobileDock();
    this.setupCommandPalette();
    this.setupAudioToggle();
    this.setupBackupModal();
    this.setupPixDonation();
    this.setupServiceWorker();
    this.updateOnlineStatus();

    // Switch to active tab
    this.switchTab(this.activeTab, false);

    // Setup reactive hash routing and ?q= SearchAction deep link
    this.setupHashRouter();
    this.handleQuerySearch();
  }

  handleQuerySearch(): void {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q')?.trim();
    if (!q) return;
    this.switchTab('compendium', false);
    const comp = compendium as unknown as {
      searchQuery: string;
      setCategory?: (cat: string) => void;
    };
    comp.searchQuery = q;
    if (typeof comp.setCategory === 'function') {
      comp.setCategory('all');
    }
    const paletteInput = document.getElementById('command-palette-input') as HTMLInputElement | null;
    if (paletteInput) {
      paletteInput.value = q;
    }
  }

  setupNavigation(): void {
    const tabButtons = document.querySelectorAll<HTMLButtonElement>('.nav-tab-btn');
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const tabId = btn.dataset.tab as TabId | undefined;
        if (tabId && VALID_TABS.includes(tabId)) {
          this.switchTab(tabId);
          sound.playClick();
        }
      });
    });
  }

  setupMobileDock(): void {
    const dockButtons = document.querySelectorAll<HTMLButtonElement>('.mobile-dock-btn[data-tab]');
    const drawer = document.getElementById('mobile-modules-drawer');
    const openDrawerBtn = document.getElementById('btn-open-modules-drawer');
    const closeDrawerBtn = document.getElementById('btn-close-modules-drawer');
    const drawerItems = document.querySelectorAll<HTMLButtonElement>('.drawer-tab-btn[data-tab]');

    const closeDrawer = () => {
      drawer?.classList.add('hidden');
      openDrawerBtn?.setAttribute('aria-expanded', 'false');
    };

    const openDrawer = () => {
      drawer?.classList.remove('hidden');
      openDrawerBtn?.setAttribute('aria-expanded', 'true');
      sound.playClick();
    };

    dockButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const tabId = btn.dataset.tab as TabId | undefined;
        if (tabId && VALID_TABS.includes(tabId)) {
          this.switchTab(tabId);
          closeDrawer();
          sound.playClick();
        }
      });
    });

    drawerItems.forEach(btn => {
      btn.addEventListener('click', () => {
        const tabId = btn.dataset.tab as TabId | undefined;
        if (tabId && VALID_TABS.includes(tabId)) {
          this.switchTab(tabId);
          closeDrawer();
          sound.playClick();
        }
      });
    });

    openDrawerBtn?.addEventListener('click', () => {
      if (drawer?.classList.contains('hidden')) openDrawer();
      else closeDrawer();
    });
    closeDrawerBtn?.addEventListener('click', closeDrawer);
    drawer?.addEventListener('click', (e) => {
      if (e.target === drawer) closeDrawer();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && !drawer.classList.contains('hidden')) {
        closeDrawer();
      }
    });
  }

  switchTab(tabId: string, _playSound = true): void {
    const safeTab = VALID_TABS.includes(tabId as TabId) ? (tabId as TabId) : 'character';
    this.activeTab = safeTab;

    // Toggle desktop tab buttons
    document.querySelectorAll<HTMLButtonElement>('.nav-tab-btn').forEach(btn => {
      const active = btn.dataset.tab === safeTab;
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) {
        btn.classList.add('nav-tab-active', 'border-amber-500', 'text-amber-400');
        btn.classList.remove('border-transparent', 'text-slate-400');
      } else {
        btn.classList.remove('nav-tab-active', 'border-amber-500', 'text-amber-400');
        btn.classList.add('border-transparent', 'text-slate-400');
      }
    });

    // Toggle mobile bottom dock buttons
    const dockPrimary = new Set(['character', 'combat', 'dice', 'compendium']);
    document.querySelectorAll<HTMLButtonElement>('.mobile-dock-btn[data-tab]').forEach(btn => {
      btn.setAttribute('aria-selected', btn.dataset.tab === safeTab ? 'true' : 'false');
    });
    const moreBtn = document.getElementById('btn-open-modules-drawer');
    if (moreBtn) {
      moreBtn.setAttribute('aria-selected', !dockPrimary.has(safeTab) ? 'true' : 'false');
    }

    // Highlight active module inside drawer
    document.querySelectorAll<HTMLButtonElement>('.drawer-tab-btn[data-tab]').forEach(btn => {
      const active = btn.dataset.tab === safeTab;
      btn.classList.toggle('border-amber-500/60', active);
      btn.classList.toggle('bg-amber-500/15', active);
      btn.classList.toggle('text-amber-300', active);
    });

    // Toggle view containers
    VALID_TABS.forEach(t => {
      const el = document.getElementById(`${t}-view`);
      if (el) {
        if (t === safeTab) {
          el.classList.remove('hidden');
        } else {
          el.classList.add('hidden');
        }
      }
    });

    store.updateSettings({ activeTab: safeTab });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  setupHashRouter() {
    window.addEventListener('hashchange', () => this.handleHashRoute());
    // Run on initial page load
    this.handleHashRoute();
  }

  handleHashRoute() {
    const rawHash = window.location.hash;
    if (!rawHash) return;

    // Direct section hash requested by user: #sec_grimorio_magias_srd
    if (rawHash === '#sec_grimorio_magias_srd' || rawHash.includes('grimorio') || rawHash.includes('magias')) {
      this.switchTab('compendium', false);
      if (typeof compendium.setCategory === 'function') {
        compendium.setCategory('spells');
      }
      return;
    }

    if (rawHash === '#sec_bestiario_monstros_srd' || rawHash.includes('bestiario') || rawHash.includes('monstros')) {
      this.switchTab('compendium', false);
      if (typeof compendium.setCategory === 'function') {
        compendium.setCategory('monsters');
      }
      return;
    }

    // Parametric or clean hash: #tab=xyz&filter=spells or #chargen
    const clean = rawHash.replace(/^#/, '');
    const params = new URLSearchParams(clean);
    const tabParam = params.get('tab');
    const filterParam = params.get('filter');

    const validTabs = [
      'character',
      'chargen',
      'mapgen',
      'compendium',
      'books',
      'vault',
      'quests',
      'combat',
      'rules-guide',
      'battle-tutorial',
      'dice'
    ];

    let targetTab = null;
    if (tabParam && validTabs.includes(tabParam)) {
      targetTab = tabParam;
    } else if (validTabs.includes(clean)) {
      targetTab = clean;
    }

    if (targetTab) {
      this.switchTab(targetTab, false);
      if (targetTab === 'compendium' && filterParam && typeof compendium.setCategory === 'function') {
        compendium.setCategory(filterParam);
      }
    }
  }

  setupAudioToggle(): void {
    const audioBtn = document.getElementById('btn-toggle-sound');
    if (!audioBtn) return;

    const updateBtn = (muted: boolean) => {
      audioBtn.setAttribute('aria-pressed', muted ? 'false' : 'true');
      audioBtn.setAttribute('aria-label', muted ? 'Ativar efeitos sonoros' : 'Silenciar efeitos sonoros');
      audioBtn.innerHTML = muted
        ? '<span aria-hidden="true">🔇</span><span class="hidden sm:inline">Mudo</span>'
        : '<span aria-hidden="true">🔊</span><span class="hidden sm:inline">Áudio</span>';
      audioBtn.className = `min-h-11 min-w-11 px-2.5 sm:px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${muted ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-amber-950/50 border-amber-500/40 text-amber-300'}`;
    };

    const isMuted = !!store.getState().settings?.soundMuted;
    sound.setMuted(isMuted);
    updateBtn(isMuted);

    audioBtn.addEventListener('click', () => {
      const nextMuted = !sound.isMuted;
      sound.setMuted(nextMuted);
      store.updateSettings({ soundMuted: nextMuted });
      updateBtn(nextMuted);
      if (!nextMuted) sound.playClick();
    });
  }

  setupBackupModal() {
    const modal = document.getElementById('modal-backup');
    const openBtn = document.getElementById('btn-open-backup');
    const closeBtn = document.getElementById('btn-close-backup');
    const exportBtn = document.getElementById('btn-export-json');
    const importInput = document.getElementById('input-import-json');
    const resetBtn = document.getElementById('btn-reset-data');

    openBtn?.addEventListener('click', () => modal?.classList.remove('hidden'));
    closeBtn?.addEventListener('click', () => modal?.classList.add('hidden'));

    // Export JSON file
    exportBtn?.addEventListener('click', () => {
      const dataStr = store.exportData();
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `arcane_lore_backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      sound.playQuestComplete();
      showToast('Backup exportado com sucesso!', 'success');
    });

    // Import JSON file
    importInput?.addEventListener('change', (e: Event) => {
      const target = e.target as HTMLInputElement | null;
      const file = target?.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result;
        if (typeof content === 'string') {
          const success = store.importData(content);
          if (success) {
            modal?.classList.add('hidden');
            location.reload(); // Clean state refresh
          }
        }
      };
      reader.readAsText(file);
    });

    // Factory Reset
    resetBtn?.addEventListener('click', () => {
      if (confirm('ATENÇÃO: Isso apagará todas as alterações locais e restaurará a ficha e missões iniciais. Deseja continuar?')) {
        store.resetToDefaults();
        modal?.classList.add('hidden');
        location.reload();
      }
    });
  }

  setupPixDonation() {
    const copyBtn = document.getElementById('btn-copy-pix');
    const btnText = document.getElementById('btn-copy-pix-text');
    if (!copyBtn) return;

    const PIX_KEY = '05700690764';

    copyBtn.addEventListener('click', async () => {
      sound.playClick();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(PIX_KEY);
        } else {
          // Fallback nativo com input temporário
          const tempInput = document.createElement('input');
          tempInput.value = PIX_KEY;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        sound.playQuestComplete();
        showToast('Chave PIX copiada com sucesso! Muito obrigado pelo apoio.', 'success');

        if (btnText) {
          const original = btnText.textContent;
          btnText.textContent = '✅ Chave Copiada com Sucesso!';
          copyBtn.classList.add('from-emerald-600', 'to-emerald-500', 'text-white');
          setTimeout(() => {
            btnText.textContent = original;
            copyBtn.classList.remove('from-emerald-600', 'to-emerald-500', 'text-white');
          }, 3000);
        }
      } catch (err) {
        showToast(`Chave PIX: ${PIX_KEY}`, 'info');
      }
    });
  }

  setupCommandPalette(): void {
    const paletteModal = document.getElementById('modal-command-palette');
    const paletteInput = document.getElementById('command-palette-input') as HTMLInputElement | null;
    const openBtn = document.getElementById('btn-open-palette');
    const openBtnMobile = document.getElementById('btn-open-palette-mobile');

    const openPalette = () => {
      paletteModal?.classList.remove('hidden');
      paletteInput?.focus();
      this.isSearchOpen = true;
      this.searchPalette(paletteInput?.value || '');
      sound.playClick();
    };

    const closePalette = () => {
      paletteModal?.classList.add('hidden');
      this.isSearchOpen = false;
    };

    openBtn?.addEventListener('click', openPalette);
    openBtnMobile?.addEventListener('click', openPalette);
    document.getElementById('btn-close-palette')?.addEventListener('click', closePalette);
    paletteModal?.addEventListener('click', (e) => {
      if (e.target === paletteModal) closePalette();
    });

    // Global shortcut Ctrl+K or Cmd+K
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (this.isSearchOpen) closePalette();
        else openPalette();
      } else if (e.key === 'Escape' && this.isSearchOpen) {
        closePalette();
      }
    });

    paletteInput?.addEventListener('input', (e: Event) => {
      const target = e.target as HTMLInputElement | null;
      this.searchPalette(target?.value || '');
    });
  }

  searchPalette(query: string): void {
    const resultsContainer = document.getElementById('command-palette-results');
    if (!resultsContainer) return;

    const q = query.trim().toLowerCase();
    const results: PaletteResult[] = [];

    // Quick Action shortcuts
    if (!q || 'rolar d20 dados'.includes(q)) {
      results.push({
        title: 'Rolar d20 na Torre de Dados 3D',
        type: 'Ação Tática',
        icon: '🎲',
        action: () => {
          this.switchTab('dice');
          (dice as unknown as { rollSingleDie: (sides: number, label?: string | null) => void }).rollSingleDie(20, 'Comando Rápido');
        }
      });
    }

    if (!q || 'livros triade srd regras jogador mestre'.includes(q)) {
      results.push({
        title: 'Abrir Tríade de Livros D&D (SRD 5.1)',
        type: 'Biblioteca Arcana',
        icon: '📚',
        action: () => {
          this.switchTab('books');
        }
      });
    }

    if (!q || 'vault midias fotos musicas trilhas download'.includes(q)) {
      results.push({
        title: 'Abrir Vault de Mídias & Jukebox',
        type: 'Galeria & Áudio',
        icon: '💎',
        action: () => {
          this.switchTab('vault');
        }
      });
    }

    if (!q || 'atacar combate iniciativa alvo dano ca'.includes(q)) {
      results.push({
        title: 'Rastreador de Combate & Ataque vs CA',
        type: 'Combate Tático (SRD 5.1)',
        icon: '⚔️',
        action: () => {
          this.switchTab('combat');
        }
      });
    }

    if (!q || 'como jogar regras oficiais d&d d20 atributos'.includes(q)) {
      results.push({
        title: 'Como Jogar D&D: O Guia Oficial Passo a Passo',
        type: 'Guia de Regras',
        icon: '📖',
        action: () => {
          this.switchTab('rules-guide');
        }
      });
    }

    if (!q || 'manual batalha tutorial combate simulador'.includes(q)) {
      results.push({
        title: 'Manual Tático: Como Usar o Rastreador de Batalha',
        type: 'Tutorial Tático',
        icon: '⚔️',
        action: () => {
          this.switchTab('battle-tutorial');
        }
      });
    }

    if (!q || 'inventario equipar armadura ca escudo espada'.includes(q)) {
      results.push({
        title: 'Gerenciar Inventário & CA Reativa',
        type: 'Equipamento D&D 5e',
        icon: '🛡️',
        action: () => {
          this.switchTab('character');
        }
      });
    }

    if (!q || 'gerador fichas personagem criar d&d 5e point buy wizard'.includes(q)) {
      results.push({
        title: 'Gerador de Fichas D&D 5e (Passo a Passo)',
        type: 'Criação de Personagens',
        icon: '🎲',
        action: () => {
          this.switchTab('chargen');
        }
      });
    }

    if (!q || 'gerador mapas masmorra dungeon scrawl aventura grid desenhar'.includes(q)) {
      results.push({
        title: 'Gerador de Mapas de Masmorra (Estilo DungeonScrawl)',
        type: 'Cartografia Tática',
        icon: '🗺️',
        action: () => {
          this.switchTab('mapgen');
        }
      });
    }

    // Search in Compendium data
    const compData = (compendium as unknown as { data: { monsters?: any[]; spells?: any[] } }).data;
    (compData?.monsters || []).forEach((m: any) => {
      if (!q || m.name.toLowerCase().includes(q) || m.type.toLowerCase().includes(q)) {
        results.push({
          title: m.name,
          type: `Bestiário (ND ${m.cr})`,
          icon: '🐉',
          action: () => {
            this.switchTab('compendium');
            (compendium as any).openMonsterModal(m);
          }
        });
      }
    });

    (compData?.spells || []).forEach((s: any) => {
      if (!q || s.name.toLowerCase().includes(q) || s.school.toLowerCase().includes(q)) {
        results.push({
          title: s.name,
          type: `Magia (${s.level === 0 ? 'Truque' : `${s.level}º Círculo`})`,
          icon: '🔮',
          action: () => {
            this.switchTab('compendium');
            (compendium as any).openSpellModal(s);
          }
        });
      }
    });

    // Search in Quests
    const questsList = store.getState().quests || [];
    questsList.forEach(qst => {
      if (!q || qst.title.toLowerCase().includes(q) || qst.description.toLowerCase().includes(q)) {
        results.push({
          title: qst.title,
          type: `Missão (${qst.category})`,
          icon: '🗺️',
          action: () => {
            this.switchTab('quests');
          }
        });
      }
    });

    // Render results
    if (results.length === 0) {
      resultsContainer.innerHTML = `
        <div class="text-center py-8 text-slate-500 text-xs">
          Nenhum comando ou registro encontrado para "${escapeHtml(query)}".
        </div>
      `;
      return;
    }

    resultsContainer.innerHTML = results.slice(0, 10).map((res, idx) => `
      <div 
        data-palette-idx="${idx}" 
        class="palette-item p-3 rounded-lg bg-slate-900/80 hover:bg-amber-500/20 border border-slate-800 hover:border-amber-500/50 cursor-pointer flex items-center justify-between transition-all">
        <div class="flex items-center gap-3">
          <span class="text-lg">${res.icon}</span>
          <div>
            <div class="text-xs font-bold text-slate-200">${escapeHtml(res.title)}</div>
            <div class="text-[10px] text-slate-400">${escapeHtml(res.type)}</div>
          </div>
        </div>
        <span class="text-[10px] text-slate-500 uppercase font-mono">Executar ↵</span>
      </div>
    `).join('');

    // Bind click actions
    resultsContainer.querySelectorAll<HTMLElement>('.palette-item').forEach(item => {
      item.addEventListener('click', () => {
        const idx = parseInt(item.dataset.paletteIdx || '-1', 10);
        const actionItem = results[idx];
        if (actionItem?.action) {
          actionItem.action();
          document.getElementById('modal-command-palette')?.classList.add('hidden');
          this.isSearchOpen = false;
        }
      });
    });
  }

  setupServiceWorker(): void {
    // Workbox PWA service worker is injected automatically by vite-plugin-pwa (autoUpdate)
    window.addEventListener('online', () => this.updateOnlineStatus());
    window.addEventListener('offline', () => this.updateOnlineStatus());
  }

  updateOnlineStatus() {
    const badge = document.getElementById('offline-status-badge');
    if (!badge) return;

    if (navigator.onLine) {
      badge.innerHTML = `
        <span class="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50 animate-pulse"></span>
        <span class="hidden sm:inline">Local-First (Online)</span>
      `;
      badge.className = 'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-950/60 text-emerald-300 border border-emerald-500/40';
    } else {
      badge.innerHTML = `
        <span class="w-2 h-2 rounded-full bg-amber-400"></span>
        <span>100% Offline (Cache Ativo)</span>
      `;
      badge.className = 'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-950/80 text-amber-300 border border-amber-500/60';
      showToast('Operando em modo 100% Offline via Cache & LocalStorage.', 'info');
    }
  }
}

// Bootstrap on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  const app = new ArcaneLoreApp();
  app.init();
});
