// Texture atlas drawn with 2D canvas: faces, clothes, signs, decals.
'use strict';
const ATLAS = 4096; const TX = {};
const acv = document.createElement('canvas'); acv.width = acv.height = ATLAS; const ax = acv.getContext('2d');
let _px = 8, _py = 8, _rowH = 0;
function alloc(name, w, h) { const pad = 12; if (_px + w + pad > ATLAS) { _px = 8; _py += _rowH + pad; _rowH = 0; }
  const r = { x: _px, y: _py, w, h }; _px += w + pad; _rowH = Math.max(_rowH, h); TX[name] = [r.x/ATLAS, r.y/ATLAS, w/ATLAS, h/ATLAS]; return r; }
function region(name, w, h, fn) { const r = alloc(name, w, h); ax.save(); ax.translate(r.x, r.y); ax.beginPath(); ax.rect(0, 0, w, h); ax.clip(); fn(ax, w, h); ax.restore(); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x+r, y); c.arcTo(x+w, y, x+w, y+h, r); c.arcTo(x+w, y+h, x, y+h, r); c.arcTo(x, y+h, x, y, r); c.arcTo(x, y, x+w, y, r); c.closePath(); }
function drop(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, -34); c.bezierCurveTo(22, -4, 22, 26, 0, 26); c.bezierCurveTo(-22, 26, -22, -4, 0, -34); c.closePath();
  c.fillStyle = '#a9dcff'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#2a6fb0'; c.stroke(); c.beginPath(); c.ellipse(-6, 8, 4, 8, 0.4, 0, 7); c.fillStyle = '#fff'; c.fill(); c.restore(); }
