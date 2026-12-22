# PLANO DE MELHORIA E CONTROLE DE QUALIDADE 10/10 — ARCANE LORE: CODEX & QUEST NEXUS

| Campo de Controle Documental | Informação |
| :--- | :--- |
| **Código do Documento** | `POP-QA-ARCANE-001` |
| **Título** | Plano Mestre de Modernização Arquitetural, SEO, Schema.org, Mobile-First & Controle de Qualidade 10/10 Padrão Ouro |
| **Versão** | `2.0.0` |
| **Data de Vigência** | `22/12/2026` |
| **Produto** | **Arcane Lore: Codex & Quest Nexus** (`https://wallacextreme.github.io/Arcane-Lore/`) |
| **Stack Oficial** | **Bun + Vite MPA + TypeScript + Tailwind CSS v4 + Three.js + Lucide + Workbox PWA** (**ZERO React**) |
| **Padrões de Qualidade** | **Impeccable v4.8** • **WCAG 2.1 AA** • **Schema.org JSON-LD `@graph`** • **Microsoft Playwright E2E** • **Bun Test** |
| **Responsável Técnico** | Wallace de Paulo Soares (`github.com/wallacextreme`) |

---

## 1. Objetivo e Escopo
Elevar o **Arcane Lore: Codex & Quest Nexus** ao padrão **10/10 Padrão Ouro** alinhado às melhores práticas consolidadas no `Workspace 2026` (`AZ-PLAYBOOK`, `az-command`, `Lâmpadas Automotivas OSRAM`, `CROWN OF ASHES VOXEL TACTICS`, `WinPulse Sentinel`), garantindo:
1. **Performance extrema sem React:** Build estático multi-página com **Bun**, **Vite** e **TypeScript**, isolando `three` (`three-vendor`) em chunk assíncrono sob demanda.
2. **Design System & Ergonomia Mobile-First (`320px`–`1440px`):** Governado pelos contratos **Impeccable** (`PRODUCT.md`, `DESIGN.md`), tipografia 100% self-hosted offline e ícones vetoriais **Lucide**.
3. **SEO Técnico & Schema.org JSON-LD 10/10:** URLs canônicas distintas, Open Graph/Twitter com banner `1200x630`, `robots.txt`, `sitemap.xml` e `@graph` estruturado sem dados falsos.
4. **Controle de Qualidade Automatizado (Zero Regressão):** Gates obrigatórios de `tsc --noEmit`, `bun test`, `vite build` + Workbox PWA e **Microsoft Playwright** em `mobile-first` e `desktop-hd`.

---

## 2. Diagnóstico Comparativo (Antes vs. Depois)

| Dimensão | v1.0 (Legado) | v2.0 (Padrão Ouro 10/10) |
| :--- | :--- | :--- |
| **Runtime / Bundler** | HTML/JS estático sem build nem tree-shaking | **Bun 1.3 + Vite 6 MPA** (`index.html` + `app.html`) |
| **Framework UI** | Vanilla JS com sufixos manuais `?v=5`/`?v=6` | **TypeScript + Vanilla Modular (ZERO React)** |
| **CSS & Fontes** | Runtime `cdn.tailwindcss.com` + 1.100 linhas inline + Google Fonts CDN | **Tailwind CSS v4** (`@tailwindcss/vite`, compilado) + `@fontsource` offline (`Cinzel`, `Plus Jakarta Sans Variable`, `JetBrains Mono Variable`) |
| **3D / WebGL** | Canvas 2D simples de partículas | **Three.js (`three-vendor` lazy chunk)**: Artefato D20 no Hero + Dados poliédricos reais (`d4`–`d100`) com física angular |
| **Ícones** | Emojis Unicode em navegação e botões | **Lucide SVG** (`stroke-width="1.75"`, `aria-hidden="true"`) |
| **SEO / Schema** | Canonical duplicada, `og:image` relativa, sem `robots.txt`/`sitemap.xml`, `AggregateRating` fictício | Canonical por página, `og-banner.jpg` (`1200x630`), `robots.txt`, `sitemap.xml`, `@graph` (`WebSite` + `SearchAction`, `SoftwareApplication`, `FAQPage` 1:1, `BreadcrumbList`) |
| **Mobile-First** | Grid bestiário `repeat(5, 1fr)` fixo, form espremido em 320px, sem busca/dock mobile | Grids fluidos `2 -> 3 -> 5` e `1 -> 2`, busca mobile `#btn-open-palette-mobile`, `#mobile-bottom-dock` (`56px`, `pb-safe-nav`), Pointer Events no `mapgen` |
| **Imagens & PWA** | `Abyss.jpg` (1.44 MB), `hero_combat.jpg` (957 KB), `Dado.png` 299x168 no manifest, SW manual | JPEGs otimizados (`151 KB`, `180 KB`, `188 KB`), ícones quadrados (`192`, `512`, `maskable 512`, `apple-touch-icon 180`), Workbox `vite-plugin-pwa` com `CacheFirst` para imagens |
| **Segurança Local-First** | Senhas armazenadas em texto puro | **Web Crypto API SHA-256** (`src/utils/crypto.ts`) com migração transparente de contas legadas |
| **Controle de Qualidade** | Sem testes automatizados | **12 testes unitários (`bun test`)** + **Suíte Playwright E2E** (`320px`–`1440px`, SEO, WebGL, Console/Network 0 erros) |

---

## 3. Arquitetura de Pastas (v2.0)

