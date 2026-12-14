// ══════════════════════════════════════════
// BANCO EXPANDIDO — SIMAIS ALFA RN
// D01–D08 · 1º e 2º ano · PRO-ALFA RN 2026
// ══════════════════════════════════════════
var BANCO = {
  1: [
    // D01
    {d:'D01',m:'M1',enun:'Qual palavra RIMA com SOL?',tipo:'palavra',ops:['FAROL','BOLO','SAPO','GATO'],ok:0,
     gab:'SOL rima com FAROL porque terminam com o mesmo som: -OL. Rima é a repetição de sons a partir da vogal da última sílaba tônica.',desc:'Identificar rimas — precursor da consciência fonológica'},
    {d:'D01',m:'M1',enun:'Qual palavra RIMA com PATO?',tipo:'palavra',ops:['RATO','BOLA','CASA','MAPA'],ok:0,
     gab:'PATO rima com RATO — ambas terminam com -ATO. Identificar rimas fortalece a consciência fonológica e prepara para a leitura.',desc:'Identificar rimas'},
    {d:'D01',m:'M1',enun:'Qual palavra RIMA com FLOR?',tipo:'palavra',ops:['COR','GATO','BOLA','PATO'],ok:0,
     gab:'FLOR rima com COR — terminam com o som -OR. Perceber rimas é fundamental para o desenvolvimento da leitura.',desc:'Identificar rimas'},
    {d:'D01',m:'M2',enun:'Qual palavra tem a mesma SÍLABA INICIAL que BOLA?',tipo:'palavra',ops:['BOLO','FADA','CASA','PATO'],ok:0,
     gab:'BOLA e BOLO começam com a sílaba BO. Identificar semelhanças entre sílabas é a habilidade M2 do PRO-ALFA RN.',desc:'Identificar semelhanças silábicas'},
    {d:'D01',m:'M2',enun:'Qual palavra começa com o mesmo SOM que SAPO?',tipo:'palavra',ops:['SINO','PATO','BOLA','GATO'],ok:0,
     gab:'SAPO e SINO começam com o mesmo fonema /s/. Relacionar sons iniciais é essencial para a decodificação.',desc:'Identificar fonema inicial'},
    {d:'D01',m:'M2',enun:'Qual palavra começa com o mesmo SOM que CHUVA?',tipo:'palavra',ops:['CHAVE','SAPO','FADA','GATO'],ok:0,
     gab:'CHUVA e CHAVE começam com o dígrafo CH, que representa o fonema /ʃ/. Reconhecer esse padrão é habilidade D01.',desc:'Relação som-letra: dígrafo CH'},
    // D02
    {d:'D02',m:'M3',enun:'Observe a imagem. Qual é o nome deste animal?',tipo:'imagem',img:'🐱',ops:['GATO','PATO','LOBO','BODE'],ok:0,
     gab:'A figura mostra um GATO. Ler palavras a partir de imagens desenvolve o vocabulário visual e a relação entre o objeto e sua representação escrita.',desc:'Ler palavras — vocabulário'},
    {d:'D02',m:'M3',enun:'Observe a imagem. Qual é o nome desta fruta?',tipo:'imagem',img:'🍎',ops:['MAÇÃ','PERA','UVAS','MELA'],ok:0,
     gab:'A figura mostra uma MAÇÃ. Identificar palavras a partir de imagens é a habilidade D02 — ler palavras.',desc:'Ler palavras com imagem'},
    {d:'D02',m:'M3',enun:'Observe a imagem. Qual é o nome deste objeto?',tipo:'imagem',img:'📚',ops:['LIVRO','LÁPIS','BORRACHA','RÉGUA'],ok:0,
     gab:'A figura mostra um LIVRO. Reconhecer palavras no contexto de imagens é fundamental para o 1º ano.',desc:'Ler palavras — objetos'},
    {d:'D02',m:'M3',enun:'Observe a imagem. Qual é o nome deste animal?',tipo:'imagem',img:'🐶',ops:['CACHORRO','CAVALO','COELHO','CABRITO'],ok:0,
     gab:'A figura mostra um CACHORRO. Ler palavras com sílabas canônicas e não canônicas é o descritor D02.',desc:'Ler palavras — animais'},
    // D03
    {d:'D03',m:'M4',enun:'Leia a frase: O GATO BEBE LEITE. O que o gato faz?',tipo:'texto',texto:'O GATO BEBE LEITE.',ops:['Bebe leite','Come peixe','Dorme no sol','Corre no quintal'],ok:0,
     gab:'A frase diz que o GATO BEBE LEITE. Ler frases e localizar a informação principal é a habilidade D03 do SIMAIS Alfa.',desc:'Ler frases — localizar informação'},
    {d:'D03',m:'M4',enun:'Leia a frase: A MENINA PULA CORDA. O que a menina faz?',tipo:'texto',texto:'A MENINA PULA CORDA.',ops:['Pula corda','Lê um livro','Come bolo','Dança feliz'],ok:0,
     gab:'A frase diz que A MENINA PULA CORDA. Ler frases simples com estrutura S+V+O é fundamental no 1º ano.',desc:'Ler frases — ação do sujeito'},
    {d:'D03',m:'M4',enun:'Observe a imagem. Qual frase corresponde à cena?',tipo:'imagem',img:'☀️',ops:['O SOL BRILHA NO CÉU.','A CHUVA CAI FORTE.','O VENTO SOPRA FRIO.','A NEVE CAI DEVAGAR.'],ok:0,
     gab:'A imagem mostra o sol, então a frase correta é O SOL BRILHA NO CÉU. Relacionar imagem e frase é habilidade D03.',desc:'Ler frases com apoio de imagem'},
  ],
  2: [
    // D01
    {d:'D01',m:'M1',enun:'Qual figura tem o nome com a mesma sílaba inicial de CASA?',tipo:'imagem4',imgs:['🐱','🚗','🍎','🐶'],nomes:['GATO','CARRO','MAÇÃ','CACHORRO'],ok:1,
     gab:'CARRO começa com CA — a mesma sílaba inicial de CASA. Identificar semelhanças silábicas iniciais é a habilidade D01.',desc:'Identificar sílaba inicial'},
    {d:'D01',m:'M1',enun:'Qual palavra tem a letra S com o mesmo som de SAPO?',tipo:'palavra',ops:['SINO','ZEBRA','CHUVA','JANELA'],ok:0,
     gab:'SINO começa com S que tem o mesmo som de SAPO — /s/. Em ZEBRA o Z tem som diferente. Reconhecer o valor sonoro das letras é D01.',desc:'Relação letra-som: fonema /s/'},
    {d:'D01',m:'M1',enun:'Qual palavra RIMA com FAROL?',tipo:'palavra',ops:['SOL','BOLA','GATO','PEIXE'],ok:0,
     gab:'FAROL rima com SOL — terminam com o som -OL. Identificar rimas fortalece a consciência fonológica necessária para o 2º ano.',desc:'Identificar rimas'},
    {d:'D01',m:'M1',enun:'Qual figura tem o nome com a mesma sílaba FINAL que SAPATO?',tipo:'imagem4',imgs:['🍅','🐟','🎩','🌸'],nomes:['TOMATE','PEIXE','CHAPÉU','FLOR'],ok:0,
     gab:'TOMATE termina com -TE, assim como SAPATO. Identificar semelhanças na sílaba final é uma habilidade fonológica avançada do D01.',desc:'Identificar sílaba final'},
    // D02
    {d:'D02',m:'M2',enun:'Observe a imagem. Qual é o nome deste animal?',tipo:'imagem',img:'🐴',ops:['CAVALO','CAMELO','CABRITO','CARNEIRO'],ok:0,
     gab:'A figura mostra um CAVALO. Ler palavras com sílabas canônicas e não canônicas — CV, CVC, CCV — é o descritor D02.',desc:'Ler palavras — padrões silábicos'},
    {d:'D02',m:'M2',enun:'Observe a imagem. Qual é o nome do objeto?',tipo:'imagem',img:'🪜',ops:['ESCADA','ESPADA','ESPELHO','EMPADA'],ok:0,
     gab:'A figura mostra uma ESCADA. As alternativas têm sílabas iniciais parecidas — ES — por isso é preciso ler a palavra completa. Isso desenvolve a leitura precisa.',desc:'Ler palavras similares — discriminação'},
    {d:'D02',m:'M2',enun:'Observe a imagem. Qual é o nome dessa figura?',tipo:'imagem',img:'☕',ops:['CANECA','LÂMPADA','PANELA','SACOLA'],ok:0,
     gab:'A figura mostra uma CANECA. Reconhecer palavras com base em imagens é fundamental para o desenvolvimento da leitura no 2º ano.',desc:'Ler palavras — vocabulário'},
    {d:'D02',m:'M2',enun:'Observe a imagem. Qual é o nome dessa planta?',tipo:'imagem',img:'🌵',ops:['CACTO','CAJU','CAPIM','CANA'],ok:0,
     gab:'A figura mostra um CACTO — planta típica da caatinga nordestina. Reconhecer palavras do contexto regional amplia o vocabulário.',desc:'Ler palavras — vocabulário regional'},
    // D03
    {d:'D03',m:'M3',enun:'Qual frase corresponde à imagem de crianças brincando no parque?',tipo:'imagem',img:'🛝',ops:['CRIANÇAS BRINCAM NO PARQUE.','CRIANÇAS CORREM NA ESCOLA.','CRIANÇAS DANÇAM NA CHUVA.','CRIANÇAS DORMEM NO PARQUE.'],ok:0,
     gab:'A imagem mostra crianças brincando, então a frase correta é CRIANÇAS BRINCAM NO PARQUE. Ler frases com apoio visual é a habilidade D03.',desc:'Ler frases com imagem'},
    {d:'D03',m:'M4',enun:'Leia a frase e responda: BIA PULA COM A CORDA. O que Bia faz?',tipo:'texto',texto:'BIA PULA COM A CORDA.',ops:['Pula corda','Corre na rua','Dança feliz','Deita no chão'],ok:0,
     gab:'A frase diz que BIA PULA COM A CORDA. Ler frases e identificar a ação do sujeito é a habilidade D03 do SIMAIS Alfa.',desc:'Ler frases — ação do sujeito'},
    // D04
    {d:'D04',m:'M5',enun:'Leia o texto. O que o cão viu refletido na água?',tipo:'texto',texto:'EM UM DIA DE SOL, UM CÃO ATRAVESSOU UMA PONTE COM UM OSSO NA BOCA E VIU SUA PRÓPRIA IMAGEM REFLETIDA NA ÁGUA DO RIO.',ops:['O osso na boca do cão','O sorriso do cão feliz','O peixe com um osso','Outro cão latindo'],ok:0,
     gab:'O texto diz que o cão viu SUA PRÓPRIA IMAGEM — ou seja, o osso na boca do cão refletido na água. Localizar informações explícitas é o descritor D04.',desc:'Localizar informação explícita'},
    {d:'D04',m:'M5',enun:'O que aconteceu no final da história do cão?',tipo:'texto',texto:'O CÃO ABRIU A BOCA PARA LATIR E SEU OSSO CAIU NA ÁGUA. E LÁ SE FOI O OSSO DO CÃOZINHO.',ops:['O cão perdeu o osso na água','O cão achou mais ossos','O cão atravessou a ponte','O cão latiu feliz'],ok:0,
     gab:'O texto afirma que O OSSO CAIU NA ÁGUA. Localizar informações explícitas no final de um texto é habilidade D04.',desc:'Localizar informação explícita — final do texto'},
    // D05
    {d:'D05',m:'M7',enun:'Leia o texto. Para que serve este texto?',tipo:'texto',texto:'Bolo de cenoura\nIngredientes: 3 cenouras, 4 ovos, 1 copo de óleo.\nModo de preparo: Bata no liquidificador e asse.',ops:['Ensinar uma receita','Contar uma história','Dar um recado','Listar produtos'],ok:0,
     gab:'O texto tem ingredientes e modo de preparo — é uma RECEITA. Reconhecer a finalidade de um texto é o descritor D05 do SIMAIS Alfa.',desc:'Reconhecer a finalidade do texto'},
    {d:'D05',m:'M7',enun:'Para que serve este texto?',tipo:'texto',texto:'JOÃO MIGUEL\n2 ANINHOS\nDia 23 de outubro às 17 horas\nLocal: minha casa\nEspero você!',ops:['Fazer um convite','Dar uma informação','Ensinar uma receita','Escrever uma história'],ok:0,
     gab:'O texto tem data, local e "Espero você!" — é um CONVITE. Identificar a finalidade do texto é essencial para o letramento no 2º ano.',desc:'Reconhecer gênero textual: convite'},
    // D06
    {d:'D06',m:'M6',enun:'Qual é o principal assunto deste texto?',tipo:'texto',texto:'BOLO FOFO É UM PERSONAGEM MUITO ALEGRE QUE ADORA FAZER AMIGOS E VIVER AVENTURAS. ELE MORA EM UM LUGAR CHEIO DE MAGIA.',ops:['A apresentação de um desenho animado','A amizade entre crianças','A divulgação de uma receita','O gosto de comer bolo'],ok:0,
     gab:'O texto fala sobre o personagem Bolo Fofo — um desenho animado. Inferir o assunto geral de um texto é o descritor D06.',desc:'Inferir o assunto do texto'},
    {d:'D06',m:'M8',enun:'Qual é o principal assunto desta história?',tipo:'texto',texto:'O CÃO PEDIU À OVELHA UMA QUANTIDADE DE PÃO. A OVELHA NEGOU. O CÃO APRESENTOU TESTEMUNHAS FALSAS E A OVELHA FOI CONDENADA INJUSTAMENTE.',ops:['Uma mentira que prejudicou a ovelha','Um cachorro ajudando a ovelha','Animais que vivem na fazenda','Uma ovelha que não gosta de frio'],ok:0,
     gab:'O texto trata de uma MENTIRA que prejudicou a ovelha. Inferir o tema central do texto é o descritor D06.',desc:'Inferir o tema central'},
    // D07
    {d:'D07',m:'M9',enun:'Por que Gabriela já sente saudades da tia?',tipo:'texto',texto:'TIA MÁRCIA,\nFOI MUITO BOM FICAR ESSES DIAS COM VOCÊ. PENA QUE AS FÉRIAS ACABARAM.\nBEIJOS, GABRIELA',ops:['Porque as férias acabaram','Porque a tia viajou','Porque Gabriela não mora com a tia','Porque a tia passeava com ela'],ok:0,
     gab:'O texto diz PENA QUE AS FÉRIAS ACABARAM — isso indica que Gabriela sente saudades porque as férias terminaram. Inferir informações é o descritor D07.',desc:'Inferir informação em texto verbal'},
    {d:'D07',m:'M9',enun:'Por que a ovelha foi tosquiada antes do tempo?',tipo:'texto',texto:'MAS NÃO TENDO ELA MEIOS DE PAGAR, FOI FORÇADA A SER TOSQUIADA ANTES DO TEMPO PARA QUE A LÃ FOSSE VENDIDA COMO PAGAMENTO AO CÃO.',ops:['Para pagar o cão com a lã','Porque estava com calor','Porque o inverno chegou','Para ajudar o cão'],ok:0,
     gab:'O texto explica: a lã seria vendida COMO PAGAMENTO AO CÃO. Inferir a causa de uma ação em texto é o descritor D07.',desc:'Inferir causa-consequência'},
    // D08
    {d:'D08',m:'M10',enun:'O cartaz diz HIGIENIZE SUAS MÃOS e mostra uma mão com micróbios. O que a imagem representa?',tipo:'imagem',img:'🖐️',ops:['Uma mão que precisa ser lavada','Uma mão que está limpa','Uma família de bichinhos','Um bichinho fazendo arte'],ok:0,
     gab:'O cartaz mostra uma mão COM MICRÓBIOS — ou seja, uma mão que precisa ser lavada. Inferir em textos que combinam imagem e linguagem verbal é o descritor D08.',desc:'Inferir em texto verbal e não verbal'},
    {d:'D08',m:'M10',enun:'A tirinha mostra personagens compartilhando uma vitória e dizendo: AS MELHORES VITÓRIAS SÃO COMPARTILHADAS! Qual é o sentimento final?',tipo:'texto',texto:'"AS MELHORES VITÓRIAS SÃO COMPARTILHADAS!" — Turma da Mônica',ops:['Solidariedade','Egoísmo','Infelicidade','Tristeza'],ok:0,
     gab:'Compartilhar vitórias demonstra SOLIDARIEDADE — o desejo de celebrar junto com o outro. Interpretar o sentimento em texto multimodal é o descritor D08.',desc:'Inferir sentimento em texto multimodal'},
  ]
};

