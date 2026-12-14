// ==================== BNCC DATA ====================
const BNCC = {
  '1ano': {
    serie: '1º ano',
    habilidades: [
      { cod: 'EF01LP01', desc: 'Reconhecer que palavras são sequências fixas de letras que se separam com espaços na escrita' },
      { cod: 'EF01LP02', desc: 'Segmentar palavras em sílabas e fonemas; manipular sons da fala (consciência fonológica)' },
      { cod: 'EF01LP10', desc: 'Ler palavras, frases e pequenos textos com autonomia crescente' },
      { cod: 'EF01LP16', desc: 'Reconhecer finalidade e função de textos simples do cotidiano' },
    ],
    obs: 'No 1º ano, a BNCC prioriza a consolidação da base alfabética e a consciência fonológica. A fluência ainda não é o objetivo central, mas a leitura com precisão é fundamental.'
  },
  '2ano': {
    serie: '2º ano',
    habilidades: [
      { cod: 'EF02LP02', desc: 'Ler textos de diferentes gêneros com precisão crescente e fluência elementar' },
      { cod: 'EF02LP03', desc: 'Decodificar palavras com correspondências grafofônicas regulares e irregulares' },
      { cod: 'EF02LP04', desc: 'Ler em voz alta, com progressiva autonomia, textos curtos com marcas de entonação' },
      { cod: 'EF12LP05', desc: 'Identificar e reproduzir, em fala e escrita, a sílaba tônica de palavras' },
    ],
    obs: 'No 2º ano, a BNCC espera que a criança consolide a decodificação e inicie a leitura fluente com entonação adequada. O PCM começa a ser relevante como indicador de progresso.'
  },
  '3ano': {
    serie: '3º ano',
    habilidades: [
      { cod: 'EF03LP02', desc: 'Ler textos com fluência — precisão, automaticidade e prosódia — em voz alta' },
      { cod: 'EF03LP04', desc: 'Identificar o tema e a finalidade de textos de diferentes gêneros' },
      { cod: 'EF35LP02', desc: 'Selecionar informações implícitas e explícitas em textos, realizando inferências' },
      { cod: 'EF35LP04', desc: 'Inferir o sentido de palavras ou expressões desconhecidas pelo contexto' },
    ],
    obs: 'O 3º ano marca a transição entre "aprender a ler" e "ler para aprender". A BNCC exige fluência com prosódia e início sólido de compreensão inferencial.'
  },
  '4ano': {
    serie: '4º ano',
    habilidades: [
      { cod: 'EF35LP02', desc: 'Localizar e relacionar informações explícitas e implícitas em textos' },
      { cod: 'EF35LP04', desc: 'Inferir sentidos de palavras, expressões e enunciados no texto' },
      { cod: 'EF35LP05', desc: 'Interpretar textos com auxílio de linguagem verbal e não-verbal' },
      { cod: 'EF04LP01', desc: 'Ler e compreender textos de maior extensão e complexidade vocabular' },
    ],
    obs: 'No 4º ano, a ênfase recai sobre a compreensão leitora. A fluência deve estar automatizada; falhas nela comprometem o acesso ao currículo em todas as disciplinas.'
  },
  '5ano': {
    serie: '5º ano',
    habilidades: [
      { cod: 'EF35LP02', desc: 'Localizar, selecionar e relacionar informações em textos de maior complexidade' },
      { cod: 'EF35LP17', desc: 'Apreciar esteticamente textos literários, percebendo efeitos de sentido' },
      { cod: 'EF05LP01', desc: 'Ler e compreender textos de diferentes gêneros e finalidades com autonomia' },
      { cod: 'EF05LP14', desc: 'Identificar e inferir os efeitos de sentido de figuras de linguagem em textos' },
    ],
    obs: 'No 5º ano, o aluno deve ler com total autonomia e explorar textos literários e informativos com compreensão profunda.'
  },
  '6ano': {
    serie: '6º ano',
    habilidades: [
      { cod: 'EF67LP07', desc: 'Ler em voz alta textos com clareza, fluência e prosódia, adequando entonação ao gênero' },
      { cod: 'EF67LP28', desc: 'Reconhecer a importância do patrimônio cultural imaterial por meio de textos literários' },
      { cod: 'EF06LP01', desc: 'Compreender textos multissemióticos de diferentes gêneros do campo jornalístico e midiático' },
      { cod: 'EF67LP02', desc: 'Analisar a organização e a progressão temática de textos' },
    ],
    obs: 'No 6º ano, a fluência é pressuposta. O foco está em leitura crítica, multimodalidade e compreensão de gêneros jornalísticos, midiáticos e literários.'
  },
  '7ano': {
    serie: '7º ano',
    habilidades: [
      { cod: 'EF67LP07', desc: 'Ler em voz alta textos com clareza, fluência e prosódia adequadas ao gênero' },
      { cod: 'EF07LP01', desc: 'Identificar e compreender a intertextualidade e a polifonia em textos argumentativos' },
      { cod: 'EF67LP34', desc: 'Identificar e discutir posições do enunciador em textos argumentativos e expositivos' },
      { cod: 'EF67LP02', desc: 'Analisar a organização e a progressão temática de textos, incluindo gêneros digitais' },
    ],
    obs: 'No 7º ano, a BNCC espera plena autonomia leitora e habilidades de leitura crítica, argumentação e intertextualidade.'
  }
};

const BENCH_IDADE = {'6':'1ano','7':'2ano','8':'3ano','9':'4ano','10':'5ano','11':'5ano','12':'5ano'};
const BENCHMARKS = {
  // Benchmarks calibrados conforme CNCA 2024 e CAEd/UFJF
  // Precisão mínima esperada: 95% (1º), 97% (2º), 98% (3º-5º)
  '1ano':{
    serie:'1º ano',
    abaixo:[0,29],
    adequado:[30,44],
    acima:[45,999],
    label:'30–44 PCM',
    fluente:'45+ PCM',
    precisaoMin:95,
    meta:'Leitor iniciante — decodificação em consolidação'
  },
  '2ano':{
    serie:'2º ano',
    abaixo:[0,29],
    adequado:[30,44],
    acima:[45,999],
    label:'30–44 PCM',
    fluente:'45–60 PCM',
    precisaoMin:97,
    meta:'Leitor fluente a partir de 45 PCM com 97% de precisão (CAEd/CNCA)'
  },
  '3ano':{
    serie:'3º ano',
    abaixo:[0,54],
    adequado:[55,79],
    acima:[80,999],
    label:'55–79 PCM',
    fluente:'80+ PCM',
    precisaoMin:97,
    meta:'Automatização da decodificação — BNCC EF03LP01 a EF03LP05'
  },
  '4ano':{
    serie:'4º ano',
    abaixo:[0,74],
    adequado:[75,99],
    acima:[100,999],
    label:'75–99 PCM',
    fluente:'100+ PCM',
    precisaoMin:98,
    meta:'Fluência expressiva e prosódia — BNCC EF04LP01 a EF04LP06'
  },
  '5ano':{
    serie:'5º ano',
    abaixo:[0,89],
    adequado:[90,109],
    acima:[110,999],
    label:'90–109 PCM',
    fluente:'110+ PCM',
    precisaoMin:98,
    meta:'Leitura autônoma e fluente — BNCC EF05LP01 a EF05LP06'
  },
  '6ano':{
    serie:'6º ano',
    abaixo:[0,109],
    adequado:[110,129],
    acima:[130,999],
    label:'110–129 PCM',
    fluente:'130+ PCM',
    precisaoMin:98,
    meta:'Leitura proficiente com compreensão inferencial'
  },
  '7ano':{
    serie:'7º ano',
    abaixo:[0,119],
    adequado:[120,139],
    acima:[140,999],
    label:'120–139 PCM',
    fluente:'140+ PCM',
    precisaoMin:99,
    meta:'Leitura fluente e compreensão de textos complexos'
  },
};

