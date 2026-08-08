// ══ BANCO DE PALAVRAS ══
var BANCO = {
  palavras_canonicas: {
    label: '🔤 Palavras Canônicas (CV)',
    badge: 'Padrão CV · 1º-2º Ano',
    inst: 'Leia a palavra em voz alta:',
    itens: {
      1: [
        {texto:'BOLA', sil:'BO·LA', bncc:'EF01LP03', dica:'Padrão CV·CV'},
        {texto:'CASA', sil:'CA·SA', bncc:'EF01LP03', dica:'Padrão CV·CV'},
        {texto:'PATO', sil:'PA·TO', bncc:'EF01LP03', dica:'Padrão CV·CV'},
        {texto:'FADA', sil:'FA·DA', bncc:'EF01LP03', dica:'Padrão CV·CV'},
        {texto:'LOBO', sil:'LO·BO', bncc:'EF01LP03', dica:'Padrão CV·CV'},
        {texto:'MAPA', sil:'MA·PA', bncc:'EF01LP03', dica:'Padrão CV·CV'},
        {texto:'BICO', sil:'BI·CO', bncc:'EF01LP03', dica:'Padrão CV·CV'},
        {texto:'RODA', sil:'RO·DA', bncc:'EF01LP03', dica:'Padrão CV·CV'},
        {texto:'PIPA', sil:'PI·PA', bncc:'EF01LP03', dica:'Padrão CV·CV'},
        {texto:'CAMA', sil:'CA·MA', bncc:'EF01LP03', dica:'Padrão CV·CV'},
      ],
      2: [
        {texto:'GIRAFA', sil:'GI·RA·FA', bncc:'EF02LP03', dica:'CV·CV·CV - 3 sílabas'},
        {texto:'MACACO', sil:'MA·CA·CO', bncc:'EF02LP03', dica:'CV·CV·CV'},
        {texto:'TOMATE', sil:'TO·MA·TE', bncc:'EF02LP03', dica:'CV·CV·CV'},
        {texto:'CAVALO', sil:'CA·VA·LO', bncc:'EF02LP03', dica:'CV·CV·CV'},
        {texto:'BONECA', sil:'BO·NE·CA', bncc:'EF02LP03', dica:'CV·CV·CV'},
        {texto:'SAPATO', sil:'SA·PA·TO', bncc:'EF02LP04', dica:'CV·CV·CV'},
        {texto:'JANELA', sil:'JA·NE·LA', bncc:'EF02LP04', dica:'CV·CV·CV'},
        {texto:'BANANA', sil:'BA·NA·NA', bncc:'EF02LP03', dica:'CV·CV·CV'},
        {texto:'MENINA', sil:'ME·NI·NA', bncc:'EF02LP03', dica:'CV·CV·CV'},
        {texto:'CAMELO', sil:'CA·ME·LO', bncc:'EF02LP04', dica:'CV·CV·CV'},
      ],
      3: [
        {texto:'MARIPOSA', sil:'MA·RI·PO·SA', bncc:'EF03LP04', dica:'4 sílabas CV'},
        {texto:'BORBOLETA', sil:'BOR·BO·LE·TA', bncc:'EF03LP04', dica:'4 sílabas'},
        {texto:'CARACOLA', sil:'CA·RA·CO·LA', bncc:'EF03LP04', dica:'4 sílabas CV'},
        {texto:'TAPEÇARIA', sil:'TA·PE·ÇA·RI·A', bncc:'EF03LP05', dica:'5 sílabas'},
        {texto:'BAGUNÇADO', sil:'BA·GUN·ÇA·DO', bncc:'EF03LP05', dica:'4 sílabas'},
        {texto:'CENOURA', sil:'CE·NOU·RA', bncc:'EF03LP04', dica:'ditongo OU'},
        {texto:'SAUDADE', sil:'SAU·DA·DE', bncc:'EF03LP04', dica:'ditongo AU'},
        {texto:'MOLEQUE', sil:'MO·LE·QUE', bncc:'EF03LP05', dica:'QU dígrafo'},
        {texto:'COZINHA', sil:'CO·ZI·NHA', bncc:'EF03LP05', dica:'NH dígrafo'},
        {texto:'FOLHAGEM', sil:'FO·LHA·GEM', bncc:'EF03LP05', dica:'LH dígrafo'},
      ],
      4: [
        {texto:'HOSPITALIDADE', sil:'HOS·PI·TA·LI·DA·DE', bncc:'EF04LP05', dica:'6 sílabas'},
        {texto:'NATURALIDADE', sil:'NA·TU·RA·LI·DA·DE', bncc:'EF04LP05', dica:'6 sílabas'},
        {texto:'FACILIDADE', sil:'FA·CI·LI·DA·DE', bncc:'EF04LP05', dica:'sufixo -DADE'},
        {texto:'VELOCIDADE', sil:'VE·LO·CI·DA·DE', bncc:'EF04LP05', dica:'sufixo -DADE'},
        {texto:'SOCIEDADE', sil:'SO·CI·E·DA·DE', bncc:'EF04LP06', dica:'sufixo -DADE'},
        {texto:'NECESSIDADE', sil:'NE·CES·SI·DA·DE', bncc:'EF04LP06', dica:'SS dígrafo'},
        {texto:'CAPACIDADE', sil:'CA·PA·CI·DA·DE', bncc:'EF04LP05', dica:'sufixo -DADE'},
        {texto:'FELICIDADE', sil:'FE·LI·CI·DA·DE', bncc:'EF04LP05', dica:'sufixo -DADE'},
        {texto:'QUALIDADE', sil:'QUA·LI·DA·DE', bncc:'EF04LP05', dica:'QU + sufixo'},
        {texto:'LIBERDADE', sil:'LI·BER·DA·DE', bncc:'EF04LP05', dica:'sufixo -DADE'},
      ],
      5: [
        {texto:'RESPONSABILIDADE', sil:'RES·PON·SA·BI·LI·DA·DE', bncc:'EF05LP05', dica:'7 sílabas'},
        {texto:'SUSTENTABILIDADE', sil:'SUS·TEN·TA·BI·LI·DA·DE', bncc:'EF05LP05', dica:'7 sílabas'},
        {texto:'SOLIDARIEDADE', sil:'SO·LI·DA·RI·E·DA·DE', bncc:'EF05LP05', dica:'7 sílabas'},
        {texto:'DISPONIBILIDADE', sil:'DIS·PO·NI·BI·LI·DA·DE', bncc:'EF05LP05', dica:'7 sílabas'},
        {texto:'CONFIABILIDADE', sil:'CON·FI·A·BI·LI·DA·DE', bncc:'EF05LP06', dica:'7 sílabas'},
        {texto:'GENEROSIDADE', sil:'GE·NE·RO·SI·DA·DE', bncc:'EF05LP05', dica:'6 sílabas'},
        {texto:'PERSONALIDADE', sil:'PER·SO·NA·LI·DA·DE', bncc:'EF05LP05', dica:'6 sílabas'},
        {texto:'COMUNIDADE', sil:'CO·MU·NI·DA·DE', bncc:'EF05LP05', dica:'5 sílabas'},
        {texto:'NECESSIDADE', sil:'NE·CES·SI·DA·DE', bncc:'EF05LP06', dica:'SS dígrafo'},
        {texto:'CRIATIVIDADE', sil:'CRI·A·TI·VI·DA·DE', bncc:'EF05LP06', dica:'CR + sufixo'},
      ]
    }
  },
  palavras_nao_canonicas: {
    label: '🔡 Palavras Não Canônicas',
    badge: 'CVC · CCV · 2º-3º Ano',
    inst: 'Leia a palavra em voz alta:',
    itens: {
      1: [
        {texto:'FLOR', sil:'FLOR', bncc:'EF01LP04', dica:'CCV sílaba única'},
        {texto:'PRES', sil:'PRES', bncc:'EF01LP04', dica:'CCVC'},
        {texto:'ANEL', sil:'A·NEL', bncc:'EF01LP04', dica:'sílaba fechada L'},
        {texto:'MAR', sil:'MAR', bncc:'EF01LP04', dica:'CVC'},
        {texto:'SOL', sil:'SOL', bncc:'EF01LP04', dica:'CVC'},
        {texto:'MEL', sil:'MEL', bncc:'EF01LP04', dica:'CVC'},
        {texto:'PAL', sil:'PAL', bncc:'EF01LP04', dica:'CVC'},
        {texto:'COR', sil:'COR', bncc:'EF01LP04', dica:'CVC'},
      ],
      2: [
        {texto:'PRATO', sil:'PRA·TO', bncc:'EF02LP05', dica:'CCV·CV'},
        {texto:'FLOR', sil:'FLOR', bncc:'EF02LP05', dica:'CCVC'},
        {texto:'CARRO', sil:'CAR·RO', bncc:'EF02LP05', dica:'RR dígrafo'},
        {texto:'PORTA', sil:'POR·TA', bncc:'EF02LP05', dica:'CVC·CV'},
        {texto:'FORCA', sil:'FOR·CA', bncc:'EF02LP05', dica:'CVC·CV'},
        {texto:'GRIPE', sil:'GRI·PE', bncc:'EF02LP05', dica:'CCV·CV'},
        {texto:'PLANTA', sil:'PLAN·TA', bncc:'EF02LP05', dica:'CCVC·CV'},
        {texto:'TRANCA', sil:'TRAN·CA', bncc:'EF02LP05', dica:'CCVC·CV'},
        {texto:'PERTO', sil:'PER·TO', bncc:'EF02LP05', dica:'CVC·CV'},
        {texto:'CERTO', sil:'CER·TO', bncc:'EF02LP05', dica:'CVC·CV'},
      ],
      3: [
        {texto:'PROBLEMA', sil:'PRO·BLE·MA', bncc:'EF03LP07', dica:'CCV·CCV·CV'},
        {texto:'FLORESTA', sil:'FLO·RES·TA', bncc:'EF03LP07', dica:'CCV·CVC·CV'},
        {texto:'ESTRELA', sil:'ES·TRE·LA', bncc:'EF03LP07', dica:'VC·CCV·CV'},
        {texto:'CRISTAL', sil:'CRIS·TAL', bncc:'EF03LP07', dica:'CCVC·CVC'},
        {texto:'PRESENTE', sil:'PRE·SEN·TE', bncc:'EF03LP07', dica:'CCV·CVC·CV'},
        {texto:'BRINCAR', sil:'BRIN·CAR', bncc:'EF03LP07', dica:'CCVC·CVC'},
        {texto:'FRANGO', sil:'FRAN·GO', bncc:'EF03LP07', dica:'CCVC·CV'},
        {texto:'TRISTE', sil:'TRIS·TE', bncc:'EF03LP07', dica:'CCVC·CV'},
        {texto:'CLARO', sil:'CLA·RO', bncc:'EF03LP07', dica:'CCV·CV'},
        {texto:'DRAGÃO', sil:'DRA·GÃO', bncc:'EF03LP07', dica:'CCV·CVN'},
      ],
      4: [
        {texto:'ONSTRUÇÃO', sil:'CONS·TRU·ÇÃO', bncc:'EF04LP05', dica:'CCVC·CCV·CVN'},
        {texto:'INSTRUTORA', sil:'INS·TRU·TO·RA', bncc:'EF04LP05', dica:'VCC·CCV·CV·CV'},
        {texto:'TRANSPLANTE', sil:'TRANS·PLAN·TE', bncc:'EF04LP05', dica:'CCVCC·CCVC·CV'},
        {texto:'CONTRATO', sil:'CON·TRA·TO', bncc:'EF04LP05', dica:'CVC·CCV·CV'},
        {texto:'EXCLAMAR', sil:'EX·CLA·MAR', bncc:'EF04LP05', dica:'VC·CCV·CVC'},
        {texto:'INSTRUÇÃO', sil:'INS·TRU·ÇÃO', bncc:'EF04LP06', dica:'VCC·CCV·CVN'},
        {texto:'DISTRAÇÃO', sil:'DIS·TRA·ÇÃO', bncc:'EF04LP05', dica:'CVC·CCV·CVN'},
        {texto:'ABSTRATO', sil:'ABS·TRA·TO', bncc:'EF04LP05', dica:'VCC·CCV·CV'},
        {texto:'ESTRUTURA', sil:'ES·TRU·TU·RA', bncc:'EF04LP05', dica:'VC·CCV·CV·CV'},
        {texto:'COMPRIMENTO', sil:'COM·PRI·MEN·TO', bncc:'EF04LP05', dica:'CVC·CCV·CVC·CV'},
      ],
      5: [
        {texto:'EXTRAORDINÁRIO', sil:'EX·TRA·OR·DI·NÁ·RIO', bncc:'EF05LP05', dica:'prefixo extra-'},
        {texto:'TRANSCONTINENTAL', sil:'TRANS·CON·TI·NEN·TAL', bncc:'EF05LP05', dica:'prefixo trans-'},
        {texto:'CIRCUNSTÂNCIA', sil:'CIR·CUNS·TÂN·CI·A', bncc:'EF05LP05', dica:'5 sílabas complexas'},
        {texto:'CONSTRANGIMENTO', sil:'CONS·TRAN·GI·MEN·TO', bncc:'EF05LP05', dica:'5 sílabas'},
        {texto:'DESCONHECIMENTO', sil:'DES·CO·NHE·CI·MEN·TO', bncc:'EF05LP06', dica:'prefixo des-'},
        {texto:'INCOMPREENSÍVEL', sil:'IN·COM·PREEN·SÍ·VEL', bncc:'EF05LP06', dica:'prefixo in-'},
        {texto:'TRANSFORMAÇÃO', sil:'TRANS·FOR·MA·ÇÃO', bncc:'EF05LP05', dica:'prefixo trans-'},
        {texto:'CONTRADITÓRIO', sil:'CON·TRA·DI·TÓ·RIO', bncc:'EF05LP05', dica:'prefixo contra-'},
        {texto:'APROXIMADAMENTE', sil:'A·PRO·XI·MA·DA·MEN·TE', bncc:'EF05LP05', dica:'7 sílabas'},
        {texto:'ESTABELECIMENTO', sil:'ES·TA·BE·LE·CI·MEN·TO', bncc:'EF05LP06', dica:'7 sílabas'},
      ]
    }
  },
  pseudopalavras: {
    label: '🔮 Pseudopalavras',
    badge: 'Decodificação fonêmica · Diagnóstico',
    inst: 'Leia esta palavra inventada em voz alta:',
    itens: {
      1: [
        {texto:'BATO', sil:'BA·TO', bncc:'EF01LP03', dica:'CV·CV — nivel 1'},
        {texto:'FILU', sil:'FI·LU', bncc:'EF01LP03', dica:'CV·CV — nivel 1'},
        {texto:'MOPE', sil:'MO·PE', bncc:'EF01LP03', dica:'CV·CV — nivel 1'},
        {texto:'RALE', sil:'RA·LE', bncc:'EF01LP04', dica:'CV·CV — nivel 1'},
        {texto:'DISU', sil:'DI·SU', bncc:'EF01LP03', dica:'CV·CV — nivel 1'},
        {texto:'TOBA', sil:'TO·BA', bncc:'EF01LP03', dica:'CV·CV — nivel 1'},
        {texto:'PEMO', sil:'PE·MO', bncc:'EF01LP03', dica:'CV·CV — nivel 1'},
        {texto:'NULA', sil:'NU·LA', bncc:'EF01LP03', dica:'CV·CV — nivel 1'},
      ],
      2: [
        {texto:'FLOBA', sil:'FLO·BA', bncc:'EF02LP05', dica:'CCV·CV — nivel 2'},
        {texto:'TRUPE', sil:'TRU·PE', bncc:'EF02LP05', dica:'CCV·CV — nivel 2'},
        {texto:'GRALO', sil:'GRA·LO', bncc:'EF02LP05', dica:'CCV·CV — nivel 2'},
        {texto:'PLEMO', sil:'PLE·MO', bncc:'EF02LP05', dica:'CCV·CV — nivel 2'},
        {texto:'BRUTI', sil:'BRU·TI', bncc:'EF02LP05', dica:'CCV·CV — nivel 2'},
        {texto:'CROPA', sil:'CRO·PA', bncc:'EF02LP05', dica:'CCV·CV — nivel 2'},
        {texto:'DREMO', sil:'DRE·MO', bncc:'EF02LP05', dica:'CCV·CV — nivel 2'},
        {texto:'PRILA', sil:'PRI·LA', bncc:'EF02LP05', dica:'CCV·CV — nivel 2'},
      ],
      3: [
        {texto:'FRAMELO', sil:'FRA·ME·LO', bncc:'EF03LP07', dica:'CCV·CV·CV — nivel 3'},
        {texto:'PLONETI', sil:'PLO·NE·TI', bncc:'EF03LP07', dica:'CCV·CV·CV — nivel 3'},
        {texto:'GRILOPA', sil:'GRI·LO·PA', bncc:'EF03LP07', dica:'CCV·CV·CV — nivel 3'},
        {texto:'TRAMPOSA', sil:'TRAM·PO·SA', bncc:'EF03LP07', dica:'CCVC·CV·CV — nivel 3'},
        {texto:'CLOMETA', sil:'CLO·ME·TA', bncc:'EF03LP07', dica:'CCV·CV·CV — nivel 3'},
        {texto:'BRENFICO', sil:'BREN·FI·CO', bncc:'EF03LP07', dica:'CCVC·CV·CV — nivel 3'},
        {texto:'DRESTULO', sil:'DRES·TU·LO', bncc:'EF03LP07', dica:'CCVC·CV·CV — nivel 3'},
        {texto:'PROLIMSA', sil:'PRO·LIM·SA', bncc:'EF03LP07', dica:'CCV·CVC·CV — nivel 3'},
      ],
      4: [
        {texto:'CONSTRULEÇÃO', sil:'CONS·TRU·LE·ÇÃO', bncc:'EF04LP05', dica:'CCVC·CCV·CV·CVN — nivel 4'},
        {texto:'PREZIMANTO', sil:'PRE·ZI·MAN·TO', bncc:'EF04LP05', dica:'CCV·CV·CVC·CV — nivel 4'},
        {texto:'EXTRAFULMO', sil:'EX·TRA·FUL·MO', bncc:'EF04LP05', dica:'VC·CCV·CVC·CV — nivel 4'},
        {texto:'TRANSTILPO', sil:'TRANS·TIL·PO', bncc:'EF04LP05', dica:'CCVC·CVC·CV — nivel 4'},
        {texto:'INSTREPALÇA', sil:'INS·TRE·PAL·ÇA', bncc:'EF04LP05', dica:'VCC·CCV·CVC·CV — nivel 4'},
        {texto:'COMPLIFAÇÃO', sil:'COM·PLI·FA·ÇÃO', bncc:'EF04LP06', dica:'CVC·CCV·CV·CVN — nivel 4'},
      ],
      5: [
        {texto:'EXTRAORDINIFICA', sil:'EX·TRA·OR·DI·NI·FI·CA', bncc:'EF05LP05', dica:'nivel 5 — 7 sílabas'},
        {texto:'TRANSCENDIPOLMO', sil:'TRANS·CEN·DI·POL·MO', bncc:'EF05LP05', dica:'nivel 5 — 5 sílabas'},
        {texto:'CIRCUMSTANTRELO', sil:'CIR·CUMS·TAN·TRE·LO', bncc:'EF05LP05', dica:'nivel 5 — 5 sílabas'},
        {texto:'DESCONTREMPLIFAR', sil:'DES·CON·TREM·PLI·FAR', bncc:'EF05LP06', dica:'nivel 5 — prefixo'},
        {texto:'INCOMPRESTILANÇO', sil:'IN·COM·PRES·TI·LAN·ÇO', bncc:'EF05LP06', dica:'nivel 5 — prefixo'},
        {texto:'TRANSFORMIPLAÇAR', sil:'TRANS·FOR·MI·PLA·ÇAR', bncc:'EF05LP05', dica:'nivel 5 — prefixo'},
      ]
    }
  },
  frases: {
    label: '📝 Leitura de Frases',
    badge: 'S+V+O · Progressivo · 1º-5º Ano',
    inst: 'Leia a frase em voz alta:',
    itens: {
      1: [
        {texto:'O gato bebe.', sil:'S+V', bncc:'EF01LP10', dica:'Frase mínima S+V'},
        {texto:'A bola é azul.', sil:'S+V+Adj', bncc:'EF01LP10', dica:'S+V+Adj'},
        {texto:'O pato nada.', sil:'S+V', bncc:'EF01LP10', dica:'Frase mínima S+V'},
        {texto:'A fada voa.', sil:'S+V', bncc:'EF01LP10', dica:'Frase mínima S+V'},
        {texto:'O lobo corre.', sil:'S+V', bncc:'EF01LP10', dica:'Frase mínima S+V'},
        {texto:'A casa é bonita.', sil:'S+V+Adj', bncc:'EF01LP10', dica:'S+V+Adj'},
        {texto:'O menino come pão.', sil:'S+V+O', bncc:'EF01LP10', dica:'S+V+O'},
        {texto:'A menina bebe água.', sil:'S+V+O', bncc:'EF01LP10', dica:'S+V+O'},
      ],
      2: [
        {texto:'O cachorro late muito.', sil:'S+V+Adv', bncc:'EF02LP07', dica:'S+V+Adv'},
        {texto:'A menina pula corda.', sil:'S+V+O', bncc:'EF02LP07', dica:'S+V+O'},
        {texto:'Minha mãe faz bolo doce.', sil:'S+V+O+Adj', bncc:'EF02LP07', dica:'S+V+O+Adj'},
        {texto:'O gato bebe leite frio.', sil:'S+V+O+Adj', bncc:'EF02LP07', dica:'S+V+O+Adj'},
        {texto:'A borboleta voa no jardim.', sil:'S+V+Loc', bncc:'EF02LP07', dica:'S+V+Loc'},
        {texto:'O menino joga bola na rua.', sil:'S+V+O+Loc', bncc:'EF02LP07', dica:'S+V+O+Loc'},
        {texto:'A professora ensina as crianças.', sil:'S+V+O', bncc:'EF02LP07', dica:'S+V+O'},
        {texto:'O sol brilha todos os dias.', sil:'S+V+Adv', bncc:'EF02LP07', dica:'S+V+Adv'},
      ],
      3: [
        {texto:'O pássaro azul voou sobre a árvore.', sil:'S+Adj+V+Loc', bncc:'EF03LP08', dica:'frase expandida'},
        {texto:'As crianças brincaram no parque ontem.', sil:'S+V+Loc+Adv', bncc:'EF03LP08', dica:'adjunto adverbial'},
        {texto:'Minha amiga ganhou um presente surpresa.', sil:'S+V+O+Adj', bncc:'EF03LP08', dica:'S+V+O+Adj'},
        {texto:'O cachorro perdido latiu a noite toda.', sil:'S+Adj+V+Adv', bncc:'EF03LP08', dica:'adjunto adverbial'},
        {texto:'A chuva forte molhou todas as flores.', sil:'S+Adj+V+O', bncc:'EF03LP08', dica:'sujeito com adj'},
        {texto:'Nós fomos ao cinema no final de semana.', sil:'S+V+Loc+Adv', bncc:'EF03LP08', dica:'adjunto adverbial'},
      ],
      4: [
        {texto:'A descoberta científica surpreendeu os pesquisadores do mundo inteiro.', sil:'frase complexa', bncc:'EF04LP09', dica:'frase longa com adj'},
        {texto:'Embora estivesse cansado, o atleta completou a maratona com determinação.', sil:'oração subordinada', bncc:'EF04LP09', dica:'concessiva'},
        {texto:'Os estudantes que se dedicam diariamente obtêm melhores resultados nas avaliações.', sil:'oração relativa', bncc:'EF04LP09', dica:'pronome relativo'},
        {texto:'A preservação do meio ambiente é responsabilidade de toda a sociedade.', sil:'frase nominal', bncc:'EF04LP09', dica:'predicado nominal'},
        {texto:'Quando chegou em casa, a criança encontrou uma carta muito especial.', sil:'oração adverbial', bncc:'EF04LP09', dica:'temporal'},
      ],
      5: [
        {texto:'A biodiversidade da Floresta Amazônica é patrimônio natural da humanidade.', sil:'frase complexa', bncc:'EF05LP10', dica:'vocabulário científico'},
        {texto:'Os direitos e deveres dos cidadãos estão garantidos pela Constituição Federal.', sil:'frase técnica', bncc:'EF05LP10', dica:'vocabulário jurídico'},
        {texto:'Apesar das dificuldades encontradas, a equipe conseguiu superar todos os obstáculos.', sil:'oração concessiva', bncc:'EF05LP10', dica:'concessiva'},
        {texto:'A tecnologia transformou profundamente a maneira como as pessoas se comunicam.', sil:'frase complexa', bncc:'EF05LP10', dica:'vocabulário abstrato'},
        {texto:'Se todas as pessoas colaborassem, o mundo seria um lugar mais justo e igualitário.', sil:'oração condicional', bncc:'EF05LP10', dica:'condicional'},
      ]
    }
  },
  palavras_complexas: {
    label: '🌟 Palavras Complexas',
    badge: 'Polissílabas · 3º-5º Ano',
    inst: 'Leia a palavra em voz alta:',
    itens: {
      1: [
        {texto:'BORBOLETA', sil:'BOR·BO·LE·TA', bncc:'EF01LP04', dica:'4 sílabas'},
        {texto:'MARIPOSA', sil:'MA·RI·PO·SA', bncc:'EF01LP04', dica:'4 sílabas CV'},
        {texto:'TARTARUGA', sil:'TAR·TA·RU·GA', bncc:'EF01LP04', dica:'4 sílabas'},
        {texto:'ABACAXI', sil:'A·BA·CA·XI', bncc:'EF01LP04', dica:'4 sílabas'},
        {texto:'DINOSSAURO', sil:'DI·NOS·SAU·RO', bncc:'EF01LP04', dica:'SS + ditongo AU'},
      ],
      2: [
        {texto:'ELEFANTE', sil:'E·LE·FAN·TE', bncc:'EF02LP03', dica:'4 sílabas'},
        {texto:'CHOCOLATE', sil:'CHO·CO·LA·TE', bncc:'EF02LP05', dica:'CH dígrafo'},
        {texto:'BIBLIOTECA', sil:'BI·BLI·O·TE·CA', bncc:'EF02LP05', dica:'BL encontro'},
        {texto:'PERSONAGEM', sil:'PER·SO·NA·GEM', bncc:'EF02LP05', dica:'4 sílabas'},
        {texto:'TELEVISÃO', sil:'TE·LE·VI·SÃO', bncc:'EF02LP05', dica:'SÃO final'},
      ],
      3: [
        {texto:'TEMPERATURA', sil:'TEM·PE·RA·TU·RA', bncc:'EF03LP07', dica:'5 sílabas'},
        {texto:'COMUNICAÇÃO', sil:'CO·MU·NI·CA·ÇÃO', bncc:'EF03LP06', dica:'sufixo -ÇÃO'},
        {texto:'DESENVOLVIMENTO', sil:'DE·SEN·VOL·VI·MEN·TO', bncc:'EF03LP07', dica:'6 sílabas'},
        {texto:'NECESSIDADE', sil:'NE·CES·SI·DA·DE', bncc:'EF03LP06', dica:'SS + -DADE'},
        {texto:'TRANSFORMAÇÃO', sil:'TRANS·FOR·MA·ÇÃO', bncc:'EF03LP07', dica:'TRANS + -ÇÃO'},
      ],
      4: [
        {texto:'RESPONSABILIDADE', sil:'RES·PON·SA·BI·LI·DA·DE', bncc:'EF04LP05', dica:'7 sílabas'},
        {texto:'SUSTENTABILIDADE', sil:'SUS·TEN·TA·BI·LI·DA·DE', bncc:'EF04LP05', dica:'7 sílabas'},
        {texto:'EXTRAORDINÁRIO', sil:'EX·TRA·OR·DI·NÁ·RIO', bncc:'EF04LP05', dica:'EX + -ÁRio'},
        {texto:'CONSEQUENTEMENTE', sil:'CON·SE·QUEN·TE·MEN·TE', bncc:'EF04LP06', dica:'QU + sufixo'},
        {texto:'INCOMPREENSÍVEL', sil:'IN·COM·PREEN·SÍ·VEL', bncc:'EF04LP06', dica:'prefixo in-'},
      ],
      5: [
        {texto:'CONSTITUCIONAL', sil:'CONS·TI·TU·CI·O·NAL', bncc:'EF05LP05', dica:'vocabulário jurídico'},
        {texto:'BIODIVERSIDADE', sil:'BI·O·DI·VER·SI·DA·DE', bncc:'EF05LP05', dica:'BIO + -DADE'},
        {texto:'CONTEMPORÂNEO', sil:'CON·TEM·PO·RÂ·NE·O', bncc:'EF05LP05', dica:'6 sílabas'},
        {texto:'CIRCUNSTÂNCIA', sil:'CIR·CUNS·TÂN·CI·A', bncc:'EF05LP05', dica:'5 sílabas'},
        {texto:'PERPENDICULAR', sil:'PER·PEN·DI·CU·LAR', bncc:'EF05LP05', dica:'vocabulário matemático'},
      ]
    }
  }
};;

