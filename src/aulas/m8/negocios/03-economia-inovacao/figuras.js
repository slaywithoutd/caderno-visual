import { S } from '../../../../lib/dom.js';
import { StepFig } from '../../../../lib/stepfig.js';

/* Figuras da aula 03 de Negócios: como uma bolha escala, o ciclo da inovação em Schumpeter e o alcance do Safe Guide.
   Cores por estilo inline com os tokens do global.css (as classes k/bl/am… valem só nos desenhos de margem). */
const COR = {
  k: 'fill:var(--surface);stroke:var(--line2)',
  bl: 'fill:var(--blue-soft);stroke:var(--blue)',
  am: 'fill:var(--amber-soft);stroke:var(--amber)',
  gr: 'fill:var(--green-soft);stroke:var(--green)',
  rd: 'fill:var(--red-soft);stroke:var(--red)',
};
const TX = 'font-family:var(--f-mono);font-size:12px;fill:var(--fg);text-anchor:middle;dominant-baseline:central';
const txt = (p, x, y, s, extra = '') => S('text', { x, y, style: TX + (extra ? ';' + extra : '') }, p, s);
const caixa = (p, x, y, w, h, cor, extra = '') => S('rect', { x, y, width: w, height: h, rx: 5, style: COR[cor] + ';stroke-width:1.3' + (extra ? ';' + extra : '') }, p);
const linha = (p, d, extra = '') => S('path', { d, style: 'fill:none;stroke:var(--muted);stroke-width:1.6;stroke-linecap:round' + (extra ? ';' + extra : '') }, p);
const seta = (p, d, id, cor = 'var(--muted)') => S('path', { d, style: `fill:none;stroke:${cor};stroke-width:1.6;stroke-linecap:round`, 'marker-end': `url(#${id})` }, p);
const marcador = (svg, id) => {
  const defs = S('defs', null, svg);
  const mk = S('marker', { id, viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse' }, defs);
  S('path', { d: 'M0,0 L10,5 L0,10 z', style: 'fill:var(--muted)' }, mk);
};

/* ---------- Figura 1 · como uma bolha escala (HBR) ---------- */
(function () {
  const raiz = document.getElementById('fig-bolhas');
  const svg = document.getElementById('bolhas-svg');
  if (!raiz || !svg) return;
  const palco = S('g', null, svg);
  const NIVEIS = [
    { r: 38, cor: 'am', nome: 'de produto', onde: 'um mercado', ex: 'Beanie Babies (anos 1990)' },
    { r: 72, cor: 'am', nome: 'transversal', onde: 'finanças e economia real', ex: 'juro baixo de 2021 (com base real)' },
    { r: 106, cor: 'rd', nome: 'encerra o ciclo', onde: 'a expansão inteira', ex: 'ponto-com · imobiliária' },
    { r: 138, cor: 'rd', nome: 'sistêmica', onde: 'o regime econômico', ex: 'ações dos anos 1920' },
  ];
  new StepFig(raiz, {
    speed: 2600,
    notes: [
      'Bolha de produto: fica num mercado só. No fim dos anos 1990, o bichinho Beanie Baby de US$ 5 chegou a ser revendido por US$ 1.000 ou mais. Quem estava nesse mercado sofreu; a economia quase não sentiu.',
      'Bolha transversal: alimenta-se da primeira e espalha efeitos em cascata para o sistema financeiro e a economia real. É mais ameaçadora, mas nem toda termina mal; o artigo dá como exemplo o juro baixo de 2021, que tem base real.',
      'Bolha que encerra o ciclo: uma transversal tão grande que, ao desinflar, cria vento contra financeiro ou real e acaba com a expansão. Foi o que fizeram a ponto-com (anos 1990) e a imobiliária (anos 2000).',
      'Bolha sistêmica: além de encerrar o ciclo, cria um problema que a política econômica não resolve, por não querer ou não conseguir. Quebra o regime e marca a sociedade, como a bolha de ações dos anos 1920 e a Grande Depressão. O artigo acha isso improvável hoje.',
    ],
    render(k) {
      palco.replaceChildren();
      for (let i = NIVEIS.length - 1; i >= 0; i--) {
        const n = NIVEIS[i];
        const ativo = i <= k;
        S('circle', { cx: 160, cy: 150, r: n.r, style: (ativo ? COR[n.cor] : COR.k) + ';stroke-width:1.3' + (ativo ? '' : ';opacity:.35;stroke-dasharray:4 3') + (i === k ? '' : ';fill-opacity:.45') }, palco);
      }
      NIVEIS.forEach((n, i) => { if (i <= k) txt(palco, 160, 150 - n.r + (i ? 14 : 38), n.nome, 'font-size:11px' + (i === k ? ';font-weight:700' : '')); });
      const n = NIVEIS[k];
      txt(palco, 330, 60, `escala ${k + 1} de 4`, 'text-anchor:start;font-size:11px;fill:var(--muted)');
      txt(palco, 330, 90, 'Bolha ' + n.nome, 'text-anchor:start;font-size:16px;font-weight:700');
      txt(palco, 330, 130, 'atinge: ' + n.onde, 'text-anchor:start');
      caixa(palco, 326, 160, 290, 40, n.cor);
      txt(palco, 336, 180, 'ex.: ' + n.ex, 'text-anchor:start');
      txt(palco, 330, 240, k < 2 ? 'nem toda termina mal' : 'derruba a expansão', 'text-anchor:start;font-size:11px;fill:var(--muted)');
    },
  });
})();

/* ---------- Figura 2 · o ciclo da inovação em Schumpeter (SciELO) ---------- */
(function () {
  const raiz = document.getElementById('fig-schumpeter');
  const svg = document.getElementById('schumpeter-svg');
  if (!raiz || !svg) return;
  marcador(svg, 'sch-seta');
  const palco = S('g', null, svg);
  const BASE = 250, NORMAL = 60;
  /* lucro de cada empresa em cada passo; null = ainda não existe ou já saiu */
  const EMP = ['A', 'B', 'C', 'D', 'E', 'F'];
  const LUCRO = [
    [60, 60, 60, 60, null, null],
    [150, 60, 55, 55, null, null],
    [110, 50, 45, 55, 90, 85],
    [66, 18, 14, 60, 64, 62],
    [62, null, null, 60, 61, 60],
  ];
  const PROD = [70, 85, 120, 135, 140];
  const ROT = ['fluxo circular', 'inovação', 'imitadores entram', 'lucro se dilui', 'novo equilíbrio'];
  new StepFig(raiz, {
    speed: 2800,
    notes: [
      'Fluxo circular: quatro empresas repetem a mesma rotina e ganham o lucro normal (a linha tracejada). A economia está em equilíbrio.',
      'A empresa A faz uma nova combinação: um produto ou um método novo. Sozinha com a novidade, ganha o <b>lucro do empresário schumpeteriano</b>, bem acima do normal. O equilíbrio foi rompido.',
      'Os outros entendem o novo cenário. Entram imitadores (E e F) atrás de parte do lucro extra. Contrata-se mais e produz-se mais: emprego e renda crescem.',
      'O preço-prêmio cai e o lucro extra se dilui entre as empresas. Quem ficou obsoleto (B e C) perde dinheiro, sai do mercado e demite. É a reorganização da indústria.',
      'Novo equilíbrio: lucro de volta ao normal, mas a produção ficou num patamar mais alto do que antes. Destruiu-se o antigo e criou-se o novo. Até a próxima inovação.',
    ],
    render(k) {
      palco.replaceChildren();
      txt(palco, 20, 22, ROT[k], 'text-anchor:start;font-size:15px;font-weight:700');
      linha(palco, `M30 ${BASE - NORMAL} H440`, 'stroke-dasharray:5 4');
      txt(palco, 446, BASE - NORMAL - 7, 'lucro', 'text-anchor:start;font-size:10px;fill:var(--muted)');
      txt(palco, 446, BASE - NORMAL + 7, 'normal', 'text-anchor:start;font-size:10px;fill:var(--muted)');
      linha(palco, `M30 ${BASE} H440`);
      EMP.forEach((e, i) => {
        const v = LUCRO[k][i];
        const x = 46 + i * 66;
        if (v == null) { txt(palco, x + 20, BASE + 16, e, 'fill:var(--muted);opacity:.35'); return; }
        const cor = e === 'A' && k >= 1 ? 'gr' : (e === 'E' || e === 'F') ? 'am' : (k === 3 && (e === 'B' || e === 'C')) ? 'rd' : 'bl';
        caixa(palco, x, BASE - v, 40, v, cor, k === 3 && (e === 'B' || e === 'C') ? 'stroke-dasharray:4 3' : '');
        txt(palco, x + 20, BASE + 16, e);
        if (e === 'A' && k === 1) txt(palco, x + 20, BASE - v - 12, 'lucro extra', 'font-size:11px;fill:var(--green)');
        if (k === 3 && (e === 'B' || e === 'C')) txt(palco, x + 20, BASE - v - 12, 'sai', 'font-size:11px;fill:var(--red)');
      });
      /* produção total, à direita */
      txt(palco, 545, 40, 'produção', 'font-size:11px;fill:var(--muted)');
      if (k === 4) caixa(palco, 490, BASE - PROD[0], 30, PROD[0], 'k', 'stroke-dasharray:4 3;opacity:.7');
      caixa(palco, 530, BASE - PROD[k], 30, PROD[k], 'bl');
      if (k === 4) { txt(palco, 505, BASE + 16, 'antes', 'font-size:10px;fill:var(--muted)'); txt(palco, 545, BASE + 16, 'agora', 'font-size:10px'); seta(palco, `M580 ${BASE - PROD[0]} V${BASE - PROD[4] + 4}`, 'sch-seta'); txt(palco, 600, BASE - 110, 'patamar', 'font-size:10px;text-anchor:start'); txt(palco, 600, BASE - 96, 'superior', 'font-size:10px;text-anchor:start'); }
    },
  });
})();

/* ---------- Figura 3 · o que a bengala não vê e quanto tempo dão 60 cm (Safe Guide) ---------- */
(function () {
  const raiz = document.getElementById('fig-safe');
  const svg = document.getElementById('safe-svg');
  if (!raiz || !svg) return;
  marcador(svg, 'safe-seta');
  const palco = S('g', null, svg);
  const CHAO = 270, PX_M = 118;              /* 1,70 m de pessoa ≈ 200 px */
  const PEITO = { x: 150, y: 104 };
  const obstaculo = (x, cor) => {
    linha(palco, `M${x + 70} ${CHAO} V40 H${x + 10}`, 'stroke-width:3');
    caixa(palco, x - 6, 52, 34, 58, cor);
    txt(palco, x + 11, 81, 'placa', 'font-size:10px');
  };
  const pessoa = () => {
    S('circle', { cx: 140, cy: 72, r: 15, style: COR.k + ';stroke-width:1.5' }, palco);
    linha(palco, `M140 87 V190 M140 190 L120 ${CHAO} M140 190 L160 ${CHAO} M140 115 L172 160`, 'stroke-width:2.2;stroke:var(--fg)');
  };
  const bengala = (zona) => {
    linha(palco, `M172 160 L262 ${CHAO - 2}`, 'stroke-width:2.2;stroke:var(--fg)');
    if (zona) { S('rect', { x: 170, y: 196, width: 140, height: CHAO - 196, style: COR.gr + ';stroke-width:1;opacity:.5' }, palco); txt(palco, 240, 210, 'bengala', 'font-size:10px'); }
  };
  const colar = () => caixa(palco, 140, 96, 22, 16, 'bl');
  const cone = (m) => {
    const len = m * PX_M;
    S('path', { d: `M${PEITO.x + 12} ${PEITO.y} L${PEITO.x + 12 + len} ${PEITO.y - 26} L${PEITO.x + 12 + len} ${PEITO.y + 26} Z`, style: COR.bl + ';stroke-width:1;opacity:.55' }, palco);
    linha(palco, `M${PEITO.x + 12} ${PEITO.y + 40} H${PEITO.x + 12 + len}`, 'stroke-dasharray:3 3');
    txt(palco, PEITO.x + 12 + len / 2, PEITO.y + 52, (m < 1 ? '60 cm' : '1,8 m'), 'font-size:11px');
    return PEITO.x + 12 + len;
  };
  new StepFig(raiz, {
    speed: 3000,
    notes: [
      'A bengala varre o chão à frente da pessoa e encontra o que está embaixo: degrau, buraco, base de poste. A faixa verde é o que ela cobre.',
      'Uma placa, um galho ou um fio acima da cintura não toca o chão. A bengala passa por baixo e o corpo bate. É o <b>obstáculo suspenso</b>, que o artigo quer resolver.',
      'O Safe Guide fica no peito, como colar. O sensor ultrassônico manda um pulso para a frente e mede o eco; com algo a 60 cm, o buzzer apita.',
      'Conta nossa: andando a 1,2 m/s (suposição; o artigo não informa velocidade nem tempo de reação), 60 cm viram 0,6 ÷ 1,2 = 0,5 s entre o apito e a batida.',
      'Para 1,5 s de aviso na mesma velocidade, o alcance precisaria ser 1,2 × 1,5 = 1,8 m. O eco dessa distância volta em 2 × 1,8 ÷ 343 ≈ 10 ms: o que limita é o alcance escolhido, não a rapidez da medição.',
    ],
    render(k) {
      palco.replaceChildren();
      linha(palco, `M10 ${CHAO} H630`, 'stroke-width:2');
      pessoa();
      bengala(true);
      if (k <= 1) { obstaculo(330, k === 1 ? 'rd' : 'k'); if (k === 1) { txt(palco, 470, 80, 'acima da cintura:', 'text-anchor:start;font-size:11px'); txt(palco, 470, 96, 'a bengala não acha', 'text-anchor:start;font-size:11px;fill:var(--red)'); } return; }
      colar();
      const fim = cone(k === 4 ? 1.8 : 0.6);
      obstaculo(fim + 4, 'am');
      if (k === 2) { txt(palco, 150, 30, 'bip!', 'font-size:14px;font-weight:700;fill:var(--amber)'); }
      if (k >= 3) {
        const tempo = k === 4 ? '1,5 s' : '0,5 s';
        caixa(palco, 440, 150, 180, 64, 'am');
        txt(palco, 530, 172, 'a 1,2 m/s (suposição)');
        txt(palco, 530, 194, 'aviso de ' + tempo, 'font-weight:700');
        if (k === 4) txt(palco, 530, 236, 'eco ida e volta ≈ 10 ms', 'font-size:11px;fill:var(--muted)');
      }
    },
  });
})();