// ==================== TEXTOS ====================
const TEXTOS = [
  {id:'t01',nivel:'1',serie:'1º ano',tipo:'narrativo',palavras:50,
   bncc:['EF01LP10','EF01LP16'],genero:'Conto infantil',
   titulo:'O gato e o rato',
   corpo:`O gato viu o rato. O rato correu. O gato correu também. O rato entrou no buraco. O gato ficou parado. O rato saiu devagar. O gato pulou. O rato correu de novo. O gato não pegou o rato. O rato foi embora feliz.`},

  {id:'t02',nivel:'1',serie:'1º ano',tipo:'narrativo',palavras:46,
   bncc:['EF01LP10','EF01LP02'],genero:'Texto do cotidiano',
   titulo:'A chuva',
   corpo:`Veio a chuva. A chuva molhou o chão. A flor bebeu água. A árvore ficou verde. O sapo pulou na poça. O menino olhou pela janela. A mamãe disse: fique em casa. O menino obedeceu. A chuva parou. O sol voltou a brilhar.`},

  {id:'t03',nivel:'1',serie:'1º ano',tipo:'narrativo',palavras:52,
   bncc:['EF01LP10','EF01LP16'],genero:'Narrativa pessoal',
   titulo:'Meu cachorro Bolinha',
   corpo:`Meu cachorro se chama Bolinha. Ele é marrom e branco. Bolinha gosta de brincar. De manhã, ele corre no quintal. À tarde, dorme no tapete. Quando chego da escola, ele me lambe. Eu rio muito. Toda noite, dou comida para ele. Bolinha é meu melhor amigo.`},

  {id:'t04',nivel:'2',serie:'2º ano',tipo:'narrativo',palavras:74,
   bncc:['EF02LP04','EF12LP05'],genero:'Fábula',
   titulo:'A tartaruga e a lebre',
   corpo:`A lebre era muito rápida e gostava de se gabar. A tartaruga era devagar, mas nunca desistia. Um dia, a lebre desafiou a tartaruga para uma corrida. Todos os animais foram ver. A lebre saiu correndo e logo ficou na frente. Como achava que ia ganhar fácil, parou para descansar e dormiu. A tartaruga foi andando sem parar. Quando a lebre acordou, a tartaruga já tinha cruzado a linha de chegada. A tartaruga ganhou!`},

  {id:'t05',nivel:'2',serie:'2º ano',tipo:'informativo',palavras:67,
   bncc:['EF02LP02','EF02LP03'],genero:'Texto expositivo',
   titulo:'As borboletas',
   corpo:`As borboletas são insetos muito bonitos. Elas têm quatro asas coloridas e cobertas de escamas pequeninas. As borboletas começam a vida como ovos, depois viram lagartas e, por fim, formam a crisálida. De dentro da crisálida sai a borboleta adulta. Elas se alimentam do néctar das flores e ajudam as plantas a se reproduzir. Isso se chama polinização. As borboletas vivem em jardins, campos e florestas.`},

  {id:'t06',nivel:'2',serie:'2º ano',tipo:'narrativo',palavras:70,
   bncc:['EF02LP04','EF02LP02'],genero:'Conto do cotidiano',
   titulo:'O passeio no parque',
   corpo:`No sábado, a família foi ao parque. O pai levou uma bola. A mãe trouxe um lanche. As crianças correram pelo gramado. Lucas subiu no balanço e pediu para a irmã empurrar. Ana empurrou e ficaram rindo. Depois do lanche, jogaram bola juntos. O sol estava quente, mas havia uma brisa agradável. Quando anoiteceu, voltaram para casa cansados e felizes. Foi um dia muito especial.`},

  {id:'t07',nivel:'3',serie:'3º ano',tipo:'narrativo',palavras:90,
   bncc:['EF03LP02','EF35LP02'],genero:'Conto',
   titulo:'O menino e o rio',
   corpo:`Pedro morava perto de um rio largo e calmo. Todo dia, ao voltar da escola, ele parava na margem para observar a água. Certa tarde, viu um peixe preso entre as pedras. O peixe tentava se soltar, mas não conseguia. Pedro tirou o sapato, entrou na água até o joelho e afastou as pedras com cuidado. O peixe nadou em círculos e mergulhou fundo. Pedro sorriu. Na manhã seguinte, voltou ao rio. Bem perto da margem, o peixe pulou na água como se estivesse dizendo obrigado.`},

  {id:'t08',nivel:'3',serie:'3º ano',tipo:'informativo',palavras:92,
   bncc:['EF03LP04','EF35LP04'],genero:'Texto científico adaptado',
   titulo:'O ciclo da água',
   corpo:`A água está sempre em movimento na natureza, num processo chamado ciclo hidrológico. O sol aquece a água dos rios, lagos e mares. Parte dessa água se transforma em vapor e sobe para o céu. No alto, o vapor esfria e forma as nuvens. Quando as gotinhas de água nas nuvens ficam pesadas demais, elas caem como chuva ou neve. A água que cai vai para os rios, lagos e lençóis freáticos. Depois, o processo começa de novo. Graças ao ciclo da água, todos os seres vivos têm acesso à água doce.`},

  {id:'t09',nivel:'3',serie:'3º ano',tipo:'narrativo',palavras:88,
   bncc:['EF03LP02','EF35LP17'],genero:'Conto literário',
   titulo:'A biblioteca mágica',
   corpo:`Marina entrou na biblioteca pela primeira vez e ficou parada na porta, de boca aberta. As prateleiras iam até o teto e estavam cheias de livros de todas as cores. Uma senhora de óculos se aproximou e perguntou o que ela gostava. Marina pensou um pouco e disse que gostava de aventuras com animais. A senhora sorriu e foi direto a uma prateleira. Voltou com três livros. Marina escolheu o da capa azul. Sentou perto da janela e começou a ler. Quando levantou os olhos, já tinha escurecido lá fora.`},

  {id:'t10',nivel:'4-5',serie:'4º-5º ano',tipo:'narrativo',palavras:118,
   bncc:['EF35LP02','EF35LP05','EF04LP01'],genero:'Conto',
   titulo:'O segredo da vovó',
   corpo:`Todos os anos, no mês de julho, a família inteira se reunia na casa da vovó Dalva. Era uma casa antiga, de madeira, cheia de fotografias nas paredes e cheiro de bolo saindo da cozinha. Este ano, porém, algo diferente chamou a atenção de Felipe. No corredor, havia uma porta que ele nunca tinha visto antes. Ele perguntou à vovó, que sorriu misteriosamente e disse que era uma surpresa para depois do almoço. Felipe mal conseguiu comer de tanta curiosidade. Quando os pratos foram recolhidos, a vovó pegou uma chave antiga da bolsa e caminhou até a porta misteriosa. A família inteira a seguiu em silêncio. A porta se abriu com um rangido. Lá dentro havia um quarto repleto de livros, brinquedos antigos e cartas amareladas. "Este era o quarto do meu pai", disse a vovó, com os olhos brilhando.`},

  {id:'t11',nivel:'4-5',serie:'4º-5º ano',tipo:'informativo',palavras:113,
   bncc:['EF05LP01','EF35LP04','EF35LP02'],genero:'Texto expositivo / Enciclopédico',
   titulo:'A Floresta Amazônica',
   corpo:`A Floresta Amazônica é a maior floresta tropical do mundo. Ela ocupa cerca de 60% do território brasileiro e se estende por outros oito países da América do Sul. Com mais de cinco milhões de quilômetros quadrados, a Amazônia abriga uma biodiversidade impressionante: estima-se que existam ali mais de 40 mil espécies de plantas, 1.300 espécies de aves e milhares de espécies de insetos, peixes e mamíferos. Além de ser o lar de centenas de povos indígenas, a floresta tem papel fundamental no clima do planeta. Ela produz chuvas, regula a temperatura e absorve grande quantidade de gás carbônico. Por isso, proteger a Amazônia é uma responsabilidade de todos nós.`},

  {id:'t12',nivel:'4-5',serie:'4º-5º ano',tipo:'narrativo',palavras:110,
   bncc:['EF35LP17','EF05LP14','EF35LP02'],genero:'Conto literário',
   titulo:'A viagem de trem',
   corpo:`Era a primeira vez que Camila viajava sozinha de trem. Sua mochila estava bem apertada nas costas enquanto ela procurava o assento número 14. O vagão cheirava a café e havia um ruído constante das rodas deslizando sobre os trilhos. Ao lado dela, uma senhora mais velha bordava um pano colorido sem levantar os olhos. Do outro lado da janela, a paisagem mudava rapidamente: primeiro os prédios da cidade, depois campos verdes e colinas suaves. Camila tirou um livro da mochila, mas acabou não conseguindo ler. Ficou apenas olhando pela janela, pensando que o mundo era muito maior do que o bairro onde morava.`},

  // ── Novos textos 1º ano ──────────────────────────────────
  {id:'t16',nivel:'1',serie:'1º ano',tipo:'narrativo',palavras:58,
   bncc:['EF01LP10','EF01LP16'],genero:'Conto do cotidiano',
   titulo:'O pão quentinho',
   corpo:`De manhã cedo, a avó foi à padaria. Ela voltou com um saco cheio de pão quentinho. O cheiro espalhou pela casa. O menino acordou correndo. A avó cortou o pão ao meio e passou manteiga. O menino soprou para esfriar. Deu uma mordida enorme. Estava muito gostoso. Ele comeu três pães. Depois agradeceu à avó com um abraço. A avó sorriu e disse que o café da manhã era a melhor refeição do dia.`},

  {id:'t17',nivel:'1',serie:'1º ano',tipo:'narrativo',palavras:55,
   bncc:['EF01LP10','EF01LP02'],genero:'Texto do cotidiano',
   titulo:'O dia de plantar',
   corpo:`A professora trouxe sementes para a sala. Cada criança recebeu um copinho de terra. Elas fizeram um buraquinho com o dedo. Colocaram a semente dentro. Tamparam com a terra e regaram com pouco de água. A professora disse que em dias a semente iria brotar. As crianças colocaram os copos na janela para pegar sol. Todo dia elas foram olhar. Na quinta-feira, um broto verde e pequeno apareceu.`},

  {id:'t18',nivel:'1',serie:'1º ano',tipo:'informativo',palavras:54,
   bncc:['EF01LP16','EF01LP10'],genero:'Texto expositivo simples',
   titulo:'Os pássaros',
   corpo:`Os pássaros são animais que têm penas, asas e bico. Eles nascem de ovos. A maioria dos pássaros sabe voar. O canário canta muito bem. O pinguim não voa, mas nada rápido. A coruja dorme de dia e acorda à noite. Os pássaros comem sementes, frutas e insetos. Muitos fazem ninhos nas árvores para colocar os ovos. Os filhotes ficam no ninho até crescerem.`},

  {id:'t19',nivel:'1',serie:'1º ano',tipo:'narrativo',palavras:60,
   bncc:['EF01LP10','EF01LP16'],genero:'Narrativa pessoal',
   titulo:'Meu dia favorito',
   corpo:`Meu dia favorito é o sábado. Não preciso acordar cedo. Fico na cama um pouco mais. Depois como pão com mel no café. De manhã, brinco com meu irmão no quintal. Jogamos bola e esconde-esconde. Na hora do almoço, a minha mãe faz arroz com feijão. De tarde, meu pai liga a televisão e assistimos a um filme juntos. Antes de dormir, minha mãe conta uma história. O sábado é o melhor dia da semana.`},

  // ── Novos textos 2º ano ──────────────────────────────────
  {id:'t20',nivel:'2',serie:'2º ano',tipo:'narrativo',palavras:80,
   bncc:['EF02LP04','EF12LP05'],genero:'Fábula',
   titulo:'O corvo e o queijo',
   corpo:`Um corvo encontrou um pedaço de queijo e pousou num galho para comê-lo. Uma raposa passou por ali e, ao ver o queijo, ficou com vontade. Ela parou embaixo da árvore e disse: — Que penas lindas você tem! E que olhos brilhantes! Com certeza sua voz também deve ser maravilhosa. O corvo ficou tão orgulhoso que abriu o bico para cantar. O queijo caiu direto na boca da raposa. — Obrigada! — disse ela, rindo. — Quem se deixa levar pela vaidade perde mais do que um queijo. O corvo ficou envergonhado e aprendeu a lição.`},

  {id:'t21',nivel:'2',serie:'2º ano',tipo:'informativo',palavras:75,
   bncc:['EF02LP02','EF02LP03'],genero:'Texto expositivo',
   titulo:'O mel das abelhas',
   corpo:`As abelhas são insetos que vivem em grupo, dentro de colmeias. Cada colmeia tem uma rainha, muitas operárias e alguns zangões. As abelhas operárias são as que trabalham mais. Elas voam de flor em flor coletando néctar. Dentro da colmeia, transformam o néctar em mel. O mel é um alimento rico e muito saboroso. As abelhas também ajudam as flores a se reproduzir, carregando o pólen de uma para outra. Por isso, as abelhas são muito importantes para a natureza e para os seres humanos.`},

  {id:'t22',nivel:'2',serie:'2º ano',tipo:'narrativo',palavras:78,
   bncc:['EF02LP04','EF02LP02'],genero:'Conto do cotidiano',
   titulo:'A festa surpresa',
   corpo:`Era o aniversário da avó Tereza, mas ela não sabia da festa. Os netos combinaram tudo em segredo. Julia enfeitou a sala com balões coloridos. Pedro ajudou a fazer o bolo de chocolate. Quando a avó chegou do mercado e abriu a porta, todos gritaram: — Surpresa! A avó levou um susto e logo começou a rir. Ela olhou para a mesa enfeitada, para o bolo e para os netos sorrindo. Seus olhos ficaram marejados. — Que presente mais lindo — ela disse. — Ter vocês aqui é tudo que eu quero.`},

  {id:'t23',nivel:'2',serie:'2º ano',tipo:'informativo',palavras:72,
   bncc:['EF02LP02','EF02LP04'],genero:'Texto científico adaptado',
   titulo:'Como nascem as estrelas',
   corpo:`O céu à noite está cheio de estrelas. Mas você sabe como elas nascem? As estrelas se formam a partir de grandes nuvens de gás e poeira que existem no espaço. Com o tempo, a gravidade junta esse material e ele começa a girar e esquentar. Quando fica muito quente, começa a brilhar, e nasce uma estrela. O sol é a estrela mais perto da Terra. Ele parece maior do que as outras porque está bem mais próximo. As estrelas vivem por milhões de anos antes de se apagarem.`},

  // ── Novos textos 3º ano ──────────────────────────────────
  {id:'t24',nivel:'3',serie:'3º ano',tipo:'narrativo',palavras:100,
   bncc:['EF03LP02','EF35LP02'],genero:'Conto',
   titulo:'O cachorro perdido',
   corpo:`Na tarde de uma quinta-feira, Sofia encontrou um cachorro sentado na calçada, olhando para todos os lados. Ele era pequeno, marrom e tinha uma coleira azul sem plaquinha. Sofia ficou parada na frente dele por um momento. O cachorro abanou o rabo. Ela olhou ao redor, mas não havia ninguém por perto. Pegou o cachorro no colo e levou para casa. A mãe não ficou muito contente, mas deixou ele ficar por um dia. Sofia fez cartazes com uma foto e colou pelos postes do bairro. No dia seguinte, uma menina chamada Lia ligou na campainha. Seus olhos estavam vermelhos de tanto chorar. Quando viu o cachorro, abraçou com tanta força que ele latiu de felicidade. — Esse é o Pipoca — ela disse. — Fugiu há dois dias. Sofia sentiu uma mistura de alegria e saudade ao mesmo tempo.`},

  {id:'t25',nivel:'3',serie:'3º ano',tipo:'informativo',palavras:98,
   bncc:['EF03LP04','EF35LP04'],genero:'Texto científico adaptado',
   titulo:'Os vulcões',
   corpo:`Os vulcões são aberturas na superfície da Terra por onde saem rochas derretidas, gases e cinzas vindas do interior do planeta. Quando um vulcão entra em erupção, a rocha líquida, chamada magma, sobe e escorre pela encosta. Ao sair do vulcão, ela passa a ser chamada de lava. A lava pode alcançar temperaturas altíssimas e destruir tudo no caminho. Mas os vulcões também trazem benefícios: a lava resfriada forma solos muito férteis, excelentes para a agricultura. Existem vulcões ativos, que podem entrar em erupção a qualquer momento, e vulcões extintos, que não entram em erupção há muitos anos. O Brasil não tem vulcões ativos, mas em outros países eles fazem parte do dia a dia da população.`},

  {id:'t26',nivel:'3',serie:'3º ano',tipo:'narrativo',palavras:96,
   bncc:['EF03LP02','EF35LP17'],genero:'Conto literário',
   titulo:'A carta para o futuro',
   corpo:`Na última aula do ano, a professora Rejane pediu que cada aluno escrevesse uma carta para si mesmo. A carta seria guardada por ela e entregue quando eles chegassem ao quinto ano. Lucas não sabia o que escrever. Ficou olhando para o papel em branco por um tempo. Então lembrou das coisas que mais tinha gostado naquele ano: aprender a dividir, a excursão ao museu e o dia em que leu seu primeiro livro inteiro. Escreveu tudo isso. No final, acrescentou: "Espero que você ainda goste de ler. Os livros são amigos que nunca vão embora." Fechou o envelope com cuidado e escreveu seu próprio nome por fora. Dois anos depois, quando recebeu a carta, Lucas a leu duas vezes e sorriu.`},

  {id:'t27',nivel:'3',serie:'3º ano',tipo:'informativo',palavras:102,
   bncc:['EF03LP04','EF35LP02'],genero:'Texto expositivo',
   titulo:'Os oceanos do mundo',
   corpo:`Os oceanos cobrem mais de setenta por cento da superfície da Terra. São grandes massas de água salgada que separam os continentes. O mundo tem cinco oceanos: Pacífico, Atlântico, Índico, Ártico e Antártico. O Pacífico é o maior de todos — ele é tão grande que cabe um continente inteiro dentro dele. Os oceanos são cheios de vida: baleias, golfinhos, tubarões, polvos, corais e milhares de espécies de peixes vivem nessas águas. Além disso, os oceanos têm um papel fundamental no clima da Terra, pois absorvem o calor do sol e ajudam a regular a temperatura do planeta. Infelizmente, o lixo jogado nos mares ameaça toda essa riqueza. Cuidar dos oceanos é responsabilidade de todos.`},

];

