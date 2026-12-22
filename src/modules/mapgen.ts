/**
 * ARCANE LORE - DUNGEON & ADVENTURE MAP GENERATOR (MAPGEN)
 * Inspired by DungeonScrawl / classic tabletop cartography
 * Canvas-based tactical grid editor with Auto-Walls, Doors, Stairs, Props,
 * Presets, High-Res PNG Download & Direct Print-to-Paper
 */

import { sound, escapeHtml, showToast, generateId } from '../utils/helpers';

// Visual rendering themes
export const MAP_THEMES = {
  print: {
    id: 'print',
    name: '🖨️ Modo Impressão (Fundo Branco & Tinta Preta)',
    bg: '#ffffff',
    floor: '#ffffff',
    grid: '#d1d5db',
    wall: '#111827',
    wallWidth: 4,
    hatch: '#4b5563',
    prop: '#1f2937',
    text: '#111827'
  },
  parchment: {
    id: 'parchment',
    name: '📜 Pergaminho Antigo (Old Sepia)',
    bg: '#ede3cb',
    floor: '#f7f2e4',
    grid: '#dfcfb1',
    wall: '#3c2415',
    wallWidth: 4,
    hatch: '#7a5230',
    prop: '#4a2c11',
    text: '#2c1808'
  },
  dark: {
    id: 'dark',
    name: '🌑 Masmorra Arcana (Dark Slate & Âmbar)',
    bg: '#080a0f',
    floor: '#121520',
    grid: '#22283a',
    wall: '#f59e0b',
    wallWidth: 3,
    hatch: '#3b2f15',
    prop: '#fbbf24',
    text: '#f8fafc'
  },
  blueprint: {
    id: 'blueprint',
    name: '📐 Blueprint Tático (Architectural Blue)',
    bg: '#071526',
    floor: '#0d233e',
    grid: '#1a3d66',
    wall: '#38bdf8',
    wallWidth: 3,
    hatch: '#0e4174',
    prop: '#7dd3fc',
    text: '#f0f9ff'
  }
};

class MapGeneratorModule {
  container: HTMLElement | null = null;
  canvas: HTMLCanvasElement | null = null;
  ctx: CanvasRenderingContext2D | null = null;
  cols = 36;
  rows = 26;
  cellSize = 28;
  scale = 1.0;
  offsetX = 20;
  offsetY = 20;
  isPanning = false;
  panStartX = 0;
  panStartY = 0;
  activeTool = 'paint';
  currentTheme = 'print';
  showGrid = true;
  isDrawing = false;
  boxStart: { c: number; r: number } | null = null;
  grid: Uint8Array[] = [];
  doors: any[] = [];
  stairs: any[] = [];
  props: any[] = [];
  labels: any[] = [];
  history: any[] = [];
  historyIndex = -1;

  constructor() {
    this.container = null;
    this.canvas = null;
    this.ctx = null;

    // Grid Dimensions
    this.cols = 36;
    this.rows = 26;
    this.cellSize = 28;

    // Editor Camera
    this.scale = 1.0;
    this.offsetX = 20;
    this.offsetY = 20;
    this.isPanning = false;
    this.panStartX = 0;
    this.panStartY = 0;

    // Active Tool
    this.activeTool = 'paint'; // 'paint' | 'box' | 'erase' | 'door' | 'stairs' | 'chest' | 'pillar' | 'label' | 'pan'
    this.currentTheme = 'print'; // default print-friendly as requested for printing!
    this.showGrid = true;
    this.isDrawing = false;
    this.boxStart = null;

    // Map Data Layers
    // 0 = void/rock, 1 = walkable floor
    this.grid = this.createEmptyGrid();
    this.doors = []; // { c, r, orientation: 'h'|'v' }
    this.stairs = []; // { c, r, dir: 'up'|'down' }
    this.props = []; // { c, r, type: 'chest'|'pillar'|'altar'|'torch' }
    this.labels = []; // { c, r, text: '1' }

    // History for Undo / Redo
    this.history = [];
    this.historyIndex = -1;
  }

  createEmptyGrid() {
    const g = [];
    for (let r = 0; r < this.rows; r++) {
      g[r] = new Uint8Array(this.cols);
    }
    return g;
  }

  cloneGrid(src) {
    const g = [];
    for (let r = 0; r < src.length; r++) {
      g[r] = new Uint8Array(src[r]);
    }
    return g;
  }

  saveHistorySnapshot() {
    // Keep max 25 snapshots
    if (this.historyIndex < this.history.length - 1) {
      this.history = this.history.slice(0, this.historyIndex + 1);
    }
    this.history.push({
      grid: this.cloneGrid(this.grid),
      doors: JSON.parse(JSON.stringify(this.doors)),
      stairs: JSON.parse(JSON.stringify(this.stairs)),
      props: JSON.parse(JSON.stringify(this.props)),
      labels: JSON.parse(JSON.stringify(this.labels))
    });
    if (this.history.length > 25) this.history.shift();
    this.historyIndex = this.history.length - 1;
  }

