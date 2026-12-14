// ANG BABAE SA ISAWAN - PART 3 textures: chat bubbles (names never shown), the bouquet gallery, the photo, a lock screen,
// the December calendar, the two chalkboards, the Christmas banner, mall and shop signs, a 500 bill. Loaded after paint_p2.js.
'use strict';
// ---- chat bubbles (right column of f_think)
koTex('p3_b_kailan', 'f_think', [256, 0, 256, 64], (c, w, h) => p2Bubble(c, w, h, 'kailan ako pwede magpakilala?', 1));
koTex('p3_b_bday', 'f_think', [256, 64, 256, 64], (c, w, h) => p2Bubble(c, w, h, 'sa bday ko na lang, dec 18', 0, 'heart'));
koTex('p3_b_sige', 'f_think', [256, 128, 256, 64], (c, w, h) => p2Bubble(c, w, h, 'sige, sa dec 18!', 1, 'smile'));
koTex('p3_b_okay', 'f_think', [256, 192, 256, 64], (c, w, h) => p2Bubble(c, w, h, 'okay lang ba tayo?', 1));
koTex('p3_sent', 'f_think', [256, 256, 256, 64], (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.font = IKF(500, 15); c.fillStyle = '#8b9099'; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillText('Sent', w - 10, h / 2); });
// ---- a little hand-drawn bouquet (for the phone gallery and the photo)
function p3Bq(c, x, y, s, petal) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#f7f1f3'; c.beginPath(); c.moveTo(-34, -6); c.lineTo(34, -6); c.lineTo(6, 56); c.lineTo(-6, 56); c.closePath(); c.fill(); c.fillStyle = petal[2]; c.beginPath(); c.moveTo(-40, -2); c.lineTo(-6, 58); c.lineTo(-14, 58); c.lineTo(-46, 0); c.fill(); c.beginPath(); c.moveTo(40, -2); c.lineTo(6, 58); c.lineTo(14, 58); c.lineTo(46, 0); c.fill();
  c.fillStyle = '#3f8a4a'; for (const [a, b] of [[-30, -12], [30, -10], [-12, -30], [16, -30]]) { c.beginPath(); c.ellipse(a, b, 10, 5, a > 0 ? 0.6 : -0.6, 0, 7); c.fill(); }
  const pts = [[0, -26], [-18, -18], [18, -18], [-26, -4], [26, -4], [-9, -8], [10, -9], [0, -40], [-16, -34], [16, -34]];
  pts.forEach(([a, b], i) => { c.fillStyle = petal[i % 2]; c.beginPath(); c.arc(a, b, 11, 0, 7); c.fill(); c.strokeStyle = 'rgba(0,0,0,0.12)'; c.lineWidth = 2; c.beginPath(); c.arc(a, b, 6, 0.4, 5); c.stroke(); });
  c.fillStyle = petal[2]; c.beginPath(); c.ellipse(0, 40, 14, 7, 0, 0, 7); c.fill(); c.restore(); }
const P3_PINK = ['#f7799d', '#f9a8c0', '#ef5b8a'], P3_RED = ['#d7263d', '#f04a5a', '#a51c30'], P3_WHITE = ['#ffffff', '#f2eee6', '#cfd6e0'];
// the classmate's phone: her bouquet photos; the pink one gets the heart
koTex('p3_bq', 'f_sleep_o', [0, 0, 256, 512], (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); ikStatus(c, w, '10:24'); c.fillStyle = '#fbfbfc'; c.fillRect(0, 26, w, 44); kTxt(c, 'Bouquets', w / 2, 48, IKF(800, 18), '#111');
  const cards = [[P3_RED, '₱500', 84], [P3_WHITE, '₱500', 222], [P3_PINK, '₱500', 360]];
  for (const [p, pr, y] of cards) { ikRR(c, 14, y, w - 28, 124, 16, '#f3f4f7'); p3Bq(c, 78, y + 58, 0.9, p); kTxt(c, pr, 186, y + 50, IKF(800, 22), '#111'); kTxt(c, 'bouquet', 186, y + 78, IKF(500, 15), '#6b7078'); }
  ikRR(c, 14, 360, w - 28, 124, 16, null, '#f0436f', 4); c.fillStyle = '#f0436f'; const sx = 220, sy = 378; c.beginPath(); c.moveTo(sx, sy + 9); c.bezierCurveTo(sx - 15, sy - 3, sx - 8, sy - 13, sx, sy - 5); c.bezierCurveTo(sx + 8, sy - 13, sx + 15, sy - 3, sx, sy + 9); c.fill(); });