// ==================== STATE ====================
let db = JSON.parse(localStorage.getItem('fluencia_bncc_v1') || '{"registros":[]}');
let textoSel = null, filtroAtual = 'todos', modalTextoId = null, modalHistId = null;
let contLidas = 0, contErros = 0, palavrasErro = new Set();
let cronoInterval = null, cronoSeg = 60, cronoRunning = false;

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('r-data').value = new Date().toISOString().split('T')[0];
  atualizarDatalist();
  renderTextosInline('todos');
  renderTextosMain('todos');
  renderBnccTable();
  renderGenerosList();
  renderBenchTable();
});

// ==================== TABS ====================
function switchTab(tab) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-'+tab).classList.add('active');
  event.target.classList.add('active');
  if (tab==='historico') renderHist();
  if (tab==='painel') renderPainel();
}

// ==================== BNCC PREVIEW ====================
function atualizarBnccPreview() {
  const serie = document.getElementById('r-serie').value;
  const bnccEl = document.getElementById('bncc-preview-reg');
  const habsEl = document.getElementById('bncc-preview-habs');
  if (!serie || !BNCC[serie]) { bnccEl.style.display='none'; return; }
  bnccEl.style.display = 'block';
  habsEl.innerHTML = BNCC[serie].habilidades.map(h =>
    `<div class="bncc-tag" title="${h.desc}">${h.cod}</div>`
  ).join('');
}

