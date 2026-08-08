var BANCO={
 nomeacao:{
  1:[
   {p:'Qual é o CACHORRO?',campo:'animais',cor:'#DCFCE7',ops:[{e:'🐶',l:'Cachorro',ok:1},{e:'🐱',l:'Gato',ok:0},{e:'🐟',l:'Peixe',ok:0},{e:'🐦',l:'Pássaro',ok:0}]},
   {p:'Qual é a MAÇÃ?',campo:'alimentos',cor:'#FEF3C7',ops:[{e:'🍎',l:'Maçã',ok:1},{e:'🍌',l:'Banana',ok:0},{e:'🍇',l:'Uva',ok:0},{e:'🍊',l:'Laranja',ok:0}]},
   {p:'Qual é o OLHO?',campo:'corpo',cor:'#DBEAFE',ops:[{e:'👁️',l:'Olho',ok:1},{e:'👂',l:'Orelha',ok:0},{e:'👄',l:'Boca',ok:0},{e:'👃',l:'Nariz',ok:0}]},
   {p:'Qual é o SOL?',campo:'ambiente',cor:'#FEF3C7',ops:[{e:'☀️',l:'Sol',ok:1},{e:'🌙',l:'Lua',ok:0},{e:'⭐',l:'Estrela',ok:0},{e:'☁️',l:'Nuvem',ok:0}]},
   {p:'Qual é o LIVRO?',campo:'objetos',cor:'#F5F3FF',ops:[{e:'📚',l:'Livro',ok:1},{e:'✏️',l:'Lápis',ok:0},{e:'📏',l:'Régua',ok:0},{e:'🎒',l:'Mochila',ok:0}]},
   {p:'Qual é FELIZ?',campo:'emocoes',cor:'#ECFDF5',ops:[{e:'😊',l:'Feliz',ok:1},{e:'😢',l:'Triste',ok:0},{e:'😡',l:'Bravo',ok:0},{e:'😨',l:'Com medo',ok:0}]},
  ],
  2:[
   {p:'Qual é o LEÃO?',campo:'animais',cor:'#DCFCE7',ops:[{e:'🦁',l:'Leão',ok:1},{e:'🐯',l:'Tigre',ok:0},{e:'🐻',l:'Urso',ok:0},{e:'🦊',l:'Raposa',ok:0}]},
   {p:'Qual é o MORANGO?',campo:'alimentos',cor:'#FEF3C7',ops:[{e:'🍓',l:'Morango',ok:1},{e:'🍒',l:'Cereja',ok:0},{e:'🍎',l:'Maçã',ok:0},{e:'🍇',l:'Uva',ok:0}]},
   {p:'Qual é a TEMPESTADE?',campo:'ambiente',cor:'#FEF3C7',ops:[{e:'⛈️',l:'Tempestade',ok:1},{e:'🌈',l:'Arco-íris',ok:0},{e:'❄️',l:'Neve',ok:0},{e:'🌊',l:'Onda',ok:0}]},
   {p:'Qual é SURPRESO?',campo:'emocoes',cor:'#ECFDF5',ops:[{e:'😲',l:'Surpreso',ok:1},{e:'😴',l:'Sonolento',ok:0},{e:'🤔',l:'Pensativo',ok:0},{e:'😏',l:'Irônico',ok:0}]},
  ],
  3:[
   {p:'Qual é o ELEFANTE?',campo:'animais',cor:'#DCFCE7',ops:[{e:'🐘',l:'Elefante',ok:1},{e:'🦏',l:'Rinoceronte',ok:0},{e:'🦛',l:'Hipopótamo',ok:0},{e:'🐪',l:'Camelo',ok:0}]},
   {p:'Qual representa o PULMÃO?',campo:'corpo',cor:'#DBEAFE',ops:[{e:'🫁',l:'Pulmão',ok:1},{e:'🫀',l:'Coração',ok:0},{e:'🧠',l:'Cérebro',ok:0},{e:'🦴',l:'Osso',ok:0}]},
   {p:'Qual é o VULCÃO?',campo:'ambiente',cor:'#FEF3C7',ops:[{e:'🌋',l:'Vulcão',ok:1},{e:'⛰️',l:'Montanha',ok:0},{e:'🏔️',l:'Pico nevado',ok:0},{e:'🗻',l:'Monte Fuji',ok:0}]},
   {p:'Qual é MELANCOLIA?',campo:'emocoes',cor:'#ECFDF5',ops:[{e:'😔',l:'Melancólico',ok:1},{e:'😢',l:'Choroso',ok:0},{e:'😭',l:'Desesperado',ok:0},{e:'😞',l:'Decepcionado',ok:0}]},
  ],
  4:[
   {p:'Qual é o TUBARÃO?',campo:'animais',cor:'#DCFCE7',ops:[{e:'🦈',l:'Tubarão',ok:1},{e:'🐬',l:'Golfinho',ok:0},{e:'🐋',l:'Baleia',ok:0},{e:'🦑',l:'Lula',ok:0}]},
   {p:'Qual é o BRÓCOLIS?',campo:'alimentos',cor:'#FEF3C7',ops:[{e:'🥦',l:'Brócolis',ok:1},{e:'🥬',l:'Alface',ok:0},{e:'🥒',l:'Pepino',ok:0},{e:'🫑',l:'Pimentão',ok:0}]},
   {p:'Qual é o TORNADO?',campo:'ambiente',cor:'#FEF3C7',ops:[{e:'🌪️',l:'Tornado',ok:1},{e:'🌊',l:'Tsunami',ok:0},{e:'⛈️',l:'Tempestade',ok:0},{e:'🌬️',l:'Vento',ok:0}]},
   {p:'Qual é MELANCOLIA?',campo:'emocoes',cor:'#ECFDF5',ops:[{e:'😔',l:'Melancólico',ok:1},{e:'😢',l:'Choroso',ok:0},{e:'😡',l:'Irritado',ok:0},{e:'😞',l:'Decepcionado',ok:0}]},
  ],
  5:[
   {p:'Qual representa o SISTEMA NERVOSO?',campo:'corpo',cor:'#DBEAFE',ops:[{e:'🧠',l:'Cérebro',ok:1},{e:'🫀',l:'Coração',ok:0},{e:'🫁',l:'Pulmão',ok:0},{e:'🦴',l:'Osso',ok:0}]},
   {p:'Qual é a AURORA BOREAL?',campo:'ambiente',cor:'#FEF3C7',ops:[{e:'🌌',l:'Aurora/Galáxia',ok:1},{e:'🌈',l:'Arco-íris',ok:0},{e:'✨',l:'Faíscas',ok:0},{e:'🌠',l:'Estrela cadente',ok:0}]},
   {p:'Qual é o COMPASSO?',campo:'objetos',cor:'#F5F3FF',ops:[{e:'📐',l:'Esquadro',ok:0},{e:'📏',l:'Régua',ok:0},{e:'🔭',l:'Telescópio',ok:0},{e:'🔬',l:'Microscópio',ok:0}],obs:'Compasso não tem emoji — explorar vocabulário expressivo'},
   {p:'Qual é NOSTALGIA?',campo:'emocoes',cor:'#ECFDF5',ops:[{e:'😌',l:'Nostálgico',ok:1},{e:'😔',l:'Triste',ok:0},{e:'🥲',l:'Saudoso',ok:0},{e:'😢',l:'Choroso',ok:0}]},
  ],
 },
 categorizacao:{
  1:[
   {p:'Qual NÃO é um animal?',campo:'animais',cor:'#FEF9C3',ops:[{e:'🐶',l:'Cachorro',ok:0},{e:'🐱',l:'Gato',ok:0},{e:'🌸',l:'Flor',ok:1},{e:'🐟',l:'Peixe',ok:0}]},
   {p:'Qual NÃO é fruta?',campo:'alimentos',cor:'#FEF9C3',ops:[{e:'🍎',l:'Maçã',ok:0},{e:'🥕',l:'Cenoura',ok:1},{e:'🍌',l:'Banana',ok:0},{e:'🍇',l:'Uva',ok:0}]},
   {p:'Qual NÃO é parte do rosto?',campo:'corpo',cor:'#FEF9C3',ops:[{e:'👁️',l:'Olho',ok:0},{e:'👄',l:'Boca',ok:0},{e:'🦶',l:'Pé',ok:1},{e:'👃',l:'Nariz',ok:0}]},
   {p:'Qual NÃO é objeto escolar?',campo:'objetos',cor:'#FEF9C3',ops:[{e:'✏️',l:'Lápis',ok:0},{e:'📚',l:'Livro',ok:0},{e:'🍕',l:'Pizza',ok:1},{e:'📏',l:'Régua',ok:0}]},
  ],
  2:[
   {p:'Qual NÃO é inseto?',campo:'animais',cor:'#FEF9C3',ops:[{e:'🐛',l:'Lagarta',ok:0},{e:'🐝',l:'Abelha',ok:0},{e:'🐸',l:'Sapo',ok:1},{e:'🦋',l:'Borboleta',ok:0}]},
   {p:'Qual NÃO é vegetal?',campo:'alimentos',cor:'#FEF9C3',ops:[{e:'🥕',l:'Cenoura',ok:0},{e:'🥦',l:'Brócolis',ok:0},{e:'🍌',l:'Banana',ok:1},{e:'🥬',l:'Alface',ok:0}]},
   {p:'Qual NÃO é emoção positiva?',campo:'emocoes',cor:'#FEF9C3',ops:[{e:'😊',l:'Feliz',ok:0},{e:'🥳',l:'Animado',ok:0},{e:'😢',l:'Triste',ok:1},{e:'😍',l:'Apaixonado',ok:0}]},
   {p:'Qual NÃO é fenômeno natural?',campo:'ambiente',cor:'#FEF9C3',ops:[{e:'🌧️',l:'Chuva',ok:0},{e:'⛈️',l:'Tempestade',ok:0},{e:'🏠',l:'Casa',ok:1},{e:'🌈',l:'Arco-íris',ok:0}]},
  ],
  3:[
   {p:'Qual NÃO é mamífero?',campo:'animais',cor:'#FEF9C3',ops:[{e:'🐬',l:'Golfinho',ok:0},{e:'🦁',l:'Leão',ok:0},{e:'🐊',l:'Crocodilo',ok:1},{e:'🐻',l:'Urso',ok:0}]},
   {p:'Qual NÃO é órgão interno?',campo:'corpo',cor:'#FEF9C3',ops:[{e:'🫀',l:'Coração',ok:0},{e:'🫁',l:'Pulmão',ok:0},{e:'💪',l:'Músculo',ok:1},{e:'🧠',l:'Cérebro',ok:0}]},
   {p:'Qual NÃO é instrumento musical?',campo:'objetos',cor:'#FEF9C3',ops:[{e:'🎸',l:'Guitarra',ok:0},{e:'🥁',l:'Bateria',ok:0},{e:'🎨',l:'Paleta',ok:1},{e:'🎹',l:'Piano',ok:0}]},
   {p:'Qual NÃO é proteína?',campo:'alimentos',cor:'#FEF9C3',ops:[{e:'🥩',l:'Carne',ok:0},{e:'🥚',l:'Ovo',ok:0},{e:'🍞',l:'Pão',ok:1},{e:'🐟',l:'Peixe',ok:0}]},
  ],
  4:[
   {p:'Qual NÃO é réptil?',campo:'animais',cor:'#FEF9C3',ops:[{e:'🐊',l:'Crocodilo',ok:0},{e:'🦎',l:'Lagarto',ok:0},{e:'🐸',l:'Sapo',ok:1},{e:'🐢',l:'Tartaruga',ok:0}]},
   {p:'Qual NÃO é sentido humano?',campo:'corpo',cor:'#FEF9C3',ops:[{e:'👁️',l:'Visão',ok:0},{e:'👂',l:'Audição',ok:0},{e:'🧠',l:'Pensamento',ok:1},{e:'👃',l:'Olfato',ok:0}]},
   {p:'Qual NÃO é fonte renovável?',campo:'ambiente',cor:'#FEF9C3',ops:[{e:'☀️',l:'Solar',ok:0},{e:'💨',l:'Eólica',ok:0},{e:'🛢️',l:'Petróleo',ok:1},{e:'🌊',l:'Hidráulica',ok:0}]},
   {p:'Qual NÃO é condimento?',campo:'alimentos',cor:'#FEF9C3',ops:[{e:'🧄',l:'Alho',ok:0},{e:'🌶️',l:'Pimenta',ok:0},{e:'🥑',l:'Abacate',ok:1},{e:'🧅',l:'Cebola',ok:0}]},
  ],
  5:[
   {p:'Qual NÃO é invertebrado?',campo:'animais',cor:'#FEF9C3',ops:[{e:'🦑',l:'Lula',ok:0},{e:'🦀',l:'Caranguejo',ok:0},{e:'🐬',l:'Golfinho',ok:1},{e:'🪱',l:'Minhoca',ok:0}]},
   {p:'Qual NÃO é sistema do corpo?',campo:'corpo',cor:'#FEF9C3',ops:[{e:'🫀',l:'Circulatório',ok:0},{e:'🧠',l:'Nervoso',ok:0},{e:'🌡️',l:'Temperatura',ok:1},{e:'🫁',l:'Respiratório',ok:0}]},
   {p:'Qual NÃO é bioma brasileiro?',campo:'ambiente',cor:'#FEF9C3',ops:[{e:'🌳',l:'Amazônia',ok:0},{e:'🌵',l:'Caatinga',ok:0},{e:'🏔️',l:'Andes',ok:1},{e:'🌾',l:'Cerrado',ok:0}]},
   {p:'Qual NÃO é macronutriente?',campo:'alimentos',cor:'#FEF9C3',ops:[{e:'🥩',l:'Proteína',ok:0},{e:'🍞',l:'Carboidrato',ok:0},{e:'🧂',l:'Mineral',ok:1},{e:'🫚',l:'Gordura',ok:0}]},
  ],
 },
 antonimo:{
  1:[
   {p:'OPOSTO de GRANDE:',campo:'varios',cor:'#FCE7F3',ops:[{e:'🐘',l:'Grande',ok:0},{e:'🐭',l:'Pequeno',ok:1},{e:'🐎',l:'Rápido',ok:0},{e:'🐢',l:'Lento',ok:0}]},
   {p:'OPOSTO de DIA:',campo:'varios',cor:'#FCE7F3',ops:[{e:'☀️',l:'Dia',ok:0},{e:'🌙',l:'Noite',ok:1},{e:'⭐',l:'Estrela',ok:0},{e:'🌅',l:'Amanhecer',ok:0}]},
   {p:'OPOSTO de QUENTE:',campo:'varios',cor:'#FCE7F3',ops:[{e:'🔥',l:'Quente',ok:0},{e:'🧊',l:'Frio',ok:1},{e:'💧',l:'Molhado',ok:0},{e:'💨',l:'Ventoso',ok:0}]},
   {p:'OPOSTO de FELIZ:',campo:'emocoes',cor:'#FCE7F3',ops:[{e:'😊',l:'Feliz',ok:0},{e:'😢',l:'Triste',ok:1},{e:'😡',l:'Bravo',ok:0},{e:'😨',l:'Com medo',ok:0}]},
  ],
  2:[
   {p:'OPOSTO de CHEIO:',campo:'varios',cor:'#FCE7F3',ops:[{e:'🪣',l:'Cheio',ok:0},{e:'🗑️',l:'Vazio',ok:1},{e:'📦',l:'Caixa',ok:0},{e:'🧺',l:'Cesta',ok:0}]},
   {p:'OPOSTO de ABERTO:',campo:'varios',cor:'#FCE7F3',ops:[{e:'🚪',l:'Aberto',ok:0},{e:'🔒',l:'Fechado',ok:1},{e:'🔑',l:'Chave',ok:0},{e:'🪟',l:'Janela',ok:0}]},
   {p:'OPOSTO de FORTE:',campo:'varios',cor:'#FCE7F3',ops:[{e:'💪',l:'Forte',ok:0},{e:'🩹',l:'Fraco',ok:1},{e:'🏃',l:'Rápido',ok:0},{e:'🧘',l:'Calmo',ok:0}]},
   {p:'OPOSTO de LIMPO:',campo:'varios',cor:'#FCE7F3',ops:[{e:'🧼',l:'Limpo',ok:0},{e:'🗑️',l:'Sujo',ok:1},{e:'🧹',l:'Vassoura',ok:0},{e:'💧',l:'Água',ok:0}]},
  ],
  3:[
   {p:'OPOSTO de ANTIGO:',campo:'varios',cor:'#FCE7F3',ops:[{e:'📜',l:'Antigo',ok:0},{e:'✨',l:'Moderno',ok:1},{e:'⌛',l:'Tempo',ok:0},{e:'🏛️',l:'Histórico',ok:0}]},
   {p:'OPOSTO de PERIGOSO:',campo:'varios',cor:'#FCE7F3',ops:[{e:'⚠️',l:'Perigoso',ok:0},{e:'🛡️',l:'Seguro',ok:1},{e:'🚑',l:'Socorro',ok:0},{e:'🔐',l:'Trancado',ok:0}]},
   {p:'OPOSTO de GENEROSO:',campo:'emocoes',cor:'#FCE7F3',ops:[{e:'🤝',l:'Generoso',ok:0},{e:'🙅',l:'Egoísta',ok:1},{e:'💝',l:'Carinhoso',ok:0},{e:'🤗',l:'Afetuoso',ok:0}]},
   {p:'OPOSTO de SUPERFICIAL:',campo:'varios',cor:'#FCE7F3',ops:[{e:'🏖️',l:'Raso',ok:0},{e:'🌊',l:'Profundo',ok:1},{e:'💦',l:'Líquido',ok:0},{e:'🌍',l:'Extenso',ok:0}]},
  ],
  4:[
   {p:'OPOSTO de OTIMISMO:',campo:'emocoes',cor:'#FCE7F3',ops:[{e:'😊',l:'Otimismo',ok:0},{e:'😔',l:'Pessimismo',ok:1},{e:'😐',l:'Indiferença',ok:0},{e:'😤',l:'Raiva',ok:0}]},
   {p:'OPOSTO de ABUNDÂNCIA:',campo:'varios',cor:'#FCE7F3',ops:[{e:'🌾',l:'Abundância',ok:0},{e:'🏜️',l:'Escassez',ok:1},{e:'🌊',l:'Excesso',ok:0},{e:'📊',l:'Proporção',ok:0}]},
   {p:'OPOSTO de TRANSPARENTE:',campo:'varios',cor:'#FCE7F3',ops:[{e:'🔍',l:'Transparente',ok:0},{e:'⬛',l:'Opaco',ok:1},{e:'💎',l:'Cristalino',ok:0},{e:'🌫️',l:'Nebuloso',ok:0}]},
   {p:'OPOSTO de SÍNTESE:',campo:'varios',cor:'#FCE7F3',ops:[{e:'📝',l:'Síntese',ok:0},{e:'📚',l:'Análise',ok:1},{e:'✂️',l:'Recorte',ok:0},{e:'🔗',l:'Conexão',ok:0}]},
  ],
  5:[
   {p:'OPOSTO de INÉRCIA:',campo:'varios',cor:'#FCE7F3',ops:[{e:'😴',l:'Inércia',ok:0},{e:'⚡',l:'Dinamismo',ok:1},{e:'🏋️',l:'Esforço',ok:0},{e:'🔄',l:'Ciclo',ok:0}]},
   {p:'OPOSTO de INTROVERTIDO:',campo:'emocoes',cor:'#FCE7F3',ops:[{e:'🧘',l:'Introvertido',ok:0},{e:'🎉',l:'Extrovertido',ok:1},{e:'🤫',l:'Reservado',ok:0},{e:'🙂',l:'Sociável',ok:0}]},
   {p:'OPOSTO de CONVEXO:',campo:'varios',cor:'#FCE7F3',ops:[{e:'🔵',l:'Convexo',ok:0},{e:'🌙',l:'Côncavo',ok:1},{e:'⭕',l:'Circular',ok:0},{e:'📐',l:'Angular',ok:0}]},
   {p:'OPOSTO de EFÊMERO:',campo:'varios',cor:'#FCE7F3',ops:[{e:'🦋',l:'Efêmero',ok:0},{e:'🗿',l:'Eterno',ok:1},{e:'⌛',l:'Temporal',ok:0},{e:'🔁',l:'Recorrente',ok:0}]},
  ],
 },
 sinonimo:{
  1:[
   {p:'MESMO SENTIDO de BONITO:',campo:'varios',cor:'#ECFDF5',ops:[{e:'😍',l:'Lindo',ok:1},{e:'😡',l:'Feio',ok:0},{e:'😊',l:'Alegre',ok:0},{e:'💪',l:'Forte',ok:0}]},
   {p:'MESMO SENTIDO de RÁPIDO:',campo:'varios',cor:'#ECFDF5',ops:[{e:'🐢',l:'Lento',ok:0},{e:'🐇',l:'Veloz',ok:1},{e:'🐘',l:'Grande',ok:0},{e:'🦁',l:'Bravo',ok:0}]},
   {p:'MESMO SENTIDO de CASA:',campo:'varios',cor:'#ECFDF5',ops:[{e:'🚗',l:'Carro',ok:0},{e:'🏡',l:'Lar',ok:1},{e:'🏫',l:'Escola',ok:0},{e:'🌳',l:'Árvore',ok:0}]},
   {p:'MESMO SENTIDO de AMIGO:',campo:'varios',cor:'#ECFDF5',ops:[{e:'😊',l:'Colega',ok:1},{e:'😡',l:'Inimigo',ok:0},{e:'👴',l:'Velho',ok:0},{e:'😢',l:'Triste',ok:0}]},
  ],
  2:[
   {p:'MESMO SENTIDO de CORAJOSO:',campo:'varios',cor:'#ECFDF5',ops:[{e:'🦁',l:'Valente',ok:1},{e:'😨',l:'Medroso',ok:0},{e:'🐭',l:'Tímido',ok:0},{e:'😴',l:'Preguiçoso',ok:0}]},
   {p:'MESMO SENTIDO de ALEGRIA:',campo:'emocoes',cor:'#ECFDF5',ops:[{e:'🎉',l:'Felicidade',ok:1},{e:'😢',l:'Tristeza',ok:0},{e:'😡',l:'Raiva',ok:0},{e:'😨',l:'Medo',ok:0}]},
   {p:'MESMO SENTIDO de BRILHANTE:',campo:'varios',cor:'#ECFDF5',ops:[{e:'💡',l:'Inteligente',ok:1},{e:'😴',l:'Sonolento',ok:0},{e:'😐',l:'Mediano',ok:0},{e:'🤔',l:'Confuso',ok:0}]},
   {p:'MESMO SENTIDO de TERMINAR:',campo:'varios',cor:'#ECFDF5',ops:[{e:'🚀',l:'Começar',ok:0},{e:'✅',l:'Concluir',ok:1},{e:'🔄',l:'Repetir',ok:0},{e:'⏸️',l:'Pausar',ok:0}]},
  ],
  3:[
   {p:'MESMO SENTIDO de MELANCÓLICO:',campo:'emocoes',cor:'#ECFDF5',ops:[{e:'😔',l:'Triste',ok:1},{e:'😊',l:'Alegre',ok:0},{e:'😡',l:'Irritado',ok:0},{e:'😴',l:'Cansado',ok:0}]},
   {p:'MESMO SENTIDO de ENORME:',campo:'varios',cor:'#ECFDF5',ops:[{e:'🐭',l:'Minúsculo',ok:0},{e:'🐘',l:'Gigantesco',ok:1},{e:'🦎',l:'Médio',ok:0},{e:'🐇',l:'Pequeno',ok:0}]},
   {p:'MESMO SENTIDO de NARRAR:',campo:'varios',cor:'#ECFDF5',ops:[{e:'✏️',l:'Escrever',ok:0},{e:'📖',l:'Contar',ok:1},{e:'🔊',l:'Gritar',ok:0},{e:'🤫',l:'Sussurrar',ok:0}]},
   {p:'MESMO SENTIDO de VELOZ:',campo:'varios',cor:'#ECFDF5',ops:[{e:'🐢',l:'Vagaroso',ok:0},{e:'⚡',l:'Ágil',ok:1},{e:'🌊',l:'Fluido',ok:0},{e:'🧘',l:'Calmo',ok:0}]},
  ],
  4:[
   {p:'MESMO SENTIDO de EFICIENTE:',campo:'varios',cor:'#ECFDF5',ops:[{e:'😴',l:'Lento',ok:0},{e:'⚙️',l:'Produtivo',ok:1},{e:'🤷',l:'Indiferente',ok:0},{e:'❌',l:'Falho',ok:0}]},
   {p:'MESMO SENTIDO de CONTEMPLAR:',campo:'varios',cor:'#ECFDF5',ops:[{e:'👁️',l:'Observar',ok:1},{e:'👂',l:'Ouvir',ok:0},{e:'✋',l:'Tocar',ok:0},{e:'👃',l:'Cheirar',ok:0}]},
   {p:'MESMO SENTIDO de ÁRDUO:',campo:'varios',cor:'#ECFDF5',ops:[{e:'😊',l:'Fácil',ok:0},{e:'💪',l:'Trabalhoso',ok:1},{e:'😴',l:'Cansativo',ok:0},{e:'🏆',l:'Recompensador',ok:0}]},
   {p:'MESMO SENTIDO de CONCISO:',campo:'varios',cor:'#ECFDF5',ops:[{e:'📚',l:'Extenso',ok:0},{e:'📝',l:'Sucinto',ok:1},{e:'🗣️',l:'Verbal',ok:0},{e:'✍️',l:'Escrito',ok:0}]},
  ],
  5:[
   {p:'MESMO SENTIDO de UBÍQUO:',campo:'varios',cor:'#ECFDF5',ops:[{e:'🏠',l:'Local',ok:0},{e:'🌍',l:'Onipresente',ok:1},{e:'🚀',l:'Veloz',ok:0},{e:'🔍',l:'Visível',ok:0}]},
   {p:'MESMO SENTIDO de LACÔNICO:',campo:'varios',cor:'#ECFDF5',ops:[{e:'📚',l:'Prolixo',ok:0},{e:'✂️',l:'Conciso',ok:1},{e:'🗣️',l:'Eloquente',ok:0},{e:'📝',l:'Descritivo',ok:0}]},
   {p:'MESMO SENTIDO de EFÊMERO:',campo:'varios',cor:'#ECFDF5',ops:[{e:'🗿',l:'Eterno',ok:0},{e:'🦋',l:'Fugaz',ok:1},{e:'⌛',l:'Tardio',ok:0},{e:'🔁',l:'Cíclico',ok:0}]},
   {p:'MESMO SENTIDO de SAGAZ:',campo:'varios',cor:'#ECFDF5',ops:[{e:'😴',l:'Distraído',ok:0},{e:'🦊',l:'Perspicaz',ok:1},{e:'😐',l:'Comum',ok:0},{e:'🤷',l:'Ingênuo',ok:0}]},
  ],
 },
 imagem:{
  1:[
   {p:'Qual imagem mostra uma CASA?',campo:'objetos',cor:'#E0F2FE',ops:[{e:'🏠',l:'Casa',ok:1},{e:'🚗',l:'Carro',ok:0},{e:'🌳',l:'Árvore',ok:0},{e:'🐶',l:'Cachorro',ok:0}]},
   {p:'Qual imagem mostra um CACHORRO?',campo:'animais',cor:'#DCFCE7',ops:[{e:'🐶',l:'Cachorro',ok:1},{e:'🐱',l:'Gato',ok:0},{e:'🐟',l:'Peixe',ok:0},{e:'🐦',l:'Pássaro',ok:0}]},
   {p:'Qual imagem mostra uma MAÇÃ?',campo:'alimentos',cor:'#FEF3C7',ops:[{e:'🍎',l:'Maçã',ok:1},{e:'🍌',l:'Banana',ok:0},{e:'🍊',l:'Laranja',ok:0},{e:'🍓',l:'Morango',ok:0}]},
   {p:'Qual imagem mostra o SOL?',campo:'ambiente',cor:'#FEF9C3',ops:[{e:'☀️',l:'Sol',ok:1},{e:'🌙',l:'Lua',ok:0},{e:'⭐',l:'Estrela',ok:0},{e:'🌊',l:'Mar',ok:0}]},
   {p:'Qual imagem mostra um LÁPIS?',campo:'objetos',cor:'#F5F3FF',ops:[{e:'✏️',l:'Lápis',ok:1},{e:'📚',l:'Livro',ok:0},{e:'🎒',l:'Mochila',ok:0},{e:'📏',l:'Régua',ok:0}]},
   {p:'Qual imagem mostra alguém FELIZ?',campo:'emocoes',cor:'#ECFDF5',ops:[{e:'😊',l:'Feliz',ok:1},{e:'😢',l:'Triste',ok:0},{e:'😡',l:'Bravo',ok:0},{e:'😨',l:'Com medo',ok:0}]},
  ],
  2:[
   {p:'Qual imagem mostra um LEÃO?',campo:'animais',cor:'#DCFCE7',ops:[{e:'🦁',l:'Leão',ok:1},{e:'🐯',l:'Tigre',ok:0},{e:'🐻',l:'Urso',ok:0},{e:'🦊',l:'Raposa',ok:0}]},
   {p:'Qual imagem mostra um MORANGO?',campo:'alimentos',cor:'#FEF3C7',ops:[{e:'🍓',l:'Morango',ok:1},{e:'🍒',l:'Cereja',ok:0},{e:'🍎',l:'Maçã',ok:0},{e:'🍇',l:'Uva',ok:0}]},
   {p:'Qual imagem mostra uma BORBOLETA?',campo:'animais',cor:'#DCFCE7',ops:[{e:'🦋',l:'Borboleta',ok:1},{e:'🐝',l:'Abelha',ok:0},{e:'🐛',l:'Lagarta',ok:0},{e:'🐞',l:'Joaninha',ok:0}]},
   {p:'Qual imagem mostra uma ÁRVORE?',campo:'ambiente',cor:'#DCFCE7',ops:[{e:'🌳',l:'Árvore',ok:1},{e:'🌸',l:'Flor',ok:0},{e:'🌵',l:'Cacto',ok:0},{e:'🍄',l:'Cogumelo',ok:0}]},
   {p:'Qual imagem mostra alguém SURPRESO?',campo:'emocoes',cor:'#ECFDF5',ops:[{e:'😲',l:'Surpreso',ok:1},{e:'😴',l:'Sonolento',ok:0},{e:'🤔',l:'Pensativo',ok:0},{e:'😊',l:'Feliz',ok:0}]},
  ],
  3:[
   {p:'Qual imagem mostra um ELEFANTE?',campo:'animais',cor:'#DCFCE7',ops:[{e:'🐘',l:'Elefante',ok:1},{e:'🦏',l:'Rinoceronte',ok:0},{e:'🦛',l:'Hipopótamo',ok:0},{e:'🐪',l:'Camelo',ok:0}]},
   {p:'Qual imagem mostra um VULCÃO?',campo:'ambiente',cor:'#FEF3C7',ops:[{e:'🌋',l:'Vulcão',ok:1},{e:'⛰️',l:'Montanha',ok:0},{e:'🏔️',l:'Pico nevado',ok:0},{e:'🌊',l:'Tsunami',ok:0}]},
   {p:'Qual imagem mostra MELANCOLIA?',campo:'emocoes',cor:'#ECFDF5',ops:[{e:'😔',l:'Melancólico',ok:1},{e:'😢',l:'Triste',ok:0},{e:'😡',l:'Irritado',ok:0},{e:'😊',l:'Alegre',ok:0}]},
   {p:'Qual imagem mostra um CÉREBRO?',campo:'corpo',cor:'#DBEAFE',ops:[{e:'🧠',l:'Cérebro',ok:1},{e:'🫀',l:'Coração',ok:0},{e:'🫁',l:'Pulmão',ok:0},{e:'🦴',l:'Osso',ok:0}]},
  ],
  4:[
   {p:'Qual imagem mostra um TUBARÃO?',campo:'animais',cor:'#DCFCE7',ops:[{e:'🦈',l:'Tubarão',ok:1},{e:'🐬',l:'Golfinho',ok:0},{e:'🐋',l:'Baleia',ok:0},{e:'🦑',l:'Lula',ok:0}]},
   {p:'Qual imagem mostra um TORNADO?',campo:'ambiente',cor:'#FEF3C7',ops:[{e:'🌪️',l:'Tornado',ok:1},{e:'⛈️',l:'Tempestade',ok:0},{e:'🌊',l:'Tsunami',ok:0},{e:'🌬️',l:'Vento',ok:0}]},
   {p:'Qual imagem mostra PESSIMISMO?',campo:'emocoes',cor:'#ECFDF5',ops:[{e:'😔',l:'Pessimista',ok:1},{e:'😊',l:'Otimista',ok:0},{e:'😐',l:'Neutro',ok:0},{e:'😤',l:'Bravo',ok:0}]},
   {p:'Qual imagem mostra BRÓCOLIS?',campo:'alimentos',cor:'#FEF3C7',ops:[{e:'🥦',l:'Brócolis',ok:1},{e:'🥬',l:'Alface',ok:0},{e:'🥒',l:'Pepino',ok:0},{e:'🫑',l:'Pimentão',ok:0}]},
  ],
  5:[
   {p:'Qual imagem mostra NOSTALGIA?',campo:'emocoes',cor:'#ECFDF5',ops:[{e:'😌',l:'Nostálgico',ok:1},{e:'😔',l:'Triste',ok:0},{e:'😢',l:'Choroso',ok:0},{e:'🥲',l:'Saudoso',ok:0}]},
   {p:'Qual imagem mostra a AURORA BOREAL?',campo:'ambiente',cor:'#FEF3C7',ops:[{e:'🌌',l:'Aurora boreal',ok:1},{e:'🌈',l:'Arco-íris',ok:0},{e:'✨',l:'Faíscas',ok:0},{e:'🌠',l:'Estrela cadente',ok:0}]},
   {p:'Qual imagem mostra EXTROVERSÃO?',campo:'emocoes',cor:'#ECFDF5',ops:[{e:'🎉',l:'Extrovertido',ok:1},{e:'🧘',l:'Introvertido',ok:0},{e:'🤫',l:'Reservado',ok:0},{e:'😐',l:'Neutro',ok:0}]},
  ],
 },
 inferencia:{
  1:[
   {p:'O céu ficou escuro e começou a trovejar. O que vai acontecer?',campo:'ambiente',cor:'#EFF6FF',obs:'Inferência de causa e efeito',ops:[{e:'⛈️',l:'Vai chover',ok:1},{e:'☀️',l:'Vai fazer sol',ok:0},{e:'❄️',l:'Vai nevar',ok:0},{e:'🌈',l:'Vai aparecer arco-íris',ok:0}]},
   {p:'João estava com a barriga roncando. Ele foi à cozinha. O que João sentia?',campo:'varios',cor:'#EFF6FF',obs:'Inferência de estado interno',ops:[{e:'🍕',l:'Fome',ok:1},{e:'😴',l:'Sono',ok:0},{e:'😢',l:'Tristeza',ok:0},{e:'💧',l:'Sede',ok:0}]},
   {p:'A gatinha ficou parada na frente da tigela vazia. O que ela quer?',campo:'animais',cor:'#EFF6FF',obs:'Inferência de necessidade',ops:[{e:'🐟',l:'Comida',ok:1},{e:'😴',l:'Dormir',ok:0},{e:'🎾',l:'Brincar',ok:0},{e:'🚿',l:'Tomar banho',ok:0}]},
  ],
  2:[
   {p:'Maria chegou em casa encharcada. O que estava acontecendo lá fora?',campo:'ambiente',cor:'#EFF6FF',obs:'Inferência por evidência',ops:[{e:'🌧️',l:'Estava chovendo',ok:1},{e:'☀️',l:'Fazia sol',ok:0},{e:'❄️',l:'Nevava',ok:0},{e:'🌬️',l:'Ventava',ok:0}]},
   {p:'"O menino pegou o guarda-chuva antes de sair." Por que ele fez isso?',campo:'varios',cor:'#EFF6FF',obs:'Inferência de intenção',ops:[{e:'🌧️',l:'Para se proteger da chuva',ok:1},{e:'🌞',l:'Para se proteger do sol',ok:0},{e:'🎮',l:'Para brincar',ok:0},{e:'📚',l:'Para carregar livros',ok:0}]},
   {p:'A biblioteca estava em silêncio. Todos liam com atenção. O que NÃO se deve fazer ali?',campo:'varios',cor:'#EFF6FF',obs:'Inferência de regra social',ops:[{e:'🔊',l:'Fazer barulho',ok:1},{e:'📖',l:'Ler livros',ok:0},{e:'✏️',l:'Escrever',ok:0},{e:'🤫',l:'Ficar quieto',ok:0}]},
  ],
  3:[
   {p:'"Ela colocou a roupa pesada e saiu abraçando os ombros." Que tempo fazia?',campo:'ambiente',cor:'#EFF6FF',obs:'Inferência de contexto físico',ops:[{e:'🧊',l:'Frio',ok:1},{e:'🔥',l:'Calor',ok:0},{e:'🌧️',l:'Chuva',ok:0},{e:'💨',l:'Vento',ok:0}]},
   {p:'"Pedro olhou para o céu estrelado e sentiu-se muito pequeno." O que Pedro sentia?',campo:'emocoes',cor:'#EFF6FF',obs:'Inferência de emoção complexa',ops:[{e:'🌌',l:'Admiração',ok:1},{e:'😡',l:'Raiva',ok:0},{e:'🎉',l:'Alegria',ok:0},{e:'😴',l:'Sono',ok:0}]},
   {p:'A palavra "VORAZ" aparece na frase: "O leão voraz devorou a presa em segundos." O que significa VORAZ?',campo:'varios',cor:'#EFF6FF',obs:'Inferência lexical por contexto',ops:[{e:'🦁',l:'Que come muito e rapidamente',ok:1},{e:'😴',l:'Que dorme muito',ok:0},{e:'🏃',l:'Que corre rápido',ok:0},{e:'😊',l:'Que é amigável',ok:0}]},
  ],
  4:[
   {p:'"A notícia se espalhou como rastilho de pólvora." O que isso significa?',campo:'varios',cor:'#EFF6FF',obs:'Inferência de linguagem figurada',ops:[{e:'⚡',l:'Espalhou-se muito rápido',ok:1},{e:'🔥',l:'Causou incêndio',ok:0},{e:'💣',l:'Foi perigosa',ok:0},{e:'🐢',l:'Espalhou-se devagar',ok:0}]},
   {p:'A palavra "ÁRIDO" está na frase: "O deserto árido não tinha uma gota de água." O que é árido?',campo:'ambiente',cor:'#EFF6FF',obs:'Inferência lexical — vocabulário científico',ops:[{e:'🏜️',l:'Muito seco, sem água',ok:1},{e:'🌊',l:'Muito úmido',ok:0},{e:'❄️',l:'Muito frio',ok:0},{e:'🌸',l:'Muito florido',ok:0}]},
   {p:'"Ele era tão AVARENTO que nunca gastava um centavo." O que é avarento?',campo:'varios',cor:'#EFF6FF',obs:'Inferência lexical por contexto',ops:[{e:'💰',l:'Que não gosta de gastar dinheiro',ok:1},{e:'🎁',l:'Que gosta de dar presentes',ok:0},{e:'🍕',l:'Que come muito',ok:0},{e:'😴',l:'Que dorme muito',ok:0}]},
  ],
  5:[
   {p:'"A situação era PRECÁRIA: sem luz, sem água e sem comida." O que é precária?',campo:'varios',cor:'#EFF6FF',obs:'Inferência lexical — vocabulário formal',ops:[{e:'⚠️',l:'Muito ruim e perigosa',ok:1},{e:'😊',l:'Boa e confortável',ok:0},{e:'🎉',l:'Animada e festiva',ok:0},{e:'😐',l:'Normal e comum',ok:0}]},
   {p:'"O cientista fez uma descoberta INÉDITA." O que é inédita?',campo:'varios',cor:'#EFF6FF',obs:'Inferência lexical — vocabulário acadêmico',ops:[{e:'✨',l:'Que nunca havia sido feita antes',ok:1},{e:'📚',l:'Que estava em livros antigos',ok:0},{e:'🔄',l:'Que foi repetida muitas vezes',ok:0},{e:'😴',l:'Que foi esquecida',ok:0}]},
   {p:'"Apesar das ADVERSIDADES, ela nunca desistiu." O que são adversidades?',campo:'varios',cor:'#EFF6FF',obs:'Inferência lexical — vocabulário literário',ops:[{e:'💪',l:'Dificuldades e obstáculos',ok:1},{e:'🎁',l:'Presentes e recompensas',ok:0},{e:'😊',l:'Alegrias e conquistas',ok:0},{e:'🤝',l:'Amizades e apoios',ok:0}]},
  ],
 }
};

