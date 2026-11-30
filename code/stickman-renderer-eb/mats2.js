// Real-surface materials drawn in code: colour, relief (turned into a normal map) and roughness for each. Tiles repeat seamlessly.
// f(x, y, u, v) returns { c: brightness or [r,g,b] multiplier (1 = the part's own colour), h: height 0..1, r: roughness 0..1, a: 1 = keep part colour }
'use strict';
const MSZ = 512; const MATS = {}; const MAT_CANVAS = [], MATN_CANVAS = [];
function prand(seed) { let s = (seed * 2654435761) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function h2(a, b, seed) { let n = (a * 374761393 + b * 668265263 + (seed || 0) * 2147483647) | 0; n = (n ^ (n >>> 13)) * 1274126177 | 0; return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }
function pnoise(px, py, seed) { const r = prand(seed + 1), g = new Float32Array(px * py); for (let i = 0; i < g.length; i++) g[i] = r();
  return (u, v) => { const x = u * px, y = v * py; const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const x0 = ((xi % px) + px) % px, x1 = (x0 + 1) % px, y0 = ((yi % py) + py) % py, y1 = (y0 + 1) % py; const a = g[y0 * px + x0], b = g[y0 * px + x1], c = g[y1 * px + x0], d = g[y1 * px + x1];
    return (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy) * 2 - 1; }; }
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function mkMat2(name, size, bump, f) { const cv = document.createElement('canvas'), cn = document.createElement('canvas'); cv.width = cv.height = cn.width = cn.height = MSZ;
  const c = cv.getContext('2d'), c2 = cn.getContext('2d'); const im = c.createImageData(MSZ, MSZ), d = im.data, im2 = c2.createImageData(MSZ, MSZ), d2 = im2.data; const Hh = new Float32Array(MSZ * MSZ), Rr = new Float32Array(MSZ * MSZ);
  for (let y = 0; y < MSZ; y++) for (let x = 0; x < MSZ; x++) { const o = f(x, y, x / MSZ, y / MSZ); const i = (y * MSZ + x) * 4; const v = Array.isArray(o.c) ? o.c : [o.c, o.c, o.c];
    d[i] = Math.max(0, Math.min(255, v[0] * 191)); d[i + 1] = Math.max(0, Math.min(255, v[1] * 191)); d[i + 2] = Math.max(0, Math.min(255, v[2] * 191)); d[i + 3] = Math.max(0, Math.min(255, (o.a === undefined ? 1 : o.a) * 255));
    Hh[y * MSZ + x] = o.h || 0; Rr[y * MSZ + x] = o.r === undefined ? 0.6 : o.r; }
  const at = (x, y) => Hh[((y + MSZ) % MSZ) * MSZ + ((x + MSZ) % MSZ)];
  for (let y = 0; y < MSZ; y++) for (let x = 0; x < MSZ; x++) { const i = (y * MSZ + x) * 4; const dx = (at(x + 1, y) - at(x - 1, y)) * bump, dy = (at(x, y + 1) - at(x, y - 1)) * bump;
    d2[i] = Math.max(0, Math.min(255, 127.5 - dx * 127.5)); d2[i + 1] = Math.max(0, Math.min(255, 127.5 - dy * 127.5)); d2[i + 2] = 255; d2[i + 3] = Math.max(0, Math.min(255, Rr[y * MSZ + x] * 255)); }
  c.putImageData(im, 0, 0); c2.putImageData(im2, 0, 0); MATS[name] = { i: MAT_CANVAS.length, s: size }; MAT_CANVAS.push(cv); MATN_CANVAS.push(cn); }
function buildMaterials2() {
  { // old floor planks, 5 per tile, running along u; worn smooth down the middle, dark open gaps
    const grain = pnoise(4, 150, 11), fine = pnoise(60, 256, 12), blot = pnoise(7, 7, 13), wear = pnoise(5, 3, 14), swirl = pnoise(3, 20, 15);
    mkMat2('planks', 1.0, 3.2, (x, y, u, v) => { const PW = MSZ / 5, b = Math.floor(y / PW), yy = y - b * PW; const xo = (x + h2(b, 0, 5) * MSZ) % MSZ; const jl = MSZ * (0.55 + 0.4 * h2(b, 1, 6)); let jd = Math.abs(xo - jl); jd = Math.min(jd, Math.abs(xo), MSZ - xo);
      const edge = Math.min(yy, PW - yy); const gap = Math.min(edge, jd * 1.3); const uu = u + h2(b, 2, 7), g = grain(uu + swirl(u, v) * 0.03, v * 5 + b * 0.37) * 0.5 + fine(uu, v) * 0.5;
      let k = 0.94 + (h2(b, 3, 8) - 0.5) * 0.22 + g * 0.10 + blot(u, v) * 0.07; let hgt = 0.62 + g * 0.05 + sstep(0, 9, edge) * 0.08; let r = 0.48 + wear(u, v) * 0.16 - g * 0.05;
      const kn = h2(b, 4, 9); if (kn > 0.55) { const kx = MSZ * h2(b, 5, 10), ky = PW * (0.3 + 0.4 * h2(b, 6, 11)); let dx = Math.abs(xo - kx); dx = Math.min(dx, MSZ - dx); const dd = Math.hypot(dx * 0.55, yy - ky); if (dd < 11) { const t = dd / 11; k *= 0.55 + 0.45 * t; hgt -= 0.05 * (1 - t); } }
      if (gap < 2.6) { const t = gap / 2.6; k *= 0.16 + 0.5 * t; hgt = 0.1 + 0.4 * t; r = 0.95; }
      return { c: [k * 1.03, k * 0.99, k * 0.93], h: hgt, r }; }); }
  { // dark hardwood, grain along v (posts, bed frame): cracks and pores
    const grain = pnoise(110, 3, 21), fine = pnoise(256, 40, 22), blot = pnoise(6, 6, 23), crack = pnoise(90, 2, 24);
    mkMat2('wood', 0.6, 2.6, (x, y, u, v) => { const g = grain(u + blot(u, v) * 0.012, v) * 0.6 + fine(u, v) * 0.4; let k = 0.95 + g * 0.16 + blot(u, v) * 0.08; let hgt = 0.6 + g * 0.09; const cr = crack(u, v * 0.7 + 0.2);
      if (cr > 0.86) { const t = (cr - 0.86) / 0.14; k *= 1 - 0.6 * t; hgt -= 0.35 * t; } return { c: [k, k * 0.985, k * 0.95], h: hgt, r: 0.5 - g * 0.08 }; }); }
  { // painted wall boards, 4 per tile, running along u: flaking paint, nail heads, a damp dark band low on each board
    const grain = pnoise(3, 120, 31), fine = pnoise(200, 200, 32), flake = pnoise(22, 30, 33), blot = pnoise(5, 5, 34), flake2 = pnoise(70, 70, 35);
    mkMat2('tabla', 0.8, 2.8, (x, y, u, v) => { const PW = MSZ / 4, b = Math.floor(y / PW), yy = y - b * PW; const edge = Math.min(yy, PW - yy); const g = grain(u + h2(b, 0, 3), v * 4) * 0.6 + fine(u, v) * 0.4;
      let k = 1.0 + blot(u, v) * 0.06 + g * 0.035 + (h2(b, 1, 4) - 0.5) * 0.07; let hgt = 0.66 + g * 0.02; let r = 0.62; let a = 1;
      const fl = flake(u + b * 0.31, v) * 0.8 + flake2(u, v) * 0.3 + blot(u * 1.0 + 0.3, v) * 0.5 - sstep(0, 30, edge) * 0.3; if (fl > 0.62) { const t = sstep(0.62, 0.7, fl); k = (0.5 + g * 0.16) * (1 - 0.0 * t); a = 1 - 0.82 * t; hgt -= 0.07 * t; r = 0.78; }
      for (let j = 0; j < 3; j++) { const nx = MSZ * (0.12 + 0.38 * j); for (const ny of [9, PW - 9]) { const dd = Math.hypot(x - nx, yy - ny); if (dd < 3.2) { k *= 0.45; hgt -= 0.05; a = 0.3; } } }
      if (edge < 2.4) { const t = edge / 2.4; k *= 0.2 + 0.55 * t; hgt = 0.2 + 0.4 * t; r = 0.9; }
      return { c: k, h: hgt, r, a }; }); }
  { // woven split bamboo (sawali): strips going over and under in a twill
    const fine = pnoise(180, 180, 41), blot = pnoise(8, 8, 42);
    mkMat2('sawali', 0.5, 3.6, (x, y, u, v) => { const S = MSZ / 16; const i = Math.floor(x / S), j = Math.floor(y / S); const fx = (x / S) % 1, fy = (y / S) % 1; const over = ((i + j) % 4) < 2;   // true: horizontal strip on top
      const t = over ? fy : fx; const prof = Math.sin(t * Math.PI); const along = over ? fx : fy; const dip = 0.5 + 0.5 * Math.cos((along - 0.5) * Math.PI * 0.9);
      let k = 0.92 + 0.1 * prof + fine(u, v) * 0.07 + blot(u, v) * 0.06 + (h2(over ? j : i, over ? 0 : 1, 4) - 0.5) * 0.16; if (prof < 0.25) k *= 0.6 + 1.6 * prof;
      return { c: [k * 1.04, k, k * 0.86], h: 0.3 + 0.5 * prof * (0.7 + 0.3 * dip) + (over ? 0.12 : 0), r: 0.5 + 0.2 * (1 - prof) }; }); }
  { // banig: fine pandan weave with dyed bands
    const fine = pnoise(200, 200, 51);
    mkMat2('banig', 0.42, 2.4, (x, y, u, v) => { const S = MSZ / 64; const i = Math.floor(x / S), j = Math.floor(y / S); const fx = (x / S) % 1, fy = (y / S) % 1; const over = ((i + j) % 2) === 0; const t = over ? fy : fx; const prof = Math.sin(t * Math.PI);
      let col = [1.02, 0.98, 0.78]; const band = Math.floor(j / 4) % 8, bi = Math.floor(i / 4) % 8; const zig = (Math.floor(i / 2) + Math.floor(j / 2)) % 4 < 2;
      if (band === 1 || band === 6) col = over ? [0.86, 0.28, 0.5] : col; else if (band === 3) col = over ? [0.25, 0.62, 0.42] : col; else if (band === 4 && zig) col = [0.5, 0.3, 0.68]; if ((bi === 2 || bi === 5) && !over) col = [0.9, 0.62, 0.22];
      const k = 0.86 + 0.16 * prof + fine(u, v) * 0.06; return { c: [col[0] * k, col[1] * k, col[2] * k], a: 0.25, h: 0.35 + 0.5 * prof, r: 0.45 + 0.2 * (1 - prof) }; }); }
  { // cotton cloth: tight plain weave, faint wrinkles
    const fine = pnoise(220, 220, 61), wr = pnoise(5, 9, 62), wr2 = pnoise(14, 6, 63);
    mkMat2('cloth', 0.22, 1.6, (x, y, u, v) => { const S = MSZ / 96; const fx = (x / S) % 1, fy = (y / S) % 1; const i = Math.floor(x / S), j = Math.floor(y / S); const over = ((i + j) % 2) === 0; const prof = Math.sin((over ? fy : fx) * Math.PI); const w = wr(u, v) * 0.5 + wr2(u, v) * 0.5;
      return { c: 0.93 + 0.07 * prof + fine(u, v) * 0.03 + w * 0.05, h: 0.4 + 0.22 * prof + w * 0.3, r: 0.86 }; }); }
  { // plaid blanket: woven checks
    const fine = pnoise(200, 200, 71), wr = pnoise(4, 6, 72), wr2 = pnoise(11, 5, 73);
    mkMat2('plaid', 0.5, 2.0, (x, y, u, v) => { const S = MSZ / 80; const fx = (x / S) % 1, fy = (y / S) % 1; const i = Math.floor(x / S), j = Math.floor(y / S); const over = ((i + j) % 2) === 0; const prof = Math.sin((over ? fy : fx) * Math.PI); const w = wr(u, v) * 0.55 + wr2(u, v) * 0.45;
      const bx = Math.floor(u * 8) % 4, by = Math.floor(v * 8) % 4; const sx = (u * 8) % 1, sy = (v * 8) % 1; let col = [1.0, 0.98, 0.93];
      const a = (bx === 0), b = (by === 0); if (a && b) col = [0.42, 0.22, 0.24]; else if (a || b) col = [0.72, 0.36, 0.36]; if ((bx === 2 && sx > 0.42 && sx < 0.58) || (by === 2 && sy > 0.42 && sy < 0.58)) col = [0.34, 0.45, 0.66];
      const k = 0.9 + 0.1 * prof + fine(u, v) * 0.04 + w * 0.06; return { c: [col[0] * k, col[1] * k, col[2] * k], a: 0.15, h: 0.4 + 0.2 * prof + w * 0.36, r: 0.9 }; }); }
  { // capiz shell pane: pearly, cloudy, slightly rippled
    const cl = pnoise(6, 6, 81), cl2 = pnoise(20, 20, 82), fine = pnoise(120, 120, 83);
    mkMat2('capiz', 0.3, 1.2, (x, y, u, v) => { const k = 0.9 + cl(u, v) * 0.12 + cl2(u, v) * 0.08 + fine(u, v) * 0.03; return { c: [k * 1.02, k, k * 0.94], h: 0.5 + cl2(u, v) * 0.2, r: 0.3 }; }); }
  { // brushed / painted metal
    const br = pnoise(4, 240, 91), blot = pnoise(9, 9, 92);
    mkMat2('metal', 0.3, 0.8, (x, y, u, v) => { const k = 0.96 + br(u, v) * 0.06 + blot(u, v) * 0.04; return { c: k, h: 0.5 + br(u, v) * 0.1, r: 0.3 + blot(u, v) * 0.08 }; }); }
  { // rough plaster / concrete
    const a = pnoise(10, 10, 101), b = pnoise(40, 40, 102), c = pnoise(200, 200, 103), st = pnoise(3, 14, 104);
    mkMat2('plaster', 1.2, 2.2, (x, y, u, v) => { const k = 1 + a(u, v) * 0.07 + b(u, v) * 0.05 + c(u, v) * 0.04 - Math.max(0, st(u, v) - 0.3) * 0.25; return { c: k, h: 0.5 + b(u, v) * 0.2 + c(u, v) * 0.25, r: 0.88 }; }); }
  { const a = pnoise(9, 9, 111), b = pnoise(60, 60, 112), bl = pnoise(220, 50, 113), bl2 = pnoise(50, 220, 114);
    mkMat2('grass', 1.6, 2.4, (x, y, u, v) => { const g = bl(u, v) * 0.5 + bl2(u, v) * 0.5; const k = 0.95 + a(u, v) * 0.16 + b(u, v) * 0.1 + g * 0.16; return { c: [k * (0.96 + a(u, v) * 0.08), k * 1.02, k * 0.86], h: 0.5 + g * 0.35 + b(u, v) * 0.15, r: 0.8 }; }); }
  { const st = pnoise(140, 5, 121), fine = pnoise(240, 60, 122), blot = pnoise(7, 7, 123);
    mkMat2('thatch', 1.0, 3.2, (x, y, u, v) => { const row = Math.floor(v * 6), vv = (v * 6) % 1; const g = st(u + row * 0.37, v) * 0.6 + fine(u, v) * 0.4; let k = 0.9 + g * 0.2 + blot(u, v) * 0.08 + (h2(row, Math.floor(u * 40), 3) - 0.5) * 0.14; if (vv > 0.86) k *= 0.55; return { c: [k * 1.04, k * 0.98, k * 0.82], h: 0.4 + g * 0.3 + (1 - vv) * 0.3, r: 0.85 }; }); }
  { const rd = pnoise(26, 3, 131), fine = pnoise(120, 30, 132), blot = pnoise(6, 6, 133);
    mkMat2('bark', 0.8, 3.4, (x, y, u, v) => { const g = rd(u + blot(u, v) * 0.03, v); const k = 0.9 + g * 0.22 + fine(u, v) * 0.1 + blot(u, v) * 0.1; return { c: [k, k * 0.97, k * 0.92], h: 0.5 + g * 0.4 + fine(u, v) * 0.1, r: 0.9 }; }); }
  { const a = pnoise(8, 8, 141), b = pnoise(50, 50, 142), c = pnoise(220, 220, 143);
    mkMat2('dirt', 1.4, 2.0, (x, y, u, v) => { const k = 0.95 + a(u, v) * 0.14 + b(u, v) * 0.1 + c(u, v) * 0.08; const peb = c(u * 1.0 + 0.3, v) > 0.72 ? 0.12 : 0; return { c: [k + peb, (k + peb) * 0.97, (k + peb) * 0.9], h: 0.5 + b(u, v) * 0.2 + peb * 2, r: 0.92 }; }); }
  { const fine = pnoise(200, 200, 151);
    mkMat2('tatami', 0.9, 2.2, (x, y, u, v) => { const S = MSZ / 128; const prof = Math.sin(((x / S) % 1) * Math.PI); const half = Math.floor(v * 2); const edge = Math.min((v * 2) % 1, 1 - ((v * 2) % 1)); let k = 0.9 + 0.12 * prof + fine(u, v) * 0.05; let col = [k * 1.0, k * 1.02, k * 0.78]; if (edge < 0.035) col = [0.22, 0.3, 0.22]; return { c: col, a: edge < 0.035 ? 0.1 : 1, h: 0.4 + 0.4 * prof, r: 0.6 }; }); }
  uploadMats(MAT_CANVAS); uploadMatsN(MATN_CANVAS);
}
