// ==================== BANCO DE QUESTÕES ====================
var BANCO = {
  1: {
    bncc: {
      titulo: '1º ano — Números e Operações',
      desc: 'Contagem, adição e subtração com números até 20. Situações do cotidiano com agrupamento e separação.',
      habs: ['EF01MA03','EF01MA06','EF01MA07','EF01MA08','EF01MA09']
    },
    cats: ['Adição','Subtração','Problema'],
    questoes: [
      // ADIÇÃO
      {cat:'Adição',bncc:'EF01MA06',conta:'3 + 4 = ?',ops:['7','6','8','5'],ok:0,fb:'3 + 4 = 7. Somamos as duas quantidades juntas.'},
      {cat:'Adição',bncc:'EF01MA06',conta:'5 + 5 = ?',ops:['10','9','11','8'],ok:0,fb:'5 + 5 = 10. É o dobro de 5!'},
      {cat:'Adição',bncc:'EF01MA06',conta:'6 + 3 = ?',ops:['9','8','10','7'],ok:0,fb:'6 + 3 = 9.'},
      {cat:'Adição',bncc:'EF01MA07',conta:'8 + 2 = ?',ops:['10','9','11','12'],ok:0,fb:'8 + 2 = 10. Completamos a dezena!'},
      {cat:'Adição',bncc:'EF01MA06',conta:'4 + 4 = ?',ops:['8','7','9','6'],ok:0,fb:'4 + 4 = 8. É o dobro de 4.'},
      {cat:'Adição',bncc:'EF01MA06',conta:'7 + 3 = ?',ops:['10','9','11','8'],ok:0,fb:'7 + 3 = 10.'},
      // SUBTRAÇÃO
      {cat:'Subtração',bncc:'EF01MA08',conta:'9 − 3 = ?',ops:['6','5','7','4'],ok:0,fb:'9 − 3 = 6. Tiramos 3 de 9.'},
      {cat:'Subtração',bncc:'EF01MA08',conta:'10 − 4 = ?',ops:['6','5','7','8'],ok:0,fb:'10 − 4 = 6.'},
      {cat:'Subtração',bncc:'EF01MA08',conta:'8 − 5 = ?',ops:['3','4','2','6'],ok:0,fb:'8 − 5 = 3.'},
      {cat:'Subtração',bncc:'EF01MA09',conta:'7 − 2 = ?',ops:['5','4','6','3'],ok:0,fb:'7 − 2 = 5.'},
      {cat:'Subtração',bncc:'EF01MA08',conta:'6 − 6 = ?',ops:['0','1','2','6'],ok:0,fb:'6 − 6 = 0. Quando tiramos tudo, sobra zero!'},
      // PROBLEMAS
      {cat:'Problema',bncc:'EF01MA09',enun:'Ana tinha 5 balas. Ganhou mais 3 balas. Quantas balas ela tem agora?',ops:['8','7','9','6'],ok:0,fb:'5 + 3 = 8 balas. Ana ganhou mais, então somamos.'},
      {cat:'Problema',bncc:'EF01MA09',enun:'Pedro tinha 9 figurinhas. Deu 4 para o amigo. Quantas ficaram com Pedro?',ops:['5','4','6','3'],ok:0,fb:'9 − 4 = 5 figurinhas. Pedro deu, então subtraímos.'},
      {cat:'Problema',bncc:'EF01MA09',enun:'Na caixa havia 6 lápis vermelhos e 4 lápis azuis. Quantos lápis há na caixa?',ops:['10','9','8','11'],ok:0,fb:'6 + 4 = 10 lápis no total.'},
      {cat:'Problema',bncc:'EF01MA09',enun:'Maria colocou 7 ovos na cesta. Caíram 2 ovos. Quantos restaram?',ops:['5','4','6','9'],ok:0,fb:'7 − 2 = 5 ovos restaram.'},
    ]
  },
  2: {
    bncc: {
      titulo: '2º ano — As quatro operações até 100',
      desc: 'Adição e subtração com reserva. Multiplicação como adição repetida. Divisão como repartição. Resolução de problemas com duas etapas.',
      habs: ['EF02MA03','EF02MA05','EF02MA06','EF02MA07','EF02MA08']
    },
    cats: ['Adição','Subtração','Multiplicação','Divisão','Problema'],
    questoes: [
      // ADIÇÃO
      {cat:'Adição',bncc:'EF02MA05',conta:'35 + 24 = ?',ops:['59','49','69','58'],ok:0,fb:'35 + 24 = 59. Somamos dezenas (30+20=50) e unidades (5+4=9).'},
      {cat:'Adição',bncc:'EF02MA05',conta:'47 + 38 = ?',ops:['85','75','95','84'],ok:0,fb:'47 + 38 = 85. Há reserva: 7+8=15, escrevemos 5 e reservamos 1.'},
      {cat:'Adição',bncc:'EF02MA05',conta:'63 + 29 = ?',ops:['92','82','91','93'],ok:0,fb:'63 + 29 = 92.'},
      {cat:'Adição',bncc:'EF02MA05',conta:'54 + 36 = ?',ops:['90','80','91','89'],ok:0,fb:'54 + 36 = 90.'},
      // SUBTRAÇÃO
      {cat:'Subtração',bncc:'EF02MA06',conta:'76 − 34 = ?',ops:['42','32','52','43'],ok:0,fb:'76 − 34 = 42.'},
      {cat:'Subtração',bncc:'EF02MA06',conta:'81 − 47 = ?',ops:['34','44','24','33'],ok:0,fb:'81 − 47 = 34. Há empréstimo na subtração.'},
      {cat:'Subtração',bncc:'EF02MA06',conta:'90 − 55 = ?',ops:['35','45','25','36'],ok:0,fb:'90 − 55 = 35.'},
      // MULTIPLICAÇÃO
      {cat:'Multiplicação',bncc:'EF02MA07',conta:'3 × 4 = ?',ops:['12','8','15','10'],ok:0,fb:'3 × 4 = 12. É o mesmo que 4 + 4 + 4 = 12.'},
      {cat:'Multiplicação',bncc:'EF02MA07',conta:'5 × 2 = ?',ops:['10','8','12','15'],ok:0,fb:'5 × 2 = 10. É o mesmo que 5 + 5 = 10.'},
      {cat:'Multiplicação',bncc:'EF02MA07',conta:'6 × 3 = ?',ops:['18','15','21','12'],ok:0,fb:'6 × 3 = 18. É o mesmo que 6 + 6 + 6 = 18.'},
      // DIVISÃO
      {cat:'Divisão',bncc:'EF02MA08',conta:'12 ÷ 4 = ?',ops:['3','4','2','6'],ok:0,fb:'12 ÷ 4 = 3. Dividimos 12 em 4 grupos iguais de 3.'},
      {cat:'Divisão',bncc:'EF02MA08',conta:'20 ÷ 5 = ?',ops:['4','5','3','2'],ok:0,fb:'20 ÷ 5 = 4. Dividimos 20 em 5 grupos iguais de 4.'},
      // PROBLEMA
      {cat:'Problema',bncc:'EF02MA08',enun:'Uma caixa tem 24 chocolates. Serão divididos igualmente entre 4 crianças. Quantos chocolates cada criança receberá?',ops:['6','4','8','5'],ok:0,fb:'24 ÷ 4 = 6 chocolates para cada criança.'},
      {cat:'Problema',bncc:'EF02MA07',enun:'Num jardim há 5 vasos com 3 flores cada. Quantas flores há no total?',ops:['15','10','12','18'],ok:0,fb:'5 × 3 = 15 flores. Multiplicamos porque os grupos são iguais.'},
      {cat:'Problema',bncc:'EF02MA05',enun:'Uma loja vendeu 48 pares de sapatos pela manhã e 37 pares à tarde. Quantos pares foram vendidos no total?',ops:['85','75','95','84'],ok:0,fb:'48 + 37 = 85 pares de sapatos.'},
    ]
  },
  3: {
    bncc: {
      titulo: '3º ano — Multiplicação, divisão e frações simples',
      desc: 'Multiplicação e divisão com números maiores. Introdução às frações. Problemas com duas operações. Números até 999.',
      habs: ['EF03MA03','EF03MA07','EF03MA08','EF03MA09','EF03MA12']
    },
    cats: ['Adição','Subtração','Multiplicação','Divisão','Problema'],
    questoes: [
      // ADIÇÃO
      {cat:'Adição',bncc:'EF03MA03',conta:'345 + 238 = ?',ops:['583','573','593','484'],ok:0,fb:'345 + 238 = 583.'},
      {cat:'Adição',bncc:'EF03MA03',conta:'467 + 355 = ?',ops:['822','812','832','721'],ok:0,fb:'467 + 355 = 822.'},
      // SUBTRAÇÃO
      {cat:'Subtração',bncc:'EF03MA03',conta:'700 − 356 = ?',ops:['344','354','334','244'],ok:0,fb:'700 − 356 = 344.'},
      {cat:'Subtração',bncc:'EF03MA03',conta:'534 − 278 = ?',ops:['256','266','246','356'],ok:0,fb:'534 − 278 = 256.'},
      // MULTIPLICAÇÃO
      {cat:'Multiplicação',bncc:'EF03MA07',conta:'7 × 8 = ?',ops:['56','54','48','63'],ok:0,fb:'7 × 8 = 56.'},
      {cat:'Multiplicação',bncc:'EF03MA07',conta:'9 × 6 = ?',ops:['54','48','63','45'],ok:0,fb:'9 × 6 = 54.'},
      {cat:'Multiplicação',bncc:'EF03MA07',conta:'8 × 8 = ?',ops:['64','56','72','48'],ok:0,fb:'8 × 8 = 64.'},
      {cat:'Multiplicação',bncc:'EF03MA08',conta:'45 × 3 = ?',ops:['135','125','145','130'],ok:0,fb:'45 × 3 = 135.'},
      // DIVISÃO
      {cat:'Divisão',bncc:'EF03MA09',conta:'72 ÷ 8 = ?',ops:['9','8','7','6'],ok:0,fb:'72 ÷ 8 = 9.'},
      {cat:'Divisão',bncc:'EF03MA09',conta:'63 ÷ 7 = ?',ops:['9','8','7','6'],ok:0,fb:'63 ÷ 7 = 9.'},
      {cat:'Divisão',bncc:'EF03MA09',conta:'84 ÷ 4 = ?',ops:['21','24','18','28'],ok:0,fb:'84 ÷ 4 = 21.'},
      // PROBLEMA
      {cat:'Problema',bncc:'EF03MA12',enun:'Uma escola tem 6 turmas com 28 alunos cada. Quantos alunos há no total?',ops:['168','160','148','178'],ok:0,fb:'6 × 28 = 168 alunos.'},
      {cat:'Problema',bncc:'EF03MA12',enun:'Uma fazenda colheu 144 laranjas. Serão distribuídas igualmente em 6 cestas. Quantas laranjas ficam em cada cesta?',ops:['24','20','28','18'],ok:0,fb:'144 ÷ 6 = 24 laranjas por cesta.'},
      {cat:'Problema',bncc:'EF03MA12',enun:'João tem R$ 350,00. Gastou R$ 175,00 no mercado e R$ 98,00 na farmácia. Quanto João ainda tem?',ops:['R$ 77,00','R$ 87,00','R$ 67,00','R$ 97,00'],ok:0,fb:'350 − 175 − 98 = R$ 77,00.'},
      {cat:'Problema',bncc:'EF03MA12',enun:'Um caminhão transporta 250 caixas por viagem. Em 4 viagens, quantas caixas serão transportadas?',ops:['1000','800','1200','900'],ok:0,fb:'250 × 4 = 1.000 caixas.'},
    ]
  },
  4: {
    bncc: {
      titulo: '4º ano — As 4 operações e frações',
      desc: 'As quatro operações com números até 10.000. Frações equivalentes e decimais simples. Problemas com múltiplas etapas.',
      habs: ['EF04MA03','EF04MA04','EF04MA07','EF04MA09','EF04MA10']
    },
    cats: ['Adição','Subtração','Multiplicação','Divisão','Problema'],
    questoes: [
      // ADIÇÃO
      {cat:'Adição',bncc:'EF04MA03',conta:'3.847 + 2.356 = ?',ops:['6.203','6.103','6.303','5.203'],ok:0,fb:'3.847 + 2.356 = 6.203.'},
      {cat:'Adição',bncc:'EF04MA03',conta:'5.629 + 3.784 = ?',ops:['9.413','9.313','9.513','8.413'],ok:0,fb:'5.629 + 3.784 = 9.413.'},
      // SUBTRAÇÃO
      {cat:'Subtração',bncc:'EF04MA03',conta:'8.000 − 3.456 = ?',ops:['4.544','4.644','4.444','5.544'],ok:0,fb:'8.000 − 3.456 = 4.544.'},
      {cat:'Subtração',bncc:'EF04MA03',conta:'7.342 − 4.815 = ?',ops:['2.527','2.627','2.427','3.527'],ok:0,fb:'7.342 − 4.815 = 2.527.'},
      // MULTIPLICAÇÃO
      {cat:'Multiplicação',bncc:'EF04MA07',conta:'125 × 8 = ?',ops:['1.000','900','1.100','800'],ok:0,fb:'125 × 8 = 1.000.'},
      {cat:'Multiplicação',bncc:'EF04MA07',conta:'347 × 6 = ?',ops:['2.082','2.082','1.982','2.182'],ok:0,fb:'347 × 6 = 2.082.'},
      {cat:'Multiplicação',bncc:'EF04MA07',conta:'48 × 25 = ?',ops:['1.200','1.100','1.300','900'],ok:0,fb:'48 × 25 = 1.200.'},
      // DIVISÃO
      {cat:'Divisão',bncc:'EF04MA09',conta:'648 ÷ 8 = ?',ops:['81','71','91','61'],ok:0,fb:'648 ÷ 8 = 81.'},
      {cat:'Divisão',bncc:'EF04MA09',conta:'756 ÷ 9 = ?',ops:['84','74','94','64'],ok:0,fb:'756 ÷ 9 = 84.'},
      {cat:'Divisão',bncc:'EF04MA09',conta:'1.200 ÷ 6 = ?',ops:['200','150','250','300'],ok:0,fb:'1.200 ÷ 6 = 200.'},
      // PROBLEMA
      {cat:'Problema',bncc:'EF04MA10',enun:'Uma gráfica imprime 1.250 revistas por hora. Em 8 horas de trabalho, quantas revistas serão impressas?',ops:['10.000','8.000','9.000','12.000'],ok:0,fb:'1.250 × 8 = 10.000 revistas.'},
      {cat:'Problema',bncc:'EF04MA10',enun:'Uma escola tem 1.440 livros para distribuir igualmente entre 9 turmas. Quantos livros cada turma recebe?',ops:['160','140','180','120'],ok:0,fb:'1.440 ÷ 9 = 160 livros por turma.'},
      {cat:'Problema',bncc:'EF04MA10',enun:'Um fazendeiro colheu 4.325 kg de milho em uma semana e 3.876 kg na semana seguinte. Quanto colheu nas duas semanas?',ops:['8.201 kg','8.101 kg','8.301 kg','7.201 kg'],ok:0,fb:'4.325 + 3.876 = 8.201 kg.'},
      {cat:'Problema',bncc:'EF04MA10',enun:'Um depósito tinha 6.500 garrafas. Foram vendidas 2.348 garrафas. Quantas garrafas restaram?',ops:['4.152','4.252','4.052','3.152'],ok:0,fb:'6.500 − 2.348 = 4.152 garrafas.'},
    ]
  },
  5: {
    bncc: {
      titulo: '5º ano — Operações com decimais, frações e porcentagem',
      desc: 'As quatro operações com números decimais. Frações equivalentes. Porcentagem simples (10%, 25%, 50%). Problemas complexos com múltiplas operações.',
      habs: ['EF05MA03','EF05MA04','EF05MA07','EF05MA08','EF05MA10']
    },
    cats: ['Adição','Subtração','Multiplicação','Divisão','Problema'],
    questoes: [
      // ADIÇÃO
      {cat:'Adição',bncc:'EF05MA03',conta:'12,5 + 7,8 = ?',ops:['20,3','19,3','21,3','20,8'],ok:0,fb:'12,5 + 7,8 = 20,3. Alinhamos as vírgulas e somamos.'},
      {cat:'Adição',bncc:'EF05MA03',conta:'34,75 + 18,6 = ?',ops:['53,35','52,35','54,35','43,35'],ok:0,fb:'34,75 + 18,6 = 53,35.'},
      // SUBTRAÇÃO
      {cat:'Subtração',bncc:'EF05MA03',conta:'25,0 − 8,7 = ?',ops:['16,3','15,3','17,3','14,3'],ok:0,fb:'25,0 − 8,7 = 16,3.'},
      {cat:'Subtração',bncc:'EF05MA03',conta:'50,00 − 23,45 = ?',ops:['26,55','25,55','27,55','26,45'],ok:0,fb:'50,00 − 23,45 = 26,55.'},
      // MULTIPLICAÇÃO
      {cat:'Multiplicação',bncc:'EF05MA07',conta:'3,5 × 4 = ?',ops:['14','12','16','13'],ok:0,fb:'3,5 × 4 = 14,0.'},
      {cat:'Multiplicação',bncc:'EF05MA07',conta:'2,5 × 8 = ?',ops:['20','16','24','18'],ok:0,fb:'2,5 × 8 = 20.'},
      {cat:'Multiplicação',bncc:'EF05MA07',conta:'1,5 × 6 = ?',ops:['9','8','10','7,5'],ok:0,fb:'1,5 × 6 = 9.'},
      // DIVISÃO
      {cat:'Divisão',bncc:'EF05MA08',conta:'7,2 ÷ 4 = ?',ops:['1,8','1,6','2,0','1,4'],ok:0,fb:'7,2 ÷ 4 = 1,8.'},
      {cat:'Divisão',bncc:'EF05MA08',conta:'9,6 ÷ 3 = ?',ops:['3,2','2,8','3,6','4,0'],ok:0,fb:'9,6 ÷ 3 = 3,2.'},
      {cat:'Divisão',bncc:'EF05MA08',conta:'15,5 ÷ 5 = ?',ops:['3,1','2,9','3,5','4,1'],ok:0,fb:'15,5 ÷ 5 = 3,1.'},
      // PROBLEMA
      {cat:'Problema',bncc:'EF05MA10',enun:'Uma camiseta custa R$ 45,90. Um calçado custa R$ 89,50. Qual o total gasto na compra dos dois?',ops:['R$ 135,40','R$ 125,40','R$ 145,40','R$ 134,40'],ok:0,fb:'45,90 + 89,50 = R$ 135,40.'},
      {cat:'Problema',bncc:'EF05MA10',enun:'Maria tem R$ 200,00. Gastou R$ 67,35 no mercado e R$ 48,90 na farmácia. Quanto sobrou?',ops:['R$ 83,75','R$ 73,75','R$ 93,75','R$ 84,75'],ok:0,fb:'200,00 − 67,35 − 48,90 = R$ 83,75.'},
      {cat:'Problema',bncc:'EF05MA10',enun:'Um produto custa R$ 120,00. Com 25% de desconto, qual o preço final?',ops:['R$ 90,00','R$ 80,00','R$ 100,00','R$ 85,00'],ok:0,fb:'25% de 120 = 30. 120 − 30 = R$ 90,00.'},
      {cat:'Problema',bncc:'EF05MA10',enun:'Uma torneira pinga 1,5 litros de água por hora. Em 24 horas, quantos litros são desperdiçados?',ops:['36 litros','24 litros','30 litros','48 litros'],ok:0,fb:'1,5 × 24 = 36 litros desperdiciados.'},
    ]
  }
};