var DESCRITORES = {
  D01:{desc:'Relacionar elementos sonoros das palavras com sua representação escrita',meta:'M1/M2'},
  D02:{desc:'Ler palavras',meta:'M2/M3'},
  D03:{desc:'Ler frases',meta:'M3/M4'},
  D04:{desc:'Localizar informações explícitas em textos',meta:'M5'},
  D05:{desc:'Reconhecer a finalidade de um texto',meta:'M7'},
  D06:{desc:'Inferir o assunto de um texto',meta:'M6/M8'},
  D07:{desc:'Inferir informações em textos verbais',meta:'M9'},
  D08:{desc:'Inferir informações em textos verbais e não verbais',meta:'M10'},
};

var PERFIS = [
  {min:0,  max:25,  nome:'Pré-leitor 1',ic:'⚠️',cor:'#EF4444',desc:'Não reconhece relação entre sons e letras. Necessita intervenção intensiva em consciência fonológica.'},
  {min:26, max:40,  nome:'Pré-leitor 2',ic:'⚠️',cor:'#F97316',desc:'Inicia relação som-letra mas não lê palavras com autonomia. Fortalecer D01 e iniciar D02.'},
  {min:41, max:55,  nome:'Pré-leitor 3',ic:'🔸',cor:'#F59E0B',desc:'Lê palavras isoladas com dificuldade. Ampliar banco de palavras e trabalhar frases simples.'},
  {min:56, max:70,  nome:'Pré-leitor 4',ic:'🔶',cor:'#EAB308',desc:'Lê palavras e frases simples silabando. Perfil com maior potencial de avanço no 2º ano.'},
  {min:71, max:85,  nome:'Leitor Iniciante',ic:'⭐',cor:'#3B82F6',desc:'Lê com compreensão básica. Avançar para textos mais complexos e inferência.'},
  {min:86, max:100, nome:'Leitor Fluente',ic:'🏆',cor:'#22C55E',desc:'Lê com fluência e compreensão. Estimular produção textual e leitura crítica.'},
];

