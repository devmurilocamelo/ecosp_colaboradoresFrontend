/* =========================================================================
   EcoSP Experience · Totem & App — Módulo E
   app.js — dados, navegação SPA, splash, filtros, extrato, resgate,
   tema claro/escuro e newsletter.

   EXTRATO: os descartes vêm da API (Módulo C):
   GET {API_BASE}/schedules/citizen/{email}
   Os resgates ficam no navegador (state.historico) e o saldo é
   sempre: pontos ganhos (API) - pontos gastos em resgates.
   ========================================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     1. DADOS
     --------------------------------------------------------------------- */
  var SPLASH_MS = 3000;
  var NEWSLETTER_MS = 20000;
  const API_URL = 'http://localhost/EcoSP/back-end/ecosp_projetoColaboradores/api'; //endereço temporario, esperando servidor do grupo
  var STORAGE = {
    theme: 'ecosp-theme',
    state: 'ecosp_state_v2',
    newsletter: 'ecosp_newsletter',
    newsletterDone: 'ecosp_newsletter_inscrito'
  };

  // --- Integração com a API (AJUSTE AQUI) ---
  // Teste local (arquivo teste.php do backend). Na prova: '/XXX_modulo_c/api'
  var API_BASE = '/ecosp_colaboradoresFrontend/api-local/index.php'; // teste local. Na prova: '/XXX_modulo_c/api'
  var CITIZEN_EMAIL = 'carlos@email.com';

  // --- Regras do Extrato ---
  var META_MENSAL_KG = 10;
  var NIVEIS = [
    { nome: 'Bronze', min: 0 },
    { nome: 'Prata', min: 100 },
    { nome: 'Ouro', min: 300 },
    { nome: 'Diamante', min: 600 }
  ];
  // Impacto por kg reciclado (estimativas didáticas)
  var FATORES = { co2: 1.8, agua: 25, energia: 4, arvores: 0.05 };

  var MATERIALS = {
    plasticos: 'Plásticos',
    papeis: 'Papéis',
    metais: 'Metais',
    vidros: 'Vidros',
    eletronicos: 'Eletrônicos'
  };

  var ECOPONTOS = [
    {
      id: 1, nome: 'Ecoponto Pinheiros', zona: 'Zona Oeste', bairro: 'Pinheiros',
      endereco: 'Praça Victor Civita, 100',
      descricao: 'Unidade modelo com esteira automatizada e balança digital com integração direta ao app EcoSP.',
      destaque: 'Plásticos, Vidros, Metais e Eletrônicos.',
      materiais: ['plasticos', 'vidros', 'metais', 'eletronicos'],
      abre: '08:00', fecha: '18:00', selo: '+10% EcoPoints'
    },
    {
      id: 2, nome: 'Ecoponto Mooca', zona: 'Zona Leste', bairro: 'Mooca',
      endereco: 'Rua dos Trilhos, 800',
      descricao: 'Especializado na recepção de grandes volumes de plásticos industriais, papéis e sucata metálica.',
      destaque: 'Plásticos, Papéis e Componentes Metálicos.',
      materiais: ['plasticos', 'papeis', 'metais'],
      abre: '08:00', fecha: '17:00', selo: 'Balança Rápida'
    },
    {
      id: 3, nome: 'Ecoponto Santana', zona: 'Zona Norte', bairro: 'Santana',
      endereco: 'Av. Zaki Narchi, 500',
      descricao: 'Posto amplo com recebimento simultâneo de lixo eletrônico, pilhas, óleo de cozinha e recicláveis secos.',
      destaque: 'Coleta geral de secos, baterias e vidros.',
      materiais: ['plasticos', 'papeis', 'vidros', 'eletronicos'],
      abre: '08:00', fecha: '18:00', selo: 'Ponto Completo'
    },
    {
      id: 4, nome: 'Ecoponto Santo Amaro', zona: 'Zona Sul', bairro: 'Santo Amaro',
      endereco: 'Rua Arquiteto Roberto, 350',
      descricao: 'Local de fácil acesso ao lado da estação com depósito automatizado e suporte a descarte comunitário.',
      destaque: 'Ponto de descarte completo com alta capacidade.',
      materiais: ['plasticos', 'papeis', 'eletronicos'],
      abre: '08:00', fecha: '18:00', selo: 'Estacionamento Grátis'
    },
    {
      id: 5, nome: 'Ecoponto Tatuapé', zona: 'Zona Leste', bairro: 'Tatuapé',
      endereco: 'Rua Melo Peixoto, 1200',
      descricao: 'Infraestrutura reforçada para vidros laminados, garrafas retornáveis, latas de alumínio e embalagens cartonadas.',
      destaque: 'Vidros, metais e embalagens cartonadas.',
      materiais: ['papeis', 'vidros', 'metais'],
      abre: '08:00', fecha: '17:00', selo: 'Vidros Especiais'
    },
    {
      id: 6, nome: 'Ecoponto Butantã', zona: 'Zona Oeste', bairro: 'Butantã',
      endereco: 'Rua Desembargador Armando, 280',
      descricao: 'Focado em descarte universitário e residencial com triagem ágil de cabos, informática e polímeros.',
      destaque: 'Cabos, informática e polímeros.',
      materiais: ['plasticos', 'eletronicos'],
      abre: '08:00', fecha: '17:00', selo: 'Descarte Rápido'
    }
  ];

  var RECOMPENSAS = [
    { id: 'iptu', categoria: 'Prefeitura SP', icone: '🏡', titulo: 'Desconto de R$ 30 no IPTU Verde', curto: 'Desconto R$ 30 IPTU Verde', descricao: 'Abatimento direto na guia de pagamento anual do IPTU para imóveis residenciais da capital.', custo: 500, estoque: 'Disponível' },
    { id: 'bilhete', categoria: 'Mobilidade Urbana', icone: '🚌', titulo: 'Crédito no Bilhete Único (R$ 15)', curto: 'Crédito Bilhete Único', descricao: 'Recarga automática no cartão SPTrans utilizável em toda a rede de ônibus e metrô de SP.', custo: 250, estoque: 'Disponível' },
    { id: 'feira', categoria: 'Alimentação Saudável', icone: '🥗', titulo: 'Voucher R$ 20 na Feira Orgânica', curto: 'Voucher Feira Orgânica', descricao: 'Vale-compras aceito em bancas conveniadas de produtos orgânicos nas praças públicas.', custo: 180, estoque: 'Disponível' },
    { id: 'muda', categoria: 'Arborização Urbana', icone: '🌱', titulo: 'Muda de Árvore Nativa', curto: 'Muda de Árvore Nativa', descricao: 'Muda de espécie nativa da Mata Atlântica (Ipê, Pitangueira ou Quaresmeira) para plantio urbano.', custo: 120, estoque: 'Disponível' },
    { id: 'composteira', categoria: 'Casa Sustentável', icone: '🪱', titulo: 'Kit Composteira Doméstica', curto: 'Kit Composteira Doméstica', descricao: 'Composteira compacta de 3 andares com serragem e manual para reciclagem de restos de cozinha.', custo: 800, estoque: 'Últimas unidades' },
    { id: 'ecobag', categoria: 'Acessórios', icone: '🛍️', titulo: 'Ecobag 100% Algodão Reciclado', curto: 'Ecobag Algodão Reciclado', descricao: 'Sacola ecológica resistente estampada com arte exclusiva da campanha EcoSP Recicla.', custo: 80, estoque: 'Disponível' }
  ];

  // historico = SOMENTE resgates (saídas). Os descartes vêm da API.
  var ESTADO_INICIAL = {
    saldo: 0,
    historico: []
  };

  /* ---------------------------------------------------------------------
     2. UTILITÁRIOS
     --------------------------------------------------------------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* navegação privada */ }
  }

  function formatPts(n) { return n.toLocaleString('pt-BR'); }
  function formatKg(n) { return n.toFixed(1) + ' kg'; }
  function formatDate(iso) {
    var p = iso.split('-');
    return p[2] + '/' + p[1] + '/' + p[0];
  }
  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }
  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------------------------------------------------------------------
     3. ESTADO (saldo e resgates ficam salvos no navegador)
     --------------------------------------------------------------------- */
  var state = (function () {
    var saved = storageGet(STORAGE.state);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* usa o inicial */ }
    }
    return JSON.parse(JSON.stringify(ESTADO_INICIAL));
  })();
  if (!Array.isArray(state.historico)) state.historico = [];
  if (typeof state.saldo !== 'number') state.saldo = 0;

  function saveState() { storageSet(STORAGE.state, JSON.stringify(state)); }

  /* ---------------------------------------------------------------------
     3b. DESCARTES VINDOS DA API (GET /schedules/citizen/{email})
     --------------------------------------------------------------------- */
  var descartes = [];

  var STATUS_LABEL = { Concluido: 'Concluído', Pendente: 'Pendente', Cancelado: 'Cancelado' };
  var ICONES = { plasticos: '🧴', papeis: '📦', metais: '🥫', vidros: '🍾', eletronicos: '🔋' };

  // 'Plásticos e Garrafas PET' -> 'plasticos' (o histórico da API não traz o slug)
  function slugCategoria(nome) {
    var n = String(nome).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    var chaves = ['plast', 'papel', 'meta', 'vidro', 'eletr'];
    var slugs = ['plasticos', 'papeis', 'metais', 'vidros', 'eletronicos'];
    for (var i = 0; i < chaves.length; i++) {
      if (n.indexOf(chaves[i]) === 0) return slugs[i];
    }
    return null;
  }

  // Converte uma linha da API para o formato que o renderHistorico usa
  function fromApi(i) {
    return {
      data: i.scheduled_date,
      ecoponto: i.ecopoint_name,
      icone: ICONES[slugCategoria(i.category_name)] || '♻️',
      material: i.category_name,
      peso: Number(i.weight_kg),
      pontos: Number(i.ecopoints_earned),
      status: STATUS_LABEL[i.status] || i.status
    };
  }

  function mostrarAvisoExtrato(texto) {
    var aviso = $('#extratoAviso');
    if (!aviso) return;
    aviso.textContent = texto;
    aviso.hidden = !texto;
  }

  function carregarDescartes() {
    var url = API_BASE + '/schedules/citizen/' + encodeURIComponent(CITIZEN_EMAIL);
    return fetch(url, { headers: { Accept: 'application/json' } })
      .then(function (resp) {
        if (resp.status === 404) return { history: [] };   // sem histórico não é erro
        if (!resp.ok) throw new Error('API respondeu ' + resp.status);
        return resp.json();
      })
      .then(function (dados) {
        descartes = (dados.history || []).map(fromApi);
        mostrarAvisoExtrato('');
      })
      .catch(function (err) {
        console.error('Extrato: falha ao buscar a API.', err);
        descartes = [];
        mostrarAvisoExtrato('Não foi possível carregar seus descartes agora. Verifique se a API está no ar.');
      });
  }

  // Descartes cancelados não contam em pontos, meta nem impacto
  function ativos() {
    return descartes.filter(function (h) { return h.status !== 'Cancelado'; });
  }
  function totalGanho() {
    return ativos().reduce(function (s, h) { return s + h.pontos; }, 0);
  }
  function totalGasto() {
    return state.historico.reduce(function (s, h) { return h.pontos < 0 ? s - h.pontos : s; }, 0);
  }
  function recalcSaldo() {
    state.saldo = totalGanho() - totalGasto();
  }

  function renderResumoExtrato() {
    var lista = ativos();
    var ganho = totalGanho();
    var peso = lista.reduce(function (s, h) { return s + h.peso; }, 0);

    // Nível (pelo total ganho: resgatar não rebaixa)
    var atual = NIVEIS[0];
    var proximo = null;
    NIVEIS.forEach(function (n, i) {
      if (ganho >= n.min) { atual = n; proximo = NIVEIS[i + 1] || null; }
    });
    $('#extratoNivel').textContent = 'Cidadão Sustentável • Nível ' + atual.nome;
    $('#extratoProximo').textContent = proximo
      ? 'Continue assim para atingir o Nível ' + proximo.nome + '!'
      : 'Você alcançou o nível máximo!';

    // Meta: mês mais recente que tem descarte (o seed é de outubro)
    var meses = lista.map(function (h) { return h.data.slice(0, 7); }).sort();
    var ref = meses.length ? meses[meses.length - 1] : '';
    var pesoMes = lista
      .filter(function (h) { return h.data.slice(0, 7) === ref; })
      .reduce(function (s, h) { return s + h.peso; }, 0);
    var pct = Math.min(100, Math.round(pesoMes / META_MENSAL_KG * 100));

    $('#extratoKgMes').textContent = formatKg(pesoMes);
    $('#extratoMetaTexto').textContent = pesoMes.toFixed(1) + ' / ' + META_MENSAL_KG + ' kg';
    $('#extratoMetaBarra').setAttribute('aria-valuenow', String(pct));
    $('#extratoMetaPreenchimento').style.width = pct + '%';

    // Impacto ambiental
    var impacto = {
      co2: (peso * FATORES.co2).toFixed(1) + ' kg',
      agua: Math.round(peso * FATORES.agua) + ' L',
      energia: (peso * FATORES.energia).toFixed(1) + ' kWh',
      arvores: (peso * FATORES.arvores).toFixed(1)
    };
    Object.keys(impacto).forEach(function (k) {
      var el = $('[data-impact="' + k + '"]');
      if (el) el.textContent = impacto[k];
    });
  }

  function atualizarExtrato() {
    recalcSaldo();
    saveState();
    renderSaldo(false);
    renderResumoExtrato();
    renderHistorico(false);
  }

  /* ---------------------------------------------------------------------
     4. ENTRADA ESCALONADA DOS CARDS
     --------------------------------------------------------------------- */
  var observer = 'IntersectionObserver' in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 })
    : null;

  function reveal(root) {
    $all('.reveal:not(.is-visible)', root).forEach(function (el, i) {
      el.style.setProperty('--i', i);
      if (observer) observer.observe(el); else el.classList.add('is-visible');
    });
  }

  /* ---------------------------------------------------------------------
     5. RENDERIZAÇÃO
     --------------------------------------------------------------------- */
  function renderSaldo(animate) {
    $all('[data-saldo]').forEach(function (el) {
      el.textContent = formatPts(state.saldo);
      if (animate) {
        var box = el.closest('.balance-value, .balance-chip');
        if (box) {
          box.classList.remove('is-updated');
          void box.offsetWidth;
          box.classList.add('is-updated');
        }
      }
    });
  }

  function renderFeatured() {
    var html = ECOPONTOS.slice(0, 4).map(function (e) {
      return (
        '<article class="card feature-card reveal">' +
          '<span class="zone-tag">' + e.zona + '</span>' +
          '<h3>' + e.nome + '</h3>' +
          '<p>' + e.endereco + ' • ' + e.destaque + '</p>' +
          '<p class="open-status">● Aberto hoje até às ' + e.fecha.slice(0, 2) + 'h</p>' +
        '</article>'
      );
    }).join('');
    $('#featuredGrid').innerHTML = html;
    reveal($('#featuredGrid'));
  }

