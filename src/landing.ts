/**
 * Arcane Lore — Landing Page Controller (Vanilla TypeScript, Zero React)
 * Handles Local-First auth portal with SHA-256 hashing, 12 canonical classes,
 * mobile navigation drawer, PIX copy action, Legal/LGPD modal, Lucide SVG icons,
 * and lazy-loaded Three.js D20 artifact scene.
 */
import { hashPassword, verifyPassword } from './utils/crypto';
import { escapeHtml, sound } from './utils/helpers';
import { hydrateArcaneIcons, iconMarkup } from './utils/icons';
import type { AdventurerAccount } from './types/arcane';

const ACCOUNTS_KEY = 'ARCANE_AUTH_ACCOUNTS_V1';
const SESSION_KEY = 'ARCANE_ACTIVE_USER_V1';
const PIX_KEY = '05700690764';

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
  joinedDate: '2026-09-01',
};

const CLASS_ICON_NAME: Record<string, string> = {
  'Bárbaro': 'axe',
  Bardo: 'music',
  'Clérigo': 'cross',
  Druida: 'leaf',
  Guerreiro: 'swords',
  Monge: 'flame',
  Paladino: 'shield',
  Patrulheiro: 'crosshair',
  Ladino: 'compass',
  Feiticeiro: 'zap',
  Bruxo: 'eye',
  Mago: 'book-open',
};

function getStoredAccounts(): AdventurerAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as AdventurerAccount[];
      }
    }
  } catch {
    // ignore storage errors
  }
  const seed = [DEFAULT_ACCOUNT];
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(seed));
  } catch {
    // ignore storage errors
  }
  return seed;
}

function saveAccounts(accounts: AdventurerAccount[]): void {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function getActiveSession(): AdventurerAccount | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AdventurerAccount) : null;
  } catch {
    return null;
  }
}

function setActiveSession(user: AdventurerAccount | null): void {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
  updateAuthUI();
}

function showInlineAlert(elId: string, message: string, type: 'danger' | 'success'): void {
  const box = document.getElementById(elId);
  if (!box) return;
  box.textContent = message;
  box.setAttribute('role', type === 'danger' ? 'alert' : 'status');
  box.className =
    type === 'danger'
      ? 'mb-4 rounded-xl border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm font-semibold text-red-200'
      : 'mb-4 rounded-xl border border-emerald-500/40 bg-emerald-950/50 px-4 py-3 text-sm font-semibold text-emerald-200';
  box.classList.remove('hidden');
}

function hideInlineAlert(elId: string): void {
  const box = document.getElementById(elId);
  if (box) box.classList.add('hidden');
}

function switchPortalTab(tab: 'register' | 'login', playSnd = true): void {
  if (playSnd) sound.playClick();
  const tabReg = document.getElementById('tab-btn-register');
  const tabLog = document.getElementById('tab-btn-login');
  const formReg = document.getElementById('form-register');
  const formLog = document.getElementById('form-login');
  hideInlineAlert('portal-alert');

  const isReg = tab === 'register';
  tabReg?.classList.toggle('active', isReg);
  tabReg?.setAttribute('aria-selected', String(isReg));
  tabLog?.classList.toggle('active', !isReg);
  tabLog?.setAttribute('aria-selected', String(!isReg));
  formReg?.classList.toggle('hidden', !isReg);
  formLog?.classList.toggle('hidden', isReg);
}

function switchModalTab(tab: 'register' | 'login', playSnd = true): void {
  if (playSnd) sound.playClick();
  const tabReg = document.getElementById('modal-tab-reg');
  const tabLog = document.getElementById('modal-tab-log');
  const formReg = document.getElementById('modal-form-register');
  const formLog = document.getElementById('modal-form-login');
  hideInlineAlert('modal-alert');

  const isReg = tab === 'register';
  tabReg?.classList.toggle('active', isReg);
  tabReg?.setAttribute('aria-selected', String(isReg));
  tabLog?.classList.toggle('active', !isReg);
  tabLog?.setAttribute('aria-selected', String(!isReg));
  formReg?.classList.toggle('hidden', !isReg);
  formLog?.classList.toggle('hidden', isReg);
}

