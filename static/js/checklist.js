// ==================== DADOS ====================
var METAS = {
  '1': { pcm:'20 a 40 PCM (final do ano)', bncc:'EF01LP01 · EF01LP02 · EF01LP03 · EF01LP04', texto:'Meta esperada para o 1º ano: 20 a 40 palavras corretas por minuto ao final do ano letivo, com leitura predominantemente silabada evoluindo para leitura de palavras simples.' },
  '2': { pcm:'45 a 80 PCM (final do ano)', bncc:'EF02LP02 · EF02LP03 · EF02LP04 · EF12LP05', texto:'Meta esperada para o 2º ano: 45 a 80 palavras corretas por minuto ao final do ano letivo, com leitura fluente de palavras conhecidas e início de prosódia.' },
  '3': { pcm:'70 a 100 PCM (final do ano)', bncc:'EF03LP02 · EF03LP04 · EF35LP02 · EF35LP04', texto:'Meta esperada para o 3º ano: 70 a 100 palavras corretas por minuto ao final do ano letivo, com leitura fluente, prosódia adequada e compreensão consistente.' }
};

var INDICADORES = {
  '1': {
    b1: [
      'Troca letras com sons parecidos ao ler (ex.: "faca" → "vaca", "bola" → "pola")',
      'Omite letras, sílabas ou palavras durante a leitura em voz alta',
      'Inverte a ordem das letras dentro da palavra ao ler (ex.: "bruxa" → "burxa")',
      'Adiciona palavras que não estão no texto (substitui ou inventa)',
      'Repete palavras ou trechos com frequência ao longo da leitura',
      'Comete os mesmos erros de forma persistente, mesmo após correção e prática repetida'
    ],
    b2: [
      'Lê de forma muito lenta, silabando a maioria das palavras',
      'Apresenta lentidão desproporcional em relação à turma ou faixa etária',
      'Para com frequência no meio das palavras, sem conseguir retomar',
      'Lê de forma muito rápida, atropelando as palavras e perdendo precisão',
      'Não atinge a meta de PCM esperada para o seu ano escolar'
    ],
    b3: [
      'Lê de forma monótona, sem variação de entonação ou ritmo',
      'Não respeita pausas na vírgula ou ponto final durante a leitura',
      'Não diferencia a entonação de frases interrogativas e exclamativas',
      'Não modula a voz ao ler diálogos com diferentes personagens',
      'A leitura soa mecânica, sem transmitir sentido ou emoção ao texto'
    ],
    b4: [
      'Não consegue responder perguntas simples sobre o texto após a leitura',
      'Demonstra compreensão oral (entende quando ouve), mas não quando lê',
      'Não identifica personagens, local ou sequência de eventos do texto',
      'Não estabelece relação de causa e efeito nos eventos narrados',
      'Dificuldade em fazer inferências simples a partir do texto'
    ]
  },
  '2': {
    b1: [
      'Troca letras visualmente parecidas ao ler (ex.: b/d, p/q, n/u)',
      'Omite ou adiciona sílabas em palavras de estrutura complexa (ex.: "transporte" → "tanporte")',
      'Confunde palavras com estrutura silábica semelhante (ex.: "carro" → "caro")',
      'Apresenta dificuldade em ler palavras com dígrafos (lh, nh, ch, ss, rr)',
      'Erra de forma consistente em palavras de alta frequência que já deveriam ser automáticas',
      'Comete erros que comprometem o sentido da frase ao ler em voz alta'
    ],
    b2: [
      'Lê de forma lenta, silabando palavras que já deveriam ser lidas como um todo',
      'Apresenta lentidão desproporcional em relação à turma ou faixa etária',
      'Hesita por mais de 3 segundos antes de ler palavras de 2 ou 3 sílabas',
      'Lê em ritmo irregular — às vezes rápido, às vezes muito lento',
      'Não atinge a meta de PCM esperada para o seu ano escolar'
    ],
    b3: [
      'Lê de forma monótona, sem variação de entonação mesmo em frases exclamativas',
      'Ignora pontuação durante a leitura (vírgulas, pontos, travessões)',
      'Não diferencia entonação entre perguntas e afirmações',
      'Não modula a voz ao ler diálogos com diferentes personagens',
      'Leitura ainda soa como decodificação, sem expressividade ou fluência natural'
    ],
    b4: [
      'Não consegue recontar com suas palavras o que leu',
      'Confunde sequência de eventos ou mistura personagens ao recontar',
      'Demonstra dificuldade em identificar a ideia principal do texto',
      'Não consegue inferir sentidos não ditos explicitamente no texto',
      'Apresenta compreensão oral satisfatória, mas compreensão leitora abaixo do esperado'
    ]
  },
  '3': {
    b1: [
      'Comete erros de acurácia em palavras de estrutura complexa (palavras com encontros consonantais, dígrafos)',
      'Troca ou omite palavras funcionais ao longo do texto (ex.: "de", "em", "que")',
      'Apresenta erros que alteram o sentido da frase lida',
      'Erra em palavras de alta frequência que deveriam ser lidas automaticamente',
      'Demonstra dificuldade persistente com pseudopalavras ou palavras desconhecidas',
      'Faz autocorreções constantes que interrompem o fluxo da leitura'
    ],
    b2: [
      'Lê de forma mais lenta do que o esperado para o 3º ano, com silabação de palavras simples',
      'Apresenta lentidão desproporcional ao comparar com a turma',
      'Faz pausas longas antes de palavras com três ou mais sílabas',
      'Apresenta ritmo de leitura irregular ao longo do texto',
      'Não atinge a meta de PCM esperada para o seu ano escolar'
    ],
    b3: [
      'Lê de forma monótona, sem prosódia adequada ao gênero textual',
      'Não respeita pontuação (vírgulas, pontos, dois-pontos, travessão)',
      'Não diferencia entonação entre narração e diálogo',
      'Não adapta a velocidade e expressividade de acordo com o conteúdo emocional do texto',
      'A leitura não comunica sentido — soa como decodificação linear'
    ],
    b4: [
      'Não localiza informações explícitas no texto após a leitura',
      'Dificuldade em recontar o texto mantendo a sequência lógica dos eventos',
      'Não identifica o tema central ou a mensagem do texto',
      'Não realiza inferências a partir de pistas do texto',
      'Dificuldade em distinguir fato de opinião em textos expositivos simples'
    ]
  }
};