// ==================== TEXTOS ====================
function chipClass(n) { return {1:'chip-1',2:'chip-2',3:'chip-3','4-5':'chip-45'}[n]||'chip-1'; }
function textosFiltrados(f) { return f==='todos' ? TEXTOS : TEXTOS.filter(t => t.nivel===f); }

function renderTextosInline(f) {
  document.getElementById('textos-inline-list').innerHTML = textosFiltrados(f).map(t =>
    `<div class="texto-card ${textoSel?.id===t.id?'selecionado':''}" onclick="selecionarTexto('${t.id}')">
      <div class="texto-card-row">
        <div class="texto-card-title">${t.titulo}</div>
        <span class="chip-s ${chipClass(t.nivel)}">${t.serie}</span>
      </div>
      <div class="texto-card-meta">${t.palavras} palavras · ${t.tipo} · ${t.genero}</div>
      <div class="bncc-tags" style="margin-bottom:5px">${t.bncc.map(c=>`<div class="bncc-tag">${c}</div>`).join('')}</div>
      <div class="texto-card-preview">${t.corpo}</div>
    </div>`).join('');
}

function renderTextosMain(f) {
  document.getElementById('textos-main-list').innerHTML = textosFiltrados(f).map(t =>
    `<div class="card" style="cursor:pointer" onclick="abrirModalTexto('${t.id}')">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:4px;">
        <div class="card-title" style="font-size:1rem">${t.titulo}</div>
        <span class="chip-s ${chipClass(t.nivel)}" style="flex-shrink:0">${t.serie}</span>
      </div>
      <div style="font-size:.69rem;color:var(--text-light);margin-bottom:6px">${t.palavras} palavras · ${t.tipo} · ${t.genero}</div>
      <div class="bncc-tags" style="margin-bottom:7px">${t.bncc.map(c=>`<div class="bncc-tag">${c}</div>`).join('')}</div>
      <div style="font-size:.8rem;color:var(--text-mid);line-height:1.5;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${t.corpo}</div>
      <div style="margin-top:9px;font-size:.72rem;color:var(--terracota);font-weight:500">Toque para ver completo →</div>
    </div>`).join('');
}

function filtrarInline(f, btn) {
  filtroAtual = f;
  document.getElementById('filter-inline').querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderTextosInline(f);
}

function filtrarMain(f, btn) {
  document.getElementById('filter-main').querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderTextosMain(f);
}

function selecionarTexto(id) {
  textoSel = TEXTOS.find(t => t.id===id);
  palavrasErro.clear();
  contErros = 0;
  contLidas = textoSel.palavras;
  document.getElementById('cnt-lidas').textContent = contLidas;
  document.getElementById('cnt-erros').textContent = 0;
  document.getElementById('cnt-pcm').textContent = contLidas;
  renderTextoInterativo();
  document.getElementById('textoSelecionadoDisplay').style.display = 'block';
  document.getElementById('textoSeletorInline').style.display = 'none';
  showToast(textoSel.titulo);
}

function trocarTexto() {
  textoSel = null;
  palavrasErro.clear();
  document.getElementById('textoSelecionadoDisplay').style.display = 'none';
  document.getElementById('textoSeletorInline').style.display = 'block';
  renderTextosInline(filtroAtual);
}

function renderTextoInterativo() {
  if (!textoSel) return;
  document.getElementById('texto-sel-titulo').textContent = textoSel.titulo;
  document.getElementById('texto-sel-meta').textContent = `${textoSel.serie} · ${textoSel.palavras} palavras · ${textoSel.tipo} · ${textoSel.genero}`;
  document.getElementById('texto-sel-bncc').innerHTML = textoSel.bncc.map(c => `<div class="bncc-tag">${c}</div>`).join('');
  const palavras = textoSel.corpo.split(/\s+/);
  document.getElementById('texto-corpo-interativo').innerHTML =
    palavras.map((p,i) => `<span class="pw ${palavrasErro.has(i)?'erro':''}" onclick="toggleErro(${i})" data-idx="${i}">${p} </span>`).join('');
  document.getElementById('texto-pw-count').textContent = `Total: ${palavras.length} palavras`;
}

function toggleErro(idx) {
  palavrasErro.has(idx) ? (palavrasErro.delete(idx), contErros=Math.max(0,contErros-1)) : (palavrasErro.add(idx), contErros++);
  document.getElementById('cnt-erros').textContent = contErros;
  document.getElementById('cnt-pcm').textContent = Math.max(0, contLidas-contErros);
  const el = document.querySelector(`.pw[data-idx="${idx}"]`);
  if (el) el.classList.toggle('erro', palavrasErro.has(idx));
}

function abrirModalTexto(id) {
  const t = TEXTOS.find(x => x.id===id);
  if (!t) return;
  modalTextoId = id;
  document.getElementById('mt-titulo').textContent = t.titulo;
  document.getElementById('mt-meta').textContent = `${t.serie} · ${t.palavras} palavras · ${t.tipo} · ${t.genero}`;
  document.getElementById('mt-bncc').innerHTML = t.bncc.map(c => `<div class="bncc-tag">${c}</div>`).join('');
  document.getElementById('mt-corpo').textContent = t.corpo;
  const serieKey = Object.keys(BNCC).find(k => BNCC[k].serie === t.serie.split('-')[0].trim()+'ano'.replace('º ','')) || '3ano';
  const bnccData = Object.values(BNCC).find(b => t.bncc.some(c => b.habilidades.find(h => h.cod===c)));
  document.getElementById('mt-bncc-obs').innerHTML = bnccData
    ? `<div style="font-size:.68rem;color:var(--bncc-blue);font-weight:600;text-transform:uppercase;letter-spacing:.09em;margin-bottom:4px">Habilidades BNCC relacionadas</div><div style="font-size:.78rem;color:var(--bncc-blue);line-height:1.5">${t.bncc.map(c => { const h = Object.values(BNCC).flatMap(b=>b.habilidades).find(x=>x.cod===c); return h ? `<strong>${c}:</strong> ${h.desc}` : c; }).join('<br>')}</div>`
    : '';
  document.getElementById('modal-texto').classList.add('open');
}

function fecharModalTexto(e) { if (e.target===document.getElementById('modal-texto')) document.getElementById('modal-texto').classList.remove('open'); }

function usarTextoModal() {
  selecionarTexto(modalTextoId);
  document.getElementById('modal-texto').classList.remove('open');
  document.querySelectorAll('.tab-btn').forEach((b,i) => i===0 ? b.classList.add('active') : b.classList.remove('active'));
  document.querySelectorAll('.section').forEach((s,i) => i===0 ? s.classList.add('active') : s.classList.remove('active'));
}

