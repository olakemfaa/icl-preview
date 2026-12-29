// Paints finished work for the current brand onto canvases. The home page cuts these into tiles.
import { ART, MARK } from './art.js'; import { ink, pale, paper, lum, slug } from './pieces.js';
// a breath between brush strokes, so painting never holds up a frame
const tick = () => new Promise(r => setTimeout(r, 0)); const memo = new Map(), load = (k, s) => { if (!memo.has(k)) { if (memo.size > 90) memo.delete(memo.keys().next().value); memo.set(k, new Promise((ok, no) => { const i = new Image(); i.onload = async () => { try { await i.decode(); } catch { } if (!k.startsWith('va-')) { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); await tick(); ok(c); } else ok(await createImageBitmap(i, { resizeWidth: innerWidth < 960 ? 1100 : 1400, resizeHeight: Math.round((innerWidth < 960 ? 1100 : 1400) * i.height / i.width), resizeQuality: 'high' }).catch(() => i)); }; i.onerror = no; i.src = s; })); } return memo.get(k); };
const svg = (k, vb, w, h, s) => load(k, 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${s}</svg>`));
const A = (b, k) => svg(b.id + k, k === 'hero' ? '0 0 1200 900' : '0 0 600 600', k === 'hero' ? 1200 : 600, k === 'hero' ? 900 : 600, ART[b.id](b.P, k)), M = (b, f, h) => svg(b.id + f + h, '0 0 100 100', 400, 400, MARK[b.id](f, h));
const kit = (c, b) => {
  const box = (x, y, w, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  const pic = (i, x, y, w, h, r = 0) => { const s = Math.max(w / i.width, h / i.height), W = w / s, H = h / s; c.save(); c.beginPath(); c.roundRect(x, y, w, h, r); c.clip(); c.drawImage(i, (i.width - W) / 2, (i.height - H) / 2, W, H, x, y, w, h); c.restore(); };
  const big = z => c.font = `${b.fw} ${z}px "${b.font}"`, sm = (z, w = 500) => c.font = `${w} ${z}px Karla, sans-serif`;
  const wrap = (s, w) => s.split('\n').flatMap(q => { const o = ['']; q.split(' ').forEach(t => { const n = (o.at(-1) + ' ' + t).trim(); if (c.measureText(n).width > w && o.at(-1)) o.push(t); else o[o.length - 1] = n; }); return o; });
  // words in a box: shrink until they fit
  const say = (s, x, y, w, h, z, col, { font = big, al = 'left', lh = 1.04, wt } = {}) => { let L; for (; ; z *= .94) { font(z, wt); L = wrap(s, w); if ((Math.max(...L.map(q => c.measureText(q).width)) <= w && L.length * z * lh <= h) || z < 7) break; } c.fillStyle = col; c.textAlign = al; c.textBaseline = 'alphabetic'; L.forEach((q, i) => c.fillText(q, x, y + z * (.82 + i * lh))); return { z, L, h: L.length * z * lh }; };
  return { box, pic, big, sm, say };
};
const posts = b => [[1, 1], [0, 0], [4, 2], [2, 'hero'], [3, 2], [0, 0]].map(([p, k], i) => ({ bg: b.P[p], k, t: b.posts[i][0], lay: i % 3 }));
async function post(c, b, i, x, y, s) {
  const { box, pic, say } = kit(c, b), q = posts(b)[i], a = await A(b, q.k), dk = lum(q.bg) < .42, tx = dk ? '#fff' : ink(b)[0]; box(x, y, s, s, 0, q.bg);
  if (q.lay === 0) { say(q.t, x + s * .08, y + s * .08, s * .84, s * .3, s * .14, tx); pic(a, x + s * .08, y + s * .42, s * .84, s * .5, s * .04); }
  else if (q.lay === 1) { pic(a, x, y, s, s * .62); say(q.t, x + s * .08, y + s * .67, s * .7, s * .28, s * .14, tx); }
  else { pic(a, x, y, s, s); box(x + s * .07, y + s * .6, s * .72, s * .32, 0, paper(b)); say(q.t, x + s * .12, y + s * .65, s * .62, s * .23, s * .11, ink(b)[0]); }
}
// Sixteen small pieces on one sheet. These are what the letters are made of.
export async function atlas(c, b, S) {
  const s = S / 4, { box, pic, say } = kit(c, b), [k, h] = ink(b), [lk, lh] = pale(b), at = i => [(i % 4) * s, (i / 4 | 0) * s]; await document.fonts.load(`${b.fw} 40px "${b.font}"`, b.name).catch(() => { });
  for (let i = 0; i < 6; i++) { await post(c, b, i, ...at(i), s); await tick(); }
  const [hero, a0, a1, a2] = await Promise.all(['hero', 0, 1, 2].map(q => A(b, q))); [hero, a0, a1, a2].forEach((a, i) => pic(a, ...at(6 + i), s, s));
  let [x, y] = at(10); box(x, y, s, s, 0, b.P[1]); c.drawImage(await M(b, lum(b.P[1]) < .42 ? '#fff' : k, lum(b.P[1]) < .42 ? b.P[4] : paper(b)), x + s * .2, y + s * .2, s * .6, s * .6);
  [x, y] = at(11); box(x, y, s, s, 0, paper(b)); c.drawImage(await M(b, k, h), x + s * .32, y + s * .12, s * .36, s * .36); say(b.name, x + s / 2, y + s * .6, s * .84, s * .3, s * .15, k, { al: 'center' });
  [x, y] = at(12); b.P.forEach((q, i) => box(x, y + s * i / 5, s, s / 5 + 1, 0, q));
  [x, y] = at(13); pic(hero, x, y, s, s * .6); box(x, y + s * .6, s, s * .4, 0, paper(b)); say(b.ad[0], x + s * .07, y + s * .66, s * .86, s * .28, s * .13, k);
  [x, y] = at(14); box(x, y, s, s, 0, h); say(b.h, x + s * .08, y + s * .1, s * .84, s * .8, s * .2, lum(h) > .4 ? k : '#fff');
  [x, y] = at(15); box(x, y, s, s, 0, paper(b)); box(x, y, s, s * .1, 0, '#D9DEE9'); say(b.h, x + s * .07, y + s * .17, s * .8, s * .3, s * .13, k); pic(hero, x + s * .07, y + s * .5, s * .86, s * .42, s * .03);
}
const P = {
  async websites(c, b, w, h, u, tall) {
    const { box, pic, big, sm, say } = kit(c, b), [k, hi] = ink(b), a = await A(b, 'hero'), m = await M(b, k, hi), g = u * 44; box(0, 0, w, h, 0, paper(b)); let y = 0; if (!tall) { box(0, 0, w, u * 34, 0, '#E3E7F0');['#F0655A', '#F3BE4F', '#5FC454'].forEach((q, i) => box(u * (16 + i * 20), u * 11, u * 12, u * 12, u * 6, q)); y = u * 34; }
    c.drawImage(m, g, y + u * 22, u * 44, u * 44); say(b.name, g + u * 56, y + u * 30, w * .5, u * 40, u * 28, k); box(w - g - u * 150, y + u * 22, u * 150, u * 44, u * 22, k); say(b.cta, w - g - u * 75, y + u * 34, u * 130, u * 30, u * 18, '#fff', { al: 'center', font: sm, wt: 700 });
    if (tall) { const r = say(b.h, g, y + u * 110, w - g * 2, h * .3, u * 120, k); const y2 = y + u * 110 + r.h + u * 30; say(b.sub, g, y2, w * .8, u * 90, u * 30, k, { font: sm, lh: 1.3 }); pic(a, 0, y2 + u * 110, w, h - y2 - u * 110); return; }
    const top = y + u * 110, H = h - top - u * 150; const r = say(b.h, g, top + H * .14, w * .42, H * .5, u * 86, k); say(b.sub, g, top + H * .14 + r.h + u * 18, w * .36, u * 70, u * 20, k, { font: sm, lh: 1.35 }); box(g, top + H * .14 + r.h + u * 96, u * 190, u * 54, u * 27, hi); say(b.cta, g + u * 95, top + H * .14 + r.h + u * 113, u * 170, u * 40, u * 20, lum(hi) > .4 ? k : '#fff', { al: 'center', font: sm, wt: 700 });
    pic(a, w * .5, top, w * .5 - g, H, u * 18); for (let i = 0; i < 3; i++) pic(await A(b, i), g + i * (w - g * 2 + u * 20) / 3, top + H + u * 26, (w - g * 2 - u * 40) / 3, u * 200, u * 14);
  },
  async design(c, b, w, h, u, tall) {
    const { box, pic, say } = kit(c, b), [k, hi] = ink(b), [lk, lh] = pale(b), g = u * 16, dk = lum(b.P[1]) < .42, t = dk ? '#fff' : k; box(0, 0, w, h, 0, paper(b)); const W = tall ? w : w * .6, H = tall ? h * .5 : h * .68;
    box(0, 0, W - g / 2, H - g / 2, 0, b.P[1]); const s = Math.min(W, H) * .44; c.drawImage(await M(b, t, dk ? b.P[4] : paper(b)), (W - s) / 2, H * .13, s, s); say(b.name, W / 2, H * .13 + s + H * .07, W * .86, H * .25, H * .19, t, { al: 'center' });
    if (tall) { box(0, H + g / 2, w / 2 - g / 2, h - H, 0, k); c.drawImage(await M(b, lk, lh), w * .25 - u * 110, H + (h - H) / 2 - u * 110, u * 220, u * 220); pic(await A(b, 'hero'), w / 2 + g / 2, H + g / 2, w / 2, (h - H) * .62); say(b.ad[0], w / 2 + g * 2, H + (h - H) * .7, w * .42, (h - H) * .26, u * 72, k); return; }
    pic(await A(b, 'hero'), W + g / 2, 0, w - W, h * .5); say(b.ad[0], W + u * 34, h * .55, w - W - u * 60, h * .2, u * 62, k); say(b.ad[1], W + u * 34, h * .76, w - W - u * 70, h * .1, u * 21, k, { font: kit(c, b).sm, lh: 1.3 }); box(W + u * 34, h * .88, u * 170, u * 44, u * 22, k); say(b.cta, W + u * 119, h * .88 + u * 13, u * 150, u * 30, u * 18, '#fff', { al: 'center', font: kit(c, b).sm, wt: 700 });
    box(0, H + g / 2, W * .5 - g, h - H, 0, k); const q = (h - H) * .56; c.drawImage(await M(b, lk, lh), W * .25 - q / 2 - g / 2, H + (h - H - q) / 2 + g / 4, q, q); b.P.forEach((f, i) => box(W * .5 + i * (W * .5 - g / 2) / 5, H + g / 2, W * .1 + 1, h - H, 0, f));
  },
  async ads(c, b, w, h, u, tall) {
    const { box, pic, sm, say } = kit(c, b), [k, hi] = ink(b), bh = tall ? u * 230 : u * 118; pic(await A(b, 'hero'), 0, 0, w, h - bh); box(0, h - bh, w, bh, 0, '#fff'); box(u * 28, u * 26, u * 118, u * 34, u * 17, '#0B0F1AD0'); say('Sponsored', u * 87, u * 34, u * 100, u * 30, u * 18, '#fff', { al: 'center', font: sm, wt: 700 });
    c.save(); c.font = '10px serif'; const bw = tall ? w * .82 : w * .6, z = tall ? u * 150 : u * 112; const { L, z: fz } = (() => { const q = say(b.ad[0], -9999, 0, bw - u * 70, h * .42, z, k); return q; })(); const hh = L.length * fz * 1.04 + u * 52; box(0, h - bh - hh - u * 34, bw, hh, 0, k); say(b.ad[0], u * 34, h - bh - hh - u * 34 + u * 30, bw - u * 70, h * .42, fz, '#fff'); c.restore();
    say(b.name, u * 34, h - bh + u * 24, w * .6, u * 40, u * (tall ? 42 : 28), '#111', { font: sm, wt: 700 }); say(b.ad[1], u * 34, h - bh + u * (tall ? 78 : 60), tall ? w * .86 : w * .6, u * (tall ? 84 : 50), u * (tall ? 31 : 20), '#333', { font: sm, lh: 1.25 }); const cw = u * (tall ? 260 : 190); box(w - cw - u * 34, h - bh + u * (tall ? 156 : 32), cw, u * (tall ? 60 : 54), u * 10, hi); say(b.cta, w - cw / 2 - u * 34, h - bh + u * (tall ? 174 : 50), cw - 10, u * 40, u * (tall ? 30 : 20), lum(hi) > .4 ? k : '#fff', { al: 'center', font: sm, wt: 700 });
  },
  async social(c, b, w, h, u, tall) { const { box } = kit(c, b); box(0, 0, w, h, 0, tall ? ink(b)[0] : '#fff'); const n = tall ? 2 : 3, m = tall ? 3 : 2, g = u * 14, sx = (w - g * (n - 1)) / n, sy = (h - g * (m - 1)) / m, s = tall || Math.max(sx, sy) / Math.min(sx, sy) > 1.08 ? Math.min(sx, sy) : Math.max(sx, sy), ox = (w - s * n - g * (n - 1)) / 2, oy = (h - s * m - g * (m - 1)) / 2; for (let i = 0; i < 6; i++) await post(c, b, i, ox + (i % n) * (s + g), oy + (i / n | 0) * (s + g), s).then(tick); },
  async video(c, b, w, h, u, tall) {
    const { box, pic, big, say } = kit(c, b), [k, hi] = ink(b), th = u * (tall ? 170 : 128), H = h - th; pic(await A(b, 'hero'), 0, 0, w, H); const G = c.createLinearGradient(0, H * .4, 0, H); G.addColorStop(0, '#0000'); G.addColorStop(1, '#000A'); c.fillStyle = G; c.fillRect(0, 0, w, H);
    const r = u * (tall ? 74 : 58); box(w / 2 - r, H * .4 - r, r * 2, r * 2, r, '#fff'); c.fillStyle = k; c.beginPath(); c.moveTo(w / 2 - r * .3, H * .4 - r * .45); c.lineTo(w / 2 + r * .5, H * .4); c.lineTo(w / 2 - r * .3, H * .4 + r * .45); c.fill();
    const W = b.posts[4][0].replace('\n', ' ').split(' '); let z = u * (tall ? 88 : 66); const sp = u * 10, wd = () => W.reduce((a, q) => a + c.measureText(q).width + z * .4 + sp, 0); big(z); while (wd() > w * .88) big(z *= .95); let x = (w - wd()) / 2; W.forEach((q, i) => { const n = c.measureText(q).width + z * .4; box(x, H - z * 1.75, n, z * 1.35, 0, i === 1 ? hi : k); c.fillStyle = i === 1 && lum(hi) > .4 ? k : '#fff'; c.textAlign = 'left'; big(z); c.fillText(q, x + z * .2, H - z * .75); x += n + sp; });
    box(0, H, w, th, 0, k); const bars = tall ? 64 : 120; for (let i = 0; i < bars; i++) { const v = (Math.sin(i * 1.7) * Math.sin(i * .37) * .5 + .5) * .7 + .15; box(u * 24 + i * (w - u * 48) / bars, H + th * (.5 - v / 2), (w - u * 48) / bars * .55, th * v, u * 2, i < bars * .42 ? hi : '#ffffff70'); } box(w * .43, H, u * 5, th, 0, '#fff');
  },
  async leads(c, b, w, h, u, tall, o) {
    const { box, sm, say } = kit(c, b), [k, hi] = ink(b); box(0, 0, w, h, 0, k); const R = o.rows(b).slice(0, tall ? 8 : 8), g = u * 26, rh = (h - g) / R.length; R.forEach((q, i) => { const y = g / 2 + i * rh, x = g + (q.x ? u * 30 : 0), W = w - g * 2 - (q.x ? u * 60 : 0); box(x, y + rh * .07, W, rh * .86, u * 12, q.x ? '#ffffff1c' : '#fff'); const z = Math.min(rh * .36, u * (tall ? 44 : 32)), ty = y + rh / 2 - z * .5; c.globalAlpha = q.x ? .62 : 1; say(q.n, x + rh * .95, ty, W * .5, rh, z, q.x ? '#fff' : k, { font: sm, wt: 700 }); say(q.x ? q.why : q.who, x + W - u * 22, ty, W * .4, rh, z * .86, q.x ? '#fff' : k, { font: sm, al: 'right' }); c.globalAlpha = 1; const cx = x + rh * .5, cy = y + rh / 2, r = rh * .22; if (!q.x) box(cx - r, cy - r, r * 2, r * 2, r, hi); c.strokeStyle = q.x ? '#ffffff90' : lum(hi) > .4 ? k : '#fff'; c.lineWidth = rh * .06; c.lineCap = 'round'; c.beginPath(); if (q.x) { c.moveTo(cx - r * .5, cy - r * .5); c.lineTo(cx + r * .5, cy + r * .5); c.moveTo(cx + r * .5, cy - r * .5); c.lineTo(cx - r * .5, cy + r * .5); } else { c.moveTo(cx - r * .45, cy); c.lineTo(cx - r * .1, cy + r * .38); c.lineTo(cx + r * .5, cy - r * .35); } c.stroke(); });
  },
  async assistants(c, b, w, h, u, tall, o) {
    const { box, sm, say } = kit(c, b), i = await load('va-photo', window.IMG?.['img/phone-call.jpg'] || 'img/phone-call.jpg'), s = Math.max(w / i.width, h * (tall ? .78 : 1.02) / i.height), W = w / s, H = h / s; box(0, 0, w, h, 0, '#35281F'); c.drawImage(i, (i.width - W) * (tall ? .56 : .3), 0, W, Math.min(H, i.height), 0, 0, w, Math.min(H, i.height) * s);
    const n = tall ? 4 : 5, rh = u * (tall ? 84 : 58), cw = tall ? w - u * 60 : w * .5, x = tall ? u * 30 : w - cw - u * 30, y0 = h - n * (rh + u * 10) - u * 20; o.tasks.slice(0, n).forEach((t, q) => { const y = y0 + q * (rh + u * 10); box(x, y, cw, rh, u * 12, '#fff'); const z = u * (tall ? 35 : 23); say(t[0], x + u * 22, y + rh / 2 - z * .5, cw * .74, z * 1.2, z, '#111', { font: sm, wt: 600 }); say('Done', x + cw - u * 22, y + rh / 2 - z * .5, cw * .22, rh, z, '#0B7A45', { font: sm, wt: 700, al: 'right' }); });
  }
};
export const warm = () => load('va-photo', window.IMG?.['img/phone-call.jpg'] || 'img/phone-call.jpg').catch(() => { });
export const paintScene = async (k, c, b, w, h, o) => { const tall = w / h < 1.1; await document.fonts.load(`${b.fw} 40px "${b.font}"`, b.name).catch(() => { }); await P[k](c, b, w, h, w / 1000 * (tall ? 1.0 : 1), tall, o); };