```text
Arcane-Lore-main/
├── .agents/skills/impeccable/   # Metodologia de design e craft floor v4.8
├── docs/                        # Manual POP/QA 10/10
├── public/
│   ├── assets/images/           # 145 ilustrações otimizadas (CacheFirst SW)
│   ├── data/                    # 6 datasets SRD 5.1 (134 monstros, 108 magias)
│   ├── apple-touch-icon.png     # 180x180
│   ├── og-banner.jpg            # 1200x630 (Open Graph / Twitter / WhatsApp)
│   ├── pwa-192x192.png          # 192x192
│   ├── pwa-512x512.png          # 512x512
│   ├── pwa-maskable-512x512.png # 512x512 (safe zone 20%)
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   ├── optimize-assets.ps1      # Otimização JPEG + geração de ícones PWA/OG
│   └── srd-generators/          # Scripts Python geradores SRD
├── src/
│   ├── modules/                 # 13 módulos D&D 5e (TS, Zero React)
│   ├── styles/main.css          # Tailwind v4 + tokens Impeccable + fontes locais
│   ├── three/                   # Cenas WebGL Three.js carregadas sob demanda
│   │   ├── arcane-hero-scene.ts
│   │   └── dice-3d-renderer.ts
│   ├── types/arcane.ts          # Contratos TypeScript de domínio
│   ├── utils/
│   │   ├── crypto.ts            # SHA-256 + compatibilidade legada
│   │   ├── helpers.ts           # Matemática D&D 5e + Web Audio synth
│   │   └── icons.ts             # Hidratação Lucide SVG
│   ├── app.ts                   # Orquestrador do Simulador Tático
│   ├── landing.ts               # Controlador da Landing Page
│   └── store.ts                 # Store reativo Local-First
├── tests/
│   ├── unit/dnd-engine.test.ts  # Testes unitários via Bun Test
│   └── e2e/gold-standard-qa.spec.ts # E2E Microsoft Playwright
├── DESIGN.md
├── PRODUCT.md
├── index.html                   # Landing Page (SEO + D20 3D + Portal Auth)
├── app.html                     # Simulador Tático (HUD + Bottom Dock Mobile)
├── playwright.config.ts
├── tsconfig.json
└── vite.config.ts
```

---

## 4. Portões Obrigatórios de Qualidade (Quality Gates `qa:gold`)

| Gate | Comando | Critério de Aprovação (10/10) |
| :--- | :--- | :--- |
| **G1 — Tipagem** | `bun run typecheck` | Código de saída `0`, **0 erros TypeScript**. |
| **G2 — Unitários** | `bun test tests/unit` | **100% PASS** em matemática D&D 5e, cálculo canônico de CA, dano composto, afinidades, vantagem/desvantagem e hashing SHA-256. |
| **G3 — Build & PWA** | `bunx vite build` | Build MPA limpo, `three-vendor` isolado em chunk assíncrono, `dist/manifest.webmanifest` e `dist/sw.js` gerados sem erro Workbox. |
| **G4 — E2E & Mobile-First** | `bun run test:e2e` | **0 erros de console/runtime/HTTP 4xx–5xx**, zero `cdn.tailwindcss.com`, `scrollWidth <= innerWidth` em `320px/375px/768px/1024px/1440px`, touch targets `>= 44px`, Schema.org JSON-LD válido e jornada completa D&D 5e (Cadastro → Compêndio → Dados 3D → Mapas → Deep-link `?q=`). |
| **G5 — Segurança & Privacidade** | Auditoria local | Sem chaves/segredos em código, sem telemetria de terceiros, senhas com hash SHA-256, compatibilidade LGPD 100% Local-First. |

### Registro de Execução Final (22/12/2026)
- `bun run typecheck`: **PASS** (0 erros).
- `bun test tests/unit`: **12 pass, 0 fail** (37 assertions, 89 ms).
- `bunx vite build`: **PASS** em 3.79 s (48 entries em precache Workbox; `createHandlerBoundToURL: False`, `ignoreURLParametersMatching: True`).
- `bun run test:e2e` (Microsoft Playwright): **6 passed (2.0 m)** — `mobile-first` (`320px`/`375px` touch) e `desktop-hd` (`1440x900`).
- **Correção capturada pelo QA:** Configuração MPA no `vite-plugin-pwa` (`navigateFallback: null` e `ignoreURLParametersMatching: [/.*/]`), eliminando o fallback SPA que servia `index.html` ao navegar para `/app.html?q=Tarrasque` após ativação do Service Worker.

---

## 5. Roadmap Evolutivo (Fase 2 — Além do 10/10)
1. **Persistência IndexedDB com Dexie.js:** Migrar `localStorage` para `IndexedDB` (como no `AZ-PLAYBOOK` e `az-command`) para suportar dezenas de campanhas, mapas em alta resolução e históricos ilimitados.
2. **Multiplayer Local / LAN WebRTC P2P:** Sincronizar rolagens da Torre de Dados 3D e fila de iniciativa entre Mestre e Jogadores sem servidor central.
3. **Exportação de Ficha PDF Oficial & Impressão A4:** Gerar fichas formatadas prontas para mesa presencial.
4. **Empacotamento Desktop Tauri v2:** Publicar executável nativo ultraleve Windows/Linux/macOS seguindo o padrão do catálogo `Lâmpadas Automotivas OSRAM` e `FiscalFlow`.
5. **Endurecimento Estrito Completo:** Eliminar gradualmente `noImplicitAny: false` / `strictNullChecks: false` nos módulos legados migrados e integrar checagem automática via GitHub Actions CI (`bun run qa:gold`).