// ══ ESTADO ══
var S = {
  modo: null, qs: [], qi: 0,
  registros: [], // 'certo','hesitou','errou','skip'
  ac: 0, hesitou: 0, er: 0, xp: 0
};

// ══ NAVEGAÇÃO ══
function ir(id){
  document.querySelectorAll('.pg').forEach(function(p){p.classList.remove('ativa');});
  document.getElementById(id).classList.add('ativa');
  window.scrollTo(0,0);
}
function irMenu(){ir('pg-menu');}

function irModo(modo){
  var cfg = BANCO[modo];
  var anoEl = document.getElementById('sel-ano');
  var ano = anoEl ? parseInt(anoEl.value) : 1;
  S.modo = modo;
  S.ano = ano;
  // Pegar itens do ano correto, com fallback ao ano 1
  var itensAno = cfg.itens[ano] || cfg.itens[1] || cfg.itens;
  S.qs = itensAno.slice().sort(function(){return Math.random()-.5;}).slice(0,10);
  S.qi = 0; S.registros = []; S.ac = 0; S.hesitou = 0; S.er = 0; S.xp = 0;
  document.getElementById('j-tot').textContent = S.qs.length;
  // Mostrar ano no header do jogo
  var jAno = document.getElementById('j-ano-badge');
  if (jAno) jAno.textContent = ano + 'º Ano';
  ir('pg-jogo');
  renderItem();
}