var METAS_PERFIL = {
  'Pré-leitor 1':['Fortalecer consciência fonológica: rimas, aliterações e segmentação silábica (M1)','Trabalhar relação som-letra de forma sistemática e explícita (M1)','Intervenção intensiva antes de avançar para leitura de palavras'],
  'Pré-leitor 2':['Ampliar relação grafema-fonema com palavras canônicas (M1, M2)','Iniciar leitura de palavras simples com sílabas CV (M3)','Usar fichas de palavras frequentes e jogos com sílabas móveis'],
  'Pré-leitor 3':['Fortalecer leitura de palavras canônicas e não canônicas (M3)','Iniciar leitura de frases simples com suporte de imagem (M4)','Trabalhar famílias silábicas e padrões ortográficos frequentes'],
  'Pré-leitor 4':['Ampliar leitura de frases e textos curtos (M4, M5)','Trabalhar localização de informações explícitas em textos (M5)','Perfil com maior potencial de avanço — intensificar estimulação'],
  'Leitor Iniciante':['Avançar para textos de maior extensão com compreensão (M5, M6)','Trabalhar inferência básica e reconhecimento de gêneros textuais (M7, M8)','Estimular produção escrita com propósito comunicativo (M11)'],
  'Leitor Fluente':['Estimular compreensão de textos mais complexos e inferência (M9, M10)','Avançar para produção textual autônoma e revisão (M11)','Diversificar gêneros textuais e práticas de leitura literária'],
};