// ==================== STATE ====================
var serieAtual = 1;
var catAtual = 'Todas';
var respostas = {};
var certas = 0, erradas = 0;

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', function() {
  trocarSerie(1, document.querySelector('.serie-tab'));
});

function trocarSerie(serie, el) {
  serieAtual = serie;
  catAtual = 'Todas';
  respostas = {}; certas = 0; erradas = 0;
  if (el) {
    document.querySelectorAll('.serie-tab').forEach(function(t){ t.classList.remove('ativo'); });
    el.classList.add('ativo');
  }
  document.getElementById('header-serie').textContent = serie + 'º ano';
  renderCats();
  renderBncc();
  renderQuestoes();
  atualizarPlacar();
}

function renderBncc() {
  var b = BANCO[serieAtual].bncc;
  document.getElementById('bncc-card').innerHTML =
    '<h3>' + b.titulo + '</h3>' +
    '<p>' + b.desc + '</p>' +
    '<div class="bncc-habs">' +
    b.habs.map(function(h){ return '<span class="bncc-hab">' + h + '</span>'; }).join('') +
    '</div>';
}

function renderCats() {
  var cats = ['Todas'].concat(BANCO[serieAtual].cats);
  var html = cats.map(function(c) {
    return '<div class="cat-tab' + (c === catAtual ? ' ativo' : '') + '" onclick="trocarCat(\'' + c + '\',this)">' + c + '</div>';
  }).join('');
  document.getElementById('cats-tabs').innerHTML = html;
}

