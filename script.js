const SCREENS = [{
    type: 'text',
    kicker: 'A poética do adormecimento',
    title: 'A Bela que não esperou por um beijo',
    paras: [
      'Você se lembra de como era esperar?',
      'Durante muito tempo, disseram que a Bela Adormecida era uma história sobre esperar por alguém. Mas e se o que aconteceu durante o sono fosse mais importante do que o despertar?'
    ],
    button: 'Era uma vez…'
  },
  {
    type: 'text',
    paras: [
      'Era uma vez, em um reino muito muito distante… uma jovem garota que tinha medo do tempo.',
      'Cada tic e cada toc do relógio pareciam lembrá-la do futuro que a esperava.',
      '“— No seu décimo quinto aniversário, a princesa espetará o dedo na agulha de uma roca de fiar e morrerá!” A velha bruxa havia dito.',
      'E todos lamentaram o destino da Princesa, até que uma fada, decidida a mudar seu infortúnio, proclamou: “— A princesa não morrerá, mas cairá em um sono profundo durante cem anos.”'
    ],
    hotwords: [
      { word: 'tempo', fx: 'clock' },
      { word: 'tic', fx: 'tic' },
      { word: 'toc', fx: 'toc' }
    ]
  },
  {
    type: 'loading',
    seconds: 36,
    message: 'O texto já está aí… mas espera aqui um pouquinho.',
    activity: {
      kind: 'facts',
      facts: [
        'A versão escrita mais conhecida da história foi publicada por Charles Perrault em 1697, na França.',
        'Na versão mais antiga conhecida, de Giambattista Basile (1634), a princesa Talia não acorda com um beijo: ela desperta quando dá à luz gêmeos.',
        'Dormimos cerca de um terço da vida, e é durante o sono que o cérebro organiza memórias e cria sonhos.',
        'A maioria dos sonhos some da memória poucos minutos depois de acordarmos.',
        'Os irmãos Grimm publicaram a sua versão, Dornröschen (A Roseira Brava), em 1812, com a princesa adormecida cercada por espinhos.',
        'Durante o sono REM, a fase em que sonhamos mais, o cérebro fica quase tão ativo quanto quando estamos acordados.'
      ]
    }
  },
  {
    type: 'text',
    paras: [
      'Seus pais haviam feito de tudo para mudar seu destino, queimando e destruindo cada roca pelo caminho.',
      'Ainda assim, conforme a jovem Aurora crescia, seus dias ficavam mais curtos, e seus medos mais compridos.',
      'Se estendendo cada vez mais, como uma linha, um fio de sua vida, que ela continuava a puxar e puxar, esperando que um dia o fim fosse chegar.'
    ],
    hotwords: [
      { word: 'destino', fx: 'spindle' },
      { word: 'roca', fx: 'spin' }
    ]
  },
  {
    type: 'loading',
    seconds: 8,
    message: 'Puxe o fio junto com Aurora. Cada toque é um dia que se estende.',
    activity: {
      kind: 'tap',
      label: 'Puxar o fio',
      rope: true
    }
  },
  {
    type: 'text',
    paras: [
      'E esse dia chegou, tão simples e pacato como todos os dias antes dele. O céu não ameaçava chorar e os pássaros continuavam a cantar.',
      'Porém a princesa não havia de despertar.'
    ],
    hotwords: [
      { word: 'dia', fx: 'sun' },
      { word: 'céu', fx: 'clouds' },
      { word: 'pássaros', fx: 'birds' },
      { word: 'despertar', fx: 'dark' }
    ]
  },
  {
    type: 'loading',
    seconds: 8,
    message: 'Escreva a primeira palavra que vem à sua mente quando pensa em esperar.',
    activity: {
      kind: 'words'
    }
  },
  {
    type: 'text',
    paras: ['E assim, 25 longos anos se passaram.'],
    big: true
  },
  {
    type: 'loading',
    seconds: 25,
    message: 'Vinte e cinco anos passam devagar. Toque no relógio a cada segundo que imaginar.',
    activity: {
      kind: 'counter'
    }
  },
  {
    type: 'text',
    paras: ['E assim, 50 longos anos se passaram.'],
    big: true
  },
  {
    type: 'loading',
    seconds: 50,
    message: 'Respire devagar acompanhando o círculo. Inspire enquanto ele cresce e expire enquanto ele diminui.',
    activity: {
      kind: 'breath'
    }
  },
  {
    type: 'text',
    paras: ['E assim, 75 longos anos se passaram.'],
    big: true
  },
  {
    type: 'loading',
    seconds: 75,
    message: 'Escolha a cor do sonho que Aurora está tendo.',
    activity: {
      kind: 'color'
    }
  },
  {
    type: 'text',
    paras: ['E por fim, 100 longos anos.'],
    big: true
  },
  {
    type: 'loading',
    seconds: 100,
         message: 'Acordar leva um tempo. Toque em acordar e deixe a luz voltar aos poucos.',
    activity: {
      kind: 'wake'
    }
  },
  {
    type: 'text',
    paras: [
      'Quando Aurora despertou, despertou como quem emerge das profundezas de um lago.',
      'Desorientada e perdida pelo novo velho mundo a sua volta, a Princesa mal notou a presença de um jovem Príncipe à sua espera.',
      'Quando enfim notou o rapaz, que se pôs a declarar seu verdadeiro amor: “— Por ti esperei, minha bela e doce Aurora. A maldição foi quebrada e livre você está, podemos enfim viver felizes para sempre em outro lugar!”.'
    ]
  },
  {
    type: 'game',
    message: 'Aurora ainda está voltando de um lugar muito fundo, e tenta juntar as palavras que se perderam no caminho. Ajude-a a juntar as letras iguais.',
    seconds: 40
  },
  {
    type: 'text',
    paras: [
      'A princesa sorriu gentilmente, agradecida pelo carinho do rapaz.',
      'Porém Aurora não havia apenas dormido por 100 anos.',
      'Ela havia sonhado também.'
    ]
  },
  {
    type: 'loading',
    seconds: 8,
    message: 'Que reinos distantes você visitaria em um sonho? Desenhe o seu.',
    activity: {
      kind: 'draw'
    }
  },
  {
    type: 'text',
         paras: ['Sonhado com reinos distantes, cores vibrantes e risadas contagiantes.'],
     typewriter: true,
    big: true,
    compact: true
  },
  {
    type: 'loading',
    seconds: 8,
    message: 'Toque nas pétalas e dê cor às risadas de Aurora.',
    activity: {
      kind: 'petals'
    }
  },
  {
     type: 'text',
     paras: ['Sonhado com as flores, com os pássaros e com os prados.'],
     typewriter: true,
     big: true,
     compact: true
   },
  {
    type: 'loading',
    seconds: 8,
         message: 'Clique para fazer os campos florescerem.',
         activity: {
       kind: 'tap',
       flowerStamp: true
     }
  },
  {
    type: 'text',
    paras: [
      '100 anos haviam se passado, mas a garota não havia esperado.',
      'E em seus sonhos, nenhum Príncipe havia participado.'
    ]
  },
  {
    type: 'loading',
    seconds: 40,
    message: 'Enquanto o dia passa, o fim da história se aproxima. Respire e espere mais um instante enquanto o céu se ilumina.',
    dayCycle: true
  },
  {
    type: 'text',
    paras: [
      'Aurora se levantou, e quando o fez, levantou-se decidida a viver aquilo que havia sonhado.',
      'Não havia tempo a perder, apenas uma vida para viver.'
    ],
    button: 'E viveram felizes para sempre…',
    ending: true
  },
  {
    type: 'final'
  }
];

