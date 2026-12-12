/* ==========================================================================
   FluenteMente — preferências de acessibilidade
   Guarda as escolhas no navegador (localStorage) e as aplica no <html> como
   atributos data-*, que css/acessibilidade.css transforma em estilo.
   Carregue no <head> (antes do corpo) para não piscar a página.
   API: Acessibilidade.ler(), .salvar(prefs), .aplicar(prefs), .PADRAO
   ========================================================================== */
(function () {
  'use strict';

  const CHAVE = 'fluentemente:acessibilidade';
  const PADRAO = {
    fonteTam: 'normal',     // normal | grande | enorme
    fonte: 'padrao',        // padrao | apoio (Lexend)
    espaco: 'normal',       // normal | amplo
    contraste: 'normal',    // normal | alto
    movimento: 'normal',    // normal | reduzido
    robo: 'on',             // on | off
    regua: 'off',           // on | off
  };

  function ler() {
    try { return Object.assign({}, PADRAO, JSON.parse(localStorage.getItem(CHAVE) || '{}')); }
    catch (e) { return Object.assign({}, PADRAO); }
  }

  function salvar(prefs) {
    try { localStorage.setItem(CHAVE, JSON.stringify(prefs)); } catch (e) { /* modo privado: vale só nesta página */ }
  }

  function carregarFonteDeApoio() {
    if (document.getElementById('fonte-apoio')) return;
    const link = document.createElement('link');
    link.id = 'fonte-apoio';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600&display=swap';
    document.head.appendChild(link);
  }

  function aplicar(p) {
    const h = document.documentElement;
    h.dataset.fonteTam = p.fonteTam;
    h.dataset.fonte = p.fonte;
    h.dataset.espaco = p.espaco;
    h.dataset.contraste = p.contraste;
    h.dataset.movimento = p.movimento;
    h.dataset.robo = p.robo;
    h.dataset.regua = p.regua;
    if (p.fonte === 'apoio') carregarFonteDeApoio();
  }

  // Régua de leitura: faixa amarela que segue o ponteiro
  function iniciarRegua() {
    const regua = document.createElement('div');
    regua.className = 'regua-leitura';
    regua.setAttribute('aria-hidden', 'true');
    document.body.appendChild(regua);
    const mover = (y) => { regua.style.top = `${y - regua.offsetHeight / 2}px`; };
    window.addEventListener('pointermove', (e) => mover(e.clientY), { passive: true });
    window.addEventListener('touchmove', (e) => mover(e.touches[0].clientY), { passive: true });
  }

  window.Acessibilidade = { ler, salvar, aplicar, PADRAO };
  aplicar(ler());
  document.addEventListener('DOMContentLoaded', iniciarRegua);
})();
