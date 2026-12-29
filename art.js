// Every picture for the made-up brands is drawn here. No stock photos.
let uid = 0; const id = () => 'a' + (++uid);
import { MORE } from './more.js';
const r = (x, y, w, h, f, rx = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${rx}" ${e}/>`;
const c = (x, y, q, f, e = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
const p = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const l = (d, s, w, e = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const g = (t, s) => `<g transform="${t}">${s}</g>`;
const face = (x, y, s, k = '#1B2250') => c(x - s * .16, y, s * .045, k) + c(x + s * .16, y, s * .045, k) + l(`M${x - s * .1} ${y + s * .1}Q${x} ${y + s * .2} ${x + s * .1} ${y + s * .1}`, k, s * .04);
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

const block = (t, x, y, s, f, fc) => ({
  sq: r(x, y, s, s, f), ci: c(x + s / 2, y + s / 2, s / 2, f), ar: p(`M${x} ${y + s}V${y + s / 2}A${s / 2} ${s / 2} 0 0 1 ${x + s} ${y + s / 2}V${y + s}H${x + s * .72}V${y + s * .55}A${s * .22} ${s * .22} 0 0 0 ${x + s * .28} ${y + s * .55}V${y + s}Z`, f),
  dm: p(`M${x} ${y + s}V${y + s / 2}A${s / 2} ${s / 2} 0 0 1 ${x + s} ${y + s / 2}V${y + s}Z`, f), tr: p(`M${x} ${y + s}L${x + s / 2} ${y + s * .1}L${x + s} ${y + s}Z`, f), qt: p(`M${x} ${y + s}V${y}A${s} ${s} 0 0 1 ${x + s} ${y + s}Z`, f), ql: p(`M${x + s} ${y + s}V${y}A${s} ${s} 0 0 0 ${x} ${y + s}Z`, f)
})[t] + (fc ? face(x + s / 2, y + s * (t === 'tr' ? .68 : .55), s) : '');
const croissant = (x, y, s, a, b, k, rot = 0) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, [[-86, 44, 24, 34, -62], [86, 44, 24, 34, 62], [-62, 4, 32, 48, -40], [62, 4, 32, 48, 40], [-30, -22, 38, 58, -18], [30, -22, 38, 58, 18], [0, -30, 40, 62, 0]].map(([u, v, w, h, o], i) => `<ellipse cx="${u}" cy="${v}" rx="${w}" ry="${h}" fill="${i % 2 ? b : a}" stroke="${k}" stroke-width="5" transform="rotate(${o} ${u} ${v})"/>`).join(''));
const loaf = (x, y, s, a, b, k, rot) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, p('M-124 58C-150 8 -134 -44 -84 -56C-50 -74 50 -74 84 -56C134 -44 150 8 124 58Q0 78 -124 58Z', a, `stroke="${k}" stroke-width="5"`) + N(3, i => l(`M${-76 + i * 62} 14Q${-50 + i * 62} -14 ${-36 + i * 62} -44`, b, 15)));
const donut = (x, y, q, a, b, bg, sp) => c(x, y, q, a) + c(x, y, q * .88, b) + c(x, y, q * .32, a) + c(x, y, q * .26, bg) + N(14, i => { const t = i * 2.4, d = q * (.5 + (i % 3) * .11); return g(`translate(${(x + Math.cos(t) * d).toFixed(1)} ${(y + Math.sin(t) * d).toFixed(1)}) rotate(${i * 53})`, r(-q * .06, -q * .018, q * .12, q * .036, sp[i % sp.length], q * .02)); });
const cup = (x, y, q, a, b, k) => c(x, y, q * 1.35, a) + r(x + q * .8, y - q * .13, q * .62, q * .26, '#fff', q * .13) + c(x, y, q, '#fff') + c(x, y, q * .82, k) + p(`M${x} ${y + q * .42}C${x - q * .62} ${y} ${x - q * .3} ${y - q * .46} ${x} ${y - q * .16}C${x + q * .3} ${y - q * .46} ${x + q * .62} ${y} ${x} ${y + q * .42}Z`, b);
const scissors = (x, y, s, k, rot) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, c(-34, 88, 27, 'none', `stroke="${k}" stroke-width="14"`) + c(34, 88, 27, 'none', `stroke="${k}" stroke-width="14"`) + p('M-22 66L18 -120Q30 -100 26 -70L-6 74Z', k) + p('M22 66L-18 -120Q-30 -100 -26 -70L6 74Z', k) + c(0, 8, 6, '#fff'));
const comb = (x, y, s, k, rot) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, r(-150, -34, 300, 34, k, 10) + N(22, i => r(-146 + i * 13.4, -6, i > 10 ? 5 : 8, 58, k, 2)));
const tee = (x, y, s, f, inner = '') => g(`translate(${x} ${y}) scale(${s})`, p('M-60 -120Q0 -84 60 -120L150 -78L122 6L84 -10V130H-84V-10L-122 6L-150 -78Z', f, 'stroke="#111" stroke-width="5" stroke-linejoin="round"') + inner);
const dress = (x, y, s, f, k, t = 0) => g(`translate(${x} ${y}) scale(${s})`, l('M0 -168Q0 -186 14 -186T14 -160Q0 -156 0 -146L-58 -118M0 -146L58 -118', k, 6) + p(t === 1 ? 'M-52 -122L-26 -124Q0 -92 26 -124L52 -122L116 -20L84 4L66 -30V150H-66V-30L-84 4L-116 -20Z' : t === 2 ? 'M-46 -120H46L62 140H10L0 -20L-10 140H-62Z' : 'M-44 -122Q0 -84 44 -122Q30 -50 44 -30Q86 60 102 150Q0 176 -102 150Q-86 60 -44 -30Q-30 -50 -44 -122Z', f));