const READING_WPM = 200;
const SECONDS_IN_100_YEARS = 100 * 365.25 * 24 * 3600;
const COLORS = ['#f6ad55', '#68d391', '#9f7aea', '#63b3ed', '#fc8181'];

// Palavras digitadas viram um papel de parede de fundo
const WALL_FONTS = ["'Special Elite', monospace", "'Roboto Slab', serif", "'Open Sans', sans-serif", "'Dancing Script', cursive", "'Playfair Display', serif", "'Caveat', cursive"];
const WALL_COLORS = ['#6b5b95', '#e07a5f', '#3d9970', '#d4a017', '#d64f7a', '#3a86ff', '#8e6c52'];

function getWall() {
  let wall = document.getElementById('wall');
  if (!wall) {
    wall = document.createElement('div');
    wall.id = 'wall';
    wall.className = 'fixed inset-0 overflow-hidden pointer-events-none z-0';
    document.body.prepend(wall);
  }
  return wall;
}

function addWallWord(word) {
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const span = document.createElement('span');
  span.textContent = word;
  span.style.cssText = [
    'position:absolute',
    `left:${Math.random() * 92}%`,
    `top:${Math.random() * 94}%`,
    `font-size:${14 + Math.random() * 34}px`,
    `font-family:${pick(WALL_FONTS)}`,
    `color:${pick(WALL_COLORS)}`,
    'opacity:0.3',
    `transform:rotate(${-20 + Math.random() * 40}deg)`,
    'white-space:nowrap'
  ].join(';');
  getWall().appendChild(span);
}

const app = document.getElementById('app');
let current = 0;
let timer = null;
// O relógio começa na tela inicial e só reinicia quando o leitor começa outra leitura.
let startTime = Date.now();

// Conta uma vez os textos da história, as mensagens das esperas e as curiosidades.
// Controles repetidos, como “Continuar”, não fazem parte do total.
const storyWords = SCREENS.reduce((sum, screen) => {
  const texts = [screen.kicker, screen.title, ...(screen.paras || []), screen.message,
    ...(screen.activity?.facts || [])];
  return sum + texts.filter(Boolean).join(' ').split(/\s+/).filter(Boolean).length;
}, 0);

// Escurecimento da tela: começa em "25 longos anos" (ou antes, se o leitor clicar em "despertar")
const DARK_FROM = SCREENS.findIndex(s => s.paras && s.paras[0] === 'E assim, 25 longos anos se passaram.');
const WAKE_AT = SCREENS.findIndex(s => s.activity && s.activity.kind === 'wake');

function getFxLayer() {
  let layer = document.getElementById('fx');
  if (!layer) {
    layer = document.createElement('div');
    layer.id = 'fx';
    layer.className = 'fixed inset-0 overflow-hidden pointer-events-none z-0';
    document.body.prepend(layer);
  }
  return layer;
}

function getNight() {
  return document.querySelector('#fx [data-fx="dark"]');
}

// Cria o escurecimento com fade (se ainda não existir)
function darken() {
  let night = getNight();
  if (!night) {
    const layer = getFxLayer();
    night = document.createElement('div');
    night.dataset.fx = 'dark';
    night.dataset.level = 1;
    night.className = 'absolute inset-0 bg-[#1d1a22]';
    night.style.opacity = 0;
    night.style.transition = 'opacity 4s ease-in-out';
    layer.appendChild(night);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      night.style.opacity = night.dataset.level;
    }));
  }
  return night;
}

// Remove os desenhos da tela anterior, mas mantém o escurecimento
function clearFx() {
  const layer = document.getElementById('fx');
  if (!layer) return;
  Array.from(layer.children).forEach(el => {
    if (el.dataset.fx !== 'dark') el.remove();
  });
}

function syncNight(index) {
  if (index === 0 || index > WAKE_AT) {
    getNight()?.remove();
    return;
  }
  if (index >= DARK_FROM) darken();
}

// Texto fica claro quando a tela está escura, e volta ao padrão quando clareia
function applyTone(sec) {
  if (!sec) return;
  const night = getNight();
  const dark = night && Number(night.dataset.level || 0) > 0.5;
  sec.style.color = dark ? '#f6f3ee' : '';
  sec.style.setProperty('--color-muted', dark ? '#c9c3d1' : '');
}

function show(index) {
  clearInterval(timer);
  current = index;
  runId++;
  document.querySelectorAll('.flower-stamp').forEach(flower => flower.remove());
  document.getElementById('rope')?.remove();
  clearFx();
  syncNight(index);
  if (index === 0) {
    years = 0;
    savedSketch = null;
    document.getElementById('sketch')?.remove();
  }
  app.style.position = 'relative';
  app.style.zIndex = '1';
  const s = SCREENS[index];
  // O desenho de fundo aparece só na tela do desenho centralizado e some nas seguintes
  if (!s.compact) document.getElementById('sketch')?.remove();
  // O papel de parede aparece só nas telas de palavras e é limpo nas demais
  const isWords = s.type === 'loading' && s.activity && s.activity.kind === 'words';
  if (!isWords) getWall().innerHTML = '';
  app.innerHTML = '';
  window.scrollTo(0, 0);

  if (s.type === 'text') renderText(s);
  else if (s.type === 'loading') renderLoading(s);
  else if (s.type === 'game') renderGame(s);
  else renderFinal();
  renderBackButton(index);
}

// Botão no canto superior esquerdo para voltar à tela anterior
function renderBackButton(index) {
  document.getElementById('back-btn')?.remove();
  if (index === 0 || SCREENS[index].type === 'final') return;
  const btn = document.createElement('button');
  btn.id = 'back-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Voltar');
  btn.className = 'fixed top-4 left-4 z-50 flex items-center gap-2 px-4 py-2 rounded-[var(--radius)] bg-[var(--color-surface)] text-[var(--color-primary)] shadow-md font-body text-sm font-semibold hover:opacity-80 transition';
  btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>Voltar';
  btn.addEventListener('click', () => show(current - 1));
  document.body.appendChild(btn);
}

function next() {
  show(current + 1);
}

// Quebra o texto em versos: cada vírgula abre uma nova linha, alternando recuos
function poemLines(p) {
  return p.split(/(?<=,)\s+/)
    .map((l, i) => `<span class="block ${i % 2 ? 'md:ml-12' : ''}">${l}</span>`)
    .join('');
}

// Controle das animações: runId cancela animações de telas anteriores
let runId = 0;
// Anos já exibidos na história, para contar a partir deles
let years = 0;
// Desenho feito pelo leitor (PNG), que aparece no fundo das telas seguintes
let savedSketch = null;

function countUp(el, from, to, id) {
  const steps = Math.abs(to - from);
  if (steps === 0) return;
  const dir = to > from ? 1 : -1;
  const duration = 900;
  let v = from;
  const tick = () => {
    if (id !== runId) return;
    v += dir;
    el.textContent = v;
    if (v !== to) setTimeout(tick, duration / steps);
  };
  setTimeout(tick, duration / steps);
}

