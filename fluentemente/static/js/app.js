/* FluenteMente — páginas internas: menu lateral + robozinho assistente.
   A fala do robô vem de data-saudacao no <body> (bloco "saudacao" de cada template). */
document.addEventListener('DOMContentLoaded', () => {
  Layout.barraLateral();
  Layout.assistente({ saudacao: document.body.dataset.saudacao || 'Oi! Posso ajudar?' });
});
