/* ==========================================================================
   FluenteMente — Comportamentos Comuns de Páginas de Atividade (v1)
   Base para: leitura_palavras, vocabulario, escrita, fluencia, checklist,
              simais, cf, ran, memoria, tabuada
   ========================================================================== */
(function () {
  'use strict';

  // ---------- Utilitários ----------
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function showScreen(screenId) {
    $$('.screen').forEach(s => {
      const ativa = s.id === screenId;
      s.classList.toggle('active', ativa);
      s.hidden = !ativa;
    });
    // Scroll para o topo ao trocar de tela
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setProgress(current, total) {
    const pct = total > 0 ? Math.round((current / total) * 100) : 0;
    $('#j-num').textContent = current;
    $('#j-tot').textContent = total;
    const fill = $('#j-prog-fill');
    if (fill) fill.style.width = pct + '%';
    const progressBar = $('#game-progress-bar');
    if (progressBar) progressBar.setAttribute('aria-valuenow', pct);
  }

  function updateScore(certo, hesitou, errou) {
    $('#score-certo').querySelector('span').textContent = certo;
    $('#score-hesitou').querySelector('span').textContent = hesitou;
    $('#score-errou').querySelector('span').textContent = errou;
  }

  function updateXP(xp) {
    $('#xp-value').textContent = '+'+xp+' XP';
    $('#game-xp').textContent = '+'+xp+' XP';
    $('#r-xp').textContent = '+'+xp;
  }

  function addClinicalProgressItem(type) {
    const container = $('#clinical-progress');
    if (!container) return;
    const item = document.createElement('div');
    item.className = 'prog-item ' + type;
    container.appendChild(item);
  }

  function renderRegistroItens(itens) {
    const container = $('#r-itens');
    if (!container) return;
    container.innerHTML = '';
    itens.forEach((item, idx) => {
      const div = document.createElement('div');
      div.className = 'registro-item';
      const tagClass = item.tipo || 'skip';
      div.innerHTML = `
        <span class="registro-item-num">${idx + 1}</span>
        <span class="registro-item-content">${item.texto || 'Item ' + (idx + 1)}</span>
        <span class="registro-item-tag ${tagClass}">${tagClass}</span>
      `;
      container.appendChild(div);
    });
  }

  function showResultado(data) {
    // data: { certo, hesitou, errou, xp, itens, titulo, subtitulo, insight }
    $('#r-certo').textContent = data.certo || 0;
    $('#r-hesitou').textContent = data.hesitou || 0;
    $('#r-errou').textContent = data.errou || 0;
    updateXP(data.xp || 0);
    $('#result-title').textContent = data.titulo || 'Atividade concluída!';
    $('#result-subtitle').textContent = data.subtitulo || '';
    renderRegistroItens(data.itens || []);

    const iaBox = $('#r-ia');
    if (data.insight) {
      iaBox.hidden = false;
      iaBox.innerHTML = `
        <svg class="icon icon-md" aria-hidden="true"><use href="#i-lampada"/></svg>
        <div>${data.insight}</div>
      `;
    } else {
      iaBox.hidden = true;
    }

    showScreen('screen-resultado');
  }

  // ---------- Registro Card (Salvar no histórico) ----------
  function initRegistroCard() {
    const card = $('#registro-card');
    const closeBtn = $('#registro-fechar');
    const saveBtn = $('#btn-salvar-registro');
    const alunoSelect = $('#registro-aluno');
    const statusEl = $('#registro-status');
    const resumoEl = $('#registro-resumo');

    if (!card) return;

    // Fechar
    closeBtn?.addEventListener('click', () => {
      card.hidden = true;
    });

    // Mostrar card com dados
    window.RegistroCard = {
      mostrar: (dados) => {
        // dados: { certo, hesitou, errou, xp, alunos: [{id, nome}] }
        card.hidden = false;
        if (resumoEl) {
          resumoEl.textContent = `${dados.certo} corretos · ${dados.hesitou} hesitou · ${dados.errou} errou · ${dados.xp} XP`;
        }
        if (alunoSelect && dados.alunos) {
          alunoSelect.innerHTML = '<option value="">Selecione um aluno…</option>';
          dados.alunos.forEach(a => {
            const opt = document.createElement('option');
            opt.value = a.id;
            opt.textContent = a.nome;
            alunoSelect.appendChild(opt);
          });
        }
        if (statusEl) statusEl.textContent = '';
      },
      esconder: () => card.hidden = true,
      setStatus: (msg, isError = false) => {
        if (statusEl) {
          statusEl.textContent = msg;
          statusEl.style.color = isError ? 'var(--color-error)' : 'var(--color-success)';
        }
      },
      setSaving: (saving) => {
        if (saveBtn) {
          saveBtn.disabled = saving;
          saveBtn.innerHTML = saving
            ? '<span class="spinner" style="width:16px;height:16px;border-width:2px"></span> Salvando…'
            : '<svg class="icon" width="20" height="20" aria-hidden="true"><use href="#i-check"/></svg> Salvar';
        }
      }
    };
  }

  // ---------- Navegação entre telas ----------
  function initNavegacao() {
    // Voltar ao menu do header do jogo
    $('#btn-voltar-menu')?.addEventListener('click', () => showScreen('screen-menu'));

    // Botões do resultado
    $('#btn-nova-atividade')?.addEventListener('click', () => showScreen('screen-menu'));
    $('#btn-voltar-menu-final')?.addEventListener('click', () => showScreen('screen-menu'));

    // Iniciar atividade (botão no config)
    $('#btn-iniciar')?.addEventListener('click', () => {
      if (typeof window.iniciarAtividade === 'function') {
        window.iniciarAtividade();
      }
    });
  }

  // ---------- Inicialização ----------
  function init() {
    initNavegacao();
    initRegistroCard();

    // Expor funções globais para uso nas páginas específicas
    window.AtividadeBase = {
      showScreen,
      setProgress,
      updateScore,
      updateXP,
      addClinicalProgressItem,
      showResultado,
      renderRegistroItens
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();