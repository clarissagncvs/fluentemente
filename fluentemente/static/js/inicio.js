/* FluenteMente — página inicial
   1. Busca de atividades
   2. Barra lateral: destacar a seção visível (recolher/abrir está em layout.js)
   3. Robozinho assistente */

document.addEventListener('DOMContentLoaded', () => {
  iniciarBusca();
  iniciarBarraLateral();
  iniciarRobo();
});

/* ---------- 1. Busca ---------- */
function iniciarBusca() {
  const campo = document.getElementById('busca-atividades');
  const aviso = document.getElementById('empty-search');
  const cartoes = [...document.querySelectorAll('.module-card')];
  const main = document.getElementById('conteudo-principal');
  if (!campo) return;

  // Guarda a altura da página antes de filtrar. Sem isso, esconder cartões
  // encurta a página e o navegador sobe a tela para ajustar a rolagem.
  let filtrando = false;
  const medirAltura = () => {
    if (filtrando || !main) return;
    main.style.minHeight = '';
    requestAnimationFrame(() => {
      if (filtrando || !main) return;
      main.style.minHeight = `${main.offsetHeight}px`;
    });
  };
  medirAltura();
  window.addEventListener('resize', medirAltura, { passive: true });
  window.addEventListener('load', medirAltura, { once: true });

  campo.addEventListener('input', () => {
    const termo = campo.value.trim().toLocaleLowerCase('pt-BR');
    filtrando = termo.length > 0;
    let encontrados = 0;

    cartoes.forEach((cartao) => {
      const texto = `${cartao.textContent} ${cartao.dataset.search || ''}`.toLocaleLowerCase('pt-BR');
      const combina = texto.includes(termo);
      cartao.hidden = !combina;
      if (combina) encontrados++;
    });

    if (aviso) aviso.hidden = encontrados !== 0 || termo.length === 0;
    if (!filtrando) medirAltura();
  });
}

/* ---------- 2. Barra lateral ---------- */
function iniciarBarraLateral() {
  const links = [...document.querySelectorAll('.side-link[href^="#"]')];

  Layout.barraLateral();   // recolher/abrir (layout.js)

  // Marca como ativo o link da seção que está na tela
  const marcarAtivo = (id) => {
    links.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
  };

  links.forEach((link) => link.addEventListener('click', () => marcarAtivo(link.getAttribute('href').slice(1))));

  if ('IntersectionObserver' in window) {
    const secoes = links
      .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
      .filter(Boolean);
    const observador = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && marcarAtivo(e.target.id)),
      { rootMargin: '-35% 0px -55% 0px' }
    );
    secoes.forEach((secao) => observador.observe(secao));
  }
}

/* ---------- 3. Robozinho assistente ---------- */
function iniciarRobo() {
  const corpo = document.body;
  const nome = corpo.dataset.nome;
  // Acabou de criar a conta: o Bitó se apresenta (texto vindo do template).
  const saudacao = corpo.dataset.bito
    ? corpo.dataset.saudacao
    : (nome ? `Oi, ${nome}! O que vamos aprender hoje?` : 'Oi! O que vamos aprender hoje?');
  const robo = Layout.assistente({ saudacao });
  if (!robo) return;

  // Comenta a atividade em que o mouse (ou o dedo) está
  document.querySelectorAll('.module-card').forEach((cartao) => {
    const mostrar = () => {
      const nome = cartao.querySelector('strong').textContent;
      const detalhe = cartao.querySelector('small').textContent;
      robo.emocao('animado').falar(`${nome}: ${detalhe}`, 4500);
    };
    cartao.addEventListener('mouseenter', mostrar);
    cartao.addEventListener('focus', mostrar);
    cartao.addEventListener('mouseleave', () => robo.emocao('normal').calar());
  });

  // Busca sem resultado: fica confuso
  const campo = document.getElementById('busca-atividades');
  if (campo) {
    campo.addEventListener('input', () => {
      const vazio = document.getElementById('empty-search');
      if (vazio && !vazio.hidden) robo.emocao('confuso').falar('Hmm, não achei essa. Tente outra palavra!', 3500);
    });
  }

}