// ==================== STATE ====================
var anoAtual = '1';
var respostas = { b1:{}, b2:{}, b3:{}, b4:{} };

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('data').valueAsDate = new Date();
  renderAno('1');
});

function trocarAno(ano, el) {
  anoAtual = ano;
  respostas = { b1:{}, b2:{}, b3:{}, b4:{} };
  document.querySelectorAll('.ano-tab').forEach(function(t){ t.classList.remove('ativo'); });
  el.classList.add('ativo');
  renderAno(ano);
}

function renderAno(ano) {
  var m = METAS[ano];
  document.getElementById('meta-ano-label').textContent = ano + 'º ano';
  document.getElementById('meta-texto').textContent = m.texto;
  document.getElementById('meta-bncc').textContent = 'Habilidades BNCC: ' + m.bncc;
  document.getElementById('pcm-meta-texto').textContent = 'Meta ' + ano + 'º ano: ' + m.pcm + ' (Palavras Corretas por Minuto)';
  var ind = INDICADORES[ano];
  renderBloco('indicadores-1', 'b1', ind.b1);
  renderBloco('indicadores-2', 'b2', ind.b2);
  renderBloco('indicadores-3', 'b3', ind.b3);
  renderBloco('indicadores-4', 'b4', ind.b4);
  atualizarSemaforos();
  atualizarResultado();
}

function renderBloco(containerId, blocoKey, itens) {
  var html = '';
  itens.forEach(function(texto, i) {
    var key = blocoKey + '_' + i;
    html += '<div class="indicador">';
    html += '<div class="indicador-texto">' + texto + '</div>';
    html += '<div class="opcoes">';
    html += '<label class="opcao nao" id="op_nao_' + key + '" onclick="marcar(\'' + blocoKey + '\',' + i + ',0)">';
    html += '<input type="radio" name="' + key + '" value="0"> ✓ Não apresenta</label>';
    html += '<label class="opcao as" id="op_as_' + key + '" onclick="marcar(\'' + blocoKey + '\',' + i + ',1)">';
    html += '<input type="radio" name="' + key + '" value="1"> △ Às vezes</label>';
    html += '<label class="opcao freq" id="op_freq_' + key + '" onclick="marcar(\'' + blocoKey + '\',' + i + ',2)">';
    html += '<input type="radio" name="' + key + '" value="2"> ✗ Com frequência</label>';
    html += '</div></div>';
  });
  document.getElementById(containerId).innerHTML = html;
}

