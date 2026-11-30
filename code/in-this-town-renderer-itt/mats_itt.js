// Surfaces for the upgraded "In this town" maps, in the spirit of Roblox Studio's materials (Brick, Cobblestone, Concrete, Asphalt, WoodPlanks, Slate, Grass...).
// Loaded after mats2.js. f(x, y, u, v) -> { c: brightness or [r,g,b] multiplier, h: height 0..1, r: roughness }
'use strict';
{ const _bm = buildMaterials2; buildMaterials2 = function () { _bm();
    const n1 = pnoise(8, 8, 301), n2 = pnoise(40, 40, 302), n3 = pnoise(180, 180, 303), n4 = pnoise(3, 3, 304), n5 = pnoise(16, 16, 305), n6 = pnoise(90, 90, 306);
    const T = MSZ;
    mkMat2('asphalt', 3.0, 2.0, (x, y, u, v) => { const g = n3(u, v), k = 0.93 + n1(u, v) * 0.08 + n2(u, v) * 0.06 + (g > 0.5 ? 0.17 : 0) - (g < -0.6 ? 0.1 : 0); const cr = Math.abs(n5(u, v) + n2(u, v) * 0.3) < 0.018;
      return { c: cr ? [k * 0.62, k * 0.62, k * 0.64] : [k, k, k * 1.03], h: 0.5 + g * 0.12 + n2(u, v) * 0.08 - (cr ? 0.25 : 0), r: 0.88 - 0.25 * sstep(0.2, 0.7, n4(u, v)) }; });
    mkMat2('concrete', 2.4, 2.2, (x, y, u, v) => { const n = 2, fu = (u * n) % 1, fv = (v * n) % 1, e = Math.min(fu, 1 - fu, fv, 1 - fv), id = h2(Math.floor(u * n), Math.floor(v * n), 7); const j = sstep(0.0, 0.012, e);
      const k = (0.92 + id * 0.1 + n1(u, v) * 0.06 + n6(u, v) * 0.05) * (0.7 + 0.3 * j); return { c: [k, k, k * 0.98], h: 0.5 * j + n6(u, v) * 0.05 + n2(u, v) * 0.04, r: 0.86 }; });
    // running-bond brick: 8 courses x 4 bricks per tile
    mkMat2('brick', 1.1, 3.4, (x, y, u, v) => { const R = 8, Cn = 4, row = Math.floor(v * R), off = (row % 2) * 0.5, bu = (u * Cn + off) % Cn, col = Math.floor(bu), fu = bu - col, fv = v * R - row; const id = h2(col, row, 31), id2 = h2(col, row, 32);
      const e = Math.min(fu * 2.0, (1 - fu) * 2.0, fv, 1 - fv), j = sstep(0.05, 0.11, e); const tone = 0.82 + id * 0.36, k = tone * (0.94 + n6(u, v) * 0.1 + n2(u, v) * 0.06);
      return j < 0.5 ? { c: [0.78, 0.76, 0.72], h: 0.12 + n6(u, v) * 0.04, r: 0.95, a: 0.12 } : { c: [k, k * (0.95 + id2 * 0.08), k * (0.92 + id2 * 0.1)], h: 0.62 + n6(u, v) * 0.1 + (id - 0.5) * 0.08, r: 0.8 }; });
    // square stone pavers, 4 x 4 per tile, slightly uneven
    mkMat2('paver', 1.6, 3.0, (x, y, u, v) => { const n = 4, cu = Math.floor(u * n), cv = Math.floor(v * n), fu = u * n - cu, fv = v * n - cv, e = Math.min(fu, 1 - fu, fv, 1 - fv), j = sstep(0.02, 0.06, e), id = h2(cu, cv, 41);
      const k = (0.86 + id * 0.24 + n6(u, v) * 0.07 + n1(u, v) * 0.05) * (0.55 + 0.45 * j); return { c: [k, k, k * 0.98], h: (0.5 + (id - 0.5) * 0.16) * j + n6(u, v) * 0.05, r: 0.74 + id * 0.12 }; });
    // cobblestones: rounded stones in offset rows
    mkMat2('cobble', 1.2, 4.2, (x, y, u, v) => { const R = 6, row = Math.floor(v * R), off = (row % 2) * 0.5, bu = (u * R + off) % R, col = Math.floor(bu), fu = bu - col - 0.5, fv = v * R - row - 0.5; const id = h2(col, row, 51);
      const d = Math.pow(Math.pow(Math.abs(fu) * 2, 3) + Math.pow(Math.abs(fv) * 2, 3), 1 / 3), dome = Math.max(0, 1 - d * d), j = sstep(0.0, 0.25, 1 - d); const k = (0.8 + id * 0.36 + n6(u, v) * 0.06) * (0.45 + 0.55 * j);
      return { c: [k, k, k * 1.02], h: dome * 0.8 + n6(u, v) * 0.04, r: 0.62 + id * 0.2 }; });
    // horizontal clapboard siding, 6 boards per tile
    mkMat2('siding', 1.2, 3.0, (x, y, u, v) => { const n = 6, b = Math.floor(v * n), fv = v * n - b, id = h2(b, 3, 61); const lip = sstep(0.0, 0.07, fv), k = (0.93 + id * 0.08 + n6(u * 0.2, v) * 0.04 + pnoiseL(u, v) * 0.03) * (0.72 + 0.28 * lip);
      return { c: k, h: 0.25 + 0.6 * (1 - fv) * lip, r: 0.62 }; });
    // roof shingles, staggered
    mkMat2('shingle', 1.4, 3.6, (x, y, u, v) => { const R = 8, Cn = 6, row = Math.floor(v * R), off = (row % 2) * 0.5, bu = (u * Cn + off) % Cn, col = Math.floor(bu), fu = bu - col, fv = v * R - row; const id = h2(col, row, 71);
      const e = Math.min(fu, 1 - fu), j = sstep(0.0, 0.05, e), k = (0.8 + id * 0.36 + n6(u, v) * 0.08) * (0.7 + 0.3 * j) * (0.75 + 0.25 * sstep(0.0, 0.12, fv)); return { c: k, h: (0.2 + 0.7 * fv) * j, r: 0.85 }; });
    // foliage: overlapping leaf clumps
    mkMat2('leaves', 1.0, 4.0, (x, y, u, v) => { const a = n5(u, v), b = n2(u, v), c = n6(u, v); const k = 0.78 + a * 0.2 + b * 0.22 + (c > 0.35 ? 0.2 : 0) - (c < -0.4 ? 0.18 : 0); return { c: [k * 0.96, k * 1.04, k * 0.9], h: 0.5 + b * 0.3 + c * 0.2, r: 0.7 }; });
    // cut stone blocks (ashlar), 4 courses
    mkMat2('stone', 1.6, 3.2, (x, y, u, v) => { const R = 4, row = Math.floor(v * R), off = h2(row, 0, 81), n = 2 + (row % 2), bu = (u * n + off) % n, col = Math.floor(bu), fu = bu - col, fv = v * R - row, id = h2(col, row, 82);
      const e = Math.min(fu * (R / n) * 1.0, (1 - fu) * (R / n), fv, 1 - fv), j = sstep(0.02, 0.07, e); const k = (0.84 + id * 0.26 + n6(u, v) * 0.08 + n1(u, v) * 0.05) * (0.6 + 0.4 * j); return { c: [k, k, k * 0.98], h: (0.55 + (id - 0.5) * 0.12) * j + n6(u, v) * 0.07, r: 0.8 }; });
    mkMat2('stucco', 2.0, 1.8, (x, y, u, v) => { const k = 0.95 + n1(u, v) * 0.05 + n6(u, v) * 0.05 + n3(u, v) * 0.03; return { c: k, h: 0.5 + n6(u, v) * 0.25 + n3(u, v) * 0.2, r: 0.9 }; });
    // smooth painted metal / plastic with the faintest orange peel (cars, signs, bins)
    mkMat2('paint', 1.0, 0.6, (x, y, u, v) => ({ c: 1.0 + n3(u, v) * 0.012, h: 0.5 + n3(u, v) * 0.06, r: 0.3 }));
    // striped awning cloth: 8 stripes per tile along u (a = 0 stripes take white instead of the part colour)
    mkMat2('awning', 1.0, 1.4, (x, y, u, v) => { const s = Math.floor(u * 8) % 2, w = Math.sin(v * Math.PI * 24) * 0.03; return s ? { c: [1.18, 1.16, 1.1], h: 0.5 + w, r: 0.85, a: 0.12 } : { c: 1.0 + n6(u, v) * 0.03, h: 0.5 + w, r: 0.85 }; });
    // Roblox studs: a 4 x 4 grid of raised round studs
    mkMat2('studs', 1.2, 4.0, (x, y, u, v) => { const n = 4, fu = (u * n) % 1 - 0.5, fv = (v * n) % 1 - 0.5, d = Math.hypot(fu, fv); const up = 1 - sstep(0.29, 0.33, d); return { c: 1.0 - 0.12 * (sstep(0.25, 0.33, d) - sstep(0.33, 0.4, d)), h: up * 0.9, r: 0.42 }; });
    uploadMats(MAT_CANVAS); uploadMatsN(MATN_CANVAS);
  }; }
const _pl = pnoise(120, 6, 399); function pnoiseL(u, v) { return _pl(u, v); }