export const ART = {
  daycare(P, k) {
    const [sky, red, yel, grn, ink] = P, S = 150, bl = [['sq', 0, 5, red], ['ar', 1, 5, yel], ['sq', 2, 5, grn, 1], ['dm', 3, 5, ink], ['sq', 4, 5, yel], ['ar', 5, 5, red], ['sq', 6, 5, '#fff'], ['sq', 7, 5, grn],
      ['qt', 0, 4, yel], ['sq', 1, 4, red, 1], ['tr', 2, 4, ink], ['sq', 4, 4, '#fff', 1], ['dm', 5, 4, grn], ['sq', 6, 4, red], ['ql', 7, 4, yel], ['dm', 1, 3, '#fff'], ['tr', 4, 3, red], ['ci', 6, 3, yel, 1]];
    if (k === 'hero') return r(0, 0, 1200, 900, sky) + c(250, 210, 104, yel) + face(250, 206, 210) + N(12, i => g(`rotate(${i * 30} 250 210)`, r(240, 62, 20, 30, yel, 10))) + p('M700 190a50 50 0 0 1 96-20a40 40 0 0 1 60 34a34 34 0 0 1-10 66H700a40 40 0 0 1 0-80Z', '#fff') + bl.map(b => block(b[0], b[1] * S, b[2] * S, S, b[3], b[4])).join('');
    if (k === 0) return r(0, 0, 600, 600, yel) + block('sq', 100, 400, 200, red, 1) + block('sq', 300, 400, 200, grn) + block('dm', 200, 200, 200, '#fff', 1) + block('ci', 250, 80, 120, ink);
    if (k === 1) return r(0, 0, 600, 600, red) + N(4, i => r(60 + i * 120, 480 - i * 110, 120, 120 + i * 110, [yel, '#fff', sky, grn][i])) + c(480, 92, 52, yel) + face(480, 90, 100);
    return r(0, 0, 600, 600, grn) + c(300, 640, 330, yel) + c(300, 640, 250, red) + c(300, 640, 170, sky) + c(300, 640, 90, ink) + c(120, 130, 60, '#fff') + face(120, 128, 120) + c(470, 170, 44, yel);
  },
  cleaning(P, k) {
    const [bg, mint, lem, mid, ink] = P, q = id(), win = (n, m, w, h, x0, y0, f, f2) => N(n * m, i => { const x = x0 + (i % n) * w, y = y0 + (i / n | 0) * h; return r(x, y, w - 22, h - 26, (i * 7) % 5 === 0 ? f2 : f); });
    const W = k === 'hero' ? 1200 : 600, H = k === 'hero' ? 900 : 600, d = k === 'hero' ? 'M-60 760C200 520 160 210 470 150S780 520 960 560S1230 400 1300 180' : k === 1 ? 'M-40 470C160 420 180 120 360 130S420 420 660 330' : 'M-40 140C200 60 240 300 420 320S560 480 660 520', sw = k === 'hero' ? 330 : 210;
    if (k === 2) return r(0, 0, 600, 600, lem) + p('M210 230H390L430 600H170Z', bg) + r(196, 200, 208, 44, ink, 10) + l('M232 200C232 90 368 90 368 200', ink, 14) + c(300, 410, 70, mint) + c(455, 130, 40, '#fff') + c(510, 220, 22, '#fff') + c(110, 150, 26, '#fff');
    const n = W / 150, m = H / 150;
    return `<defs><clipPath id="${q}"><path d="${d}" fill="none"/></clipPath><mask id="${q}m">${r(0, 0, W, H, '#000')}${l(d, '#fff', sw)}</mask></defs>` + r(0, 0, W, H, bg) + win(n, m, 150, 150, 11, 13, mid, ink) + `<g mask="url(#${q}m)">${r(0, 0, W, H, mint)}${win(n, m, 150, 150, 11, 13, '#fff', lem)}${N(n * m, i => { const x = 11 + (i % n) * 150, y = 13 + (i / n | 0) * 150; return p(`M${x + 20} ${y + 100}L${x + 90} ${y + 16}H${x + 112}L${x + 42} ${y + 100}Z`, mint, 'opacity=".55"'); })}</g>` + (k === 'hero' ? g('translate(1080 470) rotate(28)', r(-190, -22, 380, 44, ink, 8) + r(-190, 16, 380, 14, lem) + r(-24, -250, 48, 240, lem, 20)) : '');
  },
  bakery(P, k) {
    const [bg, apr, plum, tom, but] = P, chk = (W, H, s) => N(Math.ceil(W / s) * Math.ceil(H / s), i => { const n = Math.ceil(W / s), x = i % n, y = i / n | 0; return (x + y) % 2 ? r(x * s, y * s, s, s, '#fff') : ''; });
    if (k === 'hero') return r(0, 0, 1200, 900, bg) + chk(1200, 900, 100) + c(620, 450, 350, '#fff') + c(620, 450, 350, 'none', `stroke="${plum}" stroke-width="8"`) + c(620, 450, 270, 'none', `stroke="${apr}" stroke-width="6"`) + croissant(620, 450, 2.05, apr, '#FF9A55', plum, -12) + donut(1060, 190, 150, apr, tom, bg, ['#fff', but, plum]) + cup(150, 210, 118, tom, '#fff', plum) + loaf(210, 740, 1.35, '#FF9A55', but, plum, -28) + donut(1050, 760, 130, but, plum, '#fff', ['#fff', apr, tom]);
    if (k === 0) return r(0, 0, 600, 600, tom) + croissant(300, 330, 2.2, apr, but, plum, 14);
    if (k === 1) return r(0, 0, 600, 600, but) + loaf(250, 160, 1.55, '#FF9A55', bg, plum, -8) + loaf(400, 340, 1.55, '#E9853F', but, plum, 6) + loaf(210, 510, 1.55, '#FF9A55', bg, plum, -4);
    return r(0, 0, 600, 600, plum) + cup(300, 300, 160, tom, bg, '#6B2A45') + donut(90, 520, 110, apr, but, plum, [tom, plum]) + donut(530, 90, 100, but, apr, plum, [plum, tom]);
  },
  barber(P, k) {
    const [bone, red, blu, mid, ink] = P, st = (W, H, s) => N(Math.ceil((W + H) / s / 4) + 1, i => p(`M${i * s * 4 - H} ${H}L${i * s * 4} 0H${i * s * 4 + s}L${i * s * 4 - H + s} ${H}Z`, red) + p(`M${i * s * 4 - H + 2 * s} ${H}L${i * s * 4 + 2 * s} 0H${i * s * 4 + 3 * s}L${i * s * 4 - H + 3 * s} ${H}Z`, blu));
    if (k === 'hero') return r(0, 0, 1200, 900, bone) + st(1200, 900, 92) + c(610, 450, 330, ink) + c(610, 450, 296, bone) + scissors(560, 460, 1.75, ink, -24) + comb(700, 470, 1.25, red, 62) + r(120, 610, 180, 200, ink, 26) + r(150, 560, 120, 60, red, 12) + r(140, 670, 140, 80, bone);
    if (k === 0) return r(0, 0, 600, 600, ink) + scissors(300, 310, 2.1, bone, 32) + c(300, 318, 14, red);
    if (k === 1) return r(0, 0, 600, 600, blu) + comb(300, 180, 1.7, ink, -8) + comb(300, 420, 1.7, red, 172);
    return r(0, 0, 600, 600, red) + r(200, 70, 200, 460, bone, 100) + `<g clip-path="inset(120px 0 120px 0)">${N(6, i => p(`M200 ${40 + i * 110}L400 ${-30 + i * 110}V${10 + i * 110}L200 ${80 + i * 110}Z`, i % 2 ? red : ink))}</g>` + r(180, 60, 240, 60, ink, 20) + r(180, 480, 240, 60, ink, 20);
  },
  print(P, k) {
    const [bg, mag, cy, yel, ink] = P, M = 'style="mix-blend-mode:multiply"', dots = (x0, y0, n, m, s, f, mx) => N(n * m, i => { const x = i % n, y = i / n | 0; return c(x0 + x * s + (y % 2) * s / 2, y0 + y * s * .87, mx * (1 - y / m), f, M); }), reg = (x, y) => c(x, y, 18, 'none', `stroke="${ink}" stroke-width="3"`) + l(`M${x - 30} ${y}H${x + 30}M${x} ${y - 30}V${y + 30}`, ink, 3);
    if (k === 'hero') return r(0, 0, 1200, 900, bg) + c(430, 360, 290, cy, M) + c(780, 360, 290, mag, M) + c(605, 640, 290, yel, M) + dots(40, 30, 14, 10, 30, ink, 13) + tee(605, 480, 1.7, '#fff', c(-28, 6, 40, cy, M) + c(28, 6, 40, mag, M) + c(0, 52, 40, yel, M)) + reg(70, 830) + reg(1130, 70) + N(4, i => r(940 + i * 54, 806, 54, 54, [cy, mag, yel, ink][i]));
    if (k === 0) return r(0, 0, 600, 600, yel) + tee(300, 310, 1.85, ink, c(-26, 10, 42, cy, 'style="mix-blend-mode:screen"') + c(26, 10, 42, mag, 'style="mix-blend-mode:screen"'));
    if (k === 1) return r(0, 0, 600, 600, bg) + c(220, 220, 190, cy, M) + c(390, 260, 190, mag, M) + c(280, 410, 170, yel, M) + reg(60, 540);
    return r(0, 0, 600, 600, mag) + dots(20, 40, 15, 16, 40, ink, 21) + N(5, i => g(`rotate(${-10 + i * 5} 300 760)`, r(170, 170, 260, 340, ['#fff', yel, '#fff', cy, '#fff'][i], 6, `stroke="${ink}" stroke-width="4"`))) + c(300, 330, 74, mag);
  },
  home(P, k) {
    const [ice, org, ch, blu, ink] = P;
    if (k === 'hero') return r(0, 0, 1200, 900, blu) + N(9, i => r(0, i * 100 + 40, 1200, 36, ice, 0, 'opacity=".5"')) + c(900, 300, 170, '#fff', 'opacity=".5"') + p('M130 470L600 130L1070 470V900H130Z', ch) + `<g>${N(6, i => p(`M${600 - (330 - i * 52)} 900V${760 - 0}A${330 - i * 52} ${330 - i * 52} 0 0 1 ${600 + (330 - i * 52)} 760V900Z`, [org, '#FF8A4C', '#FFB35C', '#FFD98A', org, ink][i]))}</g>` + p('M80 480L600 104L1120 480L1078 536L600 192L122 536Z', ink) + r(840, 150, 90, 170, ink) + r(250, 520, 0, 0, ice) + N(4, i => c(885 + i * 34, 96 - i * 34, 26 + i * 12, '#fff', 'opacity=".75"'));
    if (k === 0) return r(0, 0, 600, 600, org) + p('M300 90C400 220 460 290 460 380A160 160 0 0 1 140 380C140 300 210 270 220 190C262 220 282 250 286 290C310 230 318 160 300 90Z', ink) + p('M300 310C350 370 372 400 372 440A72 72 0 0 1 228 440C228 400 262 380 300 310Z', '#FFD98A');
    if (k === 1) return r(0, 0, 600, 600, blu) + N(6, i => g(`rotate(${i * 60} 300 300)`, l('M300 300V70M300 150L245 100M300 150L355 100M300 215L262 180M300 215L338 180', '#fff', 22))) + c(300, 300, 30, ink);
    return r(0, 0, 600, 600, ch) + r(120, 120, 360, 360, ice, 180) + N(41, i => g(`rotate(${-130 + i * 6.5} 300 300)`, r(296, 138, 8, i % 5 ? 20 : 36, ink))) + g('rotate(48 300 300)', p('M288 300L300 170L312 300Z', org)) + c(300, 300, 26, org);
  },
  shop(P, k) {
    const [lil, rust, ink, grn, pal] = P;
    if (k === 'hero') return r(0, 0, 1200, 900, lil) + p('M90 900V430A210 210 0 0 1 510 430V900Z', pal) + p('M690 900V330A220 220 0 0 1 1130 330V900Z', rust) + l('M0 210H1200', ink, 9) + dress(300, 470, 1.85, ink, ink) + dress(640, 430, 1.42, grn, ink, 1) + dress(910, 480, 1.8, pal, ink) + dress(1110, 420, 1.25, ink, ink, 2) + N(9, i => c(840 + (i % 3) * 70, 560 + (i / 3 | 0) * 64, 13, rust));
    if (k === 0) return r(0, 0, 600, 600, rust) + p('M110 600V310A190 190 0 0 1 490 310V600Z', lil) + dress(300, 370, 1.35, ink, ink);
    if (k === 1) return r(0, 0, 600, 600, grn) + dress(180, 330, 1.2, pal, pal, 1) + dress(430, 330, 1.2, lil, pal);
    return r(0, 0, 600, 600, pal) + r(150, 220, 300, 320, ink, 8) + l('M220 260C220 100 380 100 380 260', rust, 18) + c(300, 390, 70, lil) + p('M300 320a70 70 0 0 1 0 140Z', rust);
  },
  other(P, k) {
    const [bg, pnk, frs, mar, ink] = P, t = (x, y, s, o, a, b) => g(`translate(${x} ${y}) rotate(${o * 90} ${s / 2} ${s / 2})`, r(0, 0, s + 1, s + 1, a) + N(4, i => p(`M0 0H${s * (1 - i * .24)}A${s * (1 - i * .24)} ${s * (1 - i * .24)} 0 0 1 0 ${s * (1 - i * .24)}Z`, i % 2 ? a : b))), C = [[frs, pnk], [pnk, frs], [mar, ink], [ink, mar], [bg, frs], [frs, mar], [pnk, ink]];
    if (k === 'hero') return N(12, i => { const q = C[(i * 5 + (i / 4 | 0)) % 7]; return t((i % 4) * 300, (i / 4 | 0) * 300, 300, (i * 3 + (i >> 2)) % 4, q[0], q[1]); });
    if (k === 0) return N(4, i => t((i % 2) * 300, (i >> 1) * 300, 300, [2, 3, 1, 0][i], pnk, frs));
    if (k === 1) return t(0, 0, 600, 1, mar, ink);
    return N(9, i => t((i % 3) * 200, (i / 3 | 0) * 200, 200, i % 4, i % 2 ? frs : bg, i % 2 ? pnk : frs));
  }
};
export const art = (T, k, cls = '') => `<svg class="art ${cls}" viewBox="0 0 ${k === 'hero' ? '1200 900' : '600 600'}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[T.id](T.P, k)}</svg>`;