function marcar(bloco, idx, val) {
  respostas[bloco][idx] = val;
  var key = bloco + '_' + idx;
  ['nao','as','freq'].forEach(function(cls){ document.getElementById('op_' + cls + '_' + key).classList.remove('sel'); });
  var map = {0:'nao',1:'as',2:'freq'};
  document.getElementById('op_' + map[val] + '_' + key).classList.add('sel');
  atualizarSemaforos();
  atualizarResultado();
}

function pontuacaoBloco(bloco) {
  var total = 0;
  Object.values(respostas[bloco]).forEach(function(v){ total += v; });
  return total;
}

function respondidosBloco(bloco) {
  return Object.keys(respostas[bloco]).length;
}

function nivelBloco(pts, max) {
  var pct = max > 0 ? pts/max : 0;
  if (pct <= 0.25) return 'verde';
  if (pct <= 0.6) return 'amarelo';
  return 'vermelho';
}

function nivelTexto(nivel) {
  if (nivel === 'verde') return { txt:'Adequado', cls:'nivel-verde' };
  if (nivel === 'amarelo') return { txt:'Atenção', cls:'nivel-amarelo' };
  return { txt:'Alerta', cls:'nivel-vermelho' };
}

function atualizarSemaforos() {
  var blocos = ['b1','b2','b3','b4'];
  var nums = INDICADORES[anoAtual];
  var maxes = [nums.b1.length*2, nums.b2.length*2, nums.b3.length*2, nums.b4.length*2];
  blocos.forEach(function(b, i) {
    var sem = document.getElementById('sem-' + (i+1));
    if (!sem) return;
    sem.className = 'semaforo';
    if (respondidosBloco(b) === 0) return;
    var nivel = nivelBloco(pontuacaoBloco(b), maxes[i]);
    sem.classList.add(nivel);
  });
}

function atualizarResultado() {
  var nums = INDICADORES[anoAtual];
  var maxes = [nums.b1.length*2, nums.b2.length*2, nums.b3.length*2, nums.b4.length*2];
  var blocos = ['b1','b2','b3','b4'];
  var totalPts = 0;
  var totalMax = 0;
  blocos.forEach(function(b, i) {
    var pts = pontuacaoBloco(b);
    var max = maxes[i];
    totalPts += pts;
    totalMax += max;
    var nivel = respondidosBloco(b) > 0 ? nivelBloco(pts, max) : null;
    var ptsEl = document.getElementById('pts-' + (i+1));
    var nivEl = document.getElementById('niv-' + (i+1));
    if (nivel) {
      var nt = nivelTexto(nivel);
      ptsEl.textContent = pts + '/' + max;
      nivEl.textContent = nt.txt;
      nivEl.className = 'res-bloco-nivel ' + nt.cls;
    } else {
      ptsEl.textContent = '—';
      nivEl.textContent = '—';
      nivEl.className = 'res-bloco-nivel';
    }
  });
  var totalEl = document.getElementById('pts-total');
  var textoEl = document.getElementById('texto-total');
  var totalResp = blocos.filter(function(b){ return respondidosBloco(b) > 0; }).length;
  if (totalResp === 0) {
    totalEl.textContent = '—';
    textoEl.textContent = 'Preencha os blocos para ver o resultado';
    return;
  }
  totalEl.textContent = totalPts + '/' + totalMax;
  var pct = totalPts / totalMax;
  var msg = '';
  if (pct <= 0.2) msg = 'Perfil dentro do esperado — manter acompanhamento regular';
  else if (pct <= 0.45) msg = 'Alguns indicadores merecem atenção — monitorar de perto';
  else if (pct <= 0.65) msg = 'Vários indicadores de alerta — considerar encaminhamento';
  else msg = 'Perfil de alto risco — encaminhar para avaliação psicopedagógica formal';
  textoEl.textContent = msg;
}

function calcular() {
  atualizarSemaforos();
  atualizarResultado();
  document.getElementById('painel-resultado').scrollIntoView({behavior:'smooth'});
}

function toggleBloco(id) {
  var body = document.getElementById('body-' + id);
  body.classList.toggle('hidden');
}

