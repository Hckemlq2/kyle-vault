// ANG HULING JEEP (retro look): extra surfaces, then EVERY surface tile is cut down to 128 x 128 texels so the textures stay realistic but show their pixels.
'use strict';
function rhPixelate(cv, k) { const c = cv.getContext('2d'), W = cv.width, im = c.getImageData(0, 0, W, W), d = im.data;
  for (let by = 0; by < W; by += k) for (let bx = 0; bx < W; bx += k) { let r = 0, g = 0, b = 0, a = 0; for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) { const i = ((by + y) * W + bx + x) * 4; r += d[i]; g += d[i + 1]; b += d[i + 2]; a += d[i + 3]; }
    const n = k * k; r = Math.round(r / n); g = Math.round(g / n); b = Math.round(b / n); a = Math.round(a / n); for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) { const i = ((by + y) * W + bx + x) * 4; d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = a; } }
  c.putImageData(im, 0, 0); }
{ const _bm = buildMaterials2; buildMaterials2 = function () { _bm();
    const f1 = pnoise(90, 6, 301), f2 = pnoise(8, 8, 302), f3 = pnoise(200, 200, 303);
    mkMat2('kawayan', 0.5, 1.8, (x, y, u, v) => { const nd = (v * 2) % 1, ring = Math.exp(-Math.pow((nd - 0.5) / 0.035, 2)), k = 0.93 + f1(u, v) * 0.1 + f2(u, v) * 0.08 + f3(u, v) * 0.04 - ring * 0.38 + Math.exp(-Math.pow((nd - 0.56) / 0.03, 2)) * 0.12; return { c: [k, k * 0.97, k * 0.86], h: 0.45 + ring * 0.5 + f1(u, v) * 0.06, r: 0.5, a: 1 }; });
    // old painted steel: the paint is the object colour; rust blooms through in blotches and runs down in streaks
    const r1 = pnoise(5, 5, 401), r2 = pnoise(18, 18, 402), r3 = pnoise(70, 70, 403), r4 = pnoise(36, 4, 404), r5 = pnoise(140, 140, 405);
    mkMat2('kalawang', 1.3, 1.2, (x, y, u, v) => { const n = r1(u, v) * 0.55 + r2(u, v) * 0.3 + r3(u, v) * 0.15 + r4(u, v) * 0.22 - 0.08, ru = sstep(0.5, 0.64, n), k = 0.93 + r5(u, v) * 0.1 - 0.12 * sstep(0.4, 0.5, n) * (1 - ru), q = 0.72 + r3(u, v) * 0.3;
      return { c: [lerp(k, 0.98 * q, ru), lerp(k, 0.62 * q, ru), lerp(k, 0.4 * q, ru)], h: 0.5 - ru * 0.25 + r5(u, v) * 0.1 * ru, r: lerp(0.45, 0.95, ru), a: 1 }; });
    // seat vinyl: faint stitched panels, cracks
    mkMat2('vinyl', 0.6, 0.8, (x, y, u, v) => { const su = (u * 3) % 1, st = Math.exp(-Math.pow((su - 0.5) / 0.03, 2)), cr = sstep(0.72, 0.8, r3(u, v) * 0.6 + r2(u, v) * 0.5), k = 0.95 + r5(u, v) * 0.06 - st * 0.3 - cr * 0.35; return { c: [k, k, k], h: 0.5 - st * 0.4 - cr * 0.2, r: 0.4, a: 1 }; });
    for (const cv of MAT_CANVAS) rhPixelate(cv, 4);
    uploadMats(MAT_CANVAS); uploadMatsN(MATN_CANVAS); }; }
