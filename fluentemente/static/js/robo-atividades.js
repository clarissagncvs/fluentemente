/* ==========================================================================
   Robozinho nas páginas de atividade
   Reage sozinho, sem precisar mexer no JavaScript de cada página:
     1. Cumprimenta ao abrir
     2. Comemora quando um acerto aparece (classe "certa"/"ok")
     3. Fica triste de leve quando aparece um erro (classe "errada"/"err")
     4. Comemora quando a tela de resultado aparece
     5. Avisa quando o resultado foi salvo no histórico
     6. Segue o ponteiro com o olhar e dorme depois de um tempo sem uso
   ========================================================================== */

(function () {
  'use strict';

  const robo = Robo.iniciar(document.querySelector('.assistente-atividade .robo'));
  if (!robo) return;

  const CLASSE_ACERTO = /(^|\s)(certa|ok|acertou)(\s|$)/;
  const CLASSE_ERRO = /(^|\s)(errada|err|errou)(\s|$)/;

  // Telas de resultado dos jogos das crianças (ids usados em templates/pages/).
  // Fluência e checklist são ferramentas do professor, então não entram aqui.
  const TELAS_RESULTADO = ['pg-res', 'pg-resultado', 'resultado'];

  const FRASES_ACERTO = ['Muito bem!', 'Isso mesmo!', 'Você arrasou!', 'Acertou!'];
  const FRASES_ERRO = ['Quase! Vamos tentar de novo.', 'Sem problema, continue!', 'Você consegue!'];
  const sorteia = (lista) => lista[Math.floor(Math.random() * lista.length)];

  let ultimaReacao = 0;
  const podeReagir = () => {
    const agora = Date.now();
    if (agora - ultimaReacao < 1500) return false;
    ultimaReacao = agora;
    return true;
  };

  /* ---------- 1. Cumprimento ---------- */
  setTimeout(() => { robo.acenar(2400).falar('Oi! Vamos praticar?', 3200); }, 700);

  /* ---------- 2 e 3. Acertos e erros ---------- */
  const aoMudarClasse = (alvo, antes) => {
    const agora = typeof alvo.className === 'string' ? alvo.className : '';
    if (CLASSE_ACERTO.test(agora) && !CLASSE_ACERTO.test(antes) && podeReagir()) {
      robo.acertou().falar(sorteia(FRASES_ACERTO), 1800);
    } else if (CLASSE_ERRO.test(agora) && !CLASSE_ERRO.test(antes) && podeReagir()) {
      robo.errou().falar(sorteia(FRASES_ERRO), 2200);
    }
  };

  /* ---------- 4. Tela de resultado ---------- */
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
  const jaVisivel = {};
  const conferirResultado = () => {
    TELAS_RESULTADO.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const agora = visivel(el);
      if (agora && !jaVisivel[id]) {
        robo.comemorar(2600).falar('Terminamos! Bom trabalho!', 3200);
        // Avisa registro-atividade.js, que guarda o resultado no histórico do aluno
        document.dispatchEvent(new CustomEvent('fluente:resultado', { detail: { id } }));
      }
      jaVisivel[id] = agora;
    });
  };
  conferirResultado();   // guarda o estado inicial (tudo escondido)

  /* ---------- Observador ---------- */
  let agendado = false;
  new MutationObserver((mudancas) => {
    mudancas.forEach((m) => { if (m.attributeName === 'class') aoMudarClasse(m.target, m.oldValue || ''); });
    if (!agendado) {                       // confere resultado no máximo uma vez por quadro
      agendado = true;
      requestAnimationFrame(() => { agendado = false; conferirResultado(); });
    }
  }).observe(document.body, {
    subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['class', 'style', 'hidden'],
  });

  /* ---------- 5. Resultado salvo no histórico ---------- */
  document.addEventListener('fluente:salvo', (e) => {
    setTimeout(() => robo.falar(e.detail && e.detail.mensagem ? e.detail.mensagem : 'Resultado salvo!', 2800), 2700);
  });

  /* ---------- 6. Sono e olhar ---------- */
  robo.seguirPonteiro();
  robo.vigiarSono(90);
})();
