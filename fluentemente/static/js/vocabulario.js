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
   {p:'Qual instrumento mede ÂNGULOS?',campo:'objetos',cor:'#F5F3FF',ops:[{e:'📐',l:'Esquadro',ok:1},{e:'📏',l:'Régua',ok:0},{e:'🔭',l:'Telescópio',ok:0},{e:'🔬',l:'Microscópio',ok:0}]},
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
  var TAREFAS=['nomeacao','categorizacao','antonimo','sinonimo','imagem','inferencia'];
  var escolhidas=tarefa==='todas'?TAREFAS:[tarefa];
  var exatas=[],mesmoTipo=[],mesmoCampo=[],resto=[];
  TAREFAS.forEach(function(t){
    var banco=BANCO[t][ano]||BANCO[t][1];
    banco.forEach(function(q){
      var item={p:q.p,ops:q.ops,cor:q.cor,tipo:t,obs:q.obs||null};
      var campoOk=(campo==='todos'||q.campo===campo||q.campo==='varios');
      if(escolhidas.indexOf(t)>=0) (campoOk?exatas:mesmoTipo).push(item);
      else if(campoOk) mesmoCampo.push(item);
      else resto.push(item);
    });
  });
  function misturar(lista){return lista.sort(function(){return Math.random()-.5;});}
  // Se o filtro tem poucas questões, completa com o mesmo tipo (outros campos),
  // depois com o mesmo campo (outros tipos) e por fim com o resto do ano.
  // Assim a quantidade escolhida é sempre respeitada, sem repetir a mesma pergunta.
  var pool=[],vistos={};
  [exatas,mesmoTipo,mesmoCampo,resto].forEach(function(grupo){
    misturar(grupo).forEach(function(item){
      if(pool.length>=qtd||vistos[item.p])return;
      vistos[item.p]=1;
      pool.push(item);
    });
  });
  return misturar(pool).slice(0,qtd);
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
  document.getElementById('j-plac').innerHTML='<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> '+S.ac+' · <svg class="icon" aria-hidden="true"><use href="#i-x"/></svg> '+S.er;
  document.getElementById('j-xp').textContent='+'+S.xp+' XP';
  document.getElementById('j-prog').style.width=pct+'%';
  document.getElementById('j-fb').style.display='none';
  document.getElementById('j-prox').style.display='none';
  var tipoLabel={nomeacao:'Nomeação',categorizacao:'Categorização',antonimo:'Antônimo',sinonimo:'Sinônimo',imagem:'Vocabulário por Imagem',inferencia:'Inferência por Contexto'}[q.tipo]||'';
  var ops=q.ops.slice().sort(function(){return Math.random()-.5;});
  var html=
    '<div class="instrucao" style="background:'+q.cor+'20;border-color:'+q.cor+'">'+
    '<div class="tipo-badge" style="background:'+q.cor+'60;color:color-mix(in srgb, #1E3A5F var(--ink-mix), var(--color-text-primary))">'+tipoLabel+'</div>'+
    '<div class="inst-txt">'+q.p+'</div>'+
    (q.obs?'<div class="inst-obs">'+q.obs+'</div>':'')+
    '</div>'+
    '<div class="vgrid">';
  // Tipos com emoji simbólico (sinônimo, antônimo, categorização, inferência)
  // precisam do nome escrito. Em imagem e nomeação o emoji já basta.
  var mostrarNome=(q.tipo==='sinonimo'||q.tipo==='antonimo'||q.tipo==='categorizacao'||q.tipo==='inferencia');
  ops.forEach(function(op,i){
    html+='<div class="vcard'+(mostrarNome?'':' vcard-sem-nome')+'" id="vc'+i+'" data-ok="'+op.ok+'" onclick="resp(this)">'+
      '<div class="vcard-img" style="background:'+q.cor+'30">'+getIlu(op.e)+'</div>'+
      (mostrarNome?'<div class="vcard-label">'+op.l+'</div>':'')+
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
  fb.style.display='flex';
  fb.style.background=ok?'#F0FDF4':'#FFF1F2';
  fb.style.color=ok?'#166534':'#991B1B';
  fb.style.border='2px solid '+(ok?'#4ADE80':'#F87171');
  fb.innerHTML=ok?'<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> Muito bem!':'<svg class="icon" aria-hidden="true"><use href="#i-x"/></svg> Tente novamente!';
  document.getElementById('j-plac').innerHTML='<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> '+S.ac+' · <svg class="icon" aria-hidden="true"><use href="#i-x"/></svg> '+S.er;
  document.getElementById('j-xp').textContent='+'+S.xp+' XP';
  setTimeout(function(){document.getElementById('j-prox').style.display='block';},600);
  setTimeout(proxima,ok?1400:2000);
}

function proxima(){document.getElementById('j-prox').style.display='none';S.blk=false;S.qi++;renderQ();}

function finalizar(){
  ir('pg-res');
  var tot=S.qs.length,pct=Math.round(S.ac/tot*100);
  document.getElementById('r-icon').innerHTML='<svg class="icon" aria-hidden="true"><use href="#i-'+(pct>=90?'trofeu':pct>=70?'estrela':pct>=50?'alvo':'raio')+'"/></svg>';
  document.getElementById('r-tit').textContent=pct>=90?'Excelente!':pct>=70?'Muito Bem!':pct>=50?'Bom Progresso!':'Precisa de Reforço';
  document.getElementById('r-sub').textContent=tot+' questões · '+pct+'% de acertos';
  document.getElementById('r-ac').textContent=S.ac;
  document.getElementById('r-er').textContent=S.er;
  document.getElementById('r-xp').textContent='+'+S.xp;
  var nivel=pct>=85?'Avançado':pct>=65?'Adequado':pct>=45?'Básico':'Abaixo do esperado';
  var ia='<strong>Nível vocabular:</strong> '+nivel+'. ';
  if(pct>=85)ia+='Vocabulário receptivo e relacional bem desenvolvido. Habilidade em consolidação.';
  else if(pct>=65)ia+='Desenvolvimento adequado com alguns pontos de atenção. Continuar estimulação das relações semânticas.';
  else if(pct>=45)ia+='Vocabulário básico em desenvolvimento. Recomenda-se enriquecimento lexical com campos semânticos.';
  else ia+='Vocabulário abaixo do esperado. Intervenção dirigida recomendada com foco em nomeação e categorização.';
  document.getElementById('r-ia').innerHTML='<svg class="icon res-ia-ic" aria-hidden="true"><use href="#i-robo"/></svg><span>'+ia+'</span>';
}

function voltar(){ir('pg-cfg');}

// ── OPÇÕES COM EMOJI ──────────────────
function getIlu(emoji) {
  // As opções do jogo mostram o próprio emoji, sempre no mesmo tamanho.
  return '<span class="vcard-emoji" aria-hidden="true">' + emoji + '</span>';
}
// ────────────────────────────────────────────────────
