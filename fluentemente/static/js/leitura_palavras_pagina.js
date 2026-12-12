/* FluenteMente — liga a página Leitura de Palavras ao banco de leitura_palavras.js */
(function () {
  'use strict';

  var $ = function (sel) { return document.querySelector(sel); };
  var $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  var S = {
    modo: 'palavras_canonicas',
    ano: 1,
    tempo: 0,
    qs: [],
    qi: 0,
    ac: 0,
    hes: 0,
    er: 0,
    xp: 0,
    registros: [],
    bloqueado: true,
    timer: null,
    restante: 0
  };

  function base() { return window.AtividadeBase || {}; }
  function mostrar(id) { if (base().showScreen) base().showScreen(id); }

  function limparTimer() {
    if (S.timer) { clearInterval(S.timer); S.timer = null; }
  }

  function selecionarModo(modo, el) {
    if (!window.BANCO || !BANCO[modo]) return;
    S.modo = modo;
    $$('.menu-option').forEach(function (o) {
      var ativo = o === el;
      o.classList.toggle('modo-ativo', ativo);
      o.setAttribute('aria-pressed', ativo ? 'true' : 'false');
    });
  }

  function iniciarAtividade() {
    var cfg = window.BANCO && BANCO[S.modo];
    if (!cfg) return;

    var ano = parseInt(($('#sel-ano') || {}).value, 10) || 1;
    var qtd = parseInt(($('#sel-qtd') || {}).value, 10) || 20;
    var tempo = parseInt(($('#sel-tempo') || {}).value, 10) || 0;
    var itens = (cfg.itens[ano] || cfg.itens[1]).slice();

    for (var i = itens.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = itens[i]; itens[i] = itens[j]; itens[j] = t;
    }

    S.ano = ano;
    S.tempo = tempo;
    S.qs = itens.slice(0, Math.min(qtd, itens.length));
    S.qi = 0; S.ac = 0; S.hes = 0; S.er = 0; S.xp = 0;
    S.registros = [];

    var clinico = $('#clinical-progress');
    if (clinico) clinico.innerHTML = '';

    if (base().setProgress) base().setProgress(0, S.qs.length);
    if (base().updateScore) base().updateScore(0, 0, 0);
    if (base().updateXP) base().updateXP(0);

    mostrar('screen-jogo');
    renderItem();
  }

  function mostrarDica() {
    var q = S.qs[S.qi];
    var el = $('#item-hint');
    if (!q || !el) return;
    var txt = q.dica || '';
    if (S.tempo > 0) txt += (txt ? ' · ' : '') + S.restante + 's';
    el.textContent = txt;
  }

  function renderItem() {
    limparTimer();
    if (S.qi >= S.qs.length) { finalizar(); return; }

    var cfg = window.BANCO[S.modo];
    var q = S.qs[S.qi];
    var isFrase = S.modo === 'frases';

    var badge = $('#item-badge');
    if (badge) badge.textContent = isFrase ? 'Frase' : 'Palavra';

    var inst = $('#item-instruction');
    if (inst) inst.textContent = cfg.inst;

    var conteudo = $('#item-content');
    if (conteudo) {
      conteudo.textContent = q.texto;
      conteudo.classList.toggle('frase', isFrase);
    }

    var sil = $('#item-syllables');
    if (sil) sil.textContent = (!isFrase && q.sil) ? q.sil : '';

    S.bloqueado = false;
    $$('.reg-btn').forEach(function (b) {
      b.classList.remove('selected');
      b.setAttribute('aria-checked', 'false');
    });
    var prox = $('#btn-proximo');
    if (prox) prox.disabled = true;

    if (base().setProgress) base().setProgress(S.qi + 1, S.qs.length);
    if (base().updateScore) base().updateScore(S.ac, S.hes, S.er);
    if (base().updateXP) base().updateXP(S.xp);

    if (S.tempo > 0) {
      S.restante = S.tempo;
      mostrarDica();
      S.timer = setInterval(function () {
        S.restante--;
        mostrarDica();
        if (S.restante <= 0) { limparTimer(); registrar('errou'); }
      }, 1000);
    } else {
      mostrarDica();
    }
  }

  function registrar(tipo) {
    if (S.bloqueado) return;
    S.bloqueado = true;
    limparTimer();

    $$('.reg-btn').forEach(function (b) {
      if (b.getAttribute('data-valor') === tipo) {
        b.classList.add('selected');
        b.setAttribute('aria-checked', 'true');
      }
    });

    S.registros.push(tipo);
    if (tipo === 'certo') { S.ac++; S.xp += 10; }
    else if (tipo === 'hesitou') { S.hes++; S.xp += 5; }
    else if (tipo === 'errou') { S.er++; }

    if (base().updateScore) base().updateScore(S.ac, S.hes, S.er);
    if (base().updateXP) base().updateXP(S.xp);
    if (base().addClinicalProgressItem) base().addClinicalProgressItem(tipo);

    var prox = $('#btn-proximo');
    if (prox) prox.disabled = false;
  }

  function avancar() {
    if (!S.bloqueado) return;
    S.qi++;
    renderItem();
  }

  function tituloLimpo(label) {
    return (label || '').replace(/^[^A-Za-zÀ-ÿ]+/, '');
  }

  function finalizar() {
    limparTimer();
    var total = S.qs.length || 1;
    var cfg = window.BANCO[S.modo];
    var pct = Math.round(S.ac / total * 100);

    var itens = S.qs.map(function (q, i) {
      return { texto: q.texto, tipo: S.registros[i] || 'skip' };
    });

    var nivel = pct >= 80 ? 'Fluente' : pct >= 60 ? 'Em desenvolvimento' : pct >= 40 ? 'Inicial' : 'Pré-leitor';
    var insight = 'Nível de leitura: <b>' + nivel + '</b>. ';
    if (S.er > total * 0.4) {
      insight += 'Muitos erros neste tipo de leitura. Retome a correspondência entre letra e som com atividades curtas e diárias.';
    } else if (S.hes > S.ac) {
      insight += 'A decodificação ainda não está automática. Mais exposição a este tipo de palavra ajuda a ganhar fluência.';
    } else {
      insight += 'Boa precisão. Aumente aos poucos o tempo e a quantidade de itens para consolidar a fluência.';
    }

    if (base().showResultado) {
      base().showResultado({
        certo: S.ac,
        hesitou: S.hes,
        errou: S.er,
        xp: S.xp,
        titulo: tituloLimpo(cfg.label),
        subtitulo: total + ' itens · ' + S.ac + ' corretos · ' + S.hes + ' com hesitação · ' + S.er + ' erros',
        itens: itens,
        insight: insight
      });
    }
  }

  function voltarAoMenu() {
    limparTimer();
    S.bloqueado = true;
    mostrar('screen-menu');
  }

  function init() {
    var opcoes = $$('.menu-option');
    if (opcoes.length) selecionarModo(opcoes[0].getAttribute('data-modo'), opcoes[0]);

    opcoes.forEach(function (op) {
      op.addEventListener('click', function (ev) {
        ev.preventDefault();
        selecionarModo(op.getAttribute('data-modo'), op);
      });
    });

    $$('.reg-btn').forEach(function (b) {
      b.addEventListener('click', function () { registrar(b.getAttribute('data-valor')); });
    });

    var prox = $('#btn-proximo');
    if (prox) prox.addEventListener('click', avancar);

    var voltar = $('#btn-voltar-menu');
    if (voltar) voltar.addEventListener('click', voltarAoMenu);

    var nova = $('#btn-nova-atividade');
    if (nova) nova.addEventListener('click', voltarAoMenu);

    window.iniciarAtividade = iniciarAtividade;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