// ══════════════════════════════════════════
// ESTADO
// ══════════════════════════════════════════
var S = {qs:[],qi:0,ac:0,er:0,nome:'',ano:1,registros:[],modo:'sim',modoBadge:'',treinoD:null};
var modoSel = 'sim';
var abaAtual = 'simulado';
var treinoDSel = null;

// ══════════════════════════════════════════
// NAVEGAÇÃO
// ══════════════════════════════════════════
function ir(id) {
  document.querySelectorAll('.pg').forEach(function(p) {
    p.style.display = 'none';
    p.classList.remove('ativa');
  });
  var el = document.getElementById(id);
  if (id === 'pg-jogo') { el.style.display = 'flex'; }
  else if (id === 'pg-resultado' || id === 'pg-hist') { el.style.display = 'block'; }
  else { el.style.display = 'block'; el.classList.add('ativa'); }
}

function irMenu() {
  ir('pg-menu');
  renderHistLista();
}

function abaMenu(aba, el) {
  abaAtual = aba;
  document.querySelectorAll('.tab').forEach(function(t){ t.classList.remove('on'); });
  el.classList.add('on');
  document.getElementById('aba-simulado').style.display = aba === 'simulado' ? 'block' : 'none';
  document.getElementById('aba-treino').style.display = aba === 'treino' ? 'block' : 'none';
  document.getElementById('aba-historico').style.display = aba === 'historico' ? 'block' : 'none';
  if (aba === 'treino') renderDGrid();
  if (aba === 'historico') renderHistLista();
}

