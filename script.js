// Abrir sempre no início, sem cair direto numa seção
if ('scrollRestoration' in history) history.scrollRestoration='manual';
if (!location.hash) window.scrollTo(0,0);

// Menu de navegação: destaca a seção atual durante a rolagem suave
const linksMenu = document.querySelectorAll('.menu a');
const secoes = document.querySelectorAll('section[id]');

let ignorarObservadorAte = 0;
const observador = new IntersectionObserver((entradas) => {
  if (Date.now() < ignorarObservadorAte) return;
  entradas.forEach((entrada) => {
    if (!entrada.isIntersecting) return;
    linksMenu.forEach((link) => {
      link.classList.toggle('ativo', link.getAttribute('href') === '#' + entrada.target.id);
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });

secoes.forEach((secao) => observador.observe(secao));
linksMenu.forEach((link) => link.addEventListener('click', () => {
  ignorarObservadorAte = Date.now() + 1200;
  linksMenu.forEach((item) => item.classList.toggle('ativo', item === link));
  link.blur();
}));

// Projetos clicáveis com prévia dentro do portfólio
const projetos = {
  correcting: {
    nome: 'Correcting',
    selo: 'Site ao vivo',
    tema: 'correcting',
    descricao: 'Projeto de correção de redações criado em 2024. Participei da criação do design do site do zero e programei a estrutura com HTML, CSS e JavaScript, além de integrar um chatbot com a API do Google Gemini. Esta versão mantém as cores originais do projeto.',
    sophia: true,
    previa: 'correcting-demo/',
    video: 'https://victoriacunhaportfolio.netlify.app/img/v%C3%ADdeo-correcting.mp4',
    links: [['Abrir em tela cheia', 'correcting-demo/'], ['Ver código no GitHub', 'https://github.com/vicunha1/Correcting']]
  },
  history: {
    nome: "Time History's",
    selo: 'Site ao vivo',
    tema: 'history',
    descricao: 'Site de 2024 que integra tecnologia e educação, com vídeos dos conteúdos de História mais buscados e recomendações de canais populares, numa interface simples e acessível para estudantes.',
    previa: 'https://timehistorys.netlify.app/',
    links: [
      ['Abrir em tela cheia', 'https://timehistorys.netlify.app/'],
      ['Ver código no GitHub', 'https://github.com/vicunha1/Time-Historys']
    ]
  }
};

const painel = document.getElementById('painel');
const cards = document.querySelectorAll('[data-projeto]');

function abrirProjeto(id) {
  const projeto = projetos[id];
  if (!projeto) return;

  const jaAberto = document.querySelector(`[data-projeto="${id}"]`)?.classList.contains('ativo');
  if (jaAberto) {
    cards.forEach((card) => card.classList.remove('ativo'));
    painel.className = 'painel';
    painel.innerHTML = '';
    return;
  }

  cards.forEach((card) => card.classList.toggle('ativo', card.dataset.projeto === id));
  painel.className = 'painel ' + (projeto.tema || '');

  let midia = '';
  if (projeto.sophia) {
    midia = `
      <div class="previa-wrap"><iframe class="previa" src="${projeto.previa}" title="Prévia responsiva do ${projeto.nome}" loading="lazy"></iframe></div>
      <button class="video-card" type="button" data-video="${projeto.video}">
        <img src="img/logo-correcting-marrom.png" alt="">
        <span><strong>Vídeo do projeto original</strong><small>Toque para assistir</small></span>
        <span class="video-play" aria-hidden="true">▶</span>
      </button>`;
  } else if (projeto.previa) {
    midia = `<div class="previa-wrap"><iframe class="previa" src="${projeto.previa}" title="Prévia do projeto ${projeto.nome}" loading="lazy"></iframe></div>`;
  }

  const links = projeto.links
    .map(([texto, url]) => `<a href="${url}" target="_blank" rel="noopener">${texto}</a>`)
    .join('');

  painel.innerHTML = `
    <div class="painel-cabeca">
      <div>
        <h3>${projeto.nome}</h3>
        <p>${projeto.descricao}</p>
      </div>
      <span class="selo">${projeto.selo}</span>
    </div>
    ${midia}
    <div class="painel-acoes">${links}</div>`;

  ajustarPrevia();
  setTimeout(() => {
    const topo = painel.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: Math.max(0, topo), behavior: 'smooth' });
  }, 80);
}

function ajustarPrevia() {
  const wrap = painel.querySelector('.previa-wrap');
  const iframe = painel.querySelector('.previa');
  if (!wrap || !iframe) return;
  const larguraBase = 1280;
  const alturaBase = 820;
  const escala = Math.min(1, wrap.clientWidth / larguraBase);
  iframe.style.width = larguraBase + 'px';
  iframe.style.height = alturaBase + 'px';
  iframe.style.transform = `scale(${escala})`;
  iframe.style.transformOrigin = 'top left';
  wrap.style.height = (alturaBase * escala) + 'px';
}

window.addEventListener('resize', ajustarPrevia);

cards.forEach((card) => {
  card.addEventListener('click', () => { abrirProjeto(card.dataset.projeto); card.blur(); });
});

// Os projetos começam fechados; o painel só abre ao clicar num card

// Caixinha de vídeo do Correcting, igual ao Time History's
const videoModal=document.createElement('div');
videoModal.id='video-modal'; videoModal.hidden=true;
videoModal.innerHTML='<div class="video-caixa"><button id="video-fechar" type="button" aria-label="Fechar vídeo">×</button><video id="video-player" controls playsinline></video></div>';
document.body.appendChild(videoModal);
const videoPlayer=videoModal.querySelector('#video-player');
document.addEventListener('click',(event)=>{
  const card=event.target.closest('[data-video]');
  if(card){videoPlayer.src=card.dataset.video;videoModal.hidden=false;videoPlayer.play().catch(()=>{});}
  if(event.target===videoModal||event.target.id==='video-fechar'){videoModal.hidden=true;videoPlayer.pause();videoPlayer.removeAttribute('src');videoPlayer.load();}
});
document.addEventListener('keydown',(event)=>{if(event.key==='Escape'&&!videoModal.hidden){videoModal.hidden=true;videoPlayer.pause();}});