// ══ RENDER DO ITEM ══
function renderItem(){
  if(S.qi >= S.qs.length){ finalizar(); return; }
  var q = S.qs[S.qi];
  var cfg = BANCO[S.modo];
  var pct = Math.round(S.qi / S.qs.length * 100);

  document.getElementById('j-num').textContent = S.qi + 1;
  document.getElementById('j-plac').textContent = '✅ '+S.ac+' · ⚡ '+S.hesitou+' · ❌ '+S.er;
  document.getElementById('j-xp').textContent = '+'+S.xp+' XP';
  document.getElementById('j-prog').style.width = pct + '%';

  // Barra de progresso clínico
  var barras = '';
  for(var i=0;i<S.qs.length;i++){
    var cls = 'prog-item';
    if(i < S.registros.length) cls += ' ' + S.registros[i];
    barras += '<div class="'+cls+'"></div>';
  }
  document.getElementById('j-prog-clinico').innerHTML = barras;

  var isFrase = S.modo === 'frases';
  var isPseudo = S.modo === 'pseudopalavras';

  var html =
    '<div class="palavra-card">'+
    '<div class="palavra-badge">'+cfg.badge+'</div>'+
    '<div class="palavra-inst">'+cfg.inst+'</div>'+
    (q.img ? '<span class="palavra-img">'+q.img+'</span>' : '')+
    (isFrase
      ? '<div class="frase-texto">'+q.texto+'</div>'
      : '<div><span class="palavra-texto">'+q.texto+'</span></div>'
    )+
    (q.sil && !isFrase ? '<div class="palavra-sil">'+q.sil+'</div>' : '')+
    '<div class="palavra-dica">'+q.dica+'</div>'+
    '</div>'+

    '<div class="reg-titulo">Como foi a leitura?</div>'+
    '<div class="reg-grid">'+
    '<div class="reg-btn reg-certo" onclick="registrar(\'certo\')">'+
    '✅ Leu<br><span style="font-size:.72rem;font-weight:400">corretamente</span>'+
    '</div>'+
    '<div class="reg-btn reg-hesitou" onclick="registrar(\'hesitou\')">'+
    '⚡ Hesitou<br><span style="font-size:.72rem;font-weight:400">mas acertou</span>'+
    '</div>'+
    '<div class="reg-btn reg-errou" onclick="registrar(\'errou\')">'+
    '❌ Errou<br><span style="font-size:.72rem;font-weight:400">ou não leu</span>'+
    '</div>'+
    '<div class="reg-btn reg-skip" onclick="registrar(\'skip\')">'+
    '⏭️ Pulou<br><span style="font-size:.72rem;font-weight:400">não tentou</span>'+
    '</div>'+
    '</div>';

  document.getElementById('j-item').innerHTML = html;
}

