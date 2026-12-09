(function () {
  'use strict';

  var API_BASE = 'https://ecosp-projetocolaboradores.onrender.com/api';

  var SPLASH_MS = 3000;
  var NEWSLETTER_MS = 20000;
  var AVISO_SERVIDOR_MS = 4000;
  var STORAGE = {
    theme: 'ecosp-theme',
    state: 'ecosp_state_v3',
    cidadao: 'ecosp_cidadao',
    newsletter: 'ecosp_newsletter',
    newsletterDone: 'ecosp_newsletter_inscrito'
  };

  var META_MENSAL_KG = 10;
  var NIVEIS = [
    { nome: 'Bronze', min: 0 },
    { nome: 'Prata', min: 100 },
    { nome: 'Ouro', min: 300 },
    { nome: 'Diamante', min: 600 }
  ];
  var FATORES = { co2: 1.8, agua: 25, energia: 4, arvores: 0.05 };

  var SVGS = {
    recycle: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/></svg>',
    plastic: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M8 4h8l1 3v13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7l1-3Z" fill="#EF4444" fill-opacity="0.16"/><path d="M7 12h10"/></svg>',
    box: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" fill="#3B82F6" fill-opacity="0.16"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    metal: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="7" ry="3" fill="#F59E0B" fill-opacity="0.22"/><path d="M5 5v14c0 1.66 3.13 3 7 3s7-1.34 7-3V5"/></svg>',
    glass: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2h4"/><path d="M12 2v5l3 3v10a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V10l3-3" fill="#22C55E" fill-opacity="0.18"/></svg>',
    cpu: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2" fill="#8B5CF6" fill-opacity="0.16"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
    oil: '<svg width="15" height="15" viewBox="0 0 24 24" fill="#EAB308" fill-opacity="0.22" stroke="#CA8A04" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>',
    pin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="#0EA5E9" fill-opacity="0.18" stroke="#0284C7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3" fill="none"/></svg>',
    phone: '<svg width="15" height="15" viewBox="0 0 24 24" fill="#10B981" fill-opacity="0.16" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    clock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="#6366F1" fill-opacity="0.16" stroke="#4F46E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    coin: '<svg width="17" height="17" viewBox="0 0 24 24" fill="#F59E0B" fill-opacity="0.22" stroke="#D97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v8"/><path d="M9.5 10.5c0-1 1-1.5 2.5-1.5s2.5.5 2.5 1.5-1 1.5-2.5 1.5-2.5.5-2.5 1.5 1 1.5 2.5 1.5 2.5-.5 2.5-1.5"/></svg>',
    gift: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1" fill="#8B5CF6" fill-opacity="0.2"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>',
    alert: '<svg width="17" height="17" viewBox="0 0 24 24" fill="#EF4444" fill-opacity="0.18" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
    checkCircle: '<svg width="17" height="17" viewBox="0 0 24 24" fill="#10B981" fill-opacity="0.18" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    sun: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" fill-opacity="0.28" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#6366F1" fill-opacity="0.2" stroke="#4F46E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
  };

  var MATERIAL_META = {
    plasticos:   { label: 'Plásticos',   icon: SVGS.plastic, cls: 'tag-plasticos' },
    papeis:      { label: 'Papéis',      icon: SVGS.box,     cls: 'tag-papeis' },
    metais:      { label: 'Metais',      icon: SVGS.metal,   cls: 'tag-metais' },
    vidros:      { label: 'Vidros',      icon: SVGS.glass,   cls: 'tag-vidros' },
    eletronicos: { label: 'Eletrônicos', icon: SVGS.cpu,     cls: 'tag-eletronicos' }
  };
  var ICONE_POR_NOME = {
    plastic: SVGS.plastic,
    box: SVGS.box,
    metal: SVGS.metal,
    glass: SVGS.glass,
    cpu: SVGS.cpu,
    oil: SVGS.oil
  };

  var STATUS_LABEL = { Concluido: 'Concluído', Pendente: 'Pendente', Cancelado: 'Cancelado' };

  var CAMPOS = {
    citizen_name: 'Nome',
    citizen_email: 'E-mail',
    ecopoint_id: 'Ecoponto',
    category_id: 'Material',
    weight_kg: 'Quantidade',
    scheduled_date: 'Data',
    protocol: 'Protocolo',
    photo: 'Foto'
  };

  var RECOMPENSAS = [
    {
      id: 'iptu',
      categoria: 'Prefeitura SP',
      icone: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1D4ED8" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" fill="#3B82F6" fill-opacity="0.16"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>',
      titulo: 'Desconto de R$ 30 no IPTU Verde',
      curto: 'Desconto R$ 30 IPTU Verde',
      descricao: 'Abatimento direto na guia de pagamento anual do IPTU para imóveis residenciais da capital.',
      custo: 500,
      estoque: 'Disponível'
    },
    {
      id: 'bilhete',
      categoria: 'Mobilidade Urbana',
      icone: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0284C7" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" fill="#0EA5E9" fill-opacity="0.16"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg>',
      titulo: 'Crédito no Bilhete Único (R$ 15)',
      curto: 'Crédito Bilhete Único',
      descricao: 'Recarga automática no cartão SPTrans utilizável em toda a rede de ônibus e metrô de SP.',
      custo: 250,
      estoque: 'Disponível'
    },
    {
      id: 'feira',
      categoria: 'Alimentação Saudável',
      icone: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" fill="#F59E0B" fill-opacity="0.18"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>',
      titulo: 'Voucher R$ 20 na Feira Orgânica',
      curto: 'Voucher Feira Orgânica',
      descricao: 'Vale-compras aceito em bancas conveniadas de produtos orgânicos nas praças públicas.',
      custo: 180,
      estoque: 'Disponível'
    },
    {
      id: 'muda',
      categoria: 'Arborização Urbana',
      icone: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" fill="#10B981" fill-opacity="0.22"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" fill="#10B981" fill-opacity="0.22"/></svg>',
      titulo: 'Muda de Árvore Nativa',
      curto: 'Muda de Árvore Nativa',
      descricao: 'Muda de espécie nativa da Mata Atlântica (Ipê, Pitangueira ou Quaresmeira) para plantio urbano.',
      custo: 120,
      estoque: 'Disponível'
    },
    {
      id: 'composteira',
      categoria: 'Casa Sustentável',
      icone: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0D9488" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2" fill="#14B8A6" fill-opacity="0.22"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
      titulo: 'Kit Composteira Doméstica',
      curto: 'Kit Composteira Doméstica',
      descricao: 'Composteira compacta de 3 andares com serragem e manual para reciclagem de restos de cozinha.',
      custo: 800,
      estoque: 'Últimas unidades'
    },
    {
      id: 'ecobag',
      categoria: 'Acessórios',
      icone: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" fill="#8B5CF6" fill-opacity="0.18"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
      titulo: 'Ecobag 100% Algodão Reciclado',
      curto: 'Ecobag Algodão Reciclado',
      descricao: 'Sacola ecológica resistente estampada com arte exclusiva da campanha EcoSP Recicla.',
      custo: 80,
      estoque: 'Disponível'
    }
  ];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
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
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }
  function esperar(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function mensagemErro(dados, status) {
    if (dados && dados.details && typeof dados.details === 'object') {
      var partes = Object.keys(dados.details).map(function (campo) {
        return (CAMPOS[campo] || campo) + ': ' + dados.details[campo];
      });
      if (partes.length) return partes.join(' ');
    }
    if (dados && dados.error) return dados.error;
    return 'O servidor respondeu com erro ' + status + '.';
  }

  function api(rota, opcoes) {
    opcoes = opcoes || {};
    var headers = Object.assign({ Accept: 'application/json' }, opcoes.headers || {});

    return fetch(API_BASE + rota, Object.assign({}, opcoes, { headers: headers }))
      .catch(function () {
        throw new Error('Não foi possível falar com o servidor. Ele pode estar iniciando; tente novamente em alguns segundos.');
      })
      .then(function (resp) {
        return resp.json()
          .catch(function () { return {}; })
          .then(function (dados) {
            if (!resp.ok) {
              var erro = new Error(mensagemErro(dados, resp.status));
              erro.status = resp.status;
              throw erro;
            }
            return dados;
          });
      });
  }

  var state = (function () {
    var saved = storageGet(STORAGE.state);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return { saldo: 0, resgates: [] };
  })();
  if (!Array.isArray(state.resgates)) state.resgates = [];
  if (typeof state.saldo !== 'number') state.saldo = 0;

  function saveState() { storageSet(STORAGE.state, JSON.stringify(state)); }

  var cidadao = (function () {
    try { return JSON.parse(storageGet(STORAGE.cidadao)) || {}; } catch (e) { return {}; }
  })();

  function salvarCidadao(dados) {
    cidadao = { nome: dados.nome || cidadao.nome || '', email: dados.email };
    storageSet(STORAGE.cidadao, JSON.stringify(cidadao));
  }

  var categorias = [];
  var ecopontos = [];
  var descartes = [];

  function metaMaterial(cat) {
    return MATERIAL_META[cat.slug] || {
      label: cat.name,
      icon: ICONE_POR_NOME[cat.icon_name] || SVGS.recycle,
      cls: ''
    };
  }

  function lerHorario(texto) {
    var horas = String(texto || '').match(/\d{1,2}(?::\d{2}|h\d{0,2})/g);
    if (!horas || horas.length < 2) return null;
    var norm = horas.map(function (h) {
      var p = h.replace('h', ':').split(':');
      return p[0].padStart(2, '0') + ':' + (p[1] || '00').padEnd(2, '0');
    });
    return { abre: norm[0], fecha: norm[norm.length - 1] };
  }

  function normalizarEcoponto(e) {
    var horario = lerHorario(e.operating_hours);
    var cats = e.accepted_categories || [];
    var maiorPts = cats.reduce(function (m, c) { return Math.max(m, c.points_per_kg); }, 0);

    return {
      id: e.id,
      nome: e.name,
      bairro: e.neighborhood,
      endereco: e.address,
      telefone: e.contact_phone,
      horarioTexto: e.operating_hours,
      abre: horario ? horario.abre : null,
      fecha: horario ? horario.fecha : null,
      categorias: cats,
      selo: maiorPts ? 'Até ' + maiorPts + ' pts/kg' : ''
    };
  }

  function carregarCategorias() {
    return api('/categories').then(function (lista) {
      categorias = lista;
      renderPills();
      preencherMateriais();
    });
  }

  function carregarEcopontos() {
    return api('/ecopoints').then(function (lista) {
      ecopontos = lista.map(normalizarEcoponto);
      preencherEcopontosUpload();
      return ecopontos;
    });
  }

  function getStatusAtendimento(abre, fecha) {
    if (!abre || !fecha) return null;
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

  function estadoCarregando(alvo, texto) {
    alvo.innerHTML = '<p class="empty-state">' + texto + '</p>';
    var timer = setTimeout(function () {
      var p = $('.empty-state', alvo);
      if (p) p.innerHTML = texto + '<br><small>O servidor pode levar até 1 minuto para iniciar na primeira visita.</small>';
    }, AVISO_SERVIDOR_MS);
    return function () { clearTimeout(timer); };
  }

  function estadoErro(alvo, mensagem) {
    alvo.innerHTML =
      '<div class="empty-state">' +
        '<p>' + escapeHTML(mensagem) + '</p>' +
        '<button class="btn btn-light" type="button" data-action="recarregar">Tentar novamente</button>' +
      '</div>';
  }

  function renderFeatured() {
    var grid = $('#featuredGrid');
    grid.innerHTML = ecopontos.slice(0, 4).map(function (e) {
      var status = getStatusAtendimento(e.abre, e.fecha);
      var materiais = e.categorias.map(function (c) { return metaMaterial(c).label; }).join(', ');
      var aviso = !status
        ? escapeHTML(e.horarioTexto)
        : status.aberto
          ? '● Aberto hoje até às ' + e.fecha.slice(0, 2) + 'h'
          : '● Fechado agora • abre às ' + e.abre.slice(0, 2) + 'h';

      return (
        '<article class="card feature-card reveal">' +
          '<span class="zone-tag">' + escapeHTML(e.bairro) + '</span>' +
          '<h3>' + escapeHTML(e.nome) + '</h3>' +
          '<p>' + escapeHTML(e.endereco) + ' • ' + escapeHTML(materiais) + '</p>' +
          '<p class="open-status' + (status && !status.aberto ? ' is-closed' : '') + '">' + aviso + '</p>' +
        '</article>'
      );
    }).join('');
    reveal(grid);
  }

  function ecoCard(e) {
    var status = getStatusAtendimento(e.abre, e.fecha);
    var tags = e.categorias.map(function (c) {
      var meta = metaMaterial(c);
      return '<span class="tag ' + meta.cls + '">' + meta.icon + ' ' + escapeHTML(meta.label) + '</span>';
    }).join('');

    return (
      '<article class="card eco-card reveal" tabindex="0" aria-label="' + escapeHTML(e.nome) + '">' +
        '<div class="eco-card-top">' +
          '<span class="zone-tag">' + escapeHTML(e.bairro) + '</span>' +
          (status ? '<span class="eco-status ' + (status.aberto ? 'is-open' : 'is-closed') + '">' + status.texto + '</span>' : '') +
        '</div>' +
        '<h3>' + escapeHTML(e.nome) + '</h3>' +
        '<p class="eco-address"><span aria-hidden="true">' + SVGS.pin + '</span> ' + escapeHTML(e.endereco) + ' • ' + escapeHTML(e.bairro) + '</p>' +
        (e.telefone ? '<p class="eco-desc"><span aria-hidden="true">' + SVGS.phone + '</span> ' + escapeHTML(e.telefone) + '</p>' : '') +
        '<div class="tags" aria-label="Materiais aceitos">' + tags + '</div>' +
        '<div class="eco-footer">' +
          '<span><span aria-hidden="true">' + SVGS.clock + '</span> ' + (status ? e.abre + ' às ' + e.fecha : escapeHTML(e.horarioTexto)) + '</span>' +
          (e.selo ? '<span class="bonus-tag">' + e.selo + '</span>' : '') +
        '</div>' +
        '<button class="btn btn-primary upload-button" type="button" data-upload="' + e.id + '">Registrar descarte</button>' +
      '</article>'
    );
  }

  function renderPills() {
    var barra = $('.filter-bar');
    $all('.pill[data-filter]:not([data-filter="todos"])', barra).forEach(function (p) { p.remove(); });

    categorias.forEach(function (c) {
      var meta = metaMaterial(c);
      var pill = document.createElement('button');
      pill.className = 'pill';
      pill.type = 'button';
      pill.setAttribute('data-filter', c.slug);
      pill.setAttribute('data-category-id', String(c.id));
      pill.setAttribute('aria-pressed', 'false');
      pill.innerHTML = '<span aria-hidden="true">' + meta.icon + '</span> ' + escapeHTML(meta.label);
      barra.appendChild(pill);
    });
  }

  var currentFilter = 'todos';
  var filtroAtual = 0;

  function renderEcopontos(list) {
    var grid = $('#ecoGrid');
    grid.innerHTML = list.length
      ? list.map(ecoCard).join('')
      : '<p class="empty-state">Nenhum ecoponto aceita este material no momento.</p>';
    $('#ecoCount').textContent = 'Mostrando ' + list.length + ' de ' + ecopontos.length + ' ecopontos';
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

    var pill = $('.pill[data-filter="' + filter + '"]');
    var categoriaId = pill && pill.getAttribute('data-category-id');
    var busca = filter === 'todos'
      ? Promise.resolve(ecopontos)
      : api('/ecopoints?category_id=' + encodeURIComponent(categoriaId)).then(function (lista) {
          return lista.map(normalizarEcoponto);
        });

    var pedido = ++filtroAtual;
    var grid = $('#ecoGrid');
    grid.classList.add('is-filtering');

    Promise.all([busca, esperar(180)])
      .then(function (r) {
        if (pedido === filtroAtual) renderEcopontos(r[0]);
      })
      .catch(function (erro) {
        if (pedido === filtroAtual) estadoErro(grid, erro.message);
      })
      .then(function () {
        if (pedido === filtroAtual) grid.classList.remove('is-filtering');
      });
  }

  function iniciarEcopontos() {
    var paraFeatured = estadoCarregando($('#featuredGrid'), 'Carregando ecopontos...');
    var paraGrid = estadoCarregando($('#ecoGrid'), 'Carregando ecopontos...');

    currentFilter = 'todos';
    $all('.pill[data-filter]').forEach(function (pill) {
      var active = pill.getAttribute('data-filter') === 'todos';
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-pressed', String(active));
    });

    return Promise.all([carregarCategorias(), carregarEcopontos()])
      .then(function () {
        paraFeatured();
        paraGrid();
        renderFeatured();
        renderEcopontos(ecopontos);
      })
      .catch(function (erro) {
        paraFeatured();
        paraGrid();
        estadoErro($('#featuredGrid'), erro.message);
        estadoErro($('#ecoGrid'), erro.message);
      });
  }

  function fromApi(i) {
    var cat = categorias.filter(function (c) { return c.id === i.category_id; })[0];
    return {
      data: i.scheduled_date,
      ecoponto: i.ecopoint_name,
      icone: cat ? metaMaterial(cat).icon : SVGS.recycle,
      material: i.category_name,
      peso: Number(i.weight_kg),
      pontos: Number(i.ecopoints_earned),
      status: STATUS_LABEL[i.status] || i.status,
      foto: urlFoto(i.photo_path)
    };
  }

  function urlFoto(caminho) {
    if (!caminho) return '';
    return API_BASE.replace(/\/api\/?$/, '') + '/' + encodeURI(String(caminho).replace(/^\/+/, ''));
  }

  function celulaFoto(h) {
    if (!h.foto) return '<span class="history-photo-empty">—</span>';
    return '<a class="history-photo" href="' + escapeHTML(h.foto) + '" target="_blank" rel="noopener" title="Abrir foto do descarte">' +
      '<img src="' + escapeHTML(h.foto) + '" alt="Foto do descarte de ' + escapeHTML(h.material) + '" loading="lazy"></a>';
  }

  function mostrarAvisoExtrato(texto) {
    var aviso = $('#extratoAviso');
    aviso.textContent = texto;
    aviso.hidden = !texto;
  }

  var mensagemHistorico = '';

  function carregarDescartes() {
    mostrarAvisoExtrato('');

    if (!cidadao.email) {
      descartes = [];
      mensagemHistorico = 'Informe seu e-mail acima para consultar seus descartes.';
      return Promise.resolve();
    }

    mensagemHistorico = 'Carregando seus descartes...';
    renderHistorico(false);

    return api('/schedules/citizen/' + encodeURIComponent(cidadao.email))
      .then(function (dados) {
        descartes = (dados.history || []).map(fromApi);
        mensagemHistorico = '';
      })
      .catch(function (erro) {
        descartes = [];
        if (erro.status === 404) {
          mensagemHistorico = 'Nenhum descarte encontrado para ' + cidadao.email + '. Registre um descarte em um ecoponto.';
          return;
        }
        mensagemHistorico = '';
        mostrarAvisoExtrato('Não foi possível carregar seus descartes. ' + erro.message);
      });
  }

  function resgatesDoCidadao() {
    return state.resgates.filter(function (r) { return r.email === cidadao.email; });
  }

  function ativos() {
    return descartes.filter(function (h) { return h.status !== 'Cancelado'; });
  }
  function totalGanho() {
    return ativos().reduce(function (s, h) { return s + h.pontos; }, 0);
  }
  function totalGasto() {
    return resgatesDoCidadao().reduce(function (s, h) { return s - h.pontos; }, 0);
  }
  function recalcSaldo() {
    state.saldo = totalGanho() - totalGasto();
  }

  function renderResumoExtrato() {
    var lista = ativos();
    var ganho = totalGanho();
    var peso = lista.reduce(function (s, h) { return s + h.peso; }, 0);

    var atual = NIVEIS[0];
    var proximo = null;
    NIVEIS.forEach(function (n, i) {
      if (ganho >= n.min) { atual = n; proximo = NIVEIS[i + 1] || null; }
    });
    $all('[data-nivel]').forEach(function (el) {
      el.textContent = 'Cidadão Sustentável • Nível ' + atual.nome;
    });
    $('#extratoProximo').textContent = proximo
      ? 'Continue assim para atingir o Nível ' + proximo.nome + '!'
      : 'Você alcançou o nível máximo!';
    $('#inicioProximo').textContent = proximo
      ? 'Faltam ' + formatPts(proximo.min - ganho) + ' pontos para subir ao Nível ' + proximo.nome + '!'
      : 'Você alcançou o nível máximo!';

    var meses = lista.map(function (h) { return h.data.slice(0, 7); }).sort();
    var ref = meses.length ? meses[meses.length - 1] : '';
    var pesoMes = lista
      .filter(function (h) { return h.data.slice(0, 7) === ref; })
      .reduce(function (s, h) { return s + h.peso; }, 0);
    var pct = Math.min(100, Math.round(pesoMes / META_MENSAL_KG * 100));

    $('#extratoKgMes').textContent = formatKg(pesoMes);
    $('#extratoMetaTexto').textContent = pesoMes.toFixed(1) + ' / ' + META_MENSAL_KG + ' kg';
    $('#inicioMetaTexto').textContent = pct + '%';
    $all('[data-meta]').forEach(function (barra) {
      barra.setAttribute('aria-valuenow', String(pct));
      $('.progress-bar', barra).style.width = pct + '%';
    });

    var impacto = {
      co2: peso * FATORES.co2,
      agua: peso * FATORES.agua,
      energia: peso * FATORES.energia,
      arvores: peso * FATORES.arvores
    };
    var texto = {
      co2: impacto.co2.toFixed(1) + ' kg',
      agua: Math.round(impacto.agua) + ' L',
      energia: impacto.energia.toFixed(1) + ' kWh',
      arvores: impacto.arvores.toFixed(1)
    };
    Object.keys(impacto).forEach(function (k) {
      $all('[data-impact="' + k + '"]').forEach(function (el) { el.textContent = texto[k]; });
      $all('[data-impact-num="' + k + '"]').forEach(function (el) {
        el.textContent = k === 'agua' ? String(Math.round(impacto[k])) : impacto[k].toFixed(1);
      });
    });
  }

  function listaHistorico() {
    return resgatesDoCidadao().concat(descartes).sort(function (a, b) {
      return b.data.localeCompare(a.data);
    });
  }

  function renderHistorico(highlightFirst) {
    var lista = listaHistorico();

    if (!lista.length) {
      $('#historyBody').innerHTML =
        '<tr><td class="empty-row" colspan="7">' + escapeHTML(mensagemHistorico || 'Nenhuma movimentação ainda.') + '</td></tr>';
      return;
    }

    $('#historyBody').innerHTML = lista.map(function (h, i) {
      var saida = h.pontos < 0;
      return (
        '<tr' + (highlightFirst && i === 0 ? ' class="is-new"' : '') + '>' +
          '<td data-label="Data">' + formatDate(h.data) + '</td>' +
          '<td data-label="Ecoponto">' + escapeHTML(h.ecoponto) + '</td>' +
          '<td data-label="Material"><span class="material-cell"><span aria-hidden="true">' + h.icone + '</span> ' + escapeHTML(h.material) + '</span></td>' +
          '<td data-label="Peso (kg)">' + (h.peso ? formatKg(h.peso) : '—') + '</td>' +
          '<td data-label="Pontos" class="' + (saida ? 'pts-minus' : 'pts-plus') + '">' + (saida ? '−' + formatPts(-h.pontos) : '+' + formatPts(h.pontos)) + ' pts</td>' +
          '<td data-label="Status"><span class="status' + (saida ? ' status-redeem' : '') + '">' + escapeHTML(h.status) + '</span></td>' +
          '<td data-label="Foto">' + celulaFoto(h) + '</td>' +
        '</tr>'
      );
    }).join('');

    $all('#historyBody .history-photo img').forEach(function (img) {
      img.addEventListener('error', function () {
        var link = img.parentNode;
        var aviso = document.createElement('span');
        aviso.className = 'history-photo-empty';
        aviso.textContent = 'Indisponível';
        link.parentNode.replaceChild(aviso, link);
      });
    });
  }

  function atualizarExtrato() {
    recalcSaldo();
    saveState();
    renderSaldo(false);
    renderResumoExtrato();
    renderHistorico(false);
  }

  function consultarExtrato(email) {
    salvarCidadao({ email: email.toLowerCase() });
    $('#cidadaoEmail').value = cidadao.email;
    return carregarDescartes().then(atualizarExtrato);
  }

  function initExtrato() {
    var form = $('#cidadaoForm');
    var input = $('#cidadaoEmail');
    var msg = $('#cidadaoMsg');

    input.value = cidadao.email || '';

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var email = input.value.trim();

      if (!isValidEmail(email)) {
        input.classList.add('is-invalid');
        msg.className = 'form-msg is-error';
        msg.textContent = 'Digite um e-mail válido, como carlos@email.com.';
        input.focus();
        return;
      }

      input.classList.remove('is-invalid');
      msg.className = 'form-msg';
      msg.textContent = '';
      var botao = $('button', form);
      botao.disabled = true;
      consultarExtrato(email).then(function () { botao.disabled = false; });
    });

    input.addEventListener('input', function () {
      input.classList.remove('is-invalid');
      msg.textContent = '';
    });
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
            '<span class="reward-cost"><span aria-hidden="true">' + SVGS.coin + '</span> ' + formatPts(r.custo) + ' EcoPoints</span>' +
            '<span class="reward-stock">' + r.estoque + '</span>' +
          '</div>' +
          '<button class="btn btn-primary btn-block" type="button" data-reward="' + r.id + '">Resgatar Benefício</button>' +
        '</article>'
      );
    }).join('');
    reveal($('#rewardGrid'));
  }

  function voucherCode() {
    var used = state.resgates.map(function (h) { return h.voucher; });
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

    if (!cidadao.email) {
      showAlert('error',
        '<strong><span aria-hidden="true">' + SVGS.alert + '</span> Identifique-se primeiro!</strong>' +
        'Informe seu e-mail na tela <a class="text-link" href="#extrato" data-route="extrato">Extrato de Pontos</a> para usar seus EcoPoints.'
      );
      return;
    }

    recalcSaldo();

    if (state.saldo < r.custo) {
      var faltam = r.custo - state.saldo;
      showAlert('error',
        '<strong><span aria-hidden="true">' + SVGS.alert + '</span> Saldo insuficiente!</strong>' +
        'Você possui <strong>' + formatPts(state.saldo) + ' EcoPoints</strong>, mas o item <em>' + r.curto + '</em> requer <strong>' + formatPts(r.custo) + ' EcoPoints</strong>. ' +
        'Faltam <strong>' + formatPts(faltam) + ' pontos</strong> — realize mais descartes nos ecopontos para acumular pontos.'
      );
      return;
    }

    var code = voucherCode();
    state.resgates.unshift({
      email: cidadao.email,
      data: todayISO(),
      ecoponto: 'Catálogo de Recompensas',
      icone: SVGS.gift,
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
      '<strong><span aria-hidden="true">' + SVGS.checkCircle + '</span> Benefício resgatado com sucesso!</strong>' +
      'Você resgatou: <em>' + r.curto + '</em> (−' + formatPts(r.custo) + ' EcoPoints).<br>' +
      'Código do seu Voucher: <span class="voucher-code">' + code + '</span> (apresente no estabelecimento parceiro).'
    );
  }

  var previewURL = null;
  var protocoloPendente = null;
  var dadosPendentes = null;
  var pontosPendentes = 0;

  function preencherEcopontosUpload() {
    var select = $('#upload-ecopoint-name');
    var atual = select.value;
    select.innerHTML = '<option value="">Selecione o ecoponto</option>' +
      ecopontos.map(function (e) {
        return '<option value="' + e.id + '">' + escapeHTML(e.nome) + '</option>';
      }).join('');
    select.value = atual;
  }

  function preencherMateriais() {
    var id = Number($('#upload-ecopoint-name').value);
    var ecoponto = ecopontos.filter(function (e) { return e.id === id; })[0];
    var select = $('#upload-category');
    var atual = select.value;

    select.innerHTML = '<option value="">' + (ecoponto ? 'Selecione o material' : 'Escolha o ecoponto primeiro') + '</option>';
    if (!ecoponto) return;

    ecoponto.categorias.forEach(function (c) {
      var option = document.createElement('option');
      option.value = c.id;
      option.textContent = c.name + ' (' + c.points_per_kg + ' pts/kg)';
      select.appendChild(option);
    });
    select.value = atual;
  }

  function clearUploadPreview() {
    var preview = $('#upload-preview');
    if (previewURL) {
      URL.revokeObjectURL(previewURL);
      previewURL = null;
    }
    preview.removeAttribute('src');
    preview.hidden = true;
  }

  function uploadMessage(texto, tipo) {
    var msg = $('#upload-message');
    msg.textContent = texto;
    msg.className = 'form-msg' + (tipo ? ' is-' + tipo : '');
  }

  function prepararFormulario(ecopontoId) {
    $('#upload-form').reset();
    clearUploadPreview();
    uploadMessage('');
    protocoloPendente = null;
    dadosPendentes = null;

    $('#upload-name').value = cidadao.nome || '';
    $('#upload-email').value = cidadao.email || '';
    $('#upload-date').min = todayISO();
    $('#upload-date').value = todayISO();
    $('#upload-ecopoint-name').value = ecopontoId ? String(ecopontoId) : '';
    preencherMateriais();
  }

  function openUpload(id) {
    prepararFormulario(id);
    history.pushState(null, '', '#upload');
    showScreen('upload', true);
  }

  function validatePhoto(file) {
    var allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    var maxSize = 5 * 1024 * 1024;

    if (!file) return 'Selecione uma imagem.';
    if (allowedTypes.indexOf(file.type) === -1) return 'Formato inválido. Utilize JPG, PNG ou WEBP.';
    if (file.size > maxSize) return 'A imagem deve possuir até 5 MB.';
    return '';
  }

  function criarAgendamento(dados) {
    return api('/schedules', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });
  }

  function enviarFoto(protocolo, foto) {
    var formData = new FormData();
    formData.append('protocol', protocolo);
    formData.append('photo', foto);
    return api('/schedules/upload-photo', { method: 'POST', body: formData });
  }

  function initUpload() {
    var form = $('#upload-form');
    var photo = $('#upload-photo');
    var preview = $('#upload-preview');

    $('#upload-ecopoint-name').addEventListener('change', preencherMateriais);

    $('#ecoGrid').addEventListener('click', function (ev) {
      var button = ev.target.closest('[data-upload]');
      if (button) openUpload(Number(button.getAttribute('data-upload')));
    });

    photo.addEventListener('change', function () {
      clearUploadPreview();
      uploadMessage('');

      var file = photo.files[0];
      if (!file) return;

      var erro = validatePhoto(file);
      if (erro) {
        uploadMessage(erro, 'error');
        photo.value = '';
        return;
      }

      previewURL = URL.createObjectURL(file);
      preview.src = previewURL;
      preview.hidden = false;
    });

    form.addEventListener('submit', async function (ev) {
      ev.preventDefault();

      var file = photo.files[0];
      var erro = validatePhoto(file);
      if (erro) {
        uploadMessage(erro, 'error');
        return;
      }

      var dados = {
        citizen_name: $('#upload-name').value.trim(),
        citizen_email: $('#upload-email').value.trim(),
        ecopoint_id: Number($('#upload-ecopoint-name').value),
        category_id: Number($('#upload-category').value),
        weight_kg: Number($('#upload-weight').value),
        scheduled_date: $('#upload-date').value
      };

      var button = form.querySelector('[type="submit"]');
      button.disabled = true;
      button.textContent = 'Enviando...';

      try {
        if (!protocoloPendente) {
          uploadMessage('Criando agendamento...');
          var agendamento = await criarAgendamento(dados);
          protocoloPendente = agendamento.protocol;
          dadosPendentes = JSON.stringify(dados);
          salvarCidadao({ nome: dados.citizen_name, email: agendamento.citizen_email });
          pontosPendentes = agendamento.ecopoints_earned;
        } else if (dadosPendentes !== JSON.stringify(dados)) {
          throw new Error('O agendamento ' + protocoloPendente + ' já foi criado. Mantenha os mesmos dados e reenvie só a foto.');
        }

        uploadMessage('Enviando foto...');
        await enviarFoto(protocoloPendente, file);

        uploadMessage('Descarte registrado com sucesso! Protocolo: ' + protocoloPendente +
          ' • +' + formatPts(pontosPendentes) + ' EcoPoints', 'success');

        var ecopontoId = dados.ecopoint_id;
        protocoloPendente = null;
        dadosPendentes = null;
        form.reset();
        clearUploadPreview();
        $('#upload-name').value = cidadao.nome || '';
        $('#upload-email').value = cidadao.email || '';
        $('#upload-date').value = todayISO();
        $('#upload-ecopoint-name').value = String(ecopontoId);
        preencherMateriais();

        $('#cidadaoEmail').value = cidadao.email;
        carregarDescartes().then(atualizarExtrato);
      } catch (e) {
        var texto = e.message;
        if (protocoloPendente) {
          texto += ' Protocolo ' + protocoloPendente + ' criado; tente enviar a foto novamente.';
        }
        uploadMessage(texto, 'error');
      } finally {
        button.disabled = false;
        button.textContent = protocoloPendente ? 'Reenviar foto' : 'Confirmar descarte';
      }
    });
  }

  var SCREENS = ['inicio', 'ecopontos', 'extrato', 'recompensas', 'upload'];

  function showScreen(name, focus) {
    if (SCREENS.indexOf(name) === -1) name = 'inicio';

    $all('.screen').forEach(function (s) {
      s.classList.toggle('is-active', s.getAttribute('data-screen') === name);
    });

    var menu = name === 'upload' ? 'ecopontos' : name;
    $all('[data-route]').forEach(function (link) {
      var active = link.getAttribute('data-route') === menu && !link.classList.contains('logo') && !link.classList.contains('btn') && !link.classList.contains('text-link');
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

    var inicial = location.hash.replace('#', '') || 'inicio';
    if (inicial === 'upload') prepararFormulario(null);
    showScreen(inicial, false);
  }

  function applyTheme(theme) {
    var dark = theme === 'dark';
    if (dark) document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');

    var btn = $('#themeToggle');
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro');
    $('span', btn).innerHTML = dark ? SVGS.sun : SVGS.moon;
  }

  function initTheme() {
    applyTheme(storageGet(STORAGE.theme) === 'dark' ? 'dark' : 'light');
    $('#themeToggle').addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      storageSet(STORAGE.theme, next);
    });
  }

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

  function initNewsletter() {
    var overlay = $('#newsletter');
    var form = $('#newsletterForm');
    var input = $('#newsletterEmail');
    var msg = $('#newsletterMsg');

    $('#newsletterClose').addEventListener('click', closeNewsletter);
    overlay.addEventListener('click', function (ev) { if (ev.target === overlay) closeNewsletter(); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closeNewsletter(); });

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
      msg.textContent = 'Inscrição confirmada! Você receberá as novidades da EcoSP.';
      form.querySelector('button').disabled = true;
      setTimeout(closeNewsletter, 1800);
    });

    input.addEventListener('input', function () {
      input.classList.remove('is-invalid');
      msg.textContent = '';
    });

    setTimeout(openNewsletter, NEWSLETTER_MS);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    renderSaldo(false);
    renderRecompensas();
    initExtrato();
    initUpload();

    iniciarEcopontos().then(function () {
      return carregarDescartes();
    }).then(atualizarExtrato);

    $('.filter-bar').addEventListener('click', function (ev) {
      var pill = ev.target.closest('.pill[data-filter]');
      if (pill) setFilter(pill.getAttribute('data-filter'));
    });

    document.addEventListener('click', function (ev) {
      if (ev.target.closest('[data-action="recarregar"]')) iniciarEcopontos();
    });

    $('#rewardGrid').addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-reward]');
      if (btn) redeem(btn.getAttribute('data-reward'));
    });

    initSplash(function () {
      initRouter();
      initNewsletter();
    });
  });
})();
