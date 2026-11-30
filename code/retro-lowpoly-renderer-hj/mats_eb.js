// KUCHISAKE-ONNA video: extra surfaces + the painting board for signs, food, animals and props.
// Loaded after mats2.js and stick.js.  koTex(name, slot, [x, y, w, h], draw) paints into one of the old 3D face tiles of the atlas (512 x 512 each, unused by the 2D cast).
'use strict';
{ const _bm = buildMaterials2; buildMaterials2 = function () { _bm();
    const a = pnoise(9, 9, 201), b = pnoise(70, 70, 202), c = pnoise(250, 250, 203), w = pnoise(4, 4, 204), crk = pnoise(14, 14, 205), st = pnoise(5, 16, 208);
    mkMat2('asphalt', 3.0, 2.2, (x, y, u, v) => { const wet = sstep(0.0, 0.42, w(u, v) + a(u, v) * 0.45), sp = c(u, v); let k = 0.94 + a(u, v) * 0.1 + b(u, v) * 0.08 + (sp > 0.55 ? 0.2 : 0) - (sp < -0.6 ? 0.12 : 0);
      const cr = Math.abs(crk(u, v) + b(u, v) * 0.25); if (cr < 0.02) k *= 0.6; k *= 1 - 0.3 * wet; return { c: [k, k, k * 1.04], h: 0.5 + b(u, v) * 0.1 + sp * 0.1 * (1 - wet) - (cr < 0.02 ? 0.22 : 0), r: 0.92 - 0.66 * wet }; });
    mkMat2('concrete', 2.4, 2.6, (x, y, u, v) => { const n = 3, fu = (u * n) % 1, fv = (v * n) % 1, e = Math.min(fu, 1 - fu, fv, 1 - fv), id = h2(Math.floor(u * n), Math.floor(v * n), 7);
      let k = 0.92 + (id - 0.5) * 0.14 + a(u, v) * 0.1 + b(u, v) * 0.07 + c(u, v) * 0.05, hh = 0.6 + b(u, v) * 0.08; if (e < 0.02) { k *= 0.5; hh = 0.2; } return { c: [k, k * 0.99, k * 0.95], h: hh, r: 0.86 }; });
    // concrete block wall: running bond, deep joints, rain streaks from the top
    mkMat2('block', 1.6, 3.0, (x, y, u, v) => { const rows = 4, row = Math.floor(v * rows), fv = (v * rows) % 1, us = u * 2 + (row % 2) * 0.5, uu = us % 1, e = Math.min(fv, 1 - fv, uu * 2, (1 - uu) * 2), id = h2(row, Math.floor(us) % 2, 9);
      let k = 0.9 + (id - 0.5) * 0.16 + a(u, v) * 0.1 + b(u, v) * 0.1 + c(u, v) * 0.06 - Math.max(0, st(u, v)) * 0.12, hh = 0.6 + b(u, v) * 0.14 + c(u, v) * 0.05; if (e < 0.05) { const t = e / 0.05; k *= 0.5 + 0.5 * t; hh = 0.15 + 0.45 * t; } return { c: [k, k, k * 0.98], h: hh, r: 0.9 }; });
    mkMat2('roof', 1.4, 3.0, (x, y, u, v) => { const rdg = Math.sin(u * 14 * 6.2832) * 0.5 + 0.5, rust = sstep(0.1, 0.5, a(u, v) + b(u, v) * 0.3), lap = (v * 2) % 1 < 0.03 ? 0.6 : 1, k = (0.8 + 0.25 * rdg) * lap;
      return { c: [k * (1 + 0.45 * rust), k * (1 - 0.12 * rust), k * (1 - 0.4 * rust)], h: rdg * 0.8, r: 0.45 + 0.4 * rust }; });
    // Japanese roof tiles: rows of rounded tiles, each row overlapping the next
    mkMat2('kawara', 1.5, 3.4, (x, y, u, v) => { const R = 6, C = 7, row = Math.floor(v * R), fv = (v * R) % 1, fu = (u * C) % 1, col = Math.floor(u * C), id = h2(row, col, 21), rd = Math.sqrt(Math.max(0, 1 - (2 * fu - 1) * (2 * fu - 1)));
      let k = 0.82 + 0.3 * rd + (id - 0.5) * 0.12 + b(u, v) * 0.05, hh = 0.25 + 0.6 * rd + 0.12 * fv; if (fv > 0.9) { k *= 0.55; hh *= 0.6; } if (fu < 0.05 || fu > 0.95) k *= 0.6; return { c: [k * 0.96, k, k * 1.06], h: hh, r: 0.34 + 0.2 * id }; });
    const lf = pnoise(22, 22, 206);
    mkMat2('leaf', 1.2, 3.6, (x, y, u, v) => { const N = 13, px = u * N, py = v * N, ix = Math.floor(px), iy = Math.floor(py); let d1 = 9, id = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const cx = ((ix + i) % N + N) % N, cy = ((iy + j) % N + N) % N, an = h2(cx, cy, 33) * 3.1416, dx = px - (ix + i + h2(cx, cy, 31)), dy = py - (iy + j + h2(cx, cy, 32)), ca = Math.cos(an), sa = Math.sin(an), d = Math.hypot((dx * ca + dy * sa) * 0.8, (-dx * sa + dy * ca) * 1.7); if (d < d1) { d1 = d; id = h2(cx, cy, 34); } }
      const lk = 1 - sstep(0.42, 0.62, d1), k = (0.4 + 0.78 * lk) * (0.8 + 0.4 * id) * (1 - 0.25 * sstep(0, 0.4, d1) * lk); return { c: [k * 0.92, k * 1.06, k * 0.78], h: 0.25 + 0.7 * lk * (1 - d1 * 0.6), r: 0.74 }; });
    mkMat2('stucco', 2.2, 1.4, (x, y, u, v) => { const k = 0.96 + a(u, v) * 0.07 + b(u, v) * 0.05 + st(u, v) * 0.07 + c(u, v) * 0.03; return { c: [k, k * 0.99, k * 0.96], h: 0.5 + b(u, v) * 0.1 + c(u, v) * 0.06, r: 0.8 }; });
    uploadMats(MAT_CANVAS); uploadMatsN(MATN_CANVAS); }; }