// ==================== CRONO ====================
function updateCronoDisplay() {
  const m = Math.floor(cronoSeg/60), s = cronoSeg%60;
  document.getElementById('crono-time').textContent = String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
}
function startCrono() {
  if (cronoRunning) return;
  cronoRunning = true;
  document.getElementById('crono-display').classList.add('crono-running');
  document.getElementById('btn-start').style.display = 'none';
  document.getElementById('btn-pause').style.display = 'inline-flex';
  cronoInterval = setInterval(() => {
    cronoSeg--;
    updateCronoDisplay();
    if (cronoSeg<=0) {
      clearInterval(cronoInterval); cronoRunning = false;
      document.getElementById('crono-display').classList.remove('crono-running');
      document.getElementById('crono-time').textContent = '00:00';
      document.getElementById('btn-pause').style.display = 'none';
      document.getElementById('btn-start').style.display = 'inline-flex';
      document.getElementById('btn-start').textContent = 'Concluído';
      document.getElementById('btn-start').style.opacity = '.6';
      document.getElementById('btn-start').onclick = null;
      showToast('⏱ Tempo! Calcule o resultado.');
    }
  }, 1000);
}
function pauseCrono() {
  clearInterval(cronoInterval); cronoRunning = false;
  document.getElementById('crono-display').classList.remove('crono-running');
  document.getElementById('btn-pause').style.display = 'none';
  document.getElementById('btn-start').style.display = 'inline-flex';
  document.getElementById('btn-start').innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-play"/></svg> Continuar';
}
function resetCrono() {
  clearInterval(cronoInterval); cronoRunning = false; cronoSeg = 60;
  updateCronoDisplay();
  document.getElementById('crono-display').classList.remove('crono-running');
  document.getElementById('btn-start').style.display = 'inline-flex';
  document.getElementById('btn-start').innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-play"/></svg> Iniciar';
  document.getElementById('btn-start').onclick = startCrono;
  document.getElementById('btn-start').style.opacity = '1';
  document.getElementById('btn-pause').style.display = 'none';
}

// ==================== CONTADORES ====================
function ajustar(campo, delta) {
  if (campo==='l') { contLidas=Math.max(0,contLidas+delta); document.getElementById('cnt-lidas').textContent=contLidas; }
  else { contErros=Math.max(0,contErros+delta); document.getElementById('cnt-erros').textContent=contErros; }
  document.getElementById('cnt-pcm').textContent = Math.max(0,contLidas-contErros);
}

// ==================== CALCULAR ====================
function calcularResultado() {
  const serie = document.getElementById('r-serie').value;
  const idade = document.getElementById('r-idade').value;
  const lidas = contLidas, erros = contErros;
  const pcm = Math.max(0, lidas-erros);
  const precisao = lidas>0 ? Math.round((pcm/lidas)*100) : 0;
  const bk = BENCHMARKS[serie||BENCH_IDADE[idade]||'3ano'];
  const bnccKey = serie || BENCH_IDADE[idade] || '3ano';
  const bnccData = BNCC[bnccKey];

  var modoAtivo = (dislexiaOn ? ' [Modo Dislexia]' : '') + (tdahOn ? ' [Modo TDAH]' : '');

  // Perfil de leitor (CAEd/CNCA)
  var perfilLeitor;
  if (pcm < 20) {
    perfilLeitor = 'Pré-Leitor';
  } else if (pcm <= bk.abaixo[1]) {
    perfilLeitor = 'Leitor Iniciante';
  } else if (pcm <= bk.adequado[1]) {
    perfilLeitor = 'Leitor em Desenvolvimento';
  } else {
    perfilLeitor = 'Leitor Fluente';
  }

  // Recomendação por perfil
  var recomendacao;
  if (perfilLeitor === 'Pré-Leitor') {
    recomendacao = 'Intervenção intensiva: método fônico estruturado, consciência fonológica nível silábico e fonêmico, leitura de palavras canônicas (CV). Avaliar CONFIAS e RAN. Investigar dislexia se sem resposta após 3 meses.';
  } else if (perfilLeitor === 'Leitor Iniciante') {
    recomendacao = 'Intervenção dirigida: leitura repetida com textos calibrados, trabalho com padrões ortográficos não canônicos, fluência de palavras isoladas. Fortalecer automatização grafema-fonema.';
  } else if (perfilLeitor === 'Leitor em Desenvolvimento') {
    recomendacao = 'Estimulação progressiva: textos em nível instrucional com prosódia, ampliar vocabulário visual, introduzir estratégias de compreensão. Monitorar precisão ≥'+bk.precisaoMin+'%.';
  } else {
    recomendacao = 'Manutenção e expansão: textos independentes com maior complexidade, foco em compreensão leitora, inferência e leitura crítica. Ampliar gêneros textuais conforme BNCC.';
  }

  var nivel, interp;
  if (pcm<=bk.abaixo[1]) {
    nivel='abaixo';
    interp='PCM de '+pcm+' — Perfil: <strong>'+perfilLeitor+'</strong>'+modoAtivo+'<br>Referência '+bk.serie+': adequado '+bk.label+' | fluente '+bk.fluente+'<br>Precisão: '+precisao+'% (mínimo esperado: '+bk.precisaoMin+'%)<br><br><strong>Recomendação:</strong> '+recomendacao;
  } else if (pcm<=bk.adequado[1]) {
    nivel='adequado';
    interp='PCM de '+pcm+' — Perfil: <strong>'+perfilLeitor+'</strong>'+modoAtivo+'<br>Referência '+bk.serie+': adequado '+bk.label+' | fluente '+bk.fluente+'<br>Precisão: '+precisao+'% (mínimo esperado: '+bk.precisaoMin+'%)<br><br><strong>Recomendação:</strong> '+recomendacao;
  } else {
    nivel='acima';
    interp='PCM de '+pcm+' — Perfil: <strong>'+perfilLeitor+'</strong>'+modoAtivo+'<br>Referência '+bk.serie+': '+bk.fluente+'<br>Precisão: '+precisao+'%<br><br><strong>Recomendação:</strong> '+recomendacao;
  }

  // Exibir perfil no painel
  var elPerfil = document.getElementById('res-perfil-leitor');
  if (elPerfil) {
    var cores = {'Pré-Leitor':'#EF4444','Leitor Iniciante':'#F59E0B','Leitor em Desenvolvimento':'#3B82F6','Leitor Fluente':'#22C55E'};
    elPerfil.innerHTML = '<span style="background:'+cores[perfilLeitor]+';color:white;padding:4px 14px;border-radius:20px;font-weight:700;font-size:.85rem">'+perfilLeitor+'</span>';
  }

  document.getElementById('resultado-panel').style.display = 'block';
  document.getElementById('btn-calcular-wrap').style.display = 'none';
  document.getElementById('res-pcm-val').textContent = pcm;
  document.getElementById('res-lidas').textContent = lidas;
  document.getElementById('res-erros').textContent = erros;
  document.getElementById('res-precisao').textContent = precisao+'%';
  document.getElementById('res-interp').innerHTML = interp;

  const pill = document.getElementById('res-nivel-pill');
  pill.textContent = nivel==='abaixo'?'Abaixo do esperado':nivel==='adequado'?'Nível adequado':'Acima do esperado';
  pill.className = 'nivel-pill '+nivel;

  const maxBar = bk.acima[0]+Math.round(bk.acima[0]*.4);
  const pctAb = (bk.abaixo[1]/maxBar)*100;
  const pctAd = ((bk.adequado[1]-bk.adequado[0])/maxBar)*100;
  document.getElementById('zone-ab').style.width = pctAb+'%';
  document.getElementById('zone-adeq').style.left = pctAb+'%';
  document.getElementById('zone-adeq').style.width = pctAd+'%';
  document.getElementById('zone-ac').style.width = (100-pctAb-pctAd)+'%';
  document.getElementById('bench-ind').style.left = Math.min(98,Math.max(2,(pcm/maxBar)*100))+'%';
  document.getElementById('bench-min').textContent = '0 PCM';
  document.getElementById('bench-max').textContent = maxBar+'+ PCM';
  document.getElementById('bench-ref-title').textContent = `Referência: ${bk.serie} (${bk.label} PCM adequado)`;

  // BNCC no resultado
  if (bnccData) {
    document.getElementById('res-bncc-habs').innerHTML = bnccData.habilidades.map(h =>
      `<div class="bncc-hab" title="${h.desc}">${h.cod}</div>`).join('');
    document.getElementById('res-bncc-obs').textContent = bnccData.obs;
  }

  document.getElementById('resultado-panel').scrollIntoView({behavior:'smooth'});
}