function trocarCat(cat, el) {
  catAtual = cat;
  document.querySelectorAll('.cat-tab').forEach(function(t){ t.classList.remove('ativo'); });
  el.classList.add('ativo');
  renderQuestoes();
}

function questoesFiltradas() {
  var qs = BANCO[serieAtual].questoes;
  if (catAtual !== 'Todas') qs = qs.filter(function(q){ return q.cat === catAtual; });
  return qs;
}

// Gira as alternativas para a resposta certa não ficar sempre na primeira posição.
function opsDaQuestao(q, i) {
  var n = q.ops.length;
  var d = (i + 1) % n;
  return q.ops.slice(d).concat(q.ops.slice(0, d));
}

function okDaQuestao(q, i) {
  var n = q.ops.length;
  var d = (i + 1) % n;
  return (q.ok - d + n) % n;
}

function renderQuestoes() {
  document.getElementById('resultado').style.display = 'none';
  var qs = questoesFiltradas();
  if (qs.length === 0) {
    document.getElementById('questoes-wrap').innerHTML = '<div class="vazia">Nenhuma questão nesta categoria.</div>';
    return;
  }
  var html = '';
  qs.forEach(function(q, i) {
    var catCls = 'cat-' + q.cat.toLowerCase().replace('ã','a').replace('õ','o').replace('ç','c');
    html += '<div class="questao-wrap" id="q-' + i + '">';
    html += '<div class="q-header">';
    html += '<span class="q-num">Q' + (i+1) + '</span>';
    html += '<span class="q-cat ' + catCls + '">' + q.cat + '</span>';
    html += '<span class="q-bncc">' + q.bncc + '</span>';
    html += '</div>';
    if (q.enun) html += '<div class="q-enun">' + q.enun + '</div>';
    if (q.texto) html += '<div class="q-texto">' + q.texto + '</div>';
    if (q.conta) html += '<div class="q-conta">' + q.conta + '</div>';
    html += '<div class="ops" id="ops-' + i + '">';
    opsDaQuestao(q, i).forEach(function(op, j) {
      html += '<div class="op" id="op-' + i + '-' + j + '" onclick="responder(' + i + ',' + j + ')">' + op + '</div>';
    });
    html += '</div>';
    html += '<div class="feedback" id="fb-' + i + '"></div>';
    html += '</div>';
  });
  document.getElementById('questoes-wrap').innerHTML = html;
  atualizarPlacar();
}