var S={qs:[],qi:0,ac:0,er:0,xp:0,blk:false};

function ir(id){document.querySelectorAll('.pg').forEach(function(p){p.classList.remove('ativa');});document.getElementById(id).classList.add('ativa');}

function gerarQs(ano,tarefa,campo,qtd){
  var pool=[];
  var ts=tarefa==='todas'?['nomeacao','categorizacao','antonimo','sinonimo','imagem','inferencia']:[tarefa];
  ts.forEach(function(t){
    var banco=BANCO[t][ano]||BANCO[t][1];
    banco.forEach(function(q){
      if(campo==='todos'||q.campo===campo||q.campo==='varios')
        pool.push({p:q.p,ops:q.ops,cor:q.cor,tipo:t,obs:q.obs||null});
    });
  });
  return pool.sort(function(){return Math.random()-.5;}).slice(0,qtd);
}

function iniciar(){
  var ano=parseInt(document.getElementById('cfg-ano').value);
  var tarefa=document.getElementById('cfg-tarefa').value;
  var campo=document.getElementById('cfg-campo').value;
  var qtd=parseInt(document.getElementById('cfg-qtd').value);
  S={qs:gerarQs(ano,tarefa,campo,qtd),qi:0,ac:0,er:0,xp:0,blk:false};
  if(!S.qs.length){alert('Nenhuma questão para essa combinação!');return;}
  document.getElementById('j-tot').textContent=S.qs.length;
  ir('pg-jogo');renderQ();
}