function selModo(m) {
  modoSel = m;
  document.getElementById('modo-sim').classList.toggle('sel', m === 'sim');
  document.getElementById('modo-com').classList.toggle('sel', m === 'com');
}

// ══════════════════════════════════════════
// INICIAR SIMULADO
// ══════════════════════════════════════════
function iniciarSimulado() {
  var ano = parseInt(document.getElementById('cfg-ano').value);
  var qtd = parseInt(document.getElementById('cfg-qtd').value);
  var nome = document.getElementById('cfg-nome').value.trim() || 'Estudante';
  var pool = BANCO[ano].slice().sort(function(){ return Math.random() - .5; });
  S = {qs:pool.slice(0,qtd),qi:0,ac:0,er:0,nome:nome,ano:ano,registros:[],modo:modoSel,treinoD:null};
  document.getElementById('q-tot').textContent = S.qs.length;
  ir('pg-jogo');
  renderQ();
}

// ══════════════════════════════════════════
// TREINO POR DESCRITOR
// ══════════════════════════════════════════
function renderDGrid() {
  var ano = parseInt(document.getElementById('tr-ano').value) || 1;
  var ds = {};
  BANCO[ano].forEach(function(q){ ds[q.d] = true; });
  var html = '';
  Object.keys(DESCRITORES).forEach(function(d) {
    var info = DESCRITORES[d];
    var disponivel = ds[d];
    var sel = treinoDSel === d;
    if (!disponivel) return;
    html += '<div class="d-card' + (sel?' sel':'') + '" onclick="selD(\'' + d + '\')">' +
      '<div class="d-card-cod">' + d + '</div>' +
      '<div class="d-card-desc">' + info.desc.substring(0,40) + '...</div>' +
      '</div>';
  });
  document.getElementById('d-grid').innerHTML = html;
}

