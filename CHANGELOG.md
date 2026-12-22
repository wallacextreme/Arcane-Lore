# Changelog

Todas as mudanças notáveis do **Arcane Lore: Codex & Quest Nexus** são documentadas neste arquivo seguindo o padrão [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [2.0.0] - 2026-12-22

### Added
- **Nova stack de alta performance (Zero React):** Bun, Vite 6 MPA (`index.html` + `app.html`), TypeScript modular e Tailwind CSS v4 compilado (`@tailwindcss/vite`).
- **Cenas 3D WebGL em Three.js (`three-vendor` lazy chunk):**
  - Artefato D20 obsidiana/ouro interativo no Hero (`src/three/arcane-hero-scene.ts`) com `IntersectionObserver`, pausa em aba oculta e respeito a `prefers-reduced-motion`.
  - Torre de Dados 3D com malhas poliédricas reais (`d4`, `d6`, `d8`, `d10`, `d12`, `d20`, `d100`) e iluminação reativa para Acertos Críticos (20) e Falhas Críticas (1) (`src/three/dice-3d-renderer.ts`).
- **Design System Impeccable v4.8:** `PRODUCT.md`, `DESIGN.md`, ícones vetoriais **Lucide** (`src/utils/icons.ts`), fontes 100% self-hosted offline (`Cinzel`, `Plus Jakarta Sans Variable`, `JetBrains Mono Variable`) e suporte WCAG 2.1 AA.
- **Mobile-First real (`320px`–`1440px`):** barra inferior tática `#mobile-bottom-dock` (`56px`, `pb-safe-nav`), bottom-sheet `#mobile-modules-drawer` com todos os 11 módulos, busca mobile `#btn-open-palette-mobile` e Pointer Events touch-ready no Gerador de Mapas (`mapgen`).
- **SEO Técnico & Schema.org JSON-LD `@graph`:** URLs canônicas distintas apontando para `https://wallacextreme.github.io/Arcane-Lore/`, `robots.txt`, `sitemap.xml`, `og-banner.jpg` (`1200x630`), ícones PWA quadrados (`192x192`, `512x512`, `maskable 512x512`, `apple-touch-icon 180x180`) e `@graph` com `WebSite` + `SearchAction`, `SoftwareApplication`, `FAQPage` 1:1 e `BreadcrumbList`.
- **Suíte de Controle de Qualidade 10/10 (`qa:gold`):** 12 testes unitários em **Bun Test** (`tests/unit/dnd-engine.test.ts`), 6 testes E2E em **Microsoft Playwright** (`tests/e2e/gold-standard-qa.spec.ts`), workflow CI (`.github/workflows/ci.yml`) e plano técnico `POP-QA-ARCANE-001` (`docs/PLANO_MELHORIA_E_CONTROLE_QUALIDADE_10_10.md`).
- **GitHub Pages Ready:** `public/.nojekyll` e suporte ao deep-link de busca `?q=`.

### Changed
- Otimizadas as imagens principais (`Abyss.jpg` 1.44 MB → 151.6 KB, `hero_combat.jpg` 957 KB → 180.2 KB, `Beholder.jpg` 468.8 KB → 188.5 KB) e estruturados 145 assets visuais + 6 datasets SRD 5.1 em `public/`.
- Substituído o Service Worker manual pelo `vite-plugin-pwa` (Workbox) com precache de 48 entradas essenciais e estratégia `CacheFirst` para imagens do bestiário.
- Corrigidos o grid do bestiário na Landing Page (`2 -> 3 -> 5` colunas responsivas) e o formulário de cadastro em `320px`.

### Fixed
- Configurado `navigateFallback: null` e `ignoreURLParametersMatching: [/.*/]` no Workbox MPA para impedir que navegações com query string como `/app.html?q=Tarrasque` caíssem no fallback SPA de `index.html`.
- Corrigidos handlers assíncronos (`async/await`) nos formulários de login e cadastro do modal e portal em `src/modules/auth.ts`.

### Removed
- Removidos o runtime externo `cdn.tailwindcss.com`, fontes Google Fonts externas, `landing.html` duplicado, JSONs duplicados na raiz, `sw.js`/`manifest.json` legados, `__pycache__` e a subpasta legada `Arcane-Lore-main/`.

### Security
- Adicionado hashing **SHA-256 via Web Crypto API** (`src/utils/crypto.ts`) para senhas armazenadas localmente, com migração transparente de contas legadas em texto puro.
- Eliminadas alegações não verificadas de `AggregateRating` no JSON-LD e garantida política LGPD 100% Local-First sem telemetria de terceiros.
