/* ==========================================================================
   FluenteMente — guardar o resultado das atividades no histórico do aluno
   Quando robo-atividades.js avisa que a tela de resultado apareceu
   (evento "fluente:resultado"), este arquivo lê os números da tela e:
     - aluno logado   -> salva sozinho no próprio histórico;
     - professor/responsável -> mostra um cartão para escolher o aluno e salvar.
   A configuração vem do Django (jogos/views.py) em <script id="registro-config">.
   ========================================================================== */
(function () {
  'use strict';

  const tag = document.getElementById('registro-config');
  if (!tag) return;
  let cfg;
  try { cfg = JSON.parse(tag.textContent); } catch (e) { return; }

  const CHAVE_ALUNO = 'fluentemente:ultimo-aluno';
  const $ = (id) => document.getElementById(id);
  const texto = (...ids) => { for (const id of ids) { const el = $(id); if (el && el.textContent.trim()) return el.textContent.trim(); } return ''; };
  const numero = (...ids) => { const t = texto(...ids).replace(/[^\d]/g, ''); return t === '' ? null : parseInt(t, 10); };

  function cookie(nome) {
    const par = document.cookie.split('; ').find((c) => c.startsWith(`${nome}=`));
    return par ? decodeURIComponent(par.split('=')[1]) : '';
  }

  // Lê os números que cada atividade já mostra na própria tela de resultado
  function extrair() {
    const acertos = numero('r-ac', 'r-certo', 'res-certas');
    const hesitou = numero('r-hesitou') || 0;
    const erros = numero('r-er', 'r-errou', 'res-erradas');
    let total = acertos !== null && erros !== null ? acertos + hesitou + erros : null;
    let pct = numero('r-pc', 'r-pct', 'res-pct');
    if (pct === null && total) pct = Math.round((acertos / total) * 100);
    const resumo = texto('r-sub', 'res-texto', 'r-tit', 'r-perfil');
    return { acertos, total, pontuacao: pct, resultado: resumo.slice(0, 150) };
  }

  async function enviar(alunoId, dados) {
    const resp = await fetch(cfg.url, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', 'X-CSRFToken': cookie('csrftoken') },
      body: JSON.stringify(Object.assign({ aluno: alunoId, atividade: cfg.atividade.slug }, dados)),
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return resp.json();
  }

  const avisar = (mensagem) => document.dispatchEvent(new CustomEvent('fluente:salvo', { detail: { mensagem } }));

  /* ---------- cartão de escolha do aluno (professor / responsável) ---------- */
  function cartao(dados) {
    const caixa = document.createElement('section');
    caixa.className = 'registro-card';
    caixa.setAttribute('aria-label', 'Salvar resultado no histórico');

    if (!cfg.alunos.length) {
      caixa.innerHTML = `<strong>Salvar no histórico</strong>
        <p>Cadastre um aluno para guardar este resultado.</p>
        <a class="btn-pill btn-purple btn-small" href="${cfg.urlAlunos}">Cadastrar aluno</a>
        <button type="button" class="registro-fechar" aria-label="Fechar">×</button>`;
    } else {
      const opcoes = cfg.alunos.map((a) => `<option value="${a.id}">${a.nome.replace(/</g, '&lt;')}</option>`).join('');
      caixa.innerHTML = `<strong>Salvar no histórico</strong>
        <label for="registro-aluno" class="sr-only">Aluno</label>
        <select id="registro-aluno">${opcoes}</select>
        <button type="button" class="btn-pill btn-yellow btn-small registro-salvar">Salvar resultado</button>
        <button type="button" class="registro-fechar" aria-label="Fechar">×</button>
        <p class="registro-status" role="status"></p>`;
      const select = caixa.querySelector('select');
      try { const ultimo = sessionStorage.getItem(CHAVE_ALUNO); if (ultimo) select.value = ultimo; } catch (e) { /* sem armazenamento */ }
      caixa.querySelector('.registro-salvar').addEventListener('click', async (ev) => {
        const status = caixa.querySelector('.registro-status');
        ev.target.disabled = true;
        status.textContent = 'Salvando...';
        try {
          await enviar(parseInt(select.value, 10), dados);
          try { sessionStorage.setItem(CHAVE_ALUNO, select.value); } catch (e) { /* sem armazenamento */ }
          status.textContent = 'Resultado salvo!';
          avisar('Resultado salvo!');
          setTimeout(() => caixa.remove(), 1800);
        } catch (e) {
          status.textContent = 'Não foi possível salvar. Tente de novo.';
          ev.target.disabled = false;
        }
      });
    }
    caixa.querySelector('.registro-fechar').addEventListener('click', () => caixa.remove());
    document.body.appendChild(caixa);
  }

  document.addEventListener('fluente:resultado', async () => {
    document.querySelectorAll('.registro-card').forEach((c) => c.remove());
    const dados = extrair();
    if (cfg.alunoFixo) {                      // o próprio estudante: salva sem perguntar
      try { await enviar(cfg.alunoFixo, dados); avisar('Resultado salvo!'); }
      catch (e) { avisar('Não consegui salvar agora.'); }
      return;
    }
    cartao(dados);
  });
})();
