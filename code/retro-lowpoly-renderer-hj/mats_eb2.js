// More surfaces for the Einstein video (loaded after mats_eb.js): hospital floor and wall tiles, carpet, striped wallpaper, marble, still water.
'use strict';
{ const _bm = buildMaterials2; buildMaterials2 = function () { _bm();
    const n1 = pnoise(8, 8, 401), n2 = pnoise(40, 40, 402), n3 = pnoise(160, 160, 403), n4 = pnoise(3, 3, 404), n5 = pnoise(20, 4, 405);
    // checker linoleum, 4 x 4 per tile, a little worn and shiny
    mkMat2('lino', 1.6, 1.2, (x, y, u, v) => { const n = 4, cu = Math.floor(u * n), cv = Math.floor(v * n), fu = u * n - cu, fv = v * n - cv, e = Math.min(fu, 1 - fu, fv, 1 - fv), j = sstep(0.0, 0.02, e), dk = (cu + cv) % 2;
      const k = (dk ? 0.5 : 1.0) * (0.94 + n2(u, v) * 0.06 + n1(u, v) * 0.05) * (0.8 + 0.2 * j); return { c: [k, k, k * 0.98], h: 0.5 * j + n3(u, v) * 0.03, r: 0.3 + n1(u, v) * 0.12 + (1 - j) * 0.4 }; });
    // glazed wall tiles, 6 x 6
    mkMat2('tile', 0.9, 2.2, (x, y, u, v) => { const n = 6, cu = Math.floor(u * n), cv = Math.floor(v * n), fu = u * n - cu, fv = v * n - cv, e = Math.min(fu, 1 - fu, fv, 1 - fv), j = sstep(0.02, 0.07, e), id = h2(cu, cv, 411);
      const k = (0.95 + id * 0.07 + n2(u, v) * 0.02) * (0.62 + 0.38 * j); return { c: k, h: 0.3 + 0.5 * j, r: 0.16 + (1 - j) * 0.6 }; });
    mkMat2('carpet', 0.8, 2.6, (x, y, u, v) => { const k = 0.9 + n3(u, v) * 0.16 + n2(u, v) * 0.08; return { c: k, h: 0.5 + n3(u, v) * 0.45, r: 0.97 }; });
    // wallpaper: soft vertical stripes with a small diamond every other stripe
    mkMat2('wallp', 1.0, 0.5, (x, y, u, v) => { const n = 8, s = Math.floor(u * n) % 2, fu = (u * n) % 1, fv = (v * 8) % 1, dm = s ? 0 : Math.max(0, 1 - (Math.abs(fu - 0.5) + Math.abs(fv - 0.5)) * 5); const k = (s ? 0.88 : 1.0) * (1 - dm * 0.16) * (0.97 + n2(u, v) * 0.04); return { c: k, h: 0.5 + n3(u, v) * 0.04, r: 0.85 }; });
    mkMat2('marble', 2.4, 0.5, (x, y, u, v) => { const q = Math.abs(Math.sin((u * 3 + n1(u, v) * 1.6 + n4(u, v) * 2.2) * 6.283)), vein = 1 - sstep(0.0, 0.07, q); const k = 0.96 + n2(u, v) * 0.04 - vein * 0.3; return { c: [k, k, k * 1.01], h: 0.5, r: 0.12 + vein * 0.1 }; });
    mkMat2('water', 2.6, 1.6, (x, y, u, v) => { const k = 0.9 + n1(u, v) * 0.1; return { c: k, h: 0.5 + n5(u, v) * 0.35 + n2(u, v) * 0.12, r: 0.06 }; });
    // the folded surface of a brain: rounded ridges with grooves between them
    mkMat2('brainm', 0.13, 6.0, (x, y, u, v) => { const q = Math.abs(Math.sin((u * 4 + n1(u, v) * 1.3) * 6.283) * Math.cos((v * 4 + n4(u, v) * 1.3 + n1(v, u) * 0.7) * 6.283)), g = 1 - sstep(0.0, 0.34, q); const k = 1.0 - g * g * 0.34 + n3(u, v) * 0.03; return { c: [k, k * 0.96, k * 0.95], h: 1 - g * g, r: 0.42 }; });
    // a cut wheat field: rows of stubble with dark furrows between them, paler and darker patches
    mkMat2('field', 5.0, 2.6, (x, y, u, v) => { const rows = 14, fv = (v * rows + n2(u, v) * 0.12) % 1, rd = Math.sin(Math.max(0, Math.min(1, fv)) * 3.1416), k = 0.66 + rd * 0.42 + n3(u, v) * 0.1 + n1(u, v) * 0.1; return { c: [k, k * (0.95 + n4(u, v) * 0.06), k * (0.8 + n1(u, v) * 0.12)], h: rd * 0.8 + n3(u, v) * 0.2, r: 0.92 }; });
    uploadMats(MAT_CANVAS); uploadMatsN(MATN_CANVAS); }; }
