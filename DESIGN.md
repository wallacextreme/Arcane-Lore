# DESIGN.md — Sistema Visual Arcane Lore (Impeccable v2.0)

## Direção & Modos de Superfície
O sistema segue duas posturas complementares conforme a metodologia **Impeccable**:
- **Landing Page (`index.html`) — Modo `Persuade / Experience`:** Atmosfera de grimório arcano noturno em obsidiana, ouro polido e violeta astral, liderada por um artefato D20 3D em Three.js, contraste cirúrgico e um único caminho principal para cadastro e início da jornada.
- **Simulador Tático (`app.html`) — Modo `Operate / Read`:** Precisão, legibilidade rápida em mesa pouco iluminada, `tabular-nums` em estatísticas/HP/CA/iniciativa, dock tático inferior fixo no celular (`pb-safe-nav`) e zero ruído visual.

## Paleta Semântica (Tokens Tailwind CSS v4)
| Papel | Token | Hex | Uso |
| :--- | :--- | :--- | :--- |
| Fundo Principal | `--color-obsidian-950` | `#06070a` | Base absoluta da página |
| Superfície Elevada | `--color-obsidian-900` | `#0a0b12` | Navbar, dock mobile, rodapé |
| Painel / Card | `--color-obsidian-800` | `#121420` | Painéis táticos e formulários |
| Superfície Secundária | `--color-obsidian-700` | `#191c2c` | Boxes de atributo e controles |
| Borda Sutil | `--color-obsidian-600` | `#24283d` | Divisores e contornos base |
| Destaque Primário (Ouro) | `--color-arcane-gold-400` | `#fbbf24` | CTAs, foco de teclado, abas ativas |
| Ação Ouro | `--color-arcane-gold-500` | `#f59e0b` | Botões primários e bordas ativas |
| Acento Arcano (Violeta) | `--color-arcane-purple-400` | `#c084fc` | Magia, status arcanos, SRD |
| Estado Offline / Cura | `--color-emerald-400` | `#34d399` | Sucesso, Death Save positivo, offline ready |
| Perigo / Crítico Negativo | `--color-red-500` | `#ef4444` | Dano, falha crítica (1 natural), logout |

> **Regra de Contraste (WCAG 2.1 AA):** Texto normal e placeholders `>= 4.5:1` sobre fundo obsidiana (`#cbd5e1` / `#e2e8f0` / `#f1f5f9`); texto grande e ícones `>= 3:1`. Botões primários dourados usam texto obsidiana (`#06070a`) para contraste `> 10:1`.

## Tipografia (100% Self-Hosted Offline)
- **Display / Títulos:** `Cinzel` (`@fontsource/cinzel` 700, 900) — tracking `-0.01em` a `0.04em`.
- **Corpo / UI:** `Plus Jakarta Sans Variable` (`@fontsource-variable/plus-jakarta-sans`) — medida `65ch–75ch` em textos longos.
- **Dados / Fórmulas / Código:** `JetBrains Mono Variable` (`@fontsource-variable/jetbrains-mono`) com `font-variant-numeric: tabular-nums`.

## Regras Mobile-First & Craft Floor
- Breakpoints auditados: **`320px`**, **`375px`**, **`768px`**, **`1024px`**, **`1440px`**.
- **Zero overflow horizontal** (`scrollWidth <= innerWidth`) em todos os viewports.
- **Touch targets mínimos:** `44x44px` (`min-h-11 min-w-11`) em botões, abas, inputs e toggles móveis; `56px` na barra inferior tática (`#mobile-bottom-dock`).
- **Ícones estruturais:** Biblioteca vetorial **Lucide** (`lucide` vanilla SVG `stroke-width="1.75"`); emojis mantidos apenas onde representam conteúdo lúdico dentro de textos gerados ou narrativos, nunca como ícone estrutural de navegação.
- **Superfícies do Navegador:** `::selection` em âmbar/obsidiana, `:focus-visible` com anel `2px solid #fbbf24` e `outline-offset: 2px`, scrollbar escura discreta, `touch-action: manipulation` em todos os controles interativos.
- **Motion:** Curva `cubic-bezier(0.16, 1, 0.3, 1)` com suporte irrestrito a `@media (prefers-reduced-motion: reduce)` pausando Three.js, halos pulsantes e transições longas.