function renderQ(){
  if(S.qi>=S.qs.length){finalizar();return;}
  var q=S.qs[S.qi];
  var pct=Math.round(S.qi/S.qs.length*100);
  S.blk=false;
  document.getElementById('j-num').textContent=S.qi+1;
  document.getElementById('j-plac').textContent='✅ '+S.ac+' · ❌ '+S.er;
  document.getElementById('j-xp').textContent='+'+S.xp+' XP';
  document.getElementById('j-prog').style.width=pct+'%';
  document.getElementById('j-fb').style.display='none';
  document.getElementById('j-prox').style.display='none';
  var tipoLabel={nomeacao:'🏷️ Nomeação',categorizacao:'🗂️ Categorização',antonimo:'🔄 Antônimo',sinonimo:'🔗 Sinônimo',imagem:'🖼️ Vocabulário por Imagem',inferencia:'🔎 Inferência por Contexto'}[q.tipo]||'';
  var ops=q.ops.slice().sort(function(){return Math.random()-.5;});
  var html=
    '<div class="instrucao" style="background:'+q.cor+'20;border-color:'+q.cor+'">'+
    '<div class="tipo-badge" style="background:'+q.cor+'60;color:#1E3A5F">'+tipoLabel+'</div>'+
    '<div class="inst-txt">'+q.p+'</div>'+
    (q.obs?'<div class="inst-obs">💡 '+q.obs+'</div>':'')+
    '</div>'+
    '<div class="vgrid">';
  ops.forEach(function(op,i){
    html+='<div class="vcard" id="vc'+i+'" data-ok="'+op.ok+'" onclick="resp(this)">'+
      '<div class="vcard-img" style="background:'+q.cor+'30">'+getIlu(op.e)+'</div>'+
      '<div class="vcard-label">'+op.l+'</div>'+
      '</div>';
  });
  html+='</div>';
  document.getElementById('j-body').innerHTML=html;
}

