var NIVEIS = [
  {n:1,nome:'Síntese Silábica',desc:'Une sílabas para formar palavras',cor:'#6C63FF',
   bncc:'EF01LP01',ano:'1º ano',meta:'Esperado consolidado no 1º semestre do 1º ano',
   qs:[
    {p:'Une as sílabas: /CA/ + /SA/',ops:['CASA','CAMA','CANA','CARA'],ok:0},
    {p:'Une as sílabas: /ME/ + /SA/',ops:['MELA','MESA','META','MEGA'],ok:1},
    {p:'Une as sílabas: /BO/ + /LA/',ops:['BOLA','BELA','BOCA','MOLA'],ok:0},
    {p:'Une as sílabas: /PA/ + /TO/',ops:['GATO','PATO','MATO','FATO'],ok:1},
    {p:'Une as sílabas: /LI/ + /VRO/',ops:['LIVRO','LINDO','LIGRO','LIVRE'],ok:0},
    {p:'Une as sílabas: /PE/ + /LE/',ops:['PELE','PELO','PENA','PECA'],ok:0},
    {p:'Une as sílabas: /JA/ + /NE/ + /LA/',ops:['JANELA','CANELA','PANELA','GAZELA'],ok:0},
    {p:'Une as sílabas: /MA/ + /RI/ + /PO/ + /SA/',ops:['MARIPOSA','MACARRÃO','MARINHOS','MARIMBA'],ok:0}
  ]},
  {n:2,nome:'Segmentação Silábica',desc:'Conta as sílabas de uma palavra',cor:'#06D6A0',bncc:'EF01LP02',ano:'1º ano',meta:'Esperado consolidado no 1º ano',
   qs:[
    {p:'Quantas sílabas tem BOLA?',ops:['1','2','3','4'],ok:1},
    {p:'Quantas sílabas tem SOL?',ops:['1','2','3','4'],ok:0},
    {p:'Quantas sílabas tem ESCOLA?',ops:['2','3','4','5'],ok:1},
    {p:'Quantas sílabas tem BORBOLETA?',ops:['3','4','5','6'],ok:1},
    {p:'Quantas sílabas tem TELEFONE?',ops:['3','4','5','6'],ok:1}
  ]},
  {n:3,nome:'Identificação de Rimas',desc:'Reconhece palavras que rimam',cor:'#F59E0B',bncc:'EF01LP01',ano:'Pré-escola/1º ano',meta:'Precursor da consciência fonológica',
   qs:[
    {p:'Qual rima com GATO?',ops:['PATO','BOLA','CASA','MAPA'],ok:0},
    {p:'Qual rima com FLOR?',ops:['CASA','COR','BOLA','GATO'],ok:1},
    {p:'Qual rima com FADA?',ops:['BOLA','CAMA','NADA','GATO'],ok:2},
    {p:'SAPATO rima com PATO?',ops:['Sim','Não'],ok:0},
    {p:'Qual rima com PEIXE?',ops:['GATO','LEITE','BOLA','CASA'],ok:1}
  ]},
  {n:4,nome:'Produção de Rimas',desc:'Encontra palavras que rimam',cor:'#EF4444',bncc:'EF01LP01',ano:'Pré-escola/1º ano',meta:'Precursor da leitura — sensibilidade ao padrão sonoro',
   qs:[
    {p:'Qual rima com CAMA?',ops:['FAMA','BOLA','GATO','CASA'],ok:0},
    {p:'Qual rima com PATO?',ops:['BOLA','GATO','FADA','CASA'],ok:1},
    {p:'Qual rima com BOLA?',ops:['GATO','FADA','MOLA','CAMA'],ok:2},
    {p:'Qual rima com LUA?',ops:['GATO','BOLA','CAMA','RUA'],ok:3},
    {p:'Qual rima com MAR?',ops:['GATO','BAR','BOLA','CASA'],ok:1}
  ]},
  {n:5,nome:'Segmentação Fonêmica',desc:'Conta os fonemas de uma palavra',cor:'#8B5CF6',bncc:'EF01LP03',ano:'1º ano',meta:'Fundamental para decodificação — esperado no 1º ano',
   qs:[
    {p:'Quantos sons tem PAI?',ops:['2','3','4','5'],ok:1},
    {p:'Quantos sons tem SOL?',ops:['2','3','4','5'],ok:1},
    {p:'Quantos sons tem CASA?',ops:['3','4','5','6'],ok:1},
    {p:'Quantos sons tem FLOR?',ops:['3','4','5','6'],ok:0},
    {p:'Quantos sons tem GATO?',ops:['3','4','5','6'],ok:1}
  ]},
  {n:6,nome:'Identificação Fonêmica',desc:'Identifica fonema inicial',cor:'#06D6A0',bncc:'EF01LP03',ano:'1º ano',meta:'Consciência fonêmica — base do método fônico',
   qs:[
    {p:'Qual o primeiro som de BOLA?',ops:['/B/','V/','P/','/M/'],ok:0},
    {p:'BOLA e BOTA começam igual?',ops:['Sim','Não'],ok:0},
    {p:'CASA e GATO começam igual?',ops:['Sim','Não'],ok:1},
    {p:'Qual começa com /P/?',ops:['GATO','PATO','BOLA','FADA'],ok:1},
    {p:'Qual começa com /M/?',ops:['PATO','BOLA','MESA','GATO'],ok:2}
  ]},
  {n:7,nome:'Manipulação Silábica',desc:'Remove ou troca sílabas',cor:'#F59E0B',bncc:'EF02LP01',ano:'1º-2º ano',meta:'Consciência silábica avançada — esperada no 2º ano',
   qs:[
    {p:'SAPATO sem SA fica?',ops:['PATO','GATO','BOLA','MATO'],ok:0},
    {p:'BORRACHA sem BOR fica?',ops:['RACHA','ACHA','LOCHA','GACHA'],ok:0},
    {p:'CADERNO sem CA fica?',ops:['DERNO','BERNO','CERNO','AERNO'],ok:0},
    {p:'TELEFONE sem TE fica?',ops:['LEFONE','AFONE','BEFONE','CEFONE'],ok:0},
    {p:'MARIPOSA sem POSA fica?',ops:['MARI','MARA','MARE','MARU'],ok:0}
  ]},
  {n:8,nome:'Manipulação Fonêmica',desc:'Remove ou troca fonemas',cor:'#EF4444',bncc:'EF02LP02',ano:'2º ano',meta:'Nível mais avançado — preditor forte de fluência leitora',
   qs:[
    {p:'PATO sem /P/ fica?',ops:['ATO','OTO','ITO','UTO'],ok:0},
    {p:'BOLA sem /B/ fica?',ops:['OLA','ALA','ILA','ULA'],ok:0},
    {p:'FLOR troca /F/ por /C/?',ops:['CLOR','OLOR','BLOR','DLOR'],ok:0},
    {p:'SOL sem /S/ fica?',ops:['OL','AL','IL','UL'],ok:0},
    {p:'GATO troca /G/ por /P/?',ops:['PATO','BATO','MATO','FATO'],ok:0}
  ]}
];