var MATERIAL_META = {
    plasticos:   { label: 'Plásticos',   icon: '🧴', cls: 'tag-plasticos' },
    papeis:      { label: 'Papéis',      icon: '📦', cls: 'tag-papeis' },
    metais:      { label: 'Metais',      icon: '🥫', cls: 'tag-metais' },
    vidros:      { label: 'Vidros',      icon: '🍾', cls: 'tag-vidros' },
    eletronicos: { label: 'Eletrônicos', icon: '💻', cls: 'tag-eletronicos' }
  };

  function getStatusAtendimento(abre, fecha) {
    var now = new Date();
    var minAtual = now.getHours() * 60 + now.getMinutes();
    var pAbre = abre.split(':');
    var pFecha = fecha.split(':');
    var minAbre = parseInt(pAbre[0], 10) * 60 + parseInt(pAbre[1], 10);
    var minFecha = parseInt(pFecha[0], 10) * 60 + parseInt(pFecha[1], 10);
    var aberto = minAtual >= minAbre && minAtual < minFecha;

    return {
      aberto: aberto,
      texto: aberto ? '● Aberto agora' : '● Fechado no momento'
    };
  }

  function ecoCard(e) {
    var status = getStatusAtendimento(e.abre, e.fecha);
    var tags = e.materiais.map(function (m) {
      var meta = MATERIAL_META[m] || { label: MATERIALS[m], icon: '♻️', cls: '' };
      return '<span class="tag ' + meta.cls + '">' + meta.icon + ' ' + meta.label + '</span>';
    }).join('');

    return (
      '<article class="card eco-card reveal" tabindex="0" aria-label="' + e.nome + '">' +
        '<div class="eco-card-top">' +
          '<span class="zone-tag">' + e.zona + '</span>' +
          '<span class="eco-status ' + (status.aberto ? 'is-open' : 'is-closed') + '">' + status.texto + '</span>' +
        '</div>' +
        '<h3>' + e.nome + '</h3>' +
        '<p class="eco-address"><span aria-hidden="true">📍</span> ' + e.endereco + ' • ' + e.bairro + '</p>' +
        '<p class="eco-desc">' + e.descricao + '</p>' +
        '<div class="tags" aria-label="Materiais aceitos">' + tags + '</div>' +
        '<div class="eco-footer">' +
          '<span>🕒 ' + e.abre + ' às ' + e.fecha + '</span>' +
          '<span class="bonus-tag">' + e.selo + '</span>' +
        '</div>' +
        '<button class="btn btn-primary upload-button" type="button" data-upload="' + e.id + '">Registrar descarte</button>' +
      '</article>'
    );
  }

  var currentFilter = 'todos';

  function renderEcopontos(filter) {
    var list = filter === 'todos'
      ? ECOPONTOS
      : ECOPONTOS.filter(function (e) { return e.materiais.indexOf(filter) !== -1; });

    var grid = $('#ecoGrid');
    grid.innerHTML = list.length
      ? list.map(ecoCard).join('')
      : '<p class="empty-state">Nenhum ecoponto aceita este material no momento.</p>';
    $('#ecoCount').textContent = 'Mostrando ' + list.length + ' de ' + ECOPONTOS.length + ' ecopontos';
    reveal(grid);
  }

  function setFilter(filter) {
    if (filter === currentFilter) return;
    currentFilter = filter;

    $all('.pill[data-filter]').forEach(function (pill) {
      var active = pill.getAttribute('data-filter') === filter;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-pressed', String(active));
    });

    var grid = $('#ecoGrid');
    grid.classList.add('is-filtering');
    setTimeout(function () {
      renderEcopontos(filter);
      grid.classList.remove('is-filtering');
    }, 180);
  }

  // Resgates (saídas) + descartes da API, do mais recente ao mais antigo
  function listaHistorico() {
    return state.historico.concat(descartes).sort(function (a, b) {
      return b.data.localeCompare(a.data);
    });
  }

  function renderHistorico(highlightFirst) {
    var rows = listaHistorico().map(function (h, i) {
      var saida = h.pontos < 0;
      return (
        '<tr' + (highlightFirst && i === 0 ? ' class="is-new"' : '') + '>' +
          '<td data-label="Data">' + formatDate(h.data) + '</td>' +
          '<td data-label="Ecoponto">' + escapeHTML(h.ecoponto) + '</td>' +
          '<td data-label="Material"><span><span aria-hidden="true">' + h.icone + '</span> ' + escapeHTML(h.material) + '</span></td>' +
          '<td data-label="Peso (kg)">' + (h.peso ? formatKg(h.peso) : '—') + '</td>' +
          '<td data-label="Pontos" class="' + (saida ? 'pts-minus' : 'pts-plus') + '">' + (saida ? '−' + formatPts(-h.pontos) : '+' + formatPts(h.pontos)) + ' pts</td>' +
          '<td data-label="Status"><span class="status' + (saida ? ' status-redeem' : '') + '">' + escapeHTML(h.status) + '</span></td>' +
        '</tr>'
      );
    }).join('');
    $('#historyBody').innerHTML = rows;
  }

  function renderRecompensas() {
    $('#rewardGrid').innerHTML = RECOMPENSAS.map(function (r) {
      return (
        '<article class="card reward-card reveal">' +
          '<span class="reward-category">' + r.categoria + '</span>' +
          '<span class="reward-icon" aria-hidden="true">' + r.icone + '</span>' +
          '<h3>' + r.titulo + '</h3>' +
          '<p class="reward-desc">' + r.descricao + '</p>' +
          '<div class="reward-meta">' +
            '<span class="reward-cost"><span aria-hidden="true">🪙</span> ' + formatPts(r.custo) + ' EcoPoints</span>' +
            '<span class="reward-stock">' + r.estoque + '</span>' +
          '</div>' +
          '<button class="btn btn-primary btn-block" type="button" data-reward="' + r.id + '">Resgatar Benefício</button>' +
        '</article>'
      );
    }).join('');
    reveal($('#rewardGrid'));
  }

  /* ---------------------------------------------------------------------
     6. RESGATE DE RECOMPENSAS
     --------------------------------------------------------------------- */
  function voucherCode() {
    var used = state.historico.map(function (h) { return h.voucher; });
    var code;
    do {
      code = 'ECO-' + String(Math.floor(1000 + Math.random() * 9000)) + '-' + new Date().getFullYear();
    } while (used.indexOf(code) !== -1);
    return code;
  }

  function showAlert(type, html) {
    var alert = $('#redeemAlert');
    alert.className = 'alert ' + (type === 'success' ? 'alert-success' : 'alert-error');
    alert.innerHTML = html;
    alert.hidden = false;
    alert.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function redeem(id) {
    var r = RECOMPENSAS.filter(function (x) { return x.id === id; })[0];
    if (!r) return;

    recalcSaldo(); // garante o saldo atual (ganhos da API - resgates)

    if (state.saldo < r.custo) {
      var faltam = r.custo - state.saldo;
      showAlert('error',
        '<strong><span aria-hidden="true">⚠️</span> Saldo insuficiente!</strong>' +
        'Você possui <strong>' + formatPts(state.saldo) + ' EcoPoints</strong>, mas o item <em>' + r.curto + '</em> requer <strong>' + formatPts(r.custo) + ' EcoPoints</strong>. ' +
        'Faltam <strong>' + formatPts(faltam) + ' pontos</strong> — realize mais descartes nos ecopontos para acumular pontos.'
      );
      return;
    }

    var code = voucherCode();
    state.historico.unshift({
      data: todayISO(),
      ecoponto: 'Catálogo de Recompensas',
      icone: '🎁',
      material: 'Resgate: ' + r.curto,
      peso: 0,
      pontos: -r.custo,
      status: 'Resgatado',
      voucher: code
    });
    recalcSaldo();
    saveState();

    renderSaldo(true);
    renderHistorico(true);
    showAlert('success',
      '<strong><span aria-hidden="true">🎉</span> Benefício resgatado com sucesso!</strong>' +
      'Você resgatou: <em>' + r.curto + '</em> (−' + formatPts(r.custo) + ' EcoPoints).<br>' +
      'Código do seu Voucher: <span class="voucher-code">' + code + '</span> (apresente no estabelecimento parceiro).'
    );
  }

  /* ---------------------------------------------------------------------
     7. NAVEGAÇÃO SPA
     --------------------------------------------------------------------- */
  var SCREENS = ['inicio', 'ecopontos', 'extrato', 'recompensas', 'upload'];

  function showScreen(name, focus) {
    if (SCREENS.indexOf(name) === -1) name = 'inicio';

    $all('.screen').forEach(function (s) {
      s.classList.toggle('is-active', s.getAttribute('data-screen') === name);
    });

    $all('[data-route]').forEach(function (link) {
      var active = link.getAttribute('data-route') === name && !link.classList.contains('logo') && !link.classList.contains('btn') && !link.classList.contains('text-link');
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });

    if (name !== 'recompensas') $('#redeemAlert').hidden = true;

    var screen = document.getElementById(name);
    reveal(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (focus) {
      var h1 = $('h1', screen);
      if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    }
  }

  function initRouter() {
    document.addEventListener('click', function (ev) {
      var link = ev.target.closest('[data-route]');
      if (!link) return;
      ev.preventDefault();
      var name = link.getAttribute('data-route');
      if (location.hash !== '#' + name) history.pushState(null, '', '#' + name);
      showScreen(name, true);
    });

    window.addEventListener('popstate', function () {
      showScreen(location.hash.replace('#', ''), true);
    });

    showScreen(location.hash.replace('#', '') || 'inicio', false);
  }

  /* ---------------------------------------------------------------------
     8. TEMA CLARO / ESCURO
     --------------------------------------------------------------------- */
  function applyTheme(theme) {
    var dark = theme === 'dark';
    if (dark) document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');

    var btn = $('#themeToggle');
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro');
    $('span', btn).textContent = dark ? '☀️' : '🌙';
  }

  function initTheme() {
    applyTheme(storageGet(STORAGE.theme) === 'dark' ? 'dark' : 'light');
    $('#themeToggle').addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      storageSet(STORAGE.theme, next);
    });
  }

  /* ---------------------------------------------------------------------
     9. SPLASH (exatamente 3 segundos)
     --------------------------------------------------------------------- */
  function initSplash(onDone) {
    var splash = $('#splash');
    var bar = $('#splashBar');
    var pct = $('#splashPercent');
    var progress = $('#splashProgress');
    var start = null;
    document.body.classList.add('is-locked');

    function frame(now) {
      if (start === null) start = now;
      var p = Math.min((now - start) / SPLASH_MS, 1);
      var value = Math.round(p * 100);
      bar.style.width = (p * 100) + '%';
      pct.textContent = value + '%';
      progress.setAttribute('aria-valuenow', String(value));

      if (p < 1) {
        requestAnimationFrame(frame);
      } else {
        splash.classList.add('is-hidden');
        document.body.classList.remove('is-locked');
        setTimeout(function () { splash.setAttribute('hidden', ''); }, 650);
        onDone();
      }
    }
    requestAnimationFrame(frame);
  }

  /* ---------------------------------------------------------------------
     10. NEWSLETTER (abre após 20 s de navegação)
     --------------------------------------------------------------------- */
  var lastFocus = null;

  function openNewsletter() {
    if (storageGet(STORAGE.newsletterDone) === 'true') return;
    var overlay = $('#newsletter');
    lastFocus = document.activeElement;
    overlay.hidden = false;
    overlay.classList.remove('is-closing');
    document.body.classList.add('is-locked');
    setTimeout(function () { $('#newsletterEmail').focus(); }, 50);
  }

  function closeNewsletter() {
    var overlay = $('#newsletter');
    if (overlay.hidden) return;
    overlay.classList.add('is-closing');
    setTimeout(function () {
      overlay.hidden = true;
      overlay.classList.remove('is-closing');
      document.body.classList.remove('is-locked');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }, 300);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function initNewsletter() {
    var overlay = $('#newsletter');
    var form = $('#newsletterForm');
    var input = $('#newsletterEmail');
    var msg = $('#newsletterMsg');

    $('#newsletterClose').addEventListener('click', closeNewsletter);
    overlay.addEventListener('click', function (ev) { if (ev.target === overlay) closeNewsletter(); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closeNewsletter(); });

    // Mantém o foco do teclado dentro do modal
    overlay.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Tab') return;
      var items = $all('button, input', overlay);
      var first = items[0];
      var last = items[items.length - 1];
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var email = input.value.trim();

      if (!isValidEmail(email)) {
        input.classList.add('is-invalid');
        input.setAttribute('aria-invalid', 'true');
        msg.className = 'form-msg is-error';
        msg.textContent = 'Digite um e-mail válido, como ana@sp.gov.br.';
        input.focus();
        return;
      }

      var list = [];
      try { list = JSON.parse(storageGet(STORAGE.newsletter) || '[]'); } catch (e) { list = []; }
      list.push({ email: email, data: new Date().toISOString() });
      storageSet(STORAGE.newsletter, JSON.stringify(list));
      storageSet(STORAGE.newsletterDone, 'true');

      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
      msg.className = 'form-msg is-success';
      msg.textContent = '✅ Inscrição confirmada! Você receberá as novidades da EcoSP.';
      form.querySelector('button').disabled = true;
      setTimeout(closeNewsletter, 1800);
    });

    input.addEventListener('input', function () {
      input.classList.remove('is-invalid');
      msg.textContent = '';
    });

    setTimeout(openNewsletter, NEWSLETTER_MS);
  }


  /* -----------------------------------------
    TELA DE UPLOAD DE RESÍDUOS
    ----------------------------------------- */

  var selectedEcopoint = null;
  var previewURL = null;

  async function consultarAPI(rota, opcoes) {

    const resposta = await fetch(
        API_URL + rota,
        opcoes
    );

    const resultado = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            resultado.error || 'Erro na requisição.'
        );
    }

    return resultado;
}
  // Limpa a pré-visualização anterior

  function clearUploadPreview() {

      var preview = $('#upload-preview');

      if (previewURL) {
          URL.revokeObjectURL(previewURL);
          previewURL = null;
      }

      preview.removeAttribute('src');
      preview.hidden = true;
  }
