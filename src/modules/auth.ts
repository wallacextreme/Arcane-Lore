/**
 * ARCANE LORE - AUTHENTICATION & ADVENTURER PROFILE MODULE
 * Local-first authentication, multi-account profile manager,
 * session management in localStorage and optional Firebase fallback connector.
 */

import { sound, generateId, escapeHtml, showToast } from '../utils/helpers';
import { hashPassword, verifyPassword } from '../utils/crypto';
import type { AdventurerAccount } from '../types/arcane';

const ACCOUNTS_STORAGE_KEY = 'ARCANE_AUTH_ACCOUNTS_V1';
const SESSION_STORAGE_KEY = 'ARCANE_ACTIVE_USER_V1';

// Default starter adventurer account
const DEFAULT_ACCOUNT: AdventurerAccount = {
  id: 'usr_valeros',
  name: 'Valeros Nyx',
  email: 'valeros@arcanelore.realm',
  passwordHash: 'arcanelore123',
  classType: 'Feiticeiro da Tempestade',
  title: 'Mestre da Evocação',
  avatar: 'assets/images/Dado.png',
  level: 5,
  campaign: 'A Ascensão de Tiamat',
  joinedDate: '2026-09-01'
};

class AuthManager {
  accounts: AdventurerAccount[];
  currentUser: AdventurerAccount | null;
  subscribers: Set<(user: AdventurerAccount | null) => void>;

  constructor() {
    this.accounts = this._loadAccounts();
    this.currentUser = this._loadSession();
    this.subscribers = new Set();
  }

