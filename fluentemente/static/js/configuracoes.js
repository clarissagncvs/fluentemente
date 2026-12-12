/* Configurações: liga os botões de acessibilidade a Acessibilidade (js/acessibilidade.js). */
document.addEventListener('DOMContentLoaded', () => {
  let prefs = Acessibilidade.ler();
  const marcar = () => document.querySelectorAll('.opcoes input').forEach((i) => { i.checked = prefs[i.name] === i.value; });
  marcar();
  document.querySelectorAll('.opcoes input').forEach((i) => i.addEventListener('change', () => {
    prefs[i.name] = i.value;
    Acessibilidade.salvar(prefs);
    Acessibilidade.aplicar(prefs);
  }));
  document.getElementById('restaurar-prefs').addEventListener('click', () => {
    prefs = Object.assign({}, Acessibilidade.PADRAO);
    Acessibilidade.salvar(prefs); Acessibilidade.aplicar(prefs); marcar();
  });
});