function selD(d) {
  treinoDSel = d;
  renderDGrid();
}

function iniciarTreino() {
  if (!treinoDSel) { alert('Selecione um descritor para treinar!'); return; }
  var ano = parseInt(document.getElementById('tr-ano').value);
  var nome = document.getElementById('tr-nome').value.trim() || 'Estudante';
  var pool = BANCO[ano].filter(function(q){ return q.d === treinoDSel; });
  if (!pool.length) { alert('Sem questões para esse descritor neste ano.'); return; }
  S = {qs:pool.slice().sort(function(){return Math.random()-.5;}),qi:0,ac:0,er:0,
       nome:nome,ano:ano,registros:[],modo:'com',treinoD:treinoDSel};
  document.getElementById('q-tot').textContent = S.qs.length;
  ir('pg-jogo');
  renderQ();
}

// ══════════════════════════════════════════
// RENDERIZAR QUESTÃO
// ══════════════════════════════════════════
function renderQ() {
  if (S.qi >= S.qs.length) { finalizar(); return; }
  var q = S.qs[S.qi];
  var pct = Math.round(S.qi / S.qs.length * 100);
  document.getElementById('q-num').textContent = S.qi + 1;
  document.getElementById('q-placar').textContent = 'Acertos ' + S.ac + ' · Erros ' + S.er;
  document.getElementById('q-prog').style.width = pct + '%';
  document.getElementById('q-fb').style.display = 'none';
  document.getElementById('q-gabarito').style.display = 'none';
  document.getElementById('btn-prox').style.display = 'none';

  var idxs = [0,1,2,3].sort(function(){ return Math.random() - .5; });
  var ops_emb = idxs.map(function(i){ return q.ops[i]; });
  var ok_emb = idxs.indexOf(q.ok);

  var modoBadge = S.treinoD ?
    '<span class="q-modo-badge" style="background:color-mix(in srgb, #FEF3C7 var(--tint-mix), var(--color-surface));color:#D97706">Treino ' + S.treinoD + '</span>' :
    (S.modo === 'com' ? '<span class="q-modo-badge" style="background:color-mix(in srgb, #DCFCE7 var(--tint-mix), var(--color-surface));color:color-mix(in srgb, #166534 var(--ink-mix), var(--color-text-primary))">Comentado</span>' : '');

  var html = '<div class="q-header"><span class="q-d">' + q.d + '</span><span class="q-meta">Meta ' + q.m + ' · ' + S.ano + 'º Ano</span>' + modoBadge + '</div>' +
    '<div class="q-card">';

  if (q.tipo === 'imagem' && q.img) {
    html += '<div class="q-img"><span class="em">' + q.img + '</span></div>';
  }
  if (q.tipo === 'imagem4' && q.imgs) {
    html += '<div class="q-img" style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">';
    q.imgs.forEach(function(img, i) {
      html += '<div style="text-align:center"><span style="font-size:2.2rem">' + img + '</span>' +
        '<div style="font-size:.65rem;font-weight:700;color:color-mix(in srgb, #374151 var(--ink-mix), var(--color-text-primary));margin-top:3px">' + (q.nomes ? q.nomes[i] : '') + '</div></div>';
    });
    html += '</div>';
  }
  if (q.texto) {
    html += '<div class="q-txt">' + q.texto.replace(/\n/g,'<br>') + '</div>';
  }
  html += '<div class="q-enun">' + q.enun + '</div>';
  html += '<div class="ops">';
  var letras = ['A','B','C','D'];
  ops_emb.forEach(function(op, i) {
    html += '<div class="op" id="op' + i + '" data-ok="' + (i===ok_emb?1:0) + '" data-idx="' + i + '" onclick="responder(this)">' +
      '<div class="op-letra">' + letras[i] + '</div>' +
      '<div class="op-txt">' + op + '</div></div>';
  });
  html += '</div></div>';
  document.getElementById('q-conteudo').innerHTML = html;
}

