// 2D overlay: captions. Inter ExtraBold, plain white, black outline, soft drop shadow, no coloured words.
// The text is exactly what is spoken (punctuation removed), one or two words at a time: two short words that are spoken back to back share a caption.
'use strict';
const ov = document.getElementById('ov'); const ox = ov.getContext('2d');
function ovClear() { ox.setTransform(1, 0, 0, 1, 0, 0); ox.clearRect(0, 0, W, H); ox.globalAlpha = 1; ox.filter = 'none'; }
function fill(col, a) { if (a <= 0) return; ox.globalAlpha = a; ox.fillStyle = col; ox.fillRect(0, 0, W, H); ox.globalAlpha = 1; }
// size: font px; y: centre of the caption as a fraction of the frame height; stroke: outline width (px, half of it lies outside the letters);
// pairMax: two words are shown together when their letters add up to this or less; gap: ... and the pause between them is at most this many seconds
const CAP = { font: 'Inter', weight: 800, size: 68, y: 0.70, stroke: 10, maxW: 940, pairMax: 12, gap: 0.1 };
function buildCaps(words) { const out = [], clean = s => s.replace(/[.,?!;:"“”…()]/g, '');
  for (let i = 0; i < words.length; i++) { const a = words[i], b = words[i + 1], da = clean(a.w); let d = da, e = a.e;
    if (b) { const db = clean(b.w); if (da.length + db.length <= CAP.pairMax && b.t - a.e <= CAP.gap && !/[.,?!;:…]$/.test(a.w)) { d = da + ' ' + db; e = b.e; i++; } }
    out.push({ t: a.t, e, d }); }
  for (let i = 0; i < out.length; i++) { const n = out[i + 1]; out[i].end = n ? (n.t - out[i].e > 0.34 ? out[i].e + 0.16 : n.t) : out[i].e + 0.5; }
  return out; }
const CAPS = buildCaps(TIMING.words);
function captions(T) { let c = null; for (const k of CAPS) { if (T >= k.t - 0.02 && T < k.end) { c = k; break; } } if (!c) return;
  const sc = 0.9 + 0.1 * easeOut(sat((T - (c.t - 0.02)) / 0.07));
  ox.save(); ox.translate(W / 2, H * CAP.y); ox.scale(sc, sc); let fs = CAP.size; ox.font = `${CAP.weight} ${fs}px ${CAP.font}`; const wd = ox.measureText(c.d).width; if (wd > CAP.maxW) { fs = fs * CAP.maxW / wd; ox.font = `${CAP.weight} ${fs}px ${CAP.font}`; }
  ox.textAlign = 'center'; ox.textBaseline = 'middle'; ox.lineJoin = 'round'; ox.lineCap = 'round'; ox.miterLimit = 2;
  ox.shadowColor = 'rgba(0,0,0,0.55)'; ox.shadowBlur = 14; ox.shadowOffsetY = 5; ox.lineWidth = CAP.stroke * fs / CAP.size; ox.strokeStyle = '#000000'; ox.strokeText(c.d, 0, 0);
  ox.shadowColor = 'transparent'; ox.shadowBlur = 0; ox.shadowOffsetY = 0; ox.fillStyle = '#ffffff'; ox.fillText(c.d, 0, 0); ox.restore(); }