const KO_TEX = []; const koTex = (name, slotName, r, draw) => KO_TEX.push([name, slotName, r, draw]);
{ const _ba = buildAtlas2; buildAtlas2 = function () { _ba(); for (const [name, sl, r, draw] of KO_TEX) { const t = TX[sl]; if (!t) throw new Error('slot ' + sl); const x0 = Math.round(t[0] * ATL_W - 1), y0 = Math.round(t[1] * ATL_H - 1);
      ac.save(); ac.translate(x0 + r[0], y0 + r[1]); ac.beginPath(); ac.rect(0, 0, r[2], r[3]); ac.clip(); ac.clearRect(0, 0, r[2], r[3]); ac.lineCap = 'round'; ac.lineJoin = 'round'; draw(ac, r[2], r[3]); ac.restore();
      TX[name] = [(x0 + r[0] + 2) / ATL_W, (y0 + r[1] + 2) / ATL_H, (r[2] - 4) / ATL_W, (r[3] - 4) / ATL_H]; } uploadAtlas(acv2); }; }
// ---- painting helpers
const KINK = '#2a1a17', JP = '"Noto Sans CJK JP"', JPS = '"Noto Serif CJK JP"';
function kTxt(c, s, x, y, font, col, al, bl) { c.font = font; c.fillStyle = col; c.textAlign = al || 'center'; c.textBaseline = bl || 'middle'; c.fillText(s, x, y); }
function kVert(c, s, x, y0, step, font, col) { for (let i = 0; i < s.length; i++) kTxt(c, s[i], x, y0 + i * step, font, col); }
function kGrime(c, w, h, seed, a) { const r = rng(seed); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(50,35,20,${(a || 0.08) * r()})`; c.beginPath(); c.ellipse(r() * w, r() * h, 4 + r() * w * 0.12, 3 + r() * h * 0.08, r() * 3, 0, 7); c.fill(); } }
const kLG = (c, x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; };
const kRG = (c, x0, y0, r0, x1, y1, r1, stops) => { const g = c.createRadialGradient(x0, y0, r0, x1, y1, r1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; };
// fill + dark outline of the current path
function kFS(c, fill, lw, ink) { if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = ink || KINK; c.lineWidth = lw; c.stroke(); } }
function kEll(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); }
function kShine(c, x, y, rx, ry, rot, a) { c.save(); c.globalAlpha = a === undefined ? 0.75 : a; c.fillStyle = '#ffffff'; kEll(c, x, y, rx, ry, rot); c.fill(); c.restore(); }

// ------------------------------------------------------------------ tile 1: signs