// ══════════════════════════════════════════
// RESPONDER
// ══════════════════════════════════════════
function responder(el) {
  document.querySelectorAll('.op').forEach(function(op){ op.onclick = null; });
  var ok = el.getAttribute('data-ok') === '1';
  var q = S.qs[S.qi];
  el.classList.add(ok ? 'certa' : 'errada');
  if (!ok) {
    document.querySelectorAll('.op[data-ok="1"]').forEach(function(c){ c.classList.add('destaque'); });
    S.er++;
  } else { S.ac++; }
  S.registros.push({d:q.d,m:q.m,ok:ok?1:0,enun:q.enun});
  var fb = document.getElementById('q-fb');
  fb.style.display = 'block';
  fb.className = 'fb-box ' + (ok?'ok':'err');
  fb.textContent = ok ? 'Correto!' : 'Resposta incorreta.';
  document.getElementById('q-placar').textContent = 'Acertos ' + S.ac + ' · Erros ' + S.er;

  // Gabarito comentado
  if (S.modo === 'com' || S.treinoD) {
    var gab = document.getElementById('q-gabarito');
    document.getElementById('q-gabarito-txt').textContent = q.gab || '';
    document.getElementById('q-gabarito-d').textContent = q.desc || q.d;
    gab.style.display = 'block';
  }

  setTimeout(function(){ document.getElementById('btn-prox').style.display = 'block'; }, 500);
  if (!S.treinoD) {
    setTimeout(proxima, ok ? 1600 : 2400);
  }
}

function proxima() {
  document.getElementById('btn-prox').style.display = 'none';
  S.qi++;
  renderQ();
}

// ══════════════════════════════════════════
// FINALIZAR
// ══════════════════════════════════════════
function finalizar() {
  ir('pg-resultado');
  var tot = S.qs.length;
  var pct = Math.round(S.ac / tot * 100);
  var perfil = PERFIS[0];
  for (var i = 0; i < PERFIS.length; i++) {
    if (pct >= PERFIS[i].min && pct <= PERFIS[i].max) { perfil = PERFIS[i]; break; }
  }
  var iconePerfil = pct >= 86 ? 'i-trofeu' : pct >= 71 ? 'i-estrela' : pct >= 41 ? 'i-alvo' : 'i-alerta';
  document.getElementById('r-ic').innerHTML = '<svg class="icon" aria-hidden="true"><use href="#' + iconePerfil + '"/></svg>';
  document.getElementById('r-perfil').textContent = perfil.nome;
  document.getElementById('r-perfil').style.color = perfil.cor;
  document.getElementById('r-sub').textContent = S.nome + ' · ' + S.ano + 'º ano · ' +
    (S.treinoD ? 'Treino ' + S.treinoD : (S.modo === 'com' ? 'Modo Comentado' : 'Simulado'));
  document.getElementById('r-ac').textContent = S.ac;
  document.getElementById('r-er').textContent = S.er;
  document.getElementById('r-pct').textContent = pct + '%';

  // Desempenho por descritor
  var desemp = {};
  S.registros.forEach(function(r) {
    if (!desemp[r.d]) desemp[r.d] = {ac:0,tot:0};
    desemp[r.d].tot++;
    if (r.ok) desemp[r.d].ac++;
  });
  var descHtml = '';
  Object.keys(DESCRITORES).forEach(function(d) {
    var info = DESCRITORES[d];
    var res = desemp[d];
    var codClass = 'na'; var dpct = '';
    if (res) {
      var dp = Math.round(res.ac/res.tot*100);
      dpct = dp + '%';
      codClass = dp >= 70 ? 'ok' : 'err';
    }
    descHtml += '<div class="d-item"><span class="d-cod ' + codClass + '">' + d + '</span>' +
      '<span class="d-desc">' + info.desc + '</span>' +
      '<span class="d-pct">' + dpct + '</span></div>';
  });
  document.getElementById('r-descritores').innerHTML = descHtml;

  // Metas
  var metasArr = METAS_PERFIL[perfil.nome] || [];
  var metasHtml = '<h4>Próximos passos — ' + perfil.nome + '</h4>';
  metasArr.forEach(function(m){ metasHtml += '<div class="meta-item">' + m + '</div>'; });
  document.getElementById('r-metas').innerHTML = metasHtml;

  // Relatório
  var pontos = [];
  Object.keys(desemp).forEach(function(d) {
    var res = desemp[d];
    var dp = Math.round(res.ac/res.tot*100);
    if (dp < 70) pontos.push(DESCRITORES[d].desc + ' (' + d + ': ' + dp + '%)');
  });
  var rel = '<strong>Estudante:</strong> ' + S.nome + '<br>' +
    '<strong>Ano:</strong> ' + S.ano + 'º ano<br>' +
    '<strong>Perfil:</strong> ' + perfil.nome + '<br>' +
    '<strong>Aproveitamento:</strong> ' + S.ac + '/' + tot + ' (' + pct + '%)<br>' +
    '<strong>Caracterização:</strong> ' + perfil.desc + '<br>';
  if (pontos.length) {
    rel += '<br><strong>Habilidades a desenvolver:</strong><br>';
    pontos.forEach(function(p){ rel += '• ' + p + '<br>'; });
  } else {
    rel += '<br>Desempenho adequado em todos os descritores avaliados.';
  }
  rel += '<br><em style="font-size:.72rem;color:var(--color-text-muted)">Matriz SIMAIS Alfa · PRO-ALFA RN · SEEC/RN 2026</em>';
  document.getElementById('r-rel').innerHTML = rel;

  // Salvar no histórico
  salvarHistorico(perfil, pct, tot, desemp);
}