// Digita cada letra em sequência; nos anos, o número faz a contagem
function typeParagraphs(container, s) {
  const id = runId;
  const queue = [];

  s.paras.forEach(p => {
    const el = document.createElement('p');
    el.className = s.big
      ? (s.compact ? 'font-heading text-sm md:text-base leading-snug mb-0 text-center md:whitespace-nowrap' : 'font-heading text-3xl md:text-4xl leading-snug mb-8')
             : 'typewriter text-lg md:text-xl leading-loose mb-8';
    if (s.typewriter) {
      el.classList.remove('font-heading');
      el.classList.add('typewriter');
    }
    container.appendChild(el);

    // Só os trechos com número usam a contagem; os demais são digitados normalmente
    const m = s.big ? p.match(/\d+/) : null;
    const raw = m ? p.replace(/\d+/, '\u0000') : p;
    const target = m ? Number(m[0]) : undefined;
    const lines = s.big ? [raw] : raw.split(/(?<=,)\s+/);

    lines.forEach((line, i) => {
      const block = document.createElement('span');
      block.className = 'block' + (!s.big && i % 2 ? ' md:ml-12' : '');
      el.appendChild(block);

      // Palavras clicáveis ficam dentro de um marcador próprio
      line.split(hotRe(s)).forEach((part, j) => {
        const hot = s.hotwords && j % 2 === 1 ?
          s.hotwords.find(h => h.word.toLowerCase() === part.toLowerCase()) : null;
        let host = block;
        if (hot) {
          host = document.createElement('span');
          host.className = 'hot cursor-pointer underline decoration-dotted underline-offset-4';
          host.addEventListener('click', () => reveal(hot.fx));
          block.appendChild(host);
        }

        for (const ch of part) {
          const span = document.createElement('span');
          span.style.opacity = 0;
          if (ch === '\u0000') {
            span.textContent = String(years);
            queue.push({ el: span, from: years, target });
          } else {
            span.textContent = ch;
            queue.push({ el: span });
          }
          host.appendChild(span);
        }
      });
    });
  });

  let i = 0;
  const step = () => {
    if (id !== runId || i >= queue.length) return;
    const item = queue[i++];
    item.el.style.opacity = 1;
    if (item.target !== undefined) {
      countUp(item.el, item.from, item.target, id);
      years = item.target;
      setTimeout(step, 1000);
    } else {
      setTimeout(step, item.el.textContent === ' ' ? 15 : 32);
    }
  };
  step();
}

// Palavras clicáveis da tela (com fronteira de palavra, inclusive para acentos)
function hotRe(s) {
  if (!s.hotwords) return /(?!)/;
  const words = s.hotwords.map(h => h.word).join('|');
  return new RegExp(`((?<!\\p{L})(?:${words})(?!\\p{L}))`, 'iu');
}

const FX = {
  clock: `
    <svg class="absolute inset-0 m-auto text-[var(--color-primary)] opacity-30" viewBox="0 0 200 200" width="360" height="360" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
      <circle cx="100" cy="100" r="92"/>
      <path d="M100 14v12M100 174v12M14 100h12M174 100h12"/>
      <line id="clock-hour" x1="100" y1="100" x2="100" y2="60" stroke-width="5" style="transform-origin:100px 100px;transition:transform .5s ease"/>
      <line id="clock-sec" x1="100" y1="115" x2="100" y2="30" stroke-width="2" style="transform-origin:100px 100px;transition:transform .3s ease"/>
      <circle cx="100" cy="100" r="4" fill="currentColor"/>
    </svg>`,
  sun: `
    <svg class="fx-sun text-[var(--color-primary)] opacity-70" viewBox="0 0 200 200" width="200" height="200" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
      <circle cx="100" cy="100" r="46"/>
      <path d="M100 20v18M100 162v18M20 100h18M162 100h18M42 42l13 13M145 145l13 13M158 42l-13 13M55 145l-13 13"/>
    </svg>`,
  clouds: [
    ['4%', '2%', '26vw', 0],
    ['38%', '52%', '22vw', 4],
    ['66%', '6%', '20vw', 8]
  ].map(([top, left, w, d]) => `
    <svg class="fx-cloud text-[var(--color-primary)]" style="top:${top};left:${left};width:${w};min-width:160px" viewBox="0 0 200 100">
      <path d="M40 80a30 30 0 0 1 10-58a40 40 0 0 1 75-6a30 30 0 0 1 45 30a25 25 0 0 1-5 34z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`).join(''),
  birds: [
    ['12%', 0], ['20%', 2], ['9%', 4], ['26%', 6]
  ].map(([top, d]) => `
    <svg class="fx-bird text-[var(--color-primary)]" style="top:${top};animation-delay:${d}s" viewBox="0 0 40 16" width="56" height="22">
      <path d="M2 8Q10 0 20 8Q30 0 38 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`).join('')
};

// Mostra a animação escolhida no fundo; cada uma aparece só uma vez
function reveal(kind) {
  // Os desenhos aparecem no fundo da tela, atrás do livro
  let layer = document.getElementById('fx');
  if (!layer) {
    layer = document.createElement('div');
    layer.id = 'fx';
    layer.className = 'fixed inset-0 overflow-hidden pointer-events-none z-0';
    document.body.prepend(layer);
  }
  // Escurecer: some com os desenhos e deixa o fundo escuro
  if (kind === 'dark') {
    if (layer.querySelector('[data-fx="dark"]')) return;
    // As animações vão sumindo devagar, enquanto a noite cobre a tela
    Array.from(layer.children).forEach(el => {
      el.style.transition = 'opacity 3s ease-in-out';
      el.style.opacity = 0;
      setTimeout(() => el.remove(), 3000);
    });
    const night = document.createElement('div');
    night.dataset.fx = 'dark';
    night.dataset.level = 1;
    night.className = 'absolute inset-0 bg-[#1d1a22] opacity-0 transition-opacity duration-[4000ms] ease-in-out';
    layer.appendChild(night);
    requestAnimationFrame(() => requestAnimationFrame(() => { night.style.opacity = 1; }));
    return;
  }
  // Roca: aparece no fundo, gira a cada clique; fogo e quebra são efeitos próprios
  if (kind === 'spindle' || kind === 'spin') {
    if (!layer.querySelector('[data-fx="spindle"]')) {
      const w = document.createElement('div');
      w.dataset.fx = 'spindle';
      w.className = 'absolute inset-0 m-auto text-[var(--color-primary)] opacity-40';
      w.style.cssText = 'width:360px;height:360px';
      w.innerHTML = `
        <svg viewBox="0 0 200 200" width="360" height="360" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
          <g id="spindle-wheel" style="transform-origin:100px 100px;transition:transform .6s ease">
            <circle cx="100" cy="100" r="60"/>
            <circle cx="100" cy="100" r="12"/>
            <path d="M100 40v120M40 100h120M57 57l86 86M143 57l-86 86"/>
          </g>
          <path d="M100 160v30M92 190h16" stroke-width="5"/>
        </svg>`;
      layer.appendChild(w);
    }
    if (kind === 'spin') {
      const wheel = layer.querySelector('#spindle-wheel');
      const n = Number(wheel.dataset.turns || 0) + 1;
      wheel.dataset.turns = n;
      wheel.style.transform = `rotate(${n * 90}deg)`;
    }
    return;
  }
  // Fogo: chamas que tremulam na base da tela
  if (kind === 'fire') {
    if (layer.querySelector('[data-fx="fire"]')) return;
    const w = document.createElement('div');
    w.dataset.fx = 'fire';
    w.className = 'absolute inset-x-0 bottom-0 h-80 flex justify-center items-end gap-1 text-[var(--color-primary)] opacity-60';
    w.innerHTML = [0, 1, 2, 3, 4, 5].map(i => `
      <svg class="fx-flame" style="animation-delay:-${i * 0.1}s;width:${70 + (i % 3) * 30}px;height:${150 + (i % 2) * 70}px" viewBox="0 0 60 120">
        <path d="M0 30 Q7.5 18 15 30 T30 30 T45 30 T60 30" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <path d="M0 60 Q7.5 48 15 60 T30 60 T45 60 T60 60" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <path d="M0 90 Q7.5 78 15 90 T30 90 T45 90 T60 90" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      </svg>`).join('');
    layer.appendChild(w);
    return;
  }
  // Quebra: a roca se parte em pedaços que se afastam
  if (kind === 'break') {
    layer.querySelector('[data-fx="spindle"]')?.remove();
    if (layer.querySelector('[data-fx="break"]')) return;
    const w = document.createElement('div');
    w.dataset.fx = 'break';
    w.className = 'absolute inset-0 m-auto text-[var(--color-primary)] opacity-60';
    w.style.cssText = 'width:360px;height:360px';
    const shards = Array.from({ length: 8 }, (_, i) => {
      const a = i / 8 * Math.PI * 2;
      const pt = (r, t) => `${(100 + Math.cos(t) * r).toFixed(1)},${(100 + Math.sin(t) * r).toFixed(1)}`;
      const pts = `${pt(30, a)} ${pt(100, a + 0.4)} ${pt(100, a - 0.4)}`;
      return `<polygon class="fx-shard" points="${pts}" fill="currentColor" style="--dx:${(Math.cos(a) * 160).toFixed(0)}px;--dy:${(Math.sin(a) * 160).toFixed(0)}px"/>`;
    }).join('');
    w.innerHTML = `<svg viewBox="0 0 200 200" width="360" height="360">${shards}</svg>`;
    layer.appendChild(w);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      w.querySelectorAll('.fx-shard').forEach(s => s.classList.add('apart'));
    }));
    return;
  }
  // Tique-taque: gira o ponteiro do relógio a cada toque
  if (kind === 'tic' || kind === 'toc') {
    if (!layer.querySelector('[data-fx="clock"]')) reveal('clock');
    const isTic = kind === 'tic';
    const hand = layer.querySelector(isTic ? '#clock-sec' : '#clock-hour');
    const n = Number(hand.dataset.ticks || 0) + 1;
    hand.dataset.ticks = n;
    hand.style.transform = `rotate(${n * (isTic ? 6 : 30)}deg)`;
    return;
  }
  if (layer.querySelector(`[data-fx="${kind}"]`)) return;
  const wrap = document.createElement('div');
  wrap.dataset.fx = kind;
  wrap.innerHTML = FX[kind];
  layer.appendChild(wrap);
}

