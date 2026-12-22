/**
 * ARCANE LORE - OFFICIAL D&D 5E RULES & TACTICAL BATTLE TUTORIAL MODULE
 * Step-by-step guides for playing D&D 5e and mastering the tactical combat simulator.
 */

import { sound, escapeHtml, showToast } from '../utils/helpers';

class GuidesModule {
  rulesContainer: HTMLElement | null = null;
  battleContainer: HTMLElement | null = null;
  activeRulesStep = 1;
  activeBattleStep = 1;

  constructor() {
    this.rulesContainer = null;
    this.battleContainer = null;
    this.activeRulesStep = 1;
    this.activeBattleStep = 1;
  }

  init(rulesContainerId = 'rules-guide-view', battleContainerId = 'battle-tutorial-view') {
    this.rulesContainer = document.getElementById(rulesContainerId);
    this.battleContainer = document.getElementById(battleContainerId);

    if (this.rulesContainer) {
      this.renderRulesGuide();
    }
    if (this.battleContainer) {
      this.renderBattleTutorial();
    }
    this.bindEvents();
  }

  // =========================================================================
  // 1. REGRAS OFICIAIS D&D 5E — "COMO JOGAR"
  // =========================================================================
  renderRulesGuide() {
    if (!this.rulesContainer) return;

    this.rulesContainer.innerHTML = `
      <div class="space-y-6 animate-in fade-in duration-200">
        
        <!-- Header Banner -->
        <div class="arcane-panel p-6 rounded-2xl border border-amber-500/30 relative overflow-hidden">
          <div class="absolute -right-10 -bottom-10 opacity-10 text-9xl pointer-events-none select-none">
            📖
          </div>
          <div class="max-w-3xl">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40 inline-block mb-2">
              D&D 5ª Edição (SRD 5.1) • Guia do Aventureiro
            </span>
            <h2 class="text-2xl sm:text-3xl font-arcane font-black text-amber-400 mb-2">
              Como Jogar D&D: O Guia Oficial Passo a Passo
            </h2>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              O RPG de mesa (Role-Playing Game) é uma narrativa colaborativa alimentada pela imaginação, pelas escolhas dos jogadores e pela autoridade imparcial dos dados poliédricos. Abaixo está o alicerce canônico de regras que você precisa para dominar qualquer sessão.
            </p>
          </div>

          <!-- Step Navigation Bar -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-6 mt-6 border-t border-slate-800">
            ${[
              { step: 1, title: '1. O Que é RPG', icon: '🎭', subtitle: 'Mestre & Jogadores' },
              { step: 2, title: '2. O Dado D20', icon: '🎲', subtitle: 'Testes & CDs' },
              { step: 3, title: '3. Atributos', icon: '💪', subtitle: 'Modificadores' },
              { step: 4, title: '4. Rodadas & Ações', icon: '⚔️', subtitle: 'Combate & Turno' }
            ].map(s => `
              <button 
                data-rules-step="${s.step}" 
                class="rules-step-tab p-3 rounded-xl text-left transition-all border ${this.activeRulesStep === s.step ? 'bg-amber-500/20 border-amber-500/60 shadow-lg' : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'}">
                <div class="flex items-center gap-2 text-xs font-bold ${this.activeRulesStep === s.step ? 'text-amber-300' : 'text-slate-300'}">
                  <span>${s.icon}</span>
                  <span>${s.title}</span>
                </div>
                <div class="text-[10px] text-slate-400 pl-5">${s.subtitle}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Step Content Display -->
        <div class="arcane-panel p-6 rounded-2xl border border-amber-500/20">
          ${this._getRulesStepContent(this.activeRulesStep)}
        </div>

      </div>
    `;
  }

  _getRulesStepContent(step) {
    switch (step) {
      case 1:
        return `
          <div class="space-y-6">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 class="font-arcane font-bold text-xl text-amber-300 flex items-center gap-2">
                <span>🎭</span> Passo 1: O Que é RPG de Mesa e Como Funciona
              </h3>
              <span class="text-xs text-slate-400 font-mono">Fundamentos Narrativos</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300 leading-relaxed font-sans">
              <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-3">
                <h4 class="font-arcane font-bold text-sm text-purple-300 flex items-center gap-2">
                  <span>👑</span> O Papel do Mestre (Dungeon Master)
                </h4>
                <p>
                  O Mestre é o narrador, o arquiteto do mundo e o árbitro imparcial das regras. Ele cria a atmosfera, descreve os cenários sombrios ou gloriosos, controla os monstros, aliados e antagonistas (NPCs), e determina as consequências dos atos dos heróis.
                </p>
                <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-purple-200">
                  <strong>Regra de Ouro:</strong> O Mestre não compete contra os jogadores! Sua missão é construir uma história memorável onde os sucessos e os fracassos sejam dramáticos.
                </div>
              </div>

              <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-3">
                <h4 class="font-arcane font-bold text-sm text-cyan-300 flex items-center gap-2">
                  <span>🛡️</span> O Papel dos Jogadores (Aventureiros)
                </h4>
                <p>
                  Cada jogador assume o papel de um protagonista único na saga — guerreiro destemido, mago estudioso, ladino sagaz ou clérigo devoto. Você toma decisões por seu personagem, expressa sua personalidade e reage aos dilemas propostos pelo mundo.
                </p>
                <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-cyan-200">
                  <strong>Agência Total:</strong> Você pode tentar fazer qualquer coisa que um ser de carne e osso naquele universo tentaria. As regras dizem se você tem sucesso!
                </div>
              </div>
            </div>

            <!-- The Core Gameplay Loop -->
            <div class="p-5 rounded-xl bg-gradient-to-r from-slate-950 via-purple-950/30 to-slate-950 border border-purple-500/30 space-y-3">
              <h4 class="font-arcane font-bold text-sm text-amber-300 flex items-center gap-2">
                <span>🔄</span> O Ciclo Sagrado de Qualquer Aventura (Gameplay Loop)
              </h4>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div class="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                  <span class="font-mono text-purple-400 font-bold block">1. O Mestre Descreve</span>
                  <p class="text-slate-300">"Vocês chegam à porta entalhada em crânios da tumba ancestral. O cheiro de enxofre é sufocante."</p>
                </div>
                <div class="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                  <span class="font-mono text-amber-400 font-bold block">2. Jogadores Decidem</span>
                  <p class="text-slate-300">"Saco meu escudo, procuro por fios de armadilha e sussurro uma prece de proteção."</p>
                </div>
                <div class="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                  <span class="font-mono text-emerald-400 font-bold block">3. O Mestre Narra o Fim</span>
                  <p class="text-slate-300">"Role Investigação! Com 17 você encontra um dardo envenenado antes de pisar no gatilho!"</p>
                </div>
              </div>
            </div>
          </div>
        `;

      case 2:
        return `
          <div class="space-y-6">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 class="font-arcane font-bold text-xl text-amber-300 flex items-center gap-2">
                <span>🎲</span> Passo 2: O Dado Fundamental (d20) e as Três Grandes Rolagens
              </h3>
              <span class="text-xs text-slate-400 font-mono">Mecânica Central de Resolução</span>
            </div>

            <div class="p-4 rounded-xl bg-slate-950/80 border border-amber-500/30 text-xs text-slate-200 leading-relaxed font-sans">
              <div class="font-bold text-amber-400 text-sm mb-1">A Fórmula Universal de D&D 5e:</div>
              <div class="p-3 rounded-lg bg-slate-900 font-mono text-base text-center text-amber-300 border border-slate-800 my-2 shadow-inner">
                Resultado = d20 + Modificador de Atributo + Bônus de Proficiência (se aplicável)
              </div>
              <p class="text-slate-300">
                Se o seu <strong class="text-amber-300">Resultado</strong> for igual ou superior à <strong class="text-amber-300">Classe de Dificuldade (CD)</strong> ou à <strong class="text-amber-300">Classe de Armadura (CA)</strong> do alvo, você obtém sucesso! Caso contrário, ocorre uma falha ou revés narrativo.
              </p>
            </div>

            <!-- The 3 Big Rolls -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
              <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div class="flex items-center gap-2 font-bold text-blue-400">
                  <span>🧠</span> Teste de Habilidade (Perícia)
                </div>
                <p class="text-slate-300">
                  Usado para superar obstáculos do ambiente (arrombar portas com Atletismo, ocultar-se nas sombras com Furtividade ou decifrar runas com Arcanismo).
                </p>
                <div class="text-[11px] text-slate-400">Alvo: <strong>CD da Tarefa</strong> (10 Fácil, 15 Médio, 20 Difícil, 25 Quase Impossível).</div>
              </div>

              <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div class="flex items-center gap-2 font-bold text-red-400">
                  <span>⚔️</span> Jogada de Ataque
                </div>
                <p class="text-slate-300">
                  Usado em combate quando você tenta ferir um adversário com uma espada longa, arco curto ou magia ofensiva de toque/projétil.
                </p>
                <div class="text-[11px] text-slate-400">Alvo: <strong>Classe de Armadura (CA)</strong> do defensor.</div>
              </div>

              <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div class="flex items-center gap-2 font-bold text-emerald-400">
                  <span>🛡️</span> Salvaguarda (Saving Throw)
                </div>
                <p class="text-slate-300">
                  Uma reação reflexiva e involuntária do seu corpo ou mente para resistir a um perigo súbito (esquivar de um sopro de fogo com Destreza ou resistir a um veneno com Constituição).
                </p>
                <div class="text-[11px] text-slate-400">Alvo: <strong>CD da Magia ou Efeito</strong>.</div>
              </div>
            </div>

            <!-- Advantage and Disadvantage -->
            <div class="p-4 rounded-xl bg-slate-950/70 border border-purple-500/20 space-y-2 text-xs font-sans">
              <h4 class="font-arcane font-bold text-sm text-purple-300 flex items-center gap-2">
                <span>⚖️</span> Vantagem e Desvantagem
              </h4>
              <p class="text-slate-300 leading-relaxed">
                Circunstâncias táticas podem favorecer ou prejudicar sua tentativa. Se você tiver <strong class="text-emerald-400">Vantagem</strong>, role dois d20 e fique com o <strong>maior</strong> número. Se tiver <strong class="text-red-400">Desvantagem</strong>, role dois d20 e fique com o <strong>menor</strong> número. Múltiplas fontes de vantagem ou desvantagem não se acumulam; uma anula a outra.
              </p>
            </div>
          </div>
        `;

      case 3:
        return `
          <div class="space-y-6">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 class="font-arcane font-bold text-xl text-amber-300 flex items-center gap-2">
                <span>💪</span> Passo 3: Atributos, Pontuações e Modificadores
              </h3>
              <span class="text-xs text-slate-400 font-mono">A Anatomia dos Personagens</span>
            </div>

            <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 leading-relaxed font-sans space-y-2">
              <p>
                Cada criatura em D&D possui 6 atributos fundamentais que medem suas características físicas e mentais. A pontuação padrão varia de 1 (incapaz) a 20 (ápice heroico mortal), sendo 10 a média de um humano comum.
              </p>
              <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-center text-amber-300 text-sm">
                Fórmula do Modificador: ⌊ (Valor do Atributo - 10) / 2 ⌋ (arredondado para baixo)
              </div>
            </div>

            <!-- The 6 Attributes Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-sans">
              ${[
                { attr: 'FORÇA (FOR)', icon: '🏋️', desc: 'Poderio muscular, atletismo, capacidade de carga e dano de ataques corpo a corpo com armas pesadas.' },
                { attr: 'DESTREZA (DES)', icon: '🏹', desc: 'Agilidade, reflexos, equilíbrio, furtividade, bônus na Classe de Armadura (CA) e iniciativa.' },
                { attr: 'CONSTITUIÇÃO (CON)', icon: '❤️', desc: 'Saúde, vigor físico, pontos de vida adicionais a cada nível e resistência a venenos e exaustão.' },
                { attr: 'INTELIGÊNCIA (INT)', icon: '📚', desc: 'Capacidade analítica, memória, conhecimento arcano, histórico, investigação e religião.' },
                { attr: 'SABEDORIA (SAB)', icon: '👁️', desc: 'Percepção ambiental, intuição, intuição social, medicina e conexão com o divino e a natureza.' },
                { attr: 'CARISMA (CAR)', icon: '👑', desc: 'Força de personalidade, magnetismo, persuasão, intimidação, enganação e liderança.' }
              ].map(a => `
                <div class="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5 hover:border-amber-500/40 transition-colors">
                  <div class="font-arcane font-bold text-amber-300 flex items-center gap-1.5 text-xs">
                    <span>${a.icon}</span>
                    <span>${a.attr}</span>
                  </div>
                  <p class="text-slate-400 leading-relaxed text-[11px]">${a.desc}</p>
                </div>
              `).join('')}
            </div>

            <!-- Quick Modifiers Reference Table -->
            <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
              <h4 class="font-arcane font-bold text-xs text-amber-400 uppercase tracking-wider">
                Tabela de Conversão Canônica: Pontuação ➔ Modificador
              </h4>
              <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-xs font-mono">
                <div class="p-2 rounded bg-slate-900 border border-slate-800"><span class="text-slate-500 block text-[10px]">8-9</span><strong class="text-red-400">-1</strong></div>
                <div class="p-2 rounded bg-slate-900 border border-slate-800"><span class="text-slate-500 block text-[10px]">10-11</span><strong class="text-slate-300">+0</strong></div>
                <div class="p-2 rounded bg-slate-900 border border-slate-800"><span class="text-slate-500 block text-[10px]">12-13</span><strong class="text-emerald-400">+1</strong></div>
                <div class="p-2 rounded bg-slate-900 border border-slate-800"><span class="text-slate-500 block text-[10px]">14-15</span><strong class="text-emerald-400">+2</strong></div>
                <div class="p-2 rounded bg-slate-900 border border-slate-800"><span class="text-slate-500 block text-[10px]">16-17</span><strong class="text-emerald-400">+3</strong></div>
                <div class="p-2 rounded bg-slate-900 border border-slate-800"><span class="text-slate-500 block text-[10px]">18-19</span><strong class="text-amber-300">+4</strong></div>
              </div>
            </div>
          </div>
        `;

      case 4:
        return `
          <div class="space-y-6">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 class="font-arcane font-bold text-xl text-amber-300 flex items-center gap-2">
                <span>⚔️</span> Passo 4: Ciclo de Turnos e Economia de Ações no Combate
              </h3>
              <span class="text-xs text-slate-400 font-mono">A Ordem Tática</span>
            </div>

            <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 leading-relaxed font-sans">
              No combate, o tempo é medido em <strong>Rodadas</strong>. Cada rodada representa cerca de <strong>6 segundos</strong> no mundo do jogo, durante os quais todos os combatentes agem em ordem de iniciativa. No seu turno, você tem acesso aos 4 blocos fundamentais:
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
              <div class="p-4 rounded-xl bg-slate-950/70 border border-red-950/60 space-y-2">
                <div class="flex items-center gap-2 font-bold text-red-400 text-sm">
                  <span>💥</span> 1. A Ação (Action)
                </div>
                <p class="text-slate-300">
                  O esforço principal do seu turno. Exemplos canônicos:
                </p>
                <ul class="list-disc pl-4 space-y-1 text-slate-400 text-[11px]">
                  <li><strong>Atacar:</strong> Desferir golpes com espada, arco ou desarmado.</li>
                  <li><strong>Conjurar Magia:</strong> Magias de tempo de conjuração "1 ação".</li>
                  <li><strong>Disparada:</strong> Dobrar seu deslocamento na rodada.</li>
                  <li><strong>Desengajar:</strong> Mover-se sem provocar ataques de oportunidade.</li>
                  <li><strong>Esquivar:</strong> Ataques contra você têm desvantagem até seu próximo turno.</li>
                  <li><strong>Ajudar:</strong> Conceder vantagem no teste ou ataque de um aliado.</li>
                </ul>
              </div>

              <div class="p-4 rounded-xl bg-slate-950/70 border border-amber-950/60 space-y-2">
                <div class="flex items-center gap-2 font-bold text-amber-400 text-sm">
                  <span>⚡</span> 2. A Ação Bônus (Bonus Action)
                </div>
                <p class="text-slate-300">
                  Uma ação rápida especial que você só pode usar se um recurso de classe, talento ou magia declarar explicitamente que custa uma Ação Bônus.
                </p>
                <div class="p-2.5 rounded bg-slate-900 border border-slate-800 text-[11px] text-amber-200">
                  Exemplos: <em>Fúria do Bárbaro</em>, <em>Passo Nebuloso</em>, <em>Ação Astuta do Ladino</em> ou ataque com a mão inábil no combate com duas armas.
                </div>
              </div>

              <div class="p-4 rounded-xl bg-slate-950/70 border border-blue-950/60 space-y-2">
                <div class="flex items-center gap-2 font-bold text-blue-400 text-sm">
                  <span>🏃</span> 3. Movimento (Movement)
                </div>
                <p class="text-slate-300">
                  Você pode percorrer uma distância igual ao seu Deslocamento (geralmente 9 metros / 6 quadrados).
                </p>
                <div class="p-2.5 rounded bg-slate-900 border border-slate-800 text-[11px] text-blue-200">
                  <strong>Flexibilidade:</strong> Você pode dividir seu movimento livremente antes, entre e após suas ações!
                </div>
              </div>

              <div class="p-4 rounded-xl bg-slate-950/70 border border-purple-950/60 space-y-2">
                <div class="flex items-center gap-2 font-bold text-purple-400 text-sm">
                  <span>🛡️</span> 4. Reação (Reaction)
                </div>
                <p class="text-slate-300">
                  Uma resposta instantânea a um gatilho específico que acontece no turno de outra criatura. Você tem apenas 1 reação por rodada.
                </p>
                <div class="p-2.5 rounded bg-slate-900 border border-slate-800 text-[11px] text-purple-200">
                  Exemplos: <em>Ataque de Oportunidade</em> (quando um inimigo foge do seu alcance) ou a magia <em>Escudo Arcano (Shield)</em>.
                </div>
              </div>
            </div>
          </div>
        `;

      default:
        return '';
    }
  }

  // =========================================================================
  // 2. TUTORIAL DO MOTOR DE COMBATE — "MANUAL TÁTICO DE BATALHA"
  // =========================================================================
  renderBattleTutorial() {
    if (!this.battleContainer) return;

    this.battleContainer.innerHTML = `
      <div class="space-y-6 animate-in fade-in duration-200">
        
        <!-- Header Banner -->
        <div class="arcane-panel p-6 rounded-2xl border border-red-500/30 relative overflow-hidden">
          <div class="absolute -right-10 -bottom-10 opacity-10 text-9xl pointer-events-none select-none">
            ⚔️
          </div>
          <div class="max-w-3xl">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-red-950 text-red-300 border border-red-700/50 inline-block mb-2">
              Simulador Tático SRD 5.1 • Engine de Resolução
            </span>
            <h2 class="text-2xl sm:text-3xl font-arcane font-black text-red-400 mb-2">
              Manual Tático: Como Usar o Rastreador de Batalha
            </h2>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              O Rastreador de Batalha do Arcane Lore automatiza os cálculos matemáticos complexos de D&D 5e: confronta jogadas de ataque contra a CA, duplica dados em acertos críticos naturais (20), consome PVs temporários, aplica resistências elementais e monitora Salvaguardas Contra a Morte em tempo real.
            </p>
          </div>

          <!-- Step Navigation Bar -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-6 mt-6 border-t border-slate-800">
            ${[
              { step: 1, title: '1. Preparar Encontro', icon: '👥', subtitle: 'Heróis & Bestiário' },
              { step: 2, title: '2. Rolar Iniciativa', icon: '🎲', subtitle: 'Ordem de Rodadas' },
              { step: 3, title: '3. Desferir Ataques', icon: '⚔️', subtitle: 'Resolução Contra CA' },
              { step: 4, title: '4. Dano & Sobrevivência', icon: '🩸', subtitle: 'Críticos & Morte' }
            ].map(s => `
              <button 
                data-battle-step="${s.step}" 
                class="battle-step-tab p-3 rounded-xl text-left transition-all border ${this.activeBattleStep === s.step ? 'bg-red-950/80 border-red-500/80 text-red-200 shadow-lg' : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 text-slate-300'}">
                <div class="flex items-center gap-2 text-xs font-bold ${this.activeBattleStep === s.step ? 'text-red-300' : 'text-slate-300'}">
                  <span>${s.icon}</span>
                  <span>${s.title}</span>
                </div>
                <div class="text-[10px] text-slate-400 pl-5">${s.subtitle}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Step Content Display -->
        <div class="arcane-panel p-6 rounded-2xl border border-red-500/20">
          ${this._getBattleStepContent(this.activeBattleStep)}
        </div>

      </div>
    `;
  }

  _getBattleStepContent(step) {
    switch (step) {
      case 1:
        return `
          <div class="space-y-6">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 class="font-arcane font-bold text-xl text-red-400 flex items-center gap-2">
                <span>👥</span> Passo 1: Preparar o Encontro e Convocar Criaturas
              </h3>
              <span class="text-xs text-slate-400 font-mono">Passo Inicial</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-300 leading-relaxed font-sans">
              <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
                <h4 class="font-arcane font-bold text-sm text-amber-300 flex items-center gap-1.5">
                  <span>➕</span> 1. Inserção Direta de Combatentes
                </h4>
                <p>
                  No topo da aba <strong>🛡️ Rastreador de Combate</strong>, utilize o formulário rápido para cadastrar qualquer combatente fornecendo:
                </p>
                <ul class="list-disc pl-4 space-y-1 text-slate-400 text-[11px]">
                  <li><strong>Nome do Combatente:</strong> (ex: <em>Valeros</em>, <em>Goblin Arqueiro</em>).</li>
                  <li><strong>Pontos de Vida Máximos (PV):</strong> Os pontos de vida iniciais.</li>
                  <li><strong>Classe de Armadura (CA):</strong> A dificuldade para atingi-lo (ex: 16).</li>
                  <li><strong>Tipo de Aliança:</strong> Amigável (Verde) ou Hostil (Vermelho).</li>
                </ul>
              </div>

              <div class="p-4 rounded-xl bg-slate-950/70 border border-purple-900/50 space-y-3">
                <h4 class="font-arcane font-bold text-sm text-purple-300 flex items-center gap-1.5">
                  <span>🐉</span> 2. Invocação Instantânea do Bestiário
                </h4>
                <p>
                  Você não precisa digitar fichas de monstros manualmente! No <strong>Compêndio Arcano</strong> ou no <strong>Livro dos Monstros</strong> da Tríade:
                </p>
                <p class="text-[11px] text-purple-200 bg-slate-900 p-2.5 rounded border border-purple-800/40">
                  Clique no botão <strong>"⚔️ Enviar ao Encontro"</strong> em qualquer card de criatura (ex: <em>Tiamat</em>, <em>Dragão Vermelho Jovem</em> ou <em>Beholder</em>). O sistema importa imediatamente a CA, PVs, atributos e dados de ataque para a batalha!
                </p>
              </div>
            </div>
          </div>
        `;

      case 2:
        return `
          <div class="space-y-6">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 class="font-arcane font-bold text-xl text-red-400 flex items-center gap-2">
                <span>🎲</span> Passo 2: Rolar Iniciativa e Definir a Ordem de Rodadas
              </h3>
              <span class="text-xs text-slate-400 font-mono">Sequenciamento de Turnos</span>
            </div>

            <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 leading-relaxed font-sans space-y-3">
              <h4 class="font-arcane font-bold text-sm text-amber-300 flex items-center gap-2">
                <span>⚡</span> O Botão Mágico: "🎲 Rolar Todas as Iniciativas"
              </h4>
              <p>
                Com apenas um clique, o Arcane Lore rola automaticamente um <strong>d20 + Modificador de Destreza</strong> para cada combatente presente no encontro. Em caso de empate de iniciativas, a engine desempata canonicamente pela maior pontuação bruta de Destreza.
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div class="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                  <span class="font-bold text-emerald-400 text-xs block">Rodada e Turno Ativo</span>
                  <p class="text-[11px] text-slate-400">O combatente ativo recebe destaque visual brilhante. O botão <strong>"Próximo Turno"</strong> avança a iniciativa e contabiliza as rodadas de 6 segundos.</p>
                </div>
                <div class="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                  <span class="font-bold text-cyan-400 text-xs block">Persistência Local-First</span>
                  <p class="text-[11px] text-slate-400">Se você fechar a janela ou recarregar o navegador, o estado exato da batalha, rodada e PVs de cada criatura permanece 100% salvo no localStorage.</p>
                </div>
              </div>
            </div>
          </div>
        `;

      case 3:
        return `
          <div class="space-y-6">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 class="font-arcane font-bold text-xl text-red-400 flex items-center gap-2">
                <span>⚔️</span> Passo 3: Desferir Ataques Automatizados Contra a CA
              </h3>
              <span class="text-xs text-slate-400 font-mono">Simulação de Ataque</span>
            </div>

            <div class="p-4 rounded-xl bg-slate-950/80 border border-red-500/30 text-xs text-slate-300 leading-relaxed font-sans space-y-3">
              <h4 class="font-arcane font-bold text-sm text-red-400">
                O Motor Tático de Confronto
              </h4>
              <p>
                No painel <strong>Confronto Tático</strong>, você opera a engine como um comandante de guerra:
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center text-xs">
                <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span class="text-slate-500 block text-[10px] uppercase font-bold">1. Atacante</span>
                  <span class="text-slate-200 font-semibold">Escolha quem ataca</span>
                </div>
                <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span class="text-slate-500 block text-[10px] uppercase font-bold">2. Arma</span>
                  <span class="text-slate-200 font-semibold">Arma ou Garra</span>
                </div>
                <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span class="text-slate-500 block text-[10px] uppercase font-bold">3. Alvo</span>
                  <span class="text-slate-200 font-semibold">Defensor e sua CA</span>
                </div>
                <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span class="text-slate-500 block text-[10px] uppercase font-bold">4. Postura</span>
                  <span class="text-slate-200 font-semibold">Normal / Vant. / Desv.</span>
                </div>
              </div>
            </div>

            <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2 text-xs font-sans">
              <h4 class="font-arcane font-bold text-sm text-amber-300">
                O Clique em "⚔️ Atacar!"
              </h4>
              <p class="text-slate-300 leading-relaxed">
                Ao disparar o ataque, a engine rola o d20 nativo, soma o bônus de ataque da arma e compara com a CA do defensor. O resultado é anunciado com feedback sonoro tático e escrito no <strong>Log de Batalha</strong>:
              </p>
              <div class="p-3 rounded-lg bg-slate-900 font-mono text-[11px] text-emerald-300 border border-slate-800 space-y-1">
                <div>[RODADA 1] Valeros atacou Goblin com Espada Longa!</div>
                <div>Rolagem: d20(15) + 5 = 20 vs CA 15 ➔ <strong class="text-amber-300">ACERTO!</strong></div>
                <div>Dano: 1d8(7) + 3 = 10 de dano cortante aplicado ao defensor!</div>
              </div>
            </div>
          </div>
        `;

      case 4:
        return `
          <div class="space-y-6">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 class="font-arcane font-bold text-xl text-red-400 flex items-center gap-2">
                <span>🩸</span> Passo 4: Resolução de Dano, Afinidades Elementais e Salvaguardas da Morte
              </h3>
              <span class="text-xs text-slate-400 font-mono">Mecânicas Avançadas SRD 5.1</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans text-slate-300 leading-relaxed">
              <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <h4 class="font-arcane font-bold text-sm text-amber-300 flex items-center gap-1.5">
                  <span>💥</span> Acertos Críticos & PV Temporários
                </h4>
                <p>
                  <strong>Acerto Crítico (20 natural):</strong> O simulador dobra automaticamente todos os dados de dano da rolagem!
                </p>
                <p>
                  <strong>PVs Temporários (Temp HP):</strong> Se o combatente possuir pontos de vida temporários (ex: magias de proteção), o dano absorvido é subtraído dos pontos temporários antes de atingir os PVs reais!
                </p>
              </div>

              <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <h4 class="font-arcane font-bold text-sm text-blue-300 flex items-center gap-1.5">
                  <span>🛡️</span> Afinidades Elementais
                </h4>
                <p>
                  A engine consulta as vulnerabilidades, resistências e imunidades do alvo em tempo real:
                </p>
                <ul class="list-disc pl-4 space-y-0.5 text-slate-400 text-[11px]">
                  <li><strong class="text-red-400">Vulnerabilidade:</strong> Dano final multiplicado por 2.</li>
                  <li><strong class="text-blue-400">Resistência:</strong> Dano final dividido por 2.</li>
                  <li><strong class="text-emerald-400">Imunidade:</strong> Dano reduzido a 0.</li>
                </ul>
              </div>
            </div>

            <!-- Death Saves Integration -->
            <div class="p-4 rounded-xl bg-gradient-to-r from-red-950/40 via-slate-950 to-red-950/40 border border-red-600/40 space-y-2 text-xs font-sans">
              <h4 class="font-arcane font-bold text-sm text-red-300 flex items-center gap-2">
                <span>💀</span> Redução a 0 PV e Salvaguardas Contra a Morte (Death Saves)
              </h4>
              <p class="text-slate-300 leading-relaxed">
                Quando um herói cai a 0 PV, a engine ativa automaticamente os contadores de <strong>Salvaguardas Contra a Morte</strong>. Em cada turno inconsciente, o jogador pode rolar o teste de sobrevivência d20:
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-[11px] pt-1 font-mono">
                <div class="p-2 rounded bg-slate-900 border border-slate-800">
                  <span class="text-emerald-400 block font-bold">10 a 19</span>
                  <span>1 Sucesso (3 estabiliza)</span>
                </div>
                <div class="p-2 rounded bg-slate-900 border border-slate-800">
                  <span class="text-red-400 block font-bold">2 a 9</span>
                  <span>1 Falha (3 morre)</span>
                </div>
                <div class="p-2 rounded bg-slate-900 border border-slate-800">
                  <span class="text-amber-300 block font-bold">20 Natural</span>
                  <span>Recupera 1 PV e Levanta!</span>
                </div>
              </div>
            </div>
          </div>
        `;

      default:
        return '';
    }
  }

  bindEvents() {
    // Rules step click
    this.rulesContainer?.querySelectorAll<any>('[data-rules-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeRulesStep = parseInt(btn.dataset.rulesStep, 10);
        sound.playClick();
        this.renderRulesGuide();
      });
    });

    // Battle step click
    this.battleContainer?.querySelectorAll<any>('[data-battle-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeBattleStep = parseInt(btn.dataset.battleStep, 10);
        sound.playClick();
        this.renderBattleTutorial();
      });
    });
  }
}

export const guides = new GuidesModule();