// ══════════════════════════════════════════
// HISTÓRICO
// ══════════════════════════════════════════
function getHist() {
  try { return JSON.parse(localStorage.getItem('simais_hist') || '[]'); } catch(e){ return []; }
}

function salvarHistorico(perfil, pct, tot, desemp) {
  var hist = getHist();
  hist.unshift({
    id: Date.now(),
    nome: S.nome,
    ano: S.ano,
    data: new Date().toLocaleDateString('pt-BR'),
    perfil: perfil.nome,
    cor: perfil.cor,
    pct: pct,
    ac: S.ac,
    er: S.er,
    tot: tot,
    modo: S.treinoD ? 'Treino ' + S.treinoD : S.modo,
    desemp: desemp,
  });
  if (hist.length > 50) hist = hist.slice(0, 50);
  try { localStorage.setItem('simais_hist', JSON.stringify(hist)); } catch(e){}
}

function renderHistLista() {
  var hist = getHist();
  var el = document.getElementById('hist-lista');
  if (!hist.length) {
    el.innerHTML = '<div class="empty-hist"><div class="empty-hist-ic"><svg class="icon" aria-hidden="true"><use href="#i-checklist"/></svg></div><div>Nenhum simulado realizado ainda.</div></div>';
    return;
  }
  var html = '';
  hist.slice(0,20).forEach(function(h) {
    html += '<div class="hist-item">' +
      '<div class="hist-topo">' +
        '<span class="hist-nome">' + h.nome + '</span>' +
        '<span class="hist-data">' + h.data + '</span>' +
      '</div>' +
      '<div class="hist-perfil" style="color:' + h.cor + '">' + h.perfil + '</div>' +
      '<div class="hist-stats">' +
        '<span>' + h.ano + 'º ano</span>' +
        '<span>' + h.ac + ' acertos · ' + h.er + ' erros</span>' +
        '<span>' + h.pct + '%</span>' +
        '<span>' + (h.modo === 'sim' ? 'Simulado' : h.modo === 'com' ? 'Comentado' : h.modo) + '</span>' +
      '</div>' +
    '</div>';
  });
  el.innerHTML = html;
}

function limparHistorico() {
  if (confirm('Limpar todo o histórico de simulados?')) {
    localStorage.removeItem('simais_hist');
    renderHistLista();
  }
}

// ══════════════════════════════════════════
// PDF
// ══════════════════════════════════════════
function exportarPDF() {
  var rel = document.getElementById('r-rel').innerHTML;
  var desch = document.getElementById('r-descritores').innerHTML;
  var metash = document.getElementById('r-metas').innerHTML;
  var perfil = document.getElementById('r-perfil').textContent;
  var sub = document.getElementById('r-sub').textContent;
  document.getElementById('pdf-conteudo').innerHTML =
    '<div class="pdf-sec" style="margin-bottom:12px">' +
    '<div style="font-weight:700;color:color-mix(in srgb, #1E3A5F var(--ink-mix), var(--color-text-primary));margin-bottom:6px">👤 ' + sub + '</div>' +
    '<div style="font-weight:700;color:#B87A10;font-size:1.1rem">' + perfil + '</div>' +
    '</div>' +
    '<div class="pdf-sec" style="margin-bottom:12px"><div style="font-weight:700;margin-bottom:6px">Desempenho por Descritor:</div>' + desch + '</div>' +
    '<div class="pdf-sec" style="margin-bottom:12px">' + metash + '</div>' +
    '<div class="pdf-sec">' + rel + '</div>';
  document.title = 'SIMAIS_' + S.nome.replace(/\s/g,'_') + '_' + new Date().toLocaleDateString('pt-BR').replace(/\//g,'-');
  window.print();
  setTimeout(function(){ document.title = 'SIMAIS Alfa RN | FluenteMente'; }, 2000);
}

// INIT
window.onload = function() { renderDGrid(); renderHistLista(); };
