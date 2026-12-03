import { S } from '../../../../lib/dom.js';
import { loop, ease, clamp01 } from '../../../../lib/loop.js';

/* Animações em loop da aula 03 de Negócios. Cada uma é montada num <aside data-loop="nome"> do consulta.html
   e redesenhada a partir de t ∈ [0,1). O quadro depende só de t, para o loop emendar. */
const montar = {};

/* A expansão envelhece: a lacuna de desemprego cai de +10 até abaixo de zero e os riscos crescem */
montar.expansao = (svg) => {
  svg.setAttribute('viewBox', '0 0 240 150');
  const X0 = 22, X1 = 168, Y = (g) => 104 - (g + 3) * (86 / 13); /* lacuna de −3 a +10 pontos */
  const lac = (u) => 10 * (1 - u) * (1 - u) - 2.5 * u;          /* curva estilizada, cruza zero perto de u = 0,6 */
  const yz = Y(0);
  S('rect', { class: 'bl', x: X0, y: Y(10), width: X1 - X0, height: yz - Y(10), style: 'opacity:.18' }, svg);
  S('rect', { class: 'am', x: X0, y: yz, width: X1 - X0, height: Y(-3) - yz, style: 'opacity:.22' }, svg);
  S('line', { class: 's', x1: X0, y1: yz, x2: X1, y2: yz, style: 'stroke-dasharray:3 3' }, svg);
  S('text', { class: 'tm', x: X0 - 4, y: Y(10) + 4, style: 'text-anchor:end' }, svg, '+10');
  S('text', { class: 'tm', x: X0 - 4, y: yz + 4, style: 'text-anchor:end' }, svg, '0');
  S('text', { class: 'tm', x: (X0 + X1) / 2, y: Y(-3) + 12 }, svg, 'tempo de expansão →');
  let d = '';
  for (let i = 0; i <= 40; i++) { const u = i / 40; d += (i ? 'L' : 'M') + (X0 + u * (X1 - X0)).toFixed(1) + ' ' + Y(lac(u)).toFixed(1); }
  S('path', { class: 's', d, style: 'fill:none;opacity:.45' }, svg);
  const ponto = S('circle', { class: 'acf', r: 5 }, svg);
  const fase = S('text', { class: 'tm', x: 96, y: 14 }, svg, '');
  /* medidores de risco à direita: crescem na fase velha */
  S('text', { class: 'tm', x: 206, y: 14 }, svg, 'riscos');
  const barra = (x, nome) => {
    S('rect', { class: 'k', x, y: 30, width: 16, height: 80, rx: 2 }, svg);
    S('text', { class: 'tm', x: x + 8, y: 124 }, svg, nome);
    return S('rect', { class: 'rd', x, y: 110, width: 16, height: 0, rx: 2 }, svg);
  };
  const inf = barra(176, 'infl.'), bol = barra(214, 'bolha');
  return (t) => {
    const u = ease(clamp01(t / 0.85));
    const g = lac(u);
    ponto.setAttribute('cx', X0 + u * (X1 - X0));
    ponto.setAttribute('cy', Y(g));
    fase.textContent = g > 0 ? 'jovem: sobra gente' : 'velha: mercado apertado';
    const r = clamp01((u - 0.45) / 0.55), rb = clamp01((u - 0.6) / 0.4);
    inf.setAttribute('height', 78 * r); inf.setAttribute('y', 110 - 78 * r);
    bol.setAttribute('height', 78 * rb); bol.setAttribute('y', 110 - 78 * rb);
  };
};

/* Curva de adoção de Rogers: o sino se preenche por segmento e a curva em S acumula */
montar.difusao = (svg) => {
  svg.setAttribute('viewBox', '0 0 240 150');
  const X = (z) => 12 + ((z + 3) / 6) * 216, BASE = 112;
  const pdf = (z) => Math.exp(-z * z / 2);
  const Yb = (z) => BASE - pdf(z) * 74;
  const erf = (x) => { const s = Math.sign(x), a = Math.abs(x), t = 1 / (1 + 0.3275911 * a);
    return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a)); };
  const cdf = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
  const Ys = (z) => BASE - cdf(z) * 92;
  const SEG = [[-3, -2, 'acf', 'inovadores'], [-2, -1, 'bl', 'early adopters'], [-1, 0, 'gr', 'maioria inicial'], [0, 1, 'am', 'maioria tardia'], [1, 3, 'k', 'retardatários']];
  const areas = SEG.map(([, , c]) => S('path', { class: c, style: 'stroke:none;opacity:.75' }, svg));
  let sino = '';
  for (let i = 0; i <= 60; i++) { const z = -3 + i / 10; sino += (i ? 'L' : 'M') + X(z).toFixed(1) + ' ' + Yb(z).toFixed(1); }
  S('path', { class: 's', d: sino, style: 'fill:none' }, svg);
  S('line', { class: 's', x1: X(-3), y1: BASE, x2: X(3), y2: BASE }, svg);
  [-2, -1, 0, 1].forEach((z) => S('line', { class: 's', x1: X(z), y1: BASE, x2: X(z), y2: Yb(z), style: 'stroke-dasharray:2 2;opacity:.6' }, svg));
  const curvaS = S('path', { class: 's', style: 'fill:none;stroke:var(--accent);stroke-width:2' }, svg);
  const nome = S('text', { x: 120, y: 132 }, svg, '');
  const pct = S('text', { class: 'tm', x: 120, y: 146 }, svg, '');
  const area = (a, b) => { if (b <= a) return ''; let d = `M${X(a).toFixed(1)} ${BASE}`;
    for (let z = a; z < b; z += 0.08) d += `L${X(z).toFixed(1)} ${Yb(z).toFixed(1)}`;
    return d + `L${X(b).toFixed(1)} ${Yb(b).toFixed(1)}L${X(b).toFixed(1)} ${BASE}Z`; };
  return (t) => {
    const z = -3 + 6 * clamp01(t / 0.85);
    SEG.forEach(([a, b], i) => areas[i].setAttribute('d', area(a, Math.min(b, z))));
    let d = '';
    for (let w = -3, i = 0; w <= z; w += 0.1, i++) d += (i ? 'L' : 'M') + X(w).toFixed(1) + ' ' + Ys(w).toFixed(1);
    curvaS.setAttribute('d', d);
    const i = Math.max(0, SEG.findIndex(([a, b]) => z >= a && z < b));
    const [a, b, , rotulo] = SEG[z >= 3 ? 4 : i];
    /* acumulado nos números redondos de Rogers (2,5 · 16 · 50 · 84 · 100), interpolado dentro do segmento */
    const C = [0, 2.5, 16, 50, 84, 100], k = z >= 3 ? 4 : i;
    const acum = C[k] + (C[k + 1] - C[k]) * clamp01((cdf(Math.min(z, b)) - cdf(a)) / (cdf(b) - cdf(a)));
    nome.textContent = rotulo;
    pct.textContent = `já adotaram: ${(Math.round(acum * 10) / 10).toString().replace('.', ',')}%`;
  };
};

document.querySelectorAll('[data-loop]').forEach((el) => {
  const f = montar[el.dataset.loop];
  if (!f) return;
  const svg = el.querySelector('svg');
  const frame = f(svg);
  loop(el, +(el.dataset.ms || 8000), frame, +(el.dataset.still || 0.5));
});