function responder(qIdx, opIdx) {
  var qs = questoesFiltradas();
  var q = qs[qIdx];
  if (respostas[qIdx] !== undefined) return;
  respostas[qIdx] = opIdx;
  var ok = okDaQuestao(q, qIdx);
  var certa = opIdx === ok;
  if (certa) certas++; else erradas++;

  // Marcar opções
  var ops = document.getElementById('ops-' + qIdx).querySelectorAll('.op');
  ops.forEach(function(op){ op.classList.add('bloqueada'); });
  document.getElementById('op-' + qIdx + '-' + opIdx).classList.add(certa ? 'certa' : 'errada');
  if (!certa) document.getElementById('op-' + qIdx + '-' + ok).classList.add('revelada');

  // Feedback
  var fb = document.getElementById('fb-' + qIdx);
  fb.textContent = q.fb;
  fb.className = 'feedback ' + (certa ? 'ok' : 'err');

  atualizarPlacar();

  // Verificar se terminou
  if (Object.keys(respostas).length === qs.length) {
    setTimeout(mostrarResultado, 600);
  }
}

function atualizarPlacar() {
  var total = Object.keys(respostas).length;
  var qs = questoesFiltradas();
  document.getElementById('pl-certas').textContent = certas;
  document.getElementById('pl-erradas').textContent = erradas;
  document.getElementById('pl-total').textContent = total;
  var pct = qs.length > 0 ? (total / qs.length) * 100 : 0;
  document.getElementById('prog-fill').style.width = pct + '%';
}

