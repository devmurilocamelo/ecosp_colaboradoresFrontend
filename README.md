# EcoSP Experience · Totem & App — Módulo E

Front-end em HTML, CSS e JavaScript puros, integrado à EcoSP Core API (Módulo C).

```text
index.html        telas (splash, início, ecopontos, descarte, extrato, recompensas, newsletter)
css/global.css    todos os estilos + paleta EcoSP (tema claro e escuro)
js/app.js         chamadas à API, navegação SPA, filtros, descarte com foto, extrato, resgate, tema e newsletter
```

**Rodar:** abra `index.html` no navegador, ou copie a pasta para `htdocs/XXX_modulo_e/` e acesse `http://localhost/XXX_modulo_e/`.

## Integração com a API

O endereço da API fica em uma única constante no topo do `js/app.js`:

```js
var API_BASE = 'https://ecosp-projetocolaboradores.onrender.com/api';
```

Na prova, troque pelo servidor local, por exemplo `http://localhost/XXX_modulo_c/api`.

| Tela | Rota |
|---|---|
| Início e Ecopontos (cards e destaques) | `GET /ecopoints` |
| Filtro por material (pills) | `GET /categories` e `GET /ecopoints?category_id=` |
| Registrar descarte | `POST /schedules` e `POST /schedules/upload-photo` |
| Extrato, saldo, nível, meta e impacto | `GET /schedules/citizen/{email}` |

- O extrato é consultado pelo e-mail informado na tela Extrato; depois de um descarte, o e-mail usado fica salvo e o extrato é atualizado sozinho.
- Se o agendamento for criado e a foto falhar, o protocolo é mantido e o botão vira "Reenviar foto".
- Erros de validação da API (422) aparecem campo a campo no formulário.
- Os resgates de recompensas ficam no navegador (`localStorage`), separados por e-mail. O saldo é: pontos ganhos na API − pontos resgatados.
- A API no plano gratuito do Render hiberna; na primeira visita os dados podem levar até 1 minuto para aparecer.

## Deploy

Site estático, publicado na Vercel direto do branch `main` (sem build).

**Paleta:** `#1C3144` títulos · `#1B9AAA` ações · `#5A64C4` pontos e recompensas · `#EDF5FC` fundo · `#0CB8AD` ícones e detalhes · `#FFFFFF` cards.

**Design:** https://www.figma.com/design/m6Mtyj1bOafDHKeg7N6dBR
