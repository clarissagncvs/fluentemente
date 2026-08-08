var TEMAS = {
  cores:    [{e:'🔴',n:'vermelho'},{e:'🔵',n:'azul'},{e:'🟡',n:'amarelo'},{e:'🟢',n:'verde'},{e:'🟠',n:'laranja'}],
  animais:  [{e:'🐱',n:'gato'},{e:'🐶',n:'cachorro'},{e:'🐟',n:'peixe'},{e:'🌸',n:'flor'},{e:'🏠',n:'casa'}],
  numeros:  [{e:'1',n:'um'},{e:'2',n:'dois'},{e:'3',n:'três'},{e:'4',n:'quatro'},{e:'5',n:'cinco'}],
  letras:   [{e:'A',n:'a'},{e:'B',n:'bê'},{e:'C',n:'cê'},{e:'D',n:'dê'},{e:'E',n:'ê'}],
  dinos:    [{e:'🦕',n:'dino'},{e:'🦖',n:'T-Rex'},{e:'🐊',n:'croc'},{e:'🦎',n:'lagarto'},{e:'🐢',n:'tartaruga'}],
  herois:   [{e:'🦸',n:'herói'},{e:'🦹',n:'vilão'},{e:'🧙',n:'mago'},{e:'🥷',n:'ninja'},{e:'🤖',n:'robô'}],
  frutas:   [{e:'🍎',n:'maçã'},{e:'🍌',n:'banana'},{e:'🍇',n:'uva'},{e:'🍓',n:'morango'},{e:'🍊',n:'laranja'}],
  natureza: [{e:'🌳',n:'árvore'},{e:'🦋',n:'borboleta'},{e:'🌊',n:'onda'},{e:'⭐',n:'estrela'},{e:'🌺',n:'flor'}]
};

var S = {seq:[], idx:0, timer:null, inicio:0, tempo:0};

function pg(id) {
  var pgs = document.querySelectorAll('.pg');
  for (var i = 0; i < pgs.length; i++) pgs[i].classList.remove('on');
  document.getElementById(id).classList.add('on');
  window.scrollTo(0,0);
}

function iniciar() {
  var tema = document.getElementById('cfg-tema').value;
  var rep = parseInt(document.getElementById('cfg-rep').value);
  var base = TEMAS[tema];
  var seq = [];
  for (var r = 0; r < rep; r++) {
    var emb = base.slice().sort(function() { return Math.random() - 0.5; });
    for (var i = 0; i < emb.length; i++) seq.push(emb[i]);
  }
  S = {seq:seq, idx:0, timer:null, inicio:Date.now(), tempo:0};
  pg('pg-jogo');
  renderGrid();
  S.timer = setInterval(function() {
    S.tempo = (Date.now() - S.inicio) / 1000;
    document.getElementById('j-timer').textContent = S.tempo.toFixed(1) + 's';
  }, 100);
}

function renderGrid() {
  var html = '';
  for (var i = 0; i < S.seq.length; i++) {
    var item = S.seq[i];
    var cls = 'item' + (i === S.idx ? ' atual' : i < S.idx ? ' lido' : '');
    html += '<div class="' + cls + '" onclick="tocar(' + i + ')">' +
      '<span class="item-em">' + item.e + '</span>' +
      '<span class="item-nm">' + item.n + '</span>' +
      '</div>';
  }
  document.getElementById('j-grid').innerHTML = html;
}

function tocar(i) {
  if (i !== S.idx) return;
  S.idx++;
  if (S.idx >= S.seq.length) { finalizar(); return; }
  renderGrid();
}

function parar() {
  if (S.timer) clearInterval(S.timer);
  pg('pg-cfg');
}

function finalizar() {
  if (S.timer) clearInterval(S.timer);
  var tempo = S.tempo || (Date.now() - S.inicio) / 1000;
  var itens = S.idx;
  var velMin = itens > 0 ? Math.round(itens / tempo * 60) : 0;
  pg('pg-res');
  document.getElementById('r-sub').textContent = itens + ' itens em ' + tempo.toFixed(1) + 's';
  document.getElementById('r-tempo').textContent = tempo.toFixed(1) + 's';
  document.getElementById('r-itens').textContent = itens;
  document.getElementById('r-vel').textContent = velMin;
  // Benchmarks por idade (Wolf & Bowers, estudos brasileiros)
  var idadeEl = document.getElementById('cfg-idade');
  var idade = idadeEl ? parseInt(idadeEl.value) : 7;
  var benchRAN = {6:28, 7:38, 8:48, 9:58, 10:65, 11:72};
  var esperado = benchRAN[idade] || 48;
  var perfil, intervencao;

  if (velMin >= esperado * 1.2) {
    perfil = 'Nomeação rápida fluente — acima do esperado';
    intervencao = 'Excelente automatização lexical. Baixo risco de dislexia por via RAN.';
  } else if (velMin >= esperado * 0.85) {
    perfil = 'Nomeação rápida adequada para a idade';
    intervencao = 'Velocidade dentro do esperado. Monitorar evolução semestral.';
  } else if (velMin >= esperado * 0.6) {
    perfil = 'Nomeação lenta — abaixo do esperado';
    intervencao = 'Possível impacto na fluência leitora. Investigar outros indicadores de dislexia (CF, memória fonológica, fluência).';
  } else {
    perfil = 'Nomeação muito lenta — significativamente abaixo';
    intervencao = 'Sinal de alerta para dislexia. Avaliar com bateria completa. RAN lento + CF deficitária = alto risco.';
  }

  var ia = '🤖 <strong>RAN: ' + velMin + ' itens/min</strong><br>' +
    '📊 Esperado para ' + idade + ' anos: <strong>' + esperado + '+ it/min</strong><br>' +
    '🎯 Perfil: <strong>' + perfil + '</strong><br>' +
    '📋 BNCC relacionada: EF01LP03 / EF02LP03 (fluência leitora)<br>' +
    '💡 ' + intervencao;
  document.getElementById('r-ia').innerHTML = ia;
}
