/* ==========================================================================
   FluenteMente — comportamentos do layout compartilhado (v4)
     Layout.barraLateral()        recolher/abrir o menu (lembra a escolha no desktop)
     Layout.assistente(opcoes)    robozinho do canto: cumprimenta e comenta

   Desktop: recolhe para um trilho de ícones (76px) e lembra a preferência.
   Celular: gaveta sobreposta, com trava de rolagem, foco preso e retorno de foco.
   ========================================================================== */
(function () {
  'use strict';

  const CHAVE_LATERAL = 'fluentemente:lateral-fechada';
  const mqMobile = window.matchMedia('(max-width: 900px)');

  function lerFechado() {
    try { return localStorage.getItem(CHAVE_LATERAL) === '1'; } catch (e) { return false; }
  }

  function salvarFechado(fechado) {
    try { localStorage.setItem(CHAVE_LATERAL, fechado ? '1' : '0'); } catch (e) { /* sem armazenamento */ }
  }

  function barraLateral() {
    const layout = document.getElementById('layout');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const botao = document.getElementById('sidebar-toggle');
    const botaoMenu = document.getElementById('menu-button');
    const botaoFechar = document.getElementById('sidebar-close');
    if (!layout || !sidebar) return;

    const botoes = [botao, botaoMenu].filter(Boolean);
    let ultimoFoco = null;

    const estaAberto = () => (mqMobile.matches
      ? layout.classList.contains('sidebar-open')
      : !layout.classList.contains('sidebar-closed'));

    function atualizarBotoes(aberto) {
      botoes.forEach((b) => {
        b.setAttribute('aria-expanded', String(aberto));
        b.setAttribute('aria-label', aberto ? 'Recolher menu de navegação' : 'Abrir menu de navegação');
      });
    }

    function travarPagina(travar) {
      document.body.classList.toggle('menu-aberto', travar);
      if (overlay) overlay.classList.toggle('visible', travar);
    }

    function abrir(opcoes) {
      const salvar = !opcoes || opcoes.salvar !== false;
      if (mqMobile.matches) {
        travarPagina(true);
        sidebar.inert = false;
        layout.classList.add('sidebar-open');
        layout.classList.remove('sidebar-closed');
        ultimoFoco = document.activeElement;
        if (botaoFechar) botaoFechar.focus();
      } else {
        layout.classList.remove('sidebar-closed');
        sidebar.inert = false;
        if (salvar) salvarFechado(false);
      }
      atualizarBotoes(true);
    }

    function fechar(opcoes) {
      const salvar = !opcoes || opcoes.salvar !== false;
      if (mqMobile.matches) {
        // Guarda antes de inert: aplicar inert move o foco para o body
        const focoDentro = sidebar.contains(document.activeElement);
        travarPagina(false);
        layout.classList.remove('sidebar-open');
        sidebar.inert = true;
        if (focoDentro) {
          const valido = ultimoFoco && ultimoFoco !== document.body && document.contains(ultimoFoco);
          const alvo = valido ? ultimoFoco : botaoMenu;
          if (alvo) alvo.focus();
        }
      } else {
        layout.classList.add('sidebar-closed');
        sidebar.inert = false;
        if (salvar) salvarFechado(true);
      }
      atualizarBotoes(false);
    }

    function alternar() {
      if (estaAberto()) fechar();
      else abrir();
    }

    // Estado inicial — a preferência salva vale só para o desktop.
    function aplicarEstadoInicial() {
      layout.dataset.modo = mqMobile.matches ? 'mobile' : 'desktop';
      if (mqMobile.matches) {
        travarPagina(false);
        layout.classList.remove('sidebar-open', 'sidebar-closed');
        sidebar.inert = true;
        atualizarBotoes(false);
      } else {
        travarPagina(false);
        layout.classList.remove('sidebar-open');
        sidebar.inert = false;
        const fechado = lerFechado();
        layout.classList.toggle('sidebar-closed', fechado);
        atualizarBotoes(!fechado);
      }
    }

    botoes.forEach((b) => b.addEventListener('click', alternar));
    if (botaoFechar) botaoFechar.addEventListener('click', () => fechar());
    if (overlay) overlay.addEventListener('click', () => fechar());

    // Escape fecha somente quando o menu está aberto
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && estaAberto()) {
        fechar();
        if (!mqMobile.matches && botao) botao.focus();
      }
    });

    // Foco preso dentro da gaveta aberta (Tab/Shift+Tab)
    sidebar.addEventListener('keydown', (e) => {
      if (!mqMobile.matches || e.key !== 'Tab' || !layout.classList.contains('sidebar-open')) return;
      const focaveis = Array.from(
        sidebar.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.getClientRects().length > 0);
      if (!focaveis.length) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
    });

    // No celular, navegar fecha a gaveta
    sidebar.addEventListener('click', (e) => {
      if (!mqMobile.matches) return;
      if (e.target.closest('.side-link')) {
        window.setTimeout(() => fechar(), 80);
      }
    });

    // Reage à mudança de faixa (o evento de resize cobre emulações que não disparam
    // o "change" da media query).
    function sincronizarModo() {
      const modo = mqMobile.matches ? 'mobile' : 'desktop';
      if (layout.dataset.modo === modo) return;
      aplicarEstadoInicial();
    }
    mqMobile.addEventListener?.('change', sincronizarModo);
    window.addEventListener('resize', sincronizarModo, { passive: true });
    aplicarEstadoInicial();

    // Preferência por menos movimento vira atributo no <html> (usado por vários CSS)
    const mqMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
    const aoMudarMovimento = () => {
      document.documentElement.dataset.movimento = mqMovimento.matches ? 'reduzido' : 'completo';
    };
    aoMudarMovimento();
    mqMovimento.addEventListener?.('change', aoMudarMovimento);
  }

  // Robozinho assistente. opcoes: { saudacao, emocao, olharPonteiro, sono }
  function assistente(opcoes) {
    const config = opcoes || {};
    const robo = window.Robo && Robo.iniciar(document.querySelector('.assistente .robo'));
    if (!robo) return null;
    const saudacao = config.saudacao || 'Oi! Posso ajudar?';
    setTimeout(() => { robo.acenar(2400).falar(saudacao, 4200); }, 700);
    if (config.olharPonteiro !== false) robo.seguirPonteiro();
    robo.vigiarSono(config.sono || 60);
    return robo;
  }

  window.Layout = { barraLateral, assistente };
})();