// ==================== PDF ====================
function gerarPDF() {
  var jsPDF = window.jspdf.jsPDF;
  var doc = new jsPDF({ orientation:'portrait', unit:'mm', format:'a4' });
  var W = 210, mL = 18, mR = 18, mT = 20, y = mT;
  var cW = W - mL - mR;

  function linha(espaco) { y += espaco || 5; }
  function checkPagina(espaco) { if (y + (espaco||10) > 275) { doc.addPage(); y = mT; } }

  // CABEÇALHO
  doc.setFillColor(30, 58, 95);
  doc.rect(0, 0, W, 28, 'F');
  doc.setFont('helvetica','bold');
  doc.setFontSize(15);
  doc.setTextColor(255,255,255);
  doc.text('Ficha de Rastreio de Fluência Leitora', mL, 12);
  doc.setFontSize(8);
  doc.setFont('helvetica','normal');
  doc.setTextColor(200,220,240);
  doc.text('Ivete Barra | Psicopedagoga Clínica · CER Felipe Guerra/RN', mL, 19);
  doc.text('Instrumento baseado na BNCC e PNA/MEC 2019 · Não substitui avaliação psicopedagógica formal', mL, 24);
  y = 36;

  // ANO
  doc.setFont('helvetica','bold');
  doc.setFontSize(10);
  doc.setTextColor(30,58,95);
  doc.text(anoAtual + 'º Ano do Ensino Fundamental · Meta: ' + METAS[anoAtual].pcm, mL, y);
  linha(8);

  // IDENTIFICAÇÃO
  doc.setFillColor(245,248,252);
  doc.roundedRect(mL, y-4, cW, 28, 2, 2, 'F');
  doc.setFont('helvetica','bold');
  doc.setFontSize(8);
  doc.setTextColor(100,120,140);
  doc.text('IDENTIFICAÇÃO', mL+4, y+2);
  doc.setFont('helvetica','normal');
  doc.setFontSize(9.5);
  doc.setTextColor(30,40,55);
  var nome = document.getElementById('nome').value || '[A PREENCHER]';
  var turma = document.getElementById('turma').value || '[A PREENCHER]';
  var prof = document.getElementById('professor').value || '[A PREENCHER]';
  var data = document.getElementById('data').value || '[A PREENCHER]';
  var sess = document.getElementById('sessoes').value || '[A PREENCHER]';
  doc.text('Aluno: ' + nome, mL+4, y+10);
  doc.text('Ano / Turma: ' + turma, mL+4, y+17);
  doc.text('Professor(a): ' + prof + '    Data: ' + data + '    Sessões: ' + sess, mL+4, y+24);
  y += 36;

  // BLOCOS
  var blocos = [
    { label:'Bloco 1 — Acurácia (Precisão na Leitura)', key:'b1', itens:INDICADORES[anoAtual].b1 },
    { label:'Bloco 2 — Velocidade (Automaticidade)', key:'b2', itens:INDICADORES[anoAtual].b2 },
    { label:'Bloco 3 — Prosódia (Expressividade)', key:'b3', itens:INDICADORES[anoAtual].b3 },
    { label:'Bloco 4 — Compreensão Leitora', key:'b4', itens:INDICADORES[anoAtual].b4 }
  ];

  var maxesBlocos = [INDICADORES[anoAtual].b1.length*2, INDICADORES[anoAtual].b2.length*2, INDICADORES[anoAtual].b3.length*2, INDICADORES[anoAtual].b4.length*2];

  blocos.forEach(function(bl, bi) {
    checkPagina(20);
    // Cabeçalho bloco
    var pts = pontuacaoBloco(bl.key);
    var max = maxesBlocos[bi];
    var nivel = respondidosBloco(bl.key) > 0 ? nivelBloco(pts, max) : null;
    var corNivel = nivel === 'verde' ? [22,163,74] : nivel === 'amarelo' ? [217,119,6] : nivel === 'vermelho' ? [220,38,38] : [160,160,160];
    doc.setFillColor(30,58,95);
    doc.roundedRect(mL, y, cW, 8, 1.5, 1.5, 'F');
    doc.setFont('helvetica','bold');
    doc.setFontSize(9);
    doc.setTextColor(255,255,255);
    doc.text(bl.label, mL+4, y+5.5);
    if (nivel) {
      doc.setFillColor(corNivel[0], corNivel[1], corNivel[2]);
      doc.circle(mL+cW-6, y+4, 3, 'F');
      doc.setFont('helvetica','bold');
      doc.setFontSize(7);
      doc.setTextColor(255,255,255);
      doc.text(pts + '/' + max, mL+cW-11, y+5);
    }
    y += 10;

    // Itens
    bl.itens.forEach(function(texto, i) {
      checkPagina(12);
      var val = respostas[bl.key][i];
      var marcacao = val === 0 ? '✓ Não apresenta' : val === 1 ? '△ Às vezes' : val === 2 ? '✗ Com frequência' : '○ Não avaliado';
      var corMarca = val === 0 ? [22,163,74] : val === 1 ? [217,119,6] : val === 2 ? [220,38,38] : [180,180,180];

      doc.setFillColor(i % 2 === 0 ? 250 : 245, i % 2 === 0 ? 252 : 248, i % 2 === 0 ? 255 : 252);
      doc.rect(mL, y, cW, 10, 'F');

      doc.setFont('helvetica','normal');
      doc.setFontSize(7.5);
      doc.setTextColor(40,50,65);
      var linhas = doc.splitTextToSize(texto, cW - 50);
      doc.text(linhas, mL+3, y+4);

      doc.setFont('helvetica','bold');
      doc.setFontSize(7.5);
      doc.setTextColor(corMarca[0], corMarca[1], corMarca[2]);
      doc.text(marcacao, mL+cW-44, y+4);

      y += 10 + (linhas.length > 1 ? (linhas.length-1)*3.5 : 0);
    });
    linha(6);
  });

  // PCM
  checkPagina(40);
  doc.setFillColor(30,58,95);
  doc.roundedRect(mL, y, cW, 8, 1.5, 1.5, 'F');
  doc.setFont('helvetica','bold');
  doc.setFontSize(9);
  doc.setTextColor(255,255,255);
  doc.text('Registro de PCM (Palavras Corretas por Minuto)', mL+4, y+5.5);
  y += 10;

  // Cabeçalho tabela PCM
  doc.setFillColor(240,244,250);
  doc.rect(mL, y, cW, 7, 'F');
  doc.setFont('helvetica','bold');
  doc.setFontSize(8);
  doc.setTextColor(80,100,120);
  doc.text('Data', mL+4, y+5);
  doc.text('Total lido', mL+55, y+5);
  doc.text('Erros', mL+95, y+5);
  doc.text('PCM', mL+130, y+5);
  doc.text('Meta ' + anoAtual + 'º ano', mL+155, y+5);
  y += 7;

  for (var r = 1; r <= 3; r++) {
    var d = document.getElementById('pcm-data' + r).value;
    var lido = document.getElementById('pcm-lido' + r).value;
    var erros = document.getElementById('pcm-erros' + r).value;
    var pcm = (lido && erros !== '') ? (parseInt(lido) - parseInt(erros || 0)) : '';
    doc.setFillColor(r%2===0?250:255, r%2===0?252:255, r%2===0?255:255);
    doc.rect(mL, y, cW, 7, 'F');
    doc.setFont('helvetica','normal');
    doc.setFontSize(8.5);
    doc.setTextColor(40,50,65);
    doc.text(d || '—', mL+4, y+5);
    doc.text(lido || '—', mL+55, y+5);
    doc.text(erros || '—', mL+95, y+5);
    doc.text(pcm !== '' ? String(pcm) : '—', mL+130, y+5);
    doc.text(METAS[anoAtual].pcm, mL+155, y+5);
    y += 7;
  }
  linha(8);

  // RESULTADO
  checkPagina(30);
  doc.setFillColor(30,58,95);
  doc.roundedRect(mL, y, cW, 8, 1.5, 1.5, 'F');
  doc.setFont('helvetica','bold');
  doc.setFontSize(9);
  doc.setTextColor(255,255,255);
  doc.text('Resultado por Bloco', mL+4, y+5.5);
  y += 10;

  var nomesB = ['Acurácia','Velocidade','Prosódia','Compreensão'];
  var bKeys = ['b1','b2','b3','b4'];
  var colW = cW/4;
  bKeys.forEach(function(b, i) {
    var pts = pontuacaoBloco(b);
    var max = maxesBlocos[i];
    var nivel = respondidosBloco(b) > 0 ? nivelBloco(pts, max) : null;
    var nt = nivel ? nivelTexto(nivel) : null;
    var cor = nivel === 'verde' ? [22,163,74] : nivel === 'amarelo' ? [217,119,6] : nivel === 'vermelho' ? [220,38,38] : [180,180,180];
    var xB = mL + i*colW;
    doc.setFillColor(248,250,253);
    doc.rect(xB, y, colW-1, 20, 'F');
    doc.setFont('helvetica','bold');
    doc.setFontSize(7.5);
    doc.setTextColor(80,100,130);
    doc.text(nomesB[i], xB+3, y+6);
    doc.setFontSize(13);
    doc.setTextColor(30,58,95);
    doc.text(nivel ? (pts+'/'+max) : '—', xB+3, y+14);
    if (nt) {
      doc.setFontSize(7);
      doc.setTextColor(cor[0],cor[1],cor[2]);
      doc.text(nt.txt, xB+3, y+19);
    }
  });
  y += 24;

  // Interpretação total
  checkPagina(14);
  var totalPts2 = 0;
  var totalMax2 = 0;
  bKeys.forEach(function(b, i){ totalPts2 += pontuacaoBloco(b); totalMax2 += maxesBlocos[i]; });
  var pct2 = totalMax2 > 0 ? totalPts2/totalMax2 : 0;
  var corTotal = pct2 <= 0.25 ? [22,163,74] : pct2 <= 0.6 ? [217,119,6] : [220,38,38];
  doc.setFillColor(corTotal[0], corTotal[1], corTotal[2]);
  doc.roundedRect(mL, y, cW, 10, 2, 2, 'F');
  doc.setFont('helvetica','bold');
  doc.setFontSize(9);
  doc.setTextColor(255,255,255);
  doc.text('Pontuação Total: ' + totalPts2 + '/' + totalMax2, mL+4, y+6.5);
  y += 14;

  // OBS
  checkPagina(30);
  doc.setFont('helvetica','bold');
  doc.setFontSize(8.5);
  doc.setTextColor(30,58,95);
  doc.text('Observações do profissional:', mL, y);
  y += 5;
  doc.setFillColor(250,252,255);
  doc.rect(mL, y, cW, 22, 'F');
  doc.setFont('helvetica','normal');
  doc.setFontSize(8);
  doc.setTextColor(50,60,75);
  var obsText = document.getElementById('obs').value || '[A PREENCHER]';
  var obsLinhas = doc.splitTextToSize(obsText, cW-6);
  doc.text(obsLinhas.slice(0,5), mL+3, y+5);
  y += 26;

  // HIPÓTESE
  checkPagina(28);
  doc.setFont('helvetica','bold');
  doc.setFontSize(8.5);
  doc.setTextColor(30,58,95);
  doc.text('Hipótese inicial:', mL, y);
  y += 5;
  doc.setFillColor(250,252,255);
  doc.rect(mL, y, cW, 10, 'F');
  doc.setFont('helvetica','normal');
  doc.setFontSize(8.5);
  doc.setTextColor(50,60,75);
  doc.text(document.getElementById('hipotese').value || '[A PREENCHER]', mL+3, y+6.5);
  y += 14;

  doc.setFont('helvetica','bold');
  doc.setFontSize(8.5);
  doc.setTextColor(30,58,95);
  doc.text('Encaminhamento sugerido:', mL, y);
  y += 5;
  doc.setFillColor(250,252,255);
  doc.rect(mL, y, cW, 16, 'F');
  doc.setFont('helvetica','normal');
  doc.setFontSize(8);
  doc.setTextColor(50,60,75);
  var enc = document.getElementById('encaminhamento').value || '[A PREENCHER]';
  var encL = doc.splitTextToSize(enc, cW-6);
  doc.text(encL.slice(0,3), mL+3, y+5);
  y += 20;

  // ASSINATURA
  checkPagina(22);
  doc.setDrawColor(200,210,225);
  doc.line(mL, y+14, mL+80, y+14);
  doc.setFont('helvetica','normal');
  doc.setFontSize(7.5);
  doc.setTextColor(100,120,140);
  doc.text('Ivete Barra | Psicopedagoga Clínica · CER Felipe Guerra/RN', mL, y+19);
  doc.text('Gerado em: ' + new Date().toLocaleDateString('pt-BR'), mL, y+24);

  var nomeArq = 'checklist_fluencia_' + anoAtual + 'ano_' + (document.getElementById('nome').value || 'aluno').replace(/\s+/g,'_') + '.pdf';
  doc.save(nomeArq);
}

function limpar() {
  respostas = { b1:{}, b2:{}, b3:{}, b4:{} };
  renderAno(anoAtual);
  ['nome','turma','professor','sessoes','obs','hipotese','encaminhamento'].forEach(function(id){ document.getElementById(id).value = ''; });
  document.getElementById('data').valueAsDate = new Date();
  for (var r = 1; r <= 3; r++) {
    ['pcm-data','pcm-lido','pcm-erros'].forEach(function(p){ document.getElementById(p+r).value = ''; });
  }
}
