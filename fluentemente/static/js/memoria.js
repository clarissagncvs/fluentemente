var BANCO = {
  letras:  ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','R','S','T','V'],
  numeros: ['1','2','3','4','5','6','7','8','9'],
  palavras:['casa','bola','gato','mesa','fada','pato','lobo','cama','fogo','nuvem','peixe','leão']
};

var S = {rod:0,maxRod:6,ac:0,er:0,span:2,seq:[],opcoes:[],correta:'',tipo:'letras'};

function pg(id) {
  var pgs = document.querySelectorAll('.pg');
  for (var i = 0; i < pgs.length; i++) pgs[i].classList.remove('on');
  document.getElementById(id).classList.add('on');
  window.scrollTo(0,0);
}

function iniciar() {
  S = {rod:0, maxRod:parseInt(document.getElementById('cfg-rod').value),
    ac:0, er:0, span:2, seq:[], opcoes:[], correta:'',
    tipo:document.getElementById('cfg-tipo').value};
  document.getElementById('j-tot').textContent = S.maxRod;
  pg('pg-jogo');
  novaRodada();
}

function novaRodada() {
  S.seq = []; S.opcoes = []; S.correta = '';
  document.getElementById('j-rod').textContent = S.rod + 1;
  document.getElementById('j-plac').innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> ' + S.ac + ' · <svg class="icon" aria-hidden="true"><use href="#i-x"/></svg> ' + S.er;
  document.getElementById('j-span').textContent = S.span;
  document.getElementById('j-prog').style.width = Math.round(S.rod / S.maxRod * 100) + '%';
  document.getElementById('j-inst').textContent = 'Memorize a sequência';
  document.getElementById('j-itens').innerHTML = '';
  document.getElementById('j-ops').innerHTML = '';
  var btn = document.getElementById('j-btn-ver');
  btn.style.display = 'block';
  btn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-olho"/></svg> Ver sequência';
  btn.onclick = mostrarSeq;
}

function mostrarSeq() {
  var banco = BANCO[S.tipo];
  var seq = [];
  for (var i = 0; i < S.span; i++) {
    seq.push(banco[Math.floor(Math.random() * banco.length)]);
  }
  S.seq = seq;
  var html = '';
  for (var i = 0; i < seq.length; i++) {
    html += '<div class="seq-item">' + seq[i] + '</div>';
  }
  document.getElementById('j-itens').innerHTML = html;
  document.getElementById('j-inst').textContent = 'Lembre esta sequência!';
  var btn = document.getElementById('j-btn-ver');
  btn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> Memoriei! Responder';
  btn.onclick = pedirResposta;
}

function pedirResposta() {
  S.correta = S.seq.join(' · ');
  document.getElementById('j-itens').innerHTML = '';
  document.getElementById('j-inst').textContent = 'Qual era a sequência?';
  document.getElementById('j-btn-ver').style.display = 'none';
  var banco = BANCO[S.tipo];
  var tam = S.seq.length;
  var opcoes = [S.correta];
  var t = 0;
  while (opcoes.length < 4 && t < 40) {
    t++;
    var dist = [];
    for (var i = 0; i < tam; i++) dist.push(banco[Math.floor(Math.random() * banco.length)]);
    var d = dist.join(' · ');
    if (d !== S.correta && opcoes.indexOf(d) < 0) opcoes.push(d);
  }
  S.opcoes = opcoes.sort(function() { return Math.random() - 0.5; });
  var html = '';
  for (var i = 0; i < S.opcoes.length; i++) {
    html += '<div class="op" data-idx="' + i + '" onclick="resp(this)">' + S.opcoes[i] + '</div>';
  }
  document.getElementById('j-ops').innerHTML = html;
}

function resp(el) {
  var all = document.querySelectorAll('#j-ops .op');
  for (var i = 0; i < all.length; i++) all[i].onclick = null;
  var idx = parseInt(el.getAttribute('data-idx'));
  var ok = S.opcoes[idx] === S.correta;
  el.classList.add(ok ? 'certa' : 'errada');
  if (!ok) {
    for (var i = 0; i < all.length; i++) {
      if (S.opcoes[parseInt(all[i].getAttribute('data-idx'))] === S.correta) {
        all[i].classList.add('certa');
      }
    }
    S.er++;
  } else {
    S.ac++;
    if (S.rod % 2 === 1) S.span++;
  }
  document.getElementById('j-plac').innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> ' + S.ac + ' · <svg class="icon" aria-hidden="true"><use href="#i-x"/></svg> ' + S.er;
  document.getElementById('j-span').textContent = S.span;
  S.rod++;
  setTimeout(function() {
    if (S.rod >= S.maxRod) { finalizar(); }
    else { novaRodada(); }
  }, ok ? 1200 : 1800);
}

function finalizar() {
  pg('pg-res');
  var pct = Math.round(S.ac / S.maxRod * 100);
  document.getElementById('r-ic').innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-' + (pct >= 80 ? 'trofeu' : pct >= 60 ? 'estrela' : 'alvo') + '"/></svg>';
  document.getElementById('r-tit').textContent = pct >= 80 ? 'Excelente!' : pct >= 60 ? 'Muito Bem!' : 'Continue Praticando!';
  document.getElementById('r-sub').textContent = S.maxRod + ' rodadas · ' + pct + '% · Span máx: ' + S.span;
  document.getElementById('r-ac').textContent = S.ac;
  document.getElementById('r-er').textContent = S.er;
  document.getElementById('r-span').textContent = S.span;
  // Benchmarks de span fonológico por idade (Gathercole et al.)
  var idadeEl = document.getElementById('cfg-idade');
  var idade = idadeEl ? parseInt(idadeEl.value) : 7;
  var benchSpan = {5:2, 6:3, 7:4, 8:4, 9:5, 10:5, 11:6};
  var spanEsperado = benchSpan[idade] || 4;
  var perfil, intervencao, bnccRel;

  if (S.span >= spanEsperado + 1) {
    perfil = 'Memória fonológica acima do esperado';
    intervencao = 'Excelente capacidade de armazenamento fonológico. Favorece aquisição de vocabulário e leitura.';
  } else if (S.span >= spanEsperado) {
    perfil = 'Memória fonológica adequada para ' + idade + ' anos';
    intervencao = 'Span dentro do esperado (Gathercole et al.). Monitorar semestralmente.';
  } else if (S.span >= spanEsperado - 1) {
    perfil = 'Memória fonológica abaixo do esperado';
    intervencao = 'Span menor que o esperado para ' + idade + ' anos. Investigar com avaliação complementar de memória de trabalho verbal.';
  } else {
    perfil = 'Memória fonológica significativamente reduzida';
    intervencao = 'Span muito abaixo do esperado. Possível déficit de memória de trabalho — alto impacto na aprendizagem da leitura e escrita. Encaminhamento para avaliação neuropsicológica recomendado.';
  }

  bnccRel = 'EF01LP01 / EF01LP02 — consciência fonológica e retenção de sequências sonoras';

  var ia = '<strong>Span fonológico: ' + S.span + ' itens</strong><br>' +
    'Esperado para ' + idade + ' anos: <strong>' + spanEsperado + ' itens</strong> (Gathercole et al.)<br>' +
    'Perfil: <strong>' + perfil + '</strong><br>' +
    'BNCC: ' + bnccRel + '<br>' +
    intervencao;
  document.getElementById('r-ia').innerHTML = ia;
}
