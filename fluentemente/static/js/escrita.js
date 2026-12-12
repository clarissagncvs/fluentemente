// ══ NAVEGAÇÃO ══
function ir(id){
  document.querySelectorAll('.pg').forEach(function(p){p.classList.remove('ativa');});
  document.getElementById(id).classList.add('ativa');
  window.scrollTo(0,0);
}
function irMenu(){ir('pg-menu');}
function irDitado(){
  ditIniciarConfig();
  ir('pg-ditado');
}
function irHipotese(){ir('pg-hipotese');}
function irOrto(){
  document.getElementById('ort-cfg').style.display='block';
  document.getElementById('ort-jogo').style.display='none';
  document.getElementById('ort-res').style.display='none';
  ir('pg-orto');
}
function irMont(){
  document.getElementById('mon-cfg').style.display='block';
  document.getElementById('mon-jogo').style.display='none';
  document.getElementById('mon-res').style.display='none';
  ir('pg-mont');
}

// ══════════════════════════════════════
// MÓDULO 1 — HIPÓTESE DE ESCRITA
// ══════════════════════════════════════
var nivelSel = null;

function selNivel(el, nivel) {
  document.querySelectorAll('.nivel-btn').forEach(function(b){
    b.classList.remove('sel');
  });
  el.classList.add('sel');
  nivelSel = nivel;
}

function gerarRelatorio() {
  var nome = document.getElementById('hip-nome').value.trim();
  var ano  = document.getElementById('hip-ano').value;
  var data = document.getElementById('hip-data').value;
  var pal  = document.getElementById('hip-palavra').value.trim();
  var esc  = document.getElementById('hip-escreveu').value.trim();
  var obs  = document.getElementById('hip-obs').value.trim();

  if (!nome || !nivelSel) {
    alert('Preencha o nome do paciente e selecione o nível de hipótese!');
    return;
  }

  var niveis = {
    n1: {nome:'Pré-silábico', cor:'#9333EA', intervencao:'Trabalhar quantidade e variedade de letras. Jogos de identificação de letras e sons iniciais. Atividades de consciência fonológica no nível da sílaba.'},
    n2: {nome:'Silábico sem valor sonoro', cor:'#2563EB', intervencao:'Associar letras a sons. Atividades com vogais e consoantes. Trabalhar a relação grafema-fonema com palavras curtas.'},
    n3: {nome:'Silábico com valor sonoro', cor:'#D97706', intervencao:'Ampliar a representação silábica. Trabalhar consciência fonêmica e decodificação. Ditado de sílabas e palavras simples.'},
    n4: {nome:'Silábico-alfabético', cor:'#16A34A', intervencao:'Consolidar o princípio alfabético. Leitura e escrita de palavras com padrões canônicos e não canônicos. Trabalhar ortografia inicial.'},
    n5: {nome:'Alfabético', cor:'#DC2626', intervencao:'Foco em ortografia e produção textual. Trabalhar regras ortográficas, pontuação e coesão. Leitura fluente para modelo de escrita.'},
  };

  var n = niveis[nivelSel];
  var dataFmt = data ? new Date(data+'T12:00:00').toLocaleDateString('pt-BR') : 'Não informada';

  var html =
    '<div class="rel-row"><span class="rel-key">Paciente</span><span class="rel-val">'+nome+'</span></div>'+
    '<div class="rel-row"><span class="rel-key">Ano Escolar</span><span class="rel-val">'+(ano||'Não informado')+'</span></div>'+
    '<div class="rel-row"><span class="rel-key">Data</span><span class="rel-val">'+dataFmt+'</span></div>'+
    (pal?'<div class="rel-row"><span class="rel-key">Palavra ditada</span><span class="rel-val">'+pal+'</span></div>':'')+
    (esc?'<div class="rel-row"><span class="rel-key">Como escreveu</span><span class="rel-val">'+esc+'</span></div>':'')+
    '<div class="rel-row"><span class="rel-key">Hipótese</span><span class="rel-val" style="color:'+n.cor+'">'+n.nome+'</span></div>'+
    (obs?'<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--color-border-medium)"><div class="rel-key" style="margin-bottom:4px">Observações</div><div style="font-size:.8rem;color:color-mix(in srgb, #374151 var(--ink-mix), var(--color-text-primary));line-height:1.6">'+obs+'</div></div>':'');

  document.getElementById('rel-conteudo').innerHTML = html;
  document.getElementById('rel-ia').innerHTML =
    '🤖 <b>Intervenção recomendada:</b> ' + n.intervencao;

  document.getElementById('hip-relatorio').style.display = 'block';
  document.getElementById('hip-relatorio').scrollIntoView({behavior:'smooth'});
}

