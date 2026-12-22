# PRODUCT.md — Arcane Lore: Codex & Quest Nexus

## Produto & Visão
**Arcane Lore: Codex & Quest Nexus** é uma suíte tática **100% offline e Local-First** para mestres e jogadores de **D&D 5ª Edição (SRD 5.1 sob licença Creative Commons CC-BY-4.0)**, construída em Vanilla TypeScript estrito, Bun, Vite, Tailwind CSS v4 e Three.js (sem React para máxima leveza e resposta instantânea em qualquer celular ou desktop).

## Público-Alvo & Cenas de Uso
1. **Jogadores em mesa presencial (Mobile-First, 320px–430px):** Precisam consultar ficha, CA, PV, espaços de magia e rolar dados 3D com uma mão, áreas de toque generosas (`>= 44px`), leitura nítida em ambientes com pouca luz e zero dependência de Wi-Fi/4G.
2. **Mestres de RPG (Tablet/Desktop, 768px–1440px+):** Conduzem combates táticos em tempo real com rastreador de iniciativa, ataque contra CA, dano composto, Death Saves, 134 monstros canônicos, 108 magias SRD 5.1, gerador de masmorras imprimível e jukebox ambiental.
3. **Visitantes orgânicos (SEO/Descoberta):** Chegam pela Landing Page (`index.html`), avaliam recursos e criam uma conta local em segundos sem servidores externos ou assinaturas.

## Promessa de Valor
- **Zero latência & 100% Local-First:** Todos os dados vivem no dispositivo (`localStorage` + Cache API/Workbox PWA), com exportação e importação JSON completa.
- **Precisão canônica SRD 5.1:** 134 monstros completos, 108 magias, 12 classes, raças, armas, guia do mestre e gerador de fichas passo a passo.
- **Experiência tátil 3D sem peso morto:** Dados poliédricos Three.js carregados sob demanda (`lazy chunk`), respeitando `prefers-reduced-motion` e com fallback gracioso sem WebGL.
- **Soberania & Privacidade (LGPD):** Sem rastreamento de terceiros, sem cookies de anúncio, sem assinaturas, senhas protegidas por hash SHA-256 via Web Crypto API.

## Capacidades Principais
- Portal de alistamento/login local com 12 classes canônicas D&D 5e.
- Ficha D&D 5e reativa com recálculo automático de CA, modificadores e inventário.
- Gerador de Fichas (Point-Buy / 4d6 descartando menor).
- Gerador de Mapas Táticos (estilo DungeonScrawl com Pointer Events touch-ready e impressão limpa).
- Compêndio & Bestiário (134 monstros, 108 magias, locais, itens e facções) com envio 1-clique para o combate.
- Tríade SRD 5.1 (Livro do Jogador, Manual dos Monstros e Guia do Mestre).
- Vault de Mídias & Jukebox Arcana procedural (Web Audio API).
- Nexus de Missões & Contratos.
- Rastreador de Combate & Motor Tático contra CA (Críticos, Falhas, Dano Composto, Afinidades e Death Saves).
- Guias Oficiais ("Como Jogar D&D" e "Manual de Batalha").
- Torre de Dados 3D (`d4`, `d6`, `d8`, `d10`, `d12`, `d20`, `d100`) com WebGL Three.js.

## Autor & Licença
- Criado por **Wallace de Paulo Soares** (`https://github.com/wallacextreme`).
- Regras baseadas no **System Reference Document 5.1 (SRD 5.1)** da Wizards of the Coast sob licença **CC-BY-4.0**.