function mostrarResultado() {
  var qs = questoesFiltradas();
  var total = qs.length;
  var pct = Math.round((certas / total) * 100);
  var msg = pct >= 80 ? 'Excelente desempenho!' : pct >= 60 ? 'Bom trabalho! Continue praticando.' : 'Continue se esforçando! Você vai melhorar.';
  document.getElementById('res-emoji').textContent = pct >= 80 ? 'Parabéns!' : 'Resultado';
  document.getElementById('res-texto').textContent = msg;
  document.getElementById('res-certas').textContent = certas;
  document.getElementById('res-erradas').textContent = erradas;
  document.getElementById('res-pct').textContent = pct + '%';
  var res = document.getElementById('resultado');
  res.style.display = 'block';
  res.scrollIntoView({behavior:'smooth'});
}

function verificarTudo() {
  var qs = questoesFiltradas();
  var naoRespondidas = [];
  qs.forEach(function(q, i){ if (respostas[i] === undefined) naoRespondidas.push(i+1); });
  if (naoRespondidas.length > 0) {
    alert('Ainda há ' + naoRespondidas.length + ' questão(ões) sem resposta: Q' + naoRespondidas.join(', Q'));
    return;
  }
  mostrarResultado();
}

function reiniciar() {
  respostas = {}; certas = 0; erradas = 0;
  renderQuestoes();
}