// ══════════════════════════════════════
// MÓDULO 2 — PADRÕES ORTOGRÁFICOS
// ══════════════════════════════════════
var ORT_BANCO = {
  1: [
    {img:'🏠',inst:'Como se escreve CASA?',badge:'Padrão CV',dica:'CA · SA',
     ops:[{p:'CASA',s:'CA-SA',ok:1},{p:'KAZA',s:'KA-ZA',ok:0},{p:'CAZA',s:'CA-ZA',ok:0},{p:'KASA',s:'KA-SA',ok:0}]},
    {img:'⚽',inst:'Como se escreve BOLA?',badge:'Padrão CV',dica:'BO · LA',
     ops:[{p:'BOLA',s:'BO-LA',ok:1},{p:'BOLA',s:'BO-LA',ok:1},{p:'BOBA',s:'BO-BA',ok:0},{p:'POLA',s:'PO-LA',ok:0}]},
    {img:'🦊',inst:'Como se escreve GATO?',badge:'Padrão CV',dica:'GA · TO',
     ops:[{p:'GATO',s:'GA-TO',ok:1},{p:'GATU',s:'GA-TU',ok:0},{p:'JATO',s:'JA-TO',ok:0},{p:'GATE',s:'GA-TE',ok:0}]},
    {img:'🐟',inst:'Como se escreve PEIXE?',badge:'Dígrafo EI',dica:'PEI · XE',
     ops:[{p:'PEIXE',s:'PEI-XE',ok:1},{p:'PEXE',s:'PE-XE',ok:0},{p:'PAICHE',s:'PAI-CHE',ok:0},{p:'PEICHE',s:'PEI-CHE',ok:0}]},
    {img:'🌙',inst:'Como se escreve LUA?',badge:'Padrão CV',dica:'LU · A',
     ops:[{p:'LUA',s:'LU-A',ok:1},{p:'LUÃ',s:'LU-Ã',ok:0},{p:'LUBA',s:'LU-BA',ok:0},{p:'LUHA',s:'LU-HA',ok:0}]},
    {img:'🐘',inst:'Como se escreve MACACO?',badge:'Padrão CV',dica:'MA · CA · CO',
     ops:[{p:'MACACO',s:'MA-CA-CO',ok:1},{p:'MAKAKO',s:'MA-KA-KO',ok:0},{p:'MASACO',s:'MA-SA-CO',ok:0},{p:'MACACO',s:'MA-CA-CO',ok:1}]},
    {img:'🌳',inst:'Como se escreve ÁRVORE?',badge:'Encontro vogal',dica:'ÁR · VO · RE',
     ops:[{p:'ÁRVORE',s:'ÁR-VO-RE',ok:1},{p:'ARVORI',s:'AR-VO-RI',ok:0},{p:'ARVORE',s:'AR-VO-RE',ok:0},{p:'ÁRVORI',s:'ÁR-VO-RI',ok:0}]},
    {img:'🍎',inst:'Como se escreve MAÇÃ?',badge:'Cedilha + til',dica:'MA · ÇÃ',
     ops:[{p:'MAÇÃ',s:'MA-ÇÃ',ok:1},{p:'MASSA',s:'MAS-SA',ok:0},{p:'MASÃ',s:'MA-SÃ',ok:0},{p:'MAÇAN',s:'MA-ÇAN',ok:0}]},
    {img:'📚',inst:'Como se escreve ESCOLA?',badge:'ES inicial',dica:'ES · CO · LA',
     ops:[{p:'ESCOLA',s:'ES-CO-LA',ok:1},{p:'ISCOLA',s:'IS-CO-LA',ok:0},{p:'ESCOLA',s:'ES-CO-LA',ok:1},{p:'ESKOLA',s:'ES-KO-LA',ok:0}]},
    {img:'🌸',inst:'Como se escreve FLOR?',badge:'Encontro consonantal',dica:'FLOR',
     ops:[{p:'FLOR',s:'FLOR',ok:1},{p:'FILOR',s:'FI-LOR',ok:0},{p:'FLOIR',s:'FLOIR',ok:0},{p:'FLOER',s:'FLOER',ok:0}]},
  ],
  2: [
    {img:'🦷',inst:'Como se escreve DENTE?',badge:'Dígrafo NT',dica:'DEN · TE',
     ops:[{p:'DENTE',s:'DEN-TE',ok:1},{p:'DENTTE',s:'DEN-TTE',ok:0},{p:'DENTI',s:'DEN-TI',ok:0},{p:'DENE',s:'DE-NE',ok:0}]},
    {img:'🐴',inst:'Como se escreve CAVALO?',badge:'Padrão CV',dica:'CA · VA · LO',
     ops:[{p:'CAVALO',s:'CA-VA-LO',ok:1},{p:'KAVALO',s:'KA-VA-LO',ok:0},{p:'CAVALU',s:'CA-VA-LU',ok:0},{p:'CABALO',s:'CA-BA-LO',ok:0}]},
    {img:'🌊',inst:'Como se escreve CHUVA?',badge:'Dígrafo CH',dica:'CHU · VA',
     ops:[{p:'CHUVA',s:'CHU-VA',ok:1},{p:'XUVA',s:'XU-VA',ok:0},{p:'XHUVA',s:'XHU-VA',ok:0},{p:'SHUVA',s:'SHU-VA',ok:0}]},
    {img:'🎂',inst:'Como se escreve PASTEL?',badge:'Sílaba fechada',dica:'PAS · TEL',
     ops:[{p:'PASTEL',s:'PAS-TEL',ok:1},{p:'PASTEU',s:'PAS-TEU',ok:0},{p:'PASTEL',s:'PAS-TEL',ok:1},{p:'PAXTEL',s:'PAX-TEL',ok:0}]},
    {img:'🏃',inst:'Como se escreve MENINO?',badge:'Padrão CV',dica:'ME · NI · NO',
     ops:[{p:'MENINO',s:'ME-NI-NO',ok:1},{p:'MININO',s:'MI-NI-NO',ok:0},{p:'MENINU',s:'ME-NI-NU',ok:0},{p:'MENINO',s:'ME-NI-NO',ok:1}]},
    {img:'🌺',inst:'Como se escreve JARDIM?',badge:'M final',dica:'JAR · DIM',
     ops:[{p:'JARDIM',s:'JAR-DIM',ok:1},{p:'JARDIM',s:'JAR-DIM',ok:1},{p:'JARDIM',s:'JAR-DIM',ok:1},{p:'JARDIN',s:'JAR-DIN',ok:0}]},
    {img:'🐦',inst:'Como se escreve PÁSSARO?',badge:'SS · acento',dica:'PÁS · SA · RO',
     ops:[{p:'PÁSSARO',s:'PÁS-SA-RO',ok:1},{p:'PASARO',s:'PA-SA-RO',ok:0},{p:'PASSARO',s:'PAS-SA-RO',ok:0},{p:'PÁSARO',s:'PÁS-A-RO',ok:0}]},
    {img:'🍊',inst:'Como se escreve LARANJA?',badge:'Dígrafo LH/NH',dica:'LA · RAN · JA',
     ops:[{p:'LARANJA',s:'LA-RAN-JA',ok:1},{p:'LARANGA',s:'LA-RAN-GA',ok:0},{p:'LARÂNJA',s:'LA-RÂN-JA',ok:0},{p:'LARANJA',s:'LA-RAN-JA',ok:1}]},
    {img:'🎸',inst:'Como se escreve GUITARRA?',badge:'GU dígrafo',dica:'GUI · TAR · RA',
     ops:[{p:'GUITARRA',s:'GUI-TAR-RA',ok:1},{p:'GITARRA',s:'GI-TAR-RA',ok:0},{p:'GUITTARA',s:'GUIT-TA-RA',ok:0},{p:'QUITARRA',s:'QUI-TAR-RA',ok:0}]},
    {img:'🌙',inst:'Como se escreve NOITE?',badge:'Ditongo OI',dica:'NOI · TE',
     ops:[{p:'NOITE',s:'NOI-TE',ok:1},{p:'NOITI',s:'NOI-TI',ok:0},{p:'NAOITE',s:'NA-OI-TE',ok:0},{p:'NOITCHE',s:'NOIT-CHE',ok:0}]},
  ],
  3: [
    {img:'🏫',inst:'Como se escreve BIBLIOTECA?',badge:'Encontro conson.',dica:'BI · BLI · O · TE · CA',
     ops:[{p:'BIBLIOTECA',s:'BI-BLI-O-TE-CA',ok:1},{p:'BIBLIUTECA',s:'BI-BLI-U-TE-CA',ok:0},{p:'BIBLIOTÉCA',s:'BI-BLI-O-TÉ-CA',ok:0},{p:'BIBLIOTHECA',s:'BI-BLI-O-THE-CA',ok:0}]},
    {img:'🔬',inst:'Como se escreve EXPERIMENTO?',badge:'EXP inicial',dica:'EX · PE · RI · MEN · TO',
     ops:[{p:'EXPERIMENTO',s:'EX-PE-RI-MEN-TO',ok:1},{p:'ESPERIMENETO',s:'ES-PE-RI-ME-NE-TO',ok:0},{p:'EXPEREMENTO',s:'EX-PE-RE-MEN-TO',ok:0},{p:'EXPERIMENTO',s:'EX-PE-RI-MEN-TO',ok:1}]},
    {img:'🌍',inst:'Como se escreve GEOGRÁFICO?',badge:'G+E/I som de J',dica:'GE · O · GRÁ · FI · CO',
     ops:[{p:'GEOGRÁFICO',s:'GE-O-GRÁ-FI-CO',ok:1},{p:'JEOGRÁFICO',s:'JE-O-GRÁ-FI-CO',ok:0},{p:'GEAGRÁFICO',s:'GEA-GRÁ-FI-CO',ok:0},{p:'GEOGRAFICO',s:'GE-O-GRA-FI-CO',ok:0}]},
    {img:'🏆',inst:'Como se escreve CAMPEÃO?',badge:'Ditongo ÃO',dica:'CAM · PE · ÃO',
     ops:[{p:'CAMPEÃO',s:'CAM-PE-ÃO',ok:1},{p:'CAMPIÃO',s:'CAM-PI-ÃO',ok:0},{p:'CAMPEAM',s:'CAM-PE-AM',ok:0},{p:'CAMPEÃO',s:'CAM-PE-ÃO',ok:1}]},
    {img:'⚗️',inst:'Como se escreve QUÍMICO?',badge:'QU + acento',dica:'QUÍ · MI · CO',
     ops:[{p:'QUÍMICO',s:'QUÍ-MI-CO',ok:1},{p:'KIMICO',s:'KI-MI-CO',ok:0},{p:'QUIMICO',s:'QUI-MI-CO',ok:0},{p:'QUÍMICO',s:'QUÍ-MI-CO',ok:1}]},
    {img:'🧪',inst:'Como se escreve HIPÓTESE?',badge:'H mudo + acento',dica:'HI · PÓ · TE · SE',
     ops:[{p:'HIPÓTESE',s:'HI-PÓ-TE-SE',ok:1},{p:'IPOTESE',s:'I-PO-TE-SE',ok:0},{p:'HIPOTÉSE',s:'HI-PO-TÉ-SE',ok:0},{p:'HIPOTESE',s:'HI-PO-TE-SE',ok:0}]},
    {img:'🦁',inst:'Como se escreve LEÃO?',badge:'Ditongo ÃO',dica:'LE · ÃO',
     ops:[{p:'LEÃO',s:'LE-ÃO',ok:1},{p:'LIÃU',s:'LI-ÃU',ok:0},{p:'LEAM',s:'LE-AM',ok:0},{p:'LIÃO',s:'LI-ÃO',ok:0}]},
    {img:'🎭',inst:'Como se escreve EXCEÇÃO?',badge:'Ç + ditongo ÃO',dica:'EX · CE · ÇÃO',
     ops:[{p:'EXCEÇÃO',s:'EX-CE-ÇÃO',ok:1},{p:'EXEÇÃO',s:'EXE-ÇÃO',ok:0},{p:'EXCESÃO',s:'EX-CE-SÃO',ok:0},{p:'EXCESSÃO',s:'EX-CES-SÃO',ok:0}]},
  ],
  4: [
    {img:'🧬',inst:'Como se escreve HEREDITARIEDADE?',badge:'Palavra complexa',dica:'HE · RE · DI · TÁ · RI · E · DA · DE',
     ops:[{p:'HEREDITARIEDADE',s:'longa',ok:1},{p:'HEREDITARIDADE',s:'longa',ok:0},{p:'HEREDITARIEDADDE',s:'longa',ok:0},{p:'HEREDETARIEDADE',s:'longa',ok:0}]},
    {img:'⚖️',inst:'Como se escreve PRIVILÉGIO?',badge:'G+I som J',dica:'PRI · VI · LÉ · GIO',
     ops:[{p:'PRIVILÉGIO',s:'PRI-VI-LÉ-GIO',ok:1},{p:'PRIVILEGIO',s:'PRI-VI-LE-GIO',ok:0},{p:'PRIVILEJIO',s:'PRI-VI-LE-JIO',ok:0},{p:'PRIVELEGO',s:'PRI-VE-LE-GO',ok:0}]},
    {img:'🔭',inst:'Como se escreve FENÔMENO?',badge:'Acento circunflexo',dica:'FE · NÔ · ME · NO',
     ops:[{p:'FENÔMENO',s:'FE-NÔ-ME-NO',ok:1},{p:'FENOMENO',s:'FE-NO-ME-NO',ok:0},{p:'FENÓMENO',s:'FE-NÓ-ME-NO',ok:0},{p:'FINOMENO',s:'FI-NO-ME-NO',ok:0}]},
    {img:'🌡️',inst:'Como se escreve TEMPERATURA?',badge:'Palavra longa',dica:'TEM · PE · RA · TU · RA',
     ops:[{p:'TEMPERATURA',s:'TEM-PE-RA-TU-RA',ok:1},{p:'TEMPERTURA',s:'TEM-PER-TU-RA',ok:0},{p:'TIMPIRATURA',s:'TIM-PI-RA-TU-RA',ok:0},{p:'TEMPERATURA',s:'TEM-PE-RA-TU-RA',ok:1}]},
    {img:'🗺️',inst:'Como se escreve TERRITÓRIO?',badge:'RR dígrafo + acento',dica:'TER · RI · TÓ · RIO',
     ops:[{p:'TERRITÓRIO',s:'TER-RI-TÓ-RIO',ok:1},{p:'TERITORIO',s:'TE-RI-TO-RIO',ok:0},{p:'TERRITÓRIO',s:'TER-RI-TÓ-RIO',ok:1},{p:'TERRATÓRIO',s:'TER-RA-TÓ-RIO',ok:0}]},
    {img:'💊',inst:'Como se escreve ANTIBIÓTICO?',badge:'Palavra técnica',dica:'AN · TI · BI · Ó · TI · CO',
     ops:[{p:'ANTIBIÓTICO',s:'AN-TI-BI-Ó-TI-CO',ok:1},{p:'ANTIBIOTICO',s:'AN-TI-BI-O-TI-CO',ok:0},{p:'ANTBIÓTICO',s:'ANT-BI-Ó-TI-CO',ok:0},{p:'ANTIBIÓTICO',s:'AN-TI-BI-Ó-TI-CO',ok:1}]},
    {img:'💡',inst:'Como se escreve EXCEÇÃO?',badge:'X=S+Ç · BNCC EF04LP05',dica:'EX · CE · ÇÃO',
     ops:[{p:'EXCEÇÃO',s:'EX-CE-ÇÃO',ok:1},{p:'ESSEÇÃO',s:'ES-SE-ÇÃO',ok:0},{p:'EXEÇÃO',s:'EX-E-ÇÃO',ok:0},{p:'EXCESSÃO',s:'EX-CES-SÃO',ok:0}]},
    {img:'🚿',inst:'Como se escreve CHUVEIRO?',badge:'CH dígrafo · BNCC EF04LP03',dica:'CHU · VEI · RO',
     ops:[{p:'CHUVEIRO',s:'CHU-VEI-RO',ok:1},{p:'XUVEIRO',s:'XU-VEI-RO',ok:0},{p:'SHUVEIRO',s:'SHU-VEI-RO',ok:0},{p:'CHUVEYRO',s:'CHU-VEY-RO',ok:0}]},
    {img:'🌿',inst:'Como se escreve NATUREZA?',badge:'Z/S ortografia · BNCC EF04LP04',dica:'NA · TU · RE · ZA',
     ops:[{p:'NATUREZA',s:'NA-TU-RE-ZA',ok:1},{p:'NATURALEZA',s:'NA-TU-RA-LE-ZA',ok:0},{p:'NATURESA',s:'NA-TU-RE-SA',ok:0},{p:'NATRUREZA',s:'NA-TRU-RE-ZA',ok:0}]},
    {img:'⚡',inst:'Como se escreve ELETRICIDADE?',badge:'Derivação · BNCC EF04LP06',dica:'E · LE · TRI · CI · DA · DE',
     ops:[{p:'ELETRICIDADE',s:'E-LE-TRI-CI-DA-DE',ok:1},{p:'ELETRISIDADE',s:'E-LE-TRI-SI-DA-DE',ok:0},{p:'ELECTRISIDADE',s:'E-LEC-TRI-SI-DA-DE',ok:0},{p:'ELETRICIDADI',s:'E-LE-TRI-CI-DA-DI',ok:0}]},
    {img:'🔬',inst:'Como se escreve MICROSCÓPIO?',badge:'SC=S · BNCC EF04LP05',dica:'MI · CROS · CÓ · PI · O',
     ops:[{p:'MICROSCÓPIO',s:'MI-CROS-CÓ-PI-O',ok:1},{p:'MICROSCOPIO',s:'MI-CROS-CO-PI-O',ok:0},{p:'MICROCÓPIO',s:'MI-CRO-CÓ-PI-O',ok:0},{p:'MICRÓSCOPIO',s:'MI-CRÓSC-O-PI-O',ok:0}]},
  ],
  5: [
    {img:'🏛️',inst:'Como se escreve CONSTITUCIONAL?',badge:'Palavra jurídica',dica:'CONS · TI · TU · CI · O · NAL',
     ops:[{p:'CONSTITUCIONAL',s:'longa',ok:1},{p:'CONSTITUICIONAL',s:'longa',ok:0},{p:'CONTITUCIONAL',s:'longa',ok:0},{p:'CONSTITUCIONAL',s:'longa',ok:1}]},
    {img:'🔮',inst:'Como se escreve CONTEMPORÂNEO?',badge:'Â circunflexo',dica:'CON · TEM · PO · RÂ · NE · O',
     ops:[{p:'CONTEMPORÂNEO',s:'longa',ok:1},{p:'CONTEMPORANEO',s:'longa',ok:0},{p:'CONTEMPORÂNIO',s:'longa',ok:0},{p:'CUNTEMPORÂNEO',s:'longa',ok:0}]},
    {img:'⚡',inst:'Como se escreve ELETROMAGNÉTICO?',badge:'Palavra técnica',dica:'E · LE · TRO · MAG · NÉ · TI · CO',
     ops:[{p:'ELETROMAGNÉTICO',s:'longa',ok:1},{p:'ELETROMAGNETICO',s:'longa',ok:0},{p:'ELETRONMAGNÉTICO',s:'longa',ok:0},{p:'ELETOMAGNÉTICO',s:'longa',ok:0}]},
    {img:'🧠',inst:'Como se escreve NEUROPSICOLÓGICO?',badge:'Palavra composta',dica:'NEU · RO · PSI · CO · LÓ · GI · CO',
     ops:[{p:'NEUROPSICOLÓGICO',s:'longa',ok:1},{p:'NEUROPSICOLOGICO',s:'longa',ok:0},{p:'NEUROPSCOLÓGICO',s:'longa',ok:0},{p:'NEUROPSICOLÓGICO',s:'longa',ok:1}]},
    {img:'📐',inst:'Como se escreve PERPENDICULAR?',badge:'Palavra geométrica',dica:'PER · PEN · DI · CU · LAR',
     ops:[{p:'PERPENDICULAR',s:'longa',ok:1},{p:'PERPERNDICULAR',s:'longa',ok:0},{p:'PERPENDIKULAR',s:'longa',ok:0},{p:'PERPENDICULAR',s:'longa',ok:1}]},
    {img:'🌐',inst:'Como se escreve BIODIVERSIDADE?',badge:'BIO prefixo',dica:'BIO · DI · VER · SI · DA · DE',
     ops:[{p:'BIODIVERSIDADE',s:'longa',ok:1},{p:'BIODIVERSIDADE',s:'longa',ok:1},{p:'BIODIVERCIDADE',s:'longa',ok:0},{p:'BIOVERSIDADE',s:'longa',ok:0}]},
    {img:'📰',inst:'Como se escreve CORRESPONDÊNCIA?',badge:'SC dígrafo · BNCC EF05LP05',dica:'COR · RES · PON · DÊN · CI · A',
     ops:[{p:'CORRESPONDÊNCIA',s:'COR-RES-PON-DÊN-CI-A',ok:1},{p:'CORESSPONDENCIA',s:'CO-RES-SPON-DEN-CIA',ok:0},{p:'CORRESPONDENÇIA',s:'COR-RES-PON-DEN-ÇIA',ok:0},{p:'CORESPONDÊNCIA',s:'CO-RES-PON-DÊN-CI-A',ok:0}]},
    {img:'🤝',inst:'Como se escreve RESPONSABILIDADE?',badge:'Sufixo -DADE · BNCC EF05LP06',dica:'RES · PON · SA · BI · LI · DA · DE',
     ops:[{p:'RESPONSABILIDADE',s:'RES-PON-SA-BI-LI-DA-DE',ok:1},{p:'RESPONSABILIDADI',s:'RES-PON-SA-BI-LI-DA-DI',ok:0},{p:'RESPONSABILIDADY',s:'RES-PON-SA-BI-LI-DA-DY',ok:0},{p:'RESPUNSABILIDADE',s:'RES-PUN-SA-BI-LI-DA-DE',ok:0}]},
    {img:'🌡️',inst:'Como se escreve TEMPERATURA?',badge:'Regra do M antes P/B · BNCC EF05LP04',dica:'TEM · PE · RA · TU · RA',
     ops:[{p:'TEMPERATURA',s:'TEM-PE-RA-TU-RA',ok:1},{p:'TENPERATURA',s:'TEN-PE-RA-TU-RA',ok:0},{p:'TEMPERARTURA',s:'TEM-PE-RAR-TU-RA',ok:0},{p:'TEMPORATURA',s:'TEM-PO-RA-TU-RA',ok:0}]},
    {img:'🧬',inst:'Como se escreve CIENTÍFICO?',badge:'C+I = S · acento · BNCC EF05LP05',dica:'CI · EN · TÍ · FI · CO',
     ops:[{p:'CIENTÍFICO',s:'CI-EN-TÍ-FI-CO',ok:1},{p:'CIENTÍFIÇO',s:'CI-EN-TÍ-FI-ÇO',ok:0},{p:'SCIENTÍFICO',s:'SCIEN-TÍ-FI-CO',ok:0},{p:'CIENTIFICO',s:'CI-EN-TI-FI-CO',ok:0}]},
    {img:'🏙️',inst:'Como se escreve CONSEQUÊNCIA?',badge:'QU antes E · BNCC EF05LP05',dica:'CON · SE · QUÊN · CI · A',
     ops:[{p:'CONSEQUÊNCIA',s:'CON-SE-QUÊN-CI-A',ok:1},{p:'CONSSEQUÊNCIA',s:'CONS-SE-QUÊN-CI-A',ok:0},{p:'CONCEQUÊNCIA',s:'CON-CE-QUÊN-CI-A',ok:0},{p:'COSSEQUÊNCIA',s:'COS-SE-QUÊN-CI-A',ok:0}]},
    {img:'📊',inst:'Como se escreve PERCENTAGEM?',badge:'Regra ortográfica · BNCC EF05LP06',dica:'PER · CEN · TA · GEM',
     ops:[{p:'PERCENTAGEM',s:'PER-CEN-TA-GEM',ok:1},{p:'PORCENTAGEM',s:'POR-CEN-TA-GEM',ok:0},{p:'PERCENTAJM',s:'PER-CEN-TA-JM',ok:0},{p:'PERCENTAJENS',s:'PER-CEN-TA-JENS',ok:0}]},
    {img:'🗣️',inst:'Como se escreve COMUNICAÇÃO?',badge:'Sufixo -ÇÃO · BNCC EF05LP06',dica:'CO · MU · NI · CA · ÇÃO',
     ops:[{p:'COMUNICAÇÃO',s:'CO-MU-NI-CA-ÇÃO',ok:1},{p:'COMUNICASÃO',s:'CO-MU-NI-CA-SÃO',ok:0},{p:'COMUNICASSÃO',s:'CO-MU-NI-CAS-SÃO',ok:0},{p:'COMUNIÇÃO',s:'CO-MU-NI-ÇÃO',ok:0}]},
    {img:'🌐',inst:'Como se escreve GLOBALIZAÇÃO?',badge:'Sufixo -ÇÃO · BNCC EF05LP06',dica:'GLO · BA · LI · ZA · ÇÃO',
     ops:[{p:'GLOBALIZAÇÃO',s:'GLO-BA-LI-ZA-ÇÃO',ok:1},{p:'GLOBALIZASÃO',s:'GLO-BA-LI-ZA-SÃO',ok:0},{p:'GLOBALISSAÇÃO',s:'GLO-BA-LIS-SA-ÇÃO',ok:0},{p:'GOBALIZÇÃO',s:'GO-BA-LIZ-ÇÃO',ok:0}]},
  ],
};