  undo() {
    if (this.historyIndex > 0) {
      this.historyIndex--;
      const snap = this.history[this.historyIndex];
      this.grid = this.cloneGrid(snap.grid);
      this.doors = JSON.parse(JSON.stringify(snap.doors));
      this.stairs = JSON.parse(JSON.stringify(snap.stairs));
      this.props = JSON.parse(JSON.stringify(snap.props));
      this.labels = JSON.parse(JSON.stringify(snap.labels));
      sound.playClick();
      this.draw();
      showToast('Desfazer (Undo)', 'info');
    }
  }

  redo() {
    if (this.historyIndex < this.history.length - 1) {
      this.historyIndex++;
      const snap = this.history[this.historyIndex];
      this.grid = this.cloneGrid(snap.grid);
      this.doors = JSON.parse(JSON.stringify(snap.doors));
      this.stairs = JSON.parse(JSON.stringify(snap.stairs));
      this.props = JSON.parse(JSON.stringify(snap.props));
      this.labels = JSON.parse(JSON.stringify(snap.labels));
      sound.playClick();
      this.draw();
      showToast('Refazer (Redo)', 'info');
    }
  }

  init(containerId = 'mapgen-view') {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.render();
    this.initCanvas();
    this.loadDungeonPreset('starter');
  }

