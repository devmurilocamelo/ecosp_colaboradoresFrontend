# EcoSP Totem & App — Módulo E

Front-end do totem e do app EcoSP: splash, navegação SPA, ecopontos, extrato, recompensas, tema claro/escuro e newsletter.
Só **HTML, CSS e JavaScript** puros — sem framework, sem build.

- **Design (Figma):** https://www.figma.com/design/m6Mtyj1bOafDHKeg7N6dBR
- **Backlog (AgilBoard):** https://eco-sp-projeto.vercel.app/backlog — Sprint 2, issues AGL-12 a AGL-22
- **Backend (Módulo C):** https://github.com/devmurilocamelo/ecosp_projetoColaboradores

## Como rodar

O JavaScript usa módulos (`type="module"`), então **não abra o `index.html` com dois cliques** (o navegador bloqueia em `file://`).

- **VS Code:** instale a extensão *Live Server* (já recomendada em `.vscode/`) e clique em **Go Live**.
- **XAMPP / prova:** copie a pasta para `htdocs/XXX_modulo_e/` e abra `http://localhost/XXX_modulo_e/`.

## Estrutura

```text
ecosp_colaboradoresFrontend/
├── index.html                 estrutura semântica de TODAS as telas (SPA)
├── assets/
│   ├── icons/sprite.svg       ícones do Figma — <svg class="icon"><use href="assets/icons/sprite.svg#home"></use></svg>
│   ├── img/                   favicon e imagens
│   └── fonts/                 fontes locais (opcional)
├── css/
│   ├── main.css               importa tudo, na ordem
│   ├── base/                  PRONTO: tokens, reset, tipografia, global
│   ├── components/            um arquivo por componente do Figma
│   └── screens/               um arquivo por tela
├── js/
│   ├── main.js                só importa e chama os init()
│   ├── core/                  router, store (estado), storage (localStorage), theme, api
│   ├── data/                  dados mock (mesmos campos da API do Módulo C)
│   ├── screens/               lógica de cada tela
│   ├── components/            cards, modal, toast, newsletter
│   └── utils/                 dom, format, reveal, voucher
└── docs/CONTRIBUTING.md       fluxo de branches, commits e PRs
```

Cada arquivo começa com um comentário dizendo **qual issue ele atende** e uma **lista "A fazer"**. As funções já estão declaradas (vazias) para todo mundo conseguir trabalhar em paralelo sem quebrar o `main.js`.

## O que já está pronto

| Arquivo | Conteúdo |
| --- | --- |
| `css/base/tokens.css` | todas as cores (claro e escuro), fontes, espaçamentos, raios, sombras, tempos e camadas — iguais às variáveis do Figma |
| `css/base/reset.css` | reset moderno |
| `css/base/typography.css` | classes de texto do Figma (`.text-display-xl`, `.text-h1`, `.text-label`…) e `.text-gradient` |
| `css/base/global.css` | página, foco visível, `.container`, `.screen`, `.section`, `.grid`, `.stack`, `.cluster`, `.icon`, `.sr-only`, `.skip-link`, responsivo e `prefers-reduced-motion` |
| `index.html` | header, ticker, as 4 telas, bottom nav, rodapé, modais e `<template>` dos cards |
| `assets/icons/sprite.svg` | os 27 ícones usados no Figma |

## Regras do time

1. **Nunca use cor em hex** em componentes ou telas: sempre `var(--token)`. É isso que faz o tema escuro funcionar sozinho.
2. Tema: só muda `<html data-theme="light|dark">`. As cores já estão definidas para os dois.
3. Botão com texto branco usa `--color-action` (#147A87), não `--color-brand` (#1B9AAA) — o petróleo puro reprova no contraste AA.
4. Pontos e recompensas usam `--color-points` (azul-violeta).
5. Turquesa (`--color-accent`) é só para ícones e detalhes, nunca texto sobre o fundo claro.
6. Toda área clicável tem no mínimo 44px (`--size-touch` ou classe `.touch`).
7. Não editar `css/base/` sem combinar com o responsável pela AGL-13.

## Issues → arquivos

| Issue | Tarefa | Resp. | Arquivos principais | Roteiro |
| --- | --- | --- | --- | --- |
| AGL-12 | Arquitetura SPA + header/bottom nav | MC | `js/core/router.js`, `css/components/header.css`, `bottom-nav.css` | E3, E7 |
| AGL-13 | Design tokens + tema com persistência | SP | `js/core/theme.js`, `js/core/storage.js`, `css/components/theme-toggle.css` | E8 |
| AGL-14 | Splash de 3 segundos | H | `js/screens/splash.js`, `css/screens/splash.css`, `progress.css` | E9 |
| AGL-15 | Dados mock compartilhados | VB | `js/data/*`, `js/core/store.js` | E4–E6 |
| AGL-16 | Tela Início | AE | `js/screens/inicio.js`, `css/screens/inicio.css`, `ticker.css` | E1 |
| AGL-17 | Ecopontos: cards, badges, filtro | CN | `js/screens/ecopontos.js`, `card-ecoponto.css`, `badge.css`, `filter-pill.css` | E4 |
| AGL-18 | Extrato & metas | VB | `js/screens/extrato.js`, `card-metrica.css`, `table.css` | E5 |
| AGL-19 | Recompensas + resgate | MC | `js/screens/recompensas.js`, `card-recompensa.css`, `modal.css`, `toast.css`, `utils/voucher.js` | E6 |
| AGL-20 | Newsletter aos 20 s | SP | `js/components/newsletter.js`, `css/screens/newsletter.css` | E10 |
| AGL-21 | Responsividade e acessibilidade | AE | revisão geral, `css/base/global.css` (com SP) | E3, E7 |
| AGL-22 | Microinterações dos cards | H | `js/utils/reveal.js`, `button.css`, hovers dos cards | E2 |

## Checklist da banca (roteiro)

- [ ] URL `http://IP/XXX_modulo_e/` abre sem erro de rota
- [ ] Tags semânticas: `header`, `nav`, `main`, `section`, `article`, `aside`, `table`
- [ ] Foco visível ao navegar com Tab
- [ ] Splash 0→100% em exatamente 3000 ms, com contador sincronizado e fade-out
- [ ] Troca de tela sem recarregar, links ativos sincronizados no header e na bottom nav
- [ ] Filtro por material em tempo real, filtro ativo destacado
- [ ] Extrato: saldo, nível, meta, 4 métricas e tabela com Data · Ecoponto · Material · Peso · Pontos · Status
- [ ] Resgate: debita na hora, gera voucher, entra no extrato; saldo insuficiente avisa quantos pontos faltam
- [ ] 375px: coluna única, sem rolagem horizontal, bottom nav fixa
- [ ] Tema claro/escuro suave e persistido após F5
- [ ] Newsletter abre aos 20 s, valida e-mail, salva array JSON no localStorage e não reabre