var ortS={qs:[],qi:0,ac:0,er:0,xp:0,blk:false,erros:{}};

function ortIniciar(){
  var ano=parseInt(document.getElementById('ort-ano').value);
  var qtd=parseInt(document.getElementById('ort-qtd').value);
  var banco=ORT_BANCO[ano]||ORT_BANCO[1];
  ortS={qs:banco.slice().sort(function(){return Math.random()-.5;}).slice(0,qtd),qi:0,ac:0,er:0,xp:0,blk:false};
  document.getElementById('ort-cfg').style.display='none';
  document.getElementById('ort-res').style.display='none';
  document.getElementById('ort-jogo').style.display='block';
  document.getElementById('ort-tot').textContent=ortS.qs.length;
  ortRenderQ();
}

function ortRenderQ(){
  if(ortS.qi>=ortS.qs.length){ortFinalizar();return;}
  var q=ortS.qs[ortS.qi];
  var pct=Math.round(ortS.qi/ortS.qs.length*100);
  ortS.blk=false;
  document.getElementById('ort-num').textContent=ortS.qi+1;
  document.getElementById('ort-plac').textContent='✅ '+ortS.ac+' · ❌ '+ortS.er;
  document.getElementById('ort-xp').textContent='+'+ortS.xp+' XP';
  document.getElementById('ort-prog').style.width=pct+'%';
  document.getElementById('ort-badge').textContent=q.badge;
  document.getElementById('ort-img').textContent=q.img;
  document.getElementById('ort-inst').textContent=q.inst;
  document.getElementById('ort-dica').textContent=q.dica;
  document.getElementById('ort-fb').style.display='none';
  document.getElementById('ort-prox').style.display='none';
  // Remover duplicatas e embaralhar
  var ops=q.ops.filter(function(o,i,arr){return arr.findIndex(function(x){return x.p===o.p;})=== i;});
  while(ops.length<4){ops.push({p:'?',s:'',ok:0});}
  ops=ops.sort(function(){return Math.random()-.5;}).slice(0,4);
  document.getElementById('ort-ops').innerHTML=ops.map(function(op,i){
    return '<div class="op-esc" data-ok="'+(op.ok?'1':'0')+'" onclick="ortResp(this)">'+
      '<span class="op-esc-palavra">'+op.p+'</span>'+
      '<span class="op-esc-sil">'+op.s+'</span>'+
      '</div>';
  }).join('');
}