var ecopontosAPI = [];

async function carregarEcopontos() {

    ecopontosAPI = await consultarAPI('/ecopoints');

    const select = $('#upload-ecopoint-name');

    select.innerHTML =
        '<option value="">Selecione o ecoponto</option>';

    ecopontosAPI.forEach(function (ecoponto) {

        const option = document.createElement('option');

        option.value = ecoponto.id;
        option.textContent = ecoponto.name;

        select.appendChild(option);

    });
}
function carregarCategorias() {

    const id = Number($('#upload-ecopoint-name').value);

    const ecoponto = ecopontosAPI.find(function (e) {
        return e.id === id;
    });

    const select = $('#upload-category');

    select.innerHTML =
        '<option value="">Selecione o material</option>';

    if (!ecoponto) {
        return;
    }

    ecoponto.accepted_categories.forEach(function (categoria) {

        const option = document.createElement('option');

        option.value = categoria.id;
        option.textContent = categoria.name;

        select.appendChild(option);

    });
}

async function criarAgendamento(dados) {

    return await consultarAPI('/schedules', {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(dados)

    });

}

async function enviarFoto(protocolo, foto) {

    const formData = new FormData();

    formData.append('protocol', protocolo);

    formData.append('photo', foto);

    return await consultarAPI('/schedules/upload-photo', {

        method: 'POST',

        body: formData

    });

}
  // Abre a tela de upload

  
