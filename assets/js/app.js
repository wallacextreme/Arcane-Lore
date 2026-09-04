/**
 * ARCANE LORE & CODEX NEXUS - MAIN APPLICATION ORCHESTRATOR
 * Router, Command Palette (Ctrl+K), Audio, Local-First Backup, PWA Service Worker
 */

import { store } from './store.js';
import { sound, showToast, escapeHtml } from './utils/helpers.js';
import { dice } from './modules/dice.js';
import { character } from './modules/character.js';
import { quests } from './modules/quests.js';
import { initiative } from './modules/initiative.js';
import { compendium } from './modules/compendium.js?v=6';
import { auth } from './modules/auth.js?v=6';
import { vault } from './modules/vault.js?v=6';
import { books } from './modules/books.js?v=6';
import { inventory } from './modules/inventory.js?v=6';
import { combatEngine } from './modules/combat-engine.js?v=6';
import { guides } from './modules/guides.js?v=6';

class ArcaneLoreApp {
  constructor() {
    this.activeTab = 'character';
    this.isSearchOpen = false;
  }

  async init() {
    console.log('⚡ Arcane Lore: Inicializando Codex, Tríade SRD, Guias & Vault...');

    // Load saved settings
    const state = store.getState();
    this.activeTab = state.settings?.activeTab || 'character';
    sound.setMuted(!!state.settings?.soundMuted);

    // Initialize all modules (core + new expansion)
    await compendium.init('compendium-view');
    await books.init('books-view');
    await vault.init('vault-view');
    dice.init('dice-view');
    character.init('character-view');
    quests.init('quests-view');
    initiative.init('combat-view');
    guides.init('rules-guide-view', 'battle-tutorial-view');
    auth.initModal('modal-auth', 'btn-user-profile');
    if (typeof auth.initHeroPortal === 'function') {
      auth.initHeroPortal('hero-auth-portal');
    }

    // Setup global features
    this.setupNavigation();
    this.setupCommandPalette();
    this.setupAudioToggle();
    this.setupBackupModal();
    this.setupQuickDiceDock();
    this.setupPixDonation();
    this.setupServiceWorker();
    this.updateOnlineStatus();

    // Switch to active tab
    this.switchTab(this.activeTab, false);

    console.log('✨ Arcane Lore: Pronto e operando local-first com Tríade, Guias e Vault.');
  }

  setupNavigation() {
    const tabButtons = document.querySelectorAll('.nav-tab-btn');
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const tabId = btn.dataset.tab;
        this.switchTab(tabId);
        sound.playClick();
      });
    });
  }

  switchTab(tabId, playSound = true) {
    this.activeTab = tabId;

    // Toggle tab buttons visual
    document.querySelectorAll('.nav-tab-btn').forEach(btn => {
      if (btn.dataset.tab === tabId) {
        btn.classList.add('nav-tab-active', 'border-amber-500', 'text-amber-400');
        btn.classList.remove('border-transparent', 'text-slate-400');
      } else {
        btn.classList.remove('nav-tab-active', 'border-amber-500', 'text-amber-400');
        btn.classList.add('border-transparent', 'text-slate-400');
      }
    });

    // Toggle view containers
    const views = [
      'character-view',
      'compendium-view',
      'books-view',
      'vault-view',
      'quests-view',
      'combat-view',
      'rules-guide-view',
      'battle-tutorial-view',
      'dice-view'
    ];
    views.forEach(v => {
      const el = document.getElementById(v);
      if (el) {
        if (v === `${tabId}-view`) {
          el.classList.remove('hidden');
        } else {
          el.classList.add('hidden');
        }
      }
    });

    store.updateSettings({ activeTab: tabId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  setupAudioToggle() {
    const audioBtn = document.getElementById('btn-toggle-sound');
    if (!audioBtn) return;

    const updateBtn = (muted) => {
      audioBtn.innerHTML = muted ? '🔇 <span class="hidden sm:inline">Mudo</span>' : '🔊 <span class="hidden sm:inline">Áudio Ativo</span>';
      audioBtn.className = `px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all ${muted ? 'bg-slate-900 border-slate-700 text-slate-400' : 'bg-amber-950/40 border-amber-500/40 text-amber-300 shadow'}`;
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
    importInput?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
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

  setupQuickDiceDock() {
    // Quick Floating Dice Buttons
    document.querySelectorAll('.dock-dice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sides = parseInt(btn.dataset.quickDie, 10);
        dice.rollSingleDie(sides, `Rolagem Rápida (d${sides})`);
        showToast(`Rolou d${sides}!`, 'info');
      });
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

  setupCommandPalette() {
    const paletteModal = document.getElementById('modal-command-palette');
    const paletteInput = document.getElementById('command-palette-input');
    const paletteResults = document.getElementById('command-palette-results');
    const openBtn = document.getElementById('btn-open-palette');

    const openPalette = () => {
      paletteModal?.classList.remove('hidden');
      paletteInput?.focus();
      this.isSearchOpen = true;
      this.searchPalette('');
      sound.playClick();
    };

    const closePalette = () => {
      paletteModal?.classList.add('hidden');
      this.isSearchOpen = false;
    };

    openBtn?.addEventListener('click', openPalette);
    document.getElementById('btn-close-palette')?.addEventListener('click', closePalette);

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

    paletteInput?.addEventListener('input', (e) => {
      this.searchPalette(e.target.value);
    });
  }

  searchPalette(query) {
    const resultsContainer = document.getElementById('command-palette-results');
    if (!resultsContainer) return;

    const q = query.trim().toLowerCase();
    const results = [];

    // Quick Action shortcuts
    if (!q || 'rolar d20 dados'.includes(q)) {
      results.push({
        title: 'Rolar d20 na Torre de Dados',
        type: 'Ação Tática',
        icon: '🎲',
        action: () => {
          this.switchTab('dice');
          dice.rollSingleDie(20, 'Comando Rápido');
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

    // Search in Compendium data
    const compData = compendium.data;
    (compData.monsters || []).forEach(m => {
      if (!q || m.name.toLowerCase().includes(q) || m.type.toLowerCase().includes(q)) {
        results.push({
          title: m.name,
          type: `Bestiário (ND ${m.cr})`,
          icon: '🐉',
          action: () => {
            this.switchTab('compendium');
            compendium.openMonsterModal(m);
          }
        });
      }
    });

    (compData.spells || []).forEach(s => {
      if (!q || s.name.toLowerCase().includes(q) || s.school.toLowerCase().includes(q)) {
        results.push({
          title: s.name,
          type: `Magia (${s.level === 0 ? 'Truque' : `${s.level}º Círculo`})`,
          icon: '🔮',
          action: () => {
            this.switchTab('compendium');
            compendium.openSpellModal(s);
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
    resultsContainer.querySelectorAll('.palette-item').forEach(item => {
      item.addEventListener('click', () => {
        const idx = parseInt(item.dataset.paletteIdx, 10);
        const actionItem = results[idx];
        if (actionItem?.action) {
          actionItem.action();
          document.getElementById('modal-command-palette')?.classList.add('hidden');
          this.isSearchOpen = false;
        }
      });
    });
  }

  setupServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
          .then(reg => console.log('🛡️ Service Worker registrado com escopo:', reg.scope))
          .catch(err => console.warn('Aviso: Falha ao registrar Service Worker:', err));
      });
    }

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