function renderText(s) {
  const sec = document.createElement('section');
  sec.className = s.compact
    ? 'fade-in min-h-[80vh] flex items-center justify-center px-2'
    : 'fade-in max-w-3xl mx-auto py-12 md:py-16 px-2';

  // Título e informações da tela, quando existirem, ficam no topo da página
  let head = '';
  if (s.kicker) head += `<p class="typewriter text-sm uppercase tracking-widest text-[var(--color-muted)] mb-4">${s.kicker}</p>`;
  if (s.title) head += `<h1 class="font-heading text-3xl md:text-4xl leading-tight mb-6">${s.title}</h1>`;
  if (s.note) head += `<p class="mb-4 text-sm text-[var(--color-muted)]">${s.note}</p>`;

  // Uma única página de livro, centralizada e sempre do mesmo tamanho
  sec.innerHTML = `
    <div class="book-page ${s.compact ? 'bg-[var(--color-surface)] rounded-[var(--radius)] shadow-md px-6 py-3 w-fit text-center mx-auto' : 'bg-[var(--color-surface)]/90 backdrop-blur-sm rounded-[var(--radius)] shadow-xl p-8 md:p-14 h-[34rem] md:h-[38rem] overflow-y-auto flex flex-col'}">
      <div class="my-auto">${head}<div id="paras"></div></div>
    </div>
  `;
  app.appendChild(sec);
  if (s.compact) showSketch();
  typeParagraphs(sec.querySelector('#paras'), s);

  const btn = document.createElement('button');
  btn.id = 'go';
  btn.className = `${s.ending ? 'self-center text-center' : 'fixed bottom-6 right-6 z-40'} px-6 py-3 rounded-[var(--radius)] bg-[var(--color-primary)] text-[var(--color-primary-contrast)] font-bold hover:opacity-90 transition`;
  btn.textContent = s.button || 'Continuar';
  (s.ending ? sec.querySelector('.book-page') : app).appendChild(btn);

  btn.addEventListener('click', () => {
    if (s.ending) {
      show(SCREENS.length - 1);
    } else {
      next();
    }
  });
}