// the photo her ate took: the two of them on the second floor, the bouquet, Christmas lights behind
koTex('p3_photo', 'f_sleep_o', [256, 0, 256, 512], (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f6d9a8'); g.addColorStop(1, '#e8c08a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { const x = (i * 53) % w, y = 30 + ((i * 97) % 170), r = c.createRadialGradient(x, y, 1, x, y, 14); r.addColorStop(0, ['rgba(255,240,200,0.95)', 'rgba(255,140,170,0.9)', 'rgba(160,220,255,0.9)'][i % 3]); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(x - 14, y - 14, 28, 28); }
  c.fillStyle = '#d9c9b0'; c.fillRect(0, 360, w, 152); c.fillStyle = 'rgba(0,0,0,0.08)'; c.fillRect(0, 352, w, 10);
  const fig = (x, hairBob, shirt) => { c.lineCap = 'round'; c.strokeStyle = '#1b1a18'; c.lineWidth = 7; c.fillStyle = shirt; c.beginPath(); c.roundRect(x - 24, 250, 48, 110, 20); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x - 12, 356); c.lineTo(x - 14, 470); c.moveTo(x + 12, 356); c.lineTo(x + 14, 470); c.stroke();
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x, 205, 46, 42, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#16141a'; if (hairBob) { c.beginPath(); c.ellipse(x, 186, 50, 34, 0, Math.PI, 0); c.fill(); c.fillRect(x - 50, 186, 16, 44); c.fillRect(x + 34, 186, 16, 44); } else { c.beginPath(); c.ellipse(x, 182, 46, 26, 0, Math.PI, 0); c.fill(); }
    c.beginPath(); c.arc(x - 14, 208, 4, Math.PI, 0); c.arc(x + 14, 208, 4, Math.PI, 0); c.lineWidth = 4; c.stroke(); c.beginPath(); c.arc(x, 222, 12, 0.2, Math.PI - 0.2); c.stroke(); c.fillStyle = 'rgba(255,120,150,0.45)'; c.beginPath(); c.ellipse(x - 26, 224, 8, 5, 0, 0, 7); c.ellipse(x + 26, 224, 8, 5, 0, 0, 7); c.fill(); };
  fig(86, 0, '#b5323b'); fig(172, 1, '#fbf4f5'); p3Bq(c, 150, 300, 0.95, P3_PINK);
  c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, h - 70, w, 70); c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.arc(w / 2, h - 35, 22, 0, 7); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2, h - 35, 16, 0, 7); c.fill(); });
// his lock screen at dusk: 5:47
koTex('p3_lock', 'f_still', [256, 0, 256, 512], (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2b2d5a'); g.addColorStop(0.55, '#a7587a'); g.addColorStop(1, '#f2a65e'); c.fillStyle = g; c.fillRect(0, 0, w, h); ikStatus(c, w, '', 1);
  kTxt(c, 'Thursday, December 18', w / 2, 96, IKF(600, 15), 'rgba(255,255,255,0.9)'); kTxt(c, '5:47', w / 2, 150, IKF(300, 74), '#ffffff'); c.fillStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.roundRect(w / 2 - 50, h - 24, 100, 5, 3); c.fill(); });
// December calendar on his wall: the 18th circled with a heart
koTex('p3_cal', 'f_sad_o', [256, 0, 256, 256], (c, w, h) => { c.fillStyle = '#f7f3ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#2f6b46'; c.fillRect(0, 0, w, 52); kTxt(c, 'DECEMBER', w / 2, 27, IKF(900, 30), '#fff');
  const days = 'SMTWTFS'; for (let i = 0; i < 7; i++) kTxt(c, days[i], 20 + i * 36, 66, IKF(800, 12), '#b5323b'); let d = 1; for (let r = 0; r < 5; r++) for (let k = 0; k < 7; k++) { if (r === 0 && k < 1) continue; if (d > 31) break; const x = 20 + k * 36, y = 92 + r * 34; kTxt(c, String(d), x, y, IKF(600, 15), '#2a2520');
    if (d === 18) { c.strokeStyle = '#e0245e'; c.lineWidth = 3.5; c.beginPath(); c.ellipse(x, y, 15, 13, -0.2, 0, 7); c.stroke(); c.fillStyle = '#f0436f'; const sx = x + 14, sy = y - 13; c.beginPath(); c.moveTo(sx, sy + 6); c.bezierCurveTo(sx - 9, sy - 2, sx - 5, sy - 8, sx, sy - 3); c.bezierCurveTo(sx + 5, sy - 8, sx + 9, sy - 2, sx, sy + 6); c.fill(); }
    if (d === 25) { c.fillStyle = '#2f6b46'; c.beginPath(); c.moveTo(x + 12, y - 16); c.lineTo(x + 18, y - 6); c.lineTo(x + 6, y - 6); c.fill(); } d++; } });
