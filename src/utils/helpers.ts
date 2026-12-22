/**
 * ARCANE LORE - UTILITY & PROCEDURAL AUDIO HELPERS
 * Pure native Web APIs: Web Audio API synth, Math, Formatters, Toasts
 */

// ============================================================================
// PROCEDURAL AUDIO SYNTHESIZER (No external MP3 files needed!)
// ============================================================================
class ArcaneAudioEngine {
  ctx: AudioContext | null;
  isMuted: boolean;

  constructor() {
    this.ctx = null;
    this.isMuted = false;
  }

  _initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMuted(muted: boolean) {
    this.isMuted = !!muted;
  }

  playDiceRoll() {
    if (this.isMuted) return;
    this._initContext();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const count = 4; // number of clatters

    for (let i = 0; i < count; i++) {
      const t = now + i * 0.08 + (Math.random() * 0.03);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'triangle';
      const baseFreq = 180 + Math.random() * 220;
      osc.frequency.setValueAtTime(baseFreq, t);
      osc.frequency.exponentialRampToValueAtTime(60, t + 0.05);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(baseFreq * 1.5, t);

      gain.gain.setValueAtTime(0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 0.06);
    }
  }

  playCriticalHit() {
    if (this.isMuted) return;
    this._initContext();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    // Radiant golden major triad arpeggio: C5, E5, G5, C6
    const notes = [523.25, 659.25, 783.99, 1046.50];

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.25, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 0.6);
    });
  }

  playFumble() {
    if (this.isMuted) return;
    this._initContext();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    // Dark ominous minor descent
    const notes = [164.81, 155.56, 110.00];

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.12;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 0.45);
    });
  }

  playTurnChime() {
    if (this.isMuted) return;
    this._initContext();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.2);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.35);
  }

  playQuestComplete() {
    if (this.isMuted) return;
    this._initContext();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    // Victory fanfare notes: G4, C5, E5, G5
    const notes = [392.00, 523.25, 659.25, 783.99];

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.11;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.22, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 0.55);
    });
  }

  playLevelUp() {
    this.playQuestComplete();
  }

  playClick() {
    if (this.isMuted) return;
    this._initContext();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.03);
  }
}

export const sound = new ArcaneAudioEngine();

// ============================================================================
// D&D 5E RULES & MATH
// ============================================================================

export function calculateModifierNum(score: number | string | undefined | null): number {
  const val = Number.parseInt(String(score ?? 10), 10);
  const safeVal = Number.isNaN(val) ? 10 : val;
  return Math.floor((safeVal - 10) / 2);
}

export function calculateModifier(score: number | string | undefined | null): string {
  const mod = calculateModifierNum(score);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

export function calculateProficiency(level: number | string | undefined | null): number {
  const lvl = Number.parseInt(String(level ?? 1), 10);
  const safeLvl = Number.isNaN(lvl) ? 1 : lvl;
  return Math.floor((safeLvl - 1) / 4) + 2;
}

export interface ParsedDiceFormula {
  count: number;
  sides: number;
  modifier: number;
}

export function parseDiceFormula(formula: string): ParsedDiceFormula | null {
  // Matches e.g. "2d6+4", "1d20-2", "d10", "3d8"
  const clean = String(formula || '').replace(/\s+/g, '').toLowerCase();
  const match = clean.match(/^(\d*)d(\d+)([+-]\d+)?$/);
  if (!match) return null;

  return {
    count: match[1] ? parseInt(match[1], 10) : 1,
    sides: parseInt(match[2], 10),
    modifier: match[3] ? parseInt(match[3], 10) : 0
  };
}

// ============================================================================
// TOAST NOTIFICATIONS
// ============================================================================

export function showToast(message: string, type = 'info', duration = 3500): void {
  if (typeof document === 'undefined') return;
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'arcane-toast flex items-center p-3 rounded-lg border text-sm shadow-xl font-medium';

  let borderBg = 'bg-slate-900/95 border-amber-500/40 text-amber-200';
  let icon = '✨';

  if (type === 'success') {
    borderBg = 'bg-emerald-950/95 border-emerald-500/50 text-emerald-200';
    icon = '⚔️';
  } else if (type === 'danger' || type === 'critical') {
    borderBg = 'bg-red-950/95 border-red-500/50 text-red-200';
    icon = '💀';
  } else if (type === 'warning') {
    borderBg = 'bg-amber-950/95 border-amber-500/50 text-amber-200';
    icon = '⚠️';
  }

  toast.className += ` ${borderBg}`;
  toast.innerHTML = `
    <span class="mr-2 text-base">${icon}</span>
    <div class="flex-1">${escapeHtml(message)}</div>
    <button class="ml-2 text-slate-400 hover:text-white">&times;</button>
  `;

  const closeBtn = toast.querySelector('button');
  closeBtn?.addEventListener('click', () => {
    toast.remove();
  });

  container.appendChild(toast);

  setTimeout(() => {
    if (toast.parentElement) {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }
  }, duration);
}

// ============================================================================
// GENERAL UTILITIES
// ============================================================================

export function generateId(prefix = 'arcane'): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function escapeHtml(str: unknown): string {
  if (typeof str !== 'string') return String(str ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function debounce<T extends (...args: any[]) => void>(func: T, wait = 250): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | undefined;
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      if (timeout) clearTimeout(timeout);
      func(...args);
    };
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