var S = {nv:0, qi:0, ac:0, er:0, blk:false};

function pg(id) {
  var pgs = document.querySelectorAll('.pg');
  for (var i = 0; i < pgs.length; i++) pgs[i].classList.remove('on');
  document.getElementById(id).classList.add('on');
  window.scrollTo(0,0);
}

function irMenu() { pg('pg-menu'); }

// Montar lista de níveis
(function() {
  var lista = document.getElementById('lista-niveis');
  var html = '';
  for (var i = 0; i < NIVEIS.length; i++) {
    var n = NIVEIS[i];
    html += '<div class="nivel" style="border-left-color:' + n.cor + '" onclick="iniciar(' + i + ')">' +
      '<div class="nivel-tit">' + n.n + '. ' + n.nome + '</div>' +
      '<div class="nivel-desc">' + n.desc + ' · 5 questões</div>' +
      '</div>';
  }
  lista.innerHTML = html;
})();

function iniciar(idx) {
  var nv = NIVEIS[idx];
  S = {nv:idx, qi:0, ac:0, er:0, blk:false};
  document.getElementById('j-tot').textContent = nv.qs.length;
  document.getElementById('j-nivel-nome').textContent = 'Nível ' + nv.n;
  document.getElementById('j-nivel-nome').style.background = nv.cor + '33';
  pg('pg-jogo');
  renderQ();
}

