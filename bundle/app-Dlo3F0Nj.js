const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./dice-3d-renderer-DL3ja6hD.js","./three-vendor-JUBVKB_I.js"])))=>i.map(i=>d[i]);
import{d as he,s as h,_ as ge,a as m,g as $,p as fe,e as l,c as A,b as ve,f as _,v as ye,h as ie,i as we}from"./crypto-BLFgnO9Q.js";import"./lucide-vendor-DsCPjKzq.js";const le="ARCANE_LORE_CODEX_STATE_V1",N={character:{name:"Valeros Nyx",race:"Meio-Elfo",class:"Feiticeiro",subclass:"Magia da Tempestade",level:5,alignment:"Caótico e Bom",xp:6500,background:"Erudito Arcano",hp:{current:38,max:38,temp:5},ac:15,speed:"9m",inspiration:!0,stats:{str:10,dex:16,con:14,int:13,wis:12,cha:18},saves:["con","cha"],deathSaves:{successes:0,failures:0},spellcasting:{ability:"cha",saveDc:15,attackBonus:7,slots:{1:{total:4,used:1},2:{total:3,used:1},3:{total:2,used:0},4:{total:0,used:0},5:{total:0,used:0},6:{total:0,used:0},7:{total:0,used:0},8:{total:0,used:0},9:{total:0,used:0}}},attacks:[{id:"atk_1",name:"Raio de Fogo (Fire Bolt)",type:"Magia / Distância",bonus:"+7",damageFormula:"2d10",damageType:"Fogo"},{id:"atk_2",name:"Adaga de Cristal Aetherial",type:"Corpo-a-Corpo",bonus:"+6",damageFormula:"1d4+3",damageType:"Perfurante"},{id:"atk_3",name:"Bola de Fogo (Fireball)",type:"Magia (3º Nível)",bonus:"CD 15 Des",damageFormula:"8d6",damageType:"Fogo em Área"},{id:"atk_4",name:"Lâmina Flamejante Rúnica",type:"Arma Mágica (Composta)",bonus:"+7",damageFormula:"1d8+3 cortante + 1d6 fogo",damageType:"Cortante + Fogo"}],currency:{cp:45,sp:80,ep:0,gp:320,pp:5},inventory:[{id:"eq_studded_leather",name:"Couro Batido Élfico",type:"armor",armorCategory:"light",baseAC:12,equipped:!0,weight:"6 kg",qty:1,desc:"Armadura de couro flexível reforçada com rebites de mithril (+3 DES = 15 CA)."},{id:"eq_shield_runic",name:"Escudo Rúnico de Carvalho",type:"shield",bonusAC:2,equipped:!1,weight:"3 kg",qty:1,desc:"Escudo rúnico que desvia ataques (+2 CA quando equipado)."},{id:"eq_ring_prot",name:"Anel de Proteção das Sombras",type:"magic_item",attunement:!0,bonusAC:1,equipped:!1,weight:"0.1 kg",qty:1,desc:"Item Mágico: Sintonização que concede +1 CA e +1 em todas as salvaguardas."},{id:"eq_plate_armor",name:"Armadura de Placas de Pedra Alta",type:"armor",armorCategory:"heavy",baseAC:18,equipped:!1,weight:"30 kg",qty:1,desc:"Armadura pesada de placas de aço rúnico. Define CA fixa em 18."},{id:"inv_1",name:"Foco Arcano (Varinha de Cristal)",type:"weapon",weight:"0.5 kg",qty:1,equipped:!0,desc:"Canalizador arcano."},{id:"inv_3",name:"Poção de Cura Maior",type:"consumable",weight:"0.6 kg",qty:3,equipped:!1,desc:"Recupera 4d4+4 PV."},{id:"inv_5",name:"Capa de Viajante Élfica",type:"gear",weight:"1 kg",qty:1,equipped:!1,desc:"Capa resistente ao frio."}],notes:"Investigando a presença do Culto do Dragão próximo ao Baluarte de Pedra Alta. O taverneiro Borok avisou sobre espiões mascarados na Taverna do Javali."},quests:[{id:"quest_1",title:"A Ascensão da Tirania Dracônica",category:"main",status:"active",patron:"Conselho de Val-Arcano",location:"Montanhas da Espada / Abismo",difficulty:"Mortal",rewards:"2.500 PO, Pergaminho de Desejo, Artefato Rúnico",description:"O Culto do Dragão está coletando máscaras dracônicas para libertar Tiamat de seu cárcere nos Nove Infernos.",objectives:[{id:"obj_1",text:"Infiltrar-se no acampamento do Culto na ravina",completed:!0},{id:"obj_2",text:"Recuperar o tomo secreto de rituais de invocação",completed:!1},{id:"obj_3",text:"Impedir o ritual de sangue no templo vulcânico",completed:!1}]},{id:"quest_2",title:"O Enigma da Estalagem Última Luz",category:"side",status:"active",patron:"Guardião Silvestre Elenor",location:"Floresta dos Elfos",difficulty:"Adepto",rewards:"400 PO, Manto do Deslocador",description:"Estranhas sombras têm cercado a barreira mágica da estalagem após o pôr do sol. Os animais da floresta fogem em pânico.",objectives:[{id:"obj_2_1",text:"Interrogar os viajantes refugiados na taverna",completed:!0},{id:"obj_2_2",text:"Investigar os totens de corrupção ao redor do perímetro",completed:!1}]},{id:"quest_3",title:"Caçada: O Olho Espreitador",category:"bounty",status:"active",patron:"Guilda dos Harpas",location:"Subsolo de Pedra Alta",difficulty:"Mestre",rewards:"1.200 PO, Reconhecimento dos Harpas",description:"Um Beholder solitário tomou controle das catacumbas abandonadas e está escravizando guardas locais.",objectives:[{id:"obj_3_1",text:"Localizar a entrada secreta no esgoto",completed:!0},{id:"obj_3_2",text:"Derrotar o Tirano dos Olhos e libertar os reféns",completed:!1}]}],combat:{active:!0,round:1,currentTurnIndex:0,combatants:[{id:"c_valeros",name:"Valeros (Jogador)",isPlayer:!0,initiative:19,hp:38,maxHp:38,ac:15,conditions:["Concentrando"],deathSaves:{successes:0,failures:0},damageImmunities:[],damageResistances:[],damageVulnerabilities:[]},{id:"c_patrulheiro",name:"Patrulheiro Elfo Silvestre",isPlayer:!1,initiative:16,hp:52,maxHp:52,ac:16,conditions:[],deathSaves:{successes:0,failures:0},damageImmunities:["Veneno"],damageResistances:["Frio"],damageVulnerabilities:[]},{id:"c_cultista",name:"Fanático do Culto do Dragão",isPlayer:!1,initiative:12,hp:33,maxHp:33,ac:13,conditions:["Amedrontado"],deathSaves:{successes:0,failures:0},damageImmunities:[],damageResistances:["Cortante"],damageVulnerabilities:["Fogo"]}]},diceHistory:[],settings:{soundMuted:!1,theme:"dark-arcane",activeTab:"character"}};class Ce{subscribers;state;_saveDebounced;constructor(){this.subscribers=new Map,this.state=this._loadInitialState(),this._saveDebounced=he(()=>this._persistState(),300)}_loadInitialState(){try{const e=typeof localStorage<"u"?localStorage.getItem(le):null;if(e){const t=JSON.parse(e);return{...N,...t,character:{...N.character,...t.character||{}},combat:{...N.combat,...t.combat||{}},settings:{...N.settings,...t.settings||{}}}}}catch(e){console.warn("Erro ao carregar estado do LocalStorage:",e)}return JSON.parse(JSON.stringify(N))}_persistState(){try{typeof localStorage<"u"&&localStorage.setItem(le,JSON.stringify(this.state))}catch(e){console.error("Falha ao salvar no LocalStorage:",e),h("Falha no armazenamento local!","warning")}}getState(){return this.state}subscribe(e,t){return this.subscribers.has(e)||this.subscribers.set(e,new Set),this.subscribers.get(e).add(t),()=>this.subscribers.get(e).delete(t)}emit(e,t){this.subscribers.has(e)&&this.subscribers.get(e).forEach(a=>{try{a(t,this.state)}catch(s){console.error(`Erro no listener do evento ${e}:`,s)}}),this.subscribers.has("*")&&this.subscribers.get("*").forEach(a=>a(e,t,this.state))}updateCharacter(e){this.state.character={...this.state.character,...e},this._saveDebounced(),this.emit("character:updated",this.state.character)}updateQuests(e){this.state.quests=e,this._saveDebounced(),this.emit("quests:updated",this.state.quests)}updateCombat(e){this.state.combat={...this.state.combat,...e},this._saveDebounced(),this.emit("combat:updated",this.state.combat)}addDiceRoll(e){this.state.diceHistory.unshift(e),this.state.diceHistory.length>50&&this.state.diceHistory.pop(),this._saveDebounced(),this.emit("dice:rolled",e)}clearDiceHistory(){this.state.diceHistory=[],this._saveDebounced(),this.emit("dice:history_cleared",null)}updateSettings(e){this.state.settings={...this.state.settings,...e},this._saveDebounced(),this.emit("settings:updated",this.state.settings)}exportData(){return JSON.stringify(this.state,null,2)}importData(e){try{const t=JSON.parse(e);if(!t.character||!t.quests)throw new Error("Formato de dados inválido para o Arcane Nexus.");return this.state={...N,...t},this._persistState(),this.emit("state:imported",this.state),h("Dados restaurados com sucesso!","success"),!0}catch(t){return console.error("Falha ao importar dados:",t),h("Erro ao importar arquivo JSON: formato inválido!","danger"),!1}}resetToDefaults(){this.state=JSON.parse(JSON.stringify(N)),this._persistState(),this.emit("state:reset",this.state),h("Base de dados restaurada para o padrão!","info")}}const b=new Ce;class Se{container=null;currentMode="normal";currentModifier=0;dice3D=null;_dice3DLoading=!1;constructor(){this.container=null,this.currentMode="normal",this.currentModifier=0}init(e="dice-view"){this.container=document.getElementById(e),this.container&&(this.render(),this.bindEvents(),b.subscribe("dice:rolled",()=>this.renderHistory()),b.subscribe("dice:history_cleared",()=>this.renderHistory()))}render(){this.container.innerHTML=`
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
                <button id="btn-mode-normal" class="px-3 py-1.5 rounded font-semibold transition-all ${this.currentMode==="normal"?"bg-amber-500 text-black shadow":"text-slate-300 hover:text-white"}">
                  Normal
                </button>
                <button id="btn-mode-adv" class="px-3 py-1.5 rounded font-semibold transition-all ${this.currentMode==="advantage"?"bg-emerald-500 text-black shadow":"text-slate-300 hover:text-white"}">
                  Vantagem
                </button>
                <button id="btn-mode-disadv" class="px-3 py-1.5 rounded font-semibold transition-all ${this.currentMode==="disadvantage"?"bg-red-500 text-black shadow":"text-slate-300 hover:text-white"}">
                  Desvantagem
                </button>
              </div>
            </div>

            <!-- Polyhedral Buttons -->
            <div class="grid grid-cols-4 sm:grid-cols-7 gap-3 mb-6">
              ${[{die:4,label:"d4",desc:"Dano / Dardo"},{die:6,label:"d6",desc:"Espada / Fogo"},{die:8,label:"d8",desc:"Cura / Arco"},{die:10,label:"d10",desc:"Raio de Fogo"},{die:12,label:"d12",desc:"Machado Grande"},{die:20,label:"d20",desc:"Teste / Ataque"},{die:100,label:"d100",desc:"Porcentagem"}].map(e=>`
                <button 
                  data-die="${e.die}" 
                  class="die-trigger group relative flex flex-col items-center justify-center p-3 rounded-xl bg-slate-900/80 border border-slate-700/80 hover:border-amber-400/70 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10">
                  <span class="text-xl sm:text-2xl font-black font-arcane text-amber-300 group-hover:scale-110 transition-transform">
                    ${e.label}
                  </span>
                  <span class="text-[10px] text-slate-400 mt-1 text-center font-medium">${e.desc}</span>
                </button>
              `).join("")}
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
    `,this.renderHistory(),this.initCanvas()}initCanvas(){const e=document.getElementById("dice-canvas");e&&e.parentElement&&(e.width=e.parentElement.clientWidth,e.height=e.parentElement.clientHeight),document.getElementById("dice-3d-wrap")&&!this._dice3DLoading&&(this.dice3D?.dispose(),this.dice3D=null,this._dice3DLoading=!0,ge(async()=>{const{createDice3DRenderer:a}=await import("./dice-3d-renderer-DL3ja6hD.js");return{createDice3DRenderer:a}},__vite__mapDeps([0,1]),import.meta.url).then(({createDice3DRenderer:a})=>{const s=document.getElementById("dice-3d-wrap");s&&(this.dice3D=a(s))}).catch(()=>{}).finally(()=>{this._dice3DLoading=!1}))}bindEvents(){const e=document.getElementById("btn-mode-normal"),t=document.getElementById("btn-mode-adv"),a=document.getElementById("btn-mode-disadv");e?.addEventListener("click",()=>this.setMode("normal")),t?.addEventListener("click",()=>this.setMode("advantage")),a?.addEventListener("click",()=>this.setMode("disadvantage")),this.container.querySelectorAll(".die-trigger").forEach(r=>{r.addEventListener("click",()=>{const o=parseInt(r.dataset.die,10);this.rollSingleDie(o)})});const s=document.getElementById("input-quick-modifier");document.getElementById("btn-mod-add")?.addEventListener("click",()=>{this.currentModifier++,s&&(s.value=String(this.currentModifier))}),document.getElementById("btn-mod-sub")?.addEventListener("click",()=>{this.currentModifier--,s&&(s.value=String(this.currentModifier))}),s?.addEventListener("change",r=>{this.currentModifier=parseInt(r.target.value,10)||0}),document.getElementById("btn-roll-formula")?.addEventListener("click",()=>{const r=document.getElementById("input-custom-formula");r&&r.value.trim()&&(this.rollFormula(r.value.trim(),"Fórmula Customizada"),r.value="")}),document.getElementById("btn-clear-history")?.addEventListener("click",()=>{b.clearDiceHistory()})}setMode(e){this.currentMode=e,this.render(),this.bindEvents(),m.playClick()}rollSingleDie(e,t=null){m.playDiceRoll();let a=Math.floor(Math.random()*e)+1,s=Math.floor(Math.random()*e)+1,r=a,o=null,n="normal";e===20&&this.currentMode==="advantage"?(r=Math.max(a,s),o=Math.min(a,s),n="advantage"):e===20&&this.currentMode==="disadvantage"&&(r=Math.min(a,s),o=Math.max(a,s),n="disadvantage");const d=this.currentModifier,i=r+d,c=e===20&&r===20,p=e===20&&r===1,u={id:$("roll"),timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}),label:t||`d${e}`,sides:e,rolls:o!==null?[r,o]:[r],chosenRoll:r,droppedRoll:o,modifier:d,total:i,rollType:n,isCrit:c,isFumble:p};this.displayRollResult(u),b.addDiceRoll(u)}rollFormula(e,t="Rolagem Manual"){const a=fe(e);if(!a){h("Fórmula inválida! Use o formato XdY+Z (ex: 2d6+3)","warning");return}m.playDiceRoll();const s=[];for(let c=0;c<a.count;c++)s.push(Math.floor(Math.random()*a.sides)+1);const r=s.reduce((c,p)=>c+p,0),o=r+a.modifier,n=a.sides===20&&a.count===1&&s[0]===20,d=a.sides===20&&a.count===1&&s[0]===1,i={id:$("roll"),timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}),label:`${t} (${e})`,sides:a.sides,rolls:s,chosenRoll:r,droppedRoll:null,modifier:a.modifier,total:o,rollType:"formula",isCrit:n,isFumble:d};this.displayRollResult(i),b.addDiceRoll(i)}displayRollResult(e){const t=document.getElementById("dice-stage-content"),a=document.getElementById("dice-stage");if(!t||!a)return;a.classList.remove("dice-critical","dice-fumble"),e.isCrit?(m.playCriticalHit(),a.classList.add("dice-critical")):e.isFumble&&(m.playFumble(),a.classList.add("dice-fumble"));let s="";e.isCrit?s='<span class="px-3 py-1 text-xs font-black tracking-widest uppercase bg-amber-500 text-black rounded-full shadow-lg animate-bounce">⚡ ACERTO CRÍTICO! (20 Natural)</span>':e.isFumble?s='<span class="px-3 py-1 text-xs font-black tracking-widest uppercase bg-red-600 text-white rounded-full shadow-lg animate-pulse">💀 FALHA CRÍTICA! (1 Natural)</span>':e.rollType==="advantage"?s='<span class="px-2.5 py-0.5 text-[11px] font-semibold bg-emerald-900/60 text-emerald-300 border border-emerald-500/40 rounded-full">Vantagem</span>':e.rollType==="disadvantage"&&(s='<span class="px-2.5 py-0.5 text-[11px] font-semibold bg-red-900/60 text-red-300 border border-red-500/40 rounded-full">Desvantagem</span>');let r="";e.droppedRoll!==null?r=`[Escolhido: <strong class="text-amber-300">${e.chosenRoll}</strong>, Ignorado: <span class="line-through text-slate-500">${e.droppedRoll}</span>]`:e.rolls.length>1?r=`[${e.rolls.join(" + ")}]`:r=`[${e.chosenRoll}]`;const o=e.modifier>=0?`+ ${e.modifier}`:`- ${Math.abs(e.modifier)}`;e.modifier!==0&&(r+=` ${o}`),t.innerHTML=`
      <div class="dice-rolling">
        ${s?`<div class="mb-3">${s}</div>`:""}
        
        <div class="text-6xl sm:text-7xl font-black font-arcane ${e.isCrit?"text-amber-400 glow-gold":e.isFumble?"text-red-500 glow-crimson":"text-slate-100"} mb-2">
          ${e.total}
        </div>

        <div class="text-sm font-medium text-slate-300 mb-1 font-mono">
          ${r}
        </div>

        <div class="text-xs font-semibold text-amber-500/80 uppercase tracking-wider">
          ${l(e.label)}
        </div>
      </div>
    `,this.dice3D?.rollDie({sides:e.sides||20,isCrit:!!e.isCrit,isFumble:!!e.isFumble}),this.burstParticles(e.isCrit?"#f59e0b":e.isFumble?"#ef4444":"#a855f7")}burstParticles(e){const t=document.getElementById("dice-canvas");if(!t||!t.parentElement)return;const a=t.getContext("2d");if(!a)return;const s=t.width=t.parentElement.clientWidth,r=t.height=t.parentElement.clientHeight,o=[],n=35;for(let i=0;i<n;i++){const c=Math.random()*Math.PI*2,p=2+Math.random()*5;o.push({x:s/2,y:r/2,vx:Math.cos(c)*p,vy:Math.sin(c)*p,radius:2+Math.random()*3,alpha:1,color:e})}function d(){a.clearRect(0,0,s,r);let i=!1;o.forEach(c=>{c.x+=c.vx,c.y+=c.vy,c.alpha-=.025,c.alpha>0&&(i=!0,a.beginPath(),a.arc(c.x,c.y,c.radius,0,Math.PI*2),a.fillStyle=c.color,a.globalAlpha=Math.max(0,c.alpha),a.fill())}),i?requestAnimationFrame(d):a.clearRect(0,0,s,r)}requestAnimationFrame(d)}renderHistory(){const e=document.getElementById("dice-history-list");if(!e)return;const t=b.getState().diceHistory;if(t.length===0){e.innerHTML=`
        <div class="text-center py-12 text-slate-500 text-xs">
          Nenhuma rolagem gravada ainda. Lance os dados!
        </div>
      `;return}e.innerHTML=t.map(a=>`
      <div class="p-2.5 rounded-lg bg-slate-900/90 border ${a.isCrit?"border-amber-500/60 bg-amber-950/20":a.isFumble?"border-red-500/60 bg-red-950/20":"border-slate-800"} flex items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-8 h-8 rounded-lg flex items-center justify-center font-arcane font-black text-sm ${a.isCrit?"bg-amber-500 text-black shadow":a.isFumble?"bg-red-600 text-white shadow":"bg-slate-800 text-amber-300"}">
            ${a.total}
          </span>
          <div class="truncate">
            <div class="font-semibold text-slate-200 truncate flex items-center gap-1.5">
              ${l(a.label)}
              ${a.isCrit?'<span class="text-[10px] text-amber-400 font-bold">★ CRÍTICO</span>':""}
              ${a.isFumble?'<span class="text-[10px] text-red-400 font-bold">☠ FALHA</span>':""}
            </div>
            <div class="text-[11px] text-slate-400 font-mono">
              [${a.rolls.join(", ")}] ${a.modifier?a.modifier>0?`+${a.modifier}`:a.modifier:""}
            </div>
          </div>
        </div>
        <span class="text-[10px] text-slate-500 whitespace-nowrap">${a.timestamp}</span>
      </div>
    `).join("")}}const I=new Se,$e=[{id:"eq_studded_leather",name:"Couro Batido Élfico",type:"armor",armorCategory:"light",baseAC:12,equipped:!0,weight:"6 kg",qty:1,desc:"Armadura de couro flexível reforçada com rebites de mithril. Permite agilidade total."},{id:"eq_shield_runic",name:"Escudo Rúnico de Carvalho",type:"shield",bonusAC:2,equipped:!1,weight:"3 kg",qty:1,desc:"Escudo reforçado com brasão arcano que desvia flechas e lâminas (+2 CA)."},{id:"eq_plate_armor",name:"Armadura de Placas de Pedra Alta",type:"armor",armorCategory:"heavy",baseAC:18,equipped:!1,weight:"30 kg",qty:1,desc:"Placas de aço negro polido que cobrem todo o corpo. Ignora bônus de destreza."},{id:"eq_scale_mail",name:"Cota de Escamas Dracônicas",type:"armor",armorCategory:"medium",baseAC:14,equipped:!1,weight:"20 kg",qty:1,desc:"Armadura média feita de anéis e placas entrelaçadas. Bônus de Destreza limitado a +2."},{id:"eq_ring_prot",name:"Anel de Proteção das Sombras",type:"magic_item",attunement:!0,bonusAC:1,equipped:!1,weight:"0.1 kg",qty:1,desc:"Item Mágico (Sintonização): Concede +1 na Classe de Armadura e em todas as salvaguardas."},{id:"eq_staff_crystal",name:"Cajado de Cristal Aetherial",type:"weapon",bonusAttack:"+7",damageFormula:"1d6+3",damageType:"Contundente / Arcano",equipped:!0,weight:"2 kg",qty:1,desc:"Foco arcano canalizador de energia elemental e arma de combate corpo-a-corpo."},{id:"eq_potion_heal",name:"Poção de Cura Maior",type:"consumable",healFormula:"4d4+4",equipped:!1,weight:"0.5 kg",qty:3,desc:"Líquido vermelho rubi. Recupera 4d4 + 4 pontos de vida instantaneamente."}];class ke{subscribers;_lastDexMod;constructor(){this.subscribers=new Set,this._lastDexMod=0}init(){const e=b.getState().character;this._lastDexMod=A(e.stats?.dex),!e.inventory||e.inventory.length===0||!e.inventory[0].type?this._seedInitialInventory():this.recalculateAndSync(),b.subscribe("character:updated",t=>{const a=A(t.stats?.dex);this._lastDexMod!==a&&(this._lastDexMod=a,this.recalculateAndSync(!1))})}_seedInitialInventory(){b.updateCharacter({inventory:JSON.parse(JSON.stringify($e))}),this.recalculateAndSync(!0)}calculateCanonicalAC(e){const t=e||b.getState().character,a=A(t.stats?.dex||10),s=t.inventory||[],r=s.find(g=>g.type==="armor"&&g.equipped),o=s.find(g=>g.type==="shield"&&g.equipped),n=s.filter(g=>g.type==="magic_item"&&g.equipped&&(g.bonusAC||0)>0).reduce((g,f)=>g+(f.bonusAC||0),0);let d=10,i=a,c="Sem Armadura";if(r){const g=(r.armorCategory||"light").toLowerCase();d=r.baseAC||11,g==="light"?(c=`Armadura Leve (${r.name})`,i=a):g==="medium"?(c=`Armadura Média (${r.name})`,i=Math.min(a,2)):g==="heavy"&&(c=`Armadura Pesada (${r.name})`,i=0)}const p=o?o.bonusAC||2:0,u=d+i+p+n;let x=`${d} [Base]`;return i!==0&&(x+=` + ${i} [Des]`),p>0&&(x+=` + ${p} [Escudo]`),n>0&&(x+=` + ${n} [Mágico]`),x+=` = ${u} CA`,{totalAC:u,baseAC:d,dexContribution:i,shieldBonus:p,magicBonuses:n,categoryLabel:c,equippedArmor:r,equippedShield:o,formulaString:x}}toggleEquip(e){const t=b.getState().character,a=[...t.inventory||[]],s=a.find(n=>n.id===e);if(!s)return;const r=!s.equipped;r&&s.type==="armor"&&a.forEach(n=>{n.type==="armor"&&n.id!==e&&(n.equipped=!1)}),r&&s.type==="shield"&&a.forEach(n=>{n.type==="shield"&&n.id!==e&&(n.equipped=!1)}),s.equipped=r;const o=this.calculateCanonicalAC({...t,inventory:a});b.updateCharacter({ac:o.totalAC,inventory:a}),m.playClick(),r?h(`Equipado: ${s.name}! Nova CA: ${o.totalAC}`,"success"):h(`Desequipado: ${s.name}. Nova CA: ${o.totalAC}`,"info"),this._notify()}addItem(e){const t=b.getState().character,a={id:$("eq"),name:e.name,type:e.type||"gear",armorCategory:e.armorCategory||"light",baseAC:parseInt(e.baseAC,10)||0,bonusAC:parseInt(e.bonusAC,10)||0,weight:e.weight||"1 kg",qty:parseInt(e.qty,10)||1,equipped:!1,desc:e.desc||""},s=[...t.inventory||[],a];b.updateCharacter({inventory:s}),h(`"${a.name}" adicionado ao inventário!`,"info"),this._notify()}deleteItem(e){const t=b.getState().character,a=(t.inventory||[]).filter(r=>r.id!==e),s=this.calculateCanonicalAC({...t,inventory:a});b.updateCharacter({ac:s.totalAC,inventory:a}),h("Item removido do inventário.","info"),this._notify()}recalculateAndSync(e=!1){const t=b.getState().character,a=this.calculateCanonicalAC(t);t.ac!==a.totalAC&&(b.updateCharacter({ac:a.totalAC}),e||h(`CA atualizada: ${a.totalAC} (${a.formulaString})`,"info"))}subscribe(e){return this.subscribers.add(e),()=>this.subscribers.delete(e)}_notify(){this.subscribers.forEach(e=>e())}}const F=new ke;class Ee{container=null;constructor(){this.container=null}init(e="character-view"){this.container=document.getElementById(e),this.container&&(F.init(),this.render(),this.bindEvents(),F.subscribe(()=>{this.render(),this.bindEvents()}),b.subscribe("character:updated",()=>{}),b.subscribe("state:imported",()=>{this.render(),this.bindEvents()}),b.subscribe("state:reset",()=>{this.render(),this.bindEvents()}))}render(){const e=b.getState().character,t=ve(e.level),a=`+${t}`,s=F.calculateCanonicalAC(e),r=[{key:"str",label:"Força (STR)",desc:"Poder físico e capacidade de carga"},{key:"dex",label:"Destreza (DEX)",desc:"Agilidade, reflexos e equilíbrio"},{key:"con",label:"Constituição (CON)",desc:"Vigor, saúde e concentração"},{key:"int",label:"Inteligência (INT)",desc:"Memória e raciocínio arcano"},{key:"wis",label:"Sabedoria (WIS)",desc:"Intuição, percepção e força de vontade"},{key:"cha",label:"Carisma (CHA)",desc:"Força de personalidade e persuasão"}];this.container.innerHTML=`
      <div class="space-y-6">

        <!-- Header Card: Character Bio & Rest Actions -->
        <div class="arcane-panel p-5 rounded-xl border border-amber-500/20">
          <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-purple-600/30 border border-amber-500/40 flex items-center justify-center text-2xl shadow-inner font-arcane text-amber-300 font-bold">
                ${e.name.charAt(0)}
              </div>
              <div>
                <input 
                  type="text" 
                  id="char-name" 
                  value="${l(e.name)}" 
                  class="bg-transparent text-xl sm:text-2xl font-black font-arcane text-amber-300 focus:outline-none focus:border-b border-amber-500 transition-all w-full max-w-xs"
                />
                <div class="text-xs text-slate-400 flex flex-wrap items-center gap-2 mt-0.5">
                  <span>${l(e.race)}</span>
                  <span>•</span>
                  <span class="text-purple-400 font-medium">${l(e.class)} (${l(e.subclass)})</span>
                  <span>•</span>
                  <span class="text-amber-400 font-bold">Nível ${e.level}</span>
                </div>
              </div>
            </div>

            <!-- Quick Rest & Inspiration Actions -->
            <div class="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-end">
              <button 
                id="btn-inspiration" 
                class="px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all ${e.inspiration?"bg-amber-500/20 border-amber-500 text-amber-300 shadow-md shadow-amber-500/20":"bg-slate-900 border-slate-700 text-slate-400"}">
                <span>🌟</span> Inspiração
              </button>

              <button 
                id="btn-short-rest" 
                class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-medium text-slate-200 transition-all">
                ⛺ Descanso Curto
              </button>

              <button 
                id="btn-long-rest" 
                class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-800 to-indigo-900 hover:from-purple-700 hover:to-indigo-800 border border-purple-500/40 text-xs font-bold text-white transition-all shadow">
                🛡️ Descanso Longo
              </button>
            </div>

          </div>

          <!-- Secondary Bio Details -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 text-xs">
            <div>
              <span class="text-slate-400 block text-[11px]">Tendência</span>
              <input type="text" id="char-alignment" value="${l(e.alignment)}" class="bg-transparent text-slate-200 font-medium border-b border-transparent hover:border-slate-700 focus:border-amber-500 focus:outline-none w-full" />
            </div>
            <div>
              <span class="text-slate-400 block text-[11px]">Antecedente</span>
              <input type="text" id="char-background" value="${l(e.background)}" class="bg-transparent text-slate-200 font-medium border-b border-transparent hover:border-slate-700 focus:border-amber-500 focus:outline-none w-full" />
            </div>
            <div>
              <span class="text-slate-400 block text-[11px]">Pontos de Experiência (XP)</span>
              <input type="number" id="char-xp" value="${e.xp}" class="bg-transparent text-slate-200 font-medium border-b border-transparent hover:border-slate-700 focus:border-amber-500 focus:outline-none w-full" />
            </div>
            <div>
              <span class="text-slate-400 block text-[11px]">Bônus de Proficiência</span>
              <span class="font-bold text-amber-400 text-sm">${a}</span>
            </div>
          </div>
        </div>

        <!-- Vital Combat Stats Banner -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          
          <!-- Hit Points (PV) -->
          <div class="arcane-panel p-3.5 rounded-xl border border-red-500/30 col-span-2 sm:col-span-1">
            <div class="flex items-center justify-between text-xs text-red-300 font-semibold mb-1">
              <span>❤️ Pontos de Vida</span>
              <span class="text-[10px] text-slate-400">Max: ${e.hp.max}</span>
            </div>
            <div class="flex items-baseline gap-2">
              <input 
                type="number" 
                id="char-hp-current" 
                value="${e.hp.current}" 
                class="w-16 text-2xl font-black font-arcane text-red-400 bg-transparent border-b border-red-500/50 text-center focus:outline-none focus:border-red-400"
              />
              <span class="text-slate-400 text-sm">/</span>
              <input 
                type="number" 
                id="char-hp-max" 
                value="${e.hp.max}" 
                class="w-14 text-sm font-semibold text-slate-300 bg-transparent border-b border-slate-700 text-center focus:outline-none"
              />
            </div>
            <!-- Quick HP adjustment buttons -->
            <div class="flex gap-1 mt-2">
              <button data-hp-delta="-5" class="hp-delta-btn flex-1 py-0.5 bg-red-950/60 hover:bg-red-900/80 text-[10px] text-red-200 rounded font-bold border border-red-800/50">-5</button>
              <button data-hp-delta="-1" class="hp-delta-btn flex-1 py-0.5 bg-red-950/60 hover:bg-red-900/80 text-[10px] text-red-200 rounded font-bold border border-red-800/50">-1</button>
              <button data-hp-delta="+1" class="hp-delta-btn flex-1 py-0.5 bg-emerald-950/60 hover:bg-emerald-900/80 text-[10px] text-emerald-200 rounded font-bold border border-emerald-800/50">+1</button>
              <button data-hp-delta="+5" class="hp-delta-btn flex-1 py-0.5 bg-emerald-950/60 hover:bg-emerald-900/80 text-[10px] text-emerald-200 rounded font-bold border border-emerald-800/50">+5</button>
            </div>
          </div>

          <!-- Temp HP -->
          <div class="arcane-panel p-3.5 rounded-xl border border-blue-500/30">
            <div class="text-xs text-blue-300 font-semibold mb-1">🛡️ PV Temporário</div>
            <input 
              type="number" 
              id="char-hp-temp" 
              value="${e.hp.temp}" 
              class="w-full text-2xl font-black font-arcane text-blue-400 bg-transparent border-b border-blue-500/50 text-center focus:outline-none"
            />
            <span class="text-[10px] text-slate-400 block text-center mt-1">Escudo de dano</span>
          </div>

          <!-- Armor Class (CA) -->
          <div class="arcane-panel p-3.5 rounded-xl border border-amber-500/30">
            <div class="text-xs text-amber-300 font-semibold mb-1 flex items-center justify-between">
              <span>⚔️ Classe de Armadura</span>
              <span class="text-[9px] text-amber-400 font-mono">SRD 5.1</span>
            </div>
            <div class="w-full text-2xl font-black font-arcane text-amber-400 text-center py-0.5">
              ${s.totalAC}
            </div>
            <span class="text-[10px] text-slate-400 block text-center mt-1 truncate" title="${l(s.formulaString)}">${l(s.categoryLabel)}</span>
          </div>

          <!-- Initiative Bonus -->
          <div class="arcane-panel p-3.5 rounded-xl border border-purple-500/30 cursor-pointer group" id="btn-roll-init">
            <div class="text-xs text-purple-300 font-semibold mb-1 flex items-center justify-between">
              <span>⚡ Iniciativa</span>
              <span class="text-[10px] text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">Rolar 🎲</span>
            </div>
            <div class="text-2xl font-black font-arcane text-purple-400 text-center">
              ${_(e.stats.dex)}
            </div>
            <span class="text-[10px] text-slate-400 block text-center mt-1">Baseada em DEX</span>
          </div>

          <!-- Speed -->
          <div class="arcane-panel p-3.5 rounded-xl border border-emerald-500/30">
            <div class="text-xs text-emerald-300 font-semibold mb-1">🏃 Deslocamento</div>
            <input 
              type="text" 
              id="char-speed" 
              value="${l(e.speed)}" 
              class="w-full text-xl font-black font-arcane text-emerald-400 bg-transparent border-b border-emerald-500/50 text-center focus:outline-none"
            />
            <span class="text-[10px] text-slate-400 block text-center mt-1">Por rodada</span>
          </div>

          <!-- Death Saves -->
          <div class="arcane-panel p-3.5 rounded-xl border border-slate-700">
            <div class="text-xs text-slate-300 font-semibold mb-1.5 flex items-center justify-between">
              <span>☠️ Salvaguarda Morte</span>
            </div>
            <!-- Successes -->
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-[10px] text-emerald-400 font-bold">SUC</span>
              <div class="flex gap-1.5">
                ${[1,2,3].map(o=>`
                  <div 
                    data-type="success" 
                    data-index="${o}" 
                    class="death-save-dot death-save-success ${e.deathSaves.successes>=o?"active":""}">
                  </div>
                `).join("")}
              </div>
            </div>
            <!-- Failures -->
            <div class="flex items-center justify-between">
              <span class="text-[10px] text-red-400 font-bold">FAL</span>
              <div class="flex gap-1.5">
                ${[1,2,3].map(o=>`
                  <div 
                    data-type="failure" 
                    data-index="${o}" 
                    class="death-save-dot death-save-failure ${e.deathSaves.failures>=o?"active":""}">
                  </div>
                `).join("")}
              </div>
            </div>
          </div>

        </div>

        <!-- Attributes Matrix & Saving Throws -->
        <div class="arcane-panel p-5 rounded-xl border border-amber-500/20">
          <h4 class="font-arcane font-bold text-amber-300 text-sm mb-4 flex items-center gap-2">
            <span>🏛️</span> Atributos & Testes de Resistência
          </h4>

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            ${r.map(o=>{const n=e.stats[o.key]||10,d=_(n),i=A(n),c=(e.saves||[]).includes(o.key),p=c?i+t:i,u=p>=0?`+${p}`:`${p}`;return`
                <div class="stat-box flex flex-col justify-between">
                  <div class="text-[11px] font-bold text-slate-300 uppercase tracking-wider">${o.key}</div>
                  
                  <!-- Clickable Modifier for Attribute Check Roll -->
                  <button 
                    data-roll-attr="${o.key}" 
                    data-mod="${i}"
                    title="Rolar Teste de ${o.label}"
                    class="my-1 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-500/60 transition-all">
                    <span class="text-2xl font-black font-arcane text-amber-300 block">${d}</span>
                    <span class="text-[10px] text-slate-400 font-mono">Rolar 🎲</span>
                  </button>

                  <!-- Editable Base Score -->
                  <div class="flex items-center justify-center gap-1 mt-1">
                    <span class="text-[10px] text-slate-500">Valor:</span>
                    <input 
                      type="number" 
                      data-attr-key="${o.key}" 
                      value="${n}" 
                      class="attr-input w-10 text-center text-xs font-bold text-slate-200 bg-slate-950 border border-slate-700 rounded py-0.5 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <!-- Saving Throw Row -->
                  <div class="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                    <label class="flex items-center gap-1 cursor-pointer">
                      <input 
                        type="checkbox" 
                        data-save-key="${o.key}" 
                        ${c?"checked":""} 
                        class="arcane-checkbox w-3.5 h-3.5"
                      />
                      <span class="text-slate-400 text-[10px]">Salva</span>
                    </label>
                    <button 
                      data-roll-save="${o.key}" 
                      data-save-mod="${p}"
                      title="Rolar Salvaguarda de ${o.key.toUpperCase()}"
                      class="font-bold font-mono text-purple-300 hover:text-amber-300">
                      ${u}
                    </button>
                  </div>
                </div>
              `}).join("")}
          </div>
        </div>

        <!-- Attacks & Spells Section -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- Attacks / Weapons (Col 7) -->
          <div class="lg:col-span-7 arcane-panel p-5 rounded-xl border border-amber-500/20 space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="font-arcane font-bold text-amber-300 text-sm flex items-center gap-2">
                <span>⚔️</span> Ataques & Ações de Combate
              </h4>
              <button id="btn-add-attack" class="px-2.5 py-1 text-xs font-semibold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-lg transition-all">
                + Novo Ataque
              </button>
            </div>

            <div class="space-y-3" id="attacks-list">
              ${e.attacks.map(o=>`
                <div class="p-3 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div class="min-w-0">
                    <div class="font-semibold text-slate-100 text-sm truncate">${l(o.name)}</div>
                    <div class="text-xs text-slate-400 flex items-center gap-2">
                      <span class="text-purple-400">${l(o.type)}</span>
                      <span>•</span>
                      <span>Dano: <strong class="text-amber-300 font-mono">${l(o.damageFormula)}</strong> (${l(o.damageType)})</span>
                    </div>
                  </div>

                  <div class="flex items-center gap-2 self-end sm:self-center">
                    <button 
                      data-roll-attack="${l(o.name)}" 
                      data-attack-bonus="${l(o.bonus)}"
                      class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400 text-xs font-semibold text-amber-300 transition-all">
                      Ataque (${o.bonus}) 🎲
                    </button>
                    <button 
                      data-roll-damage="${l(o.name)}" 
                      data-damage-formula="${l(o.damageFormula)}"
                      class="px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-red-950 to-red-900 hover:from-red-900 hover:to-red-800 border border-red-700/60 text-xs font-semibold text-red-200 transition-all">
                      Dano 💥
                    </button>
                    <button 
                      data-delete-attack="${o.id}"
                      class="text-slate-500 hover:text-red-400 p-1 text-xs" title="Remover">
                      ✕
                    </button>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Spell Slots Matrix (Col 5) -->
          <div class="lg:col-span-5 arcane-panel p-5 rounded-xl border border-purple-500/20 space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="font-arcane font-bold text-purple-300 text-sm flex items-center gap-2">
                <span>🔮</span> Espaços de Magia
              </h4>
              <div class="text-xs text-slate-400">
                CD Salva: <strong class="text-amber-400">${e.spellcasting.saveDc}</strong> | Bônus: <strong class="text-purple-400">+${e.spellcasting.attackBonus}</strong>
              </div>
            </div>

            <div class="space-y-2.5 text-xs">
              ${[1,2,3,4,5].map(o=>{const n=e.spellcasting.slots[o]||{total:0,used:0};return`
                  <div class="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 flex items-center justify-between">
                    <span class="font-semibold text-slate-300">${o}º Círculo</span>
                    
                    <div class="flex items-center gap-2">
                      <span class="text-slate-400 text-[11px]">Total:</span>
                      <input 
                        type="number" 
                        data-slot-total="${o}" 
                        value="${n.total}" 
                        min="0" 
                        max="9" 
                        class="w-8 text-center py-0.5 bg-slate-950 border border-slate-700 rounded font-bold text-slate-200"
                      />
                      
                      <!-- Interactive Slot Bubbles -->
                      <div class="flex gap-1 ml-2">
                        ${Array.from({length:n.total}).map((d,i)=>{const c=i<n.used;return`
                            <button 
                              data-toggle-slot="${o}" 
                              data-slot-idx="${i}"
                              title="${c?"Espaço Gasto":"Espaço Disponível"}"
                              class="w-5 h-5 rounded-full border transition-all ${c?"bg-slate-800 border-slate-700 opacity-40":"bg-purple-600 border-purple-400 shadow-sm shadow-purple-500/50"}">
                            </button>
                          `}).join("")}
                      </div>
                    </div>
                  </div>
                `}).join("")}
            </div>
          </div>

        </div>

        <!-- Inventory, Currencies & Notes -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- Currencies & Inventory (Col 6) -->
          <div class="lg:col-span-6 arcane-panel p-5 rounded-xl border border-amber-500/20 space-y-4">
            <h4 class="font-arcane font-bold text-amber-300 text-sm flex items-center gap-2">
              <span>💰</span> Tesouro & Moedas
            </h4>

            <!-- Coins Grid -->
            <div class="grid grid-cols-5 gap-2 text-center">
              ${[{key:"cp",label:"PC (Cobre)",color:"text-amber-700"},{key:"sp",label:"PP (Prata)",color:"text-slate-300"},{key:"ep",label:"PE (Electro)",color:"text-cyan-400"},{key:"gp",label:"PO (Ouro)",color:"text-amber-400"},{key:"pp",label:"PL (Platina)",color:"text-emerald-300"}].map(o=>`
                <div class="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <span class="text-[10px] font-bold ${o.color} block">${o.label.split(" ")[0]}</span>
                  <input 
                    type="number" 
                    data-coin="${o.key}" 
                    value="${e.currency[o.key]||0}" 
                    class="w-full text-center font-bold text-sm bg-transparent border-b border-transparent focus:border-amber-500 focus:outline-none mt-1 text-slate-100"
                  />
                </div>
              `).join("")}
            </div>

            <!-- Inventory List -->
            <div class="pt-3 border-t border-slate-800">
              <div class="flex items-center justify-between mb-3">
                <div>
                  <span class="text-xs font-semibold text-slate-300">Equipamento & Mochila</span>
                  <span class="text-[10px] text-amber-400 block">Itens equipados recalculam a CA em tempo real</span>
                </div>
                <button id="btn-add-item" class="text-xs text-amber-400 hover:text-amber-300 font-medium">+ Item</button>
              </div>

              <div class="space-y-2 max-h-56 overflow-y-auto pr-1" id="inventory-list">
                ${(e.inventory||[]).map(o=>{const n=o.type==="armor"||o.type==="shield"||o.type==="magic_item"||o.type==="weapon";let d="";return o.type==="armor"?d=`<span class="px-1.5 py-0.5 text-[9px] bg-slate-800 text-amber-300 rounded border border-slate-700">${o.baseAC} CA</span>`:o.type==="shield"?d=`<span class="px-1.5 py-0.5 text-[9px] bg-slate-800 text-cyan-300 rounded border border-slate-700">+${o.bonusAC||2} CA</span>`:o.type==="magic_item"&&(d='<span class="px-1.5 py-0.5 text-[9px] bg-purple-950 text-purple-300 rounded border border-purple-700">Mágico</span>'),`
                    <div class="p-2.5 rounded-lg bg-slate-900/70 border ${o.equipped?"border-amber-500/60 bg-amber-950/20":"border-slate-800"} flex items-center justify-between text-xs gap-2">
                      <div class="min-w-0">
                        <div class="flex items-center gap-1.5 flex-wrap">
                          <span class="text-slate-200 font-semibold truncate">${l(o.name)}</span>
                          ${d}
                        </div>
                        <div class="text-[10px] text-slate-400 mt-0.5">${o.qty||1}x (${l(o.weight||"1 kg")}) ${o.desc?`• ${l(o.desc)}`:""}</div>
                      </div>
                      <div class="flex items-center gap-2 shrink-0">
                        ${n?`
                          <button 
                            data-toggle-equip="${o.id}" 
                            class="px-2.5 py-1 text-[10px] font-bold rounded-md transition-all ${o.equipped?"bg-amber-500 text-slate-950 shadow":"bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"}">
                            ${o.equipped?"✓ Equipado":"Equipar"}
                          </button>
                        `:""}
                        <button data-delete-item="${o.id}" class="text-slate-500 hover:text-red-400 p-1" title="Remover">✕</button>
                      </div>
                    </div>
                  `}).join("")}
              </div>
            </div>
          </div>

          <!-- Notes & Backstory (Col 6) -->
          <div class="lg:col-span-6 arcane-panel p-5 rounded-xl border border-amber-500/20 flex flex-col">
            <h4 class="font-arcane font-bold text-amber-300 text-sm mb-2 flex items-center gap-2">
              <span>📜</span> Crônicas & Anotações do Aventureiro
            </h4>
            <textarea 
              id="char-notes" 
              placeholder="Segredos arcanos, juramentos, dívidas e contatos..."
              class="flex-1 w-full min-h-[180px] p-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs leading-relaxed focus:outline-none focus:border-amber-500/60 resize-none font-sans"
            >${l(e.notes)}</textarea>
            <div class="text-[10px] text-slate-500 text-right mt-1">Salvo automaticamente no LocalStorage</div>
          </div>

        </div>

      </div>
    `}bindEvents(){const e=b.getState().character,t=(r,o)=>{const n=document.getElementById(r);n&&n.addEventListener("change",d=>{o(d.target.value),m.playClick()})};t("char-name",r=>b.updateCharacter({name:r})),t("char-alignment",r=>b.updateCharacter({alignment:r})),t("char-background",r=>b.updateCharacter({background:r})),t("char-xp",r=>b.updateCharacter({xp:parseInt(r,10)||0})),t("char-hp-current",r=>b.updateCharacter({hp:{...e.hp,current:parseInt(r,10)||0}})),t("char-hp-max",r=>b.updateCharacter({hp:{...e.hp,max:parseInt(r,10)||0}})),t("char-hp-temp",r=>b.updateCharacter({hp:{...e.hp,temp:parseInt(r,10)||0}})),t("char-ac",r=>b.updateCharacter({ac:parseInt(r,10)||10})),t("char-speed",r=>b.updateCharacter({speed:r}));const a=document.getElementById("char-notes");a&&a.addEventListener("input",r=>{b.updateCharacter({notes:r.target.value})}),document.getElementById("btn-inspiration")?.addEventListener("click",()=>{const r=!e.inspiration;b.updateCharacter({inspiration:r}),m.playClick(),h(r?"Você ganhou Inspiração Heroica!":"Inspiração consumida.","info"),this.render(),this.bindEvents()}),document.getElementById("btn-long-rest")?.addEventListener("click",()=>{const r={...e.spellcasting.slots};Object.keys(r).forEach(o=>{r[o].used=0}),b.updateCharacter({hp:{...e.hp,current:e.hp.max,temp:0},deathSaves:{successes:0,failures:0},spellcasting:{...e.spellcasting,slots:r}}),m.playQuestComplete(),h("Descanso Longo concluído! PV, slots de magia e dados restaurados.","success"),this.render(),this.bindEvents()}),document.getElementById("btn-short-rest")?.addEventListener("click",()=>{m.playClick(),h("Descanso Curto: Role seus Dados de Vida (d6/d8/d10) para recuperar PV.","info")}),this.container.querySelectorAll(".hp-delta-btn").forEach(r=>{r.addEventListener("click",()=>{const o=parseInt(r.dataset.hpDelta,10),n=e.hp.current,d=Math.max(0,Math.min(e.hp.max*2,n+o));b.updateCharacter({hp:{...e.hp,current:d}}),m.playClick(),this.render(),this.bindEvents()})}),document.getElementById("btn-roll-init")?.addEventListener("click",()=>{A(e.stats.dex),I.rollSingleDie(20,`Iniciativa (${e.name})`)}),this.container.querySelectorAll(".death-save-dot").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.type,n=parseInt(r.dataset.index,10),d={...e.deathSaves};o==="success"?(d.successes=d.successes===n?n-1:n,d.successes>=3&&(m.playCriticalHit(),h("3 Sucessos! O personagem estabilizou.","success"))):(d.failures=d.failures===n?n-1:n,d.failures>=3&&(m.playFumble(),h("3 Falhas! O personagem faleceu.","danger"))),b.updateCharacter({deathSaves:d}),m.playClick(),this.render(),this.bindEvents()})}),this.container.querySelectorAll(".attr-input").forEach(r=>{r.addEventListener("change",o=>{const n=o.target.dataset.attrKey,d=parseInt(o.target.value,10)||10,i={...e.stats,[n]:d};b.updateCharacter({stats:i}),this.render(),this.bindEvents()})}),this.container.querySelectorAll("input[data-save-key]").forEach(r=>{r.addEventListener("change",o=>{const n=o.target.dataset.saveKey;let d=[...e.saves||[]];o.target.checked?d.includes(n)||d.push(n):d=d.filter(i=>i!==n),b.updateCharacter({saves:d}),this.render(),this.bindEvents()})}),this.container.querySelectorAll("button[data-roll-attr]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.rollAttr,n=parseInt(r.dataset.mod,10)||0;I.currentModifier=n,I.rollSingleDie(20,`Teste de ${o.toUpperCase()}`)})}),this.container.querySelectorAll("button[data-roll-save]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.rollSave,n=parseInt(r.dataset.saveMod,10)||0;I.currentModifier=n,I.rollSingleDie(20,`Salvaguarda de ${o.toUpperCase()}`)})}),this.container.querySelectorAll("button[data-roll-attack]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.rollAttack,d=r.dataset.attackBonus.match(/[+-]?\d+/),i=d?parseInt(d[0],10):0;I.currentModifier=i,I.rollSingleDie(20,`Ataque: ${o}`)})}),this.container.querySelectorAll("button[data-roll-damage]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.rollDamage,n=r.dataset.damageFormula;I.rollFormula(n,`Dano: ${o}`)})}),this.container.querySelectorAll("button[data-delete-attack]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.deleteAttack,n=e.attacks.filter(d=>d.id!==o);b.updateCharacter({attacks:n}),this.render(),this.bindEvents()})}),document.getElementById("btn-add-attack")?.addEventListener("click",()=>{const r=prompt("Nome do Ataque / Arma:");if(!r)return;const o=prompt("Bônus de Ataque (ex: +6):","+5")||"+0",n=prompt("Fórmula de Dano (ex: 1d8+3):","1d8+3")||"1d6",d=prompt("Tipo de Dano (ex: Cortante, Fogo):","Cortante")||"Cortante",i={id:$("atk"),name:r,type:"Arma / Ação",bonus:o,damageFormula:n,damageType:d};b.updateCharacter({attacks:[...e.attacks,i]}),h(`Ataque "${r}" adicionado!`,"success"),this.render(),this.bindEvents()}),this.container.querySelectorAll("input[data-slot-total]").forEach(r=>{r.addEventListener("change",o=>{const n=o.target.dataset.slotTotal,d=Math.max(0,parseInt(o.target.value,10)||0),i={...e.spellcasting.slots};i[n]={...i[n],total:d,used:Math.min(i[n]?.used||0,d)},b.updateCharacter({spellcasting:{...e.spellcasting,slots:i}}),this.render(),this.bindEvents()})}),this.container.querySelectorAll("button[data-toggle-slot]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.toggleSlot,n=parseInt(r.dataset.slotIdx,10),d={...e.spellcasting.slots},i=d[o];n<i.used?i.used=Math.max(0,i.used-1):i.used=Math.min(i.total,i.used+1),b.updateCharacter({spellcasting:{...e.spellcasting,slots:d}}),m.playClick(),this.render(),this.bindEvents()})}),this.container.querySelectorAll("input[data-coin]").forEach(r=>{r.addEventListener("change",o=>{const n=o.target.dataset.coin,d=Math.max(0,parseInt(o.target.value,10)||0),i={...e.currency,[n]:d};b.updateCharacter({currency:i})})}),this.container.querySelectorAll("button[data-toggle-equip]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.toggleEquip;F.toggleEquip(o)})}),document.getElementById("btn-add-item")?.addEventListener("click",()=>{const r=prompt("Nome do Item / Equipamento:");if(!r)return;const o=prompt("Tipo (armor, shield, weapon, magic_item, consumable, gear):","gear")||"gear",n=o==="armor"?parseInt(prompt("Base CA (ex: 12):","12"),10):0,d=o==="shield"?2:o==="magic_item"?1:0,i=prompt("Peso (ex: 1 kg):","1 kg")||"1 kg";F.addItem({name:r,type:o,baseAC:n,bonusAC:d,weight:i,qty:1})}),this.container.querySelectorAll("button[data-delete-item]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.deleteItem;F.deleteItem(o)})})}}const Ae=new Ee;class Le{container=null;activeFilter="all";searchQuery="";constructor(){this.container=null,this.activeFilter="all",this.searchQuery=""}init(e="quests-view"){this.container=document.getElementById(e),this.container&&(this.render(),this.bindEvents(),b.subscribe("quests:updated",()=>{this.render(),this.bindEvents()}))}render(){const e=b.getState().quests||[],t=e.filter(s=>{if(this.activeFilter==="completed"){if(s.status!=="completed")return!1}else if(this.activeFilter!=="all"&&(s.category!==this.activeFilter||s.status==="completed"))return!1;if(this.searchQuery){const r=this.searchQuery.toLowerCase(),o=s.title.toLowerCase().includes(r),n=s.description.toLowerCase().includes(r),d=(s.patron||"").toLowerCase().includes(r),i=(s.location||"").toLowerCase().includes(r);return o||n||d||i}return!0}),a={all:e.length,main:e.filter(s=>s.category==="main"&&s.status!=="completed").length,side:e.filter(s=>s.category==="side"&&s.status!=="completed").length,bounty:e.filter(s=>s.category==="bounty"&&s.status!=="completed").length,completed:e.filter(s=>s.status==="completed").length};this.container.innerHTML=`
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
              <button data-filter="all" class="filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${this.activeFilter==="all"?"bg-amber-500 text-black shadow":"bg-slate-900 text-slate-300 hover:text-white border border-slate-800"}">
                Todas (${a.all})
              </button>
              <button data-filter="main" class="filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${this.activeFilter==="main"?"bg-purple-600 text-white shadow":"bg-slate-900 text-slate-300 hover:text-white border border-slate-800"}">
                Principais (${a.main})
              </button>
              <button data-filter="side" class="filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${this.activeFilter==="side"?"bg-cyan-600 text-white shadow":"bg-slate-900 text-slate-300 hover:text-white border border-slate-800"}">
                Secundárias (${a.side})
              </button>
              <button data-filter="bounty" class="filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${this.activeFilter==="bounty"?"bg-amber-600 text-white shadow":"bg-slate-900 text-slate-300 hover:text-white border border-slate-800"}">
                Contratos (${a.bounty})
              </button>
              <button data-filter="completed" class="filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${this.activeFilter==="completed"?"bg-emerald-600 text-white shadow":"bg-slate-900 text-slate-300 hover:text-white border border-slate-800"}">
                Concluídas (${a.completed})
              </button>
            </div>

            <!-- Search input -->
            <div class="w-full sm:w-64">
              <input 
                type="text" 
                id="input-quest-search" 
                placeholder="Buscar missões..." 
                value="${l(this.searchQuery)}"
                class="w-full px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

          </div>
        </div>

        <!-- Quests Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${t.length===0?`
            <div class="col-span-full text-center py-16 arcane-panel rounded-xl border border-slate-800">
              <span class="text-4xl block mb-2">📜</span>
              <p class="text-slate-400 text-sm font-semibold">Nenhuma missão encontrada neste filtro.</p>
              <p class="text-slate-500 text-xs mt-1">Crie um novo contrato ou alterne as categorias acima.</p>
            </div>
          `:t.map(s=>{const r=s.status==="completed",o=s.objectives.length,n=s.objectives.filter(u=>u.completed).length,d=o>0?Math.round(n/o*100):0;let i="bg-purple-950/80 text-purple-300 border-purple-500/40",c="Missão Principal";s.category==="side"?(i="bg-cyan-950/80 text-cyan-300 border-cyan-500/40",c="Secundária"):s.category==="bounty"&&(i="bg-amber-950/80 text-amber-300 border-amber-500/40",c="Contrato de Caça");let p="text-slate-400";return s.difficulty==="Mortal"?p="text-red-400":s.difficulty==="Mestre"?p="text-amber-400":s.difficulty==="Adepto"&&(p="text-cyan-400"),`
              <div class="arcane-card arcane-panel p-5 rounded-xl border ${r?"border-emerald-500/40 opacity-75":"border-amber-500/20"} flex flex-col justify-between">
                
                <div>
                  <!-- Card Header: Category & Difficulty -->
                  <div class="flex items-center justify-between gap-2 mb-3">
                    <span class="px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${i} uppercase tracking-wider">
                      ${c}
                    </span>
                    <span class="text-xs font-semibold ${p}">
                      ${l(s.difficulty||"Moderado")}
                    </span>
                  </div>

                  <!-- Title & Meta -->
                  <h4 class="font-arcane font-bold text-base text-slate-100 mb-1.5 ${r?"line-through text-slate-400":""}">
                    ${l(s.title)}
                  </h4>

                  <div class="text-[11px] text-slate-400 space-y-0.5 mb-3">
                    ${s.patron?`<div>Contratante: <strong class="text-amber-300">${l(s.patron)}</strong></div>`:""}
                    ${s.location?`<div>Localização: <strong class="text-slate-300">${l(s.location)}</strong></div>`:""}
                  </div>

                  <!-- Description -->
                  <p class="text-xs text-slate-300 mb-4 leading-relaxed line-clamp-3">
                    ${l(s.description)}
                  </p>

                  <!-- Objectives Checklist -->
                  <div class="space-y-2 mb-4">
                    <div class="flex items-center justify-between text-[11px]">
                      <span class="font-bold text-slate-300 uppercase tracking-wider">Objetivos (${n}/${o})</span>
                      <span class="text-amber-400 font-mono">${d}%</span>
                    </div>

                    <!-- Progress Bar -->
                    <div class="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div class="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300" style="width: ${d}%"></div>
                    </div>

                    <!-- Checklist items -->
                    <div class="space-y-1.5 pt-1">
                      ${s.objectives.map(u=>`
                        <label class="flex items-start gap-2 text-xs text-slate-300 cursor-pointer select-none">
                          <input 
                            type="checkbox" 
                            data-quest-id="${s.id}" 
                            data-obj-id="${u.id}" 
                            ${u.completed?"checked":""} 
                            class="arcane-checkbox mt-0.5 shrink-0"
                          />
                          <span class="${u.completed?"line-through text-slate-500":""}">${l(u.text)}</span>
                        </label>
                      `).join("")}
                    </div>
                  </div>

                  <!-- Rewards Box -->
                  ${s.rewards?`
                    <div class="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80 mb-4 text-xs">
                      <span class="text-[10px] uppercase font-bold text-amber-400 block mb-0.5">Recompensas</span>
                      <span class="text-slate-300 font-medium">${l(s.rewards)}</span>
                    </div>
                  `:""}
                </div>

                <!-- Footer Actions -->
                <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <button 
                    data-toggle-quest-status="${s.id}" 
                    class="px-2.5 py-1 text-xs font-semibold rounded-lg border transition-all ${r?"bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700":"bg-emerald-950/80 text-emerald-300 border-emerald-600/50 hover:bg-emerald-900"}">
                    ${r?"↩ Reabrir":"✓ Concluir"}
                  </button>

                  <div class="flex items-center gap-1">
                    <button 
                      data-add-obj-prompt="${s.id}" 
                      class="p-1 text-xs text-slate-400 hover:text-amber-300" title="Adicionar Objetivo">
                      + Objetivo
                    </button>
                    <button 
                      data-delete-quest="${s.id}" 
                      class="p-1 text-xs text-slate-500 hover:text-red-400" title="Excluir Missão">
                      ✕
                    </button>
                  </div>
                </div>

              </div>
            `}).join("")}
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
    `}bindEvents(){this.container.querySelectorAll(".filter-btn").forEach(d=>{d.addEventListener("click",()=>{this.activeFilter=d.dataset.filter,m.playClick(),this.render(),this.bindEvents()})}),document.getElementById("input-quest-search")?.addEventListener("input",d=>{this.searchQuery=d.target.value,this.render(),this.bindEvents();const i=document.getElementById("input-quest-search");i&&(i.focus(),i.selectionStart=i.selectionEnd=i.value.length)}),this.container.querySelectorAll("input[data-quest-id][data-obj-id]").forEach(d=>{d.addEventListener("change",i=>{const c=d.dataset.questId,p=d.dataset.objId,u=i.target.checked,x=[...b.getState().quests],g=x.find(y=>y.id===c);if(!g)return;const f=g.objectives.find(y=>y.id===p);f&&(f.completed=u),g.objectives.length>0&&g.objectives.every(y=>y.completed)&&g.status!=="completed"?(g.status="completed",m.playQuestComplete(),h(`Missão "${g.title}" concluída com sucesso!`,"success")):m.playClick(),b.updateQuests(x)})}),this.container.querySelectorAll("button[data-toggle-quest-status]").forEach(d=>{d.addEventListener("click",()=>{const i=d.dataset.toggleQuestStatus,c=[...b.getState().quests],p=c.find(u=>u.id===i);p&&(p.status==="completed"?(p.status="active",h(`Missão "${p.title}" reaberta.`,"info")):(p.status="completed",p.objectives.forEach(u=>u.completed=!0),m.playQuestComplete(),h(`Missão "${p.title}" concluída!`,"success")),b.updateQuests(c))})}),this.container.querySelectorAll("button[data-add-obj-prompt]").forEach(d=>{d.addEventListener("click",()=>{const i=d.dataset.addObjPrompt,c=prompt("Novo Objetivo:");if(!c||!c.trim())return;const p=[...b.getState().quests],u=p.find(x=>x.id===i);u&&(u.objectives.push({id:$("obj"),text:c.trim(),completed:!1}),b.updateQuests(p),h("Objetivo adicionado!","info"))})}),this.container.querySelectorAll("button[data-delete-quest]").forEach(d=>{d.addEventListener("click",()=>{const i=d.dataset.deleteQuest;if(!confirm("Deseja realmente remover esta missão?"))return;const c=b.getState().quests.filter(p=>p.id!==i);b.updateQuests(c),h("Missão removida.","info")})});const t=document.getElementById("modal-new-quest"),a=document.getElementById("btn-create-quest-modal"),s=document.getElementById("btn-close-quest-modal"),r=document.getElementById("btn-cancel-quest");a?.addEventListener("click",()=>{t?.classList.remove("hidden"),m.playClick()});const o=()=>t?.classList.add("hidden");s?.addEventListener("click",o),r?.addEventListener("click",o);const n=document.getElementById("form-new-quest");n?.addEventListener("submit",d=>{d.preventDefault();const i=document.getElementById("quest-input-title")?.value.trim();if(!i)return;const c=document.getElementById("quest-input-category")?.value||"main",p=document.getElementById("quest-input-difficulty")?.value||"Adepto",u=document.getElementById("quest-input-patron")?.value.trim()||"",x=document.getElementById("quest-input-location")?.value.trim()||"",g=document.getElementById("quest-input-rewards")?.value.trim()||"",f=document.getElementById("quest-input-desc")?.value.trim()||"",w=document.getElementById("quest-input-obj")?.value.trim(),y=[];w&&y.push({id:$("obj"),text:w,completed:!1});const C=[{id:$("quest"),title:i,category:c,difficulty:p,patron:u,location:x,rewards:g,description:f,objectives:y,status:"active"},...b.getState().quests];b.updateQuests(C),m.playQuestComplete(),h(`Missão "${i}" registrada no Nexus!`,"success"),o(),n.reset()})}}const Me=new Le;function Te(v,e="Cortante"){if(!v||typeof v!="string")return[{count:1,sides:8,modifier:0,type:e}];const a=v.split(/\s*\+\s*(?=\d*d\d+)/i).map(s=>{const r=s.trim(),o=r.match(/^(\d*)d(\d+)(?:\s*([+-]\s*\d+))?\s*(.*)$/i);if(o){const d=o[1]?parseInt(o[1],10):1,i=parseInt(o[2],10),c=o[3]?parseInt(o[3].replace(/\s+/g,""),10):0,p=o[4]&&o[4].trim()?o[4].trim():e;return{count:d,sides:i,modifier:c,type:p}}const n=r.match(/^([+-]?\d+)\s*(.*)$/);return n?{count:0,sides:0,modifier:parseInt(n[1],10),type:n[2]?.trim()||e}:null}).filter(s=>s!==null);return a.length>0?a:[{count:1,sides:8,modifier:0,type:e}]}function Z(v,e){if(!v||!Array.isArray(v))return!1;const t=e.toLowerCase().trim();return v.some(a=>{const s=String(a).toLowerCase().trim();return s===t||s.includes(t)||t.includes(s)})}class pe{combatLog;subscribers;constructor(){this.combatLog=[],this.subscribers=new Set}getLog(){return this.combatLog}subscribe(e){return this.subscribers.add(e),()=>this.subscribers.delete(e)}_notify(){this.subscribers.forEach(e=>{try{e(this.combatLog)}catch(t){console.error("Erro no listener do combatEngine:",t)}})}clearLog(){this.combatLog=[],this._notify()}evaluateAdvantageMode(e,t,a="melee"){const s=t.conditions||[],r=e.conditions||[];let o=!1,n=!1;return(s.includes("Paralisado")||s.includes("Inconsciente")||s.includes("Atordoado"))&&(o=!0),s.includes("Caído")&&(a==="melee"?o=!0:n=!0),s.includes("Cego")&&(o=!0),s.includes("Invisível")&&(n=!0),(r.includes("Amedrontado")||r.includes("Cego")||r.includes("Envenenado"))&&(n=!0),r.includes("Invisível")&&(o=!0),o&&!n?"advantage":n&&!o?"disadvantage":"normal"}resolveAttack({attacker:e,target:t,attackName:a="Golpe Marcial",attackBonus:s=0,damageFormula:r="1d8+3",damageType:o="Cortante",rangeType:n="melee"}){const d=t.ac||10,i=this.evaluateAdvantageMode(e,t,n),c=Math.floor(Math.random()*20)+1,p=Math.floor(Math.random()*20)+1;let u=c;i==="advantage"?u=Math.max(c,p):i==="disadvantage"&&(u=Math.min(c,p));const x=parseInt(String(s),10)||0,g=u+x,f=t.conditions||[],w=f.includes("Paralisado")||f.includes("Inconsciente"),y=u===20,P=u===1;let C=!1,k=!1,L=!1;y?(C=!0,k=!0):P?(C=!1,L=!0):(C=g>=d,C&&w&&n==="melee"&&(k=!0));let S=0,se=0;const oe=[],z=[];let U=0,V=0,Y=!1,G=0;const re=t.hp||0;if(C){Te(r,o).forEach(E=>{const ue=k?E.count*2:E.count,J=[];for(let Q=0;Q<ue;Q++)J.push(Math.floor(Math.random()*E.sides)+1);const R=J.reduce((Q,xe)=>Q+xe,0)+E.modifier;se+=R;let j=R;const q=E.type;Z(t.damageImmunities,q)?(j=0,z.push(`[Imunidade a ${q}: dano de ${R} anulado]`)):Z(t.damageResistances,q)?(j=Math.floor(R/2),z.push(`[Resistência a ${q}: dano reduzido de ${R} para ${j}]`)):Z(t.damageVulnerabilities,q)&&(j=R*2,z.push(`[Vulnerabilidade a ${q}: dano duplicado de ${R} para ${j}]`)),S+=j;const me=J.length>0?`[${J.join("+")}]`:"",be=E.modifier!==0?E.modifier>0?`+${E.modifier}`:`${E.modifier}`:"";oe.push(`${me}${be} (${q}: ${j})`)});const K=t.tempHp||0;K>0?(U=Math.min(K,S),t.tempHp=K-U,V=S-U):V=S,re===0&&V>0?(Y=!0,G=k?2:1,t.deathSaves=t.deathSaves||{successes:0,failures:0},t.deathSaves.failures=Math.min(3,(t.deathSaves.failures||0)+G),t.conditions=(t.conditions||[]).filter(E=>E!=="Estável"&&E!=="stable"),t.deathSaves.failures>=3&&(t.conditions.includes("Morto")||t.conditions.push("Morto"))):(t.hp=Math.max(0,re-V),t.hp===0&&(t.conditions=t.conditions||[],t.conditions.includes("Inconsciente")||t.conditions.push("Inconsciente"),t.deathSaves||(t.deathSaves={successes:0,failures:0})))}k?m.playCriticalHit():L?m.playFumble():C?m.playDiceRoll():m.playClick(),this._syncTargetToStore(t);const ne={id:$("combat_log"),timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}),type:"attack",attackerName:e.name,targetName:t.name,attackName:a,chosenRoll:u,bonus:x,attackTotal:g,targetAC:d,mode:i,isHit:C,isCrit:k,isFumble:L,rawDamageTotal:se,damageTotal:S,damageType:o,damageBreakdown:oe.join(" + "),affinityNotes:z,tempHpAbsorbed:U,hpDamage:V,targetRemainingHp:t.hp,targetRemainingTempHp:t.tempHp||0,zeroHpDamageTaken:Y,addedDeathFailures:G,totalDeathFailures:t.deathSaves?.failures||0};return this.combatLog.unshift(ne),this.combatLog.length>30&&this.combatLog.pop(),this._notify(),Y?h(`DANO A 0 PV! ${t.name} sofreu ${G} Falha(s) de Morte (${t.deathSaves.failures}/3)!`,"danger"):k?h(`CRÍTICO! ${e.name} atingiu ${t.name} com ${S} de dano! (CA ${d})`,"critical"):C?h(`ACERTOU! ${g} vs CA ${d}: ${S} de dano em ${t.name}.`,"success"):L?h(`FALHA CRÍTICA! ${e.name} tirou 1 natural contra ${t.name}.`,"danger"):h(`ERROU! ${g} vs CA ${d} de ${t.name}.`,"info"),ne}rollDeathSave(e){if(!e)return null;e.deathSaves=e.deathSaves||{successes:0,failures:0},e.conditions=e.conditions||[];const t=e.conditions.includes("Morto")||e.deathSaves.failures>=3;if(e.conditions.includes("Estável")||e.conditions.includes("stable")||e.deathSaves.successes>=3,t)return h(`${e.name} já faleceu e não pode mais fazer salvaguardas.`,"danger"),{roll:0,status:"dead",totalSuccesses:e.deathSaves.successes,totalFailures:3,message:`${e.name} está Morto.`};const a=Math.floor(Math.random()*20)+1;let s=0,r=0,o="in_progress",n="";a===20?(e.hp=1,e.deathSaves={successes:0,failures:0},e.conditions=e.conditions.filter(i=>i!=="Inconsciente"&&i!=="unconscious"&&i!=="Estável"&&i!=="stable"),o="revived",n=`NATURAL 20! ${e.name} recuperou 1 PV e despertou da inconsciência!`,m.playCriticalHit(),h(n,"critical")):a===1?(r=2,e.deathSaves.failures=Math.min(3,(e.deathSaves.failures||0)+2),m.playFumble(),e.deathSaves.failures>=3?(o="dead",e.conditions.includes("Morto")||e.conditions.push("Morto"),n=`FALHA CRÍTICA (Nat 1)! 2 Falhas adicionadas. ${e.name} sucumbiu e está MORTO(A)!`,h(n,"danger")):(n=`FALHA CRÍTICA (Nat 1)! 2 Falhas registradas (${e.deathSaves.failures}/3).`,h(n,"danger"))):a>=2&&a<=9?(r=1,e.deathSaves.failures=Math.min(3,(e.deathSaves.failures||0)+1),m.playClick(),e.deathSaves.failures>=3?(o="dead",e.conditions.includes("Morto")||e.conditions.push("Morto"),n=`Falha na Salvaguarda (${a})! (${e.deathSaves.failures}/3). ${e.name} está MORTO(A)!`,h(n,"danger")):(n=`Falha na Salvaguarda (${a})! Total: ${e.deathSaves.failures}/3 falhas.`,h(n,"warning"))):(s=1,e.deathSaves.successes=Math.min(3,(e.deathSaves.successes||0)+1),m.playDiceRoll(),e.deathSaves.successes>=3?(o="stable",e.conditions.includes("Estável")||e.conditions.push("Estável"),n=`Sucesso na Salvaguarda (${a})! 3 Sucessos acumulados: ${e.name} agora está ESTÁVEL!`,h(n,"success")):(n=`Sucesso na Salvaguarda (${a})! Total: ${e.deathSaves.successes}/3 sucessos.`,h(n,"info"))),this._syncTargetToStore(e);const d={id:$("death_save"),timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}),type:"death_save",targetName:e.name,roll:a,isNat20:a===20,isNat1:a===1,deltaSuccesses:s,deltaFailures:r,totalSuccesses:e.deathSaves.successes,totalFailures:e.deathSaves.failures,status:o,message:n};return this.combatLog.unshift(d),this.combatLog.length>30&&this.combatLog.pop(),this._notify(),{roll:a,isNat1:a===1,isNat20:a===20,deltaSuccesses:s,deltaFailures:r,totalSuccesses:e.deathSaves.successes,totalFailures:e.deathSaves.failures,status:o,message:n}}static rollDeathSave(e){return H.rollDeathSave(e)}_syncTargetToStore(e){const t=b.getState().combat;if((t.combatants||[]).some(s=>s.id===e.id)){const s=t.combatants.map(r=>r.id===e.id?{...r,hp:e.hp,tempHp:e.tempHp,conditions:e.conditions,deathSaves:e.deathSaves,damageImmunities:e.damageImmunities,damageResistances:e.damageResistances,damageVulnerabilities:e.damageVulnerabilities}:r);b.updateCombat({combatants:s})}if(e.isPlayer||e.id==="char_player"||e.id==="c_valeros"){const s=b.getState().character;b.updateCharacter({hp:{...s.hp,current:e.hp,temp:e.tempHp||0},deathSaves:e.deathSaves||s.deathSaves,conditions:e.conditions||[]})}}}const Ie=pe,H=new pe,De=["Amedrontado","Atordoado","Caído","Cego","Concentrando","Enfeitiçado","Envenenado","Incapacitado","Inconsciente","Invisível","Paralisado","Petrificado","Surdo"];class Be{container=null;constructor(){this.container=null}init(e="combat-view"){this.container=document.getElementById(e),this.container&&(this.render(),this.bindEvents(),b.subscribe("combat:updated",()=>{this.render(),this.bindEvents()}),H.subscribe(()=>{this.render(),this.bindEvents()}))}render(){const e=b.getState().combat||{round:1,currentTurnIndex:0,combatants:[]},t=[...e.combatants].sort((s,r)=>(r.initiative||0)-(s.initiative||0)),a=t[e.currentTurnIndex]||null;this.container.innerHTML=`
      <div class="space-y-6">

        <!-- Combat Header & Turn Tracker Bar -->
        <div class="arcane-panel p-5 rounded-xl border border-amber-500/20">
          <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            
            <!-- Round & Active Turn Indicator -->
            <div class="flex items-center gap-4">
              <div class="px-4 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-center">
                <span class="text-[10px] uppercase font-bold text-slate-400 block">Rodada</span>
                <span class="text-2xl font-black font-arcane text-amber-400">${e.round||1}</span>
              </div>

              <div>
                <div class="text-xs text-slate-400 font-semibold uppercase tracking-wider">Turno Atual</div>
                <div class="text-lg sm:text-xl font-black font-arcane ${a?"text-amber-300":"text-slate-400"} flex items-center gap-2">
                  <span>⚔️</span> ${a?l(a.name):"Nenhum combatente"}
                </div>
              </div>
            </div>

            <!-- Turn Management Buttons -->
            <div class="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-end">
              <button 
                id="btn-prev-turn" 
                class="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 border border-slate-700 transition-all">
                ⏮ Turno Anterior
              </button>

              <button 
                id="btn-next-turn" 
                class="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider shadow-lg transition-all flex items-center gap-1.5">
                Próximo Turno ⏭
              </button>

              <button 
                id="btn-roll-all-init" 
                class="px-3 py-2 rounded-lg bg-purple-900/60 hover:bg-purple-800 border border-purple-500/40 text-xs font-semibold text-purple-200 transition-all">
                🎲 Rolar Iniciativas
              </button>

              <button 
                id="btn-add-combatant-modal" 
                class="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold text-slate-200 transition-all">
                + Combatente
              </button>
            </div>

          </div>

          <!-- Quick Info Bar -->
          <div class="flex items-center justify-between pt-3 text-xs text-slate-400">
            <span>Total de Combatentes: <strong class="text-slate-200">${e.combatants.length}</strong></span>
            <button id="btn-reset-encounter" class="text-red-400 hover:text-red-300">Reiniciar Combate</button>
          </div>
        </div>

        <!-- Combatants Order List -->
        <div class="space-y-3">
          ${t.length===0?`
            <div class="text-center py-16 arcane-panel rounded-xl border border-slate-800">
              <span class="text-4xl block mb-2">🛡️</span>
              <p class="text-slate-400 text-sm font-semibold">Nenhum combatente ativo no encontro.</p>
              <p class="text-slate-500 text-xs mt-1">Clique em "+ Combatente" ou adicione criaturas diretamente do Compêndio.</p>
            </div>
          `:t.map((s,r)=>{const o=r===e.currentTurnIndex,n=s.maxHp>0?Math.max(0,Math.min(100,Math.round(s.hp/s.maxHp*100))):0;let d="from-emerald-600 to-emerald-400";return n<=25?d="from-red-600 to-red-400":n<=50&&(d="from-amber-600 to-amber-400"),`
              <div class="arcane-card arcane-panel p-4 rounded-xl border transition-all ${o?"border-amber-500 shadow-xl shadow-amber-500/10 bg-slate-900/95 ring-1 ring-amber-500/40":"border-slate-800 bg-slate-900/70"}">
                
                <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                  
                  <!-- Left: Initiative Rank & Name -->
                  <div class="flex items-center gap-3 min-w-0 flex-1">
                    
                    <!-- Initiative Score Badge -->
                    <div class="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-slate-950 border ${o?"border-amber-500 text-amber-300":"border-slate-700 text-slate-300"} font-arcane shrink-0">
                      <span class="text-[9px] text-slate-500 uppercase font-bold">INIT</span>
                      <input 
                        type="number" 
                        data-combatant-id="${s.id}" 
                        data-field="initiative" 
                        value="${s.initiative||0}" 
                        class="w-8 text-center text-sm font-black bg-transparent focus:outline-none"
                      />
                    </div>

                    <!-- Name, Type Badge & AC -->
                    <div class="min-w-0">
                      <div class="flex items-center gap-2">
                        <h4 class="font-arcane font-bold text-sm sm:text-base ${o?"text-amber-300 glow-gold":"text-slate-200"} truncate">
                          ${l(s.name)}
                        </h4>
                        <span class="px-2 py-0.5 text-[10px] font-bold rounded-full ${s.isPlayer?"bg-amber-950 text-amber-300 border border-amber-500/40":"bg-red-950 text-red-300 border border-red-500/40"}">
                          ${s.isPlayer?"Jogador":"Inimigo/NPC"}
                        </span>
                      </div>

                      <div class="text-xs text-slate-400 flex items-center gap-3 mt-0.5 flex-wrap">
                        <span>CA: <strong class="text-amber-400">${s.ac||10}</strong></span>
                        <span>•</span>
                        <span>PV: <strong class="${s.hp===0?"text-red-400 font-bold":"text-slate-200"}">${s.hp} / ${s.maxHp}</strong></span>
                        ${s.damageImmunities&&s.damageImmunities.length>0?`
                          <span class="text-[9px] text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 px-1.5 py-0.5 rounded font-mono" title="Imunidade a Dano">
                            Imune: ${l(s.damageImmunities.join(", "))}
                          </span>
                        `:""}
                        ${s.damageResistances&&s.damageResistances.length>0?`
                          <span class="text-[9px] text-blue-300 bg-blue-950/80 border border-blue-500/40 px-1.5 py-0.5 rounded font-mono" title="Resistência a Dano (Metade)">
                            Resist: ${l(s.damageResistances.join(", "))}
                          </span>
                        `:""}
                        ${s.damageVulnerabilities&&s.damageVulnerabilities.length>0?`
                          <span class="text-[9px] text-red-300 bg-red-950/80 border border-red-500/40 px-1.5 py-0.5 rounded font-mono" title="Vulnerabilidade a Dano (Dobro)">
                            Vuln: ${l(s.damageVulnerabilities.join(", "))}
                          </span>
                        `:""}
                      </div>
                    </div>

                  </div>

                  <!-- Middle: HP Bar & Quick Modifiers -->
                  <div class="w-full lg:w-72 space-y-1.5">
                    <div class="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div class="h-full bg-gradient-to-r ${d} transition-all duration-300" style="width: ${n}%"></div>
                    </div>

                    <div class="flex items-center gap-1 justify-center">
                      <button data-hp-mod="${s.id}" data-delta="-10" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-red-950 text-slate-300 hover:text-red-300 text-[10px] font-bold border border-slate-700">-10</button>
                      <button data-hp-mod="${s.id}" data-delta="-5" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-red-950 text-slate-300 hover:text-red-300 text-[10px] font-bold border border-slate-700">-5</button>
                      <button data-hp-mod="${s.id}" data-delta="-1" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-red-950 text-slate-300 hover:text-red-300 text-[10px] font-bold border border-slate-700">-1</button>
                      <button data-hp-mod="${s.id}" data-delta="+1" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-emerald-950 text-slate-300 hover:text-emerald-300 text-[10px] font-bold border border-slate-700">+1</button>
                      <button data-hp-mod="${s.id}" data-delta="+5" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-emerald-950 text-slate-300 hover:text-emerald-300 text-[10px] font-bold border border-slate-700">+5</button>
                      <button data-hp-mod="${s.id}" data-delta="+10" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-emerald-950 text-slate-300 hover:text-emerald-300 text-[10px] font-bold border border-slate-700">+10</button>
                    </div>
                  </div>

                  <!-- Right: Conditions & Actions (Survival or Attack) -->
                  <div class="flex flex-wrap items-center gap-1.5 self-end lg:self-center">
                    <!-- Conditions Badges -->
                    ${(s.conditions||[]).map(i=>`
                      <span class="px-2 py-0.5 text-[10px] font-semibold bg-purple-950/80 text-purple-300 border border-purple-500/40 rounded-full flex items-center gap-1">
                        ${l(i)}
                        <button data-remove-condition="${s.id}" data-condition="${l(i)}" class="hover:text-red-400 ml-0.5">&times;</button>
                      </span>
                    `).join("")}

                    <!-- Tactical Survival or Attack Panel -->
                    ${(()=>{const i=(s.conditions||[]).includes("Morto")||(s.conditions||[]).includes("dead")||(s.deathSaves?.failures||0)>=3,c=(s.conditions||[]).includes("Estável")||(s.conditions||[]).includes("stable")||(s.deathSaves?.successes||0)>=3,p=s.isPlayer&&s.hp===0&&!i;return i?`
                          <span class="px-2.5 py-1 text-[11px] font-black bg-red-950 text-red-300 border border-red-500/50 rounded-lg flex items-center gap-1 shadow">
                            <span>💀</span> Morto
                          </span>
                        `:p?`
                          <!-- Widget de Salvaguarda Contra a Morte (SRD 5.1) -->
                          <div class="death-save-widget flex flex-col sm:flex-row items-center gap-2 p-1.5 rounded-xl bg-slate-950/90 border border-red-500/50 shadow-inner">
                            <div class="flex items-center gap-2.5 text-xs">
                              <!-- Sucessos -->
                              <div class="flex items-center gap-1" title="Sucessos (10-19: +1, Nat 20: recupera 1 PV)">
                                <span class="text-[9px] text-emerald-400 font-bold uppercase tracking-wider">Sucessos:</span>
                                <div class="flex items-center gap-1">
                                  ${[1,2,3].map(u=>`
                                    <div class="w-3.5 h-3.5 rounded-full border transition-all ${u<=(s.deathSaves?.successes||0)?"bg-emerald-500 border-emerald-400 shadow-sm shadow-emerald-500/50 scale-110":"bg-slate-900 border-slate-700"}"></div>
                                  `).join("")}
                                </div>
                              </div>

                              <!-- Falhas -->
                              <div class="flex items-center gap-1" title="Falhas (2-9: +1, Nat 1: +2, 3 falhas = Morte)">
                                <span class="text-[9px] text-red-400 font-bold uppercase tracking-wider">Falhas:</span>
                                <div class="flex items-center gap-1">
                                  ${[1,2,3].map(u=>`
                                      <div class="w-3.5 h-3.5 rounded-full border transition-all flex items-center justify-center text-[8px] ${u<=(s.deathSaves?.failures||0)?"bg-red-600 border-red-400 text-white shadow-sm shadow-red-600/50 scale-110 font-black":"bg-slate-900 border-slate-700 text-transparent"}">
                                        💀
                                      </div>
                                    `).join("")}
                                </div>
                              </div>
                            </div>

                            ${c?`
                              <span class="px-2.5 py-1 text-[10px] font-black bg-emerald-950 text-emerald-300 border border-emerald-500/50 rounded-lg flex items-center gap-1 shadow">
                                <span>🛡️</span> Estável
                              </span>
                            `:`
                              <button 
                                data-roll-death-save="${s.id}" 
                                class="px-2.5 py-1 text-[11px] font-bold bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-600 text-white rounded-lg shadow-md border border-red-400/40 flex items-center gap-1 transition-all active:scale-95"
                                title="Rolar d20 Salvaguarda Contra a Morte">
                                <span>🎲</span> Rolar Salvaguarda (d20)
                              </button>
                            `}
                          </div>
                        `:`
                        <!-- Attack Target Button (Combat Engine) -->
                        <button 
                          data-attack-target="${s.id}" 
                          class="px-2.5 py-1 text-[11px] font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/50 rounded-lg transition-all flex items-center gap-1 shadow"
                          title="Resolver Ataque Canônico vs CA ${s.ac||10}">
                          <span>⚔️</span> Atacar
                        </button>
                      `})()}

                    <!-- Add Condition Button -->
                    <button 
                      data-add-condition-prompt="${s.id}" 
                      class="px-2 py-0.5 text-[10px] font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-full transition-all">
                      + Condição
                    </button>

                    <button 
                      data-remove-combatant="${s.id}" 
                      class="p-1 text-slate-500 hover:text-red-400 text-xs ml-1" title="Remover do Combate">
                      ✕
                    </button>
                  </div>

                </div>

              </div>
            `}).join("")}
        <!-- Tactical Combat Log (SRD 5.1) -->
        <div class="arcane-panel p-5 rounded-xl border border-amber-500/20 space-y-3">
          <div class="flex items-center justify-between pb-2 border-b border-slate-800">
            <h4 class="font-arcane font-bold text-amber-300 text-sm flex items-center gap-2">
              <span>📜</span> Log de Combate Tático (SRD 5.1)
            </h4>
            <button id="btn-clear-combat-log" class="text-xs text-slate-400 hover:text-red-400 transition-colors">
              Limpar Log
            </button>
          </div>

          <div id="combat-log-list" class="space-y-2 max-h-56 overflow-y-auto pr-1 text-xs">
            ${this.renderCombatLog()}
          </div>
        </div>

      </div>

      <!-- Attack Target vs CA Modal -->
      <div id="modal-combat-attack" class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden">
        <div id="modal-combat-attack-content" class="arcane-panel p-6 rounded-2xl border border-amber-500/40 w-full max-w-lg shadow-2xl relative">
          <!-- Dynamically populated -->
        </div>
      </div>

      <!-- Add Combatant Modal -->
      <div id="modal-new-combatant" class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden">
        <div class="arcane-panel p-6 rounded-2xl border border-amber-500/40 w-full max-w-md shadow-2xl relative">
          <div class="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
            <h4 class="font-arcane font-bold text-amber-300 text-base flex items-center gap-2">
              <span>⚔️</span> Adicionar Combatente
            </h4>
            <button id="btn-close-combatant-modal" class="text-slate-400 hover:text-white text-xl">&times;</button>
          </div>

          <form id="form-new-combatant" class="space-y-4 text-xs">
            <div>
              <label class="block font-semibold text-slate-300 mb-1">Nome do Combatente *</label>
              <input type="text" id="combatant-name" required placeholder="Ex: Guerreiro Orc ou Herói" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-300 mb-1">Iniciativa</label>
                <input type="number" id="combatant-init" placeholder="Ex: 15 (ou vazio para rolar)" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label class="block font-semibold text-slate-300 mb-1">Classe de Armadura (CA)</label>
                <input type="number" id="combatant-ac" value="13" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-300 mb-1">Pontos de Vida Máximos</label>
                <input type="number" id="combatant-hp" value="30" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label class="block font-semibold text-slate-300 mb-1">Tipo de Combatente</label>
                <select id="combatant-is-player" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500">
                  <option value="false">Inimigo / Monstro</option>
                  <option value="true">Jogador / Aliado</option>
                </select>
              </div>
            </div>

            <div class="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button type="button" id="btn-cancel-combatant" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg">Cancelar</button>
              <button type="submit" class="px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 text-slate-950 font-bold rounded-lg shadow">Inserir no Combate</button>
            </div>
          </form>
        </div>
      </div>
    `}bindEvents(){const e=b.getState().combat;document.getElementById("btn-next-turn")?.addEventListener("click",()=>{const d=[...e.combatants].sort((p,u)=>(u.initiative||0)-(p.initiative||0));if(d.length===0)return;let i=e.currentTurnIndex+1,c=e.round||1;i>=d.length?(i=0,c++,m.playTurnChime(),h(`Início da Rodada ${c}!`,"info")):m.playClick(),b.updateCombat({currentTurnIndex:i,round:c})}),document.getElementById("btn-prev-turn")?.addEventListener("click",()=>{const d=[...e.combatants].sort((p,u)=>(u.initiative||0)-(p.initiative||0));if(d.length===0)return;let i=e.currentTurnIndex-1,c=e.round||1;i<0&&(i=Math.max(0,d.length-1),c=Math.max(1,c-1)),m.playClick(),b.updateCombat({currentTurnIndex:i,round:c})}),document.getElementById("btn-roll-all-init")?.addEventListener("click",()=>{m.playDiceRoll();const d=e.combatants.map(i=>{const c=Math.floor(Math.random()*20)+1;return{...i,initiative:c}});b.updateCombat({combatants:d,currentTurnIndex:0}),h("Todas as iniciativas foram roladas!","success")}),document.getElementById("btn-reset-encounter")?.addEventListener("click",()=>{confirm("Deseja reiniciar a rodada e zerar as posições do combate?")&&(b.updateCombat({round:1,currentTurnIndex:0}),h("Encontro reiniciado na rodada 1.","info"))}),this.container.querySelectorAll("button[data-hp-mod]").forEach(d=>{d.addEventListener("click",()=>{const i=d.dataset.hpMod,c=parseInt(d.dataset.delta,10),p=e.combatants.map(u=>{if(u.id===i){const x=Math.max(0,Math.min(u.maxHp*2,u.hp+c));return{...u,hp:x}}return u});m.playClick(),b.updateCombat({combatants:p})})}),this.container.querySelectorAll("button[data-remove-combatant]").forEach(d=>{d.addEventListener("click",()=>{const i=d.dataset.removeCombatant,c=e.combatants.filter(p=>p.id!==i);b.updateCombat({combatants:c,currentTurnIndex:0}),h("Combatente removido.","info")})}),this.container.querySelectorAll("button[data-add-condition-prompt]").forEach(d=>{d.addEventListener("click",()=>{const i=d.dataset.addConditionPrompt,c=prompt(`Selecione a condição:
${De.join(", ")}`,"Concentrando");if(!c)return;const p=e.combatants.map(u=>{if(u.id===i){const x=u.conditions||[];if(!x.includes(c))return{...u,conditions:[...x,c]}}return u});b.updateCombat({combatants:p}),m.playClick()})}),this.container.querySelectorAll("button[data-remove-condition]").forEach(d=>{d.addEventListener("click",()=>{const i=d.dataset.removeCondition,c=d.dataset.condition,p=e.combatants.map(u=>u.id===i?{...u,conditions:(u.conditions||[]).filter(x=>x!==c)}:u);b.updateCombat({combatants:p})})}),this.container.querySelectorAll('input[data-field="initiative"]').forEach(d=>{d.addEventListener("change",i=>{const c=d.dataset.combatantId,p=parseInt(i.target.value,10)||0,u=e.combatants.map(x=>x.id===c?{...x,initiative:p}:x);b.updateCombat({combatants:u})})});const t=document.getElementById("modal-new-combatant"),a=document.getElementById("btn-add-combatant-modal"),s=document.getElementById("btn-close-combatant-modal"),r=document.getElementById("btn-cancel-combatant");a?.addEventListener("click",()=>t?.classList.remove("hidden"));const o=()=>t?.classList.add("hidden");s?.addEventListener("click",o),r?.addEventListener("click",o);const n=document.getElementById("form-new-combatant");n?.addEventListener("submit",d=>{d.preventDefault();const i=document.getElementById("combatant-name")?.value.trim();if(!i)return;const c=document.getElementById("combatant-init")?.value,p=c!==""?parseInt(c,10):Math.floor(Math.random()*20)+1,u=parseInt(document.getElementById("combatant-ac")?.value,10)||12,x=parseInt(document.getElementById("combatant-hp")?.value,10)||20,g=document.getElementById("combatant-is-player")?.value==="true",f={id:$("c"),name:i,isPlayer:g,initiative:p,ac:u,hp:x,maxHp:x,conditions:[]};b.updateCombat({combatants:[...e.combatants,f]}),m.playClick(),h(`${i} adicionado ao combate!`,"success"),o(),n.reset()}),document.getElementById("btn-clear-combat-log")?.addEventListener("click",()=>{H.clearLog()}),this.container.querySelectorAll("button[data-attack-target]").forEach(d=>{d.addEventListener("click",()=>{const i=d.dataset.attackTarget,c=e.combatants.find(p=>p.id===i);c&&this.openAttackModal(c)})}),this.container.querySelectorAll("button[data-roll-death-save]").forEach(d=>{d.addEventListener("click",()=>{const i=d.dataset.rollDeathSave,c=e.combatants.find(p=>p.id===i);c&&(Ie.rollDeathSave(c),this.render(),this.bindEvents())})})}renderCombatLog(){const e=H.getLog();return e.length===0?`
        <div class="text-center py-6 text-slate-500 text-xs">
          Nenhuma ação de combate registrada. Clique em "Atacar" em qualquer combatente para testar a CA!
        </div>
      `:e.map(t=>{if(t.type==="death_save"){let s="";return t.status==="revived"?s='<span class="px-2 py-0.5 text-[10px] font-black bg-amber-400 text-slate-950 rounded uppercase shadow">⚡ REVIVEU (1 PV)</span>':t.status==="dead"?s='<span class="px-2 py-0.5 text-[10px] font-black bg-red-600 text-white rounded uppercase shadow">💀 MORTO</span>':t.status==="stable"?s='<span class="px-2 py-0.5 text-[10px] font-bold bg-emerald-900 text-emerald-300 border border-emerald-500/40 rounded uppercase">🛡️ ESTÁVEL</span>':t.isNat1?s='<span class="px-2 py-0.5 text-[10px] font-black bg-red-700 text-white rounded uppercase shadow">💀 NAT 1 (+2 FALHAS)</span>':t.deltaSuccesses>0?s='<span class="px-2 py-0.5 text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40 rounded uppercase">🎲 SUCESSO</span>':s='<span class="px-2 py-0.5 text-[10px] font-bold bg-red-950 text-red-300 border border-red-500/40 rounded uppercase">⚠️ FALHA</span>',`
          <div class="p-3 rounded-lg bg-slate-950/90 border ${t.isNat20?"border-amber-500/50 shadow-amber-500/10":t.isNat1||t.status==="dead"?"border-red-500/50":"border-slate-800"} space-y-1">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                ${s}
                <span class="font-bold text-slate-200">${l(t.targetName)}</span>
                <span class="text-slate-400 font-medium">Salvaguarda Contra a Morte</span>
              </div>
              <span class="text-[10px] text-slate-500 font-mono">${t.timestamp}</span>
            </div>

            <div class="text-[11px] text-slate-300 flex items-center gap-3 flex-wrap font-mono">
              <span>Rolagem: <strong class="${t.isNat20?"text-amber-300 font-black text-sm":t.isNat1?"text-red-400 font-black text-sm":"text-slate-100 font-bold"}">${t.roll}</strong></span>
              <span>•</span>
              <span class="text-emerald-400 font-bold">Sucessos: ${t.totalSuccesses}/3</span>
              <span>•</span>
              <span class="text-red-400 font-bold">Falhas: ${t.totalFailures}/3</span>
            </div>

            <div class="text-[10px] ${t.isNat20?"text-amber-300 font-bold":t.status==="dead"?"text-red-400 font-bold":"text-slate-400"}">
              ${l(t.message)}
            </div>
          </div>
        `}let a="";return t.isCrit?a='<span class="px-2 py-0.5 text-[10px] font-black bg-amber-500 text-slate-950 rounded uppercase shadow">⚡ CRÍTICO</span>':t.isFumble?a='<span class="px-2 py-0.5 text-[10px] font-black bg-red-600 text-white rounded uppercase shadow">💀 FALHA</span>':t.isHit?a='<span class="px-2 py-0.5 text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40 rounded uppercase">ACERTO</span>':a='<span class="px-2 py-0.5 text-[10px] font-bold bg-slate-800 text-slate-400 rounded uppercase">ERROU</span>',`
        <div class="p-3 rounded-lg bg-slate-950/80 border ${t.isCrit?"border-amber-500/50":t.isHit?"border-emerald-500/30":"border-slate-800"} space-y-1">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              ${a}
              <span class="font-bold text-slate-200">${l(t.attackerName)} ➔ ${l(t.targetName)}</span>
              <span class="text-purple-400">(${l(t.attackName)})</span>
            </div>
            <span class="text-[10px] text-slate-500 font-mono">${t.timestamp}</span>
          </div>

          <div class="text-[11px] text-slate-300 flex items-center gap-3 flex-wrap font-mono">
            <span>Ataque: <strong class="text-amber-300">${t.attackTotal}</strong> (${t.chosenRoll} + ${t.bonus}) vs CA ${t.targetAC}</span>
            ${t.mode!=="normal"?`<span class="text-slate-400">[Modo: ${t.mode}]</span>`:""}
            ${t.isHit?`
              <span class="text-red-300 font-bold">Dano: ${t.damageTotal} ${t.damageBreakdown?`(${t.damageBreakdown})`:""}</span>
            `:""}
          </div>

          <!-- Elemental Affinities Applied -->
          ${(t.affinityNotes||[]).map(s=>`
            <div class="text-[10px] text-amber-300 font-bold flex items-center gap-1">
              <span>🛡️</span> ${l(s)}
            </div>
          `).join("")}

          <!-- Temp HP absorption notice -->
          ${t.tempHpAbsorbed>0?`
            <div class="text-[10px] text-blue-300">
              🛡️ ${t.tempHpAbsorbed} de dano absorvido por PV Temporário! (PV restante: ${t.targetRemainingHp})
            </div>
          `:""}

          <!-- 0 HP Damage Warning -->
          ${t.zeroHpDamageTaken?`
            <div class="text-[10px] text-red-400 font-black flex items-center gap-1">
              <span>💀</span> DANO A 0 PV: +${t.addedDeathFailures} Falha(s) de Morte adicionada(s) (Total: ${t.totalDeathFailures}/3)!
            </div>
          `:""}
        </div>
      `}).join("")}openAttackModal(e){const t=document.getElementById("modal-combat-attack"),a=document.getElementById("modal-combat-attack-content");if(!t||!a)return;m.playClick();const s=b.getState().character,r=b.getState().combat,o=r.combatants[r.currentTurnIndex]||null,n=[...s.attacks||[{name:"Raio de Fogo",bonus:"+7",damageFormula:"2d10",damageType:"Fogo",type:"Magia"},{name:"Adaga de Cristal",bonus:"+6",damageFormula:"1d4+3",damageType:"Perfurante",type:"Corpo-a-Corpo"}],{name:"Lâmina Flamejante Rúnica",bonus:"+7",damageFormula:"1d8+3 cortante + 1d6 fogo",damageType:"Cortante + Fogo",type:"Arma Mágica (Composta)"},{name:"Martelo Tempestuoso de Thorin",bonus:"+6",damageFormula:"2d6 contundente + 1d4 eletrico",damageType:"Contundente + Elétrico",type:"Elemental"}],d=[e.damageImmunities&&e.damageImmunities.length>0?`Imunidades: ${e.damageImmunities.join(", ")}`:"",e.damageResistances&&e.damageResistances.length>0?`Resistências: ${e.damageResistances.join(", ")}`:"",e.damageVulnerabilities&&e.damageVulnerabilities.length>0?`Vulnerabilidades: ${e.damageVulnerabilities.join(", ")}`:""].filter(Boolean).join(" | ");a.innerHTML=`
      <div class="flex items-center justify-between pb-3 border-b border-amber-500/40 mb-4">
        <div>
          <h4 class="font-arcane font-bold text-amber-300 text-base flex items-center gap-2">
            <span>⚔️</span> Resolução de Ataque vs CA (SRD 5.1)
          </h4>
          <span class="text-xs text-slate-400">Alvo: <strong class="text-slate-200">${l(e.name)}</strong> (CA ${e.ac}, PV ${e.hp}/${e.maxHp})</span>
          ${d?`
            <div class="text-[10px] text-amber-300/90 font-mono mt-0.5">🛡️ ${l(d)}</div>
          `:""}
        </div>
        <button id="btn-close-attack-modal" class="text-slate-400 hover:text-white text-xl">&times;</button>
      </div>

      <form id="form-resolve-attack" class="space-y-4 text-xs">
        <div>
          <label class="block font-semibold text-slate-300 mb-1">Atacante</label>
          <select id="atk-source" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500">
            <option value="player" selected>${l(s.name)} (Personagem do Jogador)</option>
            ${o&&!o.isPlayer?`
              <option value="active">${l(o.name)} (Combatente Ativo)</option>
            `:""}
          </select>
        </div>

        <div>
          <label class="block font-semibold text-slate-300 mb-1">Golpe / Arma / Magia</label>
          <select id="atk-preset" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500">
            ${n.map((x,g)=>`
              <option value="${g}" data-name="${l(x.name)}" data-bonus="${l(x.bonus)}" data-formula="${l(x.damageFormula)}" data-type="${l(x.damageType)}">
                ${l(x.name)} (Bônus: ${l(x.bonus)} | Dano: ${l(x.damageFormula)} ${l(x.damageType)})
              </option>
            `).join("")}
            <option value="custom">-- Ataque Customizado --</option>
          </select>
        </div>

        <div id="custom-attack-fields" class="hidden grid grid-cols-2 gap-3 p-3 rounded-lg bg-slate-950 border border-slate-800">
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Bônus de Ataque</label>
            <input type="number" id="custom-atk-bonus" value="6" class="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded text-slate-200 focus:outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Fórmula de Dano</label>
            <input type="text" id="custom-atk-formula" value="1d8+3" class="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded text-slate-200 focus:outline-none" />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Alcance</label>
            <select id="atk-range" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500">
              <option value="melee">Corpo-a-Corpo (1,5m)</option>
              <option value="ranged">À Distância</option>
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Condições do Alvo</label>
            <div class="p-2 bg-slate-950 rounded border border-slate-800 text-[11px] text-purple-300 truncate">
              ${(e.conditions||[]).join(", ")||"Nenhuma"}
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-3 border-t border-slate-800">
          <button type="button" id="btn-cancel-attack" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg">Cancelar</button>
          <button type="submit" class="px-4 py-2 bg-gradient-to-r from-red-800 to-red-600 hover:from-red-700 text-white font-bold rounded-lg shadow-lg flex items-center gap-1.5">
            <span>🎲</span> Executar Ataque vs CA
          </button>
        </div>
      </form>
    `,t.classList.remove("hidden");const i=()=>t.classList.add("hidden");a.querySelector("#btn-close-attack-modal")?.addEventListener("click",i),a.querySelector("#btn-cancel-attack")?.addEventListener("click",i);const c=a.querySelector("#atk-preset"),p=a.querySelector("#custom-attack-fields");c?.addEventListener("change",x=>{x.target.value==="custom"?p?.classList.remove("hidden"):p?.classList.add("hidden")}),a.querySelector("#form-resolve-attack")?.addEventListener("submit",x=>{x.preventDefault();const f=a.querySelector("#atk-source")?.value==="active"&&o?o:{name:s.name,isPlayer:!0},w=a.querySelector("#atk-range")?.value||"melee";let y="Ataque",P=6,C="1d8+3",k="Cortante";if(c?.value==="custom")y="Ataque Customizado",P=parseInt(a.querySelector("#custom-atk-bonus")?.value,10)||0,C=a.querySelector("#custom-atk-formula")?.value.trim()||"1d8";else{const L=c?.selectedOptions?.[0];if(L){y=L.dataset.name||"Ataque";const S=(L.dataset.bonus||"").match(/[+-]?\d+/);P=S?parseInt(S[0],10):5,C=L.dataset.formula||"1d8+3",k=L.dataset.type||"Dano"}}H.resolveAttack({attacker:f,target:e,attackName:y,attackBonus:P,damageFormula:C,damageType:k,rangeType:w}),i(),this.render(),this.bindEvents()})}addFromCompendium(e){const t=Math.floor(Math.random()*20)+1,a={id:$("c_monster"),name:e.name,isPlayer:!1,initiative:t,ac:e.ac||14,hp:e.hp||50,maxHp:e.hp||50,conditions:[],deathSaves:{successes:0,failures:0},damageImmunities:e.damageImmunities||[],damageResistances:e.damageResistances||[],damageVulnerabilities:e.damageVulnerabilities||[]},s=b.getState().combat.combatants;b.updateCombat({combatants:[...s,a]}),m.playClick(),h(`${e.name} convocado para o combate! (Init: ${t})`,"success")}}const X=new Be;class Pe{container=null;data={monsters:[],locations:[],spells:[],items:[],factions:[]};activeCategory="all";spellCircleFilter="all";spellSchoolFilter="all";searchQuery="";selectedItem=null;constructor(){this.container=null,this.data={monsters:[],locations:[],spells:[],items:[],factions:[]},this.activeCategory="all",this.spellCircleFilter="all",this.spellSchoolFilter="all",this.searchQuery="",this.selectedItem=null}async init(e="compendium-view"){this.container=document.getElementById(e),this.container&&(await this.loadData(),this.render(),this.bindEvents())}setCategory(e,t="all",a="all"){this.activeCategory=e,this.spellCircleFilter=t,this.spellSchoolFilter=a,this.container&&(this.render(),this.bindEvents())}async loadData(){try{const[e,t,a]=await Promise.all([fetch("data/lore.json"),fetch("data/monsters.json").catch(()=>null),fetch("data/spells.json").catch(()=>null)]);let s={};e&&e.ok&&(s=await e.json());let r=s.monsters||[];if(t&&t.ok){const d=(await t.json()).monsters||[],i=new Map;d.forEach(c=>i.set(c.id||c.name,c)),r.forEach(c=>{const p=c.id||c.name;i.has(p)||i.set(p,c)}),r=Array.from(i.values())}let o=s.spells||[];if(a&&a.ok){const n=await a.json(),d=n.spells||(Array.isArray(n)?n:[]),i=new Map;d.forEach(c=>i.set(c.id||c.name,c)),o.forEach(c=>{const p=c.id||c.name;i.has(p)||i.set(p,c)}),o=Array.from(i.values())}this.data={monsters:r,locations:s.locations||[],spells:o,items:s.items||[],factions:s.factions||[]}}catch(e){console.error("Falha ao carregar compêndio:",e),h("Aviso: Falha ao carregar compêndio","warning")}}render(){const e=this.searchQuery.toLowerCase(),t=[];(this.activeCategory==="all"||this.activeCategory==="monsters")&&this.data.monsters.forEach(a=>{(!e||a.name.toLowerCase().includes(e)||a.type.toLowerCase().includes(e)||a.cr&&a.cr.includes(e))&&t.push({...a,_category:"monsters",_categoryLabel:"Monstro / Bestiário"})}),(this.activeCategory==="all"||this.activeCategory==="locations")&&this.data.locations.forEach(a=>{(!e||a.name.toLowerCase().includes(e)||a.summary&&a.summary.toLowerCase().includes(e)||a.type&&a.type.toLowerCase().includes(e))&&t.push({...a,_category:"locations",_categoryLabel:"Plano & Local"})}),(this.activeCategory==="all"||this.activeCategory==="spells")&&this.data.spells.forEach(a=>{const s=this.spellCircleFilter==="all"||String(a.level)===String(this.spellCircleFilter),r=this.spellSchoolFilter==="all"||a.school&&a.school.toLowerCase()===this.spellSchoolFilter.toLowerCase();s&&r&&(!e||a.name.toLowerCase().includes(e)||a.school&&a.school.toLowerCase().includes(e)||a.desc&&a.desc.toLowerCase().includes(e)||a.classes&&a.classes.some(o=>o.toLowerCase().includes(e)))&&t.push({...a,_category:"spells",_categoryLabel:"Magia Arcana"})}),(this.activeCategory==="all"||this.activeCategory==="items")&&this.data.items.forEach(a=>{(!e||a.name.toLowerCase().includes(e)||a.rarity&&a.rarity.toLowerCase().includes(e)||a.desc&&a.desc.toLowerCase().includes(e))&&t.push({...a,_category:"items",_categoryLabel:"Item Mágico"})}),(this.activeCategory==="all"||this.activeCategory==="factions")&&this.data.factions.forEach(a=>{(!e||a.name.toLowerCase().includes(e)||a.leader&&a.leader.toLowerCase().includes(e)||a.desc&&a.desc.toLowerCase().includes(e))&&t.push({...a,_category:"factions",_categoryLabel:"Facção"})}),this.container.innerHTML=`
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
                value="${l(this.searchQuery)}"
                class="w-full px-3.5 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 shadow-inner"
              />
            </div>
          </div>

          <!-- Category Filter Pills -->
          <div class="flex flex-wrap gap-2 pt-4">
            ${[{id:"all",label:"Todos os Registros"},{id:"monsters",label:"🐉 Bestiário"},{id:"locations",label:"🏰 Planos & Locais"},{id:"spells",label:"🔮 Magias"},{id:"items",label:"⚔️ Itens Mágicos"},{id:"factions",label:"🛡️ Facções"}].map(a=>`
              <button 
                data-comp-cat="${a.id}" 
                class="comp-cat-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${this.activeCategory===a.id?"bg-amber-500 text-slate-950 shadow-md font-bold":"bg-slate-900 text-slate-300 hover:text-white border border-slate-800"}">
                ${a.label}
              </button>
            `).join("")}
          </div>

          <!-- Sub-filters for Spells (Circle & School) -->
          ${this.activeCategory==="spells"?`
            <div class="space-y-2 pt-3 border-t border-purple-500/20 mt-3">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[11px] text-purple-400 font-bold mr-1">Círculo:</span>
                ${[{id:"all",label:"Todos os Círculos"},{id:"0",label:"Truques (0)"},{id:"1",label:"1º Círculo"},{id:"2",label:"2º Círculo"},{id:"3",label:"3º Círculo"},{id:"4",label:"4º Círculo"},{id:"5",label:"5º Círculo"},{id:"6",label:"6º Círculo"},{id:"7",label:"7º Círculo"},{id:"8",label:"8º Círculo"},{id:"9",label:"9º Círculo"}].map(a=>`
                  <button 
                    data-spell-circle="${a.id}" 
                    class="px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${this.spellCircleFilter===a.id?"bg-purple-600 text-white shadow font-bold":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}">
                    ${a.label}
                  </button>
                `).join("")}
              </div>

              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[11px] text-purple-400 font-bold mr-1">Escola:</span>
                ${["all","Abjuração","Adivinhação","Conjuração","Encantamento","Evocação","Ilusão","Necromancia","Transmutação"].map(a=>`
                  <button 
                    data-spell-school="${a}" 
                    class="px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${this.spellSchoolFilter===a?"bg-amber-500 text-slate-950 shadow font-bold":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}">
                    ${a==="all"?"Todas as Escolas":a}
                  </button>
                `).join("")}
              </div>
            </div>
          `:""}
        </div>

        <!-- Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          ${t.length===0?`
            <div class="col-span-full text-center py-16 arcane-panel rounded-xl border border-slate-800">
              <span class="text-4xl block mb-2">🔍</span>
              <p class="text-slate-400 text-sm font-semibold">Nenhum tomo arcano encontrado para "${l(this.searchQuery)}".</p>
              <p class="text-slate-500 text-xs mt-1">Experimente outros termos de busca ou selecione outra categoria.</p>
            </div>
          `:t.map(a=>this.renderCard(a)).join("")}
        </div>

      </div>

      <!-- Statblock / Lore Detail Modal -->
      <div id="modal-compendium-detail" class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden">
        <div id="modal-compendium-content" class="arcane-panel p-6 rounded-2xl border border-amber-500/40 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
          <!-- Dynamic detail content -->
        </div>
      </div>
    `}renderCard(e){return e._category==="monsters"?`
        <div class="arcane-card arcane-panel rounded-xl border border-amber-500/20 flex flex-col justify-between overflow-hidden">
          ${e.image?`
            <div class="h-48 w-full overflow-hidden relative group bg-slate-950/80 flex items-center justify-center border-b border-amber-500/10">
              <img src="${e.image}" alt="${l(e.name)}" class="h-full w-full object-contain p-2 group-hover:scale-110 transition-transform duration-500" loading="lazy" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none"></div>
              <span class="absolute top-3 right-3 px-2.5 py-0.5 text-xs font-black bg-amber-500 text-slate-950 rounded-full shadow">
                ND ${e.cr}
              </span>
            </div>
          `:""}

          <div class="p-4 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between text-xs text-purple-400 font-semibold mb-1">
                <span>${l(e.type)}</span>
                <span>${l(e.size)}</span>
              </div>

              <h4 class="font-arcane font-bold text-base text-slate-100 mb-2">
                ${l(e.name)}
              </h4>

              <div class="grid grid-cols-2 gap-2 p-2 rounded-lg bg-slate-950/70 border border-slate-800/80 text-xs mb-3">
                <div>CA: <strong class="text-amber-400">${e.ac}</strong> (${l(e.acType||"Armadura")})</div>
                <div>PV: <strong class="text-red-400">${e.hp}</strong> <span class="text-[10px] text-slate-400">(${e.hpFormula})</span></div>
              </div>

              <p class="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-4">
                ${l(e.description)}
              </p>
            </div>

            <div class="flex items-center gap-2 pt-3 border-t border-slate-800">
              <button 
                data-view-monster="${e.id}" 
                class="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all">
                Ver Statblock 📖
              </button>
              <button 
                data-summon-monster="${e.id}" 
                class="px-3 py-1.5 rounded-lg bg-red-950/80 hover:bg-red-900 border border-red-700/60 text-xs font-bold text-red-200 transition-all flex items-center gap-1 shadow">
                <span>⚔️</span> Combate
              </button>
            </div>
          </div>
        </div>
      `:e._category==="locations"?`
        <div class="arcane-card arcane-panel rounded-xl border border-amber-500/20 flex flex-col justify-between overflow-hidden">
          ${e.image?`
            <div class="h-44 w-full overflow-hidden relative group">
              <img src="${e.image}" alt="${l(e.name)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
              <span class="absolute top-3 right-3 px-2 py-0.5 text-[10px] font-bold bg-purple-950/90 text-purple-200 border border-purple-500/40 rounded-full shadow">
                ${l(e.dangerLevel)}
              </span>
            </div>
          `:""}

          <div class="p-4 flex-1 flex flex-col justify-between">
            <div>
              <span class="text-[11px] font-semibold text-cyan-400 block mb-1">${l(e.type)}</span>
              <h4 class="font-arcane font-bold text-base text-slate-100 mb-2">
                ${l(e.name)}
              </h4>
              <p class="text-xs text-slate-300 leading-relaxed mb-4">
                ${l(e.summary)}
              </p>
            </div>

            <button 
              data-view-location="${e.id}" 
              class="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all">
              Explorar Crônicas 📜
            </button>
          </div>
        </div>
      `:e._category==="spells"?`
        <div class="arcane-card arcane-panel p-5 rounded-xl border border-purple-500/30 flex flex-col justify-between hover:border-purple-400/60 transition-colors">
          <div>
            <div class="flex items-center justify-between text-xs text-purple-300 font-semibold mb-1">
              <span class="px-2 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-800/60 text-[10px] font-bold">
                ${e.level===0?"Truque":`${e.level}º Círculo`}
              </span>
              <span class="text-amber-400 font-medium text-[11px]">${l(e.school)}</span>
            </div>

            <h4 class="font-arcane font-bold text-base text-slate-100 mb-2 mt-1">
              ${l(e.name)}
            </h4>

            <div class="text-[11px] text-slate-400 space-y-1 mb-3 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800/80">
              <div>Tempo: <strong class="text-slate-200">${l(e.castTime)}</strong></div>
              <div>Alcance: <strong class="text-slate-200">${l(e.range)}</strong></div>
              <div>Duração: <strong class="text-slate-200">${l(e.duration)}</strong></div>
              ${e.components?`<div>Comp.: <span class="font-mono text-slate-300">${l(e.components)}</span></div>`:""}
            </div>

            <p class="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-3 font-sans">
              ${l(e.desc)}
            </p>

            ${e.classes&&e.classes.length>0?`
              <div class="flex flex-wrap gap-1 mb-4">
                ${e.classes.map(t=>`<span class="px-1.5 py-0.5 rounded bg-slate-900 border border-purple-900/40 text-[9px] text-purple-300 font-medium">${l(t)}</span>`).join("")}
              </div>
            `:""}
          </div>

          <button 
            data-view-spell="${e.id}" 
            class="w-full py-2 rounded-lg bg-purple-950/60 hover:bg-purple-900 border border-purple-700/60 hover:border-purple-500 text-xs font-bold text-purple-200 transition-all flex items-center justify-center gap-1.5 shadow">
            <span>🔮</span> Detalhes da Invocação
          </button>
        </div>
      `:e._category==="items"?`
        <div class="arcane-card arcane-panel p-5 rounded-xl border border-amber-500/25 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-xs font-semibold mb-1 text-amber-400">
              <span>${l(e.rarity)}</span>
              <span class="text-slate-400 font-mono">${l(e.value||"")}</span>
            </div>

            <h4 class="font-arcane font-bold text-base text-slate-100 mb-2">
              ${l(e.name)}
            </h4>

            <div class="text-[11px] text-slate-400 mb-3">${l(e.type)}</div>

            <p class="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-4">
              ${l(e.desc)}
            </p>
          </div>

          <button 
            data-view-item="${e.id}" 
            class="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-amber-200 transition-all">
            Inspecionar Relíquia ⚔️
          </button>
        </div>
      `:`
      <div class="arcane-card arcane-panel p-5 rounded-xl border border-slate-700 flex flex-col justify-between">
        <div>
          <span class="text-[10px] uppercase font-bold text-cyan-400 tracking-wider block mb-1">Facção & Guilda</span>
          <h4 class="font-arcane font-bold text-base text-slate-100 mb-2">
            ${l(e.name)}
          </h4>
          <div class="text-[11px] text-slate-400 mb-2">Líder: <strong class="text-amber-300">${l(e.leader)}</strong></div>
          <p class="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-4">
            ${l(e.desc)}
          </p>
        </div>

        <div class="text-[11px] text-slate-400 pt-2 border-t border-slate-800">
          Influência: <strong class="text-slate-200">${l(e.influence)}</strong>
        </div>
      </div>
    `}bindEvents(){this.container.querySelectorAll(".comp-cat-btn").forEach(t=>{t.addEventListener("click",()=>{this.activeCategory=t.dataset.compCat,m.playClick(),this.render(),this.bindEvents()})}),this.container.querySelectorAll("[data-spell-circle]").forEach(t=>{t.addEventListener("click",()=>{this.spellCircleFilter=t.dataset.spellCircle,m.playClick(),this.render(),this.bindEvents()})}),this.container.querySelectorAll("[data-spell-school]").forEach(t=>{t.addEventListener("click",()=>{this.spellSchoolFilter=t.dataset.spellSchool,m.playClick(),this.render(),this.bindEvents()})}),document.getElementById("compendium-search")?.addEventListener("input",t=>{this.searchQuery=t.target.value,this.render(),this.bindEvents();const a=document.getElementById("compendium-search");a&&(a.focus(),a.selectionStart=a.selectionEnd=a.value.length)}),this.container.querySelectorAll("button[data-summon-monster]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.summonMonster,s=this.data.monsters.find(r=>r.id===a);s&&X.addFromCompendium(s)})}),this.container.querySelectorAll("button[data-view-monster]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.viewMonster,s=this.data.monsters.find(r=>r.id===a);s&&this.openMonsterModal(s)})}),this.container.querySelectorAll("button[data-view-location]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.viewLocation,s=this.data.locations.find(r=>r.id===a);s&&this.openLocationModal(s)})}),this.container.querySelectorAll("button[data-view-spell]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.viewSpell,s=this.data.spells.find(r=>r.id===a);s&&this.openSpellModal(s)})}),this.container.querySelectorAll("button[data-view-item]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.viewItem,s=this.data.items.find(r=>r.id===a);s&&this.openItemModal(s)})})}openMonsterModal(e){const t=document.getElementById("modal-compendium-detail"),a=document.getElementById("modal-compendium-content");if(!t||!a)return;m.playClick();const s=e.stats||{str:10,dex:10,con:10,int:10,wis:10,cha:10},r=o=>{const n=Math.floor((o-10)/2);return n>=0?`+${n}`:`${n}`};a.innerHTML=`
      <div class="flex items-center justify-between pb-3 border-b border-amber-500/40 mb-4">
        <div>
          <h3 class="font-arcane font-black text-xl text-amber-300">${l(e.name)}</h3>
          <div class="text-xs text-slate-400">${l(e.size)} ${l(e.type)}, ${l(e.alignment)}</div>
        </div>
        <button id="btn-close-statblock" class="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>

      ${e.image?`
        <div class="mb-4 rounded-xl overflow-hidden border border-amber-500/30 bg-slate-950/90 h-64 md:h-72 flex items-center justify-center p-3 relative shadow-inner group">
          <img src="${e.image}" alt="${l(e.name)}" class="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" />
          <span class="absolute bottom-2 right-3 text-[10px] font-mono text-amber-400/80 bg-slate-900/90 px-2 py-0.5 rounded border border-amber-500/20 backdrop-blur">
            Ilustração Canônica • Manual dos Monstros 5e
          </span>
        </div>
      `:""}

      <!-- Armor & Hit Points -->
      <div class="grid grid-cols-3 gap-3 text-center mb-4 text-xs">
        <div class="p-2 bg-slate-950 rounded-lg border border-slate-800">
          <span class="text-slate-400 block text-[10px]">Classe de Armadura</span>
          <span class="text-base font-bold text-amber-400">${e.ac}</span> (${l(e.acType||"")})
        </div>
        <div class="p-2 bg-slate-950 rounded-lg border border-slate-800">
          <span class="text-slate-400 block text-[10px]">Pontos de Vida</span>
          <span class="text-base font-bold text-red-400">${e.hp}</span> (${l(e.hpFormula||"")})
        </div>
        <div class="p-2 bg-slate-950 rounded-lg border border-slate-800">
          <span class="text-slate-400 block text-[10px]">Deslocamento</span>
          <span class="text-xs font-bold text-slate-200">${l(e.speed)}</span>
        </div>
      </div>

      <!-- Attributes Row -->
      <div class="grid grid-cols-6 gap-2 text-center mb-4 text-xs font-mono">
        ${["str","dex","con","int","wis","cha"].map(o=>`
          <div class="p-2 bg-slate-950 rounded border border-slate-800">
            <span class="text-[10px] text-slate-500 uppercase block font-bold">${o}</span>
            <span class="font-bold text-slate-200">${s[o]}</span>
            <span class="text-amber-400 block text-[10px]">(${r(s[o])})</span>
          </div>
        `).join("")}
      </div>

      <!-- Saves & Senses -->
      <div class="text-xs space-y-1 mb-4 text-slate-300">
        ${e.saves?`<div><strong>Testes de Resistência:</strong> ${l(e.saves)}</div>`:""}
        ${e.skills?`<div><strong>Perícias:</strong> ${l(e.skills)}</div>`:""}
        ${e.senses?`<div><strong>Sentidos:</strong> ${l(e.senses)}</div>`:""}
        ${e.languages?`<div><strong>Idiomas:</strong> ${l(e.languages)}</div>`:""}
        <div><strong>Nível de Desafio:</strong> <span class="text-amber-400 font-bold">${e.cr}</span> (${e.xp} XP)</div>
        ${e.damageImmunities&&e.damageImmunities.length>0?`<div><strong>Imunidades a Dano:</strong> <span class="text-emerald-300 font-mono">${l(e.damageImmunities.join(", "))}</span></div>`:""}
        ${e.damageResistances&&e.damageResistances.length>0?`<div><strong>Resistências a Dano:</strong> <span class="text-blue-300 font-mono">${l(e.damageResistances.join(", "))}</span></div>`:""}
        ${e.damageVulnerabilities&&e.damageVulnerabilities.length>0?`<div><strong>Vulnerabilidades a Dano:</strong> <span class="text-red-300 font-mono">${l(e.damageVulnerabilities.join(", "))}</span></div>`:""}
        ${e.conditionImmunities&&e.conditionImmunities.length>0?`<div><strong>Imunidades a Condições:</strong> <span class="text-purple-300">${l(e.conditionImmunities.join(", "))}</span></div>`:""}
      </div>

      <!-- Traits -->
      ${(e.traits||[]).length>0?`
        <div class="border-t border-slate-800 pt-3 mb-4 space-y-2">
          <h4 class="font-arcane font-bold text-sm text-purple-300">Habilidades Especiais</h4>
          ${e.traits.map(o=>`
            <div class="text-xs text-slate-300">
              <strong class="text-amber-300">${l(o.name)}.</strong> ${l(o.desc)}
            </div>
          `).join("")}
        </div>
      `:""}

      <!-- Actions -->
      ${(e.actions||[]).length>0?`
        <div class="border-t border-slate-800 pt-3 mb-4 space-y-2">
          <h4 class="font-arcane font-bold text-sm text-amber-300">Ações</h4>
          ${e.actions.map(o=>`
            <div class="text-xs text-slate-300 p-2 rounded bg-slate-950/60 border border-slate-800/80">
              <strong class="text-amber-200">${l(o.name)}.</strong> ${l(o.desc)}
            </div>
          `).join("")}
        </div>
      `:""}

      <!-- Modal Footer -->
      <div class="flex justify-end gap-3 pt-3 border-t border-slate-800">
        <button id="btn-modal-summon" class="px-4 py-2 bg-gradient-to-r from-red-800 to-red-600 hover:from-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow">
          ⚔️ Enviar ao Encontro
        </button>
      </div>
    `,t.classList.remove("hidden"),document.getElementById("btn-close-statblock")?.addEventListener("click",()=>{t.classList.add("hidden")}),document.getElementById("btn-modal-summon")?.addEventListener("click",()=>{X.addFromCompendium(e),t.classList.add("hidden")})}openLocationModal(e){const t=document.getElementById("modal-compendium-detail"),a=document.getElementById("modal-compendium-content");!t||!a||(m.playClick(),a.innerHTML=`
      <div class="flex items-center justify-between pb-3 border-b border-amber-500/40 mb-4">
        <div>
          <h3 class="font-arcane font-black text-xl text-amber-300">${l(e.name)}</h3>
          <span class="text-xs text-purple-400 font-semibold">${l(e.type)} • Perigo: ${l(e.dangerLevel)}</span>
        </div>
        <button id="btn-close-loc" class="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>

      ${e.image?`
        <div class="mb-4 rounded-xl overflow-hidden border border-amber-500/30 max-h-64">
          <img src="${e.image}" alt="${l(e.name)}" class="w-full h-full object-cover" />
        </div>
      `:""}

      <div class="text-xs text-slate-300 space-y-3 leading-relaxed">
        <p class="font-medium text-slate-200">${l(e.summary)}</p>
        <p class="text-slate-400">${l(e.details||"")}</p>
      </div>
    `,t.classList.remove("hidden"),document.getElementById("btn-close-loc")?.addEventListener("click",()=>t.classList.add("hidden")))}openSpellModal(e){const t=document.getElementById("modal-compendium-detail"),a=document.getElementById("modal-compendium-content");!t||!a||(m.playClick(),a.innerHTML=`
      <div class="flex items-center justify-between pb-3 border-b border-purple-500/40 mb-4">
        <div>
          <h3 class="font-arcane font-black text-xl text-amber-300">${l(e.name)}</h3>
          <span class="text-xs text-purple-400 font-semibold">${e.level===0?"Truque":`${e.level}º Círculo`} • Escola de ${l(e.school)}</span>
        </div>
        <button id="btn-close-spell" class="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>

      ${e.classes&&e.classes.length>0?`
        <div class="mb-4 flex items-center gap-1.5 flex-wrap p-2 rounded-lg bg-slate-950/80 border border-slate-800">
          <span class="text-[11px] text-slate-400 font-semibold mr-1">Classes Conjuradoras:</span>
          ${e.classes.map(s=>`<span class="px-2 py-0.5 rounded-md bg-purple-950 text-purple-300 border border-purple-700/50 text-[10px] font-bold">${l(s)}</span>`).join("")}
        </div>
      `:""}

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs p-3 rounded-lg bg-slate-950 border border-slate-800 mb-4">
        <div><span class="text-slate-500 block">Tempo:</span> <strong class="text-slate-200">${l(e.castTime)}</strong></div>
        <div><span class="text-slate-500 block">Alcance:</span> <strong class="text-slate-200">${l(e.range)}</strong></div>
        <div><span class="text-slate-500 block">Componentes:</span> <strong class="text-slate-200">${l(e.components)}</strong></div>
        <div><span class="text-slate-500 block">Duração:</span> <strong class="text-slate-200">${l(e.duration)}</strong></div>
      </div>

      <div class="text-xs text-slate-300 leading-relaxed mb-4 font-sans space-y-2">
        <p>${l(e.desc)}</p>
      </div>

      ${e.higherLevels?`
        <div class="text-xs p-3 rounded-lg bg-purple-950/50 border border-purple-700/60 text-purple-200 leading-relaxed font-sans">
          <strong class="text-purple-300 flex items-center gap-1 mb-1"><span>✨</span> Em Níveis Superiores:</strong>
          <span>${l(e.higherLevels)}</span>
        </div>
      `:""}
    `,t.classList.remove("hidden"),document.getElementById("btn-close-spell")?.addEventListener("click",()=>t.classList.add("hidden")))}openItemModal(e){const t=document.getElementById("modal-compendium-detail"),a=document.getElementById("modal-compendium-content");!t||!a||(m.playClick(),a.innerHTML=`
      <div class="flex items-center justify-between pb-3 border-b border-amber-500/40 mb-4">
        <div>
          <h3 class="font-arcane font-black text-xl text-amber-300">${l(e.name)}</h3>
          <span class="text-xs text-amber-400 font-semibold">${l(e.rarity)} • ${l(e.type)}</span>
        </div>
        <button id="btn-close-item" class="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>

      <div class="flex items-center gap-4 text-xs p-3 rounded-lg bg-slate-950 border border-slate-800 mb-4">
        <div>Valor Estimado: <strong class="text-amber-400">${l(e.value||"Inestimável")}</strong></div>
        <div>Peso: <strong class="text-slate-200">${l(e.weight||"N/A")}</strong></div>
      </div>

      <div class="text-xs text-slate-300 leading-relaxed">
        ${l(e.desc)}
      </div>
    `,t.classList.remove("hidden"),document.getElementById("btn-close-item")?.addEventListener("click",()=>t.classList.add("hidden")))}}const M=new Pe,ee="ARCANE_AUTH_ACCOUNTS_V1",te="ARCANE_ACTIVE_USER_V1",Re={id:"usr_valeros",name:"Valeros Nyx",email:"valeros@arcanelore.realm",passwordHash:"arcanelore123",classType:"Feiticeiro da Tempestade",title:"Mestre da Evocação",avatar:"assets/images/Dado.png",level:5,campaign:"A Ascensão de Tiamat",joinedDate:"2026-09-01"};class je{accounts;currentUser;subscribers;constructor(){this.accounts=this._loadAccounts(),this.currentUser=this._loadSession(),this.subscribers=new Set}_loadAccounts(){try{const t=typeof localStorage<"u"?localStorage.getItem(ee):null;if(t)return JSON.parse(t)}catch(t){console.warn("Falha ao carregar contas locais:",t)}const e=[Re];return typeof localStorage<"u"&&localStorage.setItem(ee,JSON.stringify(e)),e}_loadSession(){try{const e=typeof localStorage<"u"?localStorage.getItem(te):null;if(e)return JSON.parse(e)}catch(e){console.warn("Falha ao carregar sessão ativa:",e)}return null}_saveAccounts(){typeof localStorage<"u"&&localStorage.setItem(ee,JSON.stringify(this.accounts))}_saveSession(e){typeof localStorage>"u"||(e?localStorage.setItem(te,JSON.stringify(e)):localStorage.removeItem(te))}subscribe(e){return this.subscribers.add(e),()=>this.subscribers.delete(e)}_notify(){this.subscribers.forEach(e=>e(this.currentUser))}getCurrentUser(){return this.currentUser}isLoggedIn(){return!!this.currentUser}async login(e,t){const a=(e||"").trim().toLowerCase(),s=this.accounts.find(o=>o.email.toLowerCase()===a);if(!s)return h("Nenhum aventureiro encontrado com este email!","danger"),!1;const r=await ye(t,s.passwordHash);return r.valid?(r.needsUpgrade&&(s.passwordHash=await ie(t),this._saveAccounts()),this.currentUser={...s,sessionStart:new Date().toISOString()},this._saveSession(this.currentUser),this._notify(),m.playQuestComplete(),h(`Bem-vindo de volta, ${this.currentUser.name}!`,"success"),!0):(h("Senha arcana incorreta!","danger"),!1)}async register({name:e,email:t,password:a,classType:s="Guerreiro",title:r="Iniciado Arcano",avatar:o="assets/images/Dado.png"}){const n=(t||"").trim().toLowerCase();if(!e||!n||!a)return h("Preencha todos os campos obrigatórios!","warning"),!1;if(this.accounts.some(c=>c.email.toLowerCase()===n))return h("Este email de aventureiro já foi registrado!","warning"),!1;const d=await ie(a),i={id:$("usr"),name:e.trim(),email:n,passwordHash:d,classType:s.trim(),title:r.trim(),avatar:o||"assets/images/Dado.png",level:1,campaign:"Nova Campanha",joinedDate:new Date().toISOString().slice(0,10)};return this.accounts.push(i),this._saveAccounts(),this.currentUser={...i,sessionStart:new Date().toISOString()},this._saveSession(this.currentUser),this._notify(),m.playQuestComplete(),h(`Aventureiro ${i.name} registrado com sucesso!`,"success"),!0}logout(){this.currentUser=null,this._saveSession(null),this._notify(),m.playClick(),h("Sessão encerrada com segurança.","info"),setTimeout(()=>{window.location.href="index.html"},400)}initModal(e="modal-auth",t="btn-user-profile"){const a=document.getElementById(e),s=document.getElementById(t);a&&(this.updateTriggerUI(s),this.subscribe(()=>this.updateTriggerUI(s)),s?.addEventListener("click",()=>{this.renderModalContent(a),a.classList.remove("hidden"),m.playClick()}))}updateTriggerUI(e){e&&(this.currentUser?(e.innerHTML=`
        <span class="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-xs font-bold text-amber-300">
          ${l(this.currentUser.name.charAt(0))}
        </span>
        <span class="hidden sm:inline font-semibold text-slate-200 text-xs truncate max-w-[120px]">${l(this.currentUser.name)}</span>
      `,e.className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-obsidian-950 border border-amber-500/30 hover:border-amber-500/60 transition-all"):(e.innerHTML=`
        <span>👤</span>
        <span class="hidden sm:inline font-semibold text-xs">Entrar</span>
      `,e.className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold transition-all"))}renderModalContent(e){const t=e.querySelector("#modal-auth-content")||e;if(this.currentUser){t.innerHTML=`
        <div class="arcane-panel p-6 rounded-2xl border border-amber-500/40 w-full max-w-md shadow-2xl relative">
          <div class="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
            <h4 class="font-arcane font-bold text-amber-300 text-base flex items-center gap-2">
              <span>🧙‍♂️</span> Perfil do Aventureiro
            </h4>
            <button id="btn-close-auth-modal" class="text-slate-400 hover:text-white text-xl">&times;</button>
          </div>

          <div class="space-y-4 text-xs">
            <div class="flex items-center gap-4 p-3 rounded-xl bg-slate-950 border border-slate-800">
              <img src="${this.currentUser.avatar}" alt="Avatar" class="w-14 h-14 rounded-xl object-contain bg-slate-900 border border-amber-500/40 p-1" />
              <div>
                <h5 class="font-arcane font-bold text-base text-amber-300">${l(this.currentUser.name)}</h5>
                <span class="text-purple-400 font-semibold">${l(this.currentUser.classType)} • Nível ${this.currentUser.level}</span>
                <p class="text-[11px] text-slate-400 mt-0.5">${l(this.currentUser.title)}</p>
              </div>
            </div>

            <div class="space-y-2 p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-300">
              <div class="flex justify-between">
                <span class="text-slate-400">Email:</span>
                <span class="font-mono text-slate-200">${l(this.currentUser.email)}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400">Campanha Ativa:</span>
                <span class="font-semibold text-amber-400">${l(this.currentUser.campaign)}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400">Membro Desde:</span>
                <span>${l(this.currentUser.joinedDate)}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400">Armazenamento:</span>
                <span class="text-emerald-400 font-semibold">Local-First (Ativo)</span>
              </div>
            </div>

            <div class="flex items-center justify-between pt-3 border-t border-slate-800">
              <button id="btn-auth-switch" class="text-xs text-amber-400 hover:text-amber-300 font-semibold">
                Trocar de Conta
              </button>

              <button id="btn-auth-logout" class="px-3 py-1.5 bg-red-950/80 hover:bg-red-900 border border-red-700/50 text-red-200 font-bold rounded-lg transition-all">
                Sair da Sessão
              </button>
            </div>
          </div>
        </div>
      `,t.querySelector("#btn-close-auth-modal")?.addEventListener("click",()=>e.classList.add("hidden")),t.querySelector("#btn-auth-logout")?.addEventListener("click",()=>{this.logout(),e.classList.add("hidden")}),t.querySelector("#btn-auth-switch")?.addEventListener("click",()=>{this.currentUser=null,this.renderModalContent(e)});return}t.innerHTML=`
      <div class="arcane-panel p-6 rounded-2xl border border-amber-500/40 w-full max-w-md shadow-2xl relative">
        <div class="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
          <h4 class="font-arcane font-bold text-amber-300 text-base flex items-center gap-2">
            <span>🛡️</span> Acesso ao Codex Arcane
          </h4>
          <button id="btn-close-auth-modal" class="text-slate-400 hover:text-white text-xl">&times;</button>
        </div>

        <!-- Tabs: Entrar / Cadastrar -->
        <div class="flex border-b border-slate-800 mb-4">
          <button id="tab-login-btn" class="flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-amber-500 text-amber-400">
            Entrar
          </button>
          <button id="tab-register-btn" class="flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200">
            Novo Aventureiro
          </button>
        </div>

        <!-- Login Form -->
        <form id="form-login" class="space-y-3 text-xs">
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Email do Aventureiro</label>
            <input type="email" id="login-email" value="valeros@arcanelore.realm" required class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
          </div>
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Senha Arcana</label>
            <input type="password" id="login-password" value="arcanelore123" required class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
          </div>
          <button type="submit" class="w-full py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg transition-all mt-2">
            Entrar no Reino
          </button>
        </form>

        <!-- Register Form (hidden initially) -->
        <form id="form-register" class="space-y-3 text-xs hidden">
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Nome do Personagem / Jogador *</label>
            <input type="text" id="reg-name" required placeholder="Ex: Elidor Estrela-da-Manhã" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
          </div>
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Email *</label>
            <input type="email" id="reg-email" required placeholder="aventureiro@reino.com" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
          </div>
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Senha *</label>
            <input type="password" id="reg-password" required placeholder="Chave secreta" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="block font-semibold text-slate-300 mb-1">Classe</label>
              <select id="reg-class" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500">
                <option value="Guerreiro">Guerreiro</option>
                <option value="Mago">Mago</option>
                <option value="Ladino">Ladino</option>
                <option value="Clérigo">Clérigo</option>
                <option value="Feiticeiro">Feiticeiro</option>
                <option value="Paladino">Paladino</option>
                <option value="Patrulheiro">Patrulheiro</option>
                <option value="Bárbaro">Bárbaro</option>
              </select>
            </div>
            <div>
              <label class="block font-semibold text-slate-300 mb-1">Título</label>
              <input type="text" id="reg-title" placeholder="Ex: Cavaleiro Prateado" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" />
            </div>
          </div>
          <button type="submit" class="w-full py-2.5 bg-gradient-to-r from-purple-800 to-purple-600 hover:from-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg transition-all mt-2">
            Registrar Aventureiro
          </button>
        </form>

        <div class="pt-3 border-t border-slate-800 mt-3 text-center text-[11px] text-slate-400">
          Autenticação 100% Local-First com suporte a multi-contas offline.
        </div>
      </div>
    `,t.querySelector("#btn-close-auth-modal")?.addEventListener("click",()=>e.classList.add("hidden"));const a=t.querySelector("#tab-login-btn"),s=t.querySelector("#tab-register-btn"),r=t.querySelector("#form-login"),o=t.querySelector("#form-register");a?.addEventListener("click",()=>{a.className="flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-amber-500 text-amber-400",s.className="flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200",r.classList.remove("hidden"),o.classList.add("hidden")}),s?.addEventListener("click",()=>{s.className="flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-purple-500 text-purple-400",a.className="flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200",o.classList.remove("hidden"),r.classList.add("hidden")}),r?.addEventListener("submit",async n=>{n.preventDefault();const d=t.querySelector("#login-email")?.value,i=t.querySelector("#login-password")?.value;await this.login(d,i)&&e.classList.add("hidden")}),o?.addEventListener("submit",async n=>{n.preventDefault();const d=t.querySelector("#reg-name")?.value,i=t.querySelector("#reg-email")?.value,c=t.querySelector("#reg-password")?.value,p=t.querySelector("#reg-class")?.value,u=t.querySelector("#reg-title")?.value||"Aventureiro";await this.register({name:d,email:i,password:c,classType:p,title:u})&&e.classList.add("hidden")})}initHeroPortal(e="hero-auth-portal"){const t=document.getElementById(e);if(!t)return;const a=()=>{const s=this.getCurrentUser();if(s)t.innerHTML=`
          <div class="arcane-panel p-5 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-obsidian-950 via-slate-900/60 to-obsidian-950 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-purple-700 p-0.5 shadow-lg border border-amber-400/50 shrink-0 overflow-hidden">
                <img src="${l(s.avatar||"assets/images/Dado.png")}" alt="${l(s.name)}" class="w-full h-full object-cover rounded-[14px]" />
              </div>
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <h3 class="font-arcane font-bold text-lg text-amber-300">${l(s.name)}</h3>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                    🛡️ Sessão Ativa
                  </span>
                </div>
                <p class="text-xs text-slate-300 font-sans mt-0.5">
                  <span class="text-purple-300 font-semibold">${l(s.classType||"Aventureiro")}</span> • Nível <strong class="text-amber-400">${s.level||1}</strong> • Campanha: <span class="text-slate-400">${l(s.campaign||"Geral")}</span>
                </p>
                <p class="text-[11px] text-slate-500 font-mono mt-0.5">${l(s.email)}</p>
              </div>
            </div>

            <div class="flex items-center gap-2 w-full md:w-auto">
              <button id="btn-hero-switch-acc" class="flex-1 md:flex-none px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white transition-all flex items-center justify-center gap-1.5 shadow">
                <span>🔄</span> Trocar Conta
              </button>
              <button id="btn-hero-logout" class="flex-1 md:flex-none px-4 py-2 rounded-xl bg-red-950/50 hover:bg-red-900/60 border border-red-800/50 text-xs font-semibold text-red-300 hover:text-red-200 transition-all flex items-center justify-center gap-1.5 shadow">
                <span>🚪</span> Sair
              </button>
            </div>
          </div>
        `,t.querySelector("#btn-hero-switch-acc")?.addEventListener("click",()=>{this.currentUser=null,this._saveSession(null),this._notify()}),t.querySelector("#btn-hero-logout")?.addEventListener("click",()=>{this.logout()});else{t.innerHTML=`
          <div class="arcane-panel p-6 rounded-2xl border border-amber-500/30 bg-obsidian-950/90 shadow-2xl relative overflow-hidden">
            <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              
              <div class="max-w-md space-y-2">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40 inline-block">
                  Portal de Acesso Arcano
                </span>
                <h3 class="font-arcane font-black text-xl sm:text-2xl text-amber-400">
                  Entre no Nexus ou Inicie sua Jornada
                </h3>
                <p class="text-xs text-slate-300 leading-relaxed font-sans">
                  Conecte seu perfil de jogador para salvar suas campanhas, fichas e histórico de batalha localmente com persistência garantida.
                </p>
              </div>

              <div class="w-full lg:max-w-md bg-slate-950/80 p-5 rounded-xl border border-slate-800 shadow-inner">
                <!-- Tabs Entrar / Criar Conta -->
                <div class="flex border-b border-slate-800 mb-4">
                  <button id="btn-hero-tab-login" class="flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-amber-500 text-amber-400 transition-all">
                    🔑 Entrar
                  </button>
                  <button id="btn-hero-tab-register" class="flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200 transition-all">
                    ✨ Criar Conta
                  </button>
                </div>

                <!-- Form Login -->
                <form id="hero-form-login" class="space-y-3 text-xs">
                  <div>
                    <label class="block font-semibold text-slate-300 mb-1">E-mail do Jogador</label>
                    <input type="email" id="hero-login-email" required value="valeros@arcanelore.realm" class="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" placeholder="seu@email.com" />
                  </div>
                  <div>
                    <label class="block font-semibold text-slate-300 mb-1">Senha Arcana</label>
                    <input type="password" id="hero-login-password" required value="arcanelore123" class="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500" placeholder="Sua senha" />
                  </div>
                  <div class="flex items-center justify-between text-[11px] text-slate-400">
                    <label class="flex items-center gap-1.5 cursor-pointer">
                      <input type="checkbox" id="hero-login-remember" checked class="rounded bg-slate-900 border-slate-700 text-amber-500 focus:ring-0" />
                      <span>Lembrar-me neste navegador</span>
                    </label>
                  </div>
                  <button type="submit" class="w-full py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg shadow transition-all">
                    Entrar no Nexus
                  </button>
                </form>

                <!-- Form Register -->
                <form id="hero-form-register" class="space-y-3 text-xs hidden">
                  <div>
                    <label class="block font-semibold text-slate-300 mb-1">Nome do Jogador / Personagem *</label>
                    <input type="text" id="hero-reg-name" required class="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-purple-500" placeholder="Ex: Mestre Arcano" />
                  </div>
                  <div>
                    <label class="block font-semibold text-slate-300 mb-1">E-mail *</label>
                    <input type="email" id="hero-reg-email" required class="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-purple-500" placeholder="mestre@reino.com" />
                  </div>
                  <div class="grid grid-cols-2 gap-2">
                    <div>
                      <label class="block font-semibold text-slate-300 mb-1">Senha *</label>
                      <input type="password" id="hero-reg-password" required class="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-purple-500" placeholder="Senha" />
                    </div>
                    <div>
                      <label class="block font-semibold text-slate-300 mb-1">Confirmar Senha *</label>
                      <input type="password" id="hero-reg-confirm" required class="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-purple-500" placeholder="Confirmar" />
                    </div>
                  </div>
                  <button type="submit" class="w-full py-2.5 bg-gradient-to-r from-purple-800 to-purple-600 hover:from-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow transition-all">
                    Iniciar Jornada
                  </button>
                </form>
              </div>

            </div>
          </div>
        `;const r=t.querySelector("#btn-hero-tab-login"),o=t.querySelector("#btn-hero-tab-register"),n=t.querySelector("#hero-form-login"),d=t.querySelector("#hero-form-register");r?.addEventListener("click",()=>{r.className="flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-amber-500 text-amber-400 transition-all",o.className="flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200 transition-all",n.classList.remove("hidden"),d.classList.add("hidden")}),o?.addEventListener("click",()=>{o.className="flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-purple-500 text-purple-400 transition-all",r.className="flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200 transition-all",d.classList.remove("hidden"),n.classList.add("hidden")}),n?.addEventListener("submit",async i=>{i.preventDefault();const c=t.querySelector("#hero-login-email")?.value,p=t.querySelector("#hero-login-password")?.value;await this.login(c,p)}),d?.addEventListener("submit",async i=>{i.preventDefault();const c=t.querySelector("#hero-reg-name")?.value,p=t.querySelector("#hero-reg-email")?.value,u=t.querySelector("#hero-reg-password")?.value,x=t.querySelector("#hero-reg-confirm")?.value;if(u!==x){h("As senhas digitadas não coincidem!","warning");return}await this.register({name:c,email:p,password:u})})}};a(),this.subscribe(()=>a())}}const ae=new je;class qe{container=null;data={gallery:[],audio:[],stories:[]};currentTrack=null;audioContext=null;activeSourceNodes=[];isPlaying=!1;activeTab="gallery";constructor(){this.container=null,this.data={gallery:[],audio:[],stories:[]},this.currentTrack=null,this.audioContext=null,this.activeSourceNodes=[],this.isPlaying=!1,this.activeTab="gallery"}async init(e="vault-view"){this.container=document.getElementById(e),this.container&&(await this.loadData(),this.render(),this.bindEvents())}async loadData(){try{const e=await fetch("data/media.json");if(!e.ok)throw new Error(`HTTP ${e.status}`);this.data=await e.json()}catch(e){console.warn("Falha ao carregar data/media.json:",e)}}render(){this.container.innerHTML=`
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
              <button data-vault-tab="gallery" class="vault-tab-btn px-3 py-1.5 rounded-md font-semibold transition-all ${this.activeTab==="gallery"?"bg-amber-500 text-slate-950 shadow":"text-slate-400 hover:text-slate-200"}">
                🖼️ Galeria de Artes
              </button>
              <button data-vault-tab="audio" class="vault-tab-btn px-3 py-1.5 rounded-md font-semibold transition-all ${this.activeTab==="audio"?"bg-purple-600 text-white shadow":"text-slate-400 hover:text-slate-200"}">
                🎵 Jukebox Arcana
              </button>
              <button data-vault-tab="stories" class="vault-tab-btn px-3 py-1.5 rounded-md font-semibold transition-all ${this.activeTab==="stories"?"bg-cyan-600 text-white shadow":"text-slate-400 hover:text-slate-200"}">
                📜 Crônicas & Textos
              </button>
            </div>
          </div>
        </div>

        <!-- Section 1: Gallery -->
        <div id="vault-section-gallery" class="${this.activeTab==="gallery"?"":"hidden"} space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            ${(this.data.gallery||[]).map(e=>`
              <div class="arcane-card arcane-panel rounded-xl border border-amber-500/20 flex flex-col justify-between overflow-hidden group">
                <div class="relative h-48 w-full overflow-hidden bg-slate-950 cursor-pointer" data-view-media="${e.id}">
                  <img src="${e.path}" alt="${l(e.title)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                  <span class="absolute top-2.5 right-2.5 px-2 py-0.5 text-[10px] font-bold uppercase bg-slate-900/90 text-amber-300 border border-amber-500/30 rounded-full">
                    ${l(e.format)} • ${l(e.size)}
                  </span>
                </div>

                <div class="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span class="text-[10px] uppercase font-bold text-purple-400 tracking-wider block mb-1">
                      ${l(e.category)}
                    </span>
                    <h4 class="font-arcane font-bold text-sm text-slate-100 mb-1.5 truncate">
                      ${l(e.title)}
                    </h4>
                    <p class="text-[11px] text-slate-400 line-clamp-2 leading-relaxed mb-3">
                      ${l(e.description)}
                    </p>
                  </div>

                  <div class="flex items-center gap-2 pt-3 border-t border-slate-800">
                    <button 
                      data-view-media="${e.id}"
                      class="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-all">
                      Ampliar 🔍
                    </button>
                    <button 
                      data-download-media="${e.id}" 
                      class="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 font-bold text-xs transition-all flex items-center gap-1 shadow"
                      title="Baixar imagem via Blob">
                      <span>📥</span> Baixar
                    </button>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Section 2: Jukebox / Audio Synthesizer -->
        <div id="vault-section-audio" class="${this.activeTab==="audio"?"":"hidden"} space-y-4">
          <div class="arcane-panel p-6 rounded-xl border border-purple-500/30">
            
            <div class="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-800">
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-800 to-indigo-900 border border-purple-500/50 flex items-center justify-center text-3xl shadow-xl ${this.isPlaying?"animate-pulse":""}">
                  🎵
                </div>
                <div>
                  <div class="text-[10px] uppercase font-bold text-purple-400 tracking-wider">Trilha Ativa</div>
                  <h4 id="jukebox-current-title" class="font-arcane font-bold text-lg text-slate-100">
                    ${this.currentTrack?l(this.currentTrack.title):"Nenhuma faixa reproduzindo"}
                  </h4>
                  <p id="jukebox-current-desc" class="text-xs text-slate-400 mt-0.5">
                    ${this.currentTrack?l(this.currentTrack.description):"Selecione uma ambientação abaixo"}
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
              ${(this.data.audio||[]).map(e=>{const t=this.currentTrack?.id===e.id;return`
                  <div class="p-4 rounded-xl bg-slate-900/80 border transition-all ${t?"border-purple-500 bg-purple-950/30":"border-slate-800"} flex items-center justify-between gap-3">
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="text-base">${e.preset==="tavern"?"🍻":e.preset==="battle"?"⚔️":e.preset==="sanctuary"?"✨":"🦇"}</span>
                        <h5 class="font-arcane font-bold text-sm text-slate-100">${l(e.title)}</h5>
                      </div>
                      <div class="text-[11px] text-slate-400 mt-1 flex items-center gap-2">
                        <span class="text-purple-400 font-medium">${l(e.category)}</span>
                        <span>•</span>
                        <span>${l(e.mood)}</span>
                      </div>
                    </div>

                    <button 
                      data-play-track="${e.id}" 
                      class="px-3 py-1.5 rounded-lg font-bold text-xs transition-all ${t&&this.isPlaying?"bg-amber-500 text-slate-950":"bg-purple-900/60 hover:bg-purple-800 text-purple-200 border border-purple-500/40"}">
                      ${t&&this.isPlaying?"Pausar ⏸":"Tocar ▶"}
                    </button>
                  </div>
                `}).join("")}
            </div>

          </div>
        </div>

        <!-- Section 3: Stories & Lore Download -->
        <div id="vault-section-stories" class="${this.activeTab==="stories"?"":"hidden"} space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${(this.data.stories||[]).map(e=>`
              <div class="arcane-panel p-5 rounded-xl border border-cyan-500/30 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between text-xs text-cyan-400 font-semibold mb-1">
                    <span>${l(e.category)}</span>
                    <span class="text-slate-400">${l(e.author)}</span>
                  </div>
                  <h4 class="font-arcane font-bold text-base text-slate-100 mb-2">
                    ${l(e.title)}
                  </h4>
                  <p class="text-xs text-slate-300 leading-relaxed mb-4">
                    "${l(e.excerpt)}"
                  </p>
                </div>

                <div class="flex items-center gap-2 pt-3 border-t border-slate-800">
                  <button 
                    data-preview-story="${e.id}" 
                    class="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all">
                    Ler Crônica Completa 📖
                  </button>
                  <button 
                    data-download-story="${e.id}" 
                    class="px-3 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-200 text-xs font-bold transition-all flex items-center gap-1 shadow"
                    title="Baixar arquivo Markdown via Blob">
                    <span>📥</span> Baixar .MD
                  </button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

      </div>

      <!-- Lightbox / Story Preview Modal -->
      <div id="modal-vault-lightbox" class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden">
        <div id="lightbox-content" class="arcane-panel p-6 rounded-2xl border border-amber-500/40 w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
          <!-- Dynamically filled -->
        </div>
      </div>
    `}bindEvents(){this.container.querySelectorAll(".vault-tab-btn").forEach(e=>{e.addEventListener("click",()=>{this.activeTab=e.dataset.vaultTab,m.playClick(),this.render(),this.bindEvents()})}),this.container.querySelectorAll("[data-view-media]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.viewMedia,a=this.data.gallery.find(s=>s.id===t);a&&this.openLightbox(a)})}),this.container.querySelectorAll("[data-download-media]").forEach(e=>{e.addEventListener("click",async t=>{t.stopPropagation();const a=e.dataset.downloadMedia,s=this.data.gallery.find(r=>r.id===a);s&&await this.downloadImageBlob(s)})}),this.container.querySelectorAll("[data-play-track]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.playTrack,a=this.data.audio.find(s=>s.id===t);a&&(this.currentTrack?.id===t&&this.isPlaying?this.stopAudio():this.playTrack(a),this.render(),this.bindEvents())})}),document.getElementById("btn-jukebox-stop")?.addEventListener("click",()=>{this.stopAudio(),this.render(),this.bindEvents()}),document.getElementById("btn-jukebox-download")?.addEventListener("click",()=>{const e=this.currentTrack||this.data.audio[0];e&&this.generateAndDownloadWav(e)}),this.container.querySelectorAll("[data-preview-story]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.previewStory,a=this.data.stories.find(s=>s.id===t);a&&this.openStoryPreview(a)})}),this.container.querySelectorAll("[data-download-story]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.downloadStory,a=this.data.stories.find(s=>s.id===t);a&&this.downloadStoryBlob(a)})})}async downloadImageBlob(e){try{h(`Gerando Blob para ${e.filename}...`,"info");const t=await fetch(e.path);if(!t.ok)throw new Error("Falha ao obter imagem");const a=await t.blob(),s=URL.createObjectURL(a),r=document.createElement("a");r.href=s,r.download=e.filename,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(s),m.playQuestComplete(),h(`Download de "${e.title}" concluído!`,"success")}catch(t){console.error("Erro ao baixar imagem via Blob:",t),h("Falha no download da imagem.","danger")}}downloadStoryBlob(e){try{const t=`# ${e.title}

**Autor:** ${e.author}
**Categoria:** ${e.category}

---

${e.fullText}

---
*Exportado do Arcane Lore Media Vault.*`,a=new Blob([t],{type:"text/markdown;charset=utf-8;"}),s=URL.createObjectURL(a),r=document.createElement("a");r.href=s,r.download=`${e.id}.md`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(s),m.playQuestComplete(),h(`Crônica "${e.title}" baixada como Markdown!`,"success")}catch(t){console.error("Erro ao exportar crônica:",t),h("Falha ao gerar arquivo de crônica.","danger")}}generateAndDownloadWav(e){try{h(`Sintetizando ${e.title} em formato WAV via Blob...`,"info");const t=44100,a=6,s=2,r=t*a,o=new ArrayBuffer(44+r*s*2),n=new DataView(o),d=(g,f)=>{for(let w=0;w<f.length;w++)n.setUint8(g+w,f.charCodeAt(w))};d(0,"RIFF"),n.setUint32(4,36+r*s*2,!0),d(8,"WAVE"),d(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,s,!0),n.setUint32(24,t,!0),n.setUint32(28,t*s*2,!0),n.setUint16(32,s*2,!0),n.setUint16(34,16,!0),d(36,"data"),n.setUint32(40,r*s*2,!0);const i=e.preset==="tavern"?220:e.preset==="battle"?110:e.preset==="sanctuary"?330:65;let c=44;for(let g=0;g<r;g++){const f=g/t;let w=0,y=0;if(e.preset==="tavern"){const k=Math.floor(f*4)%4,S=[i,i*1.25,i*1.5,i*1.75][k];w=Math.sin(2*Math.PI*S*f)*.4+Math.sin(2*Math.PI*S*2*f)*.15,y=Math.cos(2*Math.PI*S*f)*.4}else e.preset==="battle"?(w=Math.sin(2*Math.PI*i*f)*.5+Math.sin(2*Math.PI*(i*2)*f)*(Math.sin(f*12)>0?.3:0),y=Math.sin(2*Math.PI*(i*1.05)*f)*.5):(w=Math.sin(2*Math.PI*i*f)*.4+Math.sin(2*Math.PI*(i*1.5)*f)*.2,y=Math.sin(2*Math.PI*(i*1.01)*f)*.4+Math.sin(2*Math.PI*(i*2.01)*f)*.15);const P=Math.max(-32768,Math.min(32767,w*32767)),C=Math.max(-32768,Math.min(32767,y*32767));n.setInt16(c,P,!0),n.setInt16(c+2,C,!0),c+=4}const p=new Blob([o],{type:"audio/wav"}),u=URL.createObjectURL(p),x=document.createElement("a");x.href=u,x.download=`arcane_track_${e.id}.wav`,document.body.appendChild(x),x.click(),document.body.removeChild(x),URL.revokeObjectURL(u),m.playQuestComplete(),h(`Áudio "${e.title}" gerado e baixado via Blob com sucesso!`,"success")}catch(t){console.error("Falha ao sintetizar áudio WAV:",t),h("Erro na geração do áudio WAV.","danger")}}playTrack(e){this.stopAudio(),this.currentTrack=e,this.isPlaying=!0;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.audioContext=new t;const a=this.audioContext.createOscillator(),s=this.audioContext.createOscillator(),r=this.audioContext.createGain(),o=e.preset==="tavern"?220:e.preset==="battle"?110:e.preset==="sanctuary"?330:65;a.type=e.preset==="battle"?"sawtooth":"sine",s.type="triangle",a.frequency.setValueAtTime(o,this.audioContext.currentTime),s.frequency.setValueAtTime(o*1.5,this.audioContext.currentTime),r.gain.setValueAtTime(.12,this.audioContext.currentTime),a.connect(r),s.connect(r),r.connect(this.audioContext.destination),a.start(),s.start(),this.activeSourceNodes=[a,s,r],m.playClick(),h(`Reproduzindo: ${e.title}`,"info")}stopAudio(){this.isPlaying=!1,this.activeSourceNodes.forEach(e=>{try{e.stop&&e.stop(),e.disconnect&&e.disconnect()}catch{}}),this.activeSourceNodes=[],this.audioContext&&(this.audioContext.close(),this.audioContext=null)}openLightbox(e){const t=document.getElementById("modal-vault-lightbox"),a=document.getElementById("lightbox-content");!t||!a||(m.playClick(),a.innerHTML=`
      <div class="flex items-center justify-between pb-3 border-b border-amber-500/40 mb-4">
        <div>
          <h3 class="font-arcane font-bold text-lg text-amber-300">${l(e.title)}</h3>
          <span class="text-xs text-purple-400">${l(e.category)} • ${l(e.format)} (${l(e.size)})</span>
        </div>
        <button id="btn-close-lightbox" class="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>

      <div class="rounded-xl overflow-hidden border border-amber-500/30 mb-4 bg-slate-950 flex items-center justify-center max-h-[65vh]">
        <img src="${e.path}" alt="${l(e.title)}" class="w-full h-auto max-h-[60vh] object-contain" />
      </div>

      <p class="text-xs text-slate-300 leading-relaxed mb-4">
        ${l(e.description)}
      </p>

      <div class="flex items-center justify-between pt-3 border-t border-slate-800">
        <div class="flex flex-wrap gap-1">
          ${(e.tags||[]).map(s=>`<span class="px-2 py-0.5 text-[10px] bg-slate-800 text-slate-300 rounded-full border border-slate-700">#${l(s)}</span>`).join("")}
        </div>

        <button id="btn-lightbox-download" class="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-1.5">
          <span>📥</span> Baixar Imagem (Blob)
        </button>
      </div>
    `,t.classList.remove("hidden"),a.querySelector("#btn-close-lightbox")?.addEventListener("click",()=>t.classList.add("hidden")),a.querySelector("#btn-lightbox-download")?.addEventListener("click",()=>this.downloadImageBlob(e)))}openStoryPreview(e){const t=document.getElementById("modal-vault-lightbox"),a=document.getElementById("lightbox-content");!t||!a||(m.playClick(),a.innerHTML=`
      <div class="flex items-center justify-between pb-3 border-b border-cyan-500/40 mb-4">
        <div>
          <h3 class="font-arcane font-bold text-lg text-amber-300">${l(e.title)}</h3>
          <span class="text-xs text-cyan-400">${l(e.category)} • Autor: ${l(e.author)}</span>
        </div>
        <button id="btn-close-story" class="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>

      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed whitespace-pre-wrap font-serif max-h-[55vh] overflow-y-auto mb-4">
${l(e.fullText)}
      </div>

      <div class="flex justify-end gap-2 pt-3 border-t border-slate-800">
        <button id="btn-download-story-modal" class="px-4 py-2 bg-gradient-to-r from-cyan-700 to-cyan-600 hover:from-cyan-600 text-white font-bold text-xs rounded-lg shadow flex items-center gap-1.5">
          <span>📥</span> Baixar Documento .MD
        </button>
      </div>
    `,t.classList.remove("hidden"),a.querySelector("#btn-close-story")?.addEventListener("click",()=>t.classList.add("hidden")),a.querySelector("#btn-download-story-modal")?.addEventListener("click",()=>this.downloadStoryBlob(e)))}}const Ne=new qe,de="ARCANE_BOOK_BOOKMARKS_V1";class Fe{container=null;activeBook="player";booksData={player:null,monsters:null,dm:null};searchQuery="";selectedCategory="all";bookmarks=[];constructor(){this.container=null,this.activeBook="player",this.booksData={player:null,monsters:null,dm:null},this.searchQuery="",this.selectedCategory="all",this.bookmarks=this._loadBookmarks()}formatMarkdown(e){return e?l(e).replace(/\*\*(.*?)\*\*/g,'<strong class="text-amber-300 font-semibold">$1</strong>').replace(/\*(.*?)\*/g,'<em class="text-purple-300">$1</em>').replace(/### (.*?)\n/g,'<h5 class="text-xs font-arcane font-bold text-amber-400 mt-2.5 mb-1.5 pb-1 border-b border-slate-800">$1</h5>'):""}_loadBookmarks(){try{const e=localStorage.getItem(de);return e?JSON.parse(e):[]}catch{return[]}}_saveBookmarks(){localStorage.setItem(de,JSON.stringify(this.bookmarks))}async init(e="books-view"){this.container=document.getElementById(e),this.container&&(await this.loadAllBooks(),this.render(),this.bindEvents())}async loadAllBooks(){try{const[e,t,a]=await Promise.all([fetch("data/player_rules.json"),fetch("data/monsters.json"),fetch("data/dm_rules.json")]);e.ok&&(this.booksData.player=await e.json()),t.ok&&(this.booksData.monsters=await t.json()),a.ok&&(this.booksData.dm=await a.json())}catch(e){console.warn("Falha ao carregar livros SRD:",e)}}render(){const e=this.booksData[this.activeBook],t=(this.searchQuery||"").trim().toLowerCase();this.container.innerHTML=`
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
                value="${l(this.searchQuery)}"
                class="w-full px-3.5 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 shadow-inner"
              />
            </div>
          </div>

          <!-- Book Selector Tabs -->
          <div class="flex flex-wrap gap-2 pt-4">
            <button data-select-book="player" class="book-sel-btn px-4 py-2 rounded-lg font-arcane text-xs font-bold transition-all flex items-center gap-2 ${this.activeBook==="player"?"bg-amber-500 text-slate-950 shadow-md":"bg-slate-900 text-slate-300 hover:text-white border border-slate-800"}">
              <span>📖</span> Livro do Jogador
            </button>
            <button data-select-book="monsters" class="book-sel-btn px-4 py-2 rounded-lg font-arcane text-xs font-bold transition-all flex items-center gap-2 ${this.activeBook==="monsters"?"bg-purple-600 text-white shadow-md":"bg-slate-900 text-slate-300 hover:text-white border border-slate-800"}">
              <span>🐉</span> Livro dos Monstros
            </button>
            <button data-select-book="dm" class="book-sel-btn px-4 py-2 rounded-lg font-arcane text-xs font-bold transition-all flex items-center gap-2 ${this.activeBook==="dm"?"bg-cyan-600 text-white shadow-md":"bg-slate-900 text-slate-300 hover:text-white border border-slate-800"}">
              <span>🏰</span> Livro do Mestre
            </button>
          </div>

          <!-- Category Pills for Player Book -->
          ${this.activeBook==="player"?`
            <div class="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80 mt-3">
              ${["all","Classes","Raças","Equipamentos","Magias","Regras","Condições","Antecedentes"].map(a=>`
                <button 
                  data-player-cat="${a}" 
                  class="px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${this.selectedCategory===a?"bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}">
                  ${a==="all"?"🌟 Todas as Seções":a}
                </button>
              `).join("")}
            </div>
          `:""}

          <!-- Category Pills for DM Guide -->
          ${this.activeBook==="dm"?`
            <div class="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80 mt-3">
              ${["all","Itens Mágicos","Armadilhas","Encontros & ND","Tesouros","Planos","Regras Ambientais","Regras Opcionais"].map(a=>`
                <button 
                  data-dm-cat="${a}" 
                  class="px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${this.selectedCategory===a?"bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}">
                  ${a==="all"?"🏰 Todas as Seções":a}
                </button>
              `).join("")}
            </div>
          `:""}
        </div>

        <!-- Book Reading Stage -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- Table of Contents Sidebar (Col 4) -->
          <div class="lg:col-span-4 arcane-panel p-5 rounded-xl border border-amber-500/20 max-h-[750px] overflow-y-auto">
            <h4 class="font-arcane font-bold text-amber-300 text-sm mb-3 flex items-center gap-2">
              <span>📑</span> Sumário & Capítulos
            </h4>
            <div class="space-y-1 text-xs" id="book-toc">
              ${this.renderTOC(e,t)}
            </div>
          </div>

          <!-- Main Content Stage (Col 8) -->
          <div class="lg:col-span-8 arcane-panel p-6 rounded-xl border border-amber-500/20 min-h-[600px] max-h-[750px] overflow-y-auto" id="book-stage">
            ${this.renderBookContent(e,t)}
          </div>

        </div>

      </div>
    `}renderTOC(e,t){if(!e)return'<p class="text-slate-500">Nenhum dado carregado.</p>';if(this.activeBook==="player"){let a=e.sections||[];return this.selectedCategory&&this.selectedCategory!=="all"&&(a=a.filter(s=>(s.category||"").toLowerCase()===this.selectedCategory.toLowerCase())),t&&(a=a.filter(s=>{const r=s.title.toLowerCase().includes(t)||(s.content||"").toLowerCase().includes(t)||(s.category||"").toLowerCase().includes(t),o=(s.subsections||[]).some(n=>n.title.toLowerCase().includes(t)||n.text.toLowerCase().includes(t));return r||o})),a.length===0?'<p class="text-slate-500 p-2 text-center text-xs">Nenhum capítulo encontrado com esse filtro.</p>':a.map(s=>`
        <a href="#sec_${s.id}" class="block p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-amber-300 transition-colors">
          <div class="font-bold flex items-center gap-1.5">
            <span>${s.icon||"📜"}</span>
            <span>${l(s.title)}</span>
          </div>
          <span class="text-[10px] text-slate-500 block pl-5">${l(s.category)}</span>
        </a>
      `).join("")}if(this.activeBook==="monsters")return(e.monsters||[]).map(s=>`
        <a href="#monster_${s.id}" class="block p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-amber-300 transition-colors">
          <div class="font-bold truncate">${l(s.name)}</div>
          <span class="text-[10px] text-purple-400">ND ${s.cr} • ${l(s.type)}</span>
        </a>
      `).join("");if(this.activeBook==="dm"){let a=e.sections||[];return this.selectedCategory&&this.selectedCategory!=="all"&&(a=a.filter(s=>(s.category||"").toLowerCase()===this.selectedCategory.toLowerCase())),t&&(a=a.filter(s=>{const r=s.title.toLowerCase().includes(t)||(s.content||"").toLowerCase().includes(t)||(s.category||"").toLowerCase().includes(t),o=(s.items||[]).some(i=>i.name.toLowerCase().includes(t)||(i.desc||"").toLowerCase().includes(t)||(i.rarity||"").toLowerCase().includes(t)),n=(s.traps||[]).some(i=>i.name.toLowerCase().includes(t)||(i.danger||"").toLowerCase().includes(t)||(i.effect||"").toLowerCase().includes(t)),d=(s.guidelines||[]).some(i=>i.topic.toLowerCase().includes(t)||(i.text||"").toLowerCase().includes(t));return r||o||n||d})),a.length===0?'<p class="text-slate-500 p-2 text-center text-xs">Nenhum capítulo do Mestre encontrado com esse filtro.</p>':a.map(s=>`
        <a href="#sec_${s.id}" class="block p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-cyan-300 transition-colors">
          <div class="font-bold flex items-center gap-1.5">
            <span>${s.icon||"🏰"}</span>
            <span>${l(s.title)}</span>
          </div>
          <span class="text-[10px] text-slate-500 block pl-5">${l(s.category)}</span>
        </a>
      `).join("")}return""}renderBookContent(e,t){if(!e)return`
        <div class="text-center py-20 text-slate-500 text-sm">
          Carregando páginas do tomo arcano...
        </div>
      `;if(this.activeBook==="player"){let a=e.sections||[];return this.selectedCategory&&this.selectedCategory!=="all"&&(a=a.filter(s=>(s.category||"").toLowerCase()===this.selectedCategory.toLowerCase())),t&&(a=a.filter(s=>{const r=s.title.toLowerCase().includes(t)||(s.content||"").toLowerCase().includes(t)||(s.category||"").toLowerCase().includes(t),o=(s.subsections||[]).some(n=>n.title.toLowerCase().includes(t)||n.text.toLowerCase().includes(t));return r||o})),a.length===0?`
          <div class="text-center py-20 text-slate-500 space-y-2">
            <p class="text-base font-arcane text-amber-400">Nenhuma regra ou capítulo encontrado</p>
            <p class="text-xs">Tente buscar por termos como "Fúria", "Elfo", "Bola de Fogo", "Espada Longa", "Exaustão" ou selecione outra categoria.</p>
          </div>
        `:`
        <div class="space-y-8">
          <div class="pb-4 border-b border-amber-500/30">
            <h2 class="font-arcane font-black text-2xl text-amber-300">
              ${l(e.book)}
            </h2>
            <div class="text-xs text-slate-400 mt-1">${l(e.edition)}</div>
            <p class="text-[11px] text-slate-500 mt-0.5">${l(e.attribution)}</p>
          </div>

          ${a.map(s=>`
            <div id="sec_${s.id}" class="space-y-4 pt-2">
              <div class="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 class="font-arcane font-bold text-lg text-slate-100 flex items-center gap-2">
                  <span>${s.icon||"📜"}</span>
                  <span>${l(s.title)}</span>
                </h3>
                <button data-copy-text="${l(s.title)}" class="copy-rule-btn text-[11px] text-slate-400 hover:text-amber-300">
                  Copiar 📋
                </button>
              </div>

              <div class="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                ${this.formatMarkdown(s.content||"")}
              </div>

              <div class="grid grid-cols-1 gap-3">
                ${(s.subsections||[]).map(r=>`
                  <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2">
                    <div class="flex items-center justify-between">
                      <h4 class="font-arcane font-bold text-sm text-amber-300">
                        ${l(r.title)}
                      </h4>
                      <button data-copy-text="${l(r.title+`:
`+r.text)}" class="copy-rule-btn text-[10px] text-slate-500 hover:text-amber-300">
                        Copiar trecho 📋
                      </button>
                    </div>
                    <div class="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                      ${this.formatMarkdown(r.text)}
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      `}if(this.activeBook==="monsters"){const a=(e.monsters||[]).filter(s=>t?s.name.toLowerCase().includes(t)||s.type.toLowerCase().includes(t)||s.cr.includes(t):!0);return`
        <div class="space-y-8">
          <div class="pb-4 border-b border-purple-500/30">
            <h2 class="font-arcane font-black text-2xl text-purple-300">
              ${l(e.book)}
            </h2>
            <div class="text-xs text-slate-400 mt-1">${l(e.edition)}</div>
            <p class="text-[11px] text-slate-500 mt-0.5">${l(e.attribution)}</p>
          </div>

          ${a.map(s=>`
            <div id="monster_${s.id}" class="p-5 rounded-xl bg-slate-950/80 border border-purple-500/30 space-y-4">
              <div class="flex items-start justify-between gap-4 pb-3 border-b border-slate-800">
                <div>
                  <h3 class="font-arcane font-black text-xl text-amber-300">${l(s.name)}</h3>
                  <div class="text-xs text-slate-400">${l(s.size)} ${l(s.type)}, ${l(s.alignment)}</div>
                </div>
                <div class="flex items-center gap-2">
                  <span class="px-2.5 py-1 text-xs font-black bg-amber-500 text-slate-950 rounded-full shadow">
                    ND ${s.cr}
                  </span>
                  <button data-summon-book-monster="${s.id}" class="px-3 py-1 bg-red-950 hover:bg-red-900 border border-red-700/60 text-red-200 text-xs font-bold rounded-lg transition-all flex items-center gap-1 shadow">
                    <span>⚔️</span> Combate
                  </button>
                </div>
              </div>

              ${s.image?`
                <div class="relative w-full h-56 md:h-64 rounded-xl overflow-hidden border border-purple-500/20 bg-slate-900/60 flex items-center justify-center p-3 shadow-inner group">
                  <img src="${s.image}" alt="${l(s.name)}" class="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none"></div>
                  <span class="absolute bottom-2.5 right-3 text-[10px] font-mono text-amber-400/90 bg-slate-950/80 px-2.5 py-0.5 rounded-full border border-amber-500/30 backdrop-blur">
                    Ilustração Oficial • Livro dos Monstros
                  </span>
                </div>
              `:""}

              <!-- AC, HP, Speed -->
              <div class="grid grid-cols-3 gap-2 text-center text-xs">
                <div class="p-2 bg-slate-900 rounded border border-slate-800">CA: <strong class="text-amber-400">${s.ac}</strong> (${l(s.acType)})</div>
                <div class="p-2 bg-slate-900 rounded border border-slate-800">PV: <strong class="text-red-400">${s.hp}</strong> (${s.hpFormula})</div>
                <div class="p-2 bg-slate-900 rounded border border-slate-800">Deslocamento: <strong class="text-slate-200">${l(s.speed)}</strong></div>
              </div>

              <!-- Attributes -->
              <div class="grid grid-cols-6 gap-2 text-center text-xs font-mono">
                ${["str","dex","con","int","wis","cha"].map(r=>`
                  <div class="p-1.5 bg-slate-900 rounded border border-slate-800">
                    <span class="text-[10px] text-slate-500 uppercase block font-bold">${r}</span>
                    <span class="font-bold text-slate-200">${s.stats[r]}</span>
                  </div>
                `).join("")}
              </div>

              <!-- Elemental Affinities & Senses -->
              ${s.damageImmunities?.length>0||s.damageResistances?.length>0||s.damageVulnerabilities?.length>0||s.conditionImmunities?.length>0?`
                <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] space-y-1">
                  ${s.damageImmunities?.length>0?`<div><strong class="text-emerald-400">Imunidades a Dano:</strong> <span class="text-slate-200 font-mono">${l(s.damageImmunities.join(", "))}</span></div>`:""}
                  ${s.damageResistances?.length>0?`<div><strong class="text-blue-400">Resistências a Dano:</strong> <span class="text-slate-200 font-mono">${l(s.damageResistances.join(", "))}</span></div>`:""}
                  ${s.damageVulnerabilities?.length>0?`<div><strong class="text-red-400">Vulnerabilidades a Dano:</strong> <span class="text-slate-200 font-mono">${l(s.damageVulnerabilities.join(", "))}</span></div>`:""}
                  ${s.conditionImmunities?.length>0?`<div><strong class="text-purple-400">Imunidades a Condições:</strong> <span class="text-slate-200">${l(s.conditionImmunities.join(", "))}</span></div>`:""}
                </div>
              `:""}

              <!-- Traits and Actions -->
              <div class="space-y-2 text-xs text-slate-300">
                ${(s.traits||[]).map(r=>`
                  <div><strong class="text-amber-300">${l(r.name)}.</strong> ${l(r.desc)}</div>
                `).join("")}
                ${(s.actions||[]).map(r=>`
                  <div class="p-2 rounded bg-slate-900/60 border border-slate-800"><strong class="text-amber-200">${l(r.name)}.</strong> ${l(r.desc)}</div>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      `}if(this.activeBook==="dm"){let a=e.sections||[];return this.selectedCategory&&this.selectedCategory!=="all"&&(a=a.filter(s=>(s.category||"").toLowerCase()===this.selectedCategory.toLowerCase())),t&&(a=a.filter(s=>{const r=s.title.toLowerCase().includes(t)||(s.content||"").toLowerCase().includes(t)||(s.category||"").toLowerCase().includes(t),o=(s.items||[]).some(i=>i.name.toLowerCase().includes(t)||(i.desc||"").toLowerCase().includes(t)||(i.rarity||"").toLowerCase().includes(t)),n=(s.traps||[]).some(i=>i.name.toLowerCase().includes(t)||(i.danger||"").toLowerCase().includes(t)||(i.effect||"").toLowerCase().includes(t)),d=(s.guidelines||[]).some(i=>i.topic.toLowerCase().includes(t)||(i.text||"").toLowerCase().includes(t));return r||o||n||d})),a.length===0?`
          <div class="text-center py-20 text-slate-500 space-y-2">
            <p class="text-base font-arcane text-cyan-400">Nenhum capítulo ou regra do Mestre encontrada</p>
            <p class="text-xs">Tente buscar por termos como "Vorpal", "Armadilha", "Orçamento de XP", "Tesouro", "Astral" ou "Flanquear".</p>
          </div>
        `:`
        <div class="space-y-8">
          <div class="pb-4 border-b border-cyan-500/30">
            <h2 class="font-arcane font-black text-2xl text-cyan-300">
              ${l(e.book)}
            </h2>
            <div class="text-xs text-slate-400 mt-1">${l(e.edition)}</div>
            <p class="text-[11px] text-slate-500 mt-0.5">${l(e.attribution)}</p>
          </div>

          ${a.map(s=>{let r=s.items||[],o=s.traps||[],n=s.guidelines||[];return t&&(s.title.toLowerCase().includes(t)||(s.category||"").toLowerCase().includes(t)||(r=r.filter(i=>i.name.toLowerCase().includes(t)||(i.desc||"").toLowerCase().includes(t)||(i.rarity||"").toLowerCase().includes(t)),o=o.filter(i=>i.name.toLowerCase().includes(t)||(i.danger||"").toLowerCase().includes(t)||(i.effect||"").toLowerCase().includes(t)),n=n.filter(i=>i.topic.toLowerCase().includes(t)||(i.text||"").toLowerCase().includes(t)))),`
            <div id="sec_${s.id}" class="space-y-4 pt-2">
              <div class="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 class="font-arcane font-bold text-lg text-slate-100 flex items-center gap-2">
                  <span>${s.icon||"🏰"}</span>
                  <span>${l(s.title)}</span>
                </h3>
                <span class="text-xs px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-700/50 font-mono font-semibold">
                  ${l(s.category)}
                </span>
              </div>

              ${s.content?`
                <div class="text-xs text-slate-300 leading-relaxed font-sans prose prose-invert max-w-none">
                  ${this.formatMarkdown(s.content)}
                </div>
              `:""}

              <!-- Magic Items -->
              ${r.length>0?`
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${r.map(d=>`
                    <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1.5 hover:border-cyan-500/40 transition-colors">
                      <div class="flex items-center justify-between text-xs gap-2">
                        <h4 class="font-arcane font-bold text-sm text-amber-300">${l(d.name)}</h4>
                        <span class="text-purple-400 font-semibold text-[11px] whitespace-nowrap">${l(d.rarity)}</span>
                      </div>
                      <div class="text-[10px] text-cyan-400 font-mono">${l(d.type)}</div>
                      <p class="text-xs text-slate-300 leading-relaxed">${l(d.desc)}</p>
                    </div>
                  `).join("")}
                </div>
              `:""}

              <!-- Traps -->
              ${o.length>0?`
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${o.map(d=>`
                    <div class="p-4 rounded-xl bg-slate-950/70 border border-red-950/60 space-y-2 hover:border-red-600/50 transition-colors">
                      <div class="flex items-center justify-between text-xs gap-2">
                        <h4 class="font-arcane font-bold text-sm text-red-400">${l(d.name)}</h4>
                        <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-red-950 text-red-300 border border-red-800/60">${l(d.danger)}</span>
                      </div>
                      <div class="text-xs text-slate-300 space-y-1 pt-1 bg-slate-900/60 p-2.5 rounded border border-slate-800/80">
                        <div><strong class="text-amber-300">Detecção:</strong> ${l(d.detection)}</div>
                        <div><strong class="text-amber-300">Gatilho:</strong> ${l(d.trigger)}</div>
                        <div class="text-red-200"><strong>Efeito:</strong> ${l(d.effect)}</div>
                      </div>
                    </div>
                  `).join("")}
                </div>
              `:""}

              <!-- Guidelines -->
              ${n.length>0?`
                <div class="space-y-4">
                  ${n.map(d=>`
                    <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2 hover:border-cyan-500/30 transition-colors">
                      <h4 class="font-arcane font-bold text-sm text-cyan-300 flex items-center gap-2">
                        <span>📜</span> ${l(d.topic)}
                      </h4>
                      <div class="text-xs text-slate-300 leading-relaxed space-y-2 whitespace-pre-line font-sans">
                        ${this.formatMarkdown(d.text)}
                      </div>
                    </div>
                  `).join("")}
                </div>
              `:""}
            </div>
            `}).join("")}
        </div>
      `}return""}bindEvents(){this.container.querySelectorAll("[data-select-book]").forEach(t=>{t.addEventListener("click",()=>{this.activeBook=t.dataset.selectBook,this.selectedCategory="all",m.playClick(),this.render(),this.bindEvents()})}),this.container.querySelectorAll("[data-player-cat]").forEach(t=>{t.addEventListener("click",()=>{this.selectedCategory=t.dataset.playerCat,m.playClick(),this.render(),this.bindEvents()})}),this.container.querySelectorAll("[data-dm-cat]").forEach(t=>{t.addEventListener("click",()=>{this.selectedCategory=t.dataset.dmCat,m.playClick(),this.render(),this.bindEvents()})}),document.getElementById("books-search-input")?.addEventListener("input",t=>{this.searchQuery=t.target.value,this.render(),this.bindEvents();const a=document.getElementById("books-search-input");a&&(a.focus(),a.selectionStart=a.selectionEnd=a.value.length)}),this.container.querySelectorAll("[data-summon-book-monster]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.summonBookMonster,r=(this.booksData.monsters?.monsters||[]).find(o=>o.id===a);r&&X.addFromCompendium(r)})}),this.container.querySelectorAll(".copy-rule-btn").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.copyText;navigator.clipboard?.writeText(a),h(`Regra "${a}" copiada para a área de transferência!`,"info")})})}}const Oe=new Fe;class _e{rulesContainer=null;battleContainer=null;activeRulesStep=1;activeBattleStep=1;constructor(){this.rulesContainer=null,this.battleContainer=null,this.activeRulesStep=1,this.activeBattleStep=1}init(e="rules-guide-view",t="battle-tutorial-view"){this.rulesContainer=document.getElementById(e),this.battleContainer=document.getElementById(t),this.rulesContainer&&this.renderRulesGuide(),this.battleContainer&&this.renderBattleTutorial(),this.bindEvents()}renderRulesGuide(){this.rulesContainer&&(this.rulesContainer.innerHTML=`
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
            ${[{step:1,title:"1. O Que é RPG",icon:"🎭",subtitle:"Mestre & Jogadores"},{step:2,title:"2. O Dado D20",icon:"🎲",subtitle:"Testes & CDs"},{step:3,title:"3. Atributos",icon:"💪",subtitle:"Modificadores"},{step:4,title:"4. Rodadas & Ações",icon:"⚔️",subtitle:"Combate & Turno"}].map(e=>`
              <button 
                data-rules-step="${e.step}" 
                class="rules-step-tab p-3 rounded-xl text-left transition-all border ${this.activeRulesStep===e.step?"bg-amber-500/20 border-amber-500/60 shadow-lg":"bg-slate-950/70 border-slate-800 hover:border-slate-700"}">
                <div class="flex items-center gap-2 text-xs font-bold ${this.activeRulesStep===e.step?"text-amber-300":"text-slate-300"}">
                  <span>${e.icon}</span>
                  <span>${e.title}</span>
                </div>
                <div class="text-[10px] text-slate-400 pl-5">${e.subtitle}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Step Content Display -->
        <div class="arcane-panel p-6 rounded-2xl border border-amber-500/20">
          ${this._getRulesStepContent(this.activeRulesStep)}
        </div>

      </div>
    `)}_getRulesStepContent(e){switch(e){case 1:return`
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
        `;case 2:return`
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
        `;case 3:return`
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
              ${[{attr:"FORÇA (FOR)",icon:"🏋️",desc:"Poderio muscular, atletismo, capacidade de carga e dano de ataques corpo a corpo com armas pesadas."},{attr:"DESTREZA (DES)",icon:"🏹",desc:"Agilidade, reflexos, equilíbrio, furtividade, bônus na Classe de Armadura (CA) e iniciativa."},{attr:"CONSTITUIÇÃO (CON)",icon:"❤️",desc:"Saúde, vigor físico, pontos de vida adicionais a cada nível e resistência a venenos e exaustão."},{attr:"INTELIGÊNCIA (INT)",icon:"📚",desc:"Capacidade analítica, memória, conhecimento arcano, histórico, investigação e religião."},{attr:"SABEDORIA (SAB)",icon:"👁️",desc:"Percepção ambiental, intuição, intuição social, medicina e conexão com o divino e a natureza."},{attr:"CARISMA (CAR)",icon:"👑",desc:"Força de personalidade, magnetismo, persuasão, intimidação, enganação e liderança."}].map(t=>`
                <div class="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5 hover:border-amber-500/40 transition-colors">
                  <div class="font-arcane font-bold text-amber-300 flex items-center gap-1.5 text-xs">
                    <span>${t.icon}</span>
                    <span>${t.attr}</span>
                  </div>
                  <p class="text-slate-400 leading-relaxed text-[11px]">${t.desc}</p>
                </div>
              `).join("")}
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
        `;case 4:return`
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
        `;default:return""}}renderBattleTutorial(){this.battleContainer&&(this.battleContainer.innerHTML=`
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
            ${[{step:1,title:"1. Preparar Encontro",icon:"👥",subtitle:"Heróis & Bestiário"},{step:2,title:"2. Rolar Iniciativa",icon:"🎲",subtitle:"Ordem de Rodadas"},{step:3,title:"3. Desferir Ataques",icon:"⚔️",subtitle:"Resolução Contra CA"},{step:4,title:"4. Dano & Sobrevivência",icon:"🩸",subtitle:"Críticos & Morte"}].map(e=>`
              <button 
                data-battle-step="${e.step}" 
                class="battle-step-tab p-3 rounded-xl text-left transition-all border ${this.activeBattleStep===e.step?"bg-red-950/80 border-red-500/80 text-red-200 shadow-lg":"bg-slate-950/70 border-slate-800 hover:border-slate-700 text-slate-300"}">
                <div class="flex items-center gap-2 text-xs font-bold ${this.activeBattleStep===e.step?"text-red-300":"text-slate-300"}">
                  <span>${e.icon}</span>
                  <span>${e.title}</span>
                </div>
                <div class="text-[10px] text-slate-400 pl-5">${e.subtitle}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Step Content Display -->
        <div class="arcane-panel p-6 rounded-2xl border border-red-500/20">
          ${this._getBattleStepContent(this.activeBattleStep)}
        </div>

      </div>
    `)}_getBattleStepContent(e){switch(e){case 1:return`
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
        `;case 2:return`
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
        `;case 3:return`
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
        `;case 4:return`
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
        `;default:return""}}bindEvents(){this.rulesContainer?.querySelectorAll("[data-rules-step]").forEach(e=>{e.addEventListener("click",()=>{this.activeRulesStep=parseInt(e.dataset.rulesStep,10),m.playClick(),this.renderRulesGuide()})}),this.battleContainer?.querySelectorAll("[data-battle-step]").forEach(e=>{e.addEventListener("click",()=>{this.activeBattleStep=parseInt(e.dataset.battleStep,10),m.playClick(),this.renderBattleTutorial()})})}}const Ve=new _e,T=[{id:"humano",name:"Humano",bonusDesc:"+1 em todos os 6 atributos",bonuses:{str:1,dex:1,con:1,int:1,wis:1,cha:1},speed:"9m",size:"Médio",traits:["Versatilidade Humana","Idiomas Extras: Comum + 1 à escolha"],desc:"Os mais adaptáveis e ambiciosos entre as raças comuns. Expandem impérios, constroem lendas e desbravam o desconhecido com determinação inabalável."},{id:"humano_var",name:"Humano Variante",bonusDesc:"+1 em dois atributos distintos, 1 Perícia extra, 1 Talento inicial",bonuses:{str:1,dex:1},speed:"9m",size:"Médio",traits:["1 Talento Inicial","1 Perícia Adicional","Adaptabilidade Prodígio"],desc:"Humanos moldados por ambientes extremos ou vocações precoces, exibindo especialização excepcional logo no início da jornada."},{id:"alto_elfo",name:"Alto Elfo (High Elf)",bonusDesc:"+2 Destreza, +1 Inteligência",bonuses:{dex:2,int:1},speed:"9m",size:"Médio",traits:["Visão no Escuro (18m)","Ancestral Feérico (Vantagem vs Encantamento)","Transe (4h de descanso)","1 Truque de Mago gratuito"],desc:"Elegantes e mestres natos das artes arcanas. Possuem mentes refinadas e afinidade mística que atravessa milênios."},{id:"elfo_floresta",name:"Elfo da Floresta (Wood Elf)",bonusDesc:"+2 Destreza, +1 Sabedoria",bonuses:{dex:2,wis:1},speed:"10.5m",size:"Médio",traits:["Visão no Escuro","Pés Ligeiros (10.5m)","Máscara da Natureza (Esconder-se em folhagens)","Ancestral Feérico"],desc:"Ágeis e vigilantes, vivem em simbiose com as matas ancestrais e desferem flechas com precisão cirúrgica."},{id:"drow",name:"Drow (Elfo Negro)",bonusDesc:"+2 Destreza, +1 Carisma",bonuses:{dex:2,cha:1},speed:"9m",size:"Médio",traits:["Visão no Escuro Superior (36m)","Sensibilidade à Luz Solar","Magia Drow (Globos de Luz, Escuridão)"],desc:"Habitantes das profundezas do Subterrâneo, dotados de graça letal e magia inata sombria."},{id:"anao_colina",name:"Anão da Colina (Hill Dwarf)",bonusDesc:"+2 Constituição, +1 Sabedoria",bonuses:{con:2,wis:1},speed:"7.5m",size:"Médio",traits:["Visão no Escuro (18m)","Resiliência Anã (Vantagem & Resistência a Veneno)","Tenacidade Anã (+1 PV por nível)","Treinamento com Machados/Martelos"],desc:"Resistentes e sábios, com sentidos aguçados e profundo respeito pelos ancestrais e tradições clânicas."},{id:"anao_montanha",name:"Anão da Montanha (Mountain Dwarf)",bonusDesc:"+2 Constituição, +2 Força",bonuses:{con:2,str:2},speed:"7.5m",size:"Médio",traits:["Visão no Escuro","Resiliência Anã","Proficiência com Armaduras Leves e Médias","Treinamento de Combate Anão"],desc:"Guerreiros robustos forjados no coração de montanhas rochosas, capazes de empunhar aço pesado com facilidade natural."},{id:"halfling_pesleves",name:"Halfling Pés-Leves (Lightfoot)",bonusDesc:"+2 Destreza, +1 Carisma",bonuses:{dex:2,cha:1},speed:"7.5m",size:"Pequeno",traits:["Sortudo (Rerrola 1s naturais no d20)","Bravura (Vantagem vs Amedrontado)","Furtividade Natural (Esconde-se atrás de criaturas maiores)"],desc:"Aventureiros esguios, amigáveis e incrivelmente sortudos, capazes de passar despercebidos nas situações mais perigosas."},{id:"halfling_robusto",name:"Halfling Robusto (Stout)",bonusDesc:"+2 Destreza, +1 Constituição",bonuses:{dex:2,con:1},speed:"7.5m",size:"Pequeno",traits:["Sortudo","Bravura","Resiliência dos Robustos (Vantagem & Resistência a Veneno)"],desc:"Dizem possuir sangue anão em suas veias; são atarracados, vigorosos e de estômago inquebrável."},{id:"draconato",name:"Draconato (Dragonborn)",bonusDesc:"+2 Força, +1 Carisma",bonuses:{str:2,cha:1},speed:"9m",size:"Médio",traits:["Ancestral Dracônico (Escolha de elemento)","Arma de Sopro Elemental (2d6 em área)","Resistência a Dano Elemental"],desc:"Nobres descendentes de dragões com escamas cintilantes, orgulho guerreiro e a fúria das tempestades primordiais."},{id:"gnomo_floresta",name:"Gnomo da Floresta (Forest Gnome)",bonusDesc:"+2 Inteligência, +1 Destreza",bonuses:{int:2,dex:1},speed:"7.5m",size:"Pequeno",traits:["Esperteza Gnômica (Vantagem vs Magias de Int/Sab/Car)","Ilusionista Nato (Truque Ilusão Menor)","Falar com Feras Pequenas"],desc:"Curiosos e brincalhões, habitam bosques encantados e manipulam ilusões arcanas com vivacidade espantosa."},{id:"gnomo_rochas",name:"Gnomo das Rochas (Rock Gnome)",bonusDesc:"+2 Inteligência, +1 Constituição",bonuses:{int:2,con:1},speed:"7.5m",size:"Pequeno",traits:["Esperteza Gnômica","Conhecimento de Artífice (Dobro de proficiência em História com itens)","Engenhoqueiro (Cria dispositivos mecânicos)"],desc:"Inventores geniais obcecados por engrenagens, alquimia e maravilhas mecânicas."},{id:"meio_elfo",name:"Meio-Elfo (Half-Elf)",bonusDesc:"+2 Carisma, +1 em dois outros atributos à escolha",bonuses:{cha:2,dex:1,con:1},speed:"9m",size:"Médio",traits:["Visão no Escuro (18m)","Ancestral Feérico","Versatilidade em Perícias (2 perícias livres à escolha)"],desc:"Combinam a graça reflexiva dos elfos com a paixão e ímpeto dos humanos. Diplomáticos e carismáticos natos."},{id:"meio_orc",name:"Meio-Orc (Half-Orc)",bonusDesc:"+2 Força, +1 Constituição",bonuses:{str:2,con:1},speed:"9m",size:"Médio",traits:["Visão no Escuro","Ameaçador (Proficiência em Intimidação)","Resistência Implacável (Cai a 1 PV em vez de 0 uma vez por descanso longo)","Ataques Selvagens (Dado extra em crítico corpo-a-corpo)"],desc:"Criaturas de força indomável e espírito resiliente, transformando dor e desafio em combustível para a glória."},{id:"tiefling",name:"Tiefling",bonusDesc:"+2 Carisma, +1 Inteligência",bonuses:{cha:2,int:1},speed:"9m",size:"Médio",traits:["Visão no Escuro (18m)","Resistência Infernal (Resistência a dano de Fogo)","Legado Infernal (Truque Taumaturgia, Repreensão Infernal)"],desc:"Marcados pela herança dos Nove Infernos, possuem chifres coroados, olhos flamejantes e comando inato sobre chamas."}],D=[{id:"guerreiro",name:"Guerreiro (Fighter)",hitDie:"d10",hpBase:10,primaryStat:"str",primaryStatName:"Força ou Destreza",saves:["str","con"],armorProf:"Todas as armaduras, escudos",weaponProf:"Armas simples, armas marciais",subclassDefault:"Campeão",spellcaster:!1,startingAttacks:[{name:"Espada Longa",type:"Corpo-a-corpo",bonusStat:"str",formula:"1d8",dmgType:"Cortante",versatile:"1d10"},{name:"Arco Curto",type:"Distância (24/96m)",bonusStat:"dex",formula:"1d6",dmgType:"Perfurante"}],features:["Estilo de Luta (+1 CA Defesa ou +2 Dano)","Retomar o Fôlego (Cura 1d10 + Nível)"],desc:"Mestres supremos das armas e armaduras, disciplinados em táticas marciais e inabaláveis na vanguarda do combate."},{id:"mago",name:"Mago (Wizard)",hitDie:"d6",hpBase:6,primaryStat:"int",primaryStatName:"Inteligência",saves:["int","wis"],armorProf:"Nenhuma",weaponProf:"Adagas, dardos, fundas, bordões, bestas leves",subclassDefault:"Escola de Evocação",spellcaster:!0,spellcastingAbility:"int",startingAttacks:[{name:"Raio de Fogo (Fire Bolt)",type:"Magia de Ataque",bonusStat:"int",formula:"1d10",dmgType:"Fogo"},{name:"Adaga de Prata",type:"Corpo-a-corpo / Acuidade",bonusStat:"dex",formula:"1d4",dmgType:"Perfurante"}],features:["Grimório de Magias Arcanas","Recuperação Arcana (Recupera slots no descanso curto)","Ritual Casting"],desc:"Estudiosos supremos que moldam o próprio tecido da realidade através de fórmulas, tomos e disciplina intelectual."},{id:"ladino",name:"Ladino (Rogue)",hitDie:"d8",hpBase:8,primaryStat:"dex",primaryStatName:"Destreza",saves:["dex","int"],armorProf:"Armaduras leves",weaponProf:"Armas simples, bestas de mão, espadas longas, rapieiras, espadas curtas",subclassDefault:"Ladrão",spellcaster:!1,startingAttacks:[{name:"Rapieira Élfica",type:"Acuidade",bonusStat:"dex",formula:"1d8",dmgType:"Perfurante"},{name:"Arco Curto de Precisão",type:"Distância (24/96m)",bonusStat:"dex",formula:"1d6",dmgType:"Perfurante"},{name:"Ataque Furtivo (Sneak Attack)",type:"Bônus Tático",bonusStat:"dex",formula:"1d6 extra",dmgType:"Dano Adicional"}],features:["Ataque Furtivo (+1d6 de dano com vantagem)","Ladinagem & Especialização em Perícias","Gíria de Ladrão"],desc:"Especialistas em precisão, subterfúgio e exploração, atacando quando o oponente menos espera com letalidade cirúrgica."},{id:"clerigo",name:"Clérigo (Cleric)",hitDie:"d8",hpBase:8,primaryStat:"wis",primaryStatName:"Sabedoria",saves:["wis","cha"],armorProf:"Armaduras leves, médias, escudos",weaponProf:"Armas simples",subclassDefault:"Domínio da Vida",spellcaster:!0,spellcastingAbility:"wis",startingAttacks:[{name:"Chama Sagrada (Sacred Flame)",type:"Magia (CD Salvaguarda Des)",bonusStat:"wis",formula:"1d8",dmgType:"Radiante"},{name:"Maça de Aço Abençoada",type:"Corpo-a-corpo",bonusStat:"str",formula:"1d6",dmgType:"Concussão"}],features:["Domínio Divino (Bônus de Cura ou Guerra)","Canalizar Divindade","Conjuração Divina"],desc:"Condutores do poder divino dos deuses, trazendo cura milagrosa aos aliados e retribuição sagrada aos pecadores."},{id:"barbaro",name:"Bárbaro (Barbarian)",hitDie:"d12",hpBase:12,primaryStat:"str",primaryStatName:"Força & Constituição",saves:["str","con"],armorProf:"Armaduras leves, médias, escudos",weaponProf:"Armas simples, armas marciais",subclassDefault:"Caminho do Furioso",spellcaster:!1,startingAttacks:[{name:"Machado Grande dos Ermos",type:"Corpo-a-corpo Pesado",bonusStat:"str",formula:"1d12",dmgType:"Cortante"},{name:"Machadinha de Arremesso",type:"Corpo-a-corpo / Distância",bonusStat:"str",formula:"1d6",dmgType:"Cortante"}],features:["Fúria Primordial (Resistência a concussão/cortante/perfurante, +2 dano)","Defesa Sem Armadura (10 + DES + CON)"],desc:"Guerreiros impetuosos alimentados por instinto puro e fúria primal, resistindo a ferimentos fatais com pura tenacidade."},{id:"paladino",name:"Paladino (Paladin)",hitDie:"d10",hpBase:10,primaryStat:"str",primaryStatName:"Força & Carisma",saves:["wis","cha"],armorProf:"Todas as armaduras, escudos",weaponProf:"Armas simples, armas marciais",subclassDefault:"Juramento de Devoção",spellcaster:!0,spellcastingAbility:"cha",startingAttacks:[{name:"Espada Longa Consagrada",type:"Corpo-a-corpo Versátil",bonusStat:"str",formula:"1d8",dmgType:"Cortante",versatile:"1d10"},{name:"Destruição Divina (Divine Smite)",type:"Aura Radiante",bonusStat:"cha",formula:"2d8 extra",dmgType:"Radiante"}],features:["Sentido Divino (Detecta celestiais/íncubos/mortos-vivos)","Cura pelas Mãos (Reserva de cura)","Juramento Sagrado"],desc:"Campeões jurados que unem maestria em armaduras pesadas com poder sagrado para purgar a escuridão."},{id:"bardo",name:"Bardo (Bard)",hitDie:"d8",hpBase:8,primaryStat:"cha",primaryStatName:"Carisma & Destreza",saves:["dex","cha"],armorProf:"Armaduras leves",weaponProf:"Armas simples, bestas de mão, espadas longas, rapieiras, espadas curtas",subclassDefault:"Colégio da Bravura",spellcaster:!0,spellcastingAbility:"cha",startingAttacks:[{name:"Zombaria Viciosa (Vicious Mockery)",type:"Magia de Encantamento",bonusStat:"cha",formula:"1d4 + Desvantagem",dmgType:"Psíquico"},{name:"Rapieira Decorada",type:"Acuidade",bonusStat:"dex",formula:"1d8",dmgType:"Perfurante"}],features:["Inspiração de Bardo (Concede d6 aos aliados)","Pau pra Toda Obra (+1/2 proficiência em testes sem perícia)","Conjuração de Carisma"],desc:"Artistas e contadores de histórias que despertam a magia presente nas cordas do universo e no coração das pessoas."},{id:"patrulheiro",name:"Patrulheiro (Ranger)",hitDie:"d10",hpBase:10,primaryStat:"dex",primaryStatName:"Destreza & Sabedoria",saves:["str","dex"],armorProf:"Armaduras leves, médias, escudos",weaponProf:"Armas simples, armas marciais",subclassDefault:"Caçador",spellcaster:!0,spellcastingAbility:"wis",startingAttacks:[{name:"Arco Longo Recurvado",type:"Distância (45/180m)",bonusStat:"dex",formula:"1d8",dmgType:"Perfurante"},{name:"Duas Espadas Curtas",type:"Combate com Duas Armas",bonusStat:"dex",formula:"1d6 / 1d6",dmgType:"Perfurante"}],features:["Inimigo Favorito (Rastreio e conhecimento tático)","Explorador Natural (Terreno favorável, não se perde)","Rastreamento Rápido"],desc:"Mestres das fronteiras selvagens e caçadores implacáveis que protegem a civilização dos perigos além do mapa."},{id:"monge",name:"Monge (Monk)",hitDie:"d8",hpBase:8,primaryStat:"dex",primaryStatName:"Destreza & Sabedoria",saves:["str","dex"],armorProf:"Nenhuma",weaponProf:"Armas simples, espadas curtas",subclassDefault:"Caminho da Palma Aberta",spellcaster:!1,startingAttacks:[{name:"Golpe Desarmado Marcial",type:"Artes Marciais",bonusStat:"dex",formula:"1d4",dmgType:"Concussão"},{name:"Bordão de Bambu Reforçado",type:"Versátil / Acuidade",bonusStat:"dex",formula:"1d6",dmgType:"Concussão",versatile:"1d8"}],features:["Defesa Sem Armadura (10 + DES + SAB)","Artes Marciais (Usa Destreza para ataques desarmados, ataque bônus)","Reserva de Energia Ki"],desc:"Guerreiros espirituais que canalizam a energia ki de seus corpos em golpes rápidos como o relâmpago."},{id:"druida",name:"Druida (Druid)",hitDie:"d8",hpBase:8,primaryStat:"wis",primaryStatName:"Sabedoria",saves:["int","wis"],armorProf:"Armaduras leves, médias, escudos (não metálicos)",weaponProf:"Clavas, adagas, dardos, azagaias, maças, bordões, cimitarras, foices, fundas, lanças",subclassDefault:"Círculo da Terra",spellcaster:!0,spellcastingAbility:"wis",startingAttacks:[{name:"Bordão de Carvalho Shillelagh",type:"Magia de Foco",bonusStat:"wis",formula:"1d8",dmgType:"Mágico de Concussão"},{name:"Chicote de Espinhos (Thorn Whip)",type:"Magia de Ataque (9m)",bonusStat:"wis",formula:"1d6",dmgType:"Perfurante + Puxão"}],features:["Druídico (Idioma secreto da natureza)","Forma Selvagem (Transformação em feras)","Magia Primordial"],desc:"Guardiões da ordem ancestral do mundo natural, capazes de assumir formas de feras e conjurar tempestades da terra."},{id:"feiticeiro",name:"Feiticeiro (Sorcerer)",hitDie:"d6",hpBase:6,primaryStat:"cha",primaryStatName:"Carisma & Constituição",saves:["con","cha"],armorProf:"Nenhuma",weaponProf:"Adagas, dardos, fundas, bordões, bestas leves",subclassDefault:"Linhagem Dracônica",spellcaster:!0,spellcastingAbility:"cha",startingAttacks:[{name:"Raio de Fogo Dracônico",type:"Magia de Ataque",bonusStat:"cha",formula:"1d10",dmgType:"Fogo"},{name:"Adaga Ritualística",type:"Acuidade",bonusStat:"dex",formula:"1d4",dmgType:"Perfurante"}],features:["Origem de Feitiçaria (Poder no sangue)","Pontos de Feitiçaria & Metamagia","Conjuração Inata"],desc:"Portadores de magia inata transmitida por linhagens míticas, dragões ancestrais ou toques cósmicos extraordinários."},{id:"bruxo",name:"Bruxo (Warlock)",hitDie:"d8",hpBase:8,primaryStat:"cha",primaryStatName:"Carisma",saves:["wis","cha"],armorProf:"Armaduras leves",weaponProf:"Armas simples",subclassDefault:"O Corruptor (Fiend)",spellcaster:!0,spellcastingAbility:"cha",startingAttacks:[{name:"Disparo Místico (Eldritch Blast)",type:"Magia de Ataque (36m)",bonusStat:"cha",formula:"1d10",dmgType:"Energia"},{name:"Adaga de Pacto",type:"Acuidade",bonusStat:"dex",formula:"1d4",dmgType:"Perfurante"}],features:["Patrono Transcendental (Pacto secreto)","Magia de Pacto (Slots que recuperam em descanso curto)","Invocações Místicas"],desc:"Buscadores de conhecimento proibido que firmam barganhas arcanas com entidades colossais de outros planos."}],B=[{id:"acolito",name:"Acólito",skills:["Intuição","Religião"],gold:15,equipment:"Símbolo sagrado, livro de orações, 5 varetas de incenso, vestimentas cerimoniais, 15 PO",feature:"Abrigo dos Fiéis: Acesso a templos e curas espirituais para si e companheiros de fé."},{id:"soldado",name:"Soldado",skills:["Atletismo","Intimidação"],gold:10,equipment:"Insígnia de patente, adaga de serviço, conjunto de dados, uniforme comum, 10 PO",feature:"Patente Militar: Soldados e guardas reconhecem sua autoridade ou concedem passagem segura."},{id:"criminoso",name:"Criminoso",skills:["Enganação","Furtividade"],gold:15,equipment:"Pé de cabra, roupas escuras com capuz, ferramentas de ladrão, 15 PO",feature:"Contato no Submundo: Rede de mensageiros e receptadores ilegais em qualquer cidade grande."},{id:"sabio",name:"Sábio / Erudito",skills:["Arcanismo","História"],gold:10,equipment:"Vidro de tinta, pena, faca pequena, carta com pergunta filosófica não respondida, 10 PO",feature:"Pesquisador: Sabe exatamente onde e como desenterrar informações sobre tomos antigos."},{id:"heroi_povo",name:"Herói do Povo",skills:["Adestrar Animais","Sobrevivência"],gold:10,equipment:"Ferramentas de artesão, pá, panela de ferro, roupas rústicas, 10 PO",feature:"Hospitalidade Rústica: Camponeses e fazendeiros sempre oferecem abrigo seguro e comida."},{id:"nobre",name:"Nobre",skills:["História","Persuasão"],gold:25,equipment:"Conjunto de roupas finas, anel de sinete, pergaminho de linhagem, bolsa com 25 PO",feature:"Posição de Privilégio: Pessoas assumem que você tem direito de ser tratado com deferência e audiência com regentes."},{id:"orfao",name:"Órfão",skills:["Prestidigitação","Furtividade"],gold:10,equipment:"Faca pequena, mapa da cidade natal, pequeno rato de estimação, roupas comuns, 10 PO",feature:"Segredos da Cidade: Conhece atalhos, becos e passagens secretas para se locomover o dobro da velocidade urbana."},{id:"artista",name:"Artista",skills:["Acrobacia","Atuação"],gold:15,equipment:"Instrumento musical à escolha, fantasia extravagante, 15 PO",feature:"Por Demanda Popular: Encontra hospedagem e comida gratuitas em tavernas oferecendo apresentações."}],W={8:0,9:1,10:2,11:3,12:4,13:5,14:7,15:9};class He{container=null;currentStep=1;selectedRace=null;selectedClass=null;selectedBg=null;statMethod="pointbuy";baseStats={str:8,dex:8,con:8,int:8,wis:8,cha:8};pointsRemaining=27;rolledPool=[];name="";alignment="Neutro e Bom";level=1;customBackstory="";constructor(){this.container=null,this.currentStep=1,this.state={raceId:"humano",classId:"guerreiro",subclass:"Campeão",backgroundId:"soldado",alignment:"Neutro e Bom",characterName:"",level:1,statMode:"pointbuy",baseStats:{str:8,dex:8,con:8,int:8,wis:8,cha:8},pointBuyRemaining:27,diceRolls:[15,14,13,12,10,8],assignedDice:{str:null,dex:null,con:null,int:null,wis:null,cha:null}}}init(e="chargen-view"){this.container=document.getElementById(e),this.container&&(this.resetToDefaults(),this.render())}resetToDefaults(){this.currentStep=1,this.state={raceId:"humano",classId:"guerreiro",subclass:"Campeão",backgroundId:"soldado",alignment:"Neutro e Bom",characterName:"Aventureiro Sem Nome",level:1,statMode:"pointbuy",baseStats:{str:10,dex:10,con:10,int:10,wis:10,cha:10},pointBuyRemaining:15,diceRolls:[15,14,13,12,10,8],assignedDice:{str:15,dex:14,con:13,int:12,wis:10,cha:8}}}render(){this.container&&(this.container.innerHTML=`
      <div class="space-y-6 max-w-5xl mx-auto">

        <!-- Wizard Top Header & Breadcrumb -->
        <div class="arcane-panel p-5 rounded-2xl border border-amber-500/30 shadow-2xl relative overflow-hidden">
          <div class="absolute -right-10 -top-10 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <span class="text-[11px] font-mono tracking-widest text-amber-400 font-bold uppercase block mb-1">
                ✦ Motor de Criação Canônico SRD 5.1
              </span>
              <h2 class="text-xl sm:text-2xl font-black font-arcane text-slate-100 flex items-center gap-2">
                <span>🎲</span> Gerador de Fichas de Personagem
              </h2>
            </div>

            <!-- Quick Action: Roll Random Character -->
            <div class="flex items-center gap-2">
              <button 
                id="btn-chargen-random" 
                class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-950/80 to-purple-900/80 hover:from-purple-800 hover:to-purple-700 border border-purple-500/50 text-xs font-bold text-purple-200 transition-all flex items-center gap-1.5 shadow"
                title="Gera instantaneamente uma combinação válida de Raça, Classe e Atributos">
                <span>⚡</span> Gerar Aleatório Rápido
              </button>
            </div>
          </div>

          <!-- Wizard Progress Bar & Step Tabs -->
          <div class="grid grid-cols-5 gap-2 pt-4">
            ${this.renderStepTab(1,"1. Raça","🧬")}
            ${this.renderStepTab(2,"2. Classe","⚔️")}
            ${this.renderStepTab(3,"3. Atributos","📊")}
            ${this.renderStepTab(4,"4. Detalhes","📜")}
            ${this.renderStepTab(5,"5. Revisão","✨")}
          </div>
        </div>

        <!-- Wizard Dynamic Step Content Container -->
        <div id="chargen-step-stage" class="min-h-[420px]">
          ${this.renderCurrentStepContent()}
        </div>

        <!-- Wizard Navigation Controls (Back / Next) -->
        <div class="flex items-center justify-between p-4 rounded-xl bg-slate-950/80 border border-slate-800">
          <button 
            id="btn-chargen-prev" 
            class="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 transition-all flex items-center gap-1.5 ${this.currentStep===1?"opacity-40 cursor-not-allowed pointer-events-none":""}">
            <span>&larr;</span> Voltar
          </button>

          <div class="text-xs text-slate-400 font-medium">
            Passo <strong class="text-amber-300 font-bold">${this.currentStep}</strong> de 5
          </div>

          ${this.currentStep<5?`
            <button 
              id="btn-chargen-next" 
              class="px-5 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-lg shadow-amber-500/20">
              Próximo Passo <span>&rarr;</span>
            </button>
          `:`
            <button 
              id="btn-chargen-finish" 
              class="px-6 py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-xl shadow-emerald-500/30 animate-pulse">
              <span>⚡</span> Salvar & Jogar com esta Ficha!
            </button>
          `}
        </div>

      </div>
    `,this.bindEvents())}renderStepTab(e,t,a){const s=this.currentStep===e,r=this.currentStep>e;let o="bg-slate-950/60 border-slate-800 text-slate-500";return s?o="bg-amber-500/20 border-amber-500 text-amber-300 font-bold shadow-md shadow-amber-500/10":r&&(o="bg-slate-900/80 border-slate-700 text-slate-300 hover:border-amber-500/50 cursor-pointer"),`
      <div 
        data-step-btn="${e}" 
        class="p-2.5 rounded-xl border text-center transition-all ${o} flex flex-col sm:flex-row items-center justify-center gap-1.5">
        <span class="text-base">${a}</span>
        <span class="text-[11px] truncate">${l(t)}</span>
      </div>
    `}renderCurrentStepContent(){switch(this.currentStep){case 1:return this.renderStep1Race();case 2:return this.renderStep2Class();case 3:return this.renderStep3Stats();case 4:return this.renderStep4Background();case 5:return this.renderStep5Review();default:return""}}renderStep1Race(){const e=T.find(t=>t.id===this.state.raceId)||T[0];return`
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
        <!-- Race List Selector -->
        <div class="lg:col-span-2 space-y-3">
          <div class="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 class="font-arcane font-bold text-base text-amber-300">
              Escolha a Linhagem Ancestral (Raça)
            </h3>
            <span class="text-xs text-slate-400">15 Raças SRD 5.1</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[480px] overflow-y-auto pr-1">
            ${T.map(t=>{const a=t.id===this.state.raceId;return`
                <div 
                  data-select-race="${t.id}" 
                  class="p-3.5 rounded-xl border transition-all cursor-pointer ${a?"bg-amber-950/40 border-amber-500 shadow-md shadow-amber-500/10 text-amber-200":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-900"}">
                  <div class="flex items-center justify-between mb-1">
                    <h4 class="font-arcane font-bold text-sm text-slate-100 ${a?"text-amber-300":""}">
                      ${l(t.name)}
                    </h4>
                    <span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 font-mono text-slate-400">
                      ${t.speed}
                    </span>
                  </div>
                  <p class="text-[11px] text-amber-400 font-medium line-clamp-1 mb-1.5">
                    ✦ ${l(t.bonusDesc)}
                  </p>
                  <p class="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                    ${l(t.desc)}
                  </p>
                </div>
              `}).join("")}
          </div>
        </div>

        <!-- Selected Race Detailed Overview -->
        <div class="arcane-panel p-5 rounded-2xl border border-amber-500/20 flex flex-col justify-between">
          <div>
            <div class="text-[10px] uppercase font-bold text-amber-400 tracking-wider mb-1">Linhagem Selecionada</div>
            <h3 class="font-arcane font-black text-xl text-slate-100 mb-2">
              ${l(e.name)}
            </h3>

            <div class="p-3 rounded-xl bg-slate-950/80 border border-amber-500/30 mb-4">
              <span class="text-[11px] text-slate-400 block font-mono">Bônus de Atributo Inatos:</span>
              <div class="text-xs font-bold text-emerald-400 mt-1">
                ${l(e.bonusDesc)}
              </div>
            </div>

            <div class="space-y-2 mb-4 text-xs text-slate-300">
              <div><strong class="text-slate-400">Deslocamento:</strong> ${e.speed} (Grid 5 pés)</div>
              <div><strong class="text-slate-400">Tamanho:</strong> ${e.size}</div>
            </div>

            <div class="border-t border-slate-800 pt-3 mb-4">
              <div class="text-xs font-bold text-purple-300 mb-2">Traços & Peculiaridades Raciais:</div>
              <ul class="space-y-1.5 text-xs text-slate-300">
                ${e.traits.map(t=>`<li class="flex items-start gap-1.5"><span class="text-amber-400 mt-0.5">✦</span><span>${l(t)}</span></li>`).join("")}
              </ul>
            </div>

            <p class="text-xs text-slate-400 leading-relaxed italic border-t border-slate-800 pt-3">
              "${l(e.desc)}"
            </p>
          </div>

          <div class="pt-4 mt-4 border-t border-slate-800/80 text-[11px] text-emerald-400 font-mono">
            ✓ Pronto para o Passo 2: Classe
          </div>
        </div>
      </div>
    `}renderStep2Class(){const e=D.find(t=>t.id===this.state.classId)||D[0];return`
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
        <!-- Class List Selector -->
        <div class="lg:col-span-2 space-y-3">
          <div class="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 class="font-arcane font-bold text-base text-amber-300">
              Escolha a Vocação de Combate (Classe)
            </h3>
            <span class="text-xs text-slate-400">12 Classes Oficiais SRD 5.1</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[480px] overflow-y-auto pr-1">
            ${D.map(t=>{const a=t.id===this.state.classId;return`
                <div 
                  data-select-class="${t.id}" 
                  class="p-3.5 rounded-xl border transition-all cursor-pointer ${a?"bg-purple-950/40 border-purple-500 shadow-md shadow-purple-500/10 text-purple-200":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-900"}">
                  <div class="flex items-center justify-between mb-1">
                    <h4 class="font-arcane font-bold text-sm text-slate-100 ${a?"text-purple-300":""}">
                      ${l(t.name)}
                    </h4>
                    <span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 font-mono text-amber-300 font-bold">
                      ${t.hitDie}
                    </span>
                  </div>
                  <p class="text-[11px] text-purple-400 font-medium mb-1">
                    Atributo Chave: ${l(t.primaryStatName)}
                  </p>
                  <p class="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                    ${l(t.desc)}
                  </p>
                </div>
              `}).join("")}
          </div>
        </div>

        <!-- Selected Class Detailed Overview -->
        <div class="arcane-panel p-5 rounded-2xl border border-purple-500/20 flex flex-col justify-between">
          <div>
            <div class="text-[10px] uppercase font-bold text-purple-400 tracking-wider mb-1">Vocação Selecionada</div>
            <h3 class="font-arcane font-black text-xl text-slate-100 mb-2">
              ${l(e.name)}
            </h3>

            <div class="grid grid-cols-2 gap-2 p-3 rounded-xl bg-slate-950/80 border border-slate-800 mb-4 text-xs">
              <div>
                <span class="text-slate-400 block text-[10px]">Dado de Vida:</span>
                <strong class="text-amber-400 text-sm font-mono">${e.hitDie}</strong> (PV base: ${e.hpBase})
              </div>
              <div>
                <span class="text-slate-400 block text-[10px]">Salvaguardas:</span>
                <strong class="text-cyan-400 uppercase font-mono">${e.saves.join(", ")}</strong>
              </div>
            </div>

            <div class="space-y-2 mb-4 text-xs text-slate-300">
              <div><strong class="text-slate-400">Armaduras:</strong> ${l(e.armorProf)}</div>
              <div><strong class="text-slate-400">Armas:</strong> ${l(e.weaponProf)}</div>
              <div><strong class="text-slate-400">Tipo:</strong> ${e.spellcaster?"✨ Conjurador de Magias":"⚔️ Combatente Marcial"}</div>
            </div>

            <div class="border-t border-slate-800 pt-3 mb-4">
              <div class="text-xs font-bold text-amber-300 mb-2">Características Iniciais de 1º Nível:</div>
              <ul class="space-y-1.5 text-xs text-slate-300">
                ${e.features.map(t=>`<li class="flex items-start gap-1.5"><span class="text-purple-400 mt-0.5">✦</span><span>${l(t)}</span></li>`).join("")}
              </ul>
            </div>

            <p class="text-xs text-slate-400 leading-relaxed italic border-t border-slate-800 pt-3">
              "${l(e.desc)}"
            </p>
          </div>

          <div class="pt-4 mt-4 border-t border-slate-800/80 text-[11px] text-emerald-400 font-mono">
            ✓ Pronto para o Passo 3: Atributos
          </div>
        </div>
      </div>
    `}renderStep3Stats(){const e=T.find(a=>a.id===this.state.raceId)||T[0],t=[{key:"str",label:"Força (STR)",hint:"Poder físico e ataques corpo-a-corpo"},{key:"dex",label:"Destreza (DEX)",hint:"Agilidade, CA, iniciativa e reflexos"},{key:"con",label:"Constituição (CON)",hint:"Pontos de vida e resistência"},{key:"int",label:"Inteligência (INT)",hint:"Conhecimento arcano e investigação"},{key:"wis",label:"Sabedoria (WIS)",hint:"Percepção e intuição"},{key:"cha",label:"Carisma (CHA)",hint:"Persuasão, liderança e presença"}];return`
      <div class="space-y-6 animate-in fade-in duration-200">
        
        <!-- Mode Switch Header -->
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div>
            <h3 class="font-arcane font-bold text-base text-amber-300">
              Definição de Atributos & Modificadores
            </h3>
            <p class="text-xs text-slate-400">
              Escolha seu método de distribuição preferido para os 6 atributos canônicos.
            </p>
          </div>

          <div class="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800">
            <button 
              data-stat-mode="pointbuy" 
              class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${this.state.statMode==="pointbuy"?"bg-amber-500 text-slate-950 shadow":"text-slate-400 hover:text-slate-200"}">
              Point Buy (27 pts)
            </button>
            <button 
              data-stat-mode="dice" 
              class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${this.state.statMode==="dice"?"bg-amber-500 text-slate-950 shadow":"text-slate-400 hover:text-slate-200"}">
              Rolagem 4d6 Drop Lowest 🎲
            </button>
            <button 
              data-stat-mode="standard" 
              class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${this.state.statMode==="standard"?"bg-amber-500 text-slate-950 shadow":"text-slate-400 hover:text-slate-200"}">
              Array Padrão
            </button>
          </div>
        </div>

        ${this.state.statMode==="pointbuy"?`
          <!-- Point Buy Remaining Counter -->
          <div class="flex items-center justify-between p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/40">
            <div class="flex items-center gap-2">
              <span class="text-amber-400 text-lg">⚖️</span>
              <div>
                <span class="text-xs text-amber-300 font-bold">Pontos Restantes de Point Buy:</span>
                <span class="text-sm font-black font-mono ml-2 ${this.state.pointBuyRemaining===0?"text-emerald-400":this.state.pointBuyRemaining<0?"text-red-400":"text-amber-300"}">
                  ${this.state.pointBuyRemaining} / 27
                </span>
              </div>
            </div>
            <span class="text-[11px] text-slate-400">Base mínima: 8 | Máxima: 15</span>
          </div>
        `:this.state.statMode==="dice"?`
          <!-- 4d6 Roller Control -->
          <div class="p-3.5 rounded-xl bg-purple-950/30 border border-purple-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <span class="text-purple-400 text-lg">🎲</span>
              <div>
                <span class="text-xs text-purple-300 font-bold">Valores Rolados (4d6 drop lowest):</span>
                <span class="text-sm font-black font-mono ml-2 text-amber-300">
                  [${this.state.diceRolls.join(", ")}]
                </span>
              </div>
            </div>
            <button 
              id="btn-reroll-all-4d6" 
              class="px-3.5 py-1.5 rounded-lg bg-purple-900/80 hover:bg-purple-800 border border-purple-600 text-xs font-bold text-purple-200 transition-all flex items-center gap-1.5 shadow">
              <span>🎲</span> Rolar Todos os Dados Novamente
            </button>
          </div>
        `:`
          <!-- Standard Array Notice -->
          <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 flex items-center gap-2">
            <span>📋</span> Array Padrão Canônico D&D 5e: <strong>[15, 14, 13, 12, 10, 8]</strong> atribuído estrategicamente à sua classe.
          </div>
        `}

        <!-- 6 Stat Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${t.map(({key:a,label:s,hint:r})=>{const o=this.state.baseStats[a]||10,n=e.bonuses?.[a]||0,d=o+n,i=_(d),c=A(d);return`
              <div class="arcane-panel p-4 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-amber-500/30 transition-all">
                <div>
                  <div class="flex items-center justify-between mb-1">
                    <h4 class="font-arcane font-bold text-sm text-slate-200">${l(s)}</h4>
                    <span class="text-xs font-mono font-black ${c>=0?"text-amber-400":"text-red-400"} px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                      Mod ${i}
                    </span>
                  </div>
                  <p class="text-[10px] text-slate-400 line-clamp-1 mb-3">${l(r)}</p>
                </div>

                <div class="pt-3 border-t border-slate-800/80">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-xs text-slate-400">Total Final:</span>
                    <div class="flex items-center gap-1 font-mono">
                      <span class="text-base font-black text-slate-100">${d}</span>
                      ${n>0?`<span class="text-[11px] text-emerald-400 font-bold">(+${n} ${l(e.name)})</span>`:""}
                    </div>
                  </div>

                  ${this.state.statMode==="pointbuy"?`
                    <!-- Point Buy Up / Down Controls -->
                    <div class="flex items-center justify-between pt-1">
                      <span class="text-[11px] text-slate-500">Base: <strong class="text-slate-300">${o}</strong></span>
                      <div class="flex items-center gap-1.5">
                        <button 
                          data-stat-dec="${a}" 
                          class="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold text-xs flex items-center justify-center transition-all ${o<=8?"opacity-40 pointer-events-none":""}">
                          -
                        </button>
                        <span class="w-8 text-center font-mono font-bold text-xs text-amber-300">${o}</span>
                        <button 
                          data-stat-inc="${a}" 
                          class="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold text-xs flex items-center justify-center transition-all ${o>=15?"opacity-40 pointer-events-none":""}">
                          +
                        </button>
                      </div>
                    </div>
                  `:`
                    <!-- Direct Selector for Dice/Standard Array -->
                    <div class="flex items-center justify-between pt-1">
                      <span class="text-[11px] text-slate-500">Valor Base:</span>
                      <select 
                        data-stat-select="${a}" 
                        class="bg-slate-900 border border-slate-700 text-xs text-amber-300 rounded px-2 py-1 font-mono font-bold focus:outline-none focus:border-amber-500">
                        ${[18,17,16,15,14,13,12,11,10,9,8].map(p=>`
                          <option value="${p}" ${o===p?"selected":""}>${p}</option>
                        `).join("")}
                      </select>
                    </div>
                  `}
                </div>
              </div>
            `}).join("")}
        </div>

      </div>
    `}renderStep4Background(){const e=B.find(t=>t.id===this.state.backgroundId)||B[0];return`
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
        
        <!-- Backgrounds List Selector -->
        <div class="lg:col-span-2 space-y-4">
          <div class="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 class="font-arcane font-bold text-base text-amber-300">
              Antecedente & Origem Social
            </h3>
            <span class="text-xs text-slate-400">Perícias & Equipamento</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto pr-1">
            ${B.map(t=>{const a=t.id===this.state.backgroundId;return`
                <div 
                  data-select-bg="${t.id}" 
                  class="p-3 rounded-xl border transition-all cursor-pointer ${a?"bg-amber-950/40 border-amber-500 shadow-md text-amber-200":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300"}">
                  <div class="flex items-center justify-between mb-1">
                    <h4 class="font-arcane font-bold text-xs text-slate-100 ${a?"text-amber-300":""}">${l(t.name)}</h4>
                    <span class="text-[10px] font-mono text-emerald-400">+${t.gold} PO</span>
                  </div>
                  <p class="text-[10px] text-purple-400 font-medium line-clamp-1 mb-1">
                    Perícias: ${t.skills.join(", ")}
                  </p>
                </div>
              `}).join("")}
          </div>

          <!-- Character Identity Inputs -->
          <div class="arcane-panel p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 class="font-arcane font-bold text-sm text-slate-200 pb-2 border-b border-slate-800">
              Identidade do Personagem
            </h4>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="text-[11px] text-slate-400 block mb-1">Nome do Personagem:</label>
                <input 
                  type="text" 
                  id="chargen-input-name" 
                  value="${l(this.state.characterName)}" 
                  placeholder="Ex: Aldor Martelo-de-Ferro" 
                  class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 font-medium"
                />
              </div>

              <div>
                <label class="text-[11px] text-slate-400 block mb-1">Tendência Moral (Alinhamento):</label>
                <select 
                  id="chargen-select-alignment" 
                  class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500 font-medium">
                  <option value="Leal e Bom" ${this.state.alignment==="Leal e Bom"?"selected":""}>Leal e Bom (Lawful Good)</option>
                  <option value="Neutro e Bom" ${this.state.alignment==="Neutro e Bom"?"selected":""}>Neutro e Bom (Neutral Good)</option>
                  <option value="Caótico e Bom" ${this.state.alignment==="Caótico e Bom"?"selected":""}>Caótico e Bom (Chaotic Good)</option>
                  <option value="Leal e Neutro" ${this.state.alignment==="Leal e Neutro"?"selected":""}>Leal e Neutro (Lawful Neutral)</option>
                  <option value="Neutro Puro" ${this.state.alignment==="Neutro Puro"?"selected":""}>Neutro Puro (True Neutral)</option>
                  <option value="Caótico e Neutro" ${this.state.alignment==="Caótico e Neutro"?"selected":""}>Caótico e Neutro (Chaotic Neutral)</option>
                  <option value="Leal e Mau" ${this.state.alignment==="Leal e Mau"?"selected":""}>Leal e Mau (Lawful Evil)</option>
                  <option value="Neutro e Mau" ${this.state.alignment==="Neutro e Mau"?"selected":""}>Neutro e Mau (Neutral Evil)</option>
                  <option value="Caótico e Mau" ${this.state.alignment==="Caótico e Mau"?"selected":""}>Caótico e Mau (Chaotic Evil)</option>
                </select>
              </div>
            </div>
          </div>

        </div>

        <!-- Selected Background Overview -->
        <div class="arcane-panel p-5 rounded-2xl border border-amber-500/20 flex flex-col justify-between">
          <div>
            <div class="text-[10px] uppercase font-bold text-amber-400 tracking-wider mb-1">Antecedente Selecionado</div>
            <h3 class="font-arcane font-black text-xl text-slate-100 mb-2">
              ${l(e.name)}
            </h3>

            <div class="space-y-3 mb-4 text-xs text-slate-300">
              <div>
                <span class="text-slate-400 block text-[10px]">Perícias Treinadas Concedidas:</span>
                <div class="flex items-center gap-1.5 mt-1">
                  ${e.skills.map(t=>`<span class="px-2 py-0.5 rounded bg-purple-950 border border-purple-600/50 text-purple-300 font-medium">${l(t)}</span>`).join("")}
                </div>
              </div>

              <div>
                <span class="text-slate-400 block text-[10px]">Ouro Inicial na Algibeira:</span>
                <strong class="text-amber-400 font-mono text-sm">${e.gold} PO</strong>
              </div>

              <div>
                <span class="text-slate-400 block text-[10px]">Equipamento Inicial Típico:</span>
                <p class="text-slate-300 text-[11px] leading-relaxed">${l(e.equipment)}</p>
              </div>
            </div>

            <div class="border-t border-slate-800 pt-3">
              <div class="text-xs font-bold text-amber-300 mb-1">Característica Especial:</div>
              <p class="text-xs text-slate-300 leading-relaxed">${l(e.feature)}</p>
            </div>
          </div>

          <div class="pt-4 mt-4 border-t border-slate-800/80 text-[11px] text-emerald-400 font-mono">
            ✓ Pronto para o Passo 5: Revisão Final
          </div>
        </div>

      </div>
    `}renderStep5Review(){const e=T.find(u=>u.id===this.state.raceId)||T[0],t=D.find(u=>u.id===this.state.classId)||D[0],a=B.find(u=>u.id===this.state.backgroundId)||B[0],s={},r={};["str","dex","con","int","wis","cha"].forEach(u=>{const x=this.state.baseStats[u]||10,g=e.bonuses?.[u]||0;s[u]=x+g,r[u]=A(s[u])});const o=r.con,n=r.dex,d=t.hpBase+o,i=10+n,c=e.speed,p=2;return`
      <div class="space-y-6 animate-in fade-in duration-200">
        
        <!-- Hero Summary Card -->
        <div class="arcane-panel p-6 rounded-2xl border border-amber-500/30 shadow-2xl relative overflow-hidden">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-purple-600 flex items-center justify-center text-3xl font-black font-arcane text-slate-950 shadow-xl border border-amber-400">
                ${l((this.state.characterName||"H").charAt(0).toUpperCase())}
              </div>
              <div>
                <h3 class="text-xl sm:text-2xl font-black font-arcane text-amber-300">
                  ${l(this.state.characterName||"Aventureiro Sem Nome")}
                </h3>
                <div class="text-xs text-slate-400 flex flex-wrap items-center gap-2 mt-0.5">
                  <span class="text-slate-200 font-medium">${l(e.name)}</span>
                  <span>•</span>
                  <span class="text-purple-400 font-bold">${l(t.name)} Nível 1</span>
                  <span>•</span>
                  <span class="text-cyan-400">${l(a.name)}</span>
                  <span>•</span>
                  <span class="text-slate-400">${l(this.state.alignment)}</span>
                </div>
              </div>
            </div>

            <!-- Export JSON Button -->
            <button 
              id="btn-chargen-download-json" 
              class="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 transition-all flex items-center gap-1.5 shadow">
              <span>📄</span> Baixar Ficha (JSON)
            </button>
          </div>

          <!-- Tactical Derived Vitals Grid -->
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-4">
            <div class="p-3 rounded-xl bg-slate-950/80 border border-red-500/30 text-center">
              <span class="text-[10px] uppercase font-bold text-red-400 tracking-wider block">Pontos de Vida</span>
              <div class="text-xl font-black font-mono text-slate-100 mt-0.5">${d} PV</div>
              <span class="text-[10px] text-slate-500">Dado: 1${t.hitDie} + ${o}</span>
            </div>

            <div class="p-3 rounded-xl bg-slate-950/80 border border-amber-500/30 text-center">
              <span class="text-[10px] uppercase font-bold text-amber-400 tracking-wider block">Classe de Armadura</span>
              <div class="text-xl font-black font-mono text-slate-100 mt-0.5">${i} CA</div>
              <span class="text-[10px] text-slate-500">10 + Mod DES (${_(s.dex)})</span>
            </div>

            <div class="p-3 rounded-xl bg-slate-950/80 border border-cyan-500/30 text-center">
              <span class="text-[10px] uppercase font-bold text-cyan-400 tracking-wider block">Iniciativa</span>
              <div class="text-xl font-black font-mono text-slate-100 mt-0.5">${_(s.dex)}</div>
              <span class="text-[10px] text-slate-500">Mod Destreza</span>
            </div>

            <div class="p-3 rounded-xl bg-slate-950/80 border border-purple-500/30 text-center">
              <span class="text-[10px] uppercase font-bold text-purple-400 tracking-wider block">Deslocamento</span>
              <div class="text-xl font-black font-mono text-slate-100 mt-0.5">${c}</div>
              <span class="text-[10px] text-slate-500">Linhagem ${e.name}</span>
            </div>

            <div class="p-3 rounded-xl bg-slate-950/80 border border-emerald-500/30 text-center col-span-2 sm:col-span-1">
              <span class="text-[10px] uppercase font-bold text-emerald-400 tracking-wider block">Bônus Proficiência</span>
              <div class="text-xl font-black font-mono text-slate-100 mt-0.5">+${p}</div>
              <span class="text-[10px] text-slate-500">1º Nível Oficial</span>
            </div>
          </div>
        </div>

        <!-- 6 Final Stats Matrix -->
        <div class="grid grid-cols-2 sm:grid-cols-6 gap-3">
          ${["str","dex","con","int","wis","cha"].map(u=>{const x=s[u],g=_(x),f=t.saves.includes(u);return`
              <div class="p-3 rounded-xl bg-slate-900/90 border ${f?"border-amber-500/50 bg-amber-950/20":"border-slate-800"} text-center">
                <span class="text-[10px] font-mono font-bold text-slate-400 uppercase block">${u}</span>
                <div class="text-xl font-black font-mono text-slate-100 my-0.5">${x}</div>
                <div class="text-xs font-bold text-amber-400">${g}</div>
                ${f?'<span class="inline-block mt-1 text-[9px] px-1.5 py-0.2 rounded bg-amber-500/30 text-amber-300 font-mono">Salvaguarda</span>':""}
              </div>
            `}).join("")}
        </div>

        <!-- Attacks & Features Preview -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="arcane-panel p-4 rounded-xl border border-slate-800">
            <h4 class="font-arcane font-bold text-sm text-amber-300 mb-2.5 pb-2 border-b border-slate-800 flex items-center gap-1.5">
              <span>⚔️</span> Ações de Ataque Iniciais
            </h4>
            <div class="space-y-2">
              ${t.startingAttacks.map(u=>{const x=u.bonusStat||"str",g=r[x]||0,f=`+${p+g}`;return`
                  <div class="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs">
                    <div>
                      <strong class="text-slate-100">${l(u.name)}</strong>
                      <span class="text-[10px] text-slate-400 block">${l(u.type)}</span>
                    </div>
                    <div class="text-right font-mono">
                      <span class="text-amber-400 font-bold">${f} acerto</span>
                      <span class="text-[11px] text-purple-300 block">${u.formula} ${l(u.dmgType)}</span>
                    </div>
                  </div>
                `}).join("")}
            </div>
          </div>

          <div class="arcane-panel p-4 rounded-xl border border-slate-800">
            <h4 class="font-arcane font-bold text-sm text-purple-300 mb-2.5 pb-2 border-b border-slate-800 flex items-center gap-1.5">
              <span>✨</span> Perícias & Equipamento
            </h4>
            <div class="space-y-2 text-xs text-slate-300">
              <div>
                <strong class="text-slate-400 block text-[11px]">Perícias Treinadas:</strong>
                <div class="flex flex-wrap gap-1 mt-1">
                  ${a.skills.map(u=>`<span class="px-2 py-0.5 rounded bg-purple-950 border border-purple-500/40 text-purple-200 text-[10px] font-medium">${l(u)}</span>`).join("")}
                </div>
              </div>
              <div class="pt-2 border-t border-slate-800">
                <strong class="text-slate-400 block text-[11px]">Equipamento & Ouro:</strong>
                <p class="text-[11px] text-slate-300">${l(a.equipment)}</p>
                <span class="text-amber-400 font-mono font-bold mt-1 inline-block">${a.gold} Peças de Ouro (PO)</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    `}bindEvents(){if(!this.container)return;this.container.querySelectorAll("[data-step-btn]").forEach(i=>{i.addEventListener("click",()=>{const c=parseInt(i.dataset.stepBtn,10);this.currentStep=c,m.playClick(),this.render()})});const e=this.container.querySelector("#btn-chargen-prev");e&&e.addEventListener("click",()=>{this.currentStep>1&&(this.currentStep--,m.playClick(),this.render())});const t=this.container.querySelector("#btn-chargen-next");t&&t.addEventListener("click",()=>{this.currentStep<5&&(this.currentStep++,m.playClick(),this.render())}),this.container.querySelectorAll("[data-select-race]").forEach(i=>{i.addEventListener("click",()=>{this.state.raceId=i.dataset.selectRace,m.playClick(),this.render()})}),this.container.querySelectorAll("[data-select-class]").forEach(i=>{i.addEventListener("click",()=>{this.state.classId=i.dataset.selectClass,m.playClick(),this.render()})}),this.container.querySelectorAll("[data-stat-mode]").forEach(i=>{i.addEventListener("click",()=>{this.state.statMode=i.dataset.statMode,m.playClick(),this.state.statMode==="standard"&&(this.state.baseStats={str:15,dex:14,con:13,int:12,wis:10,cha:8}),this.render()})}),this.container.querySelectorAll("[data-stat-inc]").forEach(i=>{i.addEventListener("click",()=>{const c=i.dataset.statInc,p=this.state.baseStats[c];if(p<15){const u=p+1,x=W[u]-W[p];this.state.pointBuyRemaining>=x?(this.state.baseStats[c]=u,this.state.pointBuyRemaining-=x,m.playClick(),this.render()):h("Pontos insuficientes de Point Buy!","warning")}})}),this.container.querySelectorAll("[data-stat-dec]").forEach(i=>{i.addEventListener("click",()=>{const c=i.dataset.statDec,p=this.state.baseStats[c];if(p>8){const u=p-1,x=W[p]-W[u];this.state.baseStats[c]=u,this.state.pointBuyRemaining+=x,m.playClick(),this.render()}})}),this.container.querySelectorAll("[data-stat-select]").forEach(i=>{i.addEventListener("change",c=>{const p=i.dataset.statSelect;this.state.baseStats[p]=parseInt(c.target.value,10)||10,m.playClick(),this.render()})});const a=this.container.querySelector("#btn-reroll-all-4d6");a&&a.addEventListener("click",()=>{m.playDiceRoll();const i=[];for(let p=0;p<6;p++){const u=[Math.floor(Math.random()*6)+1,Math.floor(Math.random()*6)+1,Math.floor(Math.random()*6)+1,Math.floor(Math.random()*6)+1];u.sort((g,f)=>g-f);const x=u[1]+u[2]+u[3];i.push(x)}i.sort((p,u)=>u-p),this.state.diceRolls=i,["str","dex","con","int","wis","cha"].forEach((p,u)=>{this.state.baseStats[p]=i[u]}),h("🎲 4d6 Drop Lowest rolados com sucesso!","success"),this.render()}),this.container.querySelectorAll("[data-select-bg]").forEach(i=>{i.addEventListener("click",()=>{this.state.backgroundId=i.dataset.selectBg,m.playClick(),this.render()})});const s=this.container.querySelector("#chargen-input-name");s&&s.addEventListener("input",i=>{this.state.characterName=i.target.value});const r=this.container.querySelector("#chargen-select-alignment");r&&r.addEventListener("change",i=>{this.state.alignment=i.target.value});const o=this.container.querySelector("#btn-chargen-random");o&&o.addEventListener("click",()=>{m.playDiceRoll(),this.generateRandomCharacter()});const n=this.container.querySelector("#btn-chargen-download-json");n&&n.addEventListener("click",()=>{this.exportCharacterJSON()});const d=this.container.querySelector("#btn-chargen-finish");d&&d.addEventListener("click",()=>{this.applyToActiveCharacterSheet()})}generateRandomCharacter(){const e=["Valeros Albor","Elysia da Névoa","Borok Rompe-Crânios","Sylas Noturno","Kaelen Vento-Gelado","Thorin Braço-de-Ferro","Lyra Sussurro-da-Lua","Darian Fogo-Fátuo","Zephyr Escama-Rubra","Morwen da Floresta"],t=T[Math.floor(Math.random()*T.length)],a=D[Math.floor(Math.random()*D.length)],s=B[Math.floor(Math.random()*B.length)],r=e[Math.floor(Math.random()*e.length)],o=a.primaryStat,n={str:10,dex:10,con:10,int:10,wis:10,cha:10};n[o]=15,o!=="con"?n.con=14:n.dex=14;const d=["str","dex","con","int","wis","cha"].filter(c=>c!==o&&c!==(o!=="con"?"con":"dex")),i=[13,12,10,8];d.forEach((c,p)=>{n[c]=i[p]}),this.state.raceId=t.id,this.state.classId=a.id,this.state.backgroundId=s.id,this.state.characterName=r,this.state.baseStats=n,this.currentStep=5,h(`✨ Personagem aleatório forjado: ${r} (${t.name} ${a.name})!`,"success"),this.render()}buildCharacterObject(){const e=T.find(p=>p.id===this.state.raceId)||T[0],t=D.find(p=>p.id===this.state.classId)||D[0],a=B.find(p=>p.id===this.state.backgroundId)||B[0],s={};["str","dex","con","int","wis","cha"].forEach(p=>{const u=this.state.baseStats[p]||10,x=e.bonuses?.[p]||0;s[p]=u+x});const r=A(s.con),o=A(s.dex),n=t.hpBase+r,d=10+o,i=2,c=t.startingAttacks.map((p,u)=>{const x=p.bonusStat||"str",g=A(s[x]),f=`+${i+g}`;return{id:`atk_${Date.now()}_${u}`,name:p.name,type:p.type,bonus:f,damageFormula:g>0?`${p.formula}+${g}`:p.formula,damageType:p.dmgType}});return{name:this.state.characterName||"Aventureiro Sem Nome",race:e.name,class:t.name.split(" ")[0],subclass:t.subclassDefault,level:1,alignment:this.state.alignment,xp:0,background:a.name,hp:{current:n,max:n,temp:0},ac:d,speed:e.speed,inspiration:!1,stats:s,saves:t.saves,deathSaves:{successes:0,failures:0},spellcasting:t.spellcaster?{ability:t.spellcastingAbility,saveDc:8+i+A(s[t.spellcastingAbility]),attackBonus:i+A(s[t.spellcastingAbility]),slots:{1:{total:2,used:0},2:{total:0,used:0},3:{total:0,used:0},4:{total:0,used:0},5:{total:0,used:0},6:{total:0,used:0},7:{total:0,used:0},8:{total:0,used:0},9:{total:0,used:0}}}:{ability:"int",saveDc:10,attackBonus:2,slots:{1:{total:0,used:0}}},attacks:c,currency:{cp:0,sp:0,ep:0,gp:a.gold,pp:0},inventory:[{id:$("eq"),name:"Kit de Aventureiro",type:"gear",weight:"12 kg",qty:1,equipped:!0,desc:a.equipment}],notes:`Personagem forjado via Arcane Lore Character Generator. Raça: ${e.name}, Classe: ${t.name}, Antecedente: ${a.name}.`}}applyToActiveCharacterSheet(){const e=this.buildCharacterObject();b.updateCharacter(e),b.emit("state:imported",e),m.playLevelUp(),h(`⚔️ Personagem ${e.name} aplicado com sucesso à sua Ficha!`,"success");const t=document.querySelector('.nav-tab-btn[data-tab="character"]');t&&t.click()}exportCharacterJSON(){const e=this.buildCharacterObject(),t=JSON.stringify(e,null,2),a=new Blob([t],{type:"application/json"}),s=URL.createObjectURL(a),r=document.createElement("a");r.href=s,r.download=`${e.name.toLowerCase().replace(/\s+/g,"_")}_ficha_dnd5e.json`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(s),h("📥 Ficha exportada em JSON com sucesso!","info")}}const ze=new He,ce={print:{id:"print",name:"🖨️ Modo Impressão (Fundo Branco & Tinta Preta)",bg:"#ffffff",floor:"#ffffff",grid:"#d1d5db",wall:"#111827",wallWidth:4,hatch:"#4b5563",prop:"#1f2937",text:"#111827"},parchment:{id:"parchment",name:"📜 Pergaminho Antigo (Old Sepia)",bg:"#ede3cb",floor:"#f7f2e4",grid:"#dfcfb1",wall:"#3c2415",wallWidth:4,hatch:"#7a5230",prop:"#4a2c11",text:"#2c1808"},dark:{id:"dark",name:"🌑 Masmorra Arcana (Dark Slate & Âmbar)",bg:"#080a0f",floor:"#121520",grid:"#22283a",wall:"#f59e0b",wallWidth:3,hatch:"#3b2f15",prop:"#fbbf24",text:"#f8fafc"},blueprint:{id:"blueprint",name:"📐 Blueprint Tático (Architectural Blue)",bg:"#071526",floor:"#0d233e",grid:"#1a3d66",wall:"#38bdf8",wallWidth:3,hatch:"#0e4174",prop:"#7dd3fc",text:"#f0f9ff"}};class Ue{container=null;canvas=null;ctx=null;cols=36;rows=26;cellSize=28;scale=1;offsetX=20;offsetY=20;isPanning=!1;panStartX=0;panStartY=0;activeTool="paint";currentTheme="print";showGrid=!0;isDrawing=!1;boxStart=null;grid=[];doors=[];stairs=[];props=[];labels=[];history=[];historyIndex=-1;constructor(){this.container=null,this.canvas=null,this.ctx=null,this.cols=36,this.rows=26,this.cellSize=28,this.scale=1,this.offsetX=20,this.offsetY=20,this.isPanning=!1,this.panStartX=0,this.panStartY=0,this.activeTool="paint",this.currentTheme="print",this.showGrid=!0,this.isDrawing=!1,this.boxStart=null,this.grid=this.createEmptyGrid(),this.doors=[],this.stairs=[],this.props=[],this.labels=[],this.history=[],this.historyIndex=-1}createEmptyGrid(){const e=[];for(let t=0;t<this.rows;t++)e[t]=new Uint8Array(this.cols);return e}cloneGrid(e){const t=[];for(let a=0;a<e.length;a++)t[a]=new Uint8Array(e[a]);return t}saveHistorySnapshot(){this.historyIndex<this.history.length-1&&(this.history=this.history.slice(0,this.historyIndex+1)),this.history.push({grid:this.cloneGrid(this.grid),doors:JSON.parse(JSON.stringify(this.doors)),stairs:JSON.parse(JSON.stringify(this.stairs)),props:JSON.parse(JSON.stringify(this.props)),labels:JSON.parse(JSON.stringify(this.labels))}),this.history.length>25&&this.history.shift(),this.historyIndex=this.history.length-1}undo(){if(this.historyIndex>0){this.historyIndex--;const e=this.history[this.historyIndex];this.grid=this.cloneGrid(e.grid),this.doors=JSON.parse(JSON.stringify(e.doors)),this.stairs=JSON.parse(JSON.stringify(e.stairs)),this.props=JSON.parse(JSON.stringify(e.props)),this.labels=JSON.parse(JSON.stringify(e.labels)),m.playClick(),this.draw(),h("Desfazer (Undo)","info")}}redo(){if(this.historyIndex<this.history.length-1){this.historyIndex++;const e=this.history[this.historyIndex];this.grid=this.cloneGrid(e.grid),this.doors=JSON.parse(JSON.stringify(e.doors)),this.stairs=JSON.parse(JSON.stringify(e.stairs)),this.props=JSON.parse(JSON.stringify(e.props)),this.labels=JSON.parse(JSON.stringify(e.labels)),m.playClick(),this.draw(),h("Refazer (Redo)","info")}}init(e="mapgen-view"){this.container=document.getElementById(e),this.container&&(this.render(),this.initCanvas(),this.loadDungeonPreset("starter"))}render(){this.container.innerHTML=`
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
    `,this.bindEvents()}initCanvas(){this.canvas=document.getElementById("mapgen-canvas"),this.canvas&&(this.ctx=this.canvas.getContext("2d"),this.canvas.width=this.cols*this.cellSize,this.canvas.height=this.rows*this.cellSize,this.setupCanvasEvents(),this.draw())}setupCanvasEvents(){if(!this.canvas)return;const e=this.canvas;e.style.touchAction="none";const t=s=>{const r=e.getBoundingClientRect(),o=e.width/Math.max(r.width,1),n=e.height/Math.max(r.height,1),d=s.clientX-r.left,i=s.clientY-r.top,c=d*o,p=i*n,u=Math.floor(c/this.cellSize),x=Math.floor(p/this.cellSize);return{c:Math.max(0,Math.min(this.cols-1,u)),r:Math.max(0,Math.min(this.rows-1,x))}};e.addEventListener("pointerdown",s=>{if(s.button===1||this.activeTool==="pan"||s.shiftKey){this.isPanning=!0,this.panStartX=s.clientX,this.panStartY=s.clientY,e.setPointerCapture?.(s.pointerId);return}this.isDrawing=!0,e.setPointerCapture?.(s.pointerId);const r=t(s);this.activeTool==="box"?this.boxStart=r:this.applyTool(r.c,r.r)}),e.addEventListener("pointermove",s=>{if(this.isPanning){const o=s.clientX-this.panStartX,n=s.clientY-this.panStartY;this.offsetX+=o,this.offsetY+=n,this.panStartX=s.clientX,this.panStartY=s.clientY,this.updateCanvasTransform();return}if(!this.isDrawing){const o=document.getElementById("mapgen-coord-indicator");if(o){const n=t(s);o.textContent=`Grid: Col ${n.c+1}, Lin ${n.r+1}`}return}const r=t(s);this.activeTool==="paint"||this.activeTool==="erase"?this.applyTool(r.c,r.r):this.activeTool==="box"&&(this.draw(),this.drawBoxPreview(this.boxStart,r))});const a=s=>{if(e.hasPointerCapture?.(s.pointerId)&&e.releasePointerCapture(s.pointerId),this.isPanning&&(this.isPanning=!1),this.isDrawing){if(this.isDrawing=!1,this.activeTool==="box"&&this.boxStart){const r=t(s);this.applyBox(this.boxStart,r),this.boxStart=null}this.saveHistorySnapshot(),this.draw()}};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.parentElement?.addEventListener("wheel",s=>{s.preventDefault();const r=s.deltaY<0?1.1:.9;this.scale=Math.max(.4,Math.min(2.5,this.scale*r)),this.updateCanvasTransform()},{passive:!1})}updateCanvasTransform(){this.canvas&&(this.canvas.style.transform=`scale(${this.scale})`)}applyTool(e,t){if(!(e<0||e>=this.cols||t<0||t>=this.rows)){if(this.activeTool==="paint")this.grid[t][e]!==1&&(this.grid[t][e]=1,this.draw());else if(this.activeTool==="erase")this.grid[t][e]=0,this.doors=this.doors.filter(a=>!(a.c===e&&a.r===t)),this.stairs=this.stairs.filter(a=>!(a.c===e&&a.r===t)),this.props=this.props.filter(a=>!(a.c===e&&a.r===t)),this.labels=this.labels.filter(a=>!(a.c===e&&a.r===t)),this.draw();else if(this.activeTool==="door"){this.grid[t][e]=1;const a=this.doors.findIndex(s=>s.c===e&&s.r===t);a>=0?this.doors.splice(a,1):this.doors.push({c:e,r:t}),m.playClick(),this.draw()}else if(this.activeTool==="stairs"){this.grid[t][e]=1;const a=this.stairs.findIndex(s=>s.c===e&&s.r===t);a>=0?this.stairs.splice(a,1):this.stairs.push({c:e,r:t,dir:"down"}),m.playClick(),this.draw()}else if(this.activeTool==="chest"){this.grid[t][e]=1;const a=this.props.findIndex(s=>s.c===e&&s.r===t);a>=0?this.props.splice(a,1):this.props.push({c:e,r:t,type:"chest"}),m.playClick(),this.draw()}else if(this.activeTool==="pillar"){this.grid[t][e]=1;const a=this.props.findIndex(s=>s.c===e&&s.r===t);a>=0?this.props.splice(a,1):this.props.push({c:e,r:t,type:"pillar"}),m.playClick(),this.draw()}else if(this.activeTool==="label"){const a=this.labels.length+1,s=prompt("Digite o número ou rótulo da sala (Ex: 1, 2, Salão, Cripta):",String(a));s!==null&&s.trim()!==""&&(this.grid[t][e]=1,this.labels=this.labels.filter(r=>!(r.c===e&&r.r===t)),this.labels.push({c:e,r:t,text:s.trim()}),this.draw())}}}applyBox(e,t){const a=Math.min(e.c,t.c),s=Math.max(e.c,t.c),r=Math.min(e.r,t.r),o=Math.max(e.r,t.r);for(let n=r;n<=o;n++)for(let d=a;d<=s;d++)this.grid[n][d]=1;m.playClick(),this.draw()}drawBoxPreview(e,t){if(!this.ctx||!e||!t)return;const a=Math.min(e.c,t.c),s=Math.max(e.c,t.c),r=Math.min(e.r,t.r),o=Math.max(e.r,t.r),n=a*this.cellSize,d=r*this.cellSize,i=(s-a+1)*this.cellSize,c=(o-r+1)*this.cellSize;this.ctx.fillStyle="rgba(245, 158, 11, 0.25)",this.ctx.fillRect(n,d,i,c),this.ctx.strokeStyle="#f59e0b",this.ctx.lineWidth=2,this.ctx.setLineDash([4,4]),this.ctx.strokeRect(n,d,i,c),this.ctx.setLineDash([])}draw(){if(!this.ctx||!this.canvas)return;const e=ce[this.currentTheme]||ce.print,t=this.ctx,a=this.cellSize,s=this.canvas.width,r=this.canvas.height;t.fillStyle=e.bg,t.fillRect(0,0,s,r),t.fillStyle=e.floor;for(let o=0;o<this.rows;o++)for(let n=0;n<this.cols;n++)this.grid[o][n]===1&&t.fillRect(n*a,o*a,a,a);if(this.showGrid){t.strokeStyle=e.grid,t.lineWidth=.75,t.beginPath();for(let o=0;o<=this.cols;o++)t.moveTo(o*a,0),t.lineTo(o*a,r);for(let o=0;o<=this.rows;o++)t.moveTo(0,o*a),t.lineTo(s,o*a);t.stroke()}t.strokeStyle=e.wall,t.lineWidth=e.wallWidth,t.lineCap="round",t.lineJoin="round";for(let o=0;o<this.rows;o++)for(let n=0;n<this.cols;n++)if(this.grid[o][n]===1){const d=n*a,i=o*a,c=o>0?this.grid[o-1][n]:0,p=o<this.rows-1?this.grid[o+1][n]:0,u=n>0?this.grid[o][n-1]:0,x=n<this.cols-1?this.grid[o][n+1]:0;t.beginPath(),c||(t.moveTo(d,i),t.lineTo(d+a,i)),p||(t.moveTo(d,i+a),t.lineTo(d+a,i+a)),u||(t.moveTo(d,i),t.lineTo(d,i+a)),x||(t.moveTo(d+a,i),t.lineTo(d+a,i+a)),t.stroke()}this.stairs.forEach(o=>{const n=o.c*a,d=o.r*a;t.strokeStyle=e.wall,t.lineWidth=1.5;const i=5;for(let c=1;c<i;c++){const p=d+c*a/i;t.beginPath(),t.moveTo(n+3,p),t.lineTo(n+a-3,p),t.stroke()}t.fillStyle=e.wall,t.beginPath(),t.moveTo(n+a/2,d+4),t.lineTo(n+a/2-4,d+9),t.lineTo(n+a/2+4,d+9),t.fill()}),this.doors.forEach(o=>{const n=o.c*a,d=o.r*a;t.fillStyle=e.floor,t.fillRect(n+4,d+4,a-8,a-8),t.strokeStyle=e.wall,t.lineWidth=2.5,t.strokeRect(n+5,d+7,a-10,a-14),t.fillStyle=e.wall,t.beginPath(),t.arc(n+a/2,d+a/2,2.5,0,Math.PI*2),t.fill()}),this.props.forEach(o=>{const n=o.c*a,d=o.r*a;o.type==="pillar"?(t.fillStyle=e.wall,t.beginPath(),t.arc(n+a/2,d+a/2,a*.32,0,Math.PI*2),t.fill(),t.strokeStyle=e.floor,t.lineWidth=1.5,t.stroke()):o.type==="chest"&&(t.fillStyle=e.prop,t.fillRect(n+6,d+8,a-12,a-16),t.strokeStyle=e.wall,t.lineWidth=1.5,t.strokeRect(n+6,d+8,a-12,a-16),t.fillStyle=e.bg,t.fillRect(n+a/2-1.5,d+a/2-1.5,3,3))}),this.labels.forEach(o=>{const n=o.c*a+a/2,d=o.r*a+a/2;t.fillStyle=e.bg,t.beginPath(),t.arc(n,d,10,0,Math.PI*2),t.fill(),t.strokeStyle=e.wall,t.lineWidth=1.5,t.stroke(),t.fillStyle=e.text,t.font="bold 11px Inter, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(o.text,n,d+.5)})}loadDungeonPreset(e){if(this.grid=this.createEmptyGrid(),this.doors=[],this.stairs=[],this.props=[],this.labels=[],e==="starter")this.paintRect(4,4,10,9),this.labels.push({c:7,r:6,text:"1"}),this.stairs.push({c:4,r:6,dir:"up"}),this.paintRect(11,6,15,7),this.doors.push({c:11,r:6}),this.paintRect(16,3,24,12),this.labels.push({c:20,r:7,text:"2"}),this.props.push({c:18,r:5,type:"pillar"}),this.props.push({c:22,r:5,type:"pillar"}),this.props.push({c:18,r:10,type:"pillar"}),this.props.push({c:22,r:10,type:"pillar"}),this.paintRect(20,13,21,17),this.doors.push({c:20,r:13}),this.paintRect(17,18,25,23),this.labels.push({c:21,r:20,text:"3"}),this.doors.push({c:20,r:18}),this.props.push({c:21,r:22,type:"chest"}),this.props.push({c:18,r:19,type:"chest"}),this.paintRect(27,6,32,10),this.paintRect(25,8,26,8),this.doors.push({c:25,r:8}),this.labels.push({c:29,r:8,text:"4"}),this.props.push({c:31,r:7,type:"chest"});else if(e==="tavern")this.paintRect(5,4,18,14),this.labels.push({c:11,r:9,text:"Taverna"}),this.doors.push({c:5,r:9}),this.paintRect(19,4,26,10),this.doors.push({c:19,r:7}),this.labels.push({c:22,r:7,text:"Cozinha"}),this.stairs.push({c:25,r:5,dir:"down"}),this.paintRect(8,15,15,22),this.doors.push({c:11,r:15}),this.labels.push({c:11,r:18,text:"Quartos"});else if(e==="crypt"){this.paintRect(14,4,22,10),this.doors.push({c:18,r:4}),this.labels.push({c:18,r:7,text:"Entrada"}),this.paintRect(10,11,26,20),this.labels.push({c:18,r:15,text:"Cripta Maior"});for(let t=13;t<=18;t+=3)this.props.push({c:13,r:t,type:"pillar"}),this.props.push({c:23,r:t,type:"pillar"});this.props.push({c:18,r:19,type:"chest"})}this.saveHistorySnapshot(),this.draw()}paintRect(e,t,a,s){for(let r=t;r<=s;r++)for(let o=e;o<=a;o++)r>=0&&r<this.rows&&o>=0&&o<this.cols&&(this.grid[r][o]=1)}downloadPNG(){if(!this.canvas)return;m.playClick();const e=document.createElement("canvas"),t=2;e.width=this.canvas.width*t,e.height=this.canvas.height*t;const a=e.getContext("2d");a.scale(t,t);const s=this.ctx;this.ctx=a,this.draw(),this.ctx=s;const r=e.toDataURL("image/png"),o=document.createElement("a");o.href=r,o.download=`arcane_lore_mapa_${Date.now()}.png`,document.body.appendChild(o),o.click(),document.body.removeChild(o),h("📥 Imagem PNG em alta resolução baixada com sucesso!","success")}printMap(){if(!this.canvas)return;m.playClick();const e=this.canvas.toDataURL("image/png"),t=window.open("","_blank");if(!t){h("Por favor, permita popups para imprimir o mapa.","warning");return}t.document.write(`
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
        <img src="${e}" />
        <div class="footer">Arcane Lore &bull; Gerador Tático de Masmorras (Grade 5 pés/célula)</div>
        <script>
          window.onload = function() {
            window.print();
            window.close();
          };
        <\/script>
      </body>
      </html>
    `),t.document.close()}saveToLocalStorage(){try{const e={grid:Array.from(this.grid).map(t=>Array.from(t)),doors:this.doors,stairs:this.stairs,props:this.props,labels:this.labels,theme:this.currentTheme,timestamp:Date.now()};localStorage.setItem("ARCANE_LORE_SAVED_MAP_V1",JSON.stringify(e)),m.playClick(),h("💾 Mapa salvo com sucesso no LocalStorage!","success")}catch(e){console.error(e),h("Erro ao salvar mapa no navegador.","warning")}}loadFromLocalStorage(){try{const e=localStorage.getItem("ARCANE_LORE_SAVED_MAP_V1");if(!e){h("Nenhum mapa salvo encontrado.","info");return}const t=JSON.parse(e);if(t.grid){if(this.grid=t.grid.map(a=>new Uint8Array(a)),this.doors=t.doors||[],this.stairs=t.stairs||[],this.props=t.props||[],this.labels=t.labels||[],t.theme){this.currentTheme=t.theme;const a=document.getElementById("mapgen-select-theme");a&&(a.value=this.currentTheme)}this.saveHistorySnapshot(),this.draw(),m.playClick(),h("📂 Mapa carregado do armazenamento local!","success")}}catch(e){console.error(e),h("Erro ao carregar mapa do navegador.","warning")}}bindEvents(){if(!this.container)return;this.container.querySelectorAll("[data-tool]").forEach(x=>{x.addEventListener("click",()=>{this.activeTool=x.dataset.tool,m.playClick(),this.container.querySelectorAll("[data-tool]").forEach(g=>{g.className=g.className.replace(/bg-amber-500\/20 border-amber-500 text-amber-300/g,"bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600")}),x.className=x.className.replace(/bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600/g,"bg-amber-500/20 border-amber-500 text-amber-300")})});const e=this.container.querySelector("#mapgen-select-preset");e&&e.addEventListener("change",x=>{this.loadDungeonPreset(x.target.value)});const t=this.container.querySelector("#mapgen-select-theme");t&&t.addEventListener("change",x=>{this.currentTheme=x.target.value,this.draw()});const a=this.container.querySelector("#btn-mapgen-zoom-in");a&&a.addEventListener("click",()=>{this.scale=Math.min(2.5,this.scale*1.2),this.updateCanvasTransform()});const s=this.container.querySelector("#btn-mapgen-zoom-out");s&&s.addEventListener("click",()=>{this.scale=Math.max(.4,this.scale/1.2),this.updateCanvasTransform()});const r=this.container.querySelector("#btn-mapgen-zoom-reset");r&&r.addEventListener("click",()=>{this.scale=1,this.updateCanvasTransform()});const o=this.container.querySelector("#btn-mapgen-undo");o&&o.addEventListener("click",()=>this.undo());const n=this.container.querySelector("#btn-mapgen-redo");n&&n.addEventListener("click",()=>this.redo());const d=this.container.querySelector("#mapgen-toggle-grid");d&&d.addEventListener("change",x=>{this.showGrid=x.target.checked,this.draw()});const i=this.container.querySelector("#btn-mapgen-save-local");i&&i.addEventListener("click",()=>this.saveToLocalStorage());const c=this.container.querySelector("#btn-mapgen-load-local");c&&c.addEventListener("click",()=>this.loadFromLocalStorage());const p=this.container.querySelector("#btn-mapgen-download-png");p&&p.addEventListener("click",()=>this.downloadPNG());const u=this.container.querySelector("#btn-mapgen-print");u&&u.addEventListener("click",()=>this.printMap())}}const Ge=new Ue,O=["character","chargen","mapgen","compendium","books","vault","quests","combat","rules-guide","battle-tutorial","dice"];class Je{activeTab;isSearchOpen;constructor(){this.activeTab="character",this.isSearchOpen=!1}async init(){const e=b.getState(),t=e.settings?.activeTab;this.activeTab=O.includes(t)?t:"character",m.setMuted(!!e.settings?.soundMuted),we(document),await M.init("compendium-view"),await Oe.init("books-view"),await Ne.init("vault-view"),I.init("dice-view"),Ae.init("character-view"),Me.init("quests-view"),X.init("combat-view"),Ve.init("rules-guide-view","battle-tutorial-view"),ze.init("chargen-view"),Ge.init("mapgen-view"),ae.initModal("modal-auth","btn-user-profile"),typeof ae.initHeroPortal=="function"&&ae.initHeroPortal("hero-auth-portal"),this.setupNavigation(),this.setupMobileDock(),this.setupCommandPalette(),this.setupAudioToggle(),this.setupBackupModal(),this.setupPixDonation(),this.setupServiceWorker(),this.updateOnlineStatus(),this.switchTab(this.activeTab,!1),this.setupHashRouter(),this.handleQuerySearch()}handleQuerySearch(){const t=new URLSearchParams(window.location.search).get("q")?.trim();if(!t)return;this.switchTab("compendium",!1);const a=M;a.searchQuery=t,typeof a.setCategory=="function"&&a.setCategory("all");const s=document.getElementById("command-palette-input");s&&(s.value=t)}setupNavigation(){document.querySelectorAll(".nav-tab-btn").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.tab;a&&O.includes(a)&&(this.switchTab(a),m.playClick())})})}setupMobileDock(){const e=document.querySelectorAll(".mobile-dock-btn[data-tab]"),t=document.getElementById("mobile-modules-drawer"),a=document.getElementById("btn-open-modules-drawer"),s=document.getElementById("btn-close-modules-drawer"),r=document.querySelectorAll(".drawer-tab-btn[data-tab]"),o=()=>{t?.classList.add("hidden"),a?.setAttribute("aria-expanded","false")},n=()=>{t?.classList.remove("hidden"),a?.setAttribute("aria-expanded","true"),m.playClick()};e.forEach(d=>{d.addEventListener("click",()=>{const i=d.dataset.tab;i&&O.includes(i)&&(this.switchTab(i),o(),m.playClick())})}),r.forEach(d=>{d.addEventListener("click",()=>{const i=d.dataset.tab;i&&O.includes(i)&&(this.switchTab(i),o(),m.playClick())})}),a?.addEventListener("click",()=>{t?.classList.contains("hidden")?n():o()}),s?.addEventListener("click",o),t?.addEventListener("click",d=>{d.target===t&&o()}),window.addEventListener("keydown",d=>{d.key==="Escape"&&t&&!t.classList.contains("hidden")&&o()})}switchTab(e,t=!0){const a=O.includes(e)?e:"character";this.activeTab=a,document.querySelectorAll(".nav-tab-btn").forEach(o=>{const n=o.dataset.tab===a;o.setAttribute("aria-selected",n?"true":"false"),n?(o.classList.add("nav-tab-active","border-amber-500","text-amber-400"),o.classList.remove("border-transparent","text-slate-400")):(o.classList.remove("nav-tab-active","border-amber-500","text-amber-400"),o.classList.add("border-transparent","text-slate-400"))});const s=new Set(["character","combat","dice","compendium"]);document.querySelectorAll(".mobile-dock-btn[data-tab]").forEach(o=>{o.setAttribute("aria-selected",o.dataset.tab===a?"true":"false")});const r=document.getElementById("btn-open-modules-drawer");r&&r.setAttribute("aria-selected",s.has(a)?"false":"true"),document.querySelectorAll(".drawer-tab-btn[data-tab]").forEach(o=>{const n=o.dataset.tab===a;o.classList.toggle("border-amber-500/60",n),o.classList.toggle("bg-amber-500/15",n),o.classList.toggle("text-amber-300",n)}),O.forEach(o=>{const n=document.getElementById(`${o}-view`);n&&(o===a?n.classList.remove("hidden"):n.classList.add("hidden"))}),b.updateSettings({activeTab:a}),window.scrollTo({top:0,behavior:"smooth"})}setupHashRouter(){window.addEventListener("hashchange",()=>this.handleHashRoute()),this.handleHashRoute()}handleHashRoute(){const e=window.location.hash;if(!e)return;if(e==="#sec_grimorio_magias_srd"||e.includes("grimorio")||e.includes("magias")){this.switchTab("compendium",!1),typeof M.setCategory=="function"&&M.setCategory("spells");return}if(e==="#sec_bestiario_monstros_srd"||e.includes("bestiario")||e.includes("monstros")){this.switchTab("compendium",!1),typeof M.setCategory=="function"&&M.setCategory("monsters");return}const t=e.replace(/^#/,""),a=new URLSearchParams(t),s=a.get("tab"),r=a.get("filter"),o=["character","chargen","mapgen","compendium","books","vault","quests","combat","rules-guide","battle-tutorial","dice"];let n=null;s&&o.includes(s)?n=s:o.includes(t)&&(n=t),n&&(this.switchTab(n,!1),n==="compendium"&&r&&typeof M.setCategory=="function"&&M.setCategory(r))}setupAudioToggle(){const e=document.getElementById("btn-toggle-sound");if(!e)return;const t=s=>{e.setAttribute("aria-pressed",s?"false":"true"),e.setAttribute("aria-label",s?"Ativar efeitos sonoros":"Silenciar efeitos sonoros"),e.innerHTML=s?'<span aria-hidden="true">🔇</span><span class="hidden sm:inline">Mudo</span>':'<span aria-hidden="true">🔊</span><span class="hidden sm:inline">Áudio</span>',e.className=`min-h-11 min-w-11 px-2.5 sm:px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${s?"bg-slate-900 border-slate-700 text-slate-300":"bg-amber-950/50 border-amber-500/40 text-amber-300"}`},a=!!b.getState().settings?.soundMuted;m.setMuted(a),t(a),e.addEventListener("click",()=>{const s=!m.isMuted;m.setMuted(s),b.updateSettings({soundMuted:s}),t(s),s||m.playClick()})}setupBackupModal(){const e=document.getElementById("modal-backup"),t=document.getElementById("btn-open-backup"),a=document.getElementById("btn-close-backup"),s=document.getElementById("btn-export-json"),r=document.getElementById("input-import-json"),o=document.getElementById("btn-reset-data");t?.addEventListener("click",()=>e?.classList.remove("hidden")),a?.addEventListener("click",()=>e?.classList.add("hidden")),s?.addEventListener("click",()=>{const n=b.exportData(),d=new Blob([n],{type:"application/json"}),i=URL.createObjectURL(d),c=document.createElement("a");c.href=i,c.download=`arcane_lore_backup_${new Date().toISOString().slice(0,10)}.json`,c.click(),URL.revokeObjectURL(i),m.playQuestComplete(),h("Backup exportado com sucesso!","success")}),r?.addEventListener("change",n=>{const i=n.target?.files?.[0];if(!i)return;const c=new FileReader;c.onload=p=>{const u=p.target?.result;typeof u=="string"&&b.importData(u)&&(e?.classList.add("hidden"),location.reload())},c.readAsText(i)}),o?.addEventListener("click",()=>{confirm("ATENÇÃO: Isso apagará todas as alterações locais e restaurará a ficha e missões iniciais. Deseja continuar?")&&(b.resetToDefaults(),e?.classList.add("hidden"),location.reload())})}setupPixDonation(){const e=document.getElementById("btn-copy-pix"),t=document.getElementById("btn-copy-pix-text");if(!e)return;const a="05700690764";e.addEventListener("click",async()=>{m.playClick();try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(a);else{const s=document.createElement("input");s.value=a,document.body.appendChild(s),s.select(),document.execCommand("copy"),document.body.removeChild(s)}if(m.playQuestComplete(),h("Chave PIX copiada com sucesso! Muito obrigado pelo apoio.","success"),t){const s=t.textContent;t.textContent="✅ Chave Copiada com Sucesso!",e.classList.add("from-emerald-600","to-emerald-500","text-white"),setTimeout(()=>{t.textContent=s,e.classList.remove("from-emerald-600","to-emerald-500","text-white")},3e3)}}catch{h(`Chave PIX: ${a}`,"info")}})}setupCommandPalette(){const e=document.getElementById("modal-command-palette"),t=document.getElementById("command-palette-input"),a=document.getElementById("btn-open-palette"),s=document.getElementById("btn-open-palette-mobile"),r=()=>{e?.classList.remove("hidden"),t?.focus(),this.isSearchOpen=!0,this.searchPalette(t?.value||""),m.playClick()},o=()=>{e?.classList.add("hidden"),this.isSearchOpen=!1};a?.addEventListener("click",r),s?.addEventListener("click",r),document.getElementById("btn-close-palette")?.addEventListener("click",o),e?.addEventListener("click",n=>{n.target===e&&o()}),window.addEventListener("keydown",n=>{(n.ctrlKey||n.metaKey)&&n.key.toLowerCase()==="k"?(n.preventDefault(),this.isSearchOpen?o():r()):n.key==="Escape"&&this.isSearchOpen&&o()}),t?.addEventListener("input",n=>{const d=n.target;this.searchPalette(d?.value||"")})}searchPalette(e){const t=document.getElementById("command-palette-results");if(!t)return;const a=e.trim().toLowerCase(),s=[];(!a||"rolar d20 dados".includes(a))&&s.push({title:"Rolar d20 na Torre de Dados 3D",type:"Ação Tática",icon:"🎲",action:()=>{this.switchTab("dice"),I.rollSingleDie(20,"Comando Rápido")}}),(!a||"livros triade srd regras jogador mestre".includes(a))&&s.push({title:"Abrir Tríade de Livros D&D (SRD 5.1)",type:"Biblioteca Arcana",icon:"📚",action:()=>{this.switchTab("books")}}),(!a||"vault midias fotos musicas trilhas download".includes(a))&&s.push({title:"Abrir Vault de Mídias & Jukebox",type:"Galeria & Áudio",icon:"💎",action:()=>{this.switchTab("vault")}}),(!a||"atacar combate iniciativa alvo dano ca".includes(a))&&s.push({title:"Rastreador de Combate & Ataque vs CA",type:"Combate Tático (SRD 5.1)",icon:"⚔️",action:()=>{this.switchTab("combat")}}),(!a||"como jogar regras oficiais d&d d20 atributos".includes(a))&&s.push({title:"Como Jogar D&D: O Guia Oficial Passo a Passo",type:"Guia de Regras",icon:"📖",action:()=>{this.switchTab("rules-guide")}}),(!a||"manual batalha tutorial combate simulador".includes(a))&&s.push({title:"Manual Tático: Como Usar o Rastreador de Batalha",type:"Tutorial Tático",icon:"⚔️",action:()=>{this.switchTab("battle-tutorial")}}),(!a||"inventario equipar armadura ca escudo espada".includes(a))&&s.push({title:"Gerenciar Inventário & CA Reativa",type:"Equipamento D&D 5e",icon:"🛡️",action:()=>{this.switchTab("character")}}),(!a||"gerador fichas personagem criar d&d 5e point buy wizard".includes(a))&&s.push({title:"Gerador de Fichas D&D 5e (Passo a Passo)",type:"Criação de Personagens",icon:"🎲",action:()=>{this.switchTab("chargen")}}),(!a||"gerador mapas masmorra dungeon scrawl aventura grid desenhar".includes(a))&&s.push({title:"Gerador de Mapas de Masmorra (Estilo DungeonScrawl)",type:"Cartografia Tática",icon:"🗺️",action:()=>{this.switchTab("mapgen")}});const r=M.data;if((r?.monsters||[]).forEach(n=>{(!a||n.name.toLowerCase().includes(a)||n.type.toLowerCase().includes(a))&&s.push({title:n.name,type:`Bestiário (ND ${n.cr})`,icon:"🐉",action:()=>{this.switchTab("compendium"),M.openMonsterModal(n)}})}),(r?.spells||[]).forEach(n=>{(!a||n.name.toLowerCase().includes(a)||n.school.toLowerCase().includes(a))&&s.push({title:n.name,type:`Magia (${n.level===0?"Truque":`${n.level}º Círculo`})`,icon:"🔮",action:()=>{this.switchTab("compendium"),M.openSpellModal(n)}})}),(b.getState().quests||[]).forEach(n=>{(!a||n.title.toLowerCase().includes(a)||n.description.toLowerCase().includes(a))&&s.push({title:n.title,type:`Missão (${n.category})`,icon:"🗺️",action:()=>{this.switchTab("quests")}})}),s.length===0){t.innerHTML=`
        <div class="text-center py-8 text-slate-500 text-xs">
          Nenhum comando ou registro encontrado para "${l(e)}".
        </div>
      `;return}t.innerHTML=s.slice(0,10).map((n,d)=>`
      <div 
        data-palette-idx="${d}" 
        class="palette-item p-3 rounded-lg bg-slate-900/80 hover:bg-amber-500/20 border border-slate-800 hover:border-amber-500/50 cursor-pointer flex items-center justify-between transition-all">
        <div class="flex items-center gap-3">
          <span class="text-lg">${n.icon}</span>
          <div>
            <div class="text-xs font-bold text-slate-200">${l(n.title)}</div>
            <div class="text-[10px] text-slate-400">${l(n.type)}</div>
          </div>
        </div>
        <span class="text-[10px] text-slate-500 uppercase font-mono">Executar ↵</span>
      </div>
    `).join(""),t.querySelectorAll(".palette-item").forEach(n=>{n.addEventListener("click",()=>{const d=parseInt(n.dataset.paletteIdx||"-1",10),i=s[d];i?.action&&(i.action(),document.getElementById("modal-command-palette")?.classList.add("hidden"),this.isSearchOpen=!1)})})}setupServiceWorker(){window.addEventListener("online",()=>this.updateOnlineStatus()),window.addEventListener("offline",()=>this.updateOnlineStatus())}updateOnlineStatus(){const e=document.getElementById("offline-status-badge");e&&(navigator.onLine?(e.innerHTML=`
        <span class="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50 animate-pulse"></span>
        <span class="hidden sm:inline">Local-First (Online)</span>
      `,e.className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-950/60 text-emerald-300 border border-emerald-500/40"):(e.innerHTML=`
        <span class="w-2 h-2 rounded-full bg-amber-400"></span>
        <span>100% Offline (Cache Ativo)</span>
      `,e.className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-950/80 text-amber-300 border border-amber-500/60",h("Operando em modo 100% Offline via Cache & LocalStorage.","info")))}}document.addEventListener("DOMContentLoaded",()=>{new Je().init()});