function openAuthModal(mode: 'register' | 'login' = 'register'): void {
  sound.playClick();
  const modal = document.getElementById('auth-modal');
  modal?.classList.remove('hidden');
  modal?.classList.add('flex');
  switchModalTab(mode, false);
  const firstInput =
    mode === 'register'
      ? document.getElementById('modal-reg-name')
      : document.getElementById('modal-log-email');
  firstInput?.focus();
}

function closeAuthModal(): void {
  const modal = document.getElementById('auth-modal');
  modal?.classList.add('hidden');
  modal?.classList.remove('flex');
}

function openLegalModal(tab: 'termos' | 'privacidade' | 'licenca' = 'termos'): void {
  sound.playClick();
  const modal = document.getElementById('legal-modal');
  modal?.classList.remove('hidden');
  modal?.classList.add('flex');
  document.querySelectorAll<HTMLButtonElement>('[data-legal-tab]').forEach((btn) => {
    const active = btn.dataset.legalTab === tab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll<HTMLElement>('[data-legal-panel]').forEach((panel) => {
    panel.classList.toggle('hidden', panel.dataset.legalPanel !== tab);
  });
}

function closeLegalModal(): void {
  const modal = document.getElementById('legal-modal');
  modal?.classList.add('hidden');
  modal?.classList.remove('flex');
}

function updateAuthUI(): void {
  const user = getActiveSession();
  const navAuth = document.getElementById('nav-auth-container');
  const mobileAuth = document.getElementById('mobile-nav-auth');
  const heroCta = document.getElementById('hero-primary-cta') as HTMLAnchorElement | null;
  const portalTabs = document.getElementById('portal-tabs');
  const formReg = document.getElementById('form-register');
  const formLog = document.getElementById('form-login');
  const dossier = document.getElementById('portal-dossier');

  if (user) {
    const iconName = CLASS_ICON_NAME[user.classType] || 'shield';
    if (navAuth) {
      navAuth.innerHTML = `
        <div class="flex items-center gap-2">
          <span class="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-300 max-w-[140px]">
            ${iconMarkup(iconName, 'w-3.5 h-3.5 shrink-0')}
            <span class="truncate">${escapeHtml(user.name)}</span>
          </span>
          <a href="app.html" class="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-amber-500 px-4 text-xs font-extrabold text-obsidian-950 transition-colors hover:bg-amber-400 whitespace-nowrap">
            ${iconMarkup('dices', 'w-4 h-4 shrink-0')}
            <span>Simulador</span>
          </a>
          <button type="button" data-action="logout" aria-label="Encerrar sessão" title="Encerrar sessão" class="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-red-500/30 bg-red-950/40 text-red-300 transition-colors hover:bg-red-900/60">
            ${iconMarkup('log-out', 'w-4 h-4')}
          </button>
        </div>
      `;
      hydrateArcaneIcons(navAuth);
    }

    if (mobileAuth) {
      mobileAuth.innerHTML = `
        <a href="app.html" class="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 text-sm font-extrabold text-obsidian-950">
          ${iconMarkup('dices', 'w-4 h-4')}
          <span>Abrir Simulador (${escapeHtml(user.name)})</span>
        </a>
        <button type="button" data-action="logout" class="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-950/40 px-4 text-sm font-semibold text-red-200">
          ${iconMarkup('log-out', 'w-4 h-4')}
          <span>Encerrar Sessão</span>
        </button>
      `;
      hydrateArcaneIcons(mobileAuth);
    }

    if (heroCta) {
      heroCta.href = 'app.html';
      heroCta.innerHTML = `${iconMarkup('dices', 'w-5 h-5')}<span>Abrir Simulador (${escapeHtml(user.name)})</span>`;
      hydrateArcaneIcons(heroCta);
    }

    portalTabs?.classList.add('hidden');
    formReg?.classList.add('hidden');
    formLog?.classList.add('hidden');
    if (dossier) {
      dossier.classList.remove('hidden');
      const dName = document.getElementById('dossier-name');
      const dSub = document.getElementById('dossier-subtitle');
      const dIcon = document.getElementById('dossier-icon');
      if (dName) dName.textContent = user.name;
      if (dSub) {
        dSub.textContent = `${user.classType || 'Aventureiro'} • Sessão Local Ativa • Nível ${user.level || 1}`;
      }
      if (dIcon) {
        dIcon.innerHTML = iconMarkup(iconName, 'w-8 h-8 text-amber-300');
        hydrateArcaneIcons(dIcon);
      }
    }
  } else {
    if (navAuth) {
      navAuth.innerHTML = `
        <button type="button" data-open-auth="login" class="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-700 bg-obsidian-800/90 px-3.5 text-xs font-semibold text-slate-200 transition-colors hover:border-amber-500/50 hover:text-amber-300 whitespace-nowrap">
          ${iconMarkup('user', 'w-4 h-4')}
          <span>Entrar</span>
        </button>
        <button type="button" data-open-auth="register" class="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-amber-500 px-4 text-xs font-extrabold text-obsidian-950 transition-colors hover:bg-amber-400 whitespace-nowrap">
          ${iconMarkup('swords', 'w-4 h-4')}
          <span>Criar Ficha Grátis</span>
        </button>
      `;
      hydrateArcaneIcons(navAuth);
    }

    if (mobileAuth) {
      mobileAuth.innerHTML = `
        <button type="button" data-open-auth="login" class="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-obsidian-800 px-4 text-sm font-semibold text-slate-200">
          ${iconMarkup('user', 'w-4 h-4')}
          <span>Entrar</span>
        </button>
        <button type="button" data-open-auth="register" class="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 text-sm font-extrabold text-obsidian-950">
          ${iconMarkup('swords', 'w-4 h-4')}
          <span>Criar Ficha Grátis</span>
        </button>
      `;
      hydrateArcaneIcons(mobileAuth);
    }

    if (heroCta) {
      heroCta.href = '#cadastro';
      heroCta.innerHTML = `${iconMarkup('dices', 'w-5 h-5')}<span>Iniciar Criador de Fichas</span>`;
      hydrateArcaneIcons(heroCta);
    }

    portalTabs?.classList.remove('hidden');
    dossier?.classList.add('hidden');
    switchPortalTab('register', false);
  }
}

async function handleRegister(
  name: string,
  email: string,
  password: string,
  classType: string,
  alertId: string
): Promise<void> {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();

  if (!cleanName || !cleanEmail || !password) {
    showInlineAlert(alertId, 'Preencha todos os campos do seu aventureiro.', 'danger');
    return;
  }
  if (password.length < 4) {
    showInlineAlert(alertId, 'A senha deve conter no mínimo 4 caracteres.', 'danger');
    return;
  }

  const accounts = getStoredAccounts();
  if (accounts.some((a) => a.email.toLowerCase() === cleanEmail)) {
    showInlineAlert(
      alertId,
      'Este email já está cadastrado. Alterne para a aba "Entrar".',
      'danger'
    );
    return;
  }

  const passwordHash = await hashPassword(password);
  const newAccount: AdventurerAccount = {
    id: `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    name: cleanName,
    email: cleanEmail,
    passwordHash,
    classType,
    title: `Iniciado ${classType}`,
    avatar: 'assets/images/Dado.png',
    level: 1,
    campaign: 'Aventuras em Faerûn',
    joinedDate: new Date().toISOString().slice(0, 10),
    sessionStart: new Date().toISOString(),
  };

  accounts.push(newAccount);
  saveAccounts(accounts);
  setActiveSession(newAccount);

  sound.playQuestComplete();
  showInlineAlert(alertId, `Pacto selado, ${cleanName}! Abrindo o simulador...`, 'success');
  window.setTimeout(() => {
    window.location.href = 'app.html#tab=character';
  }, 550);
}

async function handleLogin(email: string, password: string, alertId: string): Promise<void> {
  const cleanEmail = email.trim().toLowerCase();
  const accounts = getStoredAccounts();
  const account = accounts.find((a) => a.email.toLowerCase() === cleanEmail);

  if (!account) {
    showInlineAlert(alertId, 'Nenhum aventureiro encontrado com este email.', 'danger');
    return;
  }

  const result = await verifyPassword(password, account.passwordHash);
  if (!result.valid) {
    showInlineAlert(alertId, 'Senha incorreta. Confira seus dados e tente novamente.', 'danger');
    return;
  }

  if (result.needsUpgrade) {
    account.passwordHash = await hashPassword(password);
    saveAccounts(accounts);
  }

  const session: AdventurerAccount = {
    ...account,
    sessionStart: new Date().toISOString(),
  };
  setActiveSession(session);

  sound.playQuestComplete();
  showInlineAlert(alertId, `Bem-vindo de volta, ${account.name}! Abrindo o simulador...`, 'success');
  window.setTimeout(() => {
    window.location.href = 'app.html#tab=character';
  }, 500);
}

function setupPixCopy(): void {
  const btn = document.getElementById('btn-copy-pix');
  const textEl = document.getElementById('btn-copy-pix-text');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    sound.playClick();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PIX_KEY);
      } else {
        const tmp = document.createElement('input');
        tmp.value = PIX_KEY;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      sound.playQuestComplete();
      if (textEl) {
        const prev = textEl.textContent || 'Copiar Chave PIX';
        textEl.textContent = 'Chave PIX copiada!';
        window.setTimeout(() => {
          textEl.textContent = prev;
        }, 2600);
      }
    } catch {
      if (textEl) textEl.textContent = PIX_KEY;
    }
  });
}

function setupMobileMenu(): void {
  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggle || !drawer) return;

  const setOpen = (open: boolean) => {
    drawer.classList.toggle('hidden', !open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
  };

  toggle.addEventListener('click', () => {
    const isHidden = drawer.classList.contains('hidden');
    setOpen(isHidden);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.classList.contains('hidden')) {
      setOpen(false);
    }
  });
}

function bootstrapLanding(): void {
  hydrateArcaneIcons(document);
  updateAuthUI();
  setupMobileMenu();
  setupPixCopy();

  // Check ?auth=required redirect banner
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('auth') === 'required') {
    const banner = document.getElementById('top-auth-banner');
    banner?.classList.remove('hidden');
    document.getElementById('cadastro')?.scrollIntoView({ behavior: 'smooth' });
    try {
      window.history.replaceState({}, document.title, `${window.location.pathname}#cadastro`);
    } catch {
      // ignore history restrictions
    }
  }

  // Class selector buttons
  const classInput = document.getElementById('reg-selected-class') as HTMLInputElement | null;
  document.querySelectorAll<HTMLButtonElement>('#class-selector .class-card-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playClick();
      document.querySelectorAll<HTMLButtonElement>('#class-selector .class-card-opt').forEach((b) => {
        b.classList.remove('selected');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('selected');
      btn.setAttribute('aria-pressed', 'true');
      if (classInput && btn.dataset.class) {
        classInput.value = btn.dataset.class;
      }
    });
  });

  // Portal & Modal tab switches
  document.getElementById('tab-btn-register')?.addEventListener('click', () => switchPortalTab('register'));
  document.getElementById('tab-btn-login')?.addEventListener('click', () => switchPortalTab('login'));
  document.getElementById('modal-tab-reg')?.addEventListener('click', () => switchModalTab('register'));
  document.getElementById('modal-tab-log')?.addEventListener('click', () => switchModalTab('login'));

  // Form submissions
  document.getElementById('form-register')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = (document.getElementById('reg-name') as HTMLInputElement)?.value || '';
    const email = (document.getElementById('reg-email') as HTMLInputElement)?.value || '';
    const pass = (document.getElementById('reg-password') as HTMLInputElement)?.value || '';
    const classType = classInput?.value || 'Guerreiro';
    await handleRegister(name, email, pass, classType, 'portal-alert');
  });

  document.getElementById('form-login')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = (document.getElementById('login-email') as HTMLInputElement)?.value || '';
    const pass = (document.getElementById('login-password') as HTMLInputElement)?.value || '';
    await handleLogin(email, pass, 'portal-alert');
  });

  document.getElementById('modal-form-register')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = (document.getElementById('modal-reg-name') as HTMLInputElement)?.value || '';
    const email = (document.getElementById('modal-reg-email') as HTMLInputElement)?.value || '';
    const pass = (document.getElementById('modal-reg-password') as HTMLInputElement)?.value || '';
    const classType = (document.getElementById('modal-reg-class') as HTMLSelectElement)?.value || 'Guerreiro';
    await handleRegister(name, email, pass, classType, 'modal-alert');
  });

  document.getElementById('modal-form-login')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = (document.getElementById('modal-log-email') as HTMLInputElement)?.value || '';
    const pass = (document.getElementById('modal-log-password') as HTMLInputElement)?.value || '';
    await handleLogin(email, pass, 'modal-alert');
  });

  // Delegated clicks for dynamic auth/logout/legal/gate controls
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    const authTrigger = target.closest<HTMLElement>('[data-open-auth]');
    if (authTrigger) {
      e.preventDefault();
      document.getElementById('mobile-nav-drawer')?.classList.add('hidden');
      document.getElementById('nav-toggle')?.setAttribute('aria-expanded', 'false');
      const mode = authTrigger.dataset.openAuth === 'login' ? 'login' : 'register';
      openAuthModal(mode);
      return;
    }

    if (target.closest('[data-action="logout"]')) {
      e.preventDefault();
      sound.playClick();
      setActiveSession(null);
      showInlineAlert('portal-alert', 'Sessão encerrada com sucesso. Até breve, aventureiro!', 'success');
      return;
    }

    const legalTrigger = target.closest<HTMLElement>('[data-open-legal]');
    if (legalTrigger) {
      e.preventDefault();
      const tab = (legalTrigger.dataset.openLegal as 'termos' | 'privacidade' | 'licenca') || 'termos';
      openLegalModal(tab);
      return;
    }

    const legalTab = target.closest<HTMLElement>('[data-legal-tab]');
    if (legalTab) {
      const tab = (legalTab.dataset.legalTab as 'termos' | 'privacidade' | 'licenca') || 'termos';
      openLegalModal(tab);
      return;
    }

    const gateLink = target.closest('.auth-gate-link');
    if (gateLink && !getActiveSession()) {
      e.preventDefault();
      openAuthModal('register');
    }
  });

  // Modal close handlers
  document.getElementById('btn-close-auth-modal')?.addEventListener('click', closeAuthModal);
  document.getElementById('auth-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeAuthModal();
  });

  document.getElementById('btn-close-legal-modal')?.addEventListener('click', closeLegalModal);
  document.getElementById('legal-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeLegalModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAuthModal();
      closeLegalModal();
    }
  });

  // Navbar scroll styling
  const navbar = document.getElementById('navbar');
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking && navbar) {
        window.requestAnimationFrame(() => {
          navbar.classList.toggle('bg-obsidian-950/95', window.scrollY > 24);
          navbar.classList.toggle('border-amber-500/20', window.scrollY > 24);
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  // Lazy-load Three.js Hero D20 Artifact after first paint
  const hero3dContainer = document.getElementById('hero-3d-canvas-wrap');
  if (hero3dContainer) {
    window.requestAnimationFrame(() => {
      import('./three/arcane-hero-scene')
        .then(({ initArcaneHeroScene }) => {
          initArcaneHeroScene(hero3dContainer);
        })
        .catch(() => {
          // Graceful fallback: hero artwork remains visible
        });
    });
  }
}

document.addEventListener('DOMContentLoaded', bootstrapLanding);