function ortResp(el){
  if(ortS.blk)return;ortS.blk=true;
  document.querySelectorAll('.op-esc').forEach(function(o){o.onclick=null;});
  var ok=el.getAttribute('data-ok')==='1';
  el.classList.add(ok?'certa':'errada');
  if(!ok){document.querySelectorAll('.op-esc[data-ok="1"]').forEach(function(o){o.classList.add('certa');});ortS.er++;}
  else{ortS.ac++;ortS.xp+=15;}
  var fb=document.getElementById('ort-fb');
  fb.style.display='block';fb.style.background=ok?'#F0FDF4':'#FFF1F2';
  fb.style.color=ok?'#166534':'#991B1B';fb.style.border='2px solid '+(ok?'#4ADE80':'#F87171');
  fb.textContent=ok?'🎉 Correto!':'❌ Essa não é a grafia correta.';
  document.getElementById('ort-plac').textContent='✅ '+ortS.ac+' · ❌ '+ortS.er;
  setTimeout(function(){document.getElementById('ort-prox').style.display='block';},600);
  setTimeout(ortProxima,ok?1300:1900);
}

function ortProxima(){document.getElementById('ort-prox').style.display='none';ortS.blk=false;ortS.qi++;ortRenderQ();}

function ortFinalizar(){
  document.getElementById('ort-jogo').style.display='none';
  document.getElementById('ort-res').style.display='block';
  var tot=ortS.qs.length,pct=Math.round(ortS.ac/tot*100);
  document.getElementById('ort-res-ic').textContent=pct>=90?'🏆':pct>=70?'⭐':pct>=50?'😊':'💪';
  document.getElementById('ort-res-tit').textContent=pct>=90?'Excelente!':pct>=70?'Muito Bem!':pct>=50?'Bom Progresso!':'Pratique Mais!';
  document.getElementById('ort-res-sub').textContent=tot+' questões · '+pct+'% de acertos';
  document.getElementById('ort-rac').textContent=ortS.ac;
  document.getElementById('ort-rer').textContent=ortS.er;
  document.getElementById('ort-rxp').textContent='+'+ortS.xp;
  // Identificar padrões com mais erros
  var errosBadge = {};
  ortS.qs.forEach(function(q, idx){
    if(ortS.erros && ortS.erros[idx]){
      errosBadge[q.badge] = (errosBadge[q.badge]||0)+1;
    }
  });
  var topErros = Object.keys(errosBadge).sort(function(a,b){
    return errosBadge[b]-errosBadge[a];
  }).slice(0,3);

  var perfil, intervencao;
  if(pct>=90){
    perfil='Domínio ortográfico consolidado para o ano avaliado';
    intervencao='Avançar para produção textual com foco em coesão, coerência e pontuação.';
  } else if(pct>=70){
    perfil='Desempenho ortográfico adequado com pontos de atenção';
    intervencao='Reforçar os padrões com mais erros: '+(topErros.length?topErros.join(', '):'verificar registros')+'. Ditado sistemático semanal.';
  } else if(pct>=50){
    perfil='Domínio ortográfico parcial — intervenção recomendada';
    intervencao='Trabalhar regras ortográficas de forma explícita e sistemática. Focar em: '+(topErros.length?topErros.join(', '):'padrões básicos do ano')+'. Leitura frequente para exposição ao modelo.';
  } else {
    perfil='Dificuldades ortográficas significativas';
    intervencao='Retomar padrões do ano anterior. Intervir com método explícito: apresentação da regra, exemplos, prática e revisão. Avaliar se hipótese de escrita está consolidada (módulo 1).';
  }

  var ia = '🤖 <strong>Perfil:</strong> '+perfil+'<br>'+
    (topErros.length?'⚠️ <strong>Padrões com erros:</strong> '+topErros.join(' · ')+'<br>':'')+
    '💡 <strong>Intervenção:</strong> '+intervencao;
  document.getElementById('ort-ria').innerHTML=ia;
}

