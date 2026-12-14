/* ==========================================================================
   FluenteMente — Sistema de Temas Visuais (v2)
   Temas: claro, escuro, alto-contraste, suave.
   - Aplica o tema antes do primeiro paint (partials/tema_inicial.html)
   - Persiste em localStorage (chave fluentemente:tema)
   - Seletor acessível: botões focáveis, setas, Home/End e Escape
   API: Tema.iniciar(), Tema.definir(tema), Tema.obter(), Tema.alternar()
   ========================================================================== */
(function () {
  'use strict';

  const CHAVE_TEMA = 'fluentemente:tema';
  const TEMAS_VALIDOS = ['claro', 'escuro', 'alto-contraste', 'suave'];
  const TEMA_PADRAO = 'claro';
  const ROTULOS = { claro: 'Claro', escuro: 'Escuro', 'alto-contraste': 'Alto contraste', suave: 'Suave' };
  const ICONES_TEMA = {
    claro: '#i-tema',
    escuro: '#i-lua',
    'alto-contraste': '#i-contraste',
    suave: '#i-estrela'
  };
  const CORES_NAVEGADOR = {
    claro: '#eef8f3',
    escuro: '#0f172a',
    'alto-contraste': '#ffffff',
    suave: '#f5f7fa'
  };

  function preferenciaSistema() {
    if (window.matchMedia('(prefers-contrast: more)').matches) return 'alto-contraste';
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'escuro';
    return TEMA_PADRAO;
  }

  function ler() {
    try {
      const salvo = localStorage.getItem(CHAVE_TEMA);
      if (salvo && TEMAS_VALIDOS.includes(salvo)) return salvo;
    } catch (e) { /* localStorage indisponível */ }
    return preferenciaSistema();
  }

  function salvar(tema) {
    try { localStorage.setItem(CHAVE_TEMA, tema); } catch (e) { /* modo privado */ }
  }

  function aplicar(tema) {
    if (!TEMAS_VALIDOS.includes(tema)) tema = TEMA_PADRAO;
    document.documentElement.dataset.tema = tema;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', CORES_NAVEGADOR[tema] || CORES_NAVEGADOR.claro);

    document.dispatchEvent(new CustomEvent('fluentemente:tema', { detail: { tema } }));
  }

  function opcoesDoMenu(menu) {
    return Array.from(menu.querySelectorAll('.theme-option'));
  }

  function atualizarUI(tema) {
    const trigger = document.getElementById('theme-trigger');
    const menu = document.getElementById('theme-menu');
    if (!trigger || !menu) return;

    trigger.setAttribute('aria-label', `Alterar tema visual (atual: ${ROTULOS[tema] || tema})`);

    const icone = trigger.querySelector('use');
    if (icone) icone.setAttribute('href', ICONES_TEMA[tema] || '#i-paleta');

    opcoesDoMenu(menu).forEach((opt) => {
      const ativo = opt.dataset.temaOpcao === tema;
      opt.setAttribute('aria-checked', String(ativo));
      opt.tabIndex = ativo ? 0 : -1;
      const check = opt.querySelector('.theme-check');
      if (check) check.hidden = !ativo;
    });
  }

  function fecharMenu() {
    const trigger = document.getElementById('theme-trigger');
    const menu = document.getElementById('theme-menu');
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  }

  function abrirMenu() {
    const trigger = document.getElementById('theme-trigger');
    const menu = document.getElementById('theme-menu');
    if (!trigger || !menu || !menu.hidden) return;
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    const atual = menu.querySelector('.theme-option[aria-checked="true"]') || menu.querySelector('.theme-option');
    if (atual) atual.focus();
  }

  function ligarUI() {
    const trigger = document.getElementById('theme-trigger');
    const menu = document.getElementById('theme-menu');
    if (!trigger || !menu) return;

    atualizarUI(ler());

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (menu.hidden) abrirMenu();
      else fecharMenu();
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        abrirMenu();
      }
    });

    menu.addEventListener('click', (e) => {
      const opcao = e.target.closest('.theme-option');
      if (!opcao) return;
      definir(opcao.dataset.temaOpcao);
      fecharMenu();
      trigger.focus();
    });

    menu.addEventListener('keydown', (e) => {
      const opcoes = opcoesDoMenu(menu);
      const indice = opcoes.indexOf(document.activeElement);

      if (e.key === 'Escape') {
        e.preventDefault();
        fecharMenu();
        trigger.focus();
        return;
      }
      if (e.key === 'Tab') { fecharMenu(); return; }

      let novo = null;
      if (e.key === 'ArrowDown') novo = indice < 0 ? 0 : (indice + 1) % opcoes.length;
      else if (e.key === 'ArrowUp') novo = indice < 0 ? opcoes.length - 1 : (indice - 1 + opcoes.length) % opcoes.length;
      else if (e.key === 'Home') novo = 0;
      else if (e.key === 'End') novo = opcoes.length - 1;

      if (novo !== null) {
        e.preventDefault();
        opcoes.forEach((o, i) => { o.tabIndex = i === novo ? 0 : -1; });
        opcoes[novo].focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (!trigger.contains(e.target) && !menu.contains(e.target)) fecharMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') fecharMenu();
    });
  }

  function iniciar() {
    aplicar(ler());

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', ligarUI);
    } else {
      ligarUI();
    }

    let temPreferenciaSalva = false;
    try { temPreferenciaSalva = !!localStorage.getItem(CHAVE_TEMA); } catch (e) { /* sem armazenamento */ }

    if (!temPreferenciaSalva) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', (e) => {
        try {
          if (!localStorage.getItem(CHAVE_TEMA)) {
            const novo = e.matches ? 'escuro' : 'claro';
            aplicar(novo);
            atualizarUI(novo);
          }
        } catch (erro) { /* sem armazenamento */ }
      });
      window.matchMedia('(prefers-contrast: more)').addEventListener?.('change', (e) => {
        try {
          if (!localStorage.getItem(CHAVE_TEMA)) {
            const novo = e.matches ? 'alto-contraste' : 'claro';
            aplicar(novo);
            atualizarUI(novo);
          }
        } catch (erro) { /* sem armazenamento */ }
      });
    }

    if (window.Acessibilidade) {
      const prefs = Acessibilidade.ler();
      if (prefs.contraste === 'alto') definir('alto-contraste');
    }
  }

  function definir(tema) {
    if (!TEMAS_VALIDOS.includes(tema)) return;
    salvar(tema);
    aplicar(tema);
    atualizarUI(tema);

    if (window.Acessibilidade) {
      const prefs = Acessibilidade.ler();
      if (tema === 'alto-contraste' && prefs.contraste !== 'alto') {
        prefs.contraste = 'alto';
        Acessibilidade.salvar(prefs);
        Acessibilidade.aplicar(prefs);
      } else if (tema !== 'alto-contraste' && prefs.contraste === 'alto') {
        prefs.contraste = 'normal';
        Acessibilidade.salvar(prefs);
        Acessibilidade.aplicar(prefs);
      }
    }
  }

  function obter() { return document.documentElement.dataset.tema || ler(); }

  function alternar() {
    const ordem = ['claro', 'escuro', 'suave', 'alto-contraste'];
    const atual = obter();
    const indice = ordem.indexOf(atual);
    definir(ordem[(indice + 1) % ordem.length]);
  }

  iniciar();

  window.Tema = { iniciar, definir, obter, alternar, TEMAS_VALIDOS };
})();
