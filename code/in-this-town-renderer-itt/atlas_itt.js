// Extra painted tiles for the upgraded "In this town" look (loaded after atlas.js; call buildAtlasITT() after buildAtlas()). Own designs only.
'use strict';
function buildAtlasITT() {
  region('soft', 128, 128, (c, w, h) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  const sign = (name, text, bg, fg, font) => region(name, 640, 128, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = fg; c.lineWidth = 5; c.strokeRect(10, 10, w - 20, h - 20); txt(c, text, w / 2, h / 2 + 5, font || '800 76px Poppins', fg); });
  sign('sg_bakery', 'BAKERY', '#4a2f1c', '#f6d98a'); sign('sg_cafe', 'CAFE', '#1f3f36', '#f2e6c4'); sign('sg_flowers', 'FLOWERS', '#5a2a3a', '#ffd9e2'); sign('sg_books', 'BOOKS', '#1f3350', '#f4e2b0');
  sign('sg_barber', 'BARBER', '#f4f1e8', '#a02a2a'); sign('sg_toys', 'TOYS', '#f0b429', '#2a2a6a'); sign('sg_market', 'MARKET', '#2c5a2e', '#f3efd9'); sign('sg_pizza', 'PIZZA', '#b3261e', '#ffe9b0');
  region('sg_open', 256, 128, (c, w, h) => { rr(c, 4, 4, w - 8, h - 8, 16); c.fillStyle = '#12351f'; c.fill(); c.lineWidth = 8; c.strokeStyle = '#f5e6c8'; c.stroke(); txt(c, 'OPEN', w / 2, h / 2 + 4, '900 72px Inter', '#f5e6c8'); });
  region('sg_menu', 256, 384, (c, w, h) => { c.fillStyle = '#1d2a25'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a5a34'; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14); txt(c, 'TODAY', w / 2, 62, '800 44px Poppins', '#f4f1e4');
    c.strokeStyle = 'rgba(244,241,228,0.85)'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { const y = 118 + i * 50, a = 40 + (i * 37) % 30, b = 150 + (i * 53) % 60; c.beginPath(); c.moveTo(a, y); c.lineTo(b, y); c.stroke(); c.beginPath(); c.arc(206, y, 9, 0, 7); c.stroke(); } });
  region('sg_street', 512, 128, (c, w, h) => { rr(c, 4, 4, w - 8, h - 8, 14); c.fillStyle = '#1d5a3a'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#ffffff'; c.stroke(); txt(c, 'MAIN ST', w / 2, h / 2 + 5, '800 74px Inter', '#ffffff'); });
  region('sg_news', 256, 256, (c, w, h) => { c.fillStyle = '#efe9d8'; c.fillRect(0, 0, w, h); txt(c, 'TOWN NEWS', w / 2, 36, '900 34px Inter', '#1b1414'); c.fillStyle = '#8f8a7c'; c.fillRect(18, 62, 100, 78); c.fillStyle = '#3a3630'; for (let i = 0; i < 9; i++) c.fillRect(i < 4 ? 130 : 18, 66 + (i < 4 ? i : i + 1) * 20, i < 4 ? 108 : 220 - (i * 31) % 50, 7); });
  if (_py + _rowH > ATLAS) console.error('atlas overflow', _py + _rowH);
  uploadAtlas(acv); }