// ==================== SALVAR ====================
function salvarRegistro() {
  const nome = document.getElementById('r-nome').value.trim();
  if (!nome) { showToast('Informe o nome!'); return; }
  const serie = document.getElementById('r-serie').value;
  const idade = document.getElementById('r-idade').value;
  if (!serie && !idade) { showToast('Informe a série ou idade!'); return; }
  const pcm = Math.max(0, contLidas-contErros);
  const precisao = contLidas>0 ? Math.round((pcm/contLidas)*100) : 0;
  const bk = BENCHMARKS[serie||BENCH_IDADE[idade]||'3ano'];
  const nivel = pcm<=bk.abaixo[1]?'abaixo':pcm<=bk.adequado[1]?'adequado':'acima';
  const reg = {
    id: Date.now(), nome, idade, serie,
    data: document.getElementById('r-data').value || new Date().toISOString().split('T')[0],
    tipo: document.getElementById('r-tipo').value,
    textoId: textoSel?.id||null, textoTitulo: textoSel?.titulo||null,
    textoBncc: textoSel?.bncc||[],
    lidas: contLidas, erros: contErros, errosIdx: [...palavrasErro],
    pcm, precisao, nivel,
    obs: document.getElementById('r-obs').value,
    encam: document.getElementById('r-encam').value,
    perfilObs: document.getElementById('r-perfil-obs') ? document.getElementById('r-perfil-obs').value : '',
    tiposErro: {
      substituicao: document.getElementById('erro-subst') ? document.getElementById('erro-subst').checked : false,
      omissao: document.getElementById('erro-omiss') ? document.getElementById('erro-omiss').checked : false,
      hesitacao: document.getElementById('erro-hesit') ? document.getElementById('erro-hesit').checked : false,
      repeticao: document.getElementById('erro-repet') ? document.getElementById('erro-repet').checked : false,
      inversao: document.getElementById('erro-inver') ? document.getElementById('erro-inver').checked : false,
      silabacao: document.getElementById('erro-sil') ? document.getElementById('erro-sil').checked : false,
    },
    modosDislexiaTDAH: (window.dislexiaOn ? 'Dislexia ' : '') + (window.tdahOn ? 'TDAH' : ''),
    perfilLeitor: typeof perfilLeitor !== 'undefined' ? perfilLeitor : '',
    recomendacao: typeof recomendacao !== 'undefined' ? recomendacao : '',
    criadoEm: new Date().toISOString()
  };
  db.registros.unshift(reg);
  saveDB();
  atualizarDatalist();
  showToast('Avaliação salva!');
  limparForm();
}

function limparForm() {
  ['r-nome','r-obs','r-encam'].forEach(id => document.getElementById(id).value='');
  ['r-idade','r-serie'].forEach(id => document.getElementById(id).value='');
  contLidas=0; contErros=0; palavrasErro.clear();
  ['cnt-lidas','cnt-erros','cnt-pcm'].forEach(id => document.getElementById(id).textContent='0');
  resetCrono();
  document.getElementById('resultado-panel').style.display='none';
  document.getElementById('btn-calcular-wrap').style.display='block';
  document.getElementById('bncc-preview-reg').style.display='none';
  textoSel=null;
  document.getElementById('textoSelecionadoDisplay').style.display='none';
  document.getElementById('textoSeletorInline').style.display='block';
  renderTextosInline(filtroAtual);
}

// ==================== PDF ====================
function exportarPDF() {
  var nome = (document.getElementById('r-nome')||{}).value||'Paciente';
  var data = (document.getElementById('r-data')||{}).value||new Date().toISOString().split('T')[0];
  var serie = (document.getElementById('r-serie')||{}).value||'';
  var bk = BENCHMARKS[serie||'3ano'];

  // Preencher campos do PDF
  var elData = document.getElementById('pdf-data-print');
  if (elData) elData.textContent = new Date(data+'T12:00:00').toLocaleDateString('pt-BR');

  // Adicionar bloco de perfil clínico no PDF se não existir
  var pdfExtra = document.getElementById('pdf-bloco-extra');
  if (!pdfExtra) {
    pdfExtra = document.createElement('div');
    pdfExtra.id = 'pdf-bloco-extra';
    pdfExtra.style.cssText = 'margin-top:16px;padding:12px;border:1.5px solid var(--color-border-medium);border-radius:10px;font-size:.82rem;line-height:1.7;display:none';
    var panel = document.getElementById('resultado-panel');
    if (panel) panel.appendChild(pdfExtra);
  }

  // Coletar dados atuais
  var pcmVal = (document.getElementById('res-pcm-val')||{}).textContent||'—';
  var precisaoVal = (document.getElementById('res-precisao')||{}).textContent||'—';
  var nivelPill = (document.getElementById('res-nivel-pill')||{}).textContent||'—';
  var perfilEl = document.getElementById('res-perfil-leitor');
  var perfilTxt = perfilEl ? perfilEl.textContent : '';
  var interpTxt = (document.getElementById('res-interp')||{}).innerHTML||'';

  // Tipos de erro marcados
  var erroNomes = {
    'erro-subst':'Substituição','erro-omiss':'Omissão',
    'erro-hesit':'Hesitação','erro-repet':'Repetição',
    'erro-inver':'Inversão','erro-sil':'Silabação'
  };
  var errosMarcados = [];
  for (var id in erroNomes) {
    var el = document.getElementById(id);
    if (el && el.checked) errosMarcados.push(erroNomes[id]);
  }
  var perfilObs = (document.getElementById('r-perfil-obs')||{}).value||'';
  var modos = (window.dislexiaOn ? 'Modo Dislexia ativo  ' : '') + (window.tdahOn ? 'Modo TDAH ativo' : '');

  // Montar bloco extra para impressão
  var html = '<div style="font-weight:700;font-size:.88rem;color:color-mix(in srgb, #374151 var(--ink-mix), var(--color-text-primary));margin-bottom:8px;border-bottom:1px solid var(--color-border-medium);padding-bottom:6px">Relatório Clínico — FluenteMente</div>';
  html += '<table style="width:100%;border-collapse:collapse;font-size:.8rem">';
  html += '<tr><td style="padding:3px 8px;color:var(--color-text-secondary);width:40%">Paciente</td><td style="padding:3px 8px;font-weight:600">'+nome+'</td></tr>';
  html += '<tr><td style="padding:3px 8px;color:var(--color-text-secondary)">Data</td><td style="padding:3px 8px;font-weight:600">'+new Date(data+'T12:00:00').toLocaleDateString('pt-BR')+'</td></tr>';
  html += '<tr><td style="padding:3px 8px;color:var(--color-text-secondary)">Ano escolar</td><td style="padding:3px 8px;font-weight:600">'+(bk?bk.serie:'—')+'</td></tr>';
  html += '<tr><td style="padding:3px 8px;color:var(--color-text-secondary)">PCM</td><td style="padding:3px 8px;font-weight:700;color:color-mix(in srgb, #1D4ED8 var(--ink-mix), var(--color-text-primary))">'+pcmVal+'</td></tr>';
  html += '<tr><td style="padding:3px 8px;color:var(--color-text-secondary)">Perfil de Leitor</td><td style="padding:3px 8px;font-weight:700">'+perfilTxt+'</td></tr>';
  if (bk) html += '<tr><td style="padding:3px 8px;color:var(--color-text-secondary)">Referência ('+bk.serie+')</td><td style="padding:3px 8px">Adequado: '+bk.label+' | Fluente: '+bk.fluente+'</td></tr>';
  html += '<tr><td style="padding:3px 8px;color:var(--color-text-secondary)">Precisão</td><td style="padding:3px 8px">'+precisaoVal+' (mínimo esperado: '+(bk?bk.precisaoMin+'%':'—')+')</td></tr>';
  if (perfilObs) html += '<tr><td style="padding:3px 8px;color:var(--color-text-secondary)">Perfil observado</td><td style="padding:3px 8px">'+perfilObs+'</td></tr>';
  if (errosMarcados.length) html += '<tr><td style="padding:3px 8px;color:var(--color-text-secondary)">Tipos de erro</td><td style="padding:3px 8px">'+errosMarcados.join(' · ')+'</td></tr>';
  if (modos) html += '<tr><td style="padding:3px 8px;color:var(--color-text-secondary)">Modo de avaliação</td><td style="padding:3px 8px">'+modos+'</td></tr>';
  html += '</table>';
  if (interpTxt) html += '<div style="margin-top:10px;padding:8px;background:var(--color-surface);border-radius:6px;font-size:.78rem">'+interpTxt+'</div>';
  pdfExtra.innerHTML = html;

  // Mostrar bloco apenas na impressão
  pdfExtra.style.display = 'block';
  document.title = 'Fluencia_'+nome.replace(/\s/g,'_')+'_'+data;
  window.print();
  setTimeout(function() {
    document.title = 'Fluência Leitora | FluenteMente';
    pdfExtra.style.display = 'none';
  }, 2000);
}

// ==================== HISTÓRICO ====================
function renderHist(filtro='') {
  const list = document.getElementById('hist-list');
  const regs = filtro ? db.registros.filter(r=>r.nome.toLowerCase().includes(filtro.toLowerCase())) : db.registros;
  if (!regs.length) { list.innerHTML='<div class="empty"><div class="empty-icon"><svg class="icon" aria-hidden="true"><use href="#i-checklist"/></svg></div><div class="empty-text">Nenhuma avaliação ainda.</div></div>'; return; }
  const cores={abaixo:'#c0392b',adequado:'#C49A3C',acima:'#4A7C59'};
  const bg={abaixo:'var(--red-light)',adequado:'var(--yellow-light)',acima:'var(--green-light)'};
  const lbl={abaixo:'Abaixo',adequado:'Adequado',acima:'Acima'};
  list.innerHTML = regs.map(r => {
    const dataFmt = new Date(r.data+'T12:00:00').toLocaleDateString('pt-BR');
    const serieLabel = r.serie ? BENCHMARKS[r.serie]?.serie : `${r.idade} anos`;
    return `<div class="reg-item" onclick="abrirModalHist(${r.id})">
      <div class="reg-circle" style="background:${cores[r.nivel]||'#888'}">${r.pcm}</div>
      <div class="reg-info">
        <div class="reg-nome">${r.nome}</div>
        <div class="reg-meta">${dataFmt} · ${serieLabel||''} · ${r.precisao}% precisão${r.textoTitulo?' · "'+r.textoTitulo+'"':''}</div>
      </div>
      <div class="reg-nivel" style="background:${bg[r.nivel]};color:${cores[r.nivel]}">${lbl[r.nivel]}</div>
    </div>`;
  }).join('');
}
function filtrarHist(v) { renderHist(v); }