const INK = '#1b1414';
function heroFace(mode) { return (c, w, h) => { const s = w/512; c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = INK; c.fillStyle = INK;
  const tear = () => { c.save(); c.translate(445, 290); c.beginPath(); c.moveTo(0, -40); c.bezierCurveTo(21, -8, 21, 36, 0, 36); c.bezierCurveTo(-21, 36, -21, -8, 0, -40); c.closePath(); c.fillStyle = '#f4f9ff'; c.fill(); c.lineWidth = 7; c.strokeStyle = '#7fa6e6'; c.stroke(); c.restore(); c.strokeStyle = INK; c.fillStyle = INK; };
  // two tiny stray hairs under the fringe
  c.lineWidth = 5; c.beginPath(); c.moveTo(246, 150); c.lineTo(244, 182); c.stroke(); c.beginPath(); c.moveTo(258, 152); c.lineTo(258, 176); c.stroke();
  if (mode === 'shock') {
    c.lineWidth = 11; c.beginPath(); c.moveTo(66, 186); c.quadraticCurveTo(140, 160, 216, 180); c.stroke(); c.beginPath(); c.moveTo(290, 180); c.quadraticCurveTo(366, 160, 440, 186); c.stroke();
    for (const x of [146, 352]) { c.beginPath(); c.arc(x, 286, 46, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 10; c.stroke(); c.beginPath(); c.arc(x, 290, 14, 0, 7); c.fillStyle = INK; c.fill(); c.beginPath(); c.arc(x - 5, 284, 5, 0, 7); c.fillStyle = '#fff'; c.fill(); }
    c.beginPath(); c.ellipse(250, 408, 34, 44, 0, 0, 7); c.fillStyle = '#3a1418'; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.ellipse(250, 430, 20, 15, 0, 0, 7); c.fillStyle = '#e58a9a'; c.fill(); tear();
  } else {
    c.lineWidth = 11; c.beginPath(); c.moveTo(74, 236); c.quadraticCurveTo(146, 231, 219, 244); c.stroke(); c.beginPath(); c.moveTo(281, 244); c.quadraticCurveTo(356, 231, 428, 236); c.stroke();
    c.lineWidth = 5; for (const [dx, dy] of [[5, -13], [12, -8], [15, 0]]) { c.beginPath(); c.moveTo(424, 235); c.lineTo(428 + dx, 235 + dy); c.stroke(); } for (const [dx, dy] of [[-5, -12], [-12, -6]]) { c.beginPath(); c.moveTo(78, 235); c.lineTo(74 + dx, 235 + dy); c.stroke(); }
    c.lineWidth = 9; c.beginPath(); c.moveTo(102, 287); c.quadraticCurveTo(155, 298, 208, 288); c.stroke(); c.beginPath(); c.moveTo(300, 288); c.quadraticCurveTo(353, 298, 406, 287); c.stroke();
    if (mode === 'smirk') { c.lineWidth = 11; c.beginPath(); c.moveTo(212, 384); c.quadraticCurveTo(256, 414, 300, 374); c.stroke(); }
    else { const big = mode === 'sleepy', rx = big ? 31 : (mode === 'sleepy2' ? 23 : 18), ry = big ? 21 : (mode === 'sleepy2' ? 15 : 12);
      c.beginPath(); c.ellipse(250, 392, rx, ry, 0, 0, 7); c.fillStyle = '#3a1418'; c.fill(); c.lineWidth = 7; c.stroke(); if (mode !== 'asleep') { c.beginPath(); c.ellipse(252, 400, rx * 0.55, ry * 0.45, 0, 0, 7); c.fillStyle = '#e58a9a'; c.fill(); } }
    tear();
  } }; }
function npcFace(mode) { return (c, w, h) => { c.scale(w/256, h/256); c.lineCap = 'round'; c.strokeStyle = INK; c.fillStyle = INK; const blink = mode.endsWith('_b'); const m = mode.replace('_b', '');
  const eyes = (r, y) => { for (const x of [88, 168]) { if (blink) { c.lineWidth = 8; c.beginPath(); c.moveTo(x-16, y); c.quadraticCurveTo(x, y+9, x+16, y); c.stroke(); } else { c.beginPath(); c.ellipse(x, y, r, r*1.25, 0, 0, 7); c.fill(); c.beginPath(); c.arc(x-r*0.3, y-r*0.45, r*0.32, 0, 7); c.fillStyle = '#fff'; c.fill(); c.fillStyle = INK; } } };
  if (m === 'scared') { c.lineWidth = 7; c.beginPath(); c.moveTo(60, 66); c.lineTo(108, 54); c.stroke(); c.beginPath(); c.moveTo(148, 54); c.lineTo(196, 66); c.stroke();
    for (const x of [86, 170]) { c.beginPath(); c.arc(x, 108, 25, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 6; c.stroke(); c.beginPath(); c.arc(x, 110, 8, 0, 7); c.fillStyle = INK; c.fill(); }
    c.beginPath(); c.ellipse(128, 186, 24, 30, 0, 0, 7); c.fillStyle = '#4a1518'; c.fill(); c.lineWidth = 6; c.stroke(); }
  else if (m === 'sleep') { c.lineWidth = 9; for (const x of [88, 168]) { c.beginPath(); c.moveTo(x-20, 106); c.quadraticCurveTo(x, 122, x+20, 106); c.stroke(); }
    c.lineWidth = 8; c.beginPath(); c.moveTo(104, 170); c.quadraticCurveTo(128, 188, 152, 170); c.stroke(); }
  else if (m === 'stern') { c.lineWidth = 9; c.beginPath(); c.moveTo(60, 78); c.lineTo(108, 90); c.stroke(); c.beginPath(); c.moveTo(148, 90); c.lineTo(196, 78); c.stroke(); eyes(11, 114);
    c.lineWidth = 6; c.strokeStyle = '#333'; for (const x of [88, 168]) { c.beginPath(); c.arc(x, 112, 27, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(115, 110); c.lineTo(141, 110); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(102, 182); c.lineTo(154, 182); c.stroke(); }
  else if (m === 'wow') { c.lineWidth = 7; c.beginPath(); c.moveTo(62, 70); c.quadraticCurveTo(88, 56, 110, 68); c.stroke(); c.beginPath(); c.moveTo(146, 68); c.quadraticCurveTo(168, 56, 194, 70); c.stroke(); eyes(15, 108);
    c.beginPath(); c.ellipse(128, 180, 20, 24, 0, 0, 7); c.fillStyle = '#4a1518'; c.fill(); c.lineWidth = 6; c.stroke(); }
  else { c.lineWidth = 7; c.beginPath(); c.moveTo(64, 74); c.quadraticCurveTo(88, 64, 110, 72); c.stroke(); c.beginPath(); c.moveTo(146, 72); c.quadraticCurveTo(168, 64, 192, 74); c.stroke();
    eyes(m === 'kid' ? 16 : 13, 108); c.lineWidth = 9; c.beginPath(); c.moveTo(90, 162); c.quadraticCurveTo(128, m === 'kid' ? 212 : 200, 166, 162); c.stroke();
    if (m === 'kid') { c.fillStyle = 'rgba(255,120,120,0.45)'; for (const x of [58, 198]) { c.beginPath(); c.ellipse(x, 150, 16, 10, 0, 0, 7); c.fill(); } } } }; }
function txt(c, s, x, y, font, fill, opt) { opt = opt || {}; c.font = font; c.textAlign = opt.align || 'center'; c.textBaseline = opt.base || 'middle';
  if (opt.stroke) { c.lineJoin = 'round'; c.lineWidth = opt.sw || 8; c.strokeStyle = opt.stroke; c.strokeText(s, x, y); } c.fillStyle = fill; c.fillText(s, x, y); }
function buildAtlas() {
  ax.clearRect(0, 0, ATLAS, ATLAS);
  for (const m of ['sleepy', 'sleepy2', 'shock', 'smirk', 'asleep']) region('face_' + m, 512, 512, heroFace(m));
  for (const m of ['smile', 'smile_b', 'scared', 'sleep', 'stern', 'stern_b', 'kid', 'kid_b', 'wow', 'wow_b']) region('npc_' + m, 256, 256, npcFace(m));
  // clothing overlays (transparent, drawn over the shirt colour)
  const ovl = (name, fn) => region(name, 256, 256, (c, w, h) => { c.lineCap = 'round'; c.lineJoin = 'round'; fn(c); });
  const collar = (c, col, edge) => { c.fillStyle = col; c.strokeStyle = edge; c.lineWidth = 4; for (const sg of [-1, 1]) { c.beginPath(); c.moveTo(128, 0); c.lineTo(128 + sg*58, 0); c.lineTo(128 + sg*32, 44); c.lineTo(128, 18); c.closePath(); c.fill(); c.stroke(); } };
  ovl('ov_tie', c => { collar(c, '#ffffff', '#b9c2dd'); c.fillStyle = '#2a4fa8'; c.beginPath(); c.moveTo(116, 16); c.lineTo(140, 16); c.lineTo(136, 38); c.lineTo(148, 150); c.lineTo(128, 178); c.lineTo(108, 150); c.lineTo(120, 38); c.closePath(); c.fill(); c.strokeStyle = '#1a2f6a'; c.lineWidth = 3; c.stroke(); c.strokeStyle = 'rgba(120,135,180,0.8)'; c.lineWidth = 3; c.strokeRect(166, 96, 46, 44); });
  ovl('ov_ribbon', c => { collar(c, '#ffffff', '#b9c2dd'); c.fillStyle = '#d42a3a'; c.strokeStyle = '#7d1218'; c.lineWidth = 3; for (const sg of [-1, 1]) { c.beginPath(); c.moveTo(128, 34); c.lineTo(128 + sg*44, 14); c.lineTo(128 + sg*44, 60); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(128, 40); c.lineTo(128 + sg*22, 104); c.lineTo(128 + sg*4, 96); c.closePath(); c.fill(); c.stroke(); } c.beginPath(); c.arc(128, 36, 11, 0, 7); c.fill(); c.stroke(); });
  ovl('ov_hoodie', c => { c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 6; c.beginPath(); c.moveTo(70, 0); c.quadraticCurveTo(128, 60, 186, 0); c.stroke(); c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 5; for (const sg of [-1, 1]) { c.beginPath(); c.moveTo(128 + sg*18, 26); c.lineTo(128 + sg*22, 104); c.stroke(); }
    c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 6; c.beginPath(); c.moveTo(60, 232); c.lineTo(76, 156); c.lineTo(180, 156); c.lineTo(196, 232); c.stroke(); });
  ovl('ov_stripes', c => { c.fillStyle = 'rgba(255,255,255,0.9)'; for (const y of [40, 104, 168]) c.fillRect(0, y, 256, 30); });
  ovl('ov_buttons', c => { collar(c, 'rgba(255,255,255,0.92)', 'rgba(0,0,0,0.25)'); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 4; c.beginPath(); c.moveTo(128, 20); c.lineTo(128, 256); c.stroke(); c.fillStyle = 'rgba(255,255,255,0.95)'; for (const y of [64, 112, 160, 208]) { c.beginPath(); c.arc(128, y, 8, 0, 7); c.fill(); c.stroke(); } });
  ovl('ov_zip', c => { c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 7; c.beginPath(); c.moveTo(128, 0); c.lineTo(128, 256); c.stroke(); c.fillStyle = '#d9dde6'; c.fillRect(120, 30, 16, 26); c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 206); c.lineTo(256, 206); c.stroke(); for (const sg of [-1, 1]) { c.fillStyle = 'rgba(0,0,0,0.22)'; c.beginPath(); c.moveTo(128, 0); c.lineTo(128 + sg*60, 0); c.lineTo(128 + sg*20, 52); c.closePath(); c.fill(); } });
  ovl('ov_star', c => { c.fillStyle = '#ffe14a'; c.strokeStyle = 'rgba(0,0,0,0.4)'; c.lineWidth = 5; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI/2 + i*Math.PI/5, r = i % 2 ? 26 : 60; c.lineTo(128 + Math.cos(a)*r, 118 + Math.sin(a)*r); } c.closePath(); c.fill(); c.stroke(); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 6; c.beginPath(); c.moveTo(84, 0); c.quadraticCurveTo(128, 40, 172, 0); c.stroke(); });
  ovl('ov_pj', c => { collar(c, 'rgba(255,255,255,0.9)', 'rgba(0,0,0,0.2)'); c.fillStyle = 'rgba(255,255,255,0.75)'; const r = rng(5); for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(r()*256, 50 + r()*206, 7, 0, 7); c.fill(); } c.fillStyle = '#fff'; for (const y of [84, 140, 196]) { c.beginPath(); c.arc(128, y, 8, 0, 7); c.fill(); } });
  ovl('ov_suit', c => { c.fillStyle = '#f4f4f6'; c.beginPath(); c.moveTo(128, 0); c.lineTo(84, 0); c.lineTo(128, 120); c.lineTo(172, 0); c.closePath(); c.fill(); c.fillStyle = 'rgba(0,0,0,0.3)'; for (const sg of [-1, 1]) { c.beginPath(); c.moveTo(128 + sg*44, 0); c.lineTo(128 + sg*86, 0); c.lineTo(128 + sg*8, 150); c.lineTo(128, 120); c.closePath(); c.fill(); } c.fillStyle = '#b3262e'; c.beginPath(); c.moveTo(118, 8); c.lineTo(138, 8); c.lineTo(142, 90); c.lineTo(128, 112); c.lineTo(114, 90); c.closePath(); c.fill(); });
  region('shirt_front', 512, 512, (c, w, h) => { c.fillStyle = '#f8f8fd'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8d99e0'; c.lineWidth = 2.6; for (let x = 6; x < w; x += 12.8) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    c.fillStyle = '#ffffff'; c.strokeStyle = '#b4bde6'; c.lineWidth = 5; for (const sg of [-1, 1]) { c.beginPath(); c.moveTo(256, 0); c.lineTo(256 + sg*118, 0); c.lineTo(256 + sg*64, 70); c.lineTo(256, 30); c.closePath(); c.fill(); c.stroke(); }
    c.save(); c.beginPath(); c.moveTo(236, 26); c.lineTo(276, 26); c.lineTo(270, 62); c.lineTo(242, 62); c.closePath(); c.moveTo(242, 62); c.lineTo(270, 62); c.lineTo(286, 300); c.lineTo(256, 344); c.lineTo(226, 300); c.closePath();
    c.fillStyle = '#b8222e'; c.fill(); c.clip(); c.strokeStyle = '#f6dfe0'; c.lineWidth = 5; for (let y = -40; y < 400; y += 23) { c.beginPath(); c.moveTo(190, y + 54); c.lineTo(320, y); c.stroke(); } c.restore();
    c.strokeStyle = '#7a1119'; c.lineWidth = 4; c.beginPath(); c.moveTo(242, 62); c.lineTo(226, 300); c.lineTo(256, 344); c.lineTo(286, 300); c.lineTo(270, 62); c.stroke();
    c.strokeStyle = '#a5aedd'; c.lineWidth = 3.5; c.strokeRect(338, 172, 92, 96); c.fillStyle = '#d6242e'; c.beginPath(); c.moveTo(344, 138); c.lineTo(384, 138); c.lineTo(374, 151); c.lineTo(384, 164); c.lineTo(344, 164); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(388, 150, 44, 5); });
  region('pinstripe', 256, 256, (c, w, h) => { c.fillStyle = '#f8f8fd'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8d99e0'; c.lineWidth = 2.6; for (let x = 4; x < w; x += 12.8) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } });
  for (const n of ['1', '7', '12', '66']) region('num_' + n, 256, 256, (c, w, h) => { rr(c, 8, 8, w-16, h-16, 34); c.fillStyle = '#18233f'; c.fill(); c.lineWidth = 14; c.strokeStyle = '#f2c14e'; c.stroke();
    txt(c, n, w/2, h/2+8, `900 ${n.length > 1 ? 136 : 168}px Inter`, '#ffffff'); });
  region('clock_dial', 512, 512, (c, w, h) => { c.beginPath(); c.arc(256, 256, 250, 0, 7); c.fillStyle = '#1c1c22'; c.fill(); c.beginPath(); c.arc(256, 256, 222, 0, 7); c.fillStyle = '#f6f1e3'; c.fill();
    for (let i = 0; i < 60; i++) { const a = i/60*Math.PI*2, big = i % 5 === 0; c.beginPath(); c.moveTo(256 + Math.sin(a)*(big ? 184 : 200), 256 - Math.cos(a)*(big ? 184 : 200)); c.lineTo(256 + Math.sin(a)*212, 256 - Math.cos(a)*212); c.lineWidth = big ? 9 : 3; c.strokeStyle = '#1c1c22'; c.stroke(); }
    for (let i = 1; i <= 12; i++) { const a = i/12*Math.PI*2; txt(c, String(i), 256 + Math.sin(a)*150, 256 - Math.cos(a)*150 + 3, '800 50px Inter', i === 8 ? '#c9252d' : '#1c1c22'); } });
  region('sign_school', 768, 176, (c, w, h) => { c.fillStyle = '#7a1f24'; c.fillRect(0, 0, w, h); c.strokeStyle = '#f5e6c8'; c.lineWidth = 10; c.strokeRect(12, 12, w-24, h-24); txt(c, 'SCHOOL', w/2, h/2+6, '900 108px Inter', '#f5e6c8'); });
  const rule = (name, l1, l2, col2) => region(name, 640, 420, (c, w, h) => { rr(c, 6, 6, w-12, h-12, 22); c.fillStyle = '#fbf6e6'; c.fill(); c.lineWidth = 10; c.strokeStyle = '#1b1414'; c.stroke();
    c.save(); rr(c, 6, 6, w-12, h-12, 22); c.clip(); c.fillStyle = '#c9252d'; c.fillRect(0, 0, w, 128); c.restore(); txt(c, 'RULE #1', w/2, 72, '900 86px Inter', '#fff');
    txt(c, l1, w/2, 214, `900 ${l1.length > 9 ? 84 : 104}px Inter`, col2 || '#1b1414'); txt(c, l2, w/2, 326, `900 ${l2.length > 9 ? 78 : 104}px Inter`, '#1b1414'); });
  rule('sign_rule_lights', 'NO', 'LIGHTS'); rule('sign_rule_sub', 'SUBSCRIBE', 'BEFORE 8 PM', '#c9252d');
  region('sign_keys', 512, 176, (c, w, h) => { rr(c, 6, 6, w-12, h-12, 18); c.fillStyle = '#6b4a2b'; c.fill(); c.lineWidth = 10; c.strokeStyle = '#3a2614'; c.stroke(); txt(c, 'KEYS', w/2, h/2+6, '900 104px Inter', '#f2c14e', { stroke: '#3a2614', sw: 10 }); });
  region('sign_days', 768, 512, (c, w, h) => { rr(c, 6, 6, w-12, h-12, 26); c.fillStyle = '#12351f'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#f5e6c8'; c.stroke();
    txt(c, '3,650', w/2, 196, '900 230px Inter', '#ffe14a'); txt(c, 'DAYS IN A ROW', w/2, 352, '900 68px Inter', '#f5e6c8'); txt(c, 'NOBODY HURT', w/2, 432, '900 78px Inter', '#ffffff'); });
  region('blackboard', 1024, 512, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#2d5a45'); g.addColorStop(1, '#234a39'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.globalAlpha = 0.07; c.fillStyle = '#fff'; const r = rng(7); for (let i = 0; i < 60; i++) { c.beginPath(); c.ellipse(r()*w, r()*h, 40 + r()*120, 10 + r()*24, r()*3, 0, 7); c.fill(); } c.globalAlpha = 1;
    txt(c, "Today's rule:", 60, 84, 'italic 66px "TeX Gyre Chorus"', '#f4f2ea', { align: 'left' }); txt(c, 'BE HOME BEFORE 8 PM', 60, 178, '800 74px Inter', '#ffe98a', { align: 'left' });
    c.strokeStyle = '#ffe98a'; c.lineWidth = 6; c.beginPath(); c.moveTo(60, 226); c.lineTo(850, 232); c.stroke();
    txt(c, '7 + 59 = ?', 70, 332, 'italic 70px "TeX Gyre Chorus"', '#f4f2ea', { align: 'left' }); txt(c, 'do NOT look outside', 70, 432, 'italic 62px "TeX Gyre Chorus"', '#ffb3b3', { align: 'left' });
    // chalk doodle of a monster
    c.strokeStyle = '#f4f2ea'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.arc(820, 350, 60, 0, 7); c.stroke(); c.beginPath(); c.moveTo(790, 300); c.lineTo(772, 262); c.moveTo(850, 300); c.lineTo(868, 262); c.stroke();
    c.fillStyle = '#f4f2ea'; c.beginPath(); c.arc(800, 340, 8, 0, 7); c.arc(840, 340, 8, 0, 7); c.fill(); c.beginPath(); for (let i = 0; i < 6; i++) { c.lineTo(790 + i*12, i % 2 ? 386 : 370); } c.stroke(); });
  region('poster', 384, 512, (c, w, h) => { c.fillStyle = '#fbf6e6'; c.fillRect(0, 0, w, h); c.save(); c.beginPath(); c.rect(0, 0, w, 96); c.clip(); c.fillStyle = '#ffd21f'; c.fillRect(0, 0, w, 96); c.fillStyle = '#1b1414'; for (let x = -100; x < w + 100; x += 56) { c.beginPath(); c.moveTo(x, 96); c.lineTo(x + 28, 96); c.lineTo(x + 84, 0); c.lineTo(x + 56, 0); c.fill(); } c.restore();
    txt(c, 'MONSTER', w/2, 148, '900 60px Inter', '#c9252d'); txt(c, 'SAFETY', w/2, 208, '900 60px Inter', '#1b1414');
    ['1. Home by 7:59', '2. Lock the door', '3. Lights off', '4. Never look out'].forEach((s, i) => txt(c, s, 30, 286 + i*56, '700 36px Inter', '#1b1414', { align: 'left' })); c.lineWidth = 8; c.strokeStyle = '#1b1414'; c.strokeRect(4, 4, w-8, h-8); });
  region('nametag', 512, 160, (c, w, h) => { txt(c, 'Kyle', w/2, h/2+4, '800 112px Poppins, Inter', '#ffffff', { stroke: '#101014', sw: 20 }); });
  region('zzz', 160, 160, (c, w, h) => { txt(c, 'Z', w/2, h/2+6, '900 132px Inter', '#eaf4ff', { stroke: '#2a5fa8', sw: 16 }); });
  region('qmark', 160, 160, (c, w, h) => { txt(c, '?', w/2, h/2+6, '900 140px Inter', '#ffe14a', { stroke: '#1b1414', sw: 18 }); });
  region('bang', 160, 160, (c, w, h) => { txt(c, '!', w/2, h/2+6, '900 140px Inter', '#ff4a4a', { stroke: '#1b1414', sw: 18 }); });
  region('claw', 512, 512, (c, w, h) => { for (let i = 0; i < 3; i++) { const x0 = 120 + i*118, bend = 30 + i*8; const path = (ww) => { c.beginPath(); c.moveTo(x0 + 60, 28 + i*10); c.quadraticCurveTo(x0 + bend + ww, 250, x0 - 56, 486 - i*14); c.quadraticCurveTo(x0 + bend - ww, 250, x0 + 60, 28 + i*10); c.closePath(); };
      path(34); c.fillStyle = '#e9dcc0'; c.fill(); path(24); c.fillStyle = '#17110d'; c.fill(); } });
  region('footprint', 512, 768, (c, w, h) => { c.filter = 'blur(3px)'; const sh = (dx, dy, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(256 + dx, 520 + dy, 150, 200, 0, 0, 7); c.fill();
      for (const [x, y, a] of [[110, 250, -0.35], [256, 196, 0], [402, 250, 0.35]]) { c.save(); c.translate(x + dx, y + dy); c.rotate(a); c.beginPath(); c.ellipse(0, 0, 56, 96, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-24, -86); c.lineTo(0, -178); c.lineTo(24, -86); c.fill(); c.restore(); } };
    sh(7, 9, 'rgba(255,240,200,0.55)'); sh(0, 0, 'rgba(12,10,8,0.86)'); c.filter = 'none'; });
  region('shadow_monster', 512, 1024, (c, w, h) => { c.filter = 'blur(7px)'; c.fillStyle = '#000';
    c.beginPath(); c.moveTo(176, 1024); c.lineTo(336, 1024); c.lineTo(376, 520); c.lineTo(350, 330); c.lineTo(162, 330); c.lineTo(136, 520); c.closePath(); c.fill();
    c.beginPath(); c.ellipse(256, 262, 84, 92, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(196, 204); c.lineTo(150, 60); c.lineTo(236, 180); c.fill(); c.beginPath(); c.moveTo(316, 204); c.lineTo(362, 60); c.lineTo(276, 180); c.fill();
    for (const sg of [-1, 1]) { c.save(); c.translate(256 + sg*100, 360); c.beginPath(); c.moveTo(0, 0); c.lineTo(sg*150, 250); c.lineTo(sg*120, 520); c.lineTo(sg*86, 510); c.lineTo(sg*96, 270); c.lineTo(-sg*20, 60); c.closePath(); c.fill();
      for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(sg*(88 + k*14), 500); c.lineTo(sg*(70 + k*40), 700 - k*20); c.lineTo(sg*(112 + k*12), 510); c.fill(); } c.restore(); } c.filter = 'none'; });
  region('white', 32, 32, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); });
  region('sub_btn', 640, 200, (c, w, h) => { rr(c, 8, 8, w-16, h-16, 44); c.fillStyle = '#e02424'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#101014'; c.stroke(); txt(c, 'SUBSCRIBE', w/2, h/2+6, '900 92px Inter', '#fff'); });
  uploadAtlas(acv);
}