// ══════════════════════════════════════
// MÓDULO 3 — MONTAGEM DE PALAVRAS
// ══════════════════════════════════════
var MON_BANCO = {
  1: [
    {img:'🏠',palavra:'CASA',sils:['CA','SA'],dist:['BO','LA','MA']},
    {img:'⚽',palavra:'BOLA',sils:['BO','LA'],dist:['CA','SA','PI']},
    {img:'🐱',palavra:'GATO',sils:['GA','TO'],dist:['BO','LA','CA']},
    {img:'🛏️',palavra:'CAMA',sils:['CA','MA'],dist:['TO','LA','BO']},
    {img:'🧳',palavra:'MALA',sils:['MA','LA'],dist:['BO','CA','TO']},
    {img:'🪁',palavra:'PIPA',sils:['PI','PA'],dist:['BO','LA','CA']},
    {img:'🎲',palavra:'DADO',sils:['DA','DO'],dist:['BO','LA','MA']},
    {img:'🧚',palavra:'FADA',sils:['FA','DA'],dist:['BO','LA','CA']},
    {img:'🐺',palavra:'LOBO',sils:['LO','BO'],dist:['CA','MA','DA']},
    {img:'🐸',palavra:'SAPO',sils:['SA','PO'],dist:['BO','LA','CA']},
  ],
  2: [
    {img:'🏫',palavra:'ESCOLA',sils:['ES','CO','LA'],dist:['MA','BO','PI']},
    {img:'🐴',palavra:'CAVALO',sils:['CA','VA','LO'],dist:['BO','MA','PI']},
    {img:'🌧️',palavra:'CHUVA',sils:['CHU','VA'],dist:['BO','LA','MA']},
    {img:'🦷',palavra:'DENTE',sils:['DEN','TE'],dist:['BO','LA','CA']},
    {img:'🍌',palavra:'BANANA',sils:['BA','NA','NA'],dist:['BO','LA','CA']},
    {img:'🪟',palavra:'JANELA',sils:['JA','NE','LA'],dist:['BO','MA','PI']},
    {img:'🕊️',palavra:'POMBO',sils:['POM','BO'],dist:['CA','LA','MA']},
    {img:'👦',palavra:'MENINO',sils:['ME','NI','NO'],dist:['CA','BO','LA']},
    {img:'✏️',palavra:'LÁPIS',sils:['LÁ','PIS'],dist:['BO','CA','MA']},
    {img:'🪆',palavra:'BONECA',sils:['BO','NE','CA'],dist:['MA','PI','LA']},
  ],
  3: [
    {img:'🔬',palavra:'EXPERIMENTO',sils:['EX','PE','RI','MEN','TO'],dist:['BO','LA','CA','MA']},
    {img:'🌍',palavra:'CONTINENTE',sils:['CON','TI','NEN','TE'],dist:['BO','LA','MA','PI']},
    {img:'🏆',palavra:'CAMPEÃO',sils:['CAM','PE','ÃO'],dist:['BO','LA','MA']},
    {img:'🧪',palavra:'HIPÓTESE',sils:['HI','PÓ','TE','SE'],dist:['CA','BO','MA']},
    {img:'🌸',palavra:'PRIMAVERA',sils:['PRI','MA','VE','RA'],dist:['BO','LA','CA']},
    {img:'📖',palavra:'ALFABETO',sils:['AL','FA','BE','TO'],dist:['CA','BO','MA']},
    {img:'🦁',palavra:'PREDADOR',sils:['PRE','DA','DOR'],dist:['BO','LA','CA']},
    {img:'🌊',palavra:'TEMPERATURA',sils:['TEM','PE','RA','TU','RA'],dist:['BO','CA','MA']},
  ],
  4: [
    {img:'🧬',palavra:'BIODIVERSIDADE',sils:['BIO','DI','VER','SI','DA','DE'],dist:['BO','LA','CA']},
    {img:'⚖️',palavra:'CONSTITUIÇÃO',sils:['CONS','TI','TUI','ÇÃO'],dist:['BO','LA','CA']},
    {img:'🔭',palavra:'ASTRONOMIA',sils:['AS','TRO','NO','MI','A'],dist:['BO','CA','LA']},
    {img:'🏛️',palavra:'DEMOCRACIA',sils:['DE','MO','CRA','CI','A'],dist:['BO','LA','CA']},
    {img:'💊',palavra:'METABOLISMO',sils:['ME','TA','BO','LIS','MO'],dist:['CA','LA','PI']},
    {img:'🌍',palavra:'GLOBALIZAÇÃO',sils:['GLO','BA','LI','ZA','ÇÃO'],dist:['BO','CA','MA']},
  ],
  5: [
    {img:'🧠',palavra:'NEUROPSICOLOGIA',sils:['NEU','RO','PSI','CO','LO','GI','A'],dist:['BO','CA','LA']},
    {img:'⚡',palavra:'ELETROMAGNETISMO',sils:['E','LE','TRO','MAG','NE','TIS','MO'],dist:['BO','CA','LA']},
    {img:'🔮',palavra:'CONTEMPORÂNEO',sils:['CON','TEM','PO','RÂ','NE','O'],dist:['BO','LA','CA']},
    {img:'📐',palavra:'PERPENDICULAR',sils:['PER','PEN','DI','CU','LAR'],dist:['BO','CA','MA']},
    {img:'🌐',palavra:'INTERDISCIPLINAR',sils:['IN','TER','DIS','CI','PLI','NAR'],dist:['BO','LA','CA']},
    {img:'🏛️',palavra:'CONSTITUCIONAL',sils:['CONS','TI','TU','CI','O','NAL'],dist:['BO','CA','LA']},
  ],
};

var monS={qs:[],qi:0,ac:0,er:0,xp:0,montagem:[],usadas:[]};

function monIniciar(){
  var ano=parseInt(document.getElementById('mon-ano').value);
  var qtd=parseInt(document.getElementById('mon-qtd').value);
  var banco=MON_BANCO[ano]||MON_BANCO[1];
  monS={qs:banco.slice().sort(function(){return Math.random()-.5;}).slice(0,qtd),qi:0,ac:0,er:0,xp:0,montagem:[],usadas:[]};
  document.getElementById('mon-cfg').style.display='none';
  document.getElementById('mon-res').style.display='none';
  document.getElementById('mon-jogo').style.display='block';
  document.getElementById('mon-tot').textContent=monS.qs.length;
  monRenderQ();
}

function monRenderQ(){
  if(monS.qi>=monS.qs.length){monFinalizar();return;}
  var q=monS.qs[monS.qi];
  var pct=Math.round(monS.qi/monS.qs.length*100);
  monS.montagem=[];monS.usadas=[];
  document.getElementById('mon-num').textContent=monS.qi+1;
  document.getElementById('mon-plac').textContent='✅ '+monS.ac+' · ❌ '+monS.er;
  document.getElementById('mon-xp').textContent='+'+monS.xp+' XP';
  document.getElementById('mon-prog').style.width=pct+'%';
  document.getElementById('mon-img').textContent=q.img;
  document.getElementById('mon-inst').textContent='Monte a palavra:';
  document.getElementById('mon-dica').textContent='A palavra tem '+q.sils.length+' sílaba'+(q.sils.length>1?'s':'');
  document.getElementById('mon-resultado').style.display='none';
  document.getElementById('mon-prox').style.display='none';
  monAtualizarArea();
  // Sílabas embaralhadas = corretas + distratores
  var todasSils=q.sils.concat(q.dist||[]).sort(function(){return Math.random()-.5;});
  document.getElementById('mon-sils').innerHTML=todasSils.map(function(s,i){
    return '<button class="sil-btn" id="sb'+i+'" data-sil="'+s+'" data-idx="'+i+'" onclick="monTocarSil(this)">'+s+'</button>';
  }).join('');
}

function monAtualizarArea(){
  var q=monS.qs[monS.qi];
  var area=document.getElementById('mon-area');
  if(monS.montagem.length===0){
    area.innerHTML='<span class="mont-placeholder">Toque nas sílabas abaixo ↓</span>';
  } else {
    area.innerHTML=monS.montagem.map(function(s,i){
      return '<div class="mont-slot colocada" onclick="monRemover('+i+')">'+s+'</div>';
    }).join('');
  }
}

function monTocarSil(el){
  if(el.classList.contains('usada'))return;
  var sil=el.getAttribute('data-sil');
  var idx=parseInt(el.getAttribute('data-idx'));
  monS.montagem.push(sil);
  monS.usadas.push(idx);
  el.classList.add('usada');
  monAtualizarArea();
}

function monRemover(pos){
  var idx=monS.usadas[pos];
  monS.montagem.splice(pos,1);
  monS.usadas.splice(pos,1);
  var btn=document.getElementById('sb'+idx);
  if(btn)btn.classList.remove('usada');
  monAtualizarArea();
}

function monLimpar(){
  monS.montagem=[];monS.usadas=[];
  document.querySelectorAll('.sil-btn').forEach(function(b){b.classList.remove('usada');});
  monAtualizarArea();
  document.getElementById('mon-resultado').style.display='none';
  document.getElementById('mon-prox').style.display='none';
}

function monVerificar(){
  var q=monS.qs[monS.qi];
  var montada=monS.montagem.join('');
  var ok=(montada===q.palavra);
  var res=document.getElementById('mon-resultado');
  res.style.display='block';
  res.style.background=ok?'#F0FDF4':'#FFF1F2';
  res.style.color=ok?'#166534':'#991B1B';
  res.style.border='2px solid '+(ok?'#4ADE80':'#F87171');
  res.textContent=ok?'🎉 Correto! '+q.palavra:'❌ A palavra é: '+q.palavra+' ('+q.sils.join(' · ')+')';
  if(ok){monS.ac++;monS.xp+=15;}else{monS.er++;}
  document.getElementById('mon-plac').textContent='✅ '+monS.ac+' · ❌ '+monS.er;
  document.getElementById('mon-xp').textContent='+'+monS.xp+' XP';
  document.querySelectorAll('.sil-btn').forEach(function(b){b.onclick=null;});
  setTimeout(function(){document.getElementById('mon-prox').style.display='block';},600);
  setTimeout(monProxima,ok?1400:2200);
}

function monProxima(){document.getElementById('mon-prox').style.display='none';monS.qi++;monRenderQ();}