function abrirModalHist(id) {
  const r = db.registros.find(x=>x.id===id);
  if (!r) return;
  modalHistId = id;
  const dataFmt = new Date(r.data+'T12:00:00').toLocaleDateString('pt-BR');
  const serieLabel = r.serie ? BENCHMARKS[r.serie]?.serie : `${r.idade} anos`;
  const cores={abaixo:'#c0392b',adequado:'#C49A3C',acima:'#4A7C59'};
  const nivelTxt={abaixo:'Abaixo',adequado:'Adequado',acima:'Acima'};
  document.getElementById('mh-titulo').textContent = r.nome;
  document.getElementById('mh-sub').textContent = `${dataFmt} · ${serieLabel}`;
  document.getElementById('mh-body').innerHTML = `
    <div style="background:${cores[r.nivel]};border-radius:11px;padding:14px;text-align:center;color:white;margin-bottom:12px">
      <div style="font-family:var(--font-family-base);font-size:2.8rem;font-weight:300;line-height:1">${r.pcm}</div>
      <div style="font-size:.65rem;opacity:.85;text-transform:uppercase;letter-spacing:.12em">PCM · ${nivelTxt[r.nivel]} do esperado</div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:9px;margin-bottom:12px;text-align:center">
      <div><div style="font-family:var(--font-family-base);font-size:1.7rem;color:var(--terracota-dark)">${r.lidas}</div><div style="font-size:.63rem;color:var(--text-light);text-transform:uppercase">Lidas</div></div>
      <div><div style="font-family:var(--font-family-base);font-size:1.7rem;color:color-mix(in srgb, #c0392b var(--ink-mix), var(--color-text-primary))">${r.erros}</div><div style="font-size:.63rem;color:var(--text-light);text-transform:uppercase">Erros</div></div>
      <div><div style="font-family:var(--font-family-base);font-size:1.7rem;color:var(--terracota-dark)">${r.precisao}%</div><div style="font-size:.63rem;color:var(--text-light);text-transform:uppercase">Precisão</div></div>
    </div>
    ${r.textoTitulo?`<div style="font-size:.79rem;color:var(--text-mid);margin-bottom:7px"><strong>Texto:</strong> ${r.textoTitulo}</div>`:''}
    ${r.textoBncc?.length?`<div class="bncc-tags" style="margin-bottom:8px">${r.textoBncc.map(c=>`<div class="bncc-tag">${c}</div>`).join('')}</div>`:''}
    ${r.obs?`<div style="font-size:.79rem;color:var(--text-mid);margin-bottom:7px"><strong>Obs:</strong> ${r.obs}</div>`:''}
    ${r.encam?`<div style="font-size:.79rem;color:var(--text-mid)"><strong>Encam.:</strong> ${r.encam}</div>`:''}`;
  document.getElementById('modal-hist').classList.add('open');
}
function fecharModalHist(e) { if (e.target===document.getElementById('modal-hist')) document.getElementById('modal-hist').classList.remove('open'); }
function deletarReg() {
  if (!modalHistId||!confirm('Excluir esta avaliação?')) return;
  db.registros = db.registros.filter(r=>r.id!==modalHistId);
  saveDB();
  document.getElementById('modal-hist').classList.remove('open');
  renderHist(); renderPainel();
  showToast('Excluído.');
}

// ==================== PAINEL ====================
function renderPainel() {
  const regs = db.registros;
  const pacs = [...new Set(regs.map(r=>r.nome))];
  const media = regs.length ? Math.round(regs.reduce((a,b)=>a+b.pcm,0)/regs.length) : null;
  document.getElementById('st-total').textContent = regs.length;
  document.getElementById('st-pac').textContent = pacs.length;
  document.getElementById('st-media').textContent = media!==null?media:'—';
  const ultimas = [...regs].reverse().slice(-10);
  const cores={abaixo:'#fbc4b5',adequado:'#ffe4a0',acima:'#b8e6c9'};
  const barsEl = document.getElementById('dash-bars');
  if (!ultimas.length) { barsEl.innerHTML='<div class="empty" style="width:100%;padding:8px"><div class="empty-text" style="font-size:.74rem">Sem dados</div></div>'; }
  else {
    const maxPcm = Math.max(...ultimas.map(r=>r.pcm),1);
    barsEl.innerHTML = ultimas.map(r => {
      const h = Math.max(5,(r.pcm/(maxPcm*1.15))*78);
      return `<div class="bar-item"><div class="bar-val">${r.pcm}</div><div class="bar-fill" style="height:${h}px;background:${cores[r.nivel]||'#ddd'}"></div><div class="bar-lbl">${r.nome.split(' ')[0].slice(0,5)}</div></div>`;
    }).join('');
  }
  const dist={abaixo:0,adequado:0,acima:0};
  regs.forEach(r=>{ if(dist[r.nivel]!==undefined) dist[r.nivel]++; });
  const tot = regs.length||1;
  const coresD={abaixo:'#c0392b',adequado:'#C49A3C',acima:'#4A7C59'};
  const lblD={abaixo:'Abaixo',adequado:'Adequado',acima:'Acima'};
  document.getElementById('dist-niveis').innerHTML = Object.entries(dist).map(([k,v])=>
    `<div style="display:flex;align-items:center;gap:9px;margin-bottom:9px">
      <div style="font-size:.74rem;width:74px;color:var(--text-mid)">${lblD[k]}</div>
      <div style="flex:1;height:9px;background:var(--beige-dark);border-radius:5px;overflow:hidden"><div style="height:100%;width:${v/tot*100}%;background:${coresD[k]};border-radius:5px"></div></div>
      <div style="font-size:.74rem;font-weight:600;color:${coresD[k]};width:20px;text-align:right">${v}</div>
    </div>`).join('');
  const contPac={}, pcmPac={};
  regs.forEach(r=>{ contPac[r.nome]=(contPac[r.nome]||0)+1; if(!pcmPac[r.nome]) pcmPac[r.nome]=[]; pcmPac[r.nome].push(r.pcm); });
  const topPac = Object.entries(contPac).sort((a,b)=>b[1]-a[1]).slice(0,6);
  document.getElementById('lista-pac-painel').innerHTML = !topPac.length
    ? '<div style="color:var(--text-light);font-size:.83rem;text-align:center;padding:9px">Sem dados</div>'
    : topPac.map(([n,cnt])=>{
      const m = Math.round(pcmPac[n].reduce((a,b)=>a+b,0)/pcmPac[n].length);
      return `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--beige-dark)">
        <span style="font-size:.85rem;color:var(--text-dark)">${n}</span>
        <div style="text-align:right"><div style="font-size:.74rem;font-weight:600;color:var(--terracota)">${m} PCM médio</div><div style="font-size:.63rem;color:var(--text-light)">${cnt} avaliação${cnt>1?'ões':''}</div></div>
      </div>`;}).join('');
}

// ==================== BNCC TABLE ====================
function renderBnccTable() {
  document.getElementById('bncc-table-main').innerHTML =
    `<thead><tr><th>Código</th><th>Habilidade</th><th>Série</th></tr></thead><tbody>` +
    Object.values(BNCC).flatMap(b =>
      b.habilidades.map(h =>
        `<tr><td><strong style="color:var(--bncc-blue)">${h.cod}</strong></td><td>${h.desc}</td><td style="white-space:nowrap">${b.serie}</td></tr>`
      )
    ).join('') + '</tbody>';
}

function renderGenerosList() {
  const generos = [
    { campo:'Campo da vida cotidiana', generos:'Conto, fábula, narrativa pessoal, texto do cotidiano', anos:'1º–3º' },
    { campo:'Campo das práticas de estudo e pesquisa', generos:'Texto expositivo, enciclopédico, científico adaptado', anos:'2º–7º' },
    { campo:'Campo artístico-literário', generos:'Conto literário, poema, crônica, texto dramático', anos:'1º–7º' },
    { campo:'Campo jornalístico-midiático', generos:'Notícia, reportagem, texto de divulgação científica', anos:'4º–7º' },
    { campo:'Campo da atuação na vida pública', generos:'Texto argumentativo-expositivo, carta, manifesto', anos:'6º–7º' },
  ];
  document.getElementById('generos-list').innerHTML = generos.map(g =>
    `<div style="padding:10px 0;border-bottom:1px solid var(--beige-dark)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px">
        <div style="font-size:.83rem;font-weight:500;color:var(--text-dark)">${g.campo}</div>
        <span class="chip-s chip-3">${g.anos}</span>
      </div>
      <div style="font-size:.77rem;color:var(--text-mid)">${g.generos}</div>
    </div>`).join('');
}