  render() {
    this.container.innerHTML = `
      <div class="space-y-4 max-w-7xl mx-auto">
        
        <!-- Top Toolbar Header -->
        <div class="arcane-panel p-4 rounded-2xl border border-amber-500/30 shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          
          <!-- Identity & Preset Quick Launcher -->
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-700 flex items-center justify-center text-xl shadow border border-emerald-400">
              🗺️
            </div>
            <div>
              <h2 class="text-base sm:text-lg font-black font-arcane text-slate-100 flex items-center gap-2">
                <span>Gerador de Mapas de Aventura</span>
                <span class="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40 font-mono">
                  Estilo DungeonScrawl
                </span>
              </h2>
              <p class="text-[11px] text-slate-400">
                Pinte salas, auto-gere paredes táticas e exporte em alta resolução para imprimir ou VTT.
              </p>
            </div>
          </div>

          <!-- Presets & Actions -->
          <div class="flex flex-wrap items-center gap-2">
            
            <!-- Preset Selector -->
            <select 
              id="mapgen-select-preset" 
              class="bg-slate-900 border border-slate-700 text-xs text-amber-300 font-bold rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-500">
              <option value="starter">🏰 Preset: Masmorra de Entrada</option>
              <option value="tavern">🍻 Preset: Taverna do Aventureiro</option>
              <option value="crypt">⚰️ Preset: Catacumbas Antigas</option>
              <option value="empty">⬜ Limpar (Mapa Vazio)</option>
            </select>

            <!-- Theme Selector -->
            <select 
              id="mapgen-select-theme" 
              class="bg-slate-900 border border-slate-700 text-xs text-slate-200 font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-500">
              <option value="print" selected>🖨️ Impressão (Fundo Branco)</option>
              <option value="parchment">📜 Pergaminho Sepia</option>
              <option value="dark">🌑 Masmorra Dark Slate</option>
              <option value="blueprint">📐 Blueprint Azul</option>
            </select>

            <!-- Download PNG Button -->
            <button 
              id="btn-mapgen-download-png" 
              class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 text-xs font-bold transition-all flex items-center gap-1.5 shadow">
              <span>📥</span> Baixar PNG
            </button>

            <!-- Print Direct Button -->
            <button 
              id="btn-mapgen-print" 
              class="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-slate-100 text-xs font-bold transition-all flex items-center gap-1.5 shadow">
              <span>🖨️</span> Imprimir
            </button>
          </div>
        </div>

        <!-- Editor Workplace (Toolbox + Canvas Stage) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
          
          <!-- Left Tool Palette Sidebar -->
          <div class="lg:col-span-2 arcane-panel p-3 rounded-xl border border-slate-800 space-y-3 text-xs">
            <span class="text-[10px] uppercase font-bold text-amber-400 tracking-wider block border-b border-slate-800 pb-1">
              Ferramentas de Desenho
            </span>

            <div class="grid grid-cols-2 lg:grid-cols-1 gap-1.5" id="mapgen-tools-container">
              <button data-tool="paint" class="map-tool-btn w-full px-2.5 py-2 rounded-lg border text-left font-semibold flex items-center gap-2 transition-all bg-amber-500/20 border-amber-500 text-amber-300">
                <span>🖌️</span> Pintar Sala
              </button>

              <button data-tool="box" class="map-tool-btn w-full px-2.5 py-2 rounded-lg border text-left font-semibold flex items-center gap-2 transition-all bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600">
                <span>🔲</span> Sala Retangular
              </button>

              <button data-tool="erase" class="map-tool-btn w-full px-2.5 py-2 rounded-lg border text-left font-semibold flex items-center gap-2 transition-all bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600">
                <span>🧽</span> Borracha (Apagar)
              </button>

              <button data-tool="door" class="map-tool-btn w-full px-2.5 py-2 rounded-lg border text-left font-semibold flex items-center gap-2 transition-all bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600">
                <span>🚪</span> Porta
              </button>

              <button data-tool="stairs" class="map-tool-btn w-full px-2.5 py-2 rounded-lg border text-left font-semibold flex items-center gap-2 transition-all bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600">
                <span>🪜</span> Escada
              </button>

              <button data-tool="chest" class="map-tool-btn w-full px-2.5 py-2 rounded-lg border text-left font-semibold flex items-center gap-2 transition-all bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600">
                <span>🏺</span> Baú / Tesouro
              </button>

              <button data-tool="pillar" class="map-tool-btn w-full px-2.5 py-2 rounded-lg border text-left font-semibold flex items-center gap-2 transition-all bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600">
                <span>🏛️</span> Coluna / Pilar
              </button>

              <button data-tool="label" class="map-tool-btn w-full px-2.5 py-2 rounded-lg border text-left font-semibold flex items-center gap-2 transition-all bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600">
                <span>🏷️</span> Rótulo / Número
              </button>

              <button data-tool="pan" class="map-tool-btn w-full px-2.5 py-2 rounded-lg border text-left font-semibold flex items-center gap-2 transition-all bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600">
                <span>✋</span> Mover Câmera (Pan)
              </button>
            </div>

            <!-- Canvas Controls -->
            <div class="pt-2 border-t border-slate-800 space-y-1.5">
              <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Visualização</span>

              <div class="flex items-center gap-1">
                <button id="btn-mapgen-zoom-in" class="flex-1 py-1 rounded bg-slate-900 border border-slate-700 hover:border-amber-500 text-xs font-bold text-slate-200">🔍 +</button>
                <button id="btn-mapgen-zoom-reset" class="flex-1 py-1 rounded bg-slate-900 border border-slate-700 hover:border-amber-500 text-[10px] font-mono text-slate-200">100%</button>
                <button id="btn-mapgen-zoom-out" class="flex-1 py-1 rounded bg-slate-900 border border-slate-700 hover:border-amber-500 text-xs font-bold text-slate-200">🔍 -</button>
              </div>

              <div class="flex items-center gap-1 pt-1">
                <button id="btn-mapgen-undo" class="flex-1 py-1 rounded bg-slate-900 border border-slate-700 hover:border-amber-500 text-xs text-slate-300" title="Desfazer">↩️ Undo</button>
                <button id="btn-mapgen-redo" class="flex-1 py-1 rounded bg-slate-900 border border-slate-700 hover:border-amber-500 text-xs text-slate-300" title="Refazer">↪️ Redo</button>
              </div>

              <label class="flex items-center gap-2 text-[11px] text-slate-400 pt-2 cursor-pointer">
                <input type="checkbox" id="mapgen-toggle-grid" checked class="rounded bg-slate-900 border-slate-700 text-amber-500 focus:ring-0" />
                <span>Exibir Linhas do Grid</span>
              </label>
            </div>

            <!-- Storage & Memory -->
            <div class="pt-2 border-t border-slate-800 space-y-1.5">
              <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Memória Local</span>
              <button id="btn-mapgen-save-local" class="w-full py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-emerald-300 flex items-center justify-center gap-1">
                <span>💾</span> Salvar no Navegador
              </button>
              <button id="btn-mapgen-load-local" class="w-full py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-slate-300 flex items-center justify-center gap-1">
                <span>📂</span> Carregar Salvo
              </button>
            </div>
          </div>

          <!-- Main Interactive Canvas Viewport -->
          <div class="lg:col-span-10 arcane-panel p-2 rounded-2xl border border-amber-500/20 shadow-inner bg-slate-950 overflow-hidden relative">
            <div id="map-canvas-wrapper" class="w-full h-[620px] overflow-hidden relative cursor-crosshair flex items-center justify-center bg-slate-950">
              <canvas id="mapgen-canvas" class="border border-slate-800 shadow-2xl transition-transform duration-75"></canvas>
            </div>

            <!-- Bottom Floating Status Bar -->
            <div class="flex items-center justify-between px-3 py-1.5 text-[11px] text-slate-400 border-t border-slate-800/80 bg-slate-950/80 mt-1">
              <div class="flex items-center gap-3">
                <span id="mapgen-coord-indicator">Grid: 0, 0</span>
                <span>•</span>
                <span>Tamanho: <strong class="text-slate-200">36 × 26 células (5 pés/célula)</strong></span>
              </div>
              <div class="flex items-center gap-2">
                <span>Dica: Segure <strong>Espaço</strong> ou use o <strong>Botão do Meio</strong> para mover o mapa.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    `;

    this.bindEvents();
  }

