/* FluenteMente — tela de login
   1. Robozinho: reage ao que a pessoa faz (curiosidade, esconder os olhos, alegria)
   2. Mostrar/ocultar a senha
   3. Validação simples antes de enviar
   O envio é um POST normal para o Django (autenticação no servidor); o JavaScript só
   valida o óbvio, anima o robô e então deixa o formulário seguir. */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-login');
  const usuario = document.getElementById('usuario');
  const senha = document.getElementById('senha');
  const botaoVer = document.getElementById('ver-senha');
  const erro = document.getElementById('erro-login');
  if (!form) return;

  // O login usa a imagem estática do mascote, sem camadas: pode não haver robô animado.
  const robo = window.Robo ? Robo.iniciar(document.querySelector('.robo')) : null;
  const usuarioLogado = form.dataset.nome;          // vazio na tela de login
  const erroServidor = erro && !erro.hidden;        // o Django devolveu "usuário ou senha incorretos"
  let enviando = false;

  /* ---------- 1. Robozinho ---------- */
  if (robo) {
    if (erroServidor) {
      robo.emocao('confuso').falar('Hmm, não deu certo. Confira os dados e tente de novo!', 4200);
    } else {
      // Chegada: acena e chama para entrar
      setTimeout(() => { robo.acenar(2800).falar('Oi! Vamos entrar?', 3600); }, 500);
    }

    // Usuário: curioso, e os olhos acompanham o texto sendo digitado
    usuario.addEventListener('focus', () => robo.emocao('curioso').olhar(-0.7, 0.3).falar('Qual é o seu usuário?', 3000));
    usuario.addEventListener('input', () => {
      const progresso = Math.min(usuario.value.length / 16, 1);
      robo.olhar(-0.8 + progresso * 1.6, 0.35);
    });
    usuario.addEventListener('blur', () => {
      robo.olhar(0, 0);
      if (usuario.value.trim() && !senha.value) robo.emocao('atento');
    });

    // Senha: o robô tapa os olhos ("não vou espiar!")
    senha.addEventListener('focus', () => { robo.olhar(0, 0); robo.cobrirOlhos(true).falar('Não vou espiar!', 3000); });
    senha.addEventListener('blur', () => {
      robo.cobrirOlhos(false);
      if (usuario.value.trim() && senha.value) robo.emocao('feliz').falar('Tudo pronto! Pode entrar.', 2600);
    });

    robo.vigiarSono(60);
  }

  /* ---------- 2. Mostrar/ocultar a senha ---------- */
  botaoVer.addEventListener('click', () => {
    const mostrando = senha.type === 'text';
    senha.type = mostrando ? 'password' : 'text';
    botaoVer.setAttribute('aria-pressed', String(!mostrando));
    botaoVer.setAttribute('aria-label', mostrando ? 'Mostrar senha' : 'Ocultar senha');
    if (!robo) return;
    if (!mostrando) { robo.cobrirOlhos(false); robo.emocao('surpreso').falar('Ops, agora eu vi!', 2500); }
    else if (document.activeElement === senha) robo.cobrirOlhos(true).falar('Escondida de novo!', 2000);
  });

  /* ---------- 3. Validação e envio ---------- */
  const mostrarErro = (texto, campo) => {
    erro.textContent = texto;
    erro.hidden = false;
    campo.focus();                                  // o foco muda a fala do robô...
    if (robo) setTimeout(() => robo.cobrirOlhos(false).emocao('confuso').falar(texto, 3200), 60);   // ...por isso ele fala depois
  };

  form.addEventListener('submit', (evento) => {
    if (enviando) return;
    erro.hidden = true;

    if (!usuario.value.trim()) { evento.preventDefault(); return mostrarErro('Digite seu usuário.', usuario); }
    if (!senha.value) { evento.preventDefault(); return mostrarErro('Digite sua senha.', senha); }

    // Tudo preenchido: pequena comemoração e só então envia ao servidor
    evento.preventDefault();
    enviando = true;
    if (robo) robo.cobrirOlhos(false).comemorar(1400).falar('Que bom te ver!', 1200);
    setTimeout(() => form.submit(), 900);
  });
});