// ==================== BENCH TABLE ====================
function renderBenchTable() {
  document.getElementById('bench-tbody').innerHTML = Object.values(BENCHMARKS).map(b =>
    `<tr><td>${b.serie}</td><td><span class="nivel-badge nivel-ab">até ${b.abaixo[1]} PCM</span></td><td><span class="nivel-badge nivel-ad">${b.label} PCM</span></td><td><span class="nivel-badge nivel-ac">${b.acima[0]}+ PCM</span></td></tr>`
  ).join('');
}

// ==================== UTILS ====================
function saveDB() { localStorage.setItem('fluencia_bncc_v1', JSON.stringify(db)); }
function atualizarDatalist() {
  document.getElementById('lista-pacientes').innerHTML =
    [...new Set(db.registros.map(r=>r.nome))].map(n=>`<option value="${n}">`).join('');
}
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 2600);
}
function exportarJSON() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));
  a.download = `fluencia_bncc_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  showToast('JSON exportado!');
}

// ── MODO DISLEXIA ──────────────────────────────────
var dislexiaOn = false;

function toggleDislexia() {
  dislexiaOn = !dislexiaOn;
  var btn = document.getElementById('btn-dislexia');
  if (dislexiaOn) {
    document.body.classList.add('dislexia-on');
    if (btn) { btn.classList.add('on'); btn.innerHTML = '<svg class="icon" width="18" height="18" aria-hidden="true"><use href="#i-leitura"/></svg> Dislexia ON'; }
    // Ajustar benchmarks — foco em precisão, não velocidade
    dislexiaBenchmarkMode(true);
  } else {
    document.body.classList.remove('dislexia-on');
    if (btn) { btn.classList.remove('on'); btn.innerHTML = '<svg class="icon" width="18" height="18" aria-hidden="true"><use href="#i-leitura"/></svg> Dislexia'; }
    dislexiaBenchmarkMode(false);
  }
}

function dislexiaBenchmarkMode(on) {
  // No modo dislexia: reduz expectativa de PCM em 30-40%
  // e aumenta peso da precisão no relatório
  if (on) {
    for (var k in BENCHMARKS) {
      var bk = BENCHMARKS[k];
      bk._pcmOriginal = bk.pcmOriginal || {
        abaixo: bk.abaixo.slice(),
        adequado: bk.adequado.slice(),
        acima: bk.acima.slice(),
        label: bk.label,
        fluente: bk.fluente
      };
      // Reduzir expectativa de velocidade em 35%
      bk.abaixo = [0, Math.round(bk.abaixo[1] * 0.65)];
      bk.adequado = [Math.round(bk.adequado[0] * 0.65), Math.round(bk.adequado[1] * 0.65)];
      bk.acima = [Math.round(bk.acima[0] * 0.65), 999];
      bk.label = bk.label + ' (ajustado para dislexia)';
      bk.fluente = bk.fluente + ' (foco: precisão ≥' + bk.precisaoMin + '%)';
    }
  } else {
    // Restaurar valores originais
    for (var k in BENCHMARKS) {
      var bk = BENCHMARKS[k];
      if (bk._pcmOriginal) {
        bk.abaixo = bk._pcmOriginal.abaixo;
        bk.adequado = bk._pcmOriginal.adequado;
        bk.acima = bk._pcmOriginal.acima;
        bk.label = bk._pcmOriginal.label;
        bk.fluente = bk._pcmOriginal.fluente;
      }
    }
  }
}
// ───────────────────────────────────────────────────


// ── MODO TDAH ──────────────────────────────────────
var tdahOn = false;
var tdahBlocoTimer = null;
var tdahPausaTimer = null;
var tdahBlocoSeg = 0;
var tdahBlocoMax = 300; // 5 minutos em segundos
var tdahBloco = 1;
var tdahBlocoTotal = 3;
var tdahPausaSeg = 30;

function toggleTDAH() {
  tdahOn = !tdahOn;
  var btn = document.getElementById('btn-tdah');
  if (tdahOn) {
    document.body.classList.add('tdah-on');
    if (btn) { btn.classList.add('on'); btn.innerHTML = '<svg class="icon" width="18" height="18" aria-hidden="true"><use href="#i-raio"/></svg> TDAH ON'; }
    tdahIniciarBloco();
  } else {
    document.body.classList.remove('tdah-on');
    if (btn) { btn.classList.remove('on'); btn.innerHTML = '<svg class="icon" width="18" height="18" aria-hidden="true"><use href="#i-raio"/></svg> TDAH'; }
    tdahPararTimers();
  }
}

function tdahIniciarBloco() {
  tdahPararTimers();
  tdahBlocoSeg = 0;
  var info = document.getElementById('tdah-bloco-info');
  if (info) info.textContent = 'Bloco ' + tdahBloco + ' de ' + tdahBlocoTotal + ' · 5 min';
  tdahBlocoTimer = setInterval(function() {
    if (!tdahOn) { clearInterval(tdahBlocoTimer); return; }
    tdahBlocoSeg++;
    // Atualizar barra
    var pct = Math.round(tdahBlocoSeg / tdahBlocoMax * 100);
    var fill = document.getElementById('tdah-fill');
    if (fill) fill.style.width = pct + '%';
    // Atualizar tempo
    var resto = tdahBlocoMax - tdahBlocoSeg;
    var min = Math.floor(resto / 60);
    var seg = resto % 60;
    var info2 = document.getElementById('tdah-tempo-info');
    if (info2) info2.textContent = min + ':' + (seg < 10 ? '0' : '') + seg;
    // Fim do bloco
    if (tdahBlocoSeg >= tdahBlocoMax) {
      clearInterval(tdahBlocoTimer);
      tdahMostrarPausa();
    }
  }, 1000);
}

function tdahMostrarPausa() {
  var overlay = document.getElementById('tdah-pausa');
  if (overlay) overlay.classList.add('show');
  // Tocar som de parabéns
  tdahSomEstrela();
  // Mostrar estrela animada
  tdahMostrarEstrela();
  // Iniciar contagem regressiva da pausa
  var pausaSeg = tdahPausaSeg;
  var timerEl = document.getElementById('tdah-pausa-timer');
  tdahPausaTimer = setInterval(function() {
    pausaSeg--;
    if (timerEl) {
      var m = Math.floor(pausaSeg / 60);
      var s = pausaSeg % 60;
      timerEl.textContent = m + ':' + (s < 10 ? '0' : '') + s;
    }
    if (pausaSeg <= 0) {
      clearInterval(tdahPausaTimer);
      tdahContinuar();
    }
  }, 1000);
}

function tdahContinuar() {
  var overlay = document.getElementById('tdah-pausa');
  if (overlay) overlay.classList.remove('show');
  clearInterval(tdahPausaTimer);
  tdahBloco++;
  if (tdahBloco > tdahBlocoTotal) tdahBloco = 1;
  tdahIniciarBloco();
}

function tdahPararTimers() {
  clearInterval(tdahBlocoTimer);
  clearInterval(tdahPausaTimer);
}

function tdahMostrarEstrela() {
  var estrela = document.createElement('div');
  estrela.className = 'reforco-estrela';
  estrela.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-estrela"/></svg>';
  estrela.style.top = '40%';
  estrela.style.left = '45%';
  document.body.appendChild(estrela);
  setTimeout(function() { estrela.remove(); }, 1500);
}

function tdahSomEstrela() {
  try {
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    var notas = [523, 659, 784, 1047]; // Dó Mi Sol Dó — acorde positivo
    notas.forEach(function(freq, i) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.4);
      osc.start(ctx.currentTime + i * 0.12);
      osc.stop(ctx.currentTime + i * 0.12 + 0.4);
    });
  } catch(e) {}
}

// Reforço visual ao tocar em parágrafos do texto
document.addEventListener('click', function(e) {
  if (!tdahOn) return;
  var p = e.target.closest('p, .paragrafo-lido, span[data-p]');
  if (p && p.closest('.texto-corpo, .texto-interativo')) {
    p.classList.add('paragrafo-lido');
    setTimeout(function() { p.classList.add('concluido'); }, 600);
    // Micro-feedback sonoro
    try {
      var c2 = new (window.AudioContext || window.webkitAudioContext)();
      var o = c2.createOscillator();
      var g = c2.createGain();
      o.connect(g); g.connect(c2.destination);
      o.frequency.value = 880; o.type = 'sine';
      g.gain.setValueAtTime(0.08, c2.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, c2.currentTime + 0.2);
      o.start(c2.currentTime); o.stop(c2.currentTime + 0.2);
    } catch(e) {}
  }
});
// ───────────────────────────────────────────────────
