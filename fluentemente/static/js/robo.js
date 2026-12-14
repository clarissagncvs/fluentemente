/* ==========================================================================
   FluenteMente — Robô Mascote (v3)
   Melhorias: transições suaves entre emoções (cross-fade), piscar mais natural,
   micro-expressões, performance otimizada, respeita prefers-reduced-motion.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 1. Tabelas de Emoções e Poses ---------- */

  // Emoções: olhos + boca (+ símbolo, inclinação da cabeça, zzz).
  // Peças novas (v4): olhos normal, feliz, bravo, cansado, piscadinha, surpreso.
  const EMOCOES = {
    normal:     { olhos: 'olhos-normal',      boca: 'boca-sorriso' },
    feliz:      { olhos: 'olhos-feliz',       boca: 'boca-feliz' },
    risada:     { olhos: 'olhos-rindo',       boca: 'boca-risada' },
    empolgado:  { olhos: 'olhos-rindo',       boca: 'boca-dentes' },
    animado:    { olhos: 'olhos-normal',      boca: 'boca-risada',   simbolo: 'estrela' },
    piscadinha: { olhos: 'olhos-piscadinha',  boca: 'boca-feliz' },
    surpreso:   { olhos: 'olhos-surpreso',    boca: 'boca-surpresa', simbolo: 'exclamacao' },
    gritando:   { olhos: 'olhos-surpreso',    boca: 'boca-grito',    simbolo: 'exclamacao' },
    curioso:    { olhos: 'olhos-olhando',     boca: 'boca-o',        simbolo: 'pergunta', incl: 9 },
    atento:     { olhos: 'olhos-normal',      boca: 'boca-reta',     incl: -4 },
    confuso:    { olhos: 'olhos-cansado',     boca: 'boca-reta',     simbolo: 'pergunta', incl: -7 },
    pensando:   { olhos: 'olhos-cansado',     boca: 'boca-reta',     simbolo: 'pergunta', incl: 6 },
    triste:     { olhos: 'olhos-cansado',     boca: 'boca-triste',   incl: -4 },
    tonto:      { olhos: 'olhos-tonto',       boca: 'boca-peixe' },
    bravo:      { olhos: 'olhos-bravo-forte', boca: 'boca-reta' },
    debochado:  { olhos: 'olhos-piscadinha',  boca: 'boca-torto' },
    escondido:  { olhos: 'olhos-dormindo',    boca: 'boca-sorriso' },
    apaixonado: { olhos: 'olhos-apaixonado',  boca: 'boca-feliz',    simbolo: 'coracao' },
    sono:       { olhos: 'olhos-dormindo',    boca: 'boca-bocejo',   zzz: true, incl: 6 },
  };

  // Poses: ângulo de cada braço (graus, horário). 0 = caído ao lado do corpo.
  // A mão já faz parte do desenho do braço, então não há mais imagem de mão.
  const POSES = {
    descansar:  { esq: 0,   dir: 0 },
    acenar:     { esq: 95,  dir: 0,    onda: 'esq' },
    joinha:     { esq: 0,   dir: -35 },
    apontar:    { esq: 0,   dir: -82 },
    apontarEsq: { esq: 82,  dir: 0 },
    comemorar:  { esq: 150, dir: -150, onda: 'ambos' },
    mostrar:    { esq: 0,   dir: -60 },
    cobrir:     { esq: 120, dir: -120, cobre: true },
    pensando:   { esq: 0,   dir: -45 },
  };

  const OLHOS_ABERTOS = ['olhos-normal', 'olhos-surpreso', 'olhos-olhando'];
  const BOCAS_FALANDO = ['boca-o', 'boca-sorriso', 'boca-risada', 'boca-o'];
  const SIMBOLOS = ['exclamacao', 'pergunta', 'coracao', 'estrela'];
  // Pausa entre uma fala e outra para o robô não atropelar as palavras.
  const INTERVALO_ENTRE_FALAS = 900;

  const PASTAS = { olhos: 'olhos', boca: 'bocas' };
  function caminho(nome) {
    const i = nome.indexOf('-');
    const pasta = PASTAS[nome.slice(0, i)];
    return pasta ? `${pasta}/${nome.slice(i + 1)}.png` : `${nome}.png`;
  }

  const html = document.documentElement;
  function semMovimento() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches || html.dataset.movimento === 'reduzido';
  }

  /* ---------- 2. Utilitários de Animação ---------- */

  // Cross-fade suave para troca de imagem (olhos/boca)
  function crossFade(imgEl, novoSrc, duracao = 180) {
    if (semMovimento() || !imgEl) {
      if (imgEl) imgEl.src = novoSrc;
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      // Cria elemento temporário para cross-fade
      const temp = document.createElement('img');
      temp.src = novoSrc;
      temp.style.cssText = `
        position: absolute;
        top: 0; left: 0; width: 100%; height: 100%;
        opacity: 0;
        transition: opacity ${duracao}ms ease;
        pointer-events: none;
      `;
      imgEl.style.transition = `opacity ${duracao}ms ease`;
      imgEl.parentElement.appendChild(temp);

      // Força reflow
      void temp.offsetWidth;

      // Anima
      imgEl.style.opacity = '0';
      temp.style.opacity = '1';

      setTimeout(() => {
        imgEl.src = novoSrc;
        imgEl.style.opacity = '1';
        imgEl.style.transition = '';
        temp.remove();
        resolve();
      }, duracao);
    });
  }

  // Interpolação suave de propriedades CSS customizadas
  function animateCSSVar(el, prop, from, to, duracao = 300, easing = 'cubic-bezier(0.4, 0, 0.2, 1)') {
    if (semMovimento()) { el.style.setProperty(prop, to); return Promise.resolve(); }
    return new Promise((resolve) => {
      const start = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - start) / duracao);
        const eased = progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2; // easeInOutQuad
        const val = from + (to - from) * eased;
        el.style.setProperty(prop, `${val}deg`);
        if (progress < 1) requestAnimationFrame(step);
        else resolve();
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- 3. Robo.iniciar ---------- */

  function iniciar(raiz) {
    if (!raiz) return null;
    const base = raiz.dataset.base;
    const q = (s) => raiz.querySelector(s);
    const el = {
      balao: q('.robo-balao'),
      olhos: q('.r-olhos img'),
      boca: q('.r-boca img'),
      simbolo: q('.r-simbolo'),
      zzz: q('.r-zzz'),
      esq: q('.r-braco-esq'),
      dir: q('.r-braco-dir'),
    };
    let estado = { olhos: 'olhos-normal', boca: 'boca-sorriso' };
    let timerBalao = null;
    let timerSono = null;
    let timerFala = null;
    let timerPose = null;
    let timerPiscar = null;
    let timerOlhar = null;
    let timerFalaPendente = null;
    let fimFala = 0;
    let falaPendente = null;

    const src = (nome) => `${base}${caminho(nome)}`;
    const srcSimbolo = (nome) => `${raiz.dataset.efeitos}${nome}.png`;

    // Pré-carrega assets em idle callback
    function preCarregar() {
      const nomes = new Set(['olhos-dormindo']);
      Object.values(EMOCOES).forEach((e) => { nomes.add(e.olhos); nomes.add(e.boca); });
      BOCAS_FALANDO.forEach((n) => nomes.add(n));
      const carregar = () => {
        nomes.forEach((n) => { new Image().src = src(n); });
        SIMBOLOS.forEach((n) => { new Image().src = srcSimbolo(n); });
      };
      (window.requestIdleCallback || ((f) => setTimeout(f, 1200)))(carregar);
    }

    /* --- Rosto: olhos e boca com cross-fade --- */
    function mostrarBoca(nome) {
      return crossFade(el.boca, src(nome), 150);
    }

    async function emocao(nome) {
      const e = EMOCOES[nome] || EMOCOES.normal;
      clearInterval(timerFala);
      estado = { olhos: e.olhos, boca: e.boca };

      // Adiciona classe para micro-expressões CSS
      const microClasses = ['pensando', 'confuso', 'curioso', 'atento', 'escondido', 'sono'];
      microClasses.forEach(c => raiz.classList.toggle(c, c === nome));

      // Pose específica para "pensando"
      if (nome === 'pensando') {
        pose('pensando');
      }

      // Troca olhos e boca em paralelo com cross-fade
      await Promise.all([
        crossFade(el.olhos, src(e.olhos), 200),
        mostrarBoca(e.boca)
      ]);

      simbolo(e.simbolo || null);
      el.zzz.hidden = !e.zzz;
      await inclinar(e.incl || 0);
      return api;
    }

    function simbolo(nome, ms) {
      if (!nome) { el.simbolo.hidden = true; return api; }
      el.simbolo.src = srcSimbolo(nome);
      el.simbolo.hidden = false;
      // Reinicia animação pop
      el.simbolo.style.animation = 'none'; void el.simbolo.offsetWidth; el.simbolo.style.animation = '';
      if (ms) setTimeout(() => { el.simbolo.hidden = true; }, ms);
      return api;
    }

    /* --- Cabeça e Olhar --- */
    async function inclinar(graus) {
      const atual = parseFloat(raiz.style.getPropertyValue('--incl') || '0');
      await animateCSSVar(raiz, '--incl', atual, graus, 400, 'cubic-bezier(0.3, 1.3, 0.5, 1)');
      return api;
    }

    function olhar(x = 0, y = 0) {
      const lim = (v) => Math.max(-1, Math.min(1, v));
      x = lim(x); y = lim(y);
      raiz.style.setProperty('--ox', `${(x * 1.8).toFixed(2)}%`);
      raiz.style.setProperty('--oy', `${(y * 1.1).toFixed(2)}%`);
      raiz.style.setProperty('--ab', Math.abs(x).toFixed(2));
      return api;
    }

    function seguirPonteiro() {
      if (semMovimento()) return api;
      let ticking = false;
      window.addEventListener('pointermove', (ev) => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const r = raiz.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height * 0.35;
          olhar((ev.clientX - cx) / (window.innerWidth / 2), (ev.clientY - cy) / (window.innerHeight / 2));
          ticking = false;
        });
      }, { passive: true });
      return api;
    }

    /* --- Braços --- */
    function ajustarBraco(lado, ang) {
      const braco = lado === 'esq' ? el.esq : el.dir;
      braco.style.setProperty('--ang', `${ang}deg`);
    }

    function pose(nome) {
      const p = POSES[nome] || POSES.descansar;
      const parado = semMovimento();
      ajustarBraco('esq', p.esq);
      ajustarBraco('dir', p.dir);
      raiz.classList.toggle('cobrindo', !!p.cobre);
      el.esq.classList.toggle('onda', !parado && (p.onda === 'esq' || p.onda === 'ambos'));
      el.dir.classList.toggle('onda', !parado && p.onda === 'ambos');
      raiz.classList.toggle('acenando', p.onda === 'esq');
      return api;
    }

    // Mãos sobre o visor (senha) - transição suave
    async function cobrirOlhos(sim) {
      if (sim) {
        await Promise.all([emocao('escondido'), pose('cobrir')]);
      } else {
        await Promise.all([pose('descansar'), emocao('normal')]);
      }
      return api;
    }

    /* --- Fala --- */
    function mexerBoca(ms) {
      clearInterval(timerFala);
      if (semMovimento() || estado.olhos === 'olhos-sono') return;
      const fim = Date.now() + ms;
      let i = 0;
      timerFala = setInterval(() => {
        if (Date.now() > fim) { clearInterval(timerFala); mostrarBoca(estado.boca); return; }
        mostrarBoca(BOCAS_FALANDO[i++ % BOCAS_FALANDO.length]);
      }, 120); // Ligeiramente mais rápido para sincronia melhor
    }

    function esconderBalao() {
      el.balao.hidden = true;
    }

    function mostrarFala(texto, ms) {
      clearTimeout(timerBalao);
      el.balao.textContent = texto;
      el.balao.hidden = false;
      // Anima entrada do balão
      el.balao.style.animation = 'none'; void el.balao.offsetWidth; el.balao.style.animation = '';
      const duracaoFala = Math.min(ms || 1800, 500 + texto.length * 45);
      mexerBoca(duracaoFala);
      fimFala = Date.now() + (ms || duracaoFala);
      if (ms) timerBalao = setTimeout(esconderBalao, ms);
    }

    // A fala mais recente espera a anterior terminar e respeita um intervalo.
    // Se outra fala chegar nesse meio-tempo, ela substitui a que ainda não começou.
    function falar(texto, ms = 4000) {
      falaPendente = { texto, ms };
      clearTimeout(timerFalaPendente);
      const espera = Math.max(0, fimFala + INTERVALO_ENTRE_FALAS - Date.now());
      timerFalaPendente = setTimeout(() => {
        if (!falaPendente) return;
        const proxima = falaPendente;
        falaPendente = null;
        mostrarFala(proxima.texto, proxima.ms);
      }, espera);
      return api;
    }

    function calar() {
      clearTimeout(timerFalaPendente);
      clearTimeout(timerBalao);
      falaPendente = null;
      esconderBalao();
      return api;
    }

    /* --- Gestos Prontos --- */
    function depois(ms, fn) { clearTimeout(timerPose); timerPose = setTimeout(fn, ms); }

    async function acenar(ms = 2600) {
      await Promise.all([emocao('feliz'), pose('acenar')]);
      depois(ms, () => { pose('descansar'); emocao('normal'); });
      return api;
    }

    async function comemorar(ms = 2400) {
      await Promise.all([emocao('risada'), pose('comemorar')]);
      if (!semMovimento()) { raiz.classList.add('pula'); setTimeout(() => raiz.classList.remove('pula'), 1400); }
      depois(ms, () => { pose('descansar'); emocao('feliz'); });
      return api;
    }

    async function acertou() {
      await Promise.all([emocao('animado'), pose('joinha')]);
      depois(1800, () => { pose('descansar'); emocao('normal'); });
      return api;
    }

    async function errou() {
      await emocao('triste');
      depois(1800, () => emocao('normal'));
      return api;
    }

    /* --- Vida Própria: Piscar e Dormir --- */
    function piscar() {
      clearTimeout(timerPiscar);
      if (!semMovimento() && OLHOS_ABERTOS.includes(estado.olhos)) {
        const antes = estado.olhos;
        crossFade(el.olhos, src('olhos-dormindo'), 80).then(() => {
          setTimeout(() => { if (estado.olhos === antes) crossFade(el.olhos, src(antes), 80); }, 120);
        });
      }
      // Intervalo aleatório mais natural: 3-7 segundos
      timerPiscar = setTimeout(piscar, 3000 + Math.random() * 4000);
    }

    function dormir() { pose('descansar'); emocao('sono'); calar(); return api; }

    function vigiarSono(segundos) {
      const zerar = () => {
        if (estado.olhos === 'olhos-sono') emocao('normal');
        clearTimeout(timerSono);
        timerSono = setTimeout(dormir, segundos * 1000);
      };
      ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((ev) => window.addEventListener(ev, zerar, { passive: true }));
      zerar();
    }

    /* --- Limpeza --- */
    function destruir() {
      clearTimeout(timerBalao);
      clearTimeout(timerSono);
      clearTimeout(timerFala);
      clearTimeout(timerPose);
      clearTimeout(timerPiscar);
      clearTimeout(timerOlhar);
      clearTimeout(timerFalaPendente);
    }

    const api = {
      raiz, emocao, pose, falar, calar, simbolo, acenar, comemorar, acertou, errou, dormir, vigiarSono,
      olhar, inclinar, seguirPonteiro, cobrirOlhos, destruir,
    };

    /* --- Encadeamento: robo.emocao('x').falar('y') espera a anterior terminar --- */
    function encadear(promessa) {
      const cadeia = Promise.resolve(promessa).then(() => api);
      const ponte = { then: cadeia.then.bind(cadeia), catch: cadeia.catch.bind(cadeia) };
      Object.keys(api).forEach((nome) => {
        if (typeof api[nome] !== 'function') return;
        ponte[nome] = (...args) => encadear(cadeia.then(() => api[nome](...args)));
      });
      return ponte;
    }
    Object.keys(api).forEach((nome) => {
      if (typeof api[nome] !== 'function') return;
      const original = api[nome];
      api[nome] = (...args) => encadear(original(...args));
    });

    // Inicialização
    emocao('normal');
    pose('descansar');
    preCarregar();
    timerPiscar = setTimeout(piscar, 2000);
    return api;
  }

  window.Robo = { iniciar, EMOCOES, POSES };
})();