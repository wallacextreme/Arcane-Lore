# Arcane Lore: Codex & Quest Nexus (v2.0)

[![Live Demo](https://img.shields.io/badge/Demo-GitHub%20Pages-f59e0b?style=for-the-badge)](https://wallacextreme.github.io/Arcane-Lore/)
[![Version](https://img.shields.io/badge/Release-v2.0.0-a855f7?style=for-the-badge)](https://github.com/wallacextreme/Arcane-Lore/releases/tag/v2.0.0)
[![Stack](https://img.shields.io/badge/Stack-Bun%20%7C%20Vite%20%7C%20TS%20%7C%20Tailwind%20v4%20%7C%20Three.js-10b981?style=for-the-badge)](package.json)

Suíte tática **100% offline e Local-First** para mestres e jogadores de **D&D 5ª Edição (SRD 5.1 — Creative Commons CC-BY-4.0)**.

- **Acesso Online (PWA):** https://wallacextreme.github.io/Arcane-Lore/
- **Simulador Tático:** https://wallacextreme.github.io/Arcane-Lore/app.html

## Stack Padrão Ouro (Zero React)
- **Runtime / Testes Unitários:** [Bun](https://bun.sh/) (`bun test`)
- **Bundler MPA:** [Vite 6](https://vite.dev/) (`index.html` + `app.html` + chunk assíncrono `three-vendor`)
- **Linguagem:** TypeScript Modular (sem React — menor bundle e resposta instantânea)
- **Design System & CSS:** [Tailwind CSS v4](https://tailwindcss.com/) + metodologia [Impeccable](DESIGN.md) + fontes `@fontsource` offline + ícones vetoriais [Lucide](https://lucide.dev/)
- **3D WebGL:** [Three.js](https://threejs.org/) (D20 arcano no Hero + Torre de Dados poliédricos `d4`–`d100` carregados sob demanda)
- **PWA Offline-First:** `vite-plugin-pwa` (Workbox com `CacheFirst` para as 145 ilustrações)
- **Controle de Qualidade E2E:** [Microsoft Playwright](https://playwright.dev/) (`mobile-first` `375x812` + `320px` e `desktop-hd` `1440x900`)

## Comandos Principais
```bash
bun install           # Instala dependências
bun run dev           # Servidor de desenvolvimento Vite
bun run typecheck     # Checagem TypeScript (tsc --noEmit)
bun test tests/unit   # Testes unitários do motor D&D 5e e SHA-256
bun run build         # Build de produção MPA + Service Worker PWA
bun run preview       # Preview local do build em http://127.0.0.1:4173
bun run test:e2e      # Suíte Microsoft Playwright (Mobile + Desktop)
bun run qa:gold       # Pipeline completo (typecheck + unit + build + e2e)
```

## Documentação
- [Plano de Melhoria & Controle de Qualidade 10/10 (`POP-QA-ARCANE-001`)](docs/PLANO_MELHORIA_E_CONTROLE_QUALIDADE_10_10.md)
- [Changelog (`CHANGELOG.md`)](CHANGELOG.md)
- [Contrato de Produto (`PRODUCT.md`)](PRODUCT.md)
- [Sistema Visual (`DESIGN.md`)](DESIGN.md)

## Autoria & Licença
Criado por **Wallace de Paulo Soares** ([GitHub](https://github.com/wallacextreme) • [LinkedIn](https://linkedin.com/in/wallace-soares)).  
Conteúdo de regras baseado no **D&D 5.1 System Reference Document (SRD 5.1)** da Wizards of the Coast sob licença **CC-BY-4.0**.