function monFinalizar(){
  document.getElementById('mon-jogo').style.display='none';
  document.getElementById('mon-res').style.display='block';
  var tot=monS.qs.length, pct=Math.round(monS.ac/tot*100);
  document.getElementById('mon-res-ic').textContent=pct>=90?'🏆':pct>=70?'⭐':pct>=50?'😊':'💪';
  document.getElementById('mon-res-tit').textContent=pct>=90?'Excelente!':pct>=70?'Muito Bem!':pct>=50?'Bom Progresso!':'Continue Praticando!';
  document.getElementById('mon-res-sub').textContent=tot+' palavras · '+pct+'% de acertos';
  document.getElementById('mon-rac').textContent=monS.ac;
  document.getElementById('mon-rer').textContent=monS.er;
  document.getElementById('mon-rxp').textContent='+'+monS.xp;

  // Perfil clínico de segmentação silábica
  var perfil, bncc, intervencao;
  if(pct>=90){
    perfil='Segmentação silábica consolidada';
    bncc='EF01LP06 / EF02LP04 atingida';
    intervencao='Avançar para encontros consonantais e sílabas complexas (CVC, CCV). Trabalhar palavras polissílabas.';
  } else if(pct>=70){
    perfil='Segmentação silábica em desenvolvimento';
    bncc='EF01LP06 em consolidação';
    intervencao='Reforçar consciência silábica com jogos de palmas, segmentação oral e escrita de sílabas. Ampliar para padrões CVC.';
  } else if(pct>=50){
    perfil='Segmentação silábica parcial — padrão CV em consolidação';
    bncc='EF01LP04 / EF01LP05 — consciência fonológica necessária';
    intervencao='Retomar atividades de reconhecimento de sílabas. Trabalhar rima, aliteração e segmentação oral antes da escrita.';
  } else {
    perfil='Dificuldade significativa na segmentação silábica';
    bncc='Habilidades pré-alfabéticas não consolidadas';
    intervencao='Intervenção dirigida em consciência fonológica: rima, aliteração, síntese e segmentação silábica. Avaliar hipótese de escrita (módulo 1).';
  }

  var ia = '🤖 <strong>Perfil:</strong> '+perfil+'<br>'+
    '📋 <strong>BNCC:</strong> '+bncc+'<br>'+
    '💡 <strong>Intervenção:</strong> '+intervencao;
  document.getElementById('mon-ria').innerHTML=ia;
}

// ══════════════════════════════════════
// MÓDULO 4 — DITADO CALIBRADO
// Baseado em CNCA 2024 + BNCC + Zorzi (2003)
// Palavras calibradas por ano + pseudopalavras
// ══════════════════════════════════════

var DIT_BANCO = {
  1: {
    palavras: [
      {w:'BOLA',  tipo:'palavra', padrao:'CV·CV',     bncc:'EF01LP03', dica:'Bo-la'},
      {w:'CASA',  tipo:'palavra', padrao:'CV·CV',     bncc:'EF01LP03', dica:'Ca-sa'},
      {w:'GATO',  tipo:'palavra', padrao:'CV·CV',     bncc:'EF01LP03', dica:'Ga-to'},
      {w:'PIPA',  tipo:'palavra', padrao:'CV·CV',     bncc:'EF01LP03', dica:'Pi-pa'},
      {w:'LOBO',  tipo:'palavra', padrao:'CV·CV',     bncc:'EF01LP03', dica:'Lo-bo'},
      {w:'DENTE', tipo:'palavra', padrao:'CVC·CV',    bncc:'EF01LP04', dica:'Den-te'},
      {w:'CAMA',  tipo:'palavra', padrao:'CV·CV',     bncc:'EF01LP03', dica:'Ca-ma'},
      {w:'MAPA',  tipo:'palavra', padrao:'CV·CV',     bncc:'EF01LP03', dica:'Ma-pa'},
    ],
    pseudo: [
      {w:'BATO',  tipo:'pseudo', padrao:'CV·CV',  bncc:'EF01LP03', dica:'Ba-to'},
      {w:'FILU',  tipo:'pseudo', padrao:'CV·CV',  bncc:'EF01LP03', dica:'Fi-lu'},
      {w:'MOPE',  tipo:'pseudo', padrao:'CV·CV',  bncc:'EF01LP03', dica:'Mo-pe'},
      {w:'RALE',  tipo:'pseudo', padrao:'CV·CV',  bncc:'EF01LP04', dica:'Ra-le'},
    ]
  },
  2: {
    palavras: [
      {w:'CHUVA',    tipo:'palavra', padrao:'CH dígrafo',  bncc:'EF02LP05', dica:'Chu-va'},
      {w:'FOLHA',    tipo:'palavra', padrao:'LH dígrafo',  bncc:'EF02LP05', dica:'Fo-lha'},
      {w:'MANHÃ',    tipo:'palavra', padrao:'NH + til',    bncc:'EF02LP05', dica:'Ma-nhã'},
      {w:'GIRAFA',   tipo:'palavra', padrao:'G+I = J',     bncc:'EF02LP06', dica:'Gi-ra-fa'},
      {w:'CIDADE',   tipo:'palavra', padrao:'C+I = S',     bncc:'EF02LP06', dica:'Ci-da-de'},
      {w:'BEIJO',    tipo:'palavra', padrao:'ditongo EI',  bncc:'EF02LP04', dica:'Bei-jo'},
      {w:'PALHAÇO',  tipo:'palavra', padrao:'LH + Ç',      bncc:'EF02LP05', dica:'Pa-lha-ço'},
      {w:'ESCOLA',   tipo:'palavra', padrao:'EC inicial',  bncc:'EF02LP03', dica:'Es-co-la'},
    ],
    pseudo: [
      {w:'CHATO',  tipo:'pseudo', padrao:'CH dígrafo', bncc:'EF02LP05', dica:'Cha-to'},
      {w:'FILHA',  tipo:'pseudo', padrao:'LH dígrafo', bncc:'EF02LP05', dica:'Fi-lha'},
      {w:'GIMBO',  tipo:'pseudo', padrao:'G+I = J',    bncc:'EF02LP06', dica:'Gim-bo'},
      {w:'PELHO',  tipo:'pseudo', padrao:'LH dígrafo', bncc:'EF02LP05', dica:'Pe-lho'},
    ]
  },
  3: {
    palavras: [
      {w:'PROBLEMA',   tipo:'palavra', padrao:'BL encontro',  bncc:'EF03LP07', dica:'Pro-ble-ma'},
      {w:'FLORESTA',   tipo:'palavra', padrao:'FL encontro',  bncc:'EF03LP07', dica:'Flo-res-ta'},
      {w:'CRIANÇA',    tipo:'palavra', padrao:'CR + Ã',       bncc:'EF03LP07', dica:'Cri-an-ça'},
      {w:'CORAÇÃO',    tipo:'palavra', padrao:'Ç + ÃO',       bncc:'EF03LP06', dica:'Co-ra-ção'},
      {w:'QUEIJO',     tipo:'palavra', padrao:'QU + EI',      bncc:'EF03LP05', dica:'Quei-jo'},
      {w:'RIQUEZA',    tipo:'palavra', padrao:'QU + Z',       bncc:'EF03LP05', dica:'Ri-que-za'},
      {w:'PASSAGEM',   tipo:'palavra', padrao:'SS dígrafo',   bncc:'EF03LP06', dica:'Pas-sa-gem'},
      {w:'TRAVESSA',   tipo:'palavra', padrao:'TR + SS',      bncc:'EF03LP07', dica:'Tra-ves-sa'},
    ],
    pseudo: [
      {w:'TROLA',   tipo:'pseudo', padrao:'TR encontro', bncc:'EF03LP07', dica:'Tro-la'},
      {w:'FLEPO',   tipo:'pseudo', padrao:'FL encontro', bncc:'EF03LP07', dica:'Fle-po'},
      {w:'BRAÇÃO',  tipo:'pseudo', padrao:'BR + ÃO',     bncc:'EF03LP06', dica:'Bra-ção'},
      {w:'QUELO',   tipo:'pseudo', padrao:'QU dígrafo',  bncc:'EF03LP05', dica:'Que-lo'},
    ]
  },
  4: {
    palavras: [
      {w:'EXCEÇÃO',      tipo:'palavra', padrao:'X = S + Ç',   bncc:'EF04LP05', dica:'Ex-ce-ção'},
      {w:'NATUREZA',     tipo:'palavra', padrao:'Z/S',         bncc:'EF04LP04', dica:'Na-tu-re-za'},
      {w:'CHUVEIRO',     tipo:'palavra', padrao:'CH + VEI',    bncc:'EF04LP03', dica:'Chu-vei-ro'},
      {w:'QUALIDADE',    tipo:'palavra', padrao:'QU + ADE',    bncc:'EF04LP05', dica:'Qua-li-da-de'},
      {w:'SINCERO',      tipo:'palavra', padrao:'C+E = S',     bncc:'EF04LP05', dica:'Sin-ce-ro'},
      {w:'EXCELENTE',    tipo:'palavra', padrao:'XC = S',      bncc:'EF04LP05', dica:'Ex-ce-len-te'},
      {w:'ELETRICIDADE', tipo:'palavra', padrao:'derivação',   bncc:'EF04LP06', dica:'E-le-tri-ci-da-de'},
      {w:'DEMOCRACIA',   tipo:'palavra', padrao:'C+I = S',     bncc:'EF04LP05', dica:'De-mo-cra-ci-a'},
    ],
    pseudo: [
      {w:'EXCETO',   tipo:'pseudo', padrao:'XC = S',    bncc:'EF04LP05', dica:'Ex-ce-to'},
      {w:'CHUVETA',  tipo:'pseudo', padrao:'CH dígrafo', bncc:'EF04LP03', dica:'Chu-ve-ta'},
      {w:'QUAZADO',  tipo:'pseudo', padrao:'QU dígrafo', bncc:'EF04LP05', dica:'Qua-za-do'},
      {w:'SINCETO',  tipo:'pseudo', padrao:'C+E = S',    bncc:'EF04LP05', dica:'Sin-ce-to'},
    ]
  },
  5: {
    palavras: [
      {w:'RESPONSABILIDADE', tipo:'palavra', padrao:'sufixo -DADE',  bncc:'EF05LP06', dica:'Res-pon-sa-bi-li-da-de'},
      {w:'CONSEQUÊNCIA',     tipo:'palavra', padrao:'QU + ÊNCIA',    bncc:'EF05LP05', dica:'Con-se-quên-ci-a'},
      {w:'CIENTÍFICO',       tipo:'palavra', padrao:'C+I + acento',  bncc:'EF05LP05', dica:'Ci-en-tí-fi-co'},
      {w:'COMUNICAÇÃO',      tipo:'palavra', padrao:'sufixo -ÇÃO',   bncc:'EF05LP06', dica:'Co-mu-ni-ca-ção'},
      {w:'TEMPERATURA',      tipo:'palavra', padrao:'M antes P',     bncc:'EF05LP04', dica:'Tem-pe-ra-tu-ra'},
      {w:'CORRESPONDÊNCIA',  tipo:'palavra', padrao:'RR + ÊNCIA',    bncc:'EF05LP05', dica:'Cor-res-pon-dên-ci-a'},
      {w:'GLOBALIZAÇÃO',     tipo:'palavra', padrao:'sufixo -ÇÃO',   bncc:'EF05LP06', dica:'Glo-ba-li-za-ção'},
      {w:'PERCENTAGEM',      tipo:'palavra', padrao:'ortografia',    bncc:'EF05LP06', dica:'Per-cen-ta-gem'},
    ],
    pseudo: [
      {w:'CONSEQUETO',  tipo:'pseudo', padrao:'QU dígrafo',  bncc:'EF05LP05', dica:'Con-se-que-to'},
      {w:'TEMPERANTO',  tipo:'pseudo', padrao:'M antes P',   bncc:'EF05LP04', dica:'Tem-pe-ran-to'},
      {w:'CORIÊNCIA',   tipo:'pseudo', padrao:'RR + ÊNCIA',  bncc:'EF05LP05', dica:'Co-ri-ên-ci-a'},
      {w:'GLOBIÇÃO',    tipo:'pseudo', padrao:'sufixo -ÇÃO', bncc:'EF05LP06', dica:'Glo-bi-ção'},
    ]
  }
};