  initCanvas() {
    this.canvas = document.getElementById('mapgen-canvas') as HTMLCanvasElement | null;
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.canvas.width = this.cols * this.cellSize;
    this.canvas.height = this.rows * this.cellSize;

    this.setupCanvasEvents();
    this.draw();
  }

  setupCanvasEvents() {
    if (!this.canvas) return;
    const canvas = this.canvas;
    canvas.style.touchAction = 'none';

    const getGridPos = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / Math.max(rect.width, 1);
      const scaleY = canvas.height / Math.max(rect.height, 1);

      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      const canvasX = clientX * scaleX;
      const canvasY = clientY * scaleY;

      const c = Math.floor(canvasX / this.cellSize);
      const r = Math.floor(canvasY / this.cellSize);

      return { c: Math.max(0, Math.min(this.cols - 1, c)), r: Math.max(0, Math.min(this.rows - 1, r)) };
    };

    // Unified Pointer Events (Mouse + Touch + Stylus)
    canvas.addEventListener('pointerdown', (e: PointerEvent) => {
      if (e.button === 1 || this.activeTool === 'pan' || e.shiftKey) {
        this.isPanning = true;
        this.panStartX = e.clientX;
        this.panStartY = e.clientY;
        canvas.setPointerCapture?.(e.pointerId);
        return;
      }

      this.isDrawing = true;
      canvas.setPointerCapture?.(e.pointerId);
      const pos = getGridPos(e);

      if (this.activeTool === 'box') {
        this.boxStart = pos;
      } else {
        this.applyTool(pos.c, pos.r);
      }
    });

    canvas.addEventListener('pointermove', (e: PointerEvent) => {
      if (this.isPanning) {
        const dx = e.clientX - this.panStartX;
        const dy = e.clientY - this.panStartY;
        this.offsetX += dx;
        this.offsetY += dy;
        this.panStartX = e.clientX;
        this.panStartY = e.clientY;
        this.updateCanvasTransform();
        return;
      }

      if (!this.isDrawing) {
        const coordIndicator = document.getElementById('mapgen-coord-indicator');
        if (coordIndicator) {
          const pos = getGridPos(e);
          coordIndicator.textContent = `Grid: Col ${pos.c + 1}, Lin ${pos.r + 1}`;
        }
        return;
      }

      const pos = getGridPos(e);
      if (this.activeTool === 'paint' || this.activeTool === 'erase') {
        this.applyTool(pos.c, pos.r);
      } else if (this.activeTool === 'box') {
        this.draw();
        this.drawBoxPreview(this.boxStart, pos);
      }
    });