async function openUpload(id) {

    var ecoponto = ECOPONTOS.find(function (e) {
        return e.id === id;
    });

    if (!ecoponto) {
        return;
    }

    selectedEcopoint = ecoponto;

    $('#upload-form').reset();

    clearUploadPreview();

    $('#upload-message').textContent = '';
    $('#upload-message').className = 'form-msg';

    try {

        await carregarEcopontos();

        var ecopontoReal = ecopontosAPI.find(function (e) {

            return e.name.startsWith(ecoponto.nome);

        });

        if (ecopontoReal) {

            $('#upload-ecopoint-name').value =
                String(ecopontoReal.id);

        }

        carregarCategorias();

    } catch (erro) {

        $('#upload-message').textContent = erro.message;
        $('#upload-message').className = 'form-msg is-error';

    }

    history.pushState(null, '', '#upload');

    showScreen('upload', true);
}

  // Validação da imagem

  function validatePhoto(file) {

      var allowedTypes = [
          'image/jpeg',
          'image/png',
          'image/webp'
      ];

      var maxSize = 5 * 1024 * 1024;

      if (!file) {
          return 'Selecione uma imagem.';
      }

      if (allowedTypes.indexOf(file.type) === -1) {
          return 'Formato inválido. Utilize JPG, PNG ou WEBP.';
      }

      if (file.size > maxSize) {
          return 'A imagem deve possuir até 5 MB.';
      }

      return '';
  }

  // Inicialização da tela de upload

  function initUpload() {

      var form = $('#upload-form');

      var photo = $('#upload-photo');

      var preview = $('#upload-preview');

      var message = $('#upload-message');

      carregarEcopontos().catch(function (erro) {
      console.error(erro);
    });
      $('#upload-ecopoint-name').addEventListener(
        'change',
        carregarCategorias
      );

      // Identifica o ecoponto selecionado

      $('#ecoGrid').addEventListener('click', function (ev) {

          var button = ev.target.closest('[data-upload]');

          if (!button) {
              return;
          }

          var id = Number(button.getAttribute('data-upload'));

          openUpload(id);

      });

      // Exibe a pré-visualização da imagem

      photo.addEventListener('change', function () {

          clearUploadPreview();

          message.textContent = '';

          message.className = 'form-msg';

          var file = photo.files[0];

          if (!file) {
              return;
          }

          var erro = validatePhoto(file);

          if (erro) {

              message.textContent = erro;

              message.className = 'form-msg is-error';

              photo.value = '';

              return;
          }

          previewURL = URL.createObjectURL(file);

          preview.src = previewURL;

          preview.hidden = false;

      });

      // Validação do formulário

      
// Envio do formulário ao back-end

let protocoloPendente = null;
let dadosPendentes = null;

form.addEventListener('submit', async function (ev) {

    ev.preventDefault();

    const file = photo.files[0];
    const erro = validatePhoto(file);

    if (erro) {
        message.textContent = erro;
        message.className = 'form-msg is-error';
        return;
    }

    // Dados do formulário

    const dados = {

        citizen_name: $('#upload-name').value.trim(),

        citizen_email: $('#upload-email').value.trim(),

        ecopoint_id: Number($('#upload-ecopoint-name').value),

        category_id: Number($('#upload-category').value),

        weight_kg: Number($('#upload-weight').value),

        scheduled_date: $('#upload-date').value

    };

    const button = form.querySelector('[type="submit"]');

    button.disabled = true;
    button.textContent = 'Enviando...';

    message.className = 'form-msg';

    try {

        // 1. Criar o agendamento

        if (!protocoloPendente) {

            message.textContent = 'Criando agendamento...';

            const agendamento = await criarAgendamento(dados);

            console.log('Agendamento:', agendamento);

            if (!agendamento.protocol) {
                throw new Error('Protocolo não recebido.');
            }

            protocoloPendente = agendamento.protocol;
            dadosPendentes = JSON.stringify(dados);

        } else if (dadosPendentes !== JSON.stringify(dados)) {

            throw new Error(
                'Mantenha os dados do agendamento anterior.'
            );

        }

        // 2. Enviar a foto

        message.textContent = 'Enviando foto...';

        const resultado = await enviarFoto(
            protocoloPendente,
            file
        );

        console.log('Upload:', resultado);

        // 3. Confirmar o envio

        message.textContent =
            'Descarte registrado com sucesso! Protocolo: ' +
            protocoloPendente;

        message.className = 'form-msg is-success';

        protocoloPendente = null;
        dadosPendentes = null;

        form.reset();

        clearUploadPreview();

        carregarCategorias();

    } catch (erro) {

        message.textContent = erro.message;

        if (protocoloPendente) {
            message.textContent +=
                ' Protocolo: ' + protocoloPendente +
                '. Tente enviar a foto novamente.';
        }

        message.className = 'form-msg is-error';

        console.error(erro);

    } finally {

        button.disabled = false;
        button.textContent = 'Confirmar descarte';

    }

});


  }


  
/* -----------------------------------------
   11. INICIALIZAÇÃO
   ----------------------------------------- */

document.addEventListener('DOMContentLoaded', function () {

    initTheme();

    renderSaldo(false);

    renderFeatured();

    renderEcopontos('todos');

    renderHistorico(false);

    renderRecompensas();

    // Busca os descartes na API e atualiza saldo, nível, meta, impacto e tabela
    carregarDescartes().then(atualizarExtrato);

    // Inicializa a nova tela

    initUpload();

    $all('.pill[data-filter]').forEach(function (pill) {

        pill.addEventListener('click', function () {

            setFilter(pill.getAttribute('data-filter'));

        });

    });

    $('#rewardGrid').addEventListener('click', function (ev) {

        var btn = ev.target.closest('[data-reward]');

        if (btn) {
            redeem(btn.getAttribute('data-reward'));
        }

    });

    initSplash(function () {

        initRouter();

        initNewsletter();

    });

});

})();