function resp(el){
  if(S.blk)return;S.blk=true;
  document.querySelectorAll('.vcard').forEach(function(c){c.onclick=null;});
  var ok=el.getAttribute('data-ok')==='1';
  el.classList.add(ok?'certa':'errada');
  if(!ok){document.querySelectorAll('.vcard[data-ok="1"]').forEach(function(c){c.classList.add('destaque');});S.er++;}
  else{S.ac++;S.xp+=15;}
  var fb=document.getElementById('j-fb');
  fb.style.display='block';
  fb.style.background=ok?'#F0FDF4':'#FFF1F2';
  fb.style.color=ok?'#166534':'#991B1B';
  fb.style.border='2px solid '+(ok?'#4ADE80':'#F87171');
  fb.textContent=ok?'🎉 Muito bem!':'❌ Tente novamente!';
  document.getElementById('j-plac').textContent='✅ '+S.ac+' · ❌ '+S.er;
  document.getElementById('j-xp').textContent='+'+S.xp+' XP';
  setTimeout(function(){document.getElementById('j-prox').style.display='block';},600);
  setTimeout(proxima,ok?1400:2000);
}

function proxima(){document.getElementById('j-prox').style.display='none';S.blk=false;S.qi++;renderQ();}

function finalizar(){
  ir('pg-res');
  var tot=S.qs.length,pct=Math.round(S.ac/tot*100);
  document.getElementById('r-icon').textContent=pct>=90?'🏆':pct>=70?'⭐':pct>=50?'😊':'💪';
  document.getElementById('r-tit').textContent=pct>=90?'Excelente!':pct>=70?'Muito Bem!':pct>=50?'Bom Progresso!':'Precisa de Reforço';
  document.getElementById('r-sub').textContent=tot+' questões · '+pct+'% de acertos';
  document.getElementById('r-ac').textContent=S.ac;
  document.getElementById('r-er').textContent=S.er;
  document.getElementById('r-xp').textContent='+'+S.xp;
  var nivel=pct>=85?'Avançado':pct>=65?'Adequado':pct>=45?'Básico':'Abaixo do esperado';
  var ia='🤖 Nível vocabular: '+nivel+'. ';
  if(pct>=85)ia+='Vocabulário receptivo e relacional bem desenvolvido. Habilidade em consolidação.';
  else if(pct>=65)ia+='Desenvolvimento adequado com alguns pontos de atenção. Continuar estimulação das relações semânticas.';
  else if(pct>=45)ia+='Vocabulário básico em desenvolvimento. Recomenda-se enriquecimento lexical com campos semânticos.';
  else ia+='Vocabulário abaixo do esperado. Intervenção dirigida recomendada com foco em nomeação e categorização.';
  document.getElementById('r-ia').textContent=ia;
}