// Marks: 100 by 100, f is the main colour, h the second
export const MARK = {
  daycare: (f, h) => r(8, 62, 28, 30, f) + r(36, 40, 28, 52, h) + r(64, 40, 28, 52, f) + p('M64 40A14 14 0 0 1 92 40Z', f) + c(22, 44, 13, h),
  cleaning: (f, h) => r(10, 10, 80, 80, f, 8) + p('M10 66C38 60 40 26 66 24S84 20 90 14V44C74 46 70 56 60 68S34 88 10 90Z', h) + r(47, 10, 6, 80, f) + r(10, 47, 80, 6, f),
  bakery: (f, h) => N(12, i => c(50 + 37 * Math.cos(i * .5236), 50 + 37 * Math.sin(i * .5236), 12, f)) + c(50, 50, 38, f) + croissant(50, 56, .27, h, h, f, 0),
  barber: (f, h) => r(30, 8, 40, 84, f, 20) + `<g>${N(4, i => p(`M34 ${36 + i * 15}L66 ${22 + i * 15}V${30 + i * 15}L34 ${44 + i * 15}Z`, h))}</g>`,
  print: (f, h) => c(37, 38, 27, f) + c(63, 38, 27, h, 'opacity=".9"') + c(50, 62, 27, f, 'fill-opacity=".55"'),
  home: (f, h) => p('M50 8L96 46L88 56L82 51V92H18V51L12 56L4 46Z', f) + p('M50 38C62 54 68 60 68 70A18 18 0 0 1 32 70C32 60 44 56 50 38Z', h),
  shop: (f, h) => p('M14 92V46A36 36 0 0 1 86 46V92Z', f) + l('M50 34Q50 26 56 26T56 38Q50 40 50 46L28 62H72L50 46', h, 5),
  other: (f, h) => p('M10 10H90A80 80 0 0 1 10 90Z', f) + p('M10 10H62A52 52 0 0 1 10 62Z', h) + p('M10 10H36A26 26 0 0 1 10 36Z', f)
};
export const mark = (T, f, h, cls = '') => `<svg class="mk ${cls}" viewBox="0 0 100 100" aria-hidden="true">${MARK[T.id](f, h)}</svg>`;
export { r, c, p, l, g, N, croissant, loaf, donut, cup, face };
{ const H = { r, c, p, l, g, N, face, cup }; for (const k in MORE) { ART[k] = (P, q) => MORE[k].art(H, P, q); MARK[k] = (f, h) => MORE[k].mark(H, f, h); } }