    const finishPointer = (e: PointerEvent) => {
      if (canvas.hasPointerCapture?.(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      if (this.isPanning) {
        this.isPanning = false;
      }
      if (this.isDrawing) {
        this.isDrawing = false;
        if (this.activeTool === 'box' && this.boxStart) {
          const pos = getGridPos(e);
          this.applyBox(this.boxStart, pos);
          this.boxStart = null;
        }
        this.saveHistorySnapshot();
        this.draw();
      }
    };

    canvas.addEventListener('pointerup', finishPointer);
    canvas.addEventListener('pointercancel', finishPointer);

    // Zoom on Wheel
    canvas.parentElement?.addEventListener('wheel', (e) => {
      e.preventDefault();
      const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
      this.scale = Math.max(0.4, Math.min(2.5, this.scale * zoomFactor));
      this.updateCanvasTransform();
    }, { passive: false });
  }

  updateCanvasTransform() {
    if (this.canvas) {
      this.canvas.style.transform = `scale(${this.scale})`;
    }
  }

  applyTool(c, r) {
    if (c < 0 || c >= this.cols || r < 0 || r >= this.rows) return;

    if (this.activeTool === 'paint') {
      if (this.grid[r][c] !== 1) {
        this.grid[r][c] = 1;
        this.draw();
      }
    } else if (this.activeTool === 'erase') {
      this.grid[r][c] = 0;
      this.doors = this.doors.filter(d => !(d.c === c && d.r === r));
      this.stairs = this.stairs.filter(s => !(s.c === c && s.r === r));
      this.props = this.props.filter(p => !(p.c === c && p.r === r));
      this.labels = this.labels.filter(l => !(l.c === c && l.r === r));
      this.draw();
    } else if (this.activeTool === 'door') {
      this.grid[r][c] = 1;
      const existing = this.doors.findIndex(d => d.c === c && d.r === r);
      if (existing >= 0) {
        this.doors.splice(existing, 1);
      } else {
        this.doors.push({ c, r });
      }
      sound.playClick();
      this.draw();
    } else if (this.activeTool === 'stairs') {
      this.grid[r][c] = 1;
      const existing = this.stairs.findIndex(s => s.c === c && s.r === r);
      if (existing >= 0) {
        this.stairs.splice(existing, 1);
      } else {
        this.stairs.push({ c, r, dir: 'down' });
      }
      sound.playClick();
      this.draw();
    } else if (this.activeTool === 'chest') {
      this.grid[r][c] = 1;
      const existing = this.props.findIndex(p => p.c === c && p.r === r);
      if (existing >= 0) {
        this.props.splice(existing, 1);
      } else {
        this.props.push({ c, r, type: 'chest' });
      }
      sound.playClick();
      this.draw();
    } else if (this.activeTool === 'pillar') {
      this.grid[r][c] = 1;
      const existing = this.props.findIndex(p => p.c === c && p.r === r);
      if (existing >= 0) {
        this.props.splice(existing, 1);
      } else {
        this.props.push({ c, r, type: 'pillar' });
      }
      sound.playClick();
      this.draw();
    } else if (this.activeTool === 'label') {
      const nextNum = this.labels.length + 1;
      const text = prompt('Digite o número ou rótulo da sala (Ex: 1, 2, Salão, Cripta):', String(nextNum));
      if (text !== null && text.trim() !== '') {
        this.grid[r][c] = 1;
        this.labels = this.labels.filter(l => !(l.c === c && l.r === r));
        this.labels.push({ c, r, text: text.trim() });
        this.draw();
      }
    }
  }

  applyBox(p1, p2) {
    const minC = Math.min(p1.c, p2.c);
    const maxC = Math.max(p1.c, p2.c);
    const minR = Math.min(p1.r, p2.r);
    const maxR = Math.max(p1.r, p2.r);

    for (let r = minR; r <= maxR; r++) {
      for (let c = minC; c <= maxC; c++) {
        this.grid[r][c] = 1;
      }
    }
    sound.playClick();
    this.draw();
  }

  drawBoxPreview(p1, p2) {
    if (!this.ctx || !p1 || !p2) return;
    const minC = Math.min(p1.c, p2.c);
    const maxC = Math.max(p1.c, p2.c);
    const minR = Math.min(p1.r, p2.r);
    const maxR = Math.max(p1.r, p2.r);

    const x = minC * this.cellSize;
    const y = minR * this.cellSize;
    const w = (maxC - minC + 1) * this.cellSize;
    const h = (maxR - minR + 1) * this.cellSize;

    this.ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
    this.ctx.fillRect(x, y, w, h);
    this.ctx.strokeStyle = '#f59e0b';
    this.ctx.lineWidth = 2;
    this.ctx.setLineDash([4, 4]);
    this.ctx.strokeRect(x, y, w, h);
    this.ctx.setLineDash([]);
  }

  // ============================================================================
  // DRAWING CORE ENGINE (DUNGEONSCRAWL STYLE)
  // ============================================================================
  draw() {
    if (!this.ctx || !this.canvas) return;

    const theme = MAP_THEMES[this.currentTheme] || MAP_THEMES.print;
    const ctx = this.ctx;
    const cs = this.cellSize;
    const width = this.canvas.width;
    const height = this.canvas.height;

    // 1. Clear background
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, width, height);

    // 2. Draw Walkable Floors
    ctx.fillStyle = theme.floor;
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        if (this.grid[r][c] === 1) {
          ctx.fillRect(c * cs, r * cs, cs, cs);
        }
      }
    }

    // 3. Draw Grid Lines (Inside Walkable areas or full if toggled)
    if (this.showGrid) {
      ctx.strokeStyle = theme.grid;
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      for (let c = 0; c <= this.cols; c++) {
        ctx.moveTo(c * cs, 0);
        ctx.lineTo(c * cs, height);
      }
      for (let r = 0; r <= this.rows; r++) {
        ctx.moveTo(0, r * cs);
        ctx.lineTo(width, r * cs);
      }
      ctx.stroke();
    }

    // 4. Auto-Generate Wall Contours & Crosshatch (DungeonScrawl signature)
    ctx.strokeStyle = theme.wall;
    ctx.lineWidth = theme.wallWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        if (this.grid[r][c] === 1) {
          const x = c * cs;
          const y = r * cs;

          // Check 4 neighbors
          const top = r > 0 ? this.grid[r - 1][c] : 0;
          const bottom = r < this.rows - 1 ? this.grid[r + 1][c] : 0;
          const left = c > 0 ? this.grid[r][c - 1] : 0;
          const right = c < this.cols - 1 ? this.grid[r][c + 1] : 0;

          ctx.beginPath();
          if (!top) {
            ctx.moveTo(x, y);
            ctx.lineTo(x + cs, y);
          }
          if (!bottom) {
            ctx.moveTo(x, y + cs);
            ctx.lineTo(x + cs, y + cs);
          }
          if (!left) {
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + cs);
          }
          if (!right) {
            ctx.moveTo(x + cs, y);
            ctx.lineTo(x + cs, y + cs);
          }
          ctx.stroke();
        }
      }
    }

    // 5. Draw Stairs
    this.stairs.forEach(s => {
      const x = s.c * cs;
      const y = s.r * cs;
      ctx.strokeStyle = theme.wall;
      ctx.lineWidth = 1.5;
      const stepCount = 5;
      for (let i = 1; i < stepCount; i++) {
        const sy = y + (i * cs) / stepCount;
        ctx.beginPath();
        ctx.moveTo(x + 3, sy);
        ctx.lineTo(x + cs - 3, sy);
        ctx.stroke();
      }
      // Arrow
      ctx.fillStyle = theme.wall;
      ctx.beginPath();
      ctx.moveTo(x + cs / 2, y + 4);
      ctx.lineTo(x + cs / 2 - 4, y + 9);
      ctx.lineTo(x + cs / 2 + 4, y + 9);
      ctx.fill();
    });

    // 6. Draw Doors
    this.doors.forEach(d => {
      const x = d.c * cs;
      const y = d.r * cs;
      // Background eraser to sit on top of wall line
      ctx.fillStyle = theme.floor;
      ctx.fillRect(x + 4, y + 4, cs - 8, cs - 8);

      // Wooden Door rectangle with hinge line
      ctx.strokeStyle = theme.wall;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x + 5, y + 7, cs - 10, cs - 14);

      // Handle circle
      ctx.fillStyle = theme.wall;
      ctx.beginPath();
      ctx.arc(x + cs / 2, y + cs / 2, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // 7. Draw Props (Chests, Pillars)
    this.props.forEach(p => {
      const x = p.c * cs;
      const y = p.r * cs;
      if (p.type === 'pillar') {
        ctx.fillStyle = theme.wall;
        ctx.beginPath();
        ctx.arc(x + cs / 2, y + cs / 2, cs * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = theme.floor;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else if (p.type === 'chest') {
        ctx.fillStyle = theme.prop;
        ctx.fillRect(x + 6, y + 8, cs - 12, cs - 16);
        ctx.strokeStyle = theme.wall;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 6, y + 8, cs - 12, cs - 16);
        // Lock
        ctx.fillStyle = theme.bg;
        ctx.fillRect(x + cs / 2 - 1.5, y + cs / 2 - 1.5, 3, 3);
      }
    });

    // 8. Draw Labels (Room Numbers)
    this.labels.forEach(l => {
      const x = l.c * cs + cs / 2;
      const y = l.r * cs + cs / 2;

      // Circle badge
      ctx.fillStyle = theme.bg;
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = theme.wall;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Text
      ctx.fillStyle = theme.text;
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(l.text, x, y + 0.5);
    });
  }

  // ============================================================================
  // PRESET BLUEPRINTS (STARTER DUNGEONS)
  // ============================================================================
  loadDungeonPreset(type) {
    this.grid = this.createEmptyGrid();
    this.doors = [];
    this.stairs = [];
    this.props = [];
    this.labels = [];

    if (type === 'starter') {
      // Room 1: Entrance Hall (col 4-10, row 4-9)
      this.paintRect(4, 4, 10, 9);
      this.labels.push({ c: 7, r: 6, text: '1' });
      this.stairs.push({ c: 4, r: 6, dir: 'up' });

      // Corridor to Room 2 (col 11-15, row 6-7)
      this.paintRect(11, 6, 15, 7);
      this.doors.push({ c: 11, r: 6 });

      // Room 2: Grand Crypt (col 16-24, row 3-12)
      this.paintRect(16, 3, 24, 12);
      this.labels.push({ c: 20, r: 7, text: '2' });
      // Pillars in Room 2
      this.props.push({ c: 18, r: 5, type: 'pillar' });
      this.props.push({ c: 22, r: 5, type: 'pillar' });
      this.props.push({ c: 18, r: 10, type: 'pillar' });
      this.props.push({ c: 22, r: 10, type: 'pillar' });

      // Corridor down to Room 3 (col 20-21, row 13-17)
      this.paintRect(20, 13, 21, 17);
      this.doors.push({ c: 20, r: 13 });

      // Room 3: Treasure Chamber (col 17-25, row 18-23)
      this.paintRect(17, 18, 25, 23);
      this.labels.push({ c: 21, r: 20, text: '3' });
      this.doors.push({ c: 20, r: 18 });
      this.props.push({ c: 21, r: 22, type: 'chest' });
      this.props.push({ c: 18, r: 19, type: 'chest' });

      // Secret Armory to the right (col 27-32, row 6-10)
      this.paintRect(27, 6, 32, 10);
      this.paintRect(25, 8, 26, 8); // secret door corridor
      this.doors.push({ c: 25, r: 8 });
      this.labels.push({ c: 29, r: 8, text: '4' });
      this.props.push({ c: 31, r: 7, type: 'chest' });
    } else if (type === 'tavern') {
      // Common Dining Room (col 5-18, row 4-14)
      this.paintRect(5, 4, 18, 14);
      this.labels.push({ c: 11, r: 9, text: 'Taverna' });
      this.doors.push({ c: 5, r: 9 }); // front entrance

      // Kitchen & Storage (col 19-26, row 4-10)
      this.paintRect(19, 4, 26, 10);
      this.doors.push({ c: 19, r: 7 });
      this.labels.push({ c: 22, r: 7, text: 'Cozinha' });

      // Cellar Stairs
      this.stairs.push({ c: 25, r: 5, dir: 'down' });

      // Guest Rooms corridor (col 8-15, row 15-22)
      this.paintRect(8, 15, 15, 22);
      this.doors.push({ c: 11, r: 15 });
      this.labels.push({ c: 11, r: 18, text: 'Quartos' });
    } else if (type === 'crypt') {
      // Symmetrical Tomb (col 8-28, row 4-22)
      this.paintRect(14, 4, 22, 10); // Ante-chamber
      this.doors.push({ c: 18, r: 4 });
      this.labels.push({ c: 18, r: 7, text: 'Entrada' });

      // Pillars
      this.paintRect(10, 11, 26, 20); // Deep Vault
      this.labels.push({ c: 18, r: 15, text: 'Cripta Maior' });
      for (let r = 13; r <= 18; r += 3) {
        this.props.push({ c: 13, r, type: 'pillar' });
        this.props.push({ c: 23, r, type: 'pillar' });
      }
      this.props.push({ c: 18, r: 19, type: 'chest' });
    }

    this.saveHistorySnapshot();
    this.draw();
  }

  paintRect(minC, minR, maxC, maxR) {
    for (let r = minR; r <= maxR; r++) {
      for (let c = minC; c <= maxC; c++) {
        if (r >= 0 && r < this.rows && c >= 0 && c < this.cols) {
          this.grid[r][c] = 1;
        }
      }
    }
  }

  // ============================================================================
  // EXPORT, DOWNLOAD & PRINT LOGIC
  // ============================================================================
  downloadPNG() {
    if (!this.canvas) return;
    sound.playClick();

    // Create high-res export on offscreen canvas
    const exportCanvas = document.createElement('canvas');
    const scaleFactor = 2; // 2x crisp print scale (approx 300dpi on A4)
    exportCanvas.width = this.canvas.width * scaleFactor;
    exportCanvas.height = this.canvas.height * scaleFactor;

    const expCtx = exportCanvas.getContext('2d');
    expCtx.scale(scaleFactor, scaleFactor);

    // Save active context and render on export canvas
    const origCtx = this.ctx;
    this.ctx = expCtx;
    this.draw();
    this.ctx = origCtx;

    // Export image
    const dataUrl = exportCanvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `arcane_lore_mapa_${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    showToast('📥 Imagem PNG em alta resolução baixada com sucesso!', 'success');
  }

  printMap() {
    if (!this.canvas) return;
    sound.playClick();

    const dataUrl = this.canvas.toDataURL('image/png');
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      showToast('Por favor, permita popups para imprimir o mapa.', 'warning');
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Mapa de Aventura — Arcane Lore</title>
        <style>
          @page { size: landscape; margin: 1cm; }
          body { margin: 0; padding: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: sans-serif; }
          img { max-width: 95vw; max-height: 88vh; object-fit: contain; }
          .footer { font-size: 10px; color: #666; margin-top: 8px; }
        </style>
      </head>
      <body>
        <img src="${dataUrl}" />
        <div class="footer">Arcane Lore &bull; Gerador Tático de Masmorras (Grade 5 pés/célula)</div>
        <script>
          window.onload = function() {
            window.print();
            window.close();
          };
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  }

  saveToLocalStorage() {
    try {
      const payload = {
        grid: Array.from(this.grid).map(row => Array.from(row)),
        doors: this.doors,
        stairs: this.stairs,
        props: this.props,
        labels: this.labels,
        theme: this.currentTheme,
        timestamp: Date.now()
      };
      localStorage.setItem('ARCANE_LORE_SAVED_MAP_V1', JSON.stringify(payload));
      sound.playClick();
      showToast('💾 Mapa salvo com sucesso no LocalStorage!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Erro ao salvar mapa no navegador.', 'warning');
    }
  }

  loadFromLocalStorage() {
    try {
      const raw = localStorage.getItem('ARCANE_LORE_SAVED_MAP_V1');
      if (!raw) {
        showToast('Nenhum mapa salvo encontrado.', 'info');
        return;
      }
      const data = JSON.parse(raw);
      if (data.grid) {
        this.grid = data.grid.map(row => new Uint8Array(row));
        this.doors = data.doors || [];
        this.stairs = data.stairs || [];
        this.props = data.props || [];
        this.labels = data.labels || [];
        if (data.theme) {
          this.currentTheme = data.theme;
          const themeSelect = document.getElementById('mapgen-select-theme') as HTMLSelectElement | null;
          if (themeSelect) themeSelect.value = this.currentTheme;
        }
        this.saveHistorySnapshot();
        this.draw();
        sound.playClick();
        showToast('📂 Mapa carregado do armazenamento local!', 'success');
      }
    } catch (err) {
      console.error(err);
      showToast('Erro ao carregar mapa do navegador.', 'warning');
    }
  }

  // ============================================================================
  // EVENT BINDINGS
  // ============================================================================
  bindEvents() {
    if (!this.container) return;

    // Tool buttons
    this.container.querySelectorAll<any>('[data-tool]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeTool = btn.dataset.tool;
        sound.playClick();

        this.container.querySelectorAll<any>('[data-tool]').forEach(b => {
          b.className = b.className.replace(/bg-amber-500\/20 border-amber-500 text-amber-300/g, 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600');
        });

        btn.className = btn.className.replace(/bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600/g, 'bg-amber-500/20 border-amber-500 text-amber-300');
      });
    });

    // Preset selector
    const presetSelect = this.container.querySelector('#mapgen-select-preset');
    if (presetSelect) {
      presetSelect.addEventListener('change', (e) => {
        this.loadDungeonPreset((e.target as any).value);
      });
    }

    // Theme selector
    const themeSelect = this.container.querySelector('#mapgen-select-theme');
    if (themeSelect) {
      themeSelect.addEventListener('change', (e) => {
        this.currentTheme = (e.target as any).value;
        this.draw();
      });
    }

    // Zoom buttons
    const zoomIn = this.container.querySelector('#btn-mapgen-zoom-in');
    if (zoomIn) {
      zoomIn.addEventListener('click', () => {
        this.scale = Math.min(2.5, this.scale * 1.2);
        this.updateCanvasTransform();
      });
    }
    const zoomOut = this.container.querySelector('#btn-mapgen-zoom-out');
    if (zoomOut) {
      zoomOut.addEventListener('click', () => {
        this.scale = Math.max(0.4, this.scale / 1.2);
        this.updateCanvasTransform();
      });
    }
    const zoomReset = this.container.querySelector('#btn-mapgen-zoom-reset');
    if (zoomReset) {
      zoomReset.addEventListener('click', () => {
        this.scale = 1.0;
        this.updateCanvasTransform();
      });
    }

    // Undo / Redo
    const undoBtn = this.container.querySelector('#btn-mapgen-undo');
    if (undoBtn) undoBtn.addEventListener('click', () => this.undo());
    const redoBtn = this.container.querySelector('#btn-mapgen-redo');
    if (redoBtn) redoBtn.addEventListener('click', () => this.redo());

    // Toggle Grid
    const gridToggle = this.container.querySelector('#mapgen-toggle-grid');
    if (gridToggle) {
      gridToggle.addEventListener('change', (e) => {
        this.showGrid = e.target.checked;
        this.draw();
      });
    }

    // Save / Load local
    const saveBtn = this.container.querySelector('#btn-mapgen-save-local');
    if (saveBtn) saveBtn.addEventListener('click', () => this.saveToLocalStorage());
    const loadBtn = this.container.querySelector('#btn-mapgen-load-local');
    if (loadBtn) loadBtn.addEventListener('click', () => this.loadFromLocalStorage());

    // Download PNG & Print
    const downloadBtn = this.container.querySelector('#btn-mapgen-download-png');
    if (downloadBtn) downloadBtn.addEventListener('click', () => this.downloadPNG());
    const printBtn = this.container.querySelector('#btn-mapgen-print');
    if (printBtn) printBtn.addEventListener('click', () => this.printMap());
  }
}

export const mapgen = new MapGeneratorModule();