var ditS = {qs:[], qi:0, ac:0, er:0, registros:[], ano:1};

function ditIniciarConfig() {
  document.getElementById('dit-cfg').style.display = 'block';
  document.getElementById('dit-jogo').style.display = 'none';
  document.getElementById('dit-res').style.display = 'none';
}

function ditIniciar() {
  var ano = parseInt(document.getElementById('dit-ano').value);
  var tipo = document.getElementById('dit-tipo').value;
  var banco = DIT_BANCO[ano];
  var qs = [];
  if (tipo === 'todos' || tipo === 'palavras') {
    banco.palavras.forEach(function(p){ qs.push(p); });
  }
  if (tipo === 'todos' || tipo === 'pseudo') {
    banco.pseudo.forEach(function(p){ qs.push(p); });
  }
  qs = qs.sort(function(){ return Math.random() - .5; });
  ditS = {qs:qs, qi:0, ac:0, er:0, registros:[], ano:ano};

  document.getElementById('dit-cfg').style.display = 'none';
  document.getElementById('dit-jogo').style.display = 'flex';
  document.getElementById('dit-res').style.display = 'none';
  document.getElementById('dit-tot').textContent = qs.length;
  ditRenderQ();
}

function ditRenderQ() {
  if (ditS.qi >= ditS.qs.length) { ditFinalizar(); return; }
  var q = ditS.qs[ditS.qi];
  var pct = Math.round(ditS.qi / ditS.qs.length * 100);

  document.getElementById('dit-num').textContent = ditS.qi + 1;
  document.getElementById('dit-plac').textContent = '✅ ' + ditS.ac + ' · ❌ ' + ditS.er;
  document.getElementById('dit-pct').textContent = pct + '%';
  document.getElementById('dit-prog').style.width = pct + '%';
  document.getElementById('dit-palavra').textContent = q.w;
  document.getElementById('dit-dica').textContent = '📖 ' + q.dica + ' · ' + q.padrao;
  document.getElementById('dit-escrito').value = '';
  document.getElementById('dit-escrito').focus();

  var cor = q.tipo === 'pseudo' ? '#FEF3C7' : '#DBEAFE';
  var corTxt = q.tipo === 'pseudo' ? '#D97706' : '#1D4ED8';
  var badge = q.tipo === 'pseudo' ? '🔤 Pseudopalavra · ' + q.bncc : '📝 Palavra · ' + q.bncc;
  var el = document.getElementById('dit-badge');
  el.textContent = badge;
  el.style.background = cor;
  el.style.color = corTxt;
}

function ditRegistrar(acerto) {
  var escrito = document.getElementById('dit-escrito').value.trim().toUpperCase();
  var q = ditS.qs[ditS.qi];
  if (acerto) { ditS.ac++; } else { ditS.er++; }
  ditS.registros.push({
    palavra: q.w, escrito: escrito || '(em branco)',
    acerto: acerto, tipo: q.tipo,
    padrao: q.padrao, bncc: q.bncc
  });
  ditS.qi++;
  ditRenderQ();
}

function ditFalarPalavra() {
  var q = ditS.qs[ditS.qi];
  if (!q) return;
  if (window.speechSynthesis) {
    var utter = new SpeechSynthesisUtterance(q.w);
    utter.lang = 'pt-BR';
    utter.rate = 0.85;
    window.speechSynthesis.speak(utter);
  }
}

function ditVoltar() {
  ditIniciarConfig();
}

function ditNovo() {
  ditIniciarConfig();
}

function ditFinalizar() {
  document.getElementById('dit-jogo').style.display = 'none';
  document.getElementById('dit-res').style.display = 'block';

  var tot = ditS.qs.length;
  var pct = Math.round(ditS.ac / tot * 100);
  var ano = ditS.ano;

  document.getElementById('dit-res-ic').textContent = pct>=90?'🏆':pct>=70?'⭐':pct>=50?'😊':'💪';
  document.getElementById('dit-res-tit').textContent = pct>=90?'Excelente!':pct>=70?'Muito Bem!':pct>=50?'Bom Progresso!':'Atenção Necessária';
  document.getElementById('dit-res-sub').textContent = tot + ' palavras · ' + pct + '% de acertos · ' + ano + 'º ano';
  document.getElementById('dit-rac').textContent = ditS.ac;
  document.getElementById('dit-rer').textContent = ditS.er;
  document.getElementById('dit-rpct').textContent = pct + '%';

  // Separar acertos por tipo
  var acPalavras = 0, totPalavras = 0, acPseudo = 0, totPseudo = 0;
  var errosBncc = {};
  ditS.registros.forEach(function(r) {
    if (r.tipo === 'palavra') { totPalavras++; if (r.acerto) acPalavras++; }
    else { totPseudo++; if (r.acerto) acPseudo++; }
    if (!r.acerto) { errosBncc[r.bncc] = (errosBncc[r.bncc]||0)+1; }
  });

  // Relatório clínico
  var perfil, intervencao;
  var bnccsErro = Object.keys(errosBncc).sort(function(a,b){ return errosBncc[b]-errosBncc[a]; });

  if (pct >= 90) {
    perfil = 'Ortografia consolidada para o ' + ano + 'º ano';
    intervencao = 'Avançar para produção textual com maior complexidade. Trabalhar coesão e coerência.';
  } else if (pct >= 70) {
    perfil = 'Ortografia em desenvolvimento — pontos de atenção específicos';
    intervencao = 'Reforçar os padrões com erros' + (bnccsErro.length ? ' (' + bnccsErro.slice(0,3).join(', ') + ')' : '') + '. Ditado sistemático semanal com feedback imediato.';
  } else if (pct >= 50) {
    perfil = 'Dificuldades ortográficas parciais — intervenção recomendada';
    intervencao = 'Trabalhar regras ortográficas de forma explícita e sistemática. Focar em: ' + (bnccsErro.length ? bnccsErro.slice(0,3).join(', ') : 'padrões básicos do ano') + '. Leitura frequente como modelo.';
  } else {
    perfil = 'Dificuldades ortográficas significativas';
    intervencao = 'Retomar padrões do ano anterior. Investigar se a hipótese de escrita está consolidada (módulo 1). Intervenção intensiva com método explícito.';
  }

  // Análise pseudo × palavras
  var analise = '';
  if (totPseudo > 0 && totPalavras > 0) {
    var diffPseudo = Math.round(acPseudo/totPseudo*100);
    var diffPalavras = Math.round(acPalavras/totPalavras*100);
    analise = '<br>📊 Palavras: '+diffPalavras+'% · Pseudopalavras: '+diffPseudo+'%';
    if (diffPseudo < diffPalavras - 20) {
      analise += '<br>⚠️ Dificuldade maior em pseudopalavras — avaliar decodificação fonológica.';
    }
  }

  document.getElementById('dit-rel').innerHTML =
    '<div style="font-weight:700;font-size:.85rem;color:color-mix(in srgb, #1E3A8A var(--ink-mix), var(--color-text-primary));margin-bottom:8px">📋 Relatório Clínico</div>' +
    '<div style="font-size:.8rem;line-height:1.8">' +
    '🤖 <strong>Perfil:</strong> ' + perfil + '<br>' +
    (bnccsErro.length ? '⚠️ <strong>Habilidades BNCC com erros:</strong> ' + bnccsErro.join(' · ') + '<br>' : '') +
    analise +
    '<br>💡 <strong>Intervenção:</strong> ' + intervencao +
    '</div>';

  // Lista de erros
  var erros = ditS.registros.filter(function(r){ return !r.acerto; });
  if (erros.length) {
    var html = '<div style="background:var(--color-surface);border-radius:14px;padding:12px;border:2px solid color-mix(in srgb, #FEE2E2 var(--tint-mix), var(--color-surface))">';
    html += '<div style="font-weight:700;font-size:.82rem;color:color-mix(in srgb, #991B1B var(--ink-mix), var(--color-text-primary));margin-bottom:8px">❌ Palavras com erro (' + erros.length + ')</div>';
    erros.forEach(function(r) {
      html += '<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid color-mix(in srgb, #FEE2E2 var(--tint-mix), var(--color-surface));font-size:.78rem">' +
        '<span style="font-weight:700">' + r.palavra + '</span>' +
        '<span style="color:#EF4444">→ ' + r.escrito + '</span>' +
        '<span style="color:var(--color-text-muted);font-size:.7rem">' + r.bncc + '</span>' +
        '</div>';
    });
    html += '</div>';
    document.getElementById('dit-erros-lista').innerHTML = html;
  } else {
    document.getElementById('dit-erros-lista').innerHTML = '';
  }

  document.getElementById('dit-ria').innerHTML =
    '🤖 <strong>Análise:</strong> ' + ditS.ac + ' acertos de ' + tot + ' palavras (' + pct + '%). ' + intervencao;
}