function renderQ() {
  if (S.qi >= NIVEIS[S.nv].qs.length) { finalizar(); return; }
  var q = NIVEIS[S.nv].qs[S.qi];
  var nv = NIVEIS[S.nv];
  S.blk = false;
  document.getElementById('j-num').textContent = S.qi + 1;
  document.getElementById('j-plac').innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> ' + S.ac + ' · <svg class="icon" aria-hidden="true"><use href="#i-x"/></svg> ' + S.er;
  document.getElementById('j-prog').style.width = Math.round(S.qi / NIVEIS[S.nv].qs.length * 100) + '%';
  var fb = document.getElementById('j-fb');
  fb.className = 'fb';
  var html =
    '<div class="pcard" style="border-color:' + nv.cor + '66;background:' + nv.cor + '15">' +
    '<div class="pbadge" style="background:' + nv.cor + '">' + nv.nome + '</div>' +
    '<div class="ptext">' + q.p + '</div>' +
    '</div>' +
    '<div class="ops">';
  for (var i = 0; i < q.ops.length; i++) {
    html += '<div class="op" data-ok="' + (i === q.ok ? '1' : '0') + '" onclick="resp(this)">' + q.ops[i] + '</div>';
  }
  html += '</div>';
  document.getElementById('j-body').innerHTML = html;
}

function resp(el) {
  if (S.blk) return;
  S.blk = true;
  var all = document.querySelectorAll('#j-body .op');
  for (var i = 0; i < all.length; i++) all[i].onclick = null;
  var ok = el.getAttribute('data-ok') === '1';
  el.classList.add(ok ? 'certa' : 'errada');
  if (!ok) {
    var corr = document.querySelector('#j-body .op[data-ok="1"]');
    if (corr) corr.classList.add('certa');
    S.er++;
  } else { S.ac++; }
  var fb = document.getElementById('j-fb');
  fb.className = 'fb ' + (ok ? 'ok' : 'err');
  fb.innerHTML = ok ? '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> Correto!' : '<svg class="icon" aria-hidden="true"><use href="#i-x"/></svg> Tente na próxima!';
  document.getElementById('j-plac').innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> ' + S.ac + ' · <svg class="icon" aria-hidden="true"><use href="#i-x"/></svg> ' + S.er;
  S.qi++;
  setTimeout(renderQ, ok ? 1200 : 1800);
}

function finalizar() {
  pg('pg-res');
  var tot = NIVEIS[S.nv].qs.length;
  var pct = Math.round(S.ac / tot * 100);
  var nv = NIVEIS[S.nv];
  document.getElementById('r-ic').innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-' + (pct >= 80 ? 'trofeu' : pct >= 60 ? 'estrela' : 'alvo') + '"/></svg>';
  document.getElementById('r-tit').textContent = pct >= 80 ? 'Excelente!' : pct >= 60 ? 'Muito Bem!' : 'Continue Praticando!';
  document.getElementById('r-sub').textContent = nv.nome + ' · ' + tot + ' questões · ' + pct + '% de acertos';
  document.getElementById('r-ac').textContent = S.ac;
  document.getElementById('r-er').textContent = S.er;
  document.getElementById('r-pc').textContent = pct + '%';
  var nivel, intervencao;
  if (pct >= 80) {
    nivel = 'Consolidada';
    intervencao = 'Habilidade de ' + nv.nome.toLowerCase() + ' consolidada! Avançar para o próximo nível do CONFIAS.';
  } else if (pct >= 60) {
    nivel = 'Em desenvolvimento';
    intervencao = 'Habilidade em desenvolvimento. Retomar com atividades lúdicas de ' + nv.nome.toLowerCase() + ' com suporte.';
  } else {
    nivel = 'Não consolidada';
    intervencao = 'Dificuldade em ' + nv.nome.toLowerCase() + '. Intervenção dirigida recomendada antes de avançar. Retomar nível anterior.';
  }
  var ia = '<strong>Nível ' + nv.n + ' — ' + nv.nome + '</strong><br>' +
    'Desempenho: <strong>' + nivel + '</strong> (' + pct + '%)<br>' +
    (nv.bncc ? 'BNCC: <strong>' + nv.bncc + '</strong><br>' : '') +
    (nv.meta ? 'Meta: ' + nv.meta + '<br>' : '') +
    intervencao;
  document.getElementById('r-ia').innerHTML = ia;
}