function voltar(){ir('pg-cfg');}

// ── ILUSTRAÇÕES SVG ─────────────────────────────────
var ILU = {
'🐶':'<svg viewBox="0 0 80 80"><ellipse cx="40" cy="50" rx="22" ry="17" fill="#C9A96E"/><ellipse cx="40" cy="32" rx="17" ry="15" fill="#C9A96E"/><ellipse cx="27" cy="24" rx="7" ry="9" fill="#A0784A" transform="rotate(-12,27,24)"/><ellipse cx="53" cy="24" rx="7" ry="9" fill="#A0784A" transform="rotate(12,53,24)"/><circle cx="33" cy="31" r="4" fill="#222"/><circle cx="47" cy="31" r="4" fill="#222"/><circle cx="34.5" cy="29.5" r="1.5" fill="white"/><circle cx="48.5" cy="29.5" r="1.5" fill="white"/><ellipse cx="40" cy="38" rx="6" ry="4" fill="#E8A87C"/><path d="M36 39 Q40 43 44 39" stroke="#222" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="64" cy="40" rx="5" ry="8" fill="#C9A96E" transform="rotate(-8,64,40)"/></svg>',
'🐱':'<svg viewBox="0 0 80 80"><ellipse cx="40" cy="50" rx="21" ry="17" fill="#F4A460"/><ellipse cx="40" cy="32" rx="16" ry="15" fill="#F4A460"/><polygon points="24,22 20,10 30,19" fill="#F4A460"/><polygon points="56,22 60,10 50,19" fill="#F4A460"/><polygon points="25,21 22,12 29,18" fill="#FFB6C1"/><polygon points="55,21 58,12 51,18" fill="#FFB6C1"/><circle cx="33" cy="31" r="4" fill="#2E7D32"/><circle cx="47" cy="31" r="4" fill="#2E7D32"/><circle cx="33" cy="31" r="2" fill="#111"/><circle cx="47" cy="31" r="2" fill="#111"/><circle cx="34.5" cy="30" r="1" fill="white"/><circle cx="48.5" cy="30" r="1" fill="white"/><ellipse cx="40" cy="37" rx="5" ry="3" fill="#FFB6C1"/><path d="M37 38 Q40 41 43 38" stroke="#333" stroke-width="1.2" fill="none"/><line x1="26" y1="36" x2="14" y2="33" stroke="#bbb" stroke-width="1"/><line x1="26" y1="38" x2="14" y2="38" stroke="#bbb" stroke-width="1"/><line x1="54" y1="36" x2="66" y2="33" stroke="#bbb" stroke-width="1"/><line x1="54" y1="38" x2="66" y2="38" stroke="#bbb" stroke-width="1"/></svg>',
'🐦':'<svg viewBox="0 0 80 80"><ellipse cx="42" cy="38" rx="20" ry="16" fill="#64B5F6"/><ellipse cx="38" cy="32" rx="14" ry="12" fill="#42A5F5"/><circle cx="34" cy="28" r="5" fill="#42A5F5"/><circle cx="36" cy="27" r="2" fill="#111"/><circle cx="37" cy="26.5" r=".8" fill="white"/><polygon points="30,29 22,28 30,33" fill="#FFA726"/><ellipse cx="52" cy="50" rx="16" ry="10" fill="#1E88E5" transform="rotate(-15,52,50)"/><ellipse cx="28" cy="52" rx="12" ry="8" fill="#1565C0" transform="rotate(10,28,52)"/><line x1="35" y1="52" x2="28" y2="64" stroke="#FFA726" stroke-width="2.5" stroke-linecap="round"/><line x1="42" y1="52" x2="42" y2="65" stroke="#FFA726" stroke-width="2.5" stroke-linecap="round"/></svg>',
'🐘':'<svg viewBox="0 0 80 80"><ellipse cx="42" cy="46" rx="26" ry="20" fill="#9E9E9E"/><ellipse cx="42" cy="34" rx="20" ry="18" fill="#BDBDBD"/><ellipse cx="28" cy="26" rx="8" ry="10" fill="#BDBDBD" transform="rotate(-10,28,26)"/><ellipse cx="56" cy="26" rx="8" ry="10" fill="#BDBDBD" transform="rotate(10,56,26)"/><path d="M32 40 Q22 48 20 60" stroke="#9E9E9E" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="36" cy="32" r="3" fill="#555"/><circle cx="37" cy="31" r="1" fill="white"/><line x1="22" y1="58" x2="32" y2="70" stroke="#9E9E9E" stroke-width="4" stroke-linecap="round"/><line x1="36" y1="62" x2="36" y2="74" stroke="#9E9E9E" stroke-width="4" stroke-linecap="round"/><line x1="48" y1="62" x2="48" y2="74" stroke="#9E9E9E" stroke-width="4" stroke-linecap="round"/><line x1="58" y1="60" x2="62" y2="72" stroke="#9E9E9E" stroke-width="4" stroke-linecap="round"/></svg>',
'🦁':'<svg viewBox="0 0 80 80"><circle cx="40" cy="38" r="24" fill="#FFA726" opacity=".4"/><ellipse cx="40" cy="46" rx="20" ry="16" fill="#F57C00"/><ellipse cx="40" cy="34" rx="16" ry="14" fill="#FFA726"/><circle cx="33" cy="31" r="4" fill="#333"/><circle cx="47" cy="31" r="4" fill="#333"/><circle cx="34.5" cy="30" r="1.5" fill="white"/><circle cx="48.5" cy="30" r="1.5" fill="white"/><ellipse cx="40" cy="38" rx="7" ry="5" fill="#EF6C00"/><path d="M35 40 Q40 44 45 40" stroke="#333" stroke-width="2" fill="none" stroke-linecap="round"/><line x1="26" y1="37" x2="14" y2="34" stroke="#aaa" stroke-width="1.2"/><line x1="54" y1="37" x2="66" y2="34" stroke="#aaa" stroke-width="1.2"/></svg>',
'🍎':'<svg viewBox="0 0 80 80"><path d="M20 42 Q18 22 40 20 Q62 22 60 42 Q60 62 40 66 Q20 62 20 42Z" fill="#E53935"/><path d="M20 42 Q18 22 40 20 Q50 22 48 42 Q48 62 40 66 Q20 62 20 42Z" fill="#EF5350"/><line x1="40" y1="20" x2="40" y2="12" stroke="#5D4037" stroke-width="2.5" stroke-linecap="round"/><path d="M40 14 Q47 8 53 12" stroke="#388E3C" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M28 34 Q34 31 37 36" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".4"/></svg>',
'🍌':'<svg viewBox="0 0 80 80"><path d="M18 56 Q25 20 55 18 Q68 18 65 28 Q60 22 48 26 Q30 32 26 62Z" fill="#FDD835"/><path d="M18 56 Q25 20 55 18 Q60 20 58 26 Q48 24 34 34 Q22 44 22 62Z" fill="#FFEE58"/><path d="M55 18 Q68 18 65 28" stroke="#F9A825" stroke-width="2" fill="none"/></svg>',
'🍓':'<svg viewBox="0 0 80 80"><path d="M40 62 Q20 50 18 36 Q18 22 40 16 Q62 22 62 36 Q60 50 40 62Z" fill="#E53935"/><path d="M40 62 Q22 50 20 36 Q20 24 40 18 Q52 22 50 36 Q48 50 40 62Z" fill="#EF5350"/><line x1="40" y1="16" x2="36" y2="8" stroke="#388E3C" stroke-width="2" stroke-linecap="round"/><line x1="40" y1="16" x2="44" y2="8" stroke="#388E3C" stroke-width="2" stroke-linecap="round"/><circle cx="32" cy="36" r="2" fill="white" opacity=".7"/><circle cx="40" cy="30" r="2" fill="white" opacity=".7"/><circle cx="48" cy="36" r="2" fill="white" opacity=".7"/><circle cx="36" cy="44" r="2" fill="white" opacity=".7"/><circle cx="44" cy="44" r="2" fill="white" opacity=".7"/></svg>',
'🍊':'<svg viewBox="0 0 80 80"><circle cx="40" cy="42" r="24" fill="#FF8F00"/><circle cx="40" cy="42" r="22" fill="#FFA000"/><path d="M40 20 Q60 32 52 54 Q44 68 28 58 Q12 48 20 28 Q28 12 40 20Z" fill="#FFB300" opacity=".5"/><line x1="40" y1="20" x2="40" y2="14" stroke="#5D4037" stroke-width="2.5" stroke-linecap="round"/><path d="M40 16 Q46 10 52 14" stroke="#388E3C" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
'🍕':'<svg viewBox="0 0 80 80"><polygon points="40,12 68,62 12,62" fill="#FFA726"/><polygon points="40,12 68,62 12,62" fill="none" stroke="#E65100" stroke-width="2"/><ellipse cx="40" cy="44" rx="22" ry="14" fill="#EF5350"/><circle cx="32" cy="42" r="4" fill="#5D4037"/><circle cx="48" cy="38" r="4" fill="#5D4037"/><circle cx="40" cy="50" r="3" fill="#5D4037"/><path d="M40 12 Q42 28 68 62" stroke="#E65100" stroke-width="1.5" fill="none"/><path d="M40 12 Q38 28 12 62" stroke="#E65100" stroke-width="1.5" fill="none"/></svg>',
'🏠':'<svg viewBox="0 0 80 80"><polygon points="40,12 68,38 12,38" fill="#E53935"/><rect x="16" y="37" width="48" height="32" fill="#FFCA28"/><rect x="31" y="48" width="18" height="22" fill="#5D4037" rx="2"/><rect x="33" y="48" width="7" height="22" fill="#795548"/><rect x="18" y="42" width="12" height="10" fill="#B3E5FC" rx="1"/><rect x="50" y="42" width="12" height="10" fill="#B3E5FC" rx="1"/><rect x="20" y="42" width="8" height="10" fill="#81D4FA" rx="1" opacity=".5"/><line x1="24" y1="42" x2="24" y2="52" stroke="#0288D1" stroke-width="1"/><line x1="18" y1="47" x2="30" y2="47" stroke="#0288D1" stroke-width="1"/></svg>',
'🌳':'<svg viewBox="0 0 80 80"><rect x="35" y="50" width="10" height="22" fill="#795548"/><ellipse cx="40" cy="38" rx="22" ry="20" fill="#388E3C"/><ellipse cx="30" cy="44" rx="14" ry="12" fill="#43A047"/><ellipse cx="52" cy="42" rx="12" ry="11" fill="#2E7D32"/><ellipse cx="40" cy="24" rx="15" ry="13" fill="#4CAF50"/></svg>',
'☀️':'<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="16" fill="#FDD835"/><line x1="40" y1="10" x2="40" y2="19" stroke="#FDD835" stroke-width="3.5" stroke-linecap="round"/><line x1="40" y1="61" x2="40" y2="70" stroke="#FDD835" stroke-width="3.5" stroke-linecap="round"/><line x1="10" y1="40" x2="19" y2="40" stroke="#FDD835" stroke-width="3.5" stroke-linecap="round"/><line x1="61" y1="40" x2="70" y2="40" stroke="#FDD835" stroke-width="3.5" stroke-linecap="round"/><line x1="18" y1="18" x2="25" y2="25" stroke="#FDD835" stroke-width="3.5" stroke-linecap="round"/><line x1="55" y1="55" x2="62" y2="62" stroke="#FDD835" stroke-width="3.5" stroke-linecap="round"/><line x1="62" y1="18" x2="55" y2="25" stroke="#FDD835" stroke-width="3.5" stroke-linecap="round"/><line x1="25" y1="55" x2="18" y2="62" stroke="#FDD835" stroke-width="3.5" stroke-linecap="round"/></svg>',
'🌙':'<svg viewBox="0 0 80 80"><path d="M52 18 Q32 22 28 40 Q24 58 44 66 Q28 68 18 54 Q8 36 20 22 Q32 8 52 18Z" fill="#FDD835"/><circle cx="35" cy="30" r="3" fill="#F9A825" opacity=".5"/><circle cx="44" cy="52" r="2" fill="#F9A825" opacity=".4"/></svg>',
'🌊':'<svg viewBox="0 0 80 80"><path d="M10 40 Q20 28 30 40 Q40 52 50 40 Q60 28 70 40 L70 65 L10 65Z" fill="#1565C0"/><path d="M10 50 Q20 38 30 50 Q40 62 50 50 Q60 38 70 50 L70 65 L10 65Z" fill="#1976D2" opacity=".7"/><path d="M10 40 Q20 28 30 40 Q40 52 50 40 Q60 28 70 40" fill="none" stroke="#42A5F5" stroke-width="2"/></svg>',
'📚':'<svg viewBox="0 0 80 80"><rect x="12" y="20" width="16" height="46" rx="2" fill="#E53935"/><rect x="14" y="20" width="4" height="46" fill="#B71C1C"/><rect x="30" y="20" width="16" height="46" rx="2" fill="#1565C0"/><rect x="32" y="20" width="4" height="46" fill="#0D47A1"/><rect x="48" y="20" width="16" height="46" rx="2" fill="#2E7D32"/><rect x="50" y="20" width="4" height="46" fill="#1B5E20"/><rect x="13" y="38" width="14" height="2" fill="white" opacity=".3"/><rect x="31" y="38" width="14" height="2" fill="white" opacity=".3"/><rect x="49" y="38" width="14" height="2" fill="white" opacity=".3"/></svg>',
'✏️':'<svg viewBox="0 0 80 80"><rect x="36" y="14" width="11" height="52" rx="2" fill="#FDD835" transform="rotate(-35,40,40)"/><rect x="36" y="14" width="4" height="52" rx="1" fill="#F9A825" transform="rotate(-35,40,40)"/><polygon points="40,68 37,60 43,60" fill="#FFCCBC" transform="rotate(-35,40,40)"/><polygon points="40,73 37,60 43,60" fill="#5D4037" transform="rotate(-35,40,40)"/><rect x="36" y="14" width="11" height="7" rx="2" fill="#BDBDBD" transform="rotate(-35,40,40)"/><rect x="36" y="21" width="11" height="4" fill="#FF8A80" transform="rotate(-35,40,40)"/></svg>',
'🎒':'<svg viewBox="0 0 80 80"><rect x="18" y="28" width="44" height="40" rx="10" fill="#7B1FA2"/><rect x="20" y="30" width="40" height="36" rx="8" fill="#9C27B0"/><rect x="28" y="16" width="24" height="16" rx="8" fill="#7B1FA2"/><rect x="30" y="16" width="20" height="4" rx="4" fill="#6A1B9A"/><rect x="28" y="42" width="24" height="18" rx="6" fill="#7B1FA2" stroke="#6A1B9A" stroke-width="1.5"/><circle cx="40" cy="51" r="3" fill="#CE93D8"/></svg>',
'😊':'<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" fill="#FDD835"/><circle cx="29" cy="33" r="4" fill="#333"/><circle cx="51" cy="33" r="4" fill="#333"/><circle cx="30.5" cy="31.5" r="1.5" fill="white"/><circle cx="52.5" cy="31.5" r="1.5" fill="white"/><path d="M28 48 Q40 60 52 48" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>',
'😢':'<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" fill="#FDD835"/><circle cx="29" cy="33" r="4" fill="#333"/><circle cx="51" cy="33" r="4" fill="#333"/><circle cx="30.5" cy="31.5" r="1.5" fill="white"/><circle cx="52.5" cy="31.5" r="1.5" fill="white"/><path d="M28 54 Q40 46 52 54" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="50" rx="3" ry="5" fill="#64B5F6" opacity=".8"/><ellipse cx="54" cy="50" rx="3" ry="5" fill="#64B5F6" opacity=".8"/></svg>',
'😡':'<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" fill="#EF5350"/><path d="M22 28 Q28 33 34 30" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M46 30 Q52 33 58 28" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="29" cy="35" r="4" fill="#333"/><circle cx="51" cy="35" r="4" fill="#333"/><path d="M28 52 Q40 44 52 52" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>',
'😨':'<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" fill="#B0BEC5"/><circle cx="29" cy="33" r="5" fill="#333"/><circle cx="51" cy="33" r="5" fill="#333"/><circle cx="30" cy="31" r="2" fill="white"/><circle cx="52" cy="31" r="2" fill="white"/><ellipse cx="40" cy="52" rx="8" ry="6" fill="#333"/></svg>',
'🦋':'<svg viewBox="0 0 80 80"><ellipse cx="27" cy="30" rx="18" ry="14" fill="#CE93D8" opacity=".9"/><ellipse cx="53" cy="30" rx="18" ry="14" fill="#CE93D8" opacity=".9"/><ellipse cx="27" cy="52" rx="14" ry="11" fill="#AB47BC"/><ellipse cx="53" cy="52" rx="14" ry="11" fill="#AB47BC"/><ellipse cx="40" cy="40" rx="5" ry="14" fill="#4A148C"/><circle cx="40" cy="27" r="4" fill="#4A148C"/><line x1="38" y1="24" x2="32" y2="18" stroke="#4A148C" stroke-width="1.5"/><line x1="42" y1="24" x2="48" y2="18" stroke="#4A148C" stroke-width="1.5"/><circle cx="31" cy="17" r="2" fill="#4A148C"/><circle cx="49" cy="17" r="2" fill="#4A148C"/></svg>',
'🐸':'<svg viewBox="0 0 80 80"><ellipse cx="40" cy="50" rx="24" ry="18" fill="#66BB6A"/><ellipse cx="40" cy="36" rx="18" ry="14" fill="#81C784"/><ellipse cx="24" cy="26" rx="10" ry="8" fill="#81C784"/><ellipse cx="56" cy="26" rx="10" ry="8" fill="#81C784"/><circle cx="24" cy="24" r="6" fill="#333"/><circle cx="56" cy="24" r="6" fill="#333"/><circle cx="25" cy="23" r="2.5" fill="white"/><circle cx="57" cy="23" r="2.5" fill="white"/><path d="M30 48 Q40 54 50 48" stroke="#333" stroke-width="2" fill="none" stroke-linecap="round"/><line x1="20" y1="62" x2="16" y2="72" stroke="#4CAF50" stroke-width="4" stroke-linecap="round"/><line x1="30" y1="65" x2="28" y2="74" stroke="#4CAF50" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="65" x2="52" y2="74" stroke="#4CAF50" stroke-width="4" stroke-linecap="round"/><line x1="60" y1="62" x2="64" y2="72" stroke="#4CAF50" stroke-width="4" stroke-linecap="round"/></svg>',
'🌸':'<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="10" fill="#FFF9C4"/><ellipse cx="40" cy="20" rx="10" ry="14" fill="#F48FB1"/><ellipse cx="40" cy="60" rx="10" ry="14" fill="#F06292"/><ellipse cx="20" cy="40" rx="14" ry="10" fill="#F48FB1"/><ellipse cx="60" cy="40" rx="14" ry="10" fill="#F06292"/><ellipse cx="26" cy="26" rx="10" ry="13" fill="#EC407A" transform="rotate(-45,26,26)"/><ellipse cx="54" cy="26" rx="10" ry="13" fill="#F48FB1" transform="rotate(45,54,26)"/><ellipse cx="26" cy="54" rx="10" ry="13" fill="#F06292" transform="rotate(45,26,54)"/><ellipse cx="54" cy="54" rx="10" ry="13" fill="#EC407A" transform="rotate(-45,54,54)"/><circle cx="40" cy="40" r="8" fill="#FFF176"/></svg>',
'🚗':'<svg viewBox="0 0 80 80"><rect x="10" y="36" width="60" height="24" rx="5" fill="#E53935"/><path d="M18 36 Q24 22 38 22 L52 22 Q62 22 65 36Z" fill="#EF5350"/><rect x="20" y="25" width="16" height="10" rx="2" fill="#B3E5FC"/><rect x="44" y="25" width="14" height="10" rx="2" fill="#B3E5FC"/><circle cx="22" cy="60" r="8" fill="#333"/><circle cx="22" cy="60" r="4" fill="#9E9E9E"/><circle cx="58" cy="60" r="8" fill="#333"/><circle cx="58" cy="60" r="4" fill="#9E9E9E"/><rect x="12" y="44" width="8" height="6" rx="2" fill="#FFEE58"/><rect x="60" y="44" width="8" height="6" rx="2" fill="#FFEE58"/></svg>',
'🏃':'<svg viewBox="0 0 80 80"><circle cx="52" cy="14" r="7" fill="#FFCC80"/><path d="M50 21 L44 42 L30 54" stroke="#1565C0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 42 L60 54" stroke="#1565C0" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M48 30 L32 22" stroke="#FFCC80" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M48 30 L58 36" stroke="#FFCC80" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30 54 L22 66" stroke="#333" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M60 54 L66 66" stroke="#333" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
'💡':'<svg viewBox="0 0 80 80"><path d="M40 14 Q54 14 58 26 Q62 36 54 44 Q50 50 50 56 L30 56 Q30 50 26 44 Q18 36 22 26 Q26 14 40 14Z" fill="#FDD835"/><rect x="30" y="56" width="20" height="4" rx="2" fill="#9E9E9E"/><rect x="31" y="60" width="18" height="4" rx="2" fill="#9E9E9E"/><rect x="33" y="64" width="14" height="4" rx="3" fill="#9E9E9E"/><circle cx="40" cy="32" r="6" fill="#FFF176"/></svg>',
'🎵':'<svg viewBox="0 0 80 80"><path d="M36 20 L62 14 L62 34 L36 40Z" fill="#7B1FA2"/><ellipse cx="28" cy="50" rx="10" ry="7" fill="#9C27B0"/><ellipse cx="54" cy="44" rx="10" ry="7" fill="#7B1FA2"/><line x1="36" y1="40" x2="36" y2="50" stroke="#7B1FA2" stroke-width="3"/><line x1="62" y1="34" x2="62" y2="44" stroke="#7B1FA2" stroke-width="3"/></svg>',
'🎨':'<svg viewBox="0 0 80 80"><ellipse cx="40" cy="44" rx="26" ry="22" fill="#F5F5F5" stroke="#E0E0E0" stroke-width="2"/><circle cx="28" cy="36" r="6" fill="#E53935"/><circle cx="40" cy="30" r="6" fill="#FDD835"/><circle cx="52" cy="36" r="6" fill="#1565C0"/><circle cx="52" cy="50" r="6" fill="#388E3C"/><circle cx="28" cy="50" r="6" fill="#9C27B0"/><ellipse cx="40" cy="42" rx="6" ry="5" fill="#FF8F00"/><path d="M56 22 Q66 14 68 24 Q62 24 58 28Z" fill="#5D4037"/></svg>',
'🎸':'<svg viewBox="0 0 80 80"><path d="M36 58 Q22 56 20 44 Q18 32 28 28 Q30 20 40 18 Q48 18 52 24 Q58 28 56 36 Q60 46 52 56Z" fill="#A0522D"/><path d="M36 58 Q22 56 20 44 Q18 32 28 28" fill="none" stroke="#8B4513" stroke-width="2"/><circle cx="38" cy="42" r="6" fill="#D2691E"/><line x1="40" y1="18" x2="42" y2="10" stroke="#D2691E" stroke-width="2.5"/><line x1="42" y1="10" x2="48" y2="10" stroke="#D2691E" stroke-width="2"/><circle cx="40" cy="42" r="10" fill="none" stroke="#8B4513" stroke-width="1.5"/></svg>'
};

function getIlu(emoji) {
  if (ILU[emoji]) {
    return ILU[emoji];
  }
  // Para emojis sem SVG: exibir emoji grande em div estilizada
  return '<div style="font-size:3.2rem;line-height:1;text-align:center">' + emoji + '</div>';
}
// ────────────────────────────────────────────────────