// chalkboards
function p3Chalk(c, w, h) { c.fillStyle = '#2d4a3c'; c.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${0.02 + (i % 5) * 0.01})`; c.beginPath(); c.ellipse((i * 97) % w, (i * 53) % h, 30 + (i % 7) * 8, 8, (i % 3) - 1, 0, 7); c.fill(); } }
koTex('p3_board_day', 'f_serious', [0, 256, 512, 256], (c, w, h) => { p3Chalk(c, w, h); const ch = 'rgba(245,245,235,0.92)'; kTxt(c, 'Dec. 9', w - 60, 28, IKF(600, 22), ch); kTxt(c, 'Earth & Life Science', 30, 40, IKF(700, 30), ch, 'left');
  c.strokeStyle = ch; c.lineWidth = 3; c.beginPath(); c.moveTo(30, 60); c.lineTo(330, 60); c.stroke(); ['1. Layers of the Earth', '2. Crust, mantle, core', '3. Quiz on Friday!'].forEach((t, i) => kTxt(c, t, 40, 100 + i * 40, IKF(500, 24), ch, 'left'));
  c.beginPath(); c.arc(410, 160, 56, 0, 7); c.stroke(); c.beginPath(); c.arc(410, 160, 34, 0, 7); c.stroke(); c.beginPath(); c.arc(410, 160, 14, 0, 7); c.stroke(); });
koTex('p3_board_party', 'f_sad_o', [0, 256, 512, 256], (c, w, h) => { p3Chalk(c, w, h); kTxt(c, 'MERRY CHRISTMAS!', w / 2, 70, IKF(900, 50), 'rgba(255,214,222,0.95)'); kTxt(c, 'Dec. 18 Christmas Party', w / 2, 128, IKF(600, 26), 'rgba(245,245,235,0.92)');
  c.strokeStyle = 'rgba(160,230,170,0.9)'; c.lineWidth = 4; for (const x of [60, 452]) { c.beginPath(); c.moveTo(x, 160); c.lineTo(x - 40, 230); c.lineTo(x + 40, 230); c.closePath(); c.stroke(); }
  c.strokeStyle = 'rgba(255,230,140,0.95)'; for (const x of [60, 452]) { c.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 4 * Math.PI / 5; c.lineTo(x + Math.cos(a) * 14, 152 + Math.sin(a) * 14); } c.closePath(); c.stroke(); }
  kTxt(c, 'Happy holidays, classmates!', w / 2, 200, IKF(500, 22), 'rgba(245,245,235,0.85)'); });
// Christmas banner: red and green pennants with letters
koTex('p3_banner', 'f_happy', [0, 128, 512, 128], (c, w, h) => { c.clearRect(0, 0, w, h); const t = 'MERRY CHRISTMAS', n = t.length, step = w / n; c.strokeStyle = '#d9c38a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 12); c.quadraticCurveTo(w / 2, 30, w, 12); c.stroke();
  for (let i = 0; i < n; i++) { const x = i * step + step / 2, y = 12 + 18 * (1 - Math.pow((x - w / 2) / (w / 2), 2)) * 0.9; if (t[i] === ' ') continue; c.fillStyle = i % 2 ? '#2f7a4a' : '#c4303d'; c.beginPath(); c.moveTo(x - step * 0.46, y); c.lineTo(x + step * 0.46, y); c.lineTo(x, y + 92); c.closePath(); c.fill(); kTxt(c, t[i], x, y + 32, IKF(900, 26), '#fff7e6'); } });
// the mall's lit sign and the shop signs
koTex('p3_mallsign', 'f_happy', [256, 0, 256, 128], (c, w, h) => { c.fillStyle = '#1d2a44'; c.fillRect(0, 0, w, h); kTxt(c, 'MALL', w / 2, h / 2 + 4, IKF(900, 78), '#ffffff'); c.strokeStyle = '#f2c94c'; c.lineWidth = 5; c.strokeRect(6, 6, w - 12, h - 12); });
const P3_SHOPS = [['SHOES', '#1f3b73'], ['MILK TEA', '#7a4a2a'], ['BOOKS', '#2f6b46'], ['FASHION', '#8a2e5c'], ['GADGETS', '#222831'], ['BAKESHOP', '#b5623a'], ['ARCADE', '#5b2a86'], ['TOYS', '#c4303d']];
P3_SHOPS.forEach(([t, col], i) => koTex('p3_s' + i, 'f_happy', [(i % 2) * 256, 256 + Math.floor(i / 2) * 64, 256, 64], (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); kTxt(c, t, w / 2, h / 2 + 2, IKF(900, t.length > 7 ? 30 : 36), '#ffffff'); }));
// a 500 bill (plain: yellow paper, the number)
koTex('p3_bill', 'f_shout', [384, 320, 128, 110], (c, w, h) => { c.fillStyle = '#e8c84a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a3862a'; c.lineWidth = 4; c.strokeRect(6, 6, w - 12, h - 12); kTxt(c, '500', w / 2, h / 2 + 2, IKF(900, 40), '#6b551a'); });