// Sopa de letrinhas: arraste uma letra até a igual, espalhada pelo fundo
function renderGame(s) {
  const sec = document.createElement('section');
  sec.className = 'fade-in fixed inset-0 z-10 overflow-hidden px-6 pt-20 text-center';
  sec.innerHTML = `
    <p class="font-heading text-2xl leading-snug mb-2">Junte as letras iguais</p>
    <p class="text-sm text-[var(--color-muted)] mb-2">${s.message}</p>
    <p id="status" class="text-sm text-[var(--color-muted)] min-h-[1.5rem]"></p>
  `;
  app.appendChild(sec);
  applyTone(sec);

  const PAIRS = ['a', 'b', 'c', 'd', 'e', 'f'];
  // Cada letra de enchimento (distintas entre si) também ganha um par igual
  const FILLER = 'ghijklmnopqrstuvwxyzç'.split('');

  // Toda letra tem exatamente uma igual: pares de a-f mais pares de enchimento, embaralhados
  const chars = [...PAIRS, ...FILLER].flatMap(ch => [ch, ch]);
  chars.sort(() => Math.random() - 0.5);

  // Posições aleatórias dentro de uma área redonda (sem fileiras), sem sobrepor as letras
  const cells = [];
  const pts = [];
  chars.forEach(ch => {
    let p = null;
    for (let tries = 0; tries < 300 && !p; tries++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.sqrt(Math.random());
      const x = 50 + Math.cos(ang) * rad * 44;
      const y = 64 + Math.sin(ang) * rad * 26;
      if (pts.every(q => Math.hypot(q.x - x, q.y - y) > 11)) p = { x, y };
    }
    if (!p) p = { x: 50 + (Math.random() - 0.5) * 80, y: 64 + (Math.random() - 0.5) * 50 };
    pts.push(p);
    cells.push({ ch, done: false, left: p.x - 2, top: p.y - 2 });
  });

  const status = sec.querySelector('#status');

  // Tempo de espera igual ao das outras telas: o botão só libera quando a contagem termina
  const secs = s.seconds || 40;

  const goBtn = document.createElement('button');
  goBtn.id = 'go';
  goBtn.disabled = true;
  goBtn.className = 'fixed bottom-6 right-6 z-40 px-5 py-2 text-sm rounded-[var(--radius)] bg-[var(--color-primary)] text-[var(--color-primary-contrast)] font-bold disabled:opacity-40 disabled:cursor-not-allowed';
  goBtn.textContent = 'Continuar';
  goBtn.addEventListener('click', next);
  app.appendChild(goBtn);

  // Barra de carregamento, sem exibir o tempo restante
  const bar = document.createElement('div');
  bar.innerHTML = `
    <div class="fixed bottom-0 left-0 right-0 h-1 bg-black/5 z-40">
      <div class="barber h-full w-full"></div>
    </div>
  `;
  app.appendChild(bar);

  timer = setTimeout(() => {
    goBtn.disabled = false;
  }, secs * 1000);

  let found = 0;
  let drag = null; // { i, x0, y0, hover }

  // Cria cada letra espalhada no fundo
  const els = cells.map((c, i) => {
    const el = document.createElement('div');
    el.dataset.i = i;
    el.className = 'soup-letter absolute w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center font-heading font-bold text-2xl sm:text-3xl uppercase text-[var(--color-text)] select-none touch-none cursor-grab';
    const glyph = document.createElement('span');
    glyph.className = 'soup-glyph transition-colors';
    glyph.textContent = c.ch;
    // Cada letra balança num ritmo próprio, como se estivesse na água
    glyph.style.setProperty('--dur', `${3 + Math.random() * 3}s`);
    glyph.style.setProperty('--delay', `-${(Math.random() * 4).toFixed(2)}s`);
    el.appendChild(glyph);
    el.style.left = `${c.left}%`;
    el.style.top = `${c.top}%`;
    el.style.transition = 'transform 0.6s ease';
    // Ao passar o mouse, a letra se desloca para um ponto próximo, aleatório
    el.addEventListener('pointerenter', () => {
      if (drag || cells[i].done) return;
      const a = Math.random() * Math.PI * 2;
      const d = 10 + Math.random() * 12;
      el.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px)`;
    });
    el.addEventListener('pointerdown', e => startDrag(e, i));
    sec.appendChild(el);
    return el;
  });

  // Letra igual, ainda livre, que está embaixo do ponteiro
  const matchAt = (x, y, i) => {
    const hit = document.elementsFromPoint(x, y).find(n => n.classList && n.classList.contains('soup-letter') && Number(n.dataset.i) !== i);
    if (!hit) return null;
    const t = Number(hit.dataset.i);
    return cells[t].ch === cells[i].ch && !cells[t].done ? t : null;
  };

  const setHover = t => {
    if (drag.hover === t) return;
    // Destaca a letra igual sob o ponteiro, sem moldura
    if (drag.hover !== null) els[drag.hover].firstChild.classList.remove('text-[var(--color-primary)]', 'scale-125');
    if (t !== null) els[t].firstChild.classList.add('text-[var(--color-primary)]', 'scale-125');
    drag.hover = t;
  };

  const startDrag = (e, i) => {
    if (cells[i].done) return;
    e.preventDefault();
    drag = { i, x0: e.clientX, y0: e.clientY, hover: null };
    els[i].style.zIndex = 30;
    els[i].style.transition = 'none';
    els[i].classList.add('shadow-xl', 'scale-110');
    window.addEventListener('pointermove', moveDrag);
    window.addEventListener('pointerup', endDrag);
  };

  const moveDrag = e => {
    if (!drag) return;
    const dx = e.clientX - drag.x0;
    const dy = e.clientY - drag.y0;
    els[drag.i].style.transform = `translate(${dx}px, ${dy}px)`;
    setHover(matchAt(e.clientX, e.clientY, drag.i));
  };

  const endDrag = e => {
    if (!drag) return;
    const { i } = drag;
    const t = matchAt(e.clientX, e.clientY, i);
    const moved = Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 8;
    setHover(null);
    window.removeEventListener('pointermove', moveDrag);
    window.removeEventListener('pointerup', endDrag);
    drag = null;

    const el = els[i];
    if (t === null) {
      // Solta fora de um par: a letra fica ali onde foi solta, sem voltar
      const r = el.getBoundingClientRect();
      const sr = sec.getBoundingClientRect();
      cells[i].left = ((r.left - sr.left) / sr.width) * 100;
      cells[i].top = ((r.top - sr.top) / sr.height) * 100;
      el.style.left = `${cells[i].left}%`;
      el.style.top = `${cells[i].top}%`;
    }
    el.style.transform = '';
    el.style.zIndex = '';
    el.style.transition = 'transform 0.6s ease';
    el.classList.remove('shadow-xl', 'scale-110');

    if (t !== null) {
      cells[i].done = true;
      cells[t].done = true;
      // As duas letras se juntam numa só: a arrastada vai até o lugar da igual, e a outra some
      const target = els[t];
      el.style.transition = 'left 0.25s ease, top 0.25s ease';
      el.style.left = target.style.left;
      el.style.top = target.style.top;
      target.remove();
      el.classList.remove('cursor-grab');
      el.classList.add('cursor-default');
      el.firstChild.classList.add('text-[var(--color-primary)]', 'scale-125');
      found++;
      status.textContent = found === PAIRS.length
        ? 'Muito bem! Aurora está mais desperta.'
        : `Pares encontrados: ${found} de ${PAIRS.length}`;
    } else if (moved) {
      status.textContent = 'Não é a mesma letra. Tente outra.';
    } else {
      status.textContent = 'Arraste a letra até a igual.';
    }
  };
}

function renderLoading(s) {
  if (s.dayCycle) {
    const sky = document.createElement('div');
    sky.className = 'day-cycle';
    sky.style.setProperty('--day-duration', `${s.seconds}s`);
    sky.setAttribute('aria-hidden', 'true');
    sky.innerHTML = '<div class="day-cycle-sun"></div>';
    app.appendChild(sky);
  }

  const sec = document.createElement('section');
  sec.className = 'fade-in relative z-10 max-w-xl mx-auto text-center py-16 pb-24';
  sec.innerHTML = `
    <p class="text-sm uppercase tracking-widest text-[var(--color-muted)] mb-4">Carregando</p>
    <p class="font-heading text-2xl leading-snug mb-10" id="msg"></p>
    <div id="activity" class="mt-10"></div>
  `;
  sec.querySelector('#msg').textContent = s.message;
  app.appendChild(sec);

  if (s.activity) buildActivity(sec.querySelector('#activity'), s.activity);
  applyTone(sec);
  if (s.dayCycle) {
    sec.style.color = 'var(--color-text)';
    sec.style.setProperty('--color-muted', '#6c5c65');
  }

  // Barra fina e fixa na parte inferior, com o botão no canto
  const bar = document.createElement('div');
  bar.innerHTML = `
    <div class="fixed bottom-0 left-0 right-0 h-1 bg-black/5 z-40">
      <div class="barber h-full w-full"></div>
    </div>
    <button id="go" disabled class="fixed bottom-6 right-6 z-40 px-5 py-2 text-sm rounded-[var(--radius)] bg-[var(--color-primary)] text-[var(--color-primary-contrast)] font-bold disabled:opacity-40 disabled:cursor-not-allowed">Continuar</button>
  `;
  app.appendChild(bar);

  const goBtn = bar.querySelector('#go');
  timer = setTimeout(() => {
    goBtn.disabled = false;
  }, s.seconds * 1000);

  goBtn.addEventListener('click', next);
}

// Corda de fundo que se estende a cada toque (tela "Puxar o fio")
function ropeSetup() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.id = 'rope';
  svg.setAttribute('viewBox', '0 0 1000 1000');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('class', 'fixed inset-0 w-full h-full pointer-events-none z-0');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'var(--color-primary)');
  path.setAttribute('stroke-width', '4');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  path.setAttribute('opacity', '0.55');
  svg.appendChild(path);
  document.body.prepend(svg);
  return path;
}

// Cada toque estende a corda: primeiro em linha pelo fundo, depois em zigue-zague e espirais
// Cada toque desenha um novo trecho suave, que se estende aos poucos (sem refazer a corda inteira)
// Um único traço contínuo: cada toque acrescenta um trecho suave ao final,
// e a parte visível avança aos poucos, sem nunca se partir
function ropeLine(path) {
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = v => Math.min(Math.max(v, 20), 980);
  let d = 'M0 640';
  let px = 0;
  let py = 640;
  // Último ponto de controle, usado para manter a curva suave na emenda
  let cx = 0;
  let cy = 640;
  let taps = 0;
  let drawn = 0;
  let token = 0;

  return () => {
    taps++;
    let nx;
    let ny;
    let c2x;
    let c2y;

    if (px < 900) {
      // Fase inicial: ondas suaves que seguem pelo fundo
      nx = Math.min(px + 70, 900);
      ny = rnd(350, 800);
      c2x = nx - 25;
      c2y = rnd(250, 900);
    } else if (taps % 2) {
      // Curvas amplas que cruzam a tela e se sobrepõem
      nx = rnd(60, 940);
      ny = rnd(150, 900);
      c2x = nx - rnd(60, 160);
      c2y = ny + rnd(-200, 200);
    } else {
      // Laço suave que se enrola sobre o próprio fio
      nx = clamp(px + rnd(-60, 60));
      ny = clamp(py + rnd(-60, 60));
      c2x = nx + rnd(-140, 140);
      c2y = ny + rnd(-140, 140);
    }

    // Primeiro ponto de controle espelha o anterior: a linha não faz bico na emenda
    const c1x = taps === 1 ? px : 2 * px - cx;
    const c1y = taps === 1 ? py : 2 * py - cy;
    d += ` C${c1x} ${c1y} ${c2x} ${c2y} ${nx} ${ny}`;
    path.setAttribute('d', d);

    cx = c2x;
    cy = c2y;
    px = nx;
    py = ny;

    // Anima a partir de onde a linha está agora, até o novo comprimento
    const total = path.getTotalLength();
    const from = drawn;
    const myToken = ++token;
    const start = performance.now();
    const duration = 1400;

    const step = now => {
      if (myToken !== token) return;
      const t = Math.min((now - start) / duration, 1);
      const eased = 0.5 - Math.cos(Math.PI * t) / 2;
      drawn = from + (total - from) * eased;
      path.style.strokeDasharray = `${Math.max(drawn, 0.01)} ${total + 1000}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
}

// Mostra o desenho salvo no fundo da tela
function showSketch() {
  if (!savedSketch) return;
  let layer = document.getElementById('sketch');
  if (!layer) {
    layer = document.createElement('div');
    layer.id = 'sketch';
    layer.className = 'fixed inset-0 pointer-events-none z-0 flex items-center justify-center';
    document.body.prepend(layer);
  }
  const img = document.createElement('img');
  img.src = savedSketch;
  img.alt = '';
  img.className = 'w-full h-full object-contain';
  layer.replaceChildren(img);
}

// Área de desenho com cores, tamanhos de pincel e estabilização do traço
function buildDraw(container) {
  const PALETTE = ['#2d2a32', '#6b5b95', '#e07a5f', '#f6ad55', '#68d391', '#3a86ff', '#d64f7a', '#8e6c52'];
  const SIZES = [{ label: 'Fino', value: 3 }, { label: 'Médio', value: 7 }, { label: 'Grosso', value: 14 }];
  const LAG = 10; // raio de estabilização: o pincel só segue o mouse depois que ele se afasta o suficiente
  const W = 800;
  const H = 500;
  let color = PALETTE[0];
  let size = SIZES[1].value;
  let drawing = false;
  let brush = null;
  let last = null;

  const tools = document.createElement('div');
  tools.className = 'flex flex-wrap justify-center items-center gap-2 mb-4';

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.className = 'w-full max-w-2xl mx-auto block rounded-[var(--radius)] bg-[var(--color-surface)] shadow touch-none cursor-crosshair';
  const ctx = canvas.getContext('2d');
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const colorBtns = PALETTE.map(c => {
    const b = document.createElement('button');
    b.className = 'w-7 h-7 rounded-full border-2 border-white shadow transition';
    b.style.backgroundColor = c;
    b.setAttribute('aria-label', 'Escolher cor');
    b.addEventListener('click', () => {
      color = c;
      markSelected(colorBtns, b);
    });
    tools.appendChild(b);
    return b;
  });

  const sizeBtns = SIZES.map(s => {
    const b = document.createElement('button');
    b.className = 'px-3 py-1 text-sm rounded-[var(--radius)] border border-black/10 bg-[var(--color-surface)] transition';
    b.textContent = s.label;
    b.addEventListener('click', () => {
      size = s.value;
      markSelected(sizeBtns, b);
    });
    tools.appendChild(b);
    return b;
  });

  const clearBtn = document.createElement('button');
  clearBtn.className = 'ml-2 px-3 py-1 text-sm rounded-[var(--radius)] border border-black/10 bg-[var(--color-surface)]';
  clearBtn.textContent = 'Limpar';
  clearBtn.addEventListener('click', () => {
    ctx.clearRect(0, 0, W, H);
    savedSketch = null;
    document.getElementById('sketch')?.remove();
  });
  tools.appendChild(clearBtn);

  // Destaca a cor e o tamanho escolhidos
  function markSelected(group, chosen) {
    group.forEach(el => el.classList.remove('ring-2', 'ring-offset-2', 'ring-[var(--color-primary)]'));
    chosen.classList.add('ring-2', 'ring-offset-2', 'ring-[var(--color-primary)]');
  }
  markSelected(colorBtns, colorBtns[0]);
  markSelected(sizeBtns, sizeBtns[1]);

  // Converte a posição do mouse para as coordenadas internas do canvas
  const pos = e => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  };

  canvas.addEventListener('pointerdown', e => {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    const p = pos(e);
    brush = p;
    last = p;
    // Um toque sozinho também deixa uma marca
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, size / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
  });

  canvas.addEventListener('pointermove', e => {
    if (!drawing) return;
    const p = pos(e);
    // Estabilização: o pincel segue o mouse com um pequeno atraso, o que suaviza o traço
    const dx = p.x - brush.x;
    const dy = p.y - brush.y;
    const d = Math.hypot(dx, dy);
    if (d > LAG) {
      const k = (d - LAG) / d;
      brush = { x: brush.x + dx * k, y: brush.y + dy * k };
    }
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(brush.x, brush.y);
    ctx.stroke();
    last = brush;
  });

  const finish = e => {
    if (!drawing) return;
    drawing = false;
    // Termina o traço até a posição real do mouse
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    savedSketch = canvas.toDataURL('image/png');
  };
  canvas.addEventListener('pointerup', finish);
  canvas.addEventListener('pointercancel', finish);

  container.append(tools, canvas);
}

function buildActivity(container, activity) {
  if (activity.kind === 'tap') {
    if (activity.flowerStamp) {
      const stampRun = runId;
      const stampFlower = event => {
        if (runId !== stampRun || current !== SCREENS.findIndex(s => s.activity?.flowerStamp)) return;
        if (event.target.closest('button, a, input, select, textarea')) return;

        const flower = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        flower.setAttribute('viewBox', '0 0 64 76');
        flower.setAttribute('aria-hidden', 'true');
        flower.classList.add('flower-stamp');
        flower.style.left = `${event.clientX}px`;
        flower.style.top = `${event.clientY}px`;
        flower.style.transform = `translate(-50%, -50%) rotate(${Math.round(Math.random() * 24 - 12)}deg)`;
        flower.innerHTML = `
          <g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M32 26 C32 42 34 54 32 68"/>
            <path d="M33 50 C24 42 20 46 22 52 C25 56 29 54 33 50Z"/>
            <path d="M33 57 C41 49 46 52 44 58 C41 61 37 60 33 57Z"/>
            <ellipse cx="32" cy="13" rx="4.5" ry="7"/>
            <ellipse cx="32" cy="13" rx="4.5" ry="7" transform="rotate(60 32 19)"/>
            <ellipse cx="32" cy="13" rx="4.5" ry="7" transform="rotate(120 32 19)"/>
            <circle cx="32" cy="19" r="3" fill="currentColor" stroke="none"/>
          </g>`;
        document.body.appendChild(flower);
        const stamps = document.querySelectorAll('.flower-stamp');
        if (stamps.length > 80) stamps[0].remove();
      };
      document.addEventListener('pointerdown', stampFlower);
      return;
    }

    let taps = 0;
    const ropePath = activity.rope ? ropeSetup() : null;
    const ropeGrow = ropePath ? ropeLine(ropePath) : null;
    const btn = document.createElement('button');
    btn.className = 'px-6 py-3 rounded-[var(--radius)] border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-bold hover:bg-[var(--color-primary)] hover:text-[var(--color-primary-contrast)] transition';
    btn.textContent = activity.label;
    const out = document.createElement('p');
    out.className = 'mt-4 text-sm text-[var(--color-muted)]';
    btn.addEventListener('click', () => {
      taps++;
      out.textContent = `Você tocou ${taps} ${taps === 1 ? 'vez' : 'vezes'}.`;
      if (ropeGrow) ropeGrow();
    });
    container.append(btn, out);
  }

  // Acordar: a luz só volta enquanto o leitor continua tocando. Sem toques, a tela escurece de novo.
  // Aos 95 segundos a luz fica de vez no tema padrão.
  if (activity.kind === 'wake') {
    const WAKE_LIMIT = 95;   // segundos até a luz ficar de vez
    const STEP_UP = 0.15;    // quanto cada toque clareia
    const STEP_DOWN = 0.08;  // quanto a tela escurece por segundo sem toques
    let level = 1;           // 1 = escuro, 0 = tema padrão
    let elapsed = 0;
    let tappedSinceTick = false;

    const btn = document.createElement('button');
    btn.className = 'px-6 py-3 rounded-[var(--radius)] border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-bold hover:bg-[var(--color-primary)] hover:text-[var(--color-primary-contrast)] transition';
    btn.textContent = 'Acordar';
    const out = document.createElement('p');
    out.className = 'mt-4 text-sm text-[var(--color-muted)]';
    out.textContent = 'Continue tocando em acordar para manter a luz.';

    const setLevel = (value) => {
      level = Math.min(1, Math.max(0, value));
      const night = getNight();
      if (night) {
        night.style.transition = 'opacity 0.5s ease-in-out';
        night.dataset.level = level;
        night.style.opacity = level;
      }
      applyTone(container.closest('section'));
    };

    btn.addEventListener('click', () => {
      if (elapsed >= WAKE_LIMIT) return;
      tappedSinceTick = true;
      setLevel(level - STEP_UP);
      out.textContent = 'Continue tocando para manter a luz.';
    });

    const wakeLoop = setInterval(() => {
      if (!container.isConnected) return clearInterval(wakeLoop);
      elapsed++;
      if (elapsed >= WAKE_LIMIT) {
        clearInterval(wakeLoop);
        setLevel(0);
        setTimeout(() => getNight()?.remove(), 600);
        out.textContent = 'Você acordou.';
        btn.disabled = true;
        return;
      }
      if (!tappedSinceTick) setLevel(level + STEP_DOWN);
      tappedSinceTick = false;
    }, 1000);

    container.append(btn, out);
  }

  // Contador em formato de relógio (0:00), que sobe a cada toque
  if (activity.kind === 'counter') {
    let seconds = 0;
    const display = document.createElement('button');
    display.className = 'font-heading text-6xl md:text-7xl tabular-nums px-8 py-4 text-[var(--color-primary)] hover:opacity-80 transition';
    display.textContent = '0:00';
    display.setAttribute('aria-label', 'Contar segundos');
    display.addEventListener('click', () => {
      seconds++;
      const m = Math.floor(seconds / 60);
      const s = String(seconds % 60).padStart(2, '0');
      display.textContent = `${m}:${s}`;
    });
    container.append(display);
  }

  if (activity.kind === 'words') {
    const input = document.createElement('input');
    input.type = 'text';
    input.maxLength = 40;
    input.placeholder = 'Uma palavra';
    input.className = 'w-full max-w-xs px-4 py-2 rounded-[var(--radius)] border border-black/10 bg-[var(--color-surface)] text-center';
    const save = document.createElement('button');
    save.className = 'ml-2 px-4 py-2 rounded-[var(--radius)] bg-[var(--color-surface)] border border-black/10 font-bold';
    save.textContent = 'Guardar';
    save.addEventListener('click', () => {
      const value = input.value.trim();
      if (!value) return;
      addWallWord(value);
      input.value = '';
      input.focus();
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') save.click();
    });
    container.append(input, save);
  }

  if (activity.kind === 'draw') {
    buildDraw(container);
  }

  // Exercício de respiração: um círculo que cresce (inspire) e diminui (expire)
  if (activity.kind === 'breath') {
    const id = runId;
    const wrap = document.createElement('div');
    wrap.className = 'flex flex-col items-center gap-6';
    const circle = document.createElement('div');
    circle.className = 'rounded-full bg-[var(--color-primary)] opacity-60';
    circle.style.cssText = 'width:120px;height:120px;transform:scale(1);transition:transform 4s ease-in-out';
    const label = document.createElement('p');
    label.className = 'font-heading text-xl text-[var(--color-muted)]';
    label.textContent = 'Prepare-se…';
    wrap.append(circle, label);
    container.appendChild(wrap);

    const cycle = inhale => {
      if (id !== runId) return;
      label.textContent = inhale ? 'Inspire…' : 'Expire…';
      circle.style.transform = inhale ? 'scale(1.8)' : 'scale(1)';
      setTimeout(() => cycle(!inhale), 4000);
    };
    setTimeout(() => cycle(true), 300);
  }

  // Curiosidades que aparecem uma de cada vez enquanto o leitor espera
  if (activity.kind === 'facts') {
    const id = runId;
    const card = document.createElement('div');
    card.className = 'max-w-md mx-auto min-h-[7rem] flex items-center justify-center';
    container.appendChild(card);
    // Passa pelas curiosidades a cada 6 segundos e volta ao início quando acabam
    let i = 0;
    const showFact = () => {
      if (id !== runId) return;
      const p = document.createElement('p');
      p.className = 'fade-in typewriter text-base leading-relaxed';
      p.textContent = activity.facts[i % activity.facts.length];
      card.replaceChildren(p);
      i++;
      setTimeout(showFact, 6000);
    };
    showFact();
  }

  // Pétalas caem devagar; cada toque muda a cor daquela pétala.
  if (activity.kind === 'petals') {
    const field = document.createElement('div');
    field.className = 'petal-field fixed inset-0 -z-10 w-screen h-screen overflow-hidden';
    field.setAttribute('aria-label', 'Pétalas caindo por toda a tela');
    const colors = ['#d887a1', '#e6a7b8', '#c5a0cd', '#edbd8b', '#a7bba1', '#b7a9d1'];
    // Distribuição regular, com menos pétalas e espaço para não cortar nas laterais.
    const count = 12;
    const positions = Array.from({ length: count }, (_, i) => 8 + (84 * i) / (count - 1));

    positions.forEach((position, i) => {
      const falling = document.createElement('div');
      falling.className = 'petal-fall';
      falling.style.left = `${position}%`;
      falling.style.setProperty('--fall-duration', `${30 + (i % 4) * 3}s`);
      falling.style.setProperty('--fall-distance', 'calc(100vh + 140px)');
      falling.style.animationDelay = `${-((i * 4.5) % 36)}s`;
      falling.style.setProperty('--drift', `${i % 2 ? 10 : -10}px`);

      const petal = document.createElement('button');
      petal.type = 'button';
      petal.className = 'petal-button';
      petal.setAttribute('aria-label', `Mudar a cor da pétala ${i + 1}`);
      let colorIndex = i % colors.length;
      petal.style.color = colors[colorIndex];
      petal.innerHTML = '<svg aria-hidden="true" viewBox="0 0 48 64" width="38" height="50"><path d="M24 59C8 49 4 35 9 20 12 11 19 5 24 3c5 2 12 8 15 17 5 15 1 29-15 39Z" fill="currentColor"/><path d="M24 55C22 40 22 25 24 9" fill="none" stroke="white" stroke-opacity=".45" stroke-width="1.3" stroke-linecap="round"/></svg>';
      petal.addEventListener('click', () => {
        colorIndex = (colorIndex + 1) % colors.length;
        petal.style.color = colors[colorIndex];
      });
      falling.appendChild(petal);
      field.appendChild(falling);
    });

    const hint = document.createElement('p');
    hint.className = 'mt-4 text-sm text-[var(--color-muted)]';
    hint.textContent = 'Toque em uma pétala para mudar sua cor.';
    container.append(field, hint);
  }

  // Formas coloridas se refletem e se transformam como dentro de um caleidoscópio.
  if (activity.kind === 'color') {
    const id = runId;
    const wrap = document.createElement('div');
    wrap.className = 'flex flex-col items-center gap-5';
    const frame = document.createElement('div');
    frame.className = 'w-full max-w-[340px] aspect-square rounded-full overflow-hidden border-[6px] border-[var(--color-surface)] shadow-xl cursor-crosshair touch-none';
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 800;
    canvas.className = 'w-full h-full block';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Caleidoscópio de formas espelhadas em movimento');
    frame.appendChild(canvas);

    const hint = document.createElement('p');
    hint.className = 'text-sm text-[var(--color-muted)] leading-relaxed';
    hint.textContent = 'Toque ou arraste para transformar o sonho. Escolha uma cor:';
    const palette = document.createElement('div');
    palette.className = 'flex items-center justify-center gap-3';
    palette.setAttribute('role', 'group');
    palette.setAttribute('aria-label', 'Cor do sonho');
    const names = ['dourado', 'verde', 'violeta', 'azul', 'rosa'];
    let selected = 2;
    let phase = 0;
    let offset = 0;
    const buttons = COLORS.map((color, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'w-9 h-9 rounded-full border-2 border-white shadow-sm transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]';
      button.style.backgroundColor = color;
      button.setAttribute('aria-label', `Sonho ${names[i]}`);
      button.addEventListener('click', () => {
        selected = i;
        phase += 0.7;
        updateSelection();
      });
      palette.appendChild(button);
      return button;
    });
    function updateSelection() {
      buttons.forEach((button, i) => {
        button.setAttribute('aria-pressed', String(i === selected));
        button.style.boxShadow = i === selected ? '0 0 0 3px var(--color-text)' : '';
      });
    }
    updateSelection();
    wrap.append(frame, hint, palette);
    container.appendChild(wrap);

    let dragging = false;
    const move = e => {
      const rect = frame.getBoundingClientRect();
      phase = ((e.clientX - rect.left) / rect.width) * 6;
      offset = ((e.clientY - rect.top) / rect.height - 0.5) * 45;
    };
    frame.addEventListener('pointerdown', e => {
      dragging = true;
      frame.setPointerCapture(e.pointerId);
      move(e);
    });
    frame.addEventListener('pointermove', e => { if (dragging) move(e); });
    frame.addEventListener('pointerup', () => { dragging = false; });
    frame.addEventListener('pointercancel', () => { dragging = false; });

    const ctx = canvas.getContext('2d');
    const slice = Math.PI / 6;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function draw(time) {
      if (id !== runId || !canvas.isConnected) return;
      const t = (reducedMotion.matches ? 0 : time * 0.00035) + phase;
      ctx.clearRect(0, 0, 800, 800);
      ctx.fillStyle = '#27213b';
      ctx.fillRect(0, 0, 800, 800);
      ctx.save();
      ctx.translate(400, 400);
      // Cada setor recebe o mesmo desenho; setores alternados são espelhados.
      for (let i = 0; i < 12; i++) {
        ctx.save();
        ctx.rotate(i * slice);
        if (i % 2) { ctx.rotate(slice); ctx.scale(1, -1); }
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(600, 0);
        ctx.lineTo(600 * Math.cos(slice), 600 * Math.sin(slice));
        ctx.closePath();
        ctx.clip();
        for (let j = 0; j < 9; j++) {
          const x = 45 + j * 48 + Math.sin(t + j * 1.3) * 24;
          const y = 18 + (j % 3) * 31 + Math.cos(t * 1.2 + j) * 20 + offset * 0.4;
          const size = 26 + (j % 3) * 13 + Math.sin(t + j) * 7;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(t * 0.3 + j);
          ctx.beginPath();
          ctx.moveTo(0, -size);
          ctx.quadraticCurveTo(size * 0.8, -size * 0.25, size, 0);
          ctx.quadraticCurveTo(size * 0.35, size * 0.7, 0, size);
          ctx.quadraticCurveTo(-size * 0.8, size * 0.25, -size, 0);
          ctx.quadraticCurveTo(-size * 0.35, -size * 0.7, 0, -size);
          ctx.fillStyle = j % 3 === 0 ? '#fff1d8' : COLORS[(selected + (j % 3 === 1 ? 0 : 1)) % COLORS.length];
          ctx.globalAlpha = 0.45 + (j % 3) * 0.13;
          ctx.fill();
          ctx.globalAlpha = 0.65;
          ctx.strokeStyle = '#fff8ee';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }
      ctx.restore();
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }
}

function renderFinal() {
  const elapsedSeconds = Math.max((Date.now() - startTime) / 1000, 0);
  const minutes = elapsedSeconds / 60;
  const percent = (elapsedSeconds / SECONDS_IN_100_YEARS) * 100;

  const fmt = (n, max) => n.toLocaleString('pt-BR', {
    maximumFractionDigits: max
  });

  const sec = document.createElement('section');
  sec.className = 'fade-in max-w-2xl mx-auto text-center py-16';
  sec.innerHTML = `
    <p class="text-sm uppercase tracking-widest text-[var(--color-muted)] mb-8">Fim da leitura</p>
    <p class="text-lg mb-8">A média de leitura de um adulto é de ${READING_WPM} palavras por minuto.</p>
    <p class="font-heading text-3xl md:text-4xl leading-snug mb-4">Você leu ${fmt(storyWords, 0)} palavras em ${fmt(minutes, 1)} minutos.</p>
    <p class="text-sm text-[var(--color-muted)] mb-8">O total inclui a história, as mensagens de espera e as curiosidades.</p>
    <p class="text-lg mb-12">Isso é ${fmt(percent, 6)}% do tempo que Aurora passou dormindo.</p>
    <button id="restart" class="px-7 py-3 rounded-[var(--radius)] bg-[var(--color-primary)] text-[var(--color-primary-contrast)] font-bold hover:opacity-90 transition">Ler novamente</button>
  `;
  app.appendChild(sec);
  sec.querySelector('#restart').addEventListener('click', () => {
    startTime = Date.now();
    show(0);
  });
}

show(0);
