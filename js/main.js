 /* =========================================================
   E.S Imobiliária, scripts
   Cada bloco roda isolado: se um falhar, os outros continuam
   e o erro aparece no console com o nome do bloco.
   ========================================================= */

(() => {
  'use strict';

  const WHATSAPP = '244956432833';
  const STORAGE_FAVORITOS = 'es-favoritos';
  const MAX_COMPARAR = 2;

  /*
    Dados dos imóveis.
    - Os três primeiros vêm das publicações do Instagram (@e.simobiliaria).
    - Os demais são exemplos (ilustrativo: true). Para retirar do site,
      apague o item ou troque ilustrativo para false quando for real.
    - As imagens casa-1 a casa-6 precisam estar na pasta img/.
    - valor: número em KZ, usado na ordenação e no simulador.
  */
  const IMOVEIS = [
    {
      id: 'duplex-oassis',
      finalidade: 'venda',
      tipologia: 'T4+1',
      zona: 'Kilamba',
      titulo: 'Vivenda T4+1 Duplex',
      local: 'Condomínio Oassis, Kilamba Village, Luanda',
      valor: 182000000,
      precoTexto: '182.000.000 KZ',
      nota: 'Pronta a habitar',
      img: 'img/casa-1.jpeg',
      alt: 'Vivenda duplex moderna com varanda de vidro e revestimento em madeira',
      specs: ['4+1 quartos', '4 suítes', '300 m²', '1 WC de apoio'],
      descricao: 'Uma excelente oportunidade para adquirir um imóvel de tipologia familiar numa das zonas residenciais mais procuradas de Luanda. Zona tranquila, segura e ideal para viver com conforto.',
      itens: ['Sala ampla', 'Cozinha', '1 WC de apoio', '4+1 quartos, sendo 4 suítes', '300 m² de área'],
      ilustrativo: false
    },
    {
      id: 't2-jardim-rosas',
      finalidade: 'arrendamento',
      tipologia: 'T2',
      zona: 'Jardin de Rosas',
      titulo: 'Apartamento T2 para arrendamento',
      local: 'Condomínio Jardin de Rosas, Fase 1, Luanda',
      valor: 650000000,
      precoTexto: '650.000.000 KZ',
      nota: 'Negociável',
      img: 'img/casa-2.jpeg',
      alt: 'Fachada amarela de condomínio com estacionamento e árvores',
      specs: ['2 quartos', '1 suíte', 'Cozinha equipada', 'Segurança 24h'],
      descricao: 'Apartamento com dois quartos, sendo uma suíte, num condomínio com segurança 24 horas e estacionamento.',
      itens: ['2 quartos, sendo 1 suíte', 'Sala', 'Cozinha equipada', 'Dispensa', 'WC de apoio', 'Segurança 24h', 'Lugares de estacionamento'],
      ilustrativo: false
    },
    {
      id: 'comercial-kilamba',
      finalidade: 'arrendamento',
      tipologia: 'Comercial',
      zona: 'Kilamba',
      titulo: 'Espaço comercial e de lazer',
      local: 'Kilamba, 500 m depois da clínica Aurora',
      valor: 1000000,
      precoTexto: 'A partir de 1.000.000 KZ',
      nota: 'Consulte condições',
      img: 'img/casa-3.jpeg',
      alt: 'Espaço com piscina, espreguiçadeiras de madeira e relvado sintético',
      specs: ['3 lojas', '2 bares', '4 WC', '1 piscina', '3 quartos suítes'],
      descricao: 'Oportunidade para arrendamento de espaço comercial com piscina, ideal para negócios de lazer e diversão para toda a família.',
      itens: ['3 lojas', '2 bares', '4 WC', '1 piscina', '3 quartos suítes'],
      ilustrativo: false
    },
    {
      id: 'moradia-t3-piscina',
      finalidade: 'venda',
      tipologia: 'T3',
      zona: 'Talatona',
      titulo: 'Moradia T3 com piscina',
      local: 'Talatona, Luanda',
      valor: 240000000,
      precoTexto: '240.000.000 KZ',
      nota: 'Exemplo ilustrativo',
      img: 'img/casa-4.jpeg',
      alt: 'Moradia branca de telhado de barro com piscina e pérgola de madeira',
      specs: ['3 quartos', '2 WC', 'Piscina', 'Pérgola'],
      descricao: 'Moradia térrea com área de piscina, pérgola coberta e jardim, pensada para o lazer em família.',
      itens: ['3 quartos', 'Sala e cozinha integradas', '2 WC', 'Piscina', 'Área de lazer coberta'],
      ilustrativo: true
    },
    {
      id: 'apartamento-t3-mobilado',
      finalidade: 'arrendamento',
      tipologia: 'T3',
      zona: 'Outras zonas',
      titulo: 'Apartamento T3 mobilado',
      local: 'Luanda',
      valor: 380000,
      precoTexto: '380.000 KZ / mês',
      nota: 'Exemplo ilustrativo',
      img: 'img/casa-5.png',
      alt: 'Sala de estar com sofá de couro escuro e piso claro',
      specs: ['3 quartos', 'Mobilado', '2 WC', 'Cozinha equipada'],
      descricao: 'Apartamento mobilado, pronto para morar, com sala ampla e cozinha equipada.',
      itens: ['3 quartos', 'Sala ampla com sofá em couro', 'Cozinha equipada', '2 WC', 'Mobilado'],
      ilustrativo: true
    },
    {
      id: 'moradia-t4-kilamba',
      finalidade: 'venda',
      tipologia: 'T4',
      zona: 'Kilamba',
      titulo: 'Moradia T4 com jardim',
      local: 'Kilamba, Luanda',
      valor: 210000000,
      precoTexto: '210.000.000 KZ',
      nota: 'Exemplo ilustrativo',
      img: 'img/casa-6.png',
      alt: 'Moradia com fachada moderna e jardim',
      specs: ['4 quartos', '3 WC', 'Jardim', 'Garagem'],
      descricao: 'Moradia de quatro quartos com jardim e garagem, em zona residencial tranquila.',
      itens: ['4 quartos', 'Sala e cozinha', '3 WC', 'Jardim', 'Garagem'],
      ilustrativo: true
    }
  ];

  const ZONAS = {
    'Kilamba': 'Zona residencial com vivendas, moradias e espaços comerciais publicados pela nossa equipe.',
    'Talatona': 'Zona com moradias e espaços de lazer. Atendemos compradores e arrendatários que procuram essa região.',
    'Jardin de Rosas': 'Condomínio com apartamentos de tipologia T2, com segurança 24 horas e estacionamento.',
    'Outras zonas': 'Outros imóveis publicados em diferentes pontos de Luanda. Fale com a equipe para conhecer as opções.'
  };

  const TEXTO_SERVICO_ABERTO = 'Fechar';
  const TEXTO_SERVICO_FECHADO = 'Saiba mais';

  /* ---------- Utilidades ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  const esc = (texto) => String(texto).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const normalizar = (t) => String(t)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();

  const waLink = (mensagem) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
  const rotuloFinalidade = (f) => (f === 'venda' ? 'Venda' : 'Arrendamento');
  const imovelPorId = (id) => IMOVEIS.find((im) => im.id === id);
  const fmtKZ = (v) => `${Math.round(v).toLocaleString('pt-BR')} KZ`;
  const hojeISO = () => {
    const agora = new Date();
    agora.setMinutes(agora.getMinutes() - agora.getTimezoneOffset());
    return agora.toISOString().slice(0, 10);
  };

  /** Executa um bloco isolado: se falhar, registra no console e segue. */
  function seguro(nome, fn) {
    try {
      fn();
    } catch (erro) {
      console.error(`[E.S Imobiliária] Falha em "${nome}":`, erro);
    }
  }

  /** Define --i nos filhos de um contêiner, para entrarem um a um. */
  function escalonar(container) {
    if (!container) return;
    Array.from(container.children).forEach((el, i) => el.style.setProperty('--i', String(i)));
  }

  /* ---------- Notificação ---------- */
  let toastTimer = null;
  function toast(mensagem) {
    const el = $('[data-toast]');
    if (!el) return;
    el.textContent = mensagem;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2600);
  }

  /* ---------- Favoritos e comparação ---------- */
  let favoritos = new Set();
  try {
    favoritos = new Set(JSON.parse(localStorage.getItem(STORAGE_FAVORITOS) || '[]'));
  } catch (erro) {
    favoritos = new Set();
  }

  function salvarFavoritos() {
    try {
      localStorage.setItem(STORAGE_FAVORITOS, JSON.stringify([...favoritos]));
    } catch (erro) {
      /* armazenamento indisponível: o site segue sem persistir */
    }
  }

  const comparar = new Set();

  /* ---------- Texto letra por letra ---------- */
  /** Quebra o texto em palavras e letras, para animar uma a uma. */
  function splitEl(el) {
    const texto = el.textContent.trim();
    el.setAttribute('aria-label', texto);
    el.textContent = '';
    let idx = 0;

    texto.split(/(\s+)/).forEach((parte) => {
      if (/^\s+$/.test(parte)) {
        el.appendChild(document.createTextNode(' '));
        return;
      }
      const palavra = document.createElement('span');
      palavra.className = 'word';
      palavra.setAttribute('aria-hidden', 'true');
      Array.from(parte).forEach((letra) => {
        const s = document.createElement('span');
        s.className = 'ch';
        s.style.setProperty('--i', String(idx));
        s.textContent = letra;
        palavra.appendChild(s);
        idx += 1;
      });
      el.appendChild(palavra);
    });
    el.dataset.split = 'ok';
  }

  /** Reinicia a animação letra por letra de um elemento. */
  function tocarSplit(el) {
    el.classList.remove('is-play');
    void el.offsetWidth;
    el.classList.add('is-play');
  }

  /** Escreve o texto como máquina de escrever. */
  function digitar(el, texto) {
    clearTimeout(el._timer);
    el.classList.add('typed');
    el.classList.remove('is-done');
    if (reduceMotion) {
      el.textContent = texto;
      el.classList.add('is-done');
      return;
    }
    let i = 0;
    el.textContent = '';
    const passo = () => {
      i += 1;
      el.textContent = texto.slice(0, i);
      if (i < texto.length) {
        el._timer = setTimeout(passo, 34);
      } else {
        el.classList.add('is-done');
      }
    };
    passo();
  }

  /** Anima um número até o novo valor, sem saltos. */
  function animarNumero(el, alvo, formatar) {
    cancelAnimationFrame(el._raf);
    const de = Number(el.dataset.val) || 0;
    el.dataset.val = String(alvo);
    if (reduceMotion) {
      el.textContent = formatar(alvo);
      return;
    }
    const inicio = performance.now();
    const dur = 520;
    const frame = (agora) => {
      const t = Math.min(1, (agora - inicio) / dur);
      const suave = 1 - Math.pow(1 - t, 3);
      el.textContent = formatar(de + (alvo - de) * suave);
      if (t < 1) el._raf = requestAnimationFrame(frame);
    };
    el._raf = requestAnimationFrame(frame);
  }

  /* ---------- Fotos ausentes ---------- */
  function initFotosAusentes() {
    document.addEventListener('error', (e) => {
      const img = e.target;
      if (!img || img.tagName !== 'IMG') return;
      const caixa = img.closest('.card-media, .slide-media, .modal-media, .compare-table th');
      if (caixa) caixa.classList.add('sem-foto');
    }, true);
  }

  /* ---------- Efeitos do cursor e botões magnéticos ---------- */
  function initCursor() {
    if (reduceMotion || !finePointer) return;
    const glow = $('[data-glow]');
    if (!glow) return;

    document.addEventListener('pointermove', (e) => {
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      glow.classList.add('is-on');
    }, { passive: true });

    document.documentElement.addEventListener('pointerleave', () => glow.classList.remove('is-on'));
  }

  function initMagnetico() {
    if (reduceMotion || !finePointer) return;
    $$('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
        el.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      });
      el.addEventListener('pointerleave', () => { el.style.translate = ''; });
    });
  }

  /* ---------- Cabeçalho, menu e progresso ---------- */
  let atualizarRolagem = () => {};

  function initScrollUI() {
    const header = $('[data-header]');
    const progresso = $('[data-scroll-progress]');
    const topo = $('[data-to-top]');
    const hero = $('[data-hero]');
    const heroMidias = $$('[data-parallax]');
    let aguardando = false;

    atualizarRolagem = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? y / max : 0;

      header.classList.toggle('is-scrolled', y > 24);
      progresso.style.transform = `scaleX(${pct})`;
      topo.classList.toggle('is-visible', y > 600);

      if (hero && !reduceMotion) {
        const r = hero.getBoundingClientRect();
        const deslocamento = Math.max(-140, Math.min(140, -r.top * 0.28));
        heroMidias.forEach((m) => m.style.setProperty('--py', `${deslocamento.toFixed(1)}px`));
      }
      aguardando = false;
    };

    window.addEventListener('scroll', () => {
      if (aguardando) return;
      aguardando = true;
      requestAnimationFrame(atualizarRolagem);
    }, { passive: true });

    topo.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });

    atualizarRolagem();
  }

  function initNav() {
    const botao = $('[data-nav-toggle]');
    const nav = $('[data-nav]');

    botao.addEventListener('click', () => {
      const aberto = nav.classList.toggle('is-open');
      botao.setAttribute('aria-expanded', String(aberto));
    });

    $$('a', nav).forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        botao.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    const links = $$('[data-nav] a[href^="#"]');
    const secoes = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    secoes.forEach((s) => obs.observe(s));
  }

  /* ---------- Hero: slides com letras, legenda digitada e paralaxe ---------- */
  function initHero() {
    const hero = $('[data-hero]');
    const slides = $$('[data-slide]', hero);
    const dotsWrap = $('[data-dots]', hero);
    const progresso = $('[data-progress]', hero);
    const anterior = $('[data-prev]', hero);
    const seguinte = $('[data-next]', hero);
    let atual = 0;

    const dots = slides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot';
      b.setAttribute('aria-label', `Ir para o slide ${i + 1}`);
      b.addEventListener('click', () => ir(i));
      dotsWrap.appendChild(b);
      return b;
    });

    function ir(i) {
      atual = (i + slides.length) % slides.length;
      const ativo = slides[atual];

      slides.forEach((s, k) => {
        s.classList.toggle('is-active', k === atual);
        s.setAttribute('aria-hidden', String(k !== atual));
        if (k !== atual) s.classList.remove('is-play');
      });
      dots.forEach((d, k) => d.classList.toggle('is-active', k === atual));

      const h1 = ativo.querySelector('h1');
      if (h1 && !reduceMotion && h1.dataset.split !== 'ok') splitEl(h1);
      tocarSplit(ativo);

      const legenda = ativo.querySelector('[data-typed]');
      if (legenda) {
        if (!legenda.dataset.full) legenda.dataset.full = legenda.textContent.trim();
        digitar(legenda, legenda.dataset.full);
      }

      progresso.classList.remove('run');
      void progresso.offsetWidth;
      if (!reduceMotion) progresso.classList.add('run');
    }

    progresso.addEventListener('animationend', () => ir(atual + 1));

    const pausar = () => progresso.classList.add('is-paused');
    const retomar = () => progresso.classList.remove('is-paused');
    hero.addEventListener('mouseenter', pausar);
    hero.addEventListener('mouseleave', retomar);
    hero.addEventListener('focusin', pausar);
    hero.addEventListener('focusout', retomar);

    anterior.addEventListener('click', () => ir(atual - 1));
    seguinte.addEventListener('click', () => ir(atual + 1));

    hero.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') ir(atual - 1);
      if (e.key === 'ArrowRight') ir(atual + 1);
    });

    let inicioX = null;
    hero.addEventListener('pointerdown', (e) => { inicioX = e.clientX; });
    hero.addEventListener('pointerup', (e) => {
      if (inicioX === null) return;
      const dx = e.clientX - inicioX;
      inicioX = null;
      if (Math.abs(dx) > 50) ir(dx < 0 ? atual + 1 : atual - 1);
    });

    ir(0);
  }

  /* ---------- Faixa em movimento: acelera com a rolagem ---------- */
  function initMarquee() {
    const faixa = $('[data-marquee]');
    const track = $('[data-marquee-track]');
    if (!faixa || !track) return;

    $$('.marquee-item', track).forEach((item) => {
      const copia = item.cloneNode(true);
      copia.setAttribute('aria-hidden', 'true');
      track.appendChild(copia);
    });

    if (reduceMotion) return;

    let x = 0;
    let vel = 0.7;
    let ultimoY = window.scrollY;
    let dir = -1;
    let pausado = false;

    faixa.addEventListener('pointerenter', () => { pausado = true; });
    faixa.addEventListener('pointerleave', () => { pausado = false; });

    const frame = () => {
      const y = window.scrollY;
      const dy = y - ultimoY;
      ultimoY = y;
      if (dy !== 0) dir = dy > 0 ? -1 : 1;

      const alvo = 0.7 + Math.min(Math.abs(dy), 60) * 0.35;
      vel += (alvo - vel) * 0.08;

      if (!pausado) x += dir * vel;

      const metade = track.scrollWidth / 2;
      if (metade > 0) {
        if (x <= -metade) x += metade;
        if (x > 0) x -= metade;
      }
      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  /* ---------- Revelação ao rolar (com letras nos títulos) ---------- */
  let revealObserver = null;

  function observarRevelacao(raiz = document) {
    $$('.reveal:not(.is-visible)', raiz).forEach((el) => {
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add('is-visible');
    });
    $$('h2[data-split]:not(.is-play)', raiz).forEach((el) => {
      if (revealObserver) revealObserver.observe(el);
      else tocarSplit(el);
    });
  }

  function initReveal() {
    $$('h2[data-split]').forEach((h2) => {
      if (!reduceMotion && h2.dataset.split !== 'ok') splitEl(h2);
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      $$('.reveal').forEach((el) => el.classList.add('is-visible'));
      $$('h2[data-split]').forEach((el) => el.classList.add('is-play'));
      return;
    }

    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.matches('h2[data-split]')) tocarSplit(el);
        else el.classList.add('is-visible');
        revealObserver.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    observarRevelacao(document);
  }

  /* ---------- Catálogo: estado, filtros e cards ---------- */
  const estado = { modo: 'todos', tipologia: 'todas', busca: '', ordenar: 'relevancia' };

  function visivel(im) {
    if (estado.modo === 'venda' || estado.modo === 'arrendamento') {
      if (im.finalidade !== estado.modo) return false;
    }
    if (estado.modo === 'favoritos' && !favoritos.has(im.id)) return false;
    if (estado.tipologia !== 'todas' && im.tipologia !== estado.tipologia) return false;

    if (estado.busca) {
      const texto = normalizar(`${im.titulo} ${im.local} ${im.zona} ${im.tipologia}`);
      const termos = normalizar(estado.busca).split(/\s+/).filter(Boolean);
      if (!termos.every((t) => texto.includes(t))) return false;
    }
    return true;
  }

  function ordenar(lista) {
    if (estado.ordenar === 'menor') return [...lista].sort((a, b) => a.valor - b.valor);
    if (estado.ordenar === 'maior') return [...lista].sort((a, b) => b.valor - a.valor);
    return lista;
  }

  function cardHTML(im) {
    const favorito = favoritos.has(im.id);
    const marcado = comparar.has(im.id);
    const titulo = esc(im.titulo);
    return `
      <article class="card reveal" data-card="${esc(im.id)}">
        <div class="card-media">
          <img src="${esc(im.img)}" alt="${esc(im.alt)}" width="800" height="600" loading="lazy">
          <span class="badge">${rotuloFinalidade(im.finalidade)}</span>
          <button class="fav${favorito ? ' is-on' : ''}" type="button" data-fav="${esc(im.id)}"
                  aria-pressed="${favorito}" aria-label="Guardar ${titulo} nos favoritos">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg>
          </button>
        </div>
        <div class="card-body">
          <p class="card-tipo">${esc(im.tipologia)} · ${esc(im.local)}</p>
          <h3>${titulo}</h3>
          <ul class="specs">${im.specs.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          ${im.ilustrativo ? '<p class="ilustrativo">Imóvel ilustrativo</p>' : ''}
          <div class="card-foot">
            <p class="price"><span>${esc(im.precoTexto)}</span>${im.nota ? `<small>${esc(im.nota)}</small>` : ''}</p>
            <button class="btn btn-small" type="button" data-open="${esc(im.id)}">Ver detalhes</button>
          </div>
          <label class="card-comparar">
            <input type="checkbox" data-compare="${esc(im.id)}" ${marcado ? 'checked' : ''}>
            Comparar este imóvel
          </label>
        </div>
      </article>`;
  }

  function atualizarContagemFavoritos() {
    const el = $('[data-fav-count]');
    if (el) el.textContent = String(favoritos.size);
  }

  function sincronizarChips() {
    $$('[data-filter]').forEach((b) => {
      const ativo = b.dataset.filter === estado.modo;
      b.classList.toggle('is-active', ativo);
      b.setAttribute('aria-pressed', String(ativo));
    });
  }

  function renderGrid() {
    const grid = $('[data-grid]');
    const lista = ordenar(IMOVEIS.filter(visivel));

    grid.innerHTML = lista.map(cardHTML).join('');
    escalonar(grid);
    observarRevelacao(grid);

    const n = lista.length;
    $('[data-count]').textContent = `${n} ${n === 1 ? 'imóvel encontrado' : 'imóveis encontrados'}`;
    $('[data-empty]').hidden = n > 0;
    atualizarContagemFavoritos();
    atualizarBarraComparacao();
    atualizarRolagem();
  }

  function resetarFiltros() {
    estado.modo = 'todos';
    estado.tipologia = 'todas';
    estado.busca = '';
    estado.ordenar = 'relevancia';
    $('[data-busca]').value = '';
    $('[data-tipologia-filter]').value = 'todas';
    $('[data-ordenar]').value = 'relevancia';
    sincronizarChips();
    renderGrid();
  }

  function initCatalogo() {
    $$('[data-filter]').forEach((b) => {
      b.addEventListener('click', () => {
        estado.modo = b.dataset.filter;
        sincronizarChips();
        renderGrid();
      });
    });

    $('[data-tipologia-filter]').addEventListener('change', (e) => {
      estado.tipologia = e.target.value;
      renderGrid();
    });

    $('[data-ordenar]').addEventListener('change', (e) => {
      estado.ordenar = e.target.value;
      renderGrid();
    });

    let tempoBusca = null;
    $('[data-busca]').addEventListener('input', (e) => {
      clearTimeout(tempoBusca);
      tempoBusca = setTimeout(() => {
        estado.busca = e.target.value;
        renderGrid();
      }, 180);
    });

    $$('[data-reset]').forEach((b) => b.addEventListener('click', resetarFiltros));

    const grid = $('[data-grid]');
    grid.addEventListener('click', (e) => {
      const fav = e.target.closest('[data-fav]');
      if (fav) {
        const id = fav.dataset.fav;
        if (favoritos.has(id)) favoritos.delete(id);
        else favoritos.add(id);
        salvarFavoritos();

        if (estado.modo === 'favoritos') {
          renderGrid();
        } else {
          const on = favoritos.has(id);
          fav.classList.toggle('is-on', on);
          fav.setAttribute('aria-pressed', String(on));
          atualizarContagemFavoritos();
        }
        toast(favoritos.has(id) ? 'Imóvel guardado nos favoritos' : 'Imóvel removido dos favoritos');
        return;
      }

      const abrir = e.target.closest('[data-open]');
      if (abrir) abrirModal(abrir.dataset.open, abrir);
    });

    grid.addEventListener('change', (e) => {
      const caixa = e.target.closest('[data-compare]');
      if (!caixa) return;
      const id = caixa.dataset.compare;

      if (caixa.checked) {
        if (comparar.size >= MAX_COMPARAR) {
          caixa.checked = false;
          toast(`Você pode comparar até ${MAX_COMPARAR} imóveis`);
          return;
        }
        comparar.add(id);
      } else {
        comparar.delete(id);
      }
      atualizarBarraComparacao();
    });

    const formHero = $('[data-hero-search]');
    if (formHero) {
      formHero.addEventListener('submit', (e) => {
        e.preventDefault();
        estado.modo = formHero.elements.finalidade.value;
        sincronizarChips();
        renderGrid();
        $('#imoveis').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      });
    }

    renderGrid();
  }

  /* ---------- Barra e modal de comparação ---------- */
  function atualizarBarraComparacao() {
    const barra = $('[data-compare-bar]');
    const texto = $('[data-compare-text]');
    const abrir = $('[data-compare-open]');
    const n = comparar.size;

    barra.hidden = n === 0;
    if (n === 1) texto.textContent = 'Escolha mais 1 imóvel para comparar.';
    if (n === MAX_COMPARAR) texto.textContent = 'Dois imóveis selecionados. Veja a comparação.';
    abrir.disabled = n !== MAX_COMPARAR;
  }

  function abrirComparacao() {
    if (comparar.size !== MAX_COMPARAR) return;
    const [a, b] = [...comparar].map(imovelPorId);
    const linhas = [
      ['Finalidade', (im) => rotuloFinalidade(im.finalidade)],
      ['Tipologia', (im) => im.tipologia],
      ['Local', (im) => im.local],
      ['Preço', (im) => im.precoTexto],
      ['Destaques', (im) => im.specs.join(', ')],
      ['O que inclui', (im) => im.itens.join(', ')]
    ];

    const corpo = linhas.map(([rotulo, fn]) => `
      <tr>
        <th scope="row">${rotulo}</th>
        <td>${esc(fn(a))}</td>
        <td>${esc(fn(b))}</td>
      </tr>`).join('');

    $('[data-compare-body]').innerHTML = `
      <table class="compare-table">
        <thead>
          <tr>
            <th scope="col"></th>
            <th scope="col"><img src="${esc(a.img)}" alt="${esc(a.alt)}" loading="lazy">${esc(a.titulo)}</th>
            <th scope="col"><img src="${esc(b.img)}" alt="${esc(b.alt)}" loading="lazy">${esc(b.titulo)}</th>
          </tr>
        </thead>
        <tbody>${corpo}</tbody>
      </table>`;

    const dialog = $('[data-compare-modal]');
    if (typeof dialog.showModal === 'function') dialog.showModal();
  }

  function initComparacao() {
    $('[data-compare-open]').addEventListener('click', abrirComparacao);

    $('[data-compare-clear]').addEventListener('click', () => {
      comparar.clear();
      $$('[data-compare]').forEach((c) => { c.checked = false; });
      atualizarBarraComparacao();
    });

    const dialog = $('[data-compare-modal]');
    $('[data-compare-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });

    atualizarBarraComparacao();
  }

  /* ---------- Modal de detalhes ---------- */
  let ultimoGatilho = null;

  function abrirModal(id, gatilho) {
    const im = imovelPorId(id);
    const dialog = $('[data-modal]');
    if (!im || !dialog) return;

    ultimoGatilho = gatilho || null;
    const mensagem = `Olá! Tenho interesse no imóvel "${im.titulo}" (${im.precoTexto}). Podem enviar mais informações?`;
    const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(im.local)}`;

    $('[data-modal-body]').innerHTML = `
      <div class="modal-media">
        <img src="${esc(im.img)}" alt="${esc(im.alt)}" width="800" height="600">
      </div>
      <div class="modal-info">
        <p class="kicker">${esc(im.tipologia)} · ${rotuloFinalidade(im.finalidade)}</p>
        <h3 id="modal-titulo">${esc(im.titulo)}</h3>
        <p class="card-tipo">${esc(im.local)}</p>
        <p class="price-lg">${esc(im.precoTexto)}${im.nota ? `<small>${esc(im.nota)}</small>` : ''}</p>
        <p>${esc(im.descricao)}</p>
        <h4>O que inclui</h4>
        <ul class="checks">${im.itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        ${im.ilustrativo ? '<p class="ilustrativo">Imóvel ilustrativo.</p>' : ''}
        <div class="modal-acoes">
          <a class="btn" href="${waLink(mensagem)}" target="_blank" rel="noopener">Tenho interesse</a>
          <a class="link-btn" href="${mapa}" target="_blank" rel="noopener">Ver no mapa</a>
        </div>
      </div>`;

    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  function initModal() {
    const dialog = $('[data-modal]');

    $('[data-modal-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (ultimoGatilho && typeof ultimoGatilho.focus === 'function') ultimoGatilho.focus();
      ultimoGatilho = null;
    });
  }

  /* ---------- Zonas de Luanda, com indicador deslizante ---------- */
  function initZonas() {
    const lista = $('[data-zonas-tabs]');
    const tabs = $$('.zona-tab', lista);
    const indicador = $('[data-zona-ind]', lista);
    const painel = $('[data-zona-painel]');
    const titulo = $('[data-zona-titulo]');
    const texto = $('[data-zona-texto]');
    const total = $('[data-zona-total]');
    const itensEl = $('[data-zona-lista]');
    const botaoVer = $('[data-zona-ver]');
    let zonaAtual = 'Kilamba';

    function moverIndicador(tab) {
      indicador.style.width = `${tab.offsetWidth}px`;
      indicador.style.transform = `translateX(${tab.offsetLeft}px)`;
    }

    function mostrar(zona, focar = false) {
      zonaAtual = zona;
      let ativa = null;
      tabs.forEach((t) => {
        const on = t.dataset.zona === zona;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on) {
          ativa = t;
          if (focar) t.focus();
        }
      });
      if (ativa) moverIndicador(ativa);

      const imoveis = IMOVEIS.filter((im) => im.zona === zona);
      painel.style.animation = 'none';
      void painel.offsetWidth;
      painel.style.animation = '';

      titulo.textContent = zona;
      texto.textContent = ZONAS[zona] || '';
      animarNumero(total, imoveis.length, (v) => String(Math.round(v)));

      itensEl.innerHTML = imoveis.length
        ? imoveis.map((im) => `
            <li>
              <span>${esc(im.titulo)}<small>${esc(im.precoTexto)}</small></span>
              <span class="tag ${im.finalidade === 'venda' ? 'venda' : ''}">${rotuloFinalidade(im.finalidade)}</span>
            </li>`).join('')
        : '<li><span>Nenhum imóvel publicado nesta zona no momento.</span></li>';
    }

    tabs.forEach((t, i) => {
      t.addEventListener('click', () => mostrar(t.dataset.zona));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          mostrar(tabs[(i + 1) % tabs.length].dataset.zona, true);
        }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          mostrar(tabs[(i - 1 + tabs.length) % tabs.length].dataset.zona, true);
        }
      });
    });

    botaoVer.addEventListener('click', () => {
      estado.modo = 'todos';
      estado.tipologia = 'todas';
      estado.busca = zonaAtual;
      estado.ordenar = 'relevancia';
      $('[data-busca]').value = zonaAtual;
      $('[data-tipologia-filter]').value = 'todas';
      $('[data-ordenar]').value = 'relevancia';
      sincronizarChips();
      renderGrid();
      $('#imoveis').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });

    window.addEventListener('resize', () => {
      const ativa = tabs.find((t) => t.classList.contains('is-active'));
      if (ativa) moverIndicador(ativa);
    });

    mostrar('Kilamba');
  }

  /* ---------- Simulador de financiamento, com números animados ---------- */
  function initSimulador() {
    const select = $('[data-sim-imovel]');
    const rangeValor = $('[data-sim-valor-range]');
    const numValor = $('[data-sim-valor]');
    const rangeEntrada = $('[data-sim-entrada-range]');
    const saidaEntrada = $('[data-sim-entrada-out]');
    const prazo = $('[data-sim-prazo]');
    const taxa = $('[data-sim-taxa]');

    const parcela = $('[data-sim-parcela]');
    const barEntrada = $('[data-sim-bar-entrada]');
    const barFinanciado = $('[data-sim-bar-financiado]');
    const valEntrada = $('[data-sim-entrada-valor]');
    const valFinanciado = $('[data-sim-financiado]');
    const total = $('[data-sim-total]');

    const MIN = 5000000;
    const MAX = 500000000;

    const vendas = IMOVEIS.filter((im) => im.finalidade === 'venda');
    select.innerHTML = vendas
      .map((im) => `<option value="${esc(im.id)}">${esc(im.titulo)} (${esc(im.precoTexto)})</option>`)
      .join('') + '<option value="">Outro valor</option>';

    function limitar(v) {
      const n = Number(v);
      if (!Number.isFinite(n)) return MIN;
      return Math.min(MAX, Math.max(MIN, n));
    }

    function calcular() {
      const valor = limitar(numValor.value);
      const entradaPct = Number(rangeEntrada.value);
      const anos = Number(prazo.value);
      const juro = Math.max(0, Number(taxa.value) || 0);

      const entrada = valor * (entradaPct / 100);
      const financiado = valor - entrada;
      const n = anos * 12;
      const r = juro / 100 / 12;
      const prestacao = r === 0
        ? financiado / n
        : (financiado * r) / (1 - Math.pow(1 + r, -n));

      saidaEntrada.textContent = `${entradaPct}%`;
      animarNumero(parcela, prestacao, fmtKZ);
      barEntrada.style.width = `${entradaPct}%`;
      barFinanciado.style.width = `${100 - entradaPct}%`;
      animarNumero(valEntrada, entrada, fmtKZ);
      animarNumero(valFinanciado, financiado, fmtKZ);
      animarNumero(total, prestacao * n + entrada, fmtKZ);
    }

    function definirValor(v) {
      const valor = limitar(v);
      rangeValor.value = String(valor);
      numValor.value = String(valor);
      calcular();
    }

    select.addEventListener('change', () => {
      const im = imovelPorId(select.value);
      if (im) definirValor(im.valor);
    });

    rangeValor.addEventListener('input', () => {
      numValor.value = rangeValor.value;
      select.value = '';
      calcular();
    });

    numValor.addEventListener('input', () => {
      if (numValor.value === '') return;
      rangeValor.value = String(limitar(numValor.value));
      select.value = '';
      calcular();
    });

    numValor.addEventListener('blur', () => definirValor(numValor.value));

    rangeEntrada.addEventListener('input', calcular);
    prazo.addEventListener('change', calcular);
    taxa.addEventListener('input', calcular);

    const primeiro = vendas[0];
    if (primeiro) select.value = primeiro.id;
    definirValor(primeiro ? primeiro.valor : 182000000);
  }

  /* ---------- Serviços expansíveis ---------- */
  function initServicos() {
    $$('[data-servico-toggle]').forEach((botao) => {
      botao.textContent = TEXTO_SERVICO_FECHADO;
      botao.addEventListener('click', () => {
        const detalhe = botao.parentElement.querySelector('[data-servico-detalhe]');
        const aberto = botao.getAttribute('aria-expanded') === 'true';
        botao.setAttribute('aria-expanded', String(!aberto));
        botao.textContent = aberto ? TEXTO_SERVICO_FECHADO : TEXTO_SERVICO_ABERTO;
        detalhe.hidden = aberto;
      });
    });
  }

  /* ---------- Pilares com inclinação 3D (só com mouse) ---------- */
  function initTilt() {
    if (reduceMotion || !finePointer) return;

    $$('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(800px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ---------- Processo em abas, com linha que cresce ---------- */
  function initProcesso() {
    const wrap = $('[data-steps]');
    const abas = $$('[data-step]', wrap);
    const paineis = $$('[data-panel]');
    const barra = $('[data-process-progress]');
    const linha = $('[data-steps-fill]');

    function ativar(i, focar = false) {
      abas.forEach((a, k) => {
        const on = k === i;
        a.classList.toggle('is-active', on);
        a.setAttribute('aria-selected', String(on));
        a.tabIndex = on ? 0 : -1;
        if (on && focar) a.focus();
      });
      paineis.forEach((p, k) => { p.hidden = k !== i; });
      if (barra) barra.style.width = `${((i + 1) / abas.length) * 100}%`;
      if (linha) linha.style.transform = `scaleY(${(0.25 + 0.75 * (i / (abas.length - 1))).toFixed(3)})`;
    }

    abas.forEach((a, i) => {
      a.addEventListener('click', () => ativar(i));
      a.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          ativar((i + 1) % abas.length, true);
        }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          ativar((i - 1 + abas.length) % abas.length, true);
        }
      });
    });

    ativar(0);
  }

  /* ---------- Dúvidas com busca ---------- */
  function initFaq() {
    const campo = $('[data-faq-busca]');
    const itens = $$('[data-faq-item]');
    const vazio = $('[data-faq-vazio]');

    campo.addEventListener('input', () => {
      const termo = normalizar(campo.value);
      let encontrados = 0;

      itens.forEach((item) => {
        const texto = normalizar(item.textContent);
        const mostra = !termo || termo.split(/\s+/).every((t) => texto.includes(t));
        item.hidden = !mostra;
        if (mostra) encontrados += 1;
      });

      vazio.hidden = encontrados > 0;
    });
  }

  /* ---------- Copiar telefone ---------- */
  function initCopiar() {
    $$('[data-copy]').forEach((botao) => {
      botao.addEventListener('click', async () => {
        const texto = botao.dataset.copy;
        try {
          await navigator.clipboard.writeText(texto);
          toast(`Número copiado: ${texto}`);
        } catch (erro) {
          toast('Não foi possível copiar. Selecione o número e copie manualmente.');
        }
      });
    });
  }

  /* ---------- Formulário de contato e visita ---------- */
  function formatarTelefone(valor) {
    const d = valor.replace(/\D/g, '').slice(0, 9);
    return [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9)].filter(Boolean).join(' ');
  }

  function initFormulario() {
    const form = $('[data-form]');
    const interesse = $('[data-interesse]');
    const horaSelect = $('[data-hora]');
    const data = $('[data-data]');
    const camposVisita = $('[data-visita-campos]');
    const telefone = form.elements.telefone;
    const mensagem = form.elements.mensagem;
    const contador = $('[data-contador]');
    const LIMITE = 300;

    interesse.innerHTML = '<option value="Ainda não sei">Ainda não sei, quero conversar</option>' +
      IMOVEIS.map((im) => `<option value="${esc(im.id)}">${esc(im.titulo)}</option>`).join('');

    const opcoesHora = [];
    for (let h = 9; h <= 17; h += 1) {
      const hh = String(h).padStart(2, '0');
      opcoesHora.push(`<option value="${hh}:00">${hh}:00</option>`);
    }
    horaSelect.innerHTML = opcoesHora.join('');

    telefone.addEventListener('input', () => {
      telefone.value = formatarTelefone(telefone.value);
    });

    mensagem.setAttribute('maxlength', String(LIMITE));
    const atualizarContador = () => {
      contador.textContent = `${mensagem.value.length} / ${LIMITE}`;
    };
    mensagem.addEventListener('input', atualizarContador);
    atualizarContador();

    data.min = hojeISO();

    function atualizarTipo() {
      const visita = form.elements.tipo.value === 'visita';
      camposVisita.hidden = !visita;
      if (!visita) {
        data.setAttribute('aria-invalid', 'false');
        $('[data-erro="data"]').textContent = '';
      }
    }
    $$('input[name="tipo"]', form).forEach((t) => t.addEventListener('change', atualizarTipo));
    atualizarTipo();

    function marcarErro(campo, texto) {
      const input = campo === 'data' ? data : form.elements[campo];
      const el = $(`[data-erro="${campo}"]`, form);
      if (el) el.textContent = texto;
      if (input) input.setAttribute('aria-invalid', String(Boolean(texto)));
      return !texto;
    }

    function validar() {
      const nome = form.elements.nome.value.trim();
      const digitos = telefone.value.replace(/\D/g, '');
      let ok = true;

      ok = marcarErro('nome', nome.length < 3 ? 'Informe seu nome completo.' : '') && ok;
      ok = marcarErro('telefone',
        digitos.length !== 9 || !digitos.startsWith('9')
          ? 'Use um número de 9 dígitos, começando por 9.'
          : '') && ok;

      if (form.elements.tipo.value === 'visita') {
        let erroData = '';
        if (!data.value) erroData = 'Escolha a data da visita.';
        else if (data.value < hojeISO()) erroData = 'A data não pode ser anterior a hoje.';
        ok = marcarErro('data', erroData) && ok;
      }
      return ok;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = $('[data-status]');

      if (!validar()) {
        status.textContent = 'Revise os campos destacados.';
        const primeiroErro = form.querySelector('[aria-invalid="true"]');
        if (primeiroErro) primeiroErro.focus();
        return;
      }

      const nome = form.elements.nome.value.trim();
      const tel = telefone.value.trim();
      const opcao = interesse.options[interesse.selectedIndex];
      const imovel = opcao ? opcao.textContent : 'Ainda não sei';
      const obs = mensagem.value.trim();
      const ehVisita = form.elements.tipo.value === 'visita';

      let texto;
      if (ehVisita) {
        const [ano, mes, dia] = data.value.split('-');
        texto = `Olá, sou ${nome} (tel.: ${tel}). Gostaria de agendar uma visita` +
          (interesse.value && interesse.value !== 'Ainda não sei' ? ` ao imóvel "${imovel}"` : '') +
          ` no dia ${dia}/${mes}/${ano} às ${form.elements.hora.value}.`;
      } else {
        texto = `Olá, sou ${nome} (tel.: ${tel}). Quero informações sobre: ${imovel}.`;
      }
      if (obs) texto += ` Mensagem: ${obs}`;

      status.textContent = 'Abrindo o WhatsApp com a sua mensagem...';
      window.open(waLink(texto), '_blank', 'noopener');
      toast(ehVisita ? 'Pedido de visita pronto para enviar' : 'Mensagem pronta para enviar');
    });
  }

  /* ---------- Ano no rodapé ---------- */
  function initAno() {
    const el = $('[data-year]');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ---------- Inicialização ---------- */
  function init() {
    seguro('fotos ausentes', initFotosAusentes);
    seguro('cabeçalho e rolagem', initScrollUI);
    seguro('menu', initNav);
    seguro('destaque do menu', initScrollSpy);
    seguro('hero', initHero);
    seguro('faixa em movimento', initMarquee);
    seguro('cursor e botões magnéticos', () => { initCursor(); initMagnetico(); });
    seguro('revelação ao rolar', initReveal);
    seguro('catálogo', initCatalogo);
    seguro('comparação', initComparacao);
    seguro('modal', initModal);
    seguro('zonas', initZonas);
    seguro('simulador', initSimulador);
    seguro('serviços', initServicos);
    seguro('inclinação dos pilares', initTilt);
    seguro('processo', initProcesso);
    seguro('dúvidas', initFaq);
    seguro('copiar telefone', initCopiar);
    seguro('formulário', initFormulario);
    seguro('ano', initAno);

    ['.pilares', '.servicos', '.sobre-cards', '.faq'].forEach((sel) => {
      seguro(`escalonar ${sel}`, () => escalonar($(sel)));
    });
    seguro('escalonar zonas', () => escalonar($('[data-zona-lista]')));

    seguro('estado inicial', () => {
      sincronizarChips();
      atualizarRolagem();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();