// ══ REGISTRAR RESPOSTA ══
function registrar(tipo){
  // Destacar botão selecionado
  document.querySelectorAll('.reg-btn').forEach(function(b){b.classList.remove('sel');});
  var cls = '.reg-'+tipo;
  var btn = document.querySelector(cls);
  if(btn) btn.classList.add('sel');
  // Bloquear cliques
  document.querySelectorAll('.reg-btn').forEach(function(b){b.onclick=null;});

  S.registros.push(tipo);
  if(tipo==='certo'){S.ac++;S.xp+=10;}
  else if(tipo==='hesitou'){S.hesitou++;S.xp+=5;}
  else if(tipo==='errou'){S.er++;}

  document.getElementById('j-plac').textContent = '✅ '+S.ac+' · ⚡ '+S.hesitou+' · ❌ '+S.er;
  document.getElementById('j-xp').textContent = '+'+S.xp+' XP';

  // Atualizar barra de progresso
  var barras = '';
  for(var i=0;i<S.qs.length;i++){
    var cls2 = 'prog-item';
    if(i < S.registros.length) cls2 += ' ' + S.registros[i];
    barras += '<div class="'+cls2+'"></div>';
  }
  document.getElementById('j-prog-clinico').innerHTML = barras;

  // Avançar automaticamente
  setTimeout(function(){
    S.qi++;
    renderItem();
  }, tipo==='certo' ? 800 : 1200);
}