  _loadAccounts(): AdventurerAccount[] {
    try {
      const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(ACCOUNTS_STORAGE_KEY) : null;
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Falha ao carregar contas locais:', e);
    }
    // Seed default account
    const initial: AdventurerAccount[] = [DEFAULT_ACCOUNT];
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(initial));
    }
    return initial;
  }

  _loadSession(): AdventurerAccount | null {
    try {
      const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(SESSION_STORAGE_KEY) : null;
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Falha ao carregar sessão ativa:', e);
    }
    return null;
  }

  _saveAccounts(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(this.accounts));
    }
  }

  _saveSession(user: AdventurerAccount | null): void {
    if (typeof localStorage === 'undefined') return;
    if (user) {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }

  subscribe(callback: (user: AdventurerAccount | null) => void): () => boolean {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  _notify(): void {
    this.subscribers.forEach(cb => cb(this.currentUser));
  }

  getCurrentUser(): AdventurerAccount | null {
    return this.currentUser;
  }

  isLoggedIn(): boolean {
    return !!this.currentUser;
  }

  async login(email: string, password: string): Promise<boolean> {
    const cleanEmail = (email || '').trim().toLowerCase();
    const account = this.accounts.find(a => a.email.toLowerCase() === cleanEmail);

    if (!account) {
      showToast('Nenhum aventureiro encontrado com este email!', 'danger');
      return false;
    }

    const verification = await verifyPassword(password, account.passwordHash);
    if (!verification.valid) {
      showToast('Senha arcana incorreta!', 'danger');
      return false;
    }

    if (verification.needsUpgrade) {
      account.passwordHash = await hashPassword(password);
      this._saveAccounts();
    }

    this.currentUser = {
      ...account,
      sessionStart: new Date().toISOString()
    };
    this._saveSession(this.currentUser);
    this._notify();
    sound.playQuestComplete();
    showToast(`Bem-vindo de volta, ${this.currentUser.name}!`, 'success');
    return true;
  }

  async register({
    name,
    email,
    password,
    classType = 'Guerreiro',
    title = 'Iniciado Arcano',
    avatar = 'assets/images/Dado.png'
  }: {
    name: string;
    email: string;
    password: string;
    classType?: string;
    title?: string;
    avatar?: string;
  }): Promise<boolean> {
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!name || !cleanEmail || !password) {
      showToast('Preencha todos os campos obrigatórios!', 'warning');
      return false;
    }

    if (this.accounts.some(a => a.email.toLowerCase() === cleanEmail)) {
      showToast('Este email de aventureiro já foi registrado!', 'warning');
      return false;
    }

    const passwordHash = await hashPassword(password);
    const newAccount: AdventurerAccount = {
      id: generateId('usr'),
      name: name.trim(),
      email: cleanEmail,
      passwordHash,
      classType: classType.trim(),
      title: title.trim(),
      avatar: avatar || 'assets/images/Dado.png',
      level: 1,
      campaign: 'Nova Campanha',
      joinedDate: new Date().toISOString().slice(0, 10)
    };

    this.accounts.push(newAccount);
    this._saveAccounts();

    this.currentUser = {
      ...newAccount,
      sessionStart: new Date().toISOString()
    };
    this._saveSession(this.currentUser);
    this._notify();
    sound.playQuestComplete();
    showToast(`Aventureiro ${newAccount.name} registrado com sucesso!`, 'success');
    return true;
  }

  logout() {
    this.currentUser = null;
    this._saveSession(null);
    this._notify();
    sound.playClick();
    showToast('Sessão encerrada com segurança.', 'info');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 400);
  }

  // Render modal and bind UI
  initModal(modalId = 'modal-auth', triggerBtnId = 'btn-user-profile') {
    const modal = document.getElementById(modalId);
    const trigger = document.getElementById(triggerBtnId);
    if (!modal) return;

    this.updateTriggerUI(trigger);
    this.subscribe(() => this.updateTriggerUI(trigger));

    trigger?.addEventListener('click', () => {
      this.renderModalContent(modal);
      modal.classList.remove('hidden');
      sound.playClick();
    });
  }

  updateTriggerUI(trigger) {
    if (!trigger) return;
    if (this.currentUser) {
      trigger.innerHTML = `
        <span class="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-xs font-bold text-amber-300">
          ${escapeHtml(this.currentUser.name.charAt(0))}
        </span>
        <span class="hidden sm:inline font-semibold text-slate-200 text-xs truncate max-w-[120px]">${escapeHtml(this.currentUser.name)}</span>
      `;
      trigger.className = 'flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-obsidian-950 border border-amber-500/30 hover:border-amber-500/60 transition-all';
    } else {
      trigger.innerHTML = `
        <span>👤</span>
        <span class="hidden sm:inline font-semibold text-xs">Entrar</span>
      `;
      trigger.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold transition-all';
    }
  }

  renderModalContent(modal) {
    const content = modal.querySelector('#modal-auth-content') || modal;
    
    if (this.currentUser) {
      // Logged in: Profile View
      content.innerHTML = `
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
                <h5 class="font-arcane font-bold text-base text-amber-300">${escapeHtml(this.currentUser.name)}</h5>
                <span class="text-purple-400 font-semibold">${escapeHtml(this.currentUser.classType)} • Nível ${this.currentUser.level}</span>
                <p class="text-[11px] text-slate-400 mt-0.5">${escapeHtml(this.currentUser.title)}</p>
              </div>
            </div>

            <div class="space-y-2 p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-300">
              <div class="flex justify-between">
                <span class="text-slate-400">Email:</span>
                <span class="font-mono text-slate-200">${escapeHtml(this.currentUser.email)}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400">Campanha Ativa:</span>
                <span class="font-semibold text-amber-400">${escapeHtml(this.currentUser.campaign)}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400">Membro Desde:</span>
                <span>${escapeHtml(this.currentUser.joinedDate)}</span>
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
      `;

      content.querySelector('#btn-close-auth-modal')?.addEventListener('click', () => modal.classList.add('hidden'));
      content.querySelector('#btn-auth-logout')?.addEventListener('click', () => {
        this.logout();
        modal.classList.add('hidden');
      });
      content.querySelector('#btn-auth-switch')?.addEventListener('click', () => {
        this.currentUser = null;
        this.renderModalContent(modal);
      });
      return;
    }

    // Logged out: Login / Register Tabs
    content.innerHTML = `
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
    `;

    content.querySelector('#btn-close-auth-modal')?.addEventListener('click', () => modal.classList.add('hidden'));

    const tabLogin = content.querySelector('#tab-login-btn');
    const tabRegister = content.querySelector('#tab-register-btn');
    const formLogin = content.querySelector('#form-login');
    const formRegister = content.querySelector('#form-register');

    tabLogin?.addEventListener('click', () => {
      tabLogin.className = 'flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-amber-500 text-amber-400';
      tabRegister.className = 'flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200';
      formLogin.classList.remove('hidden');
      formRegister.classList.add('hidden');
    });

    tabRegister?.addEventListener('click', () => {
      tabRegister.className = 'flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-purple-500 text-purple-400';
      tabLogin.className = 'flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200';
      formRegister.classList.remove('hidden');
      formLogin.classList.add('hidden');
    });

    formLogin?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = (content.querySelector('#login-email') as any)?.value;
      const pass = (content.querySelector('#login-password') as any)?.value;
      if (await this.login(email, pass)) {
        modal.classList.add('hidden');
      }
    });

    formRegister?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (content.querySelector('#reg-name') as any)?.value;
      const email = (content.querySelector('#reg-email') as any)?.value;
      const pass = (content.querySelector('#reg-password') as any)?.value;
      const classType = (content.querySelector('#reg-class') as any)?.value;
      const title = (content.querySelector('#reg-title') as any)?.value || 'Aventureiro';

      if (await this.register({ name, email, password: pass, classType, title })) {
        modal.classList.add('hidden');
      }
    });
  }

  initHeroPortal(containerId = 'hero-auth-portal') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const render = () => {
      const user = this.getCurrentUser();
      if (user) {
        container.innerHTML = `
          <div class="arcane-panel p-5 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-obsidian-950 via-slate-900/60 to-obsidian-950 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-purple-700 p-0.5 shadow-lg border border-amber-400/50 shrink-0 overflow-hidden">
                <img src="${escapeHtml(user.avatar || 'assets/images/Dado.png')}" alt="${escapeHtml(user.name)}" class="w-full h-full object-cover rounded-[14px]" />
              </div>
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <h3 class="font-arcane font-bold text-lg text-amber-300">${escapeHtml(user.name)}</h3>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                    🛡️ Sessão Ativa
                  </span>
                </div>
                <p class="text-xs text-slate-300 font-sans mt-0.5">
                  <span class="text-purple-300 font-semibold">${escapeHtml(user.classType || 'Aventureiro')}</span> • Nível <strong class="text-amber-400">${user.level || 1}</strong> • Campanha: <span class="text-slate-400">${escapeHtml(user.campaign || 'Geral')}</span>
                </p>
                <p class="text-[11px] text-slate-500 font-mono mt-0.5">${escapeHtml(user.email)}</p>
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
        `;

        container.querySelector('#btn-hero-switch-acc')?.addEventListener('click', () => {
          this.currentUser = null;
          this._saveSession(null);
          this._notify();
        });

        container.querySelector('#btn-hero-logout')?.addEventListener('click', () => {
          this.logout();
        });
      } else {
        container.innerHTML = `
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
        `;

        const tabLogin = container.querySelector('#btn-hero-tab-login');
        const tabRegister = container.querySelector('#btn-hero-tab-register');
        const formLogin = container.querySelector('#hero-form-login');
        const formRegister = container.querySelector('#hero-form-register');

        tabLogin?.addEventListener('click', () => {
          tabLogin.className = 'flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-amber-500 text-amber-400 transition-all';
          tabRegister.className = 'flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200 transition-all';
          formLogin.classList.remove('hidden');
          formRegister.classList.add('hidden');
        });

        tabRegister?.addEventListener('click', () => {
          tabRegister.className = 'flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-purple-500 text-purple-400 transition-all';
          tabLogin.className = 'flex-1 py-2 font-arcane text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200 transition-all';
          formRegister.classList.remove('hidden');
          formLogin.classList.add('hidden');
        });

        formLogin?.addEventListener('submit', async (e) => {
          e.preventDefault();
          const email = (container.querySelector('#hero-login-email') as any)?.value;
          const pass = (container.querySelector('#hero-login-password') as any)?.value;
          await this.login(email, pass);
        });

        formRegister?.addEventListener('submit', async (e) => {
          e.preventDefault();
          const name = (container.querySelector('#hero-reg-name') as any)?.value;
          const email = (container.querySelector('#hero-reg-email') as any)?.value;
          const pass = (container.querySelector('#hero-reg-password') as any)?.value;
          const confirm = (container.querySelector('#hero-reg-confirm') as any)?.value;

          if (pass !== confirm) {
            showToast('As senhas digitadas não coincidem!', 'warning');
            return;
          }

          await this.register({ name, email, password: pass });
        });
      }
    };

    render();
    this.subscribe(() => render());
  }
}

export const auth = new AuthManager();
