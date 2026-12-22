/**
 * ARCANE LORE - MEDIA VAULT & NATIVE BLOB DOWNLOAD ENGINE
 * High-res image gallery with lightbox, ambient sound jukebox (Web Audio API),
 * and native Blob download engine for images, procedural audio WAVs, and markdown lore.
 */

import { sound, escapeHtml, showToast } from '../utils/helpers';

class MediaVaultModule {
  container: HTMLElement | null = null;
  data: Record<string, any[]> = { gallery: [], audio: [], stories: [] };
  currentTrack: any = null;
  audioContext: AudioContext | null = null;
  activeSourceNodes: any[] = [];
  isPlaying = false;
  activeTab = 'gallery';

  constructor() {
    this.container = null;
    this.data = {
      gallery: [],
      audio: [],
      stories: []
    };
    this.currentTrack = null;
    this.audioContext = null;
    this.activeSourceNodes = [];
    this.isPlaying = false;
    this.activeTab = 'gallery'; // 'gallery' | 'audio' | 'stories'
  }

  async init(containerId = 'vault-view') {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    await this.loadData();
    this.render();
    this.bindEvents();
  }

  async loadData() {
    try {
      const res = await fetch('data/media.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.data = await res.json();
    } catch (e) {
      console.warn('Falha ao carregar data/media.json:', e);
    }
  }

  render() {
    this.container.innerHTML = `
      <div class="space-y-6">

        <!-- Vault Header & Section Tabs -->
        <div class="arcane-panel p-5 rounded-xl border border-amber-500/20">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h3 class="text-lg font-bold font-arcane text-amber-400 flex items-center gap-2">
                <span>💎</span> Vault de Mídias & Arquivos Arcanos
              </h3>
              <p class="text-xs text-slate-400">Artes em alta resolução, trilha sonora ambiental e exportação via Blob nativo</p>
            </div>

            <!-- Vault Sub-tabs -->
            <div class="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
              <button data-vault-tab="gallery" class="vault-tab-btn px-3 py-1.5 rounded-md font-semibold transition-all ${this.activeTab === 'gallery' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-slate-200'}">
                🖼️ Galeria de Artes
              </button>
              <button data-vault-tab="audio" class="vault-tab-btn px-3 py-1.5 rounded-md font-semibold transition-all ${this.activeTab === 'audio' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}">
                🎵 Jukebox Arcana
              </button>
              <button data-vault-tab="stories" class="vault-tab-btn px-3 py-1.5 rounded-md font-semibold transition-all ${this.activeTab === 'stories' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}">
                📜 Crônicas & Textos
              </button>
            </div>
          </div>
        </div>

        <!-- Section 1: Gallery -->
        <div id="vault-section-gallery" class="${this.activeTab === 'gallery' ? '' : 'hidden'} space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            ${(this.data.gallery || []).map(item => `
              <div class="arcane-card arcane-panel rounded-xl border border-amber-500/20 flex flex-col justify-between overflow-hidden group">
                <div class="relative h-48 w-full overflow-hidden bg-slate-950 cursor-pointer" data-view-media="${item.id}">
                  <img src="${item.path}" alt="${escapeHtml(item.title)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                  <span class="absolute top-2.5 right-2.5 px-2 py-0.5 text-[10px] font-bold uppercase bg-slate-900/90 text-amber-300 border border-amber-500/30 rounded-full">
                    ${escapeHtml(item.format)} • ${escapeHtml(item.size)}
                  </span>
                </div>

                <div class="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span class="text-[10px] uppercase font-bold text-purple-400 tracking-wider block mb-1">
                      ${escapeHtml(item.category)}
                    </span>
                    <h4 class="font-arcane font-bold text-sm text-slate-100 mb-1.5 truncate">
                      ${escapeHtml(item.title)}
                    </h4>
                    <p class="text-[11px] text-slate-400 line-clamp-2 leading-relaxed mb-3">
                      ${escapeHtml(item.description)}
                    </p>
                  </div>

                  <div class="flex items-center gap-2 pt-3 border-t border-slate-800">
                    <button 
                      data-view-media="${item.id}"
                      class="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-all">
                      Ampliar 🔍
                    </button>
                    <button 
                      data-download-media="${item.id}" 
                      class="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 font-bold text-xs transition-all flex items-center gap-1 shadow"
                      title="Baixar imagem via Blob">
                      <span>📥</span> Baixar
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Section 2: Jukebox / Audio Synthesizer -->
        <div id="vault-section-audio" class="${this.activeTab === 'audio' ? '' : 'hidden'} space-y-4">
          <div class="arcane-panel p-6 rounded-xl border border-purple-500/30">
            
            <div class="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-800">
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-800 to-indigo-900 border border-purple-500/50 flex items-center justify-center text-3xl shadow-xl ${this.isPlaying ? 'animate-pulse' : ''}">
                  🎵
                </div>
                <div>
                  <div class="text-[10px] uppercase font-bold text-purple-400 tracking-wider">Trilha Ativa</div>
                  <h4 id="jukebox-current-title" class="font-arcane font-bold text-lg text-slate-100">
                    ${this.currentTrack ? escapeHtml(this.currentTrack.title) : 'Nenhuma faixa reproduzindo'}
                  </h4>
                  <p id="jukebox-current-desc" class="text-xs text-slate-400 mt-0.5">
                    ${this.currentTrack ? escapeHtml(this.currentTrack.description) : 'Selecione uma ambientação abaixo'}
                  </p>
                </div>
              </div>

              <!-- Jukebox Master Controls -->
              <div class="flex items-center gap-3">
                <button 
                  id="btn-jukebox-stop" 
                  class="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-all">
                  ⏹ Parar
                </button>
                <button 
                  id="btn-jukebox-download" 
                  class="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-1.5">
                  <span>📥</span> Baixar Áudio WAV (Blob)
                </button>
              </div>
            </div>

            <!-- Track List -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
              ${(this.data.audio || []).map(track => {
                const isSelected = this.currentTrack?.id === track.id;
                return `
                  <div class="p-4 rounded-xl bg-slate-900/80 border transition-all ${isSelected ? 'border-purple-500 bg-purple-950/30' : 'border-slate-800'} flex items-center justify-between gap-3">
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="text-base">${track.preset === 'tavern' ? '🍻' : track.preset === 'battle' ? '⚔️' : track.preset === 'sanctuary' ? '✨' : '🦇'}</span>
                        <h5 class="font-arcane font-bold text-sm text-slate-100">${escapeHtml(track.title)}</h5>
                      </div>
                      <div class="text-[11px] text-slate-400 mt-1 flex items-center gap-2">
                        <span class="text-purple-400 font-medium">${escapeHtml(track.category)}</span>
                        <span>•</span>
                        <span>${escapeHtml(track.mood)}</span>
                      </div>
                    </div>

                    <button 
                      data-play-track="${track.id}" 
                      class="px-3 py-1.5 rounded-lg font-bold text-xs transition-all ${isSelected && this.isPlaying ? 'bg-amber-500 text-slate-950' : 'bg-purple-900/60 hover:bg-purple-800 text-purple-200 border border-purple-500/40'}">
                      ${isSelected && this.isPlaying ? 'Pausar ⏸' : 'Tocar ▶'}
                    </button>
                  </div>
                `;
              }).join('')}
            </div>

          </div>
        </div>

        <!-- Section 3: Stories & Lore Download -->
        <div id="vault-section-stories" class="${this.activeTab === 'stories' ? '' : 'hidden'} space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${(this.data.stories || []).map(story => `
              <div class="arcane-panel p-5 rounded-xl border border-cyan-500/30 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between text-xs text-cyan-400 font-semibold mb-1">
                    <span>${escapeHtml(story.category)}</span>
                    <span class="text-slate-400">${escapeHtml(story.author)}</span>
                  </div>
                  <h4 class="font-arcane font-bold text-base text-slate-100 mb-2">
                    ${escapeHtml(story.title)}
                  </h4>
                  <p class="text-xs text-slate-300 leading-relaxed mb-4">
                    "${escapeHtml(story.excerpt)}"
                  </p>
                </div>

                <div class="flex items-center gap-2 pt-3 border-t border-slate-800">
                  <button 
                    data-preview-story="${story.id}" 
                    class="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all">
                    Ler Crônica Completa 📖
                  </button>
                  <button 
                    data-download-story="${story.id}" 
                    class="px-3 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-200 text-xs font-bold transition-all flex items-center gap-1 shadow"
                    title="Baixar arquivo Markdown via Blob">
                    <span>📥</span> Baixar .MD
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

      </div>

      <!-- Lightbox / Story Preview Modal -->
      <div id="modal-vault-lightbox" class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden">
        <div id="lightbox-content" class="arcane-panel p-6 rounded-2xl border border-amber-500/40 w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
          <!-- Dynamically filled -->
        </div>
      </div>
    `;
  }

  bindEvents() {
    // Sub-tab switching
    this.container.querySelectorAll<any>('.vault-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.dataset.vaultTab;
        sound.playClick();
        this.render();
        this.bindEvents();
      });
    });

    // Gallery: Open Lightbox
    this.container.querySelectorAll<any>('[data-view-media]').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.dataset.viewMedia;
        const item = this.data.gallery.find(g => g.id === id);
        if (item) this.openLightbox(item);
      });
    });

    // Gallery: Direct Download Image via Blob
    this.container.querySelectorAll<any>('[data-download-media]').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = btn.dataset.downloadMedia;
        const item = this.data.gallery.find(g => g.id === id);
        if (item) {
          await this.downloadImageBlob(item);
        }
      });
    });

    // Audio: Play/Pause Track
    this.container.querySelectorAll<any>('[data-play-track]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.playTrack;
        const track = this.data.audio.find(t => t.id === id);
        if (!track) return;

        if (this.currentTrack?.id === id && this.isPlaying) {
          this.stopAudio();
        } else {
          this.playTrack(track);
        }
        this.render();
        this.bindEvents();
      });
    });

    // Audio: Stop
    document.getElementById('btn-jukebox-stop')?.addEventListener('click', () => {
      this.stopAudio();
      this.render();
      this.bindEvents();
    });

    // Audio: Download WAV via Blob
    document.getElementById('btn-jukebox-download')?.addEventListener('click', () => {
      const track = this.currentTrack || this.data.audio[0];
      if (track) {
        this.generateAndDownloadWav(track);
      }
    });

    // Stories: Preview and Download
    this.container.querySelectorAll<any>('[data-preview-story]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.previewStory;
        const story = this.data.stories.find(s => s.id === id);
        if (story) this.openStoryPreview(story);
      });
    });

    this.container.querySelectorAll<any>('[data-download-story]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.downloadStory;
        const story = this.data.stories.find(s => s.id === id);
        if (story) this.downloadStoryBlob(story);
      });
    });
  }

  // --- NATIVE BLOB DOWNLOAD ENGINES ---

  async downloadImageBlob(item) {
    try {
      showToast(`Gerando Blob para ${item.filename}...`, 'info');
      const response = await fetch(item.path);
      if (!response.ok) throw new Error('Falha ao obter imagem');
      const blob = await response.blob();

      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = item.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);

      sound.playQuestComplete();
      showToast(`Download de "${item.title}" concluído!`, 'success');
    } catch (e) {
      console.error('Erro ao baixar imagem via Blob:', e);
      showToast('Falha no download da imagem.', 'danger');
    }
  }

  downloadStoryBlob(story) {
    try {
      const markdownContent = `# ${story.title}\n\n**Autor:** ${story.author}\n**Categoria:** ${story.category}\n\n---\n\n${story.fullText}\n\n---\n*Exportado do Arcane Lore Media Vault.*`;
      const blob = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8;' });
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = `${story.id}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);

      sound.playQuestComplete();
      showToast(`Crônica "${story.title}" baixada como Markdown!`, 'success');
    } catch (e) {
      console.error('Erro ao exportar crônica:', e);
      showToast('Falha ao gerar arquivo de crônica.', 'danger');
    }
  }

  // Generate an authentic 16-bit PCM stereo WAV buffer procedurally and download via Blob
  generateAndDownloadWav(track) {
    try {
      showToast(`Sintetizando ${track.title} em formato WAV via Blob...`, 'info');

      const sampleRate = 44100;
      const duration = 6; // 6 seconds loopable track
      const numChannels = 2;
      const numFrames = sampleRate * duration;
      const buffer = new ArrayBuffer(44 + numFrames * numChannels * 2);
      const view = new DataView(buffer);

      // Write WAV RIFF Header
      const writeString = (offset, string) => {
        for (let i = 0; i < string.length; i++) {
          view.setUint8(offset + i, string.charCodeAt(i));
        }
      };

      writeString(0, 'RIFF');
      view.setUint32(4, 36 + numFrames * numChannels * 2, true);
      writeString(8, 'WAVE');
      writeString(12, 'fmt ');
      view.setUint32(16, 16, true); // Subchunk1Size (16 for PCM)
      view.setUint16(20, 1, true); // AudioFormat (1 for PCM)
      view.setUint16(22, numChannels, true);
      view.setUint32(24, sampleRate, true);
      view.setUint32(28, sampleRate * numChannels * 2, true); // ByteRate
      view.setUint16(32, numChannels * 2, true); // BlockAlign
      view.setUint16(34, 16, true); // BitsPerSample
      writeString(36, 'data');
      view.setUint32(40, numFrames * numChannels * 2, true);

      // Synthesize music frames based on preset
      const baseFreq = track.preset === 'tavern' ? 220 : track.preset === 'battle' ? 110 : track.preset === 'sanctuary' ? 330 : 65;
      let offset = 44;

      for (let i = 0; i < numFrames; i++) {
        const t = i / sampleRate;
        let sampleL = 0;
        let sampleR = 0;

        if (track.preset === 'tavern') {
          // Folk arpeggio in D Dorian
          const noteIndex = Math.floor(t * 4) % 4;
          const freqs = [baseFreq, baseFreq * 1.25, baseFreq * 1.5, baseFreq * 1.75];
          const f = freqs[noteIndex];
          sampleL = Math.sin(2 * Math.PI * f * t) * 0.4 + Math.sin(2 * Math.PI * f * 2 * t) * 0.15;
          sampleR = Math.cos(2 * Math.PI * f * t) * 0.4;
        } else if (track.preset === 'battle') {
          // Dramatic pulsing bass and percussion drone
          sampleL = Math.sin(2 * Math.PI * baseFreq * t) * 0.5 + (Math.sin(2 * Math.PI * (baseFreq * 2) * t) * (Math.sin(t * 12) > 0 ? 0.3 : 0));
          sampleR = Math.sin(2 * Math.PI * (baseFreq * 1.05) * t) * 0.5;
        } else {
          // Ethereal drone
          sampleL = Math.sin(2 * Math.PI * baseFreq * t) * 0.4 + Math.sin(2 * Math.PI * (baseFreq * 1.5) * t) * 0.2;
          sampleR = Math.sin(2 * Math.PI * (baseFreq * 1.01) * t) * 0.4 + Math.sin(2 * Math.PI * (baseFreq * 2.01) * t) * 0.15;
        }

        // Clamp to 16-bit range (-32768 to 32767)
        const intL = Math.max(-32768, Math.min(32767, sampleL * 32767));
        const intR = Math.max(-32768, Math.min(32767, sampleR * 32767));

        view.setInt16(offset, intL, true);
        view.setInt16(offset + 2, intR, true);
        offset += 4;
      }

      const wavBlob = new Blob([buffer], { type: 'audio/wav' });
      const blobUrl = URL.createObjectURL(wavBlob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = `arcane_track_${track.id}.wav`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);

      sound.playQuestComplete();
      showToast(`Áudio "${track.title}" gerado e baixado via Blob com sucesso!`, 'success');
    } catch (e) {
      console.error('Falha ao sintetizar áudio WAV:', e);
      showToast('Erro na geração do áudio WAV.', 'danger');
    }
  }

  // --- PROCEDURAL AUDIO JUKEBOX ---

  playTrack(track) {
    this.stopAudio();
    this.currentTrack = track;
    this.isPlaying = true;

    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    this.audioContext = new AudioCtx();

    // Create dual ambient oscillators with gentle LFO modulation
    const osc1 = this.audioContext.createOscillator();
    const osc2 = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    const baseFreq = track.preset === 'tavern' ? 220 : track.preset === 'battle' ? 110 : track.preset === 'sanctuary' ? 330 : 65;
    osc1.type = track.preset === 'battle' ? 'sawtooth' : 'sine';
    osc2.type = 'triangle';

    osc1.frequency.setValueAtTime(baseFreq, this.audioContext.currentTime);
    osc2.frequency.setValueAtTime(baseFreq * 1.5, this.audioContext.currentTime);

    gain.gain.setValueAtTime(0.12, this.audioContext.currentTime);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.audioContext.destination);

    osc1.start();
    osc2.start();

    this.activeSourceNodes = [osc1, osc2, gain];
    sound.playClick();
    showToast(`Reproduzindo: ${track.title}`, 'info');
  }

  stopAudio() {
    this.isPlaying = false;
    this.activeSourceNodes.forEach(node => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (e) {
        // Node already stopped
      }
    });
    this.activeSourceNodes = [];
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
  }

  // Lightbox Modal
  openLightbox(item) {
    const modal = document.getElementById('modal-vault-lightbox');
    const content = document.getElementById('lightbox-content');
    if (!modal || !content) return;

    sound.playClick();

    content.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-amber-500/40 mb-4">
        <div>
          <h3 class="font-arcane font-bold text-lg text-amber-300">${escapeHtml(item.title)}</h3>
          <span class="text-xs text-purple-400">${escapeHtml(item.category)} • ${escapeHtml(item.format)} (${escapeHtml(item.size)})</span>
        </div>
        <button id="btn-close-lightbox" class="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>

      <div class="rounded-xl overflow-hidden border border-amber-500/30 mb-4 bg-slate-950 flex items-center justify-center max-h-[65vh]">
        <img src="${item.path}" alt="${escapeHtml(item.title)}" class="w-full h-auto max-h-[60vh] object-contain" />
      </div>

      <p class="text-xs text-slate-300 leading-relaxed mb-4">
        ${escapeHtml(item.description)}
      </p>

      <div class="flex items-center justify-between pt-3 border-t border-slate-800">
        <div class="flex flex-wrap gap-1">
          ${(item.tags || []).map(t => `<span class="px-2 py-0.5 text-[10px] bg-slate-800 text-slate-300 rounded-full border border-slate-700">#${escapeHtml(t)}</span>`).join('')}
        </div>

        <button id="btn-lightbox-download" class="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-1.5">
          <span>📥</span> Baixar Imagem (Blob)
        </button>
      </div>
    `;

    modal.classList.remove('hidden');

    content.querySelector('#btn-close-lightbox')?.addEventListener('click', () => modal.classList.add('hidden'));
    content.querySelector('#btn-lightbox-download')?.addEventListener('click', () => this.downloadImageBlob(item));
  }

  // Story Preview Modal
  openStoryPreview(story) {
    const modal = document.getElementById('modal-vault-lightbox');
    const content = document.getElementById('lightbox-content');
    if (!modal || !content) return;

    sound.playClick();

    content.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-cyan-500/40 mb-4">
        <div>
          <h3 class="font-arcane font-bold text-lg text-amber-300">${escapeHtml(story.title)}</h3>
          <span class="text-xs text-cyan-400">${escapeHtml(story.category)} • Autor: ${escapeHtml(story.author)}</span>
        </div>
        <button id="btn-close-story" class="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>

      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed whitespace-pre-wrap font-serif max-h-[55vh] overflow-y-auto mb-4">
${escapeHtml(story.fullText)}
      </div>

      <div class="flex justify-end gap-2 pt-3 border-t border-slate-800">
        <button id="btn-download-story-modal" class="px-4 py-2 bg-gradient-to-r from-cyan-700 to-cyan-600 hover:from-cyan-600 text-white font-bold text-xs rounded-lg shadow flex items-center gap-1.5">
          <span>📥</span> Baixar Documento .MD
        </button>
      </div>
    `;

    modal.classList.remove('hidden');
    content.querySelector('#btn-close-story')?.addEventListener('click', () => modal.classList.add('hidden'));
    content.querySelector('#btn-download-story-modal')?.addEventListener('click', () => this.downloadStoryBlob(story));
  }
}

export const vault = new MediaVaultModule();
