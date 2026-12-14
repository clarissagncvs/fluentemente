/* FluenteMente — robô grande das telas de cadastro e senha.
   O login tem o próprio login.js; aqui só entram as páginas que não têm esse formulário.

   Se a página já tem o robô do canto falando, o robô grande só acena para não
   duplicar a fala. No cadastro o robô do canto fica escondido, então ele cumprimenta. */
document.addEventListener('DOMContentLoaded', () => {
  if (!window.Robo) return;
  if (document.getElementById('form-login')) return;

  const el = document.querySelector('.login-wrap .robo');
  if (!el) return;

  const robo = Robo.iniciar(el);
  if (!robo) return;

  robo.seguirPonteiro();
  robo.vigiarSono(70);

  const assistente = document.querySelector('.assistente');
  const temAssistente = assistente && assistente.getClientRects().length > 0;
  if (temAssistente) {
    setTimeout(() => robo.acenar(2400), 600);
  } else {
    setTimeout(() => robo.acenar(2600).falar('Oi! Vamos começar?', 3600), 500);
  }
});