// ══════════════════════════════════════
// RELATÓRIO PDF UNIFICADO
// ══════════════════════════════════════

function abrirRelatorio() {
  // Coletar dados do paciente (de qualquer módulo que tenha sido usado)
  var nome = (document.getElementById('hip-nome')||{}).value ||
             (document.getElementById('dit-nome')||{}).value || 'Não informado';
  var ano  = (document.getElementById('hip-ano')||{}).value ||
             (document.getElementById('dit-ano')||{}).value || '';
  var data = (document.getElementById('hip-data')||{}).value || '';
  var dataFmt = data ? new Date(data+'T12:00:00').toLocaleDateString('pt-BR') : new Date().toLocaleDateString('pt-BR');

  // Preencher cabeçalho
  document.getElementById('pdf-data-cabecalho').innerHTML =
    'Data: ' + dataFmt + '<br>Profissional: Ivete Barra';
  document.getElementById('pdf-pac-nome').textContent = nome || 'Não informado';
  document.getElementById('pdf-pac-ano').textContent = ano || 'Não informado';
  document.getElementById('pdf-pac-data').textContent = dataFmt;

  // ── Módulo 1: Hipótese ──
  var hipHtml = '';
  if (nivelSel) {
    var niveis = {
      n1:{nome:'Pré-silábico',cor:'#9333EA'},
      n2:{nome:'Silábico sem valor sonoro',cor:'#2563EB'},
      n3:{nome:'Silábico com valor sonoro',cor:'#D97706'},
      n4:{nome:'Silábico-alfabético',cor:'#16A34A'},
      n5:{nome:'Alfabético',cor:'#DC2626'}
    };
    var nv = niveis[nivelSel];
    var pal  = (document.getElementById('hip-palavra')||{}).value || '';
    var esc  = (document.getElementById('hip-escreveu')||{}).value || '';
    var obs  = (document.getElementById('hip-obs')||{}).value || '';
    hipHtml =
      '<strong>Hipótese de escrita:</strong> <span style="color:'+nv.cor+';font-weight:700">'+nv.nome+'</span><br>' +
      (pal ? 'Palavra ditada: <strong>'+pal+'</strong><br>' : '') +
      (esc ? 'Como escreveu: <strong>'+esc+'</strong><br>' : '') +
      (obs ? 'Observações: '+obs+'<br>' : '');
  } else {
    hipHtml = '<span style="color:var(--color-text-muted)">Módulo não aplicado nesta sessão.</span>';
  }
  document.getElementById('pdf-hip-conteudo').innerHTML = hipHtml;

  // ── Módulo 2: Ortografia ──
  var ortHtml = '';
  if (ortS && ortS.qs && ortS.qs.length) {
    var ortPct = Math.round(ortS.ac / ortS.qs.length * 100);
    var errosOrt = [];
    if (ortS.erros) {
      for (var idx in ortS.erros) {
        if (ortS.qs[parseInt(idx)]) errosOrt.push(ortS.qs[parseInt(idx)].badge || '');
      }
    }
    ortHtml =
      '<strong>Resultado:</strong> ' + ortS.ac + '/' + ortS.qs.length + ' acertos (' + ortPct + '%)<br>' +
      (errosOrt.length ? '<strong>Padrões com erro:</strong> ' + errosOrt.slice(0,5).join(' · ') + '<br>' : '') +
      '<strong>Perfil:</strong> ' + (ortPct>=90?'Domínio consolidado':ortPct>=70?'Em desenvolvimento — atenção a padrões específicos':ortPct>=50?'Domínio parcial — intervenção recomendada':'Dificuldades significativas — intervenção intensiva');
  } else {
    ortHtml = '<span style="color:var(--color-text-muted)">Módulo não aplicado nesta sessão.</span>';
  }
  document.getElementById('pdf-ort-conteudo').innerHTML = ortHtml;

  // ── Módulo 3: Montagem ──
  var monHtml = '';
  if (monS && monS.qs && monS.qs.length) {
    var monPct = Math.round(monS.ac / monS.qs.length * 100);
    monHtml =
      '<strong>Resultado:</strong> ' + monS.ac + '/' + monS.qs.length + ' palavras corretas (' + monPct + '%)<br>' +
      '<strong>Perfil:</strong> ' + (monPct>=90?'Segmentação silábica consolidada':monPct>=70?'Em desenvolvimento':monPct>=50?'Segmentação parcial — reforçar CV':'Dificuldade significativa — avaliar hipótese');
  } else {
    monHtml = '<span style="color:var(--color-text-muted)">Módulo não aplicado nesta sessão.</span>';
  }
  document.getElementById('pdf-mon-conteudo').innerHTML = monHtml;

  // ── Módulo 4: Ditado ──
  var ditHtml = '';
  if (ditS && ditS.registros && ditS.registros.length) {
    var ditPct = Math.round(ditS.ac / ditS.qs.length * 100);
    var errosDit = ditS.registros.filter(function(r){ return !r.acerto; });
    var bnccsErro = {};
    errosDit.forEach(function(r){ bnccsErro[r.bncc] = (bnccsErro[r.bncc]||0)+1; });
    var topBncc = Object.keys(bnccsErro).sort(function(a,b){return bnccsErro[b]-bnccsErro[a];}).slice(0,4);
    ditHtml =
      '<strong>Resultado:</strong> ' + ditS.ac + '/' + ditS.qs.length + ' acertos (' + ditPct + '%) · ' + ditS.ano + 'º ano<br>' +
      (topBncc.length ? '<strong>Habilidades BNCC com erros:</strong> ' + topBncc.join(' · ') + '<br>' : '') +
      (errosDit.length ? '<strong>Palavras com erro:</strong> ' + errosDit.map(function(r){ return r.palavra; }).join(', ') + '<br>' : '') +
      '<strong>Perfil:</strong> ' + (ditPct>=90?'Ortografia consolidada':ditPct>=70?'Em desenvolvimento':ditPct>=50?'Domínio parcial':'Dificuldades significativas');
  } else {
    ditHtml = '<span style="color:var(--color-text-muted)">Módulo não aplicado nesta sessão.</span>';
  }
  document.getElementById('pdf-dit-conteudo').innerHTML = ditHtml;

  // ── Conclusão automática ──
  var pontos = [];
  if (nivelSel && nivelSel !== 'n5') {
    var nomesNv = {n1:'Pré-silábico',n2:'Silábico sem valor sonoro',n3:'Silábico com valor sonoro',n4:'Silábico-alfabético'};
    pontos.push('Hipótese de escrita: <strong>' + nomesNv[nivelSel] + '</strong> — requer intervenção fonológica dirigida');
  }
  if (ortS && ortS.qs && ortS.qs.length && Math.round(ortS.ac/ortS.qs.length*100) < 70) {
    pontos.push('Ortografia abaixo do esperado — trabalhar padrões ortográficos de forma explícita');
  }
  if (monS && monS.qs && monS.qs.length && Math.round(monS.ac/monS.qs.length*100) < 70) {
    pontos.push('Segmentação silábica em desenvolvimento — reforçar consciência fonológica');
  }
  if (ditS && ditS.registros && ditS.registros.length && Math.round(ditS.ac/ditS.qs.length*100) < 70) {
    pontos.push('Ditado abaixo do esperado para o ' + ditS.ano + 'º ano — intervenção ortográfica recomendada');
  }

  var conclusaoHtml = pontos.length ?
    '<ul style="margin:0;padding-left:18px">' + pontos.map(function(p){ return '<li style="margin-bottom:4px">'+p+'</li>'; }).join('') + '</ul>' :
    '<span style="color:#16A34A;font-weight:700">✅ Desempenho adequado em todos os módulos aplicados nesta sessão.</span>';

  document.getElementById('pdf-conclusao').innerHTML = conclusaoHtml;

  // Exibir página PDF
  document.querySelectorAll('.pg').forEach(function(p){ p.style.display = 'none'; });
  document.getElementById('pg-pdf-print').style.display = 'block';
  window.scrollTo(0, 0);
}

function fecharPdf() {
  document.getElementById('pg-pdf-print').style.display = 'none';
  irMenu();
}
