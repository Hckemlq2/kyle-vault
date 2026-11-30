// ANG HULING JEEP: small pictures painted on tiny canvases and blown up with hard pixels (signs, sachets, the plaque inside the jeep).
'use strict';
const psH = (x, y, s) => { const n = Math.sin(x * 127.1 + y * 311.7 + (s || 0) * 74.7) * 43758.5453; return n - Math.floor(n); };
function psTex(name, slot, r, lw, lh, draw) { koTex(name, slot, r, (c, w, h) => { const o = document.createElement('canvas'); o.width = lw; o.height = lh; const x = o.getContext('2d'); x.imageSmoothingEnabled = false; draw(x, lw, lh); c.imageSmoothingEnabled = false; c.clearRect(0, 0, w, h); c.drawImage(o, 0, 0, lw, lh, 0, 0, w, h); }); }
const pr = (c, col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w === undefined ? 1 : w, h === undefined ? 1 : h); };
const ptx = (c, s, x, y, px, col, wt) => { c.font = `${wt || 800} ${px}px Inter`; c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); };
// the store sign: hand-painted board, red letters on yellow
psTex('hj_store', 'sh_tee', [0, 0, 384, 176], 96, 44, (c, w, h) => { pr(c, '#e9c93b', 0, 0, w, h); pr(c, '#b8261f', 0, 0, w, 3); pr(c, '#b8261f', 0, h - 3, w, 3); pr(c, '#b8261f', 0, 0, 2, h); pr(c, '#b8261f', w - 2, 0, 2, h);
  ptx(c, 'SARI-SARI', w / 2, 15, 17, '#b8261f', 900); ptx(c, 'STORE', w / 2, 32, 15, '#1f3f8e', 900); for (let i = 0; i < 60; i++) pr(c, 'rgba(90,60,20,0.25)', psH(i, 1) * w | 0, psH(i, 2) * h | 0, 1 + (psH(i, 3) * 3 | 0), 1); });
// the stop sign on its pole: blue plate, white letters
psTex('hj_stop', 'sh_tee', [0, 176, 256, 176], 64, 44, (c, w, h) => { pr(c, '#1d4f9c', 0, 0, w, h); pr(c, '#e9edf2', 2, 2, w - 4, 1); pr(c, '#e9edf2', 2, h - 3, w - 4, 1); pr(c, '#e9edf2', 2, 2, 1, h - 4); pr(c, '#e9edf2', w - 3, 2, 1, h - 4);
  ptx(c, 'JEEP', w / 2, 15, 16, '#f2f4f7', 900); ptx(c, 'STOP', w / 2, 31, 16, '#f2f4f7', 900); for (let i = 0; i < 40; i++) pr(c, 'rgba(110,60,30,0.4)', psH(i, 5) * w | 0, psH(i, 6) * h | 0, 1 + (psH(i, 7) * 2 | 0), 1); });
// the plaque every jeep has above the windshield
psTex('hj_bless', 'sh_tee', [0, 352, 512, 96], 128, 24, (c, w, h) => { pr(c, '#7a1712', 0, 0, w, h); pr(c, '#d9b23a', 1, 1, w - 2, 1); pr(c, '#d9b23a', 1, h - 2, w - 2, 1); ptx(c, 'GOD BLESS OUR TRIP', w / 2, h / 2 + 1, 12, '#f0d870', 800); });
// strips of sachets hanging in the store window (shampoo, coffee, soap): colour blocks only
psTex('hj_sachet', 'sh_tee', [384, 0, 128, 256], 16, 32, (c, w, h) => { c.clearRect(0, 0, w, h); const C = ['#d93a2e', '#2f6fc0', '#e9c93b', '#3f9a4f', '#e98a2a', '#7a3f96']; for (let s = 0; s < 3; s++) for (let i = 0; i < 7; i++) { const col = C[(s * 2 + (i >> 1)) % 6]; pr(c, col, 1 + s * 5, 1 + i * 4.4 | 0, 4, 4); pr(c, '#f4f1e6', 2 + s * 5, (1 + i * 4.4 | 0) + 1, 2, 1); } });
// a faded election-style poster without words or faces: just bands, for the walls
psTex('hj_poster', 'sh_tee', [256, 176, 128, 176], 16, 22, (c, w, h) => { pr(c, '#d8d2bd', 0, 0, w, h); pr(c, '#b4433a', 0, 0, w, 5); pr(c, '#3a5f9a', 0, h - 4, w, 4); for (let y = 8; y < 16; y += 2) pr(c, '#7d7868', 3, y, 10, 1); for (let i = 0; i < 30; i++) pr(c, 'rgba(60,50,30,0.3)', psH(i, 8) * w | 0, psH(i, 9) * h | 0, 1, 1); });
// the wall calendar of the sari-sari store, the fare card: lines only
psTex('hj_card', 'sh_polo', [0, 0, 192, 256], 24, 32, (c, w, h) => { pr(c, '#e8e2cf', 0, 0, w, h); pr(c, '#1d4f9c', 0, 0, w, 5); for (let y = 8; y < 30; y += 3) { pr(c, '#55524a', 2, y, 12, 1); pr(c, '#8c2a22', 17, y, 5, 1); } });