// ══ FINALIZAR ══
function finalizar(){
  ir('pg-res');
  var tot = S.qs.length;
  var pct = Math.round((S.ac + S.hesitou * 0.5) / tot * 100);
  var cfg = BANCO[S.modo];
  var ano = S.ano || 1;

  document.getElementById('r-tit').textContent = cfg.label;
  document.getElementById('r-sub').textContent = tot + ' itens · ' + S.ac + ' corretos · ' + S.hesitou + ' com hesitação · ' + S.er + ' erros';
  document.getElementById('r-certo').textContent = S.ac;
  document.getElementById('r-hesitou').textContent = S.hesitou;
  document.getElementById('r-errou').textContent = S.er;
  document.getElementById('r-xp').textContent = '+'+S.xp;

  // Registro por item
  var itensHtml = '';
  S.qs.forEach(function(q, i){
    var reg = S.registros[i] || 'skip';
    var tagCls = 'tag-'+reg;
    var tagLabel = {certo:'✅ Correto', hesitou:'⚡ Hesitou', errou:'❌ Errou', skip:'⏭️ Pulou'}[reg];
    itensHtml +=
      '<div class="resumo-row">'+
      '<span class="resumo-key" style="font-size:.82rem">'+q.texto+'</span>'+
      '<span class="palavra-tag '+tagCls+'">'+tagLabel+'</span>'+
      '</div>';
  });
  document.getElementById('r-itens').innerHTML = itensHtml;

  // Insight clínico
  var ia = '🤖 ';
  var nivelLeitura = S.ac >= tot*0.8 ? 'Fluente' : S.ac >= tot*0.6 ? 'Em desenvolvimento' : S.ac >= tot*0.4 ? 'Inicial' : 'Pré-leitor';
  ia += 'Nível de leitura: <b>' + nivelLeitura + '</b>. ';

  if(S.modo === 'palavras_canonicas'){
    if(S.er > tot*0.4) ia += 'Dificuldades com padrão CV — base da alfabetização. Retomar correspondência grafema-fonema com jogos de sílabas.';
    else if(S.hesitou > S.ac) ia += 'Decodificação ainda não automatizada. Ampliar exposição a palavras canônicas para ganhar fluência.';
    else ia += 'Boa leitura de palavras canônicas. Avançar para padrões não canônicos.';
  } else if(S.modo === 'palavras_nao_canonicas'){
    if(S.er > tot*0.4) ia += 'Dificuldades com encontros consonantais e sílabas fechadas. Focar em CVC e CCV com atividades específicas.';
    else ia += 'Decodificação de padrões não canônicos ' + (S.hesitou > S.ac ? 'em desenvolvimento.' : 'consolidada.');
  } else if(S.modo === 'pseudopalavras'){
    if(S.er > tot*0.5) ia += 'Dificuldade na decodificação fonêmica — leitura visual (adivinhação) pode estar ocorrendo. Trabalhar consciência fonêmica sistemática.';
    else ia += 'Boa capacidade de decodificação fonêmica — lê o que nunca viu. Habilidade em consolidação.';
  } else if(S.modo === 'frases'){
    if(S.er > tot*0.4) ia += 'Dificuldades na leitura de frases — possível impacto na compreensão. Trabalhar frases curtas antes de textos.';
    else if(S.hesitou > S.ac) ia += 'Leitura de frases em desenvolvimento. Fluência ainda não automatizada — praticar leitura oral diária.';
    else ia += 'Boa leitura de frases. Avançar para textos curtos e avaliação de compreensão.';
  } else {
    if(S.er > tot*0.4) ia += 'Dificuldades com palavras polissílabas e complexas. Trabalhar consciência silábica e vocabulário.';
    else ia += 'Boa leitura de palavras complexas para o ano avaliado.';
  }

  // Palavras com dificuldade
  var comErro = S.qs.filter(function(q,i){ return S.registros[i]==='errou'; }).map(function(q){return q.texto;});
  if(comErro.length > 0){
    ia += ' Palavras/frases com maior dificuldade: ' + comErro.slice(0,5).join(', ') + '.';
  }

  // Habilidades BNCC com erro
  var bnccErros = {};
  S.qs.forEach(function(q, i){
    if(S.registros[i] === 'errou' && q.bncc){
      bnccErros[q.bncc] = (bnccErros[q.bncc]||0)+1;
    }
  });
  var topBncc = Object.keys(bnccErros).sort(function(a,b){ return bnccErros[b]-bnccErros[a]; });
  if(topBncc.length){
    ia += '<br>⚠️ <b>Habilidades BNCC com erros:</b> ' + topBncc.join(' · ');
  }

  // Benchmark CNCA por ano
  var benchmarks = {
    1: 'CNCA 1º ano: esperado ler palavras CV com automatização até o fim do ano.',
    2: 'CNCA 2º ano: esperado ler palavras canônicas e não canônicas com fluência.',
    3: 'CNCA 3º ano: esperado ler palavras com encontros consonantais e polissílabas.',
    4: 'CNCA 4º ano: esperado ler palavras complexas e frases com estrutura elaborada.',
    5: 'CNCA 5º ano: esperado ler com fluência e compreensão textos de maior complexidade.'
  };
  ia += '<br>📋 ' + (benchmarks[ano] || '');

  document.getElementById('r-ia').innerHTML = ia;
}
