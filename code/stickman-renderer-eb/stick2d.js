// The visible cast is hand-drawn 2D, in the style measured from the reference videos:
//   off-white squashed-circle head with a thick dark outline and soft scene shading, face = eyes + brows + mouth (no nose),
//   narrow capsule body that IS the costume, smooth noodle limbs, solid black ball hands, small black tick feet, flat outlined hair and hats.
// Each frame the 3D joints (stick.js) are projected to the screen and the figure is drawn there with the 2D canvas.
// The drawing is composited over the 3D picture with its own depth and one light value (engine2.js), and its 3D proxies cast the real shadow.
// stick2D() only queues the figure; it is painted just before the scene is rendered (flush2D), when the light of the shot is known.
'use strict';
const sprCv = []; for (let i = 0; i < SPR_MAX; i++) { const c = document.createElement('canvas'); c.width = W; c.height = H; sprCv.push(c); }
const SPR = [], Q2D = [];
// crowds: inside crowd(name, fn) every figure is painted into one shared layer (one depth for the whole group), so a scene can hold many more people
let SPR_GROUP = null; const SPR_GROUPS = {};
const _CSKIP = (new URLSearchParams(location.search).get('skip') || '').split(',');   // debug: ?skip=a,b hides those crowd groups
function crowd(name, fn) { if (_CSKIP.includes(name)) return; SPR_GROUP = name; try { fn(); } finally { SPR_GROUP = null; } }
function sprBegin() { SPR.length = 0; Q2D.length = 0; for (const k in SPR_GROUPS) delete SPR_GROUPS[k]; }
function sprLayer(cen, z) { if (SPR_GROUP && SPR_GROUPS[SPR_GROUP]) { const g = SPR_GROUPS[SPR_GROUP]; g.n++; g.ent.z = Math.min(g.ent.z, z); return g.c; }   // the nearest member's depth: each person also leaves a flat dark proxy in the 3D depth, so the layer must sit in front of all of them
  if (SPR.length >= SPR_MAX) return null; const cv = sprCv[SPR.length]; const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.filter = 'none'; const ent = { cv, cen, z }; SPR.push(ent); if (SPR_GROUP) SPR_GROUPS[SPR_GROUP] = { ent, c, n: 1, zs: z }; return c; }
const OUTC = '#2a1a17', LIMBC = '#261714', SKINC = '#f8f5f1', MPI = Math.PI;
const HAIRS = { black: { base: '#241b19', hi: '#5a4640' }, grey: { base: '#b9b7b3', hi: '#efedea' }, white: { base: '#d6d4cf', hi: '#ffffff' }, brown: { base: '#5b3c28', hi: '#93684b' }, dark: { base: '#3a2a20', hi: '#71543f' }, ink: { base: '#14121a', hi: '#4b4a63' } };
function blobPath(c, cx, cy, r, seed, amp) { c.beginPath(); const n = 44; for (let i = 0; i <= n; i++) { const a = i / n * MPI * 2; const rr = r * (1 + amp * (Math.sin(a * 3 + seed * 1.7) * 0.6 + Math.sin(a * 5 + seed * 3.1) * 0.4)); const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.closePath(); }
// slightly uneven ellipse: the head
function headPath(c, rx, ry, seed) { c.beginPath(); const n = 52; for (let i = 0; i <= n; i++) { const a = i / n * MPI * 2; const k = 1 + 0.011 * (Math.sin(a * 3 + seed * 1.7) * 0.6 + Math.sin(a * 5 + seed * 3.1) * 0.4); const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.closePath(); }

// ------------------------------------------------------------------ faces
// A face is { eye, brow: [tilt, raise], mouth, ... }.  eye: dot | half | happy | closed | blink | tight | wide.   brow tilt > 0 = worried, < 0 = angry; raise in 1/256 head.
// mouth: line | small | frown | smile | smirk | wavy | o | open | grit | grin | laugh, and the talking shapes ta (small open) tb (wide open) tc (closed) td (round) te (flat open).
// Old names from Bangungot are kept. Use a name, or an object, or merge: Object.assign({}, FACES.smile, { mouth: 'tb' }).
const FACES = { neutral: { eye: 'dot' }, sleep: { eye: 'closed', mouth: 'small' }, sleep_o: { eye: 'closed', mouth: 'o', mw: 14, mh: 15 }, uneasy: { eye: 'closed', brow: [0.6, 6], mouth: 'frown' },
  moan1: { eye: 'tight', brow: [0.9, 8], mouth: 'o', mw: 23, mh: 26, sweat: 1 }, moan2: { eye: 'tight', brow: [1.0, 13], mouth: 'o', mw: 27, mh: 44, sweat: 2, my: 4 }, still: { eye: 'closed', mouth: 'line' },
  worry: { eye: 'wide', brow: [0.8, 10], mouth: 'frown' }, shout: { eye: 'wide', brow: [0.9, 13], mouth: 'open', mw: 36, mh: 36, sweat: 1 }, serious: { eye: 'half', brow: [-0.25, 0] }, smile: { eye: 'dot', mouth: 'smile' }, smirk: { eye: 'half', brow: [-0.2, 4], mouth: 'smirk' },
  sad: { eye: 'dot', brow: [0.8, 2], mouth: 'frown' }, scared: { eye: 'wide', brow: [1, 14], mouth: 'wavy', sweat: 2 }, stern: { eye: 'half', brow: [-0.6, -2], mouth: 'frown' }, stern_o: { eye: 'half', brow: [-0.6, -2], mouth: 'o', mw: 17, mh: 15 }, talk: { eye: 'dot', mouth: 'o', mw: 16, mh: 14 },
  wide: { eye: 'wide', brow: [0.5, 12], mouth: 'small' }, sad_o: { eye: 'dot', brow: [0.8, 2], mouth: 'o', mw: 14, mh: 12 }, happy: { eye: 'happy', brow: [0, 6], mouth: 'smile' }, think: { eye: 'dot', brow: [0.3, 6], mouth: 'small', lx: 30, ly: -30 }, grit: { eye: 'tight', brow: [-0.7, 0], mouth: 'grit' },
  // new for the reference style
  calm: { eye: 'dot', mouth: 'line' }, grin: { eye: 'dot', mouth: 'grin' }, grin2: { eye: 'happy', brow: [0, 8], mouth: 'grin' }, laugh: { eye: 'happy', brow: [0.15, 12], mouth: 'laugh' }, laugh2: { eye: 'tight', brow: [0.3, 14], mouth: 'laugh' },
  surprised: { eye: 'wide', brow: [0.25, 22], mouth: 'o', mw: 15, mh: 21 }, gasp: { eye: 'wide', brow: [0.6, 24], mouth: 'open', mw: 27, mh: 30 }, angry: { eye: 'half', brow: [-0.95, -5], mouth: 'frown' }, annoyed: { eye: 'half', brow: [-0.5, 0], mouth: 'small' },
  smug: { eye: 'half', brow: [0, 7], mouth: 'smirk' }, nervous: { eye: 'dot', brow: [0.75, 7], mouth: 'wavy', sweat: 1 }, eerie: { eye: 'half', mouth: 'smile' }, proud: { eye: 'happy', brow: [-0.2, 6], mouth: 'smirk' }, blink: { eye: 'blink' },
  explain: { eye: 'dot', brow: [0.1, 9], mouth: 'ta' }, hello: { eye: 'dot', brow: [0.15, 11], mouth: 'smile' }, hmm: { eye: 'half', brow: [0.5, 4], mouth: 'small', lx: 30, ly: -20 } };
const faceOf = f => (typeof f === 'string' ? FACES[f] : f) || FACES.neutral;
const MOUTH_DARK = '#2b0c10', TONGUE = '#d4626b';
// Draws the features of face f on a head of radii (rx, ry) centred at the origin. psi / phi: how far the head is turned away from the camera (yaw / pitch).
// The features sit on a sphere: they slide sideways as the head turns, get narrower near the edge and disappear behind it.  ft: per-character extras (see CAST in cast.js).
function faceDraw(c, rx, ry, f, psi, phi, ft) { f = faceOf(f); ft = ft || {}; const cp = Math.cos(psi), sp = Math.sin(psi), cph = Math.cos(phi), sph = Math.sin(phi), ink = ft.ink || OUTC;
  const map = (fx, fy) => { const z0 = Math.sqrt(Math.max(0.03, 1 - fx * fx - fy * fy)); const X = fx * cp + z0 * sp * 0.72, Z1 = -fx * sp + z0 * cp; const Y = fy * cph + Z1 * sph, Z = -fy * sph + Z1 * cph; if (Z < 0.05) return null;
    return { x: X * rx, y: Y * ry, k: clamp(cp - fx / z0 * sp, 0.04, 1.08), z: Z }; };
  const F = (fx, fy, fn) => { const m = map(fx, fy); if (!m) return; c.save(); c.translate(m.x, m.y); c.scale(rx * m.k, rx); fn(m); c.restore(); };
  const lw = t => { c.lineWidth = t; }; c.strokeStyle = ink; c.fillStyle = ink; c.lineCap = 'round'; c.lineJoin = 'round';
  const EX = 0.29, EY = -0.12 + (f.ey || 0) / 256, MY = 0.3 + (f.my || 0) / 256, eye = f.eye || 'dot', es = ft.eyeS || 1, lkx = clamp((f.lx || 0) / 60, -1, 1), lky = clamp((f.ly || 0) / 60, -1, 1);
  if (ft.blush || f.blush) for (const s of [-1, 1]) F(s * 0.55, 0.16, () => { c.fillStyle = 'rgba(235,120,130,0.42)'; c.beginPath(); c.ellipse(0, 0, 0.13, 0.075, 0, 0, 7); c.fill(); });
  if (ft.stubble) { const r = rng(91 + (ft.seed || 0)); for (let i = 0; i < 70; i++) { const x = (r() - 0.5) * 1.3, y = 0.2 + r() * 0.62; if (Math.hypot(x, (y - MY) * 1.3) < 0.17 || x * x + y * y > 0.8 || y < 0.2 + 0.25 * (1 - Math.abs(x) / 0.65)) continue; F(x, y, () => { c.fillStyle = ft.stubble; c.beginPath(); c.arc(0, 0, 0.013, 0, 7); c.fill(); }); } }
  c.fillStyle = ink; c.strokeStyle = ink;
  for (const s of [-1, 1]) F(s * EX, EY, () => {
    if (eye === 'closed') { lw(0.06); c.beginPath(); c.arc(0, -0.07, 0.125, 0.14 * MPI, 0.86 * MPI); c.stroke(); }
    else if (eye === 'happy') { lw(0.065); c.beginPath(); c.arc(0, 0.085, 0.135, 1.12 * MPI, 1.88 * MPI); c.stroke(); }
    else if (eye === 'blink') { lw(0.06); c.beginPath(); c.moveTo(-0.115, 0.02); c.lineTo(0.115, 0.02); c.stroke(); }
    else if (eye === 'tight') { lw(0.06); c.beginPath(); c.moveTo(s * 0.13, -0.1); c.lineTo(-s * 0.075, 0); c.lineTo(s * 0.13, 0.1); c.stroke(); }
    else if (eye === 'wide') { c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(0, 0, 0.165, 0.178, 0, 0, 7); c.fill(); lw(0.05); c.stroke(); c.fillStyle = ink; c.beginPath(); c.arc(lkx * 0.07, lky * 0.07, 0.055, 0, 7); c.fill(); }
    else if (eye === 'half') { c.beginPath(); c.ellipse(lkx * 0.03, -0.005, 0.085 * es, 0.14 * es, 0, 0, MPI); c.fill(); lw(0.062); c.beginPath(); c.moveTo(-0.15, -0.005); c.lineTo(0.15, -0.005); c.stroke(); }
    else { c.beginPath(); c.ellipse(lkx * 0.045, lky * 0.035, 0.085 * es, 0.15 * es, 0, 0, 7); c.fill(); }
    if (ft.glint && (eye === 'dot' || eye === 'half')) { c.fillStyle = ft.glint; c.beginPath(); c.arc(0.012 + lkx * 0.04, eye === 'half' ? 0.05 : -0.035, 0.026, 0, 7); c.fill(); c.fillStyle = ink; }
    if (ft.lash) { lw(0.035); c.beginPath(); c.moveTo(s * 0.07, -0.11); c.lineTo(s * 0.15, -0.17); c.stroke(); }
    if (ft.wr) { c.save(); c.globalAlpha = 0.5; lw(0.026); for (const k of [-1, 1]) { c.beginPath(); c.moveTo(s * 0.19, k * 0.035); c.lineTo(s * 0.27, k * 0.08 - 0.01); c.stroke(); } c.restore(); } });
  const hasBrow = f.brow || ft.brows; if (hasBrow && ft.brows !== 0) { const bt = f.brow ? f.brow[0] : (ft.browT || 0), br = f.brow ? f.brow[1] : 0, bw = (ft.browW || 1) * 0.072, bl = (ft.browL || 1) * 0.155;
    for (const s of [-1, 1]) F(s * EX, EY - 0.285 - (br + (ft.browUp || 0)) / 256 * 1.25, () => { if (ft.browCol) { c.strokeStyle = ink; lw(bw + 0.03); c.beginPath(); c.moveTo(-s * bl, -bt * 0.085); c.quadraticCurveTo(0, -0.012, s * bl, bt * 0.085); c.stroke(); c.strokeStyle = ft.browCol; }
      lw(bw); c.beginPath(); c.moveTo(-s * bl, -bt * 0.085); c.quadraticCurveTo(0, -0.012, s * bl, bt * 0.085); c.stroke(); c.strokeStyle = ink; }); }
  const m = f.mouth || 'line', big = m === 'grin' || m === 'laugh' || m === 'open' || m === 'tb';
  if (!ft.mask && !ft.slit) F(0, MY, () => { lw(0.055);
    const dShape = (w, top, h) => { c.beginPath(); c.moveTo(-w, top); c.quadraticCurveTo(0, top + h * 0.12, w, top); c.bezierCurveTo(w * 0.96, top + h * 1.2, -w * 0.96, top + h * 1.2, -w, top); c.closePath(); };
    const inside = (shape, teeth, tongue) => { shape(); c.fillStyle = MOUTH_DARK; c.fill(); c.save(); shape(); c.clip(); if (tongue) { c.fillStyle = TONGUE; c.beginPath(); c.ellipse(tongue[0], tongue[1], tongue[2], tongue[3], 0, 0, 7); c.fill(); } if (teeth) { c.fillStyle = '#ffffff'; c.fillRect(-1, teeth[0], 2, teeth[1]); } c.restore(); lw(0.05); c.strokeStyle = ink; shape(); c.stroke(); c.fillStyle = ink; };
    if (m === 'line') { c.beginPath(); c.moveTo(-0.11, 0.005); c.quadraticCurveTo(0, 0.03, 0.11, -0.012); c.stroke(); }
    else if (m === 'small' || m === 'tc') { const w = m === 'tc' ? 0.095 : 0.07; c.beginPath(); c.moveTo(-w, 0); c.quadraticCurveTo(0, m === 'tc' ? 0.05 : 0, w, 0); c.stroke(); }
    else if (m === 'frown') { c.beginPath(); c.arc(0, 0.175, 0.19, 1.24 * MPI, 1.76 * MPI); c.stroke(); }
    else if (m === 'smile') { c.beginPath(); c.arc(0, -0.2, 0.26, 0.2 * MPI, 0.8 * MPI); c.stroke(); }
    else if (m === 'smirk') { c.beginPath(); c.moveTo(-0.14, 0.02); c.quadraticCurveTo(0.04, 0.085, 0.16, -0.06); c.stroke(); }
    else if (m === 'wavy') { c.beginPath(); for (let i = 0; i <= 24; i++) { const u = i / 24, x = -0.19 + 0.38 * u, y = Math.sin(u * MPI * 3) * 0.042; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); }
    else if (m === 'o' || m === 'td') { const mw = m === 'td' ? 0.06 : (f.mw || 22) / 256, mh = m === 'td' ? 0.082 : (f.mh || 28) / 256; inside(() => { c.beginPath(); c.ellipse(0, 0.015, mw, mh, 0, 0, 7); }, null, mh > 0.1 ? [0.01, mh * 0.75, mw * 0.8, mh * 0.5] : null); }
    else if (m === 'open') { const mw = (f.mw || 30) / 256, mh = (f.mh || 32) / 256; inside(() => dShape(mw * 1.15, -mh * 0.6, mh * 1.5), [-mh * 0.75, mh * 0.42], [0.01, mh * 0.95, mw * 0.85, mh * 0.55]); }
    else if (m === 'grit') { c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(-0.2, -0.085, 0.4, 0.17, 0.055); c.fill(); lw(0.045); c.stroke(); lw(0.026); for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 0.068, -0.08); c.lineTo(i * 0.068, 0.08); c.stroke(); } c.beginPath(); c.moveTo(-0.19, 0); c.lineTo(0.19, 0); c.stroke(); c.fillStyle = ink; }
    else if (m === 'grin') { const shape = () => dShape(0.5, -0.09, 0.33); shape(); c.fillStyle = '#ffffff'; c.fill(); c.save(); shape(); c.clip(); lw(0.028); for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 0.135, -0.12); c.lineTo(i * 0.128, 0.36); c.stroke(); } c.restore(); lw(0.052); shape(); c.stroke(); }
    else if (m === 'laugh') inside(() => dShape(0.33, -0.09, 0.4), [-0.13, 0.115], [0.02, 0.33, 0.2, 0.13]);
    else if (m === 'ta') inside(() => { c.beginPath(); c.ellipse(0, 0.012, 0.095, 0.066, 0, 0, 7); }, null, null);
    else if (m === 'tb') inside(() => dShape(0.17, -0.07, 0.24), [-0.1, 0.08], [0.01, 0.2, 0.1, 0.07]);
    else if (m === 'te') inside(() => { c.beginPath(); c.ellipse(0, 0.005, 0.15, 0.046, 0, 0, 7); }, [-0.06, 0.05], null); });
  // the slit mouth of the legend: one long cut from cheek to cheek that opens a little in the middle when she speaks (no blood, a drawn line)
  if (ft.slit && !ft.mask) { const opn = { line: 0.06, small: 0.06, smile: 0.1, ta: 0.3, tb: 0.75, tc: 0.14, td: 0.5, te: 0.36, o: 0.8, open: 1, grin: 0.5 }[m], op = (opn === undefined ? 0.1 : opn) * (ft.slit === true ? 1 : ft.slit);
    const up = fx => MY + 0.05 - 0.33 * Math.pow(Math.abs(fx) / 0.8, 2.2), lo = fx => up(fx) + op * 0.26 * Math.max(0, 1 - Math.pow(Math.abs(fx) / 0.62, 2));
    const N = 26, U = [], Lo = []; for (let i = 0; i <= N; i++) { const fx = -0.8 + 1.6 * i / N, a = map(fx, up(fx)), b = map(fx, lo(fx)); if (a && b) { U.push(a); Lo.push(b); } }
    if (U.length > 2) { c.beginPath(); U.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); for (let i = Lo.length - 1; i >= 0; i--) c.lineTo(Lo[i].x, Lo[i].y); c.closePath(); c.fillStyle = MOUTH_DARK; c.fill();
      c.save(); c.clip(); c.strokeStyle = '#f4efe6'; c.lineWidth = rx * 0.08; c.beginPath(); U.forEach((p, i) => i ? c.lineTo(p.x, p.y + rx * 0.05) : c.moveTo(p.x, p.y + rx * 0.05)); c.stroke(); c.strokeStyle = MOUTH_DARK; c.lineWidth = Math.max(1, rx * 0.014); for (let i = 1; i < U.length - 1; i++) { c.beginPath(); c.moveTo(U[i].x, U[i].y); c.lineTo(U[i].x, U[i].y + rx * 0.1); c.stroke(); } c.restore();
      c.strokeStyle = ink; c.lineWidth = rx * 0.058; c.beginPath(); U.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.stroke(); if (op > 0.12) { c.lineWidth = rx * 0.04; c.beginPath(); Lo.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.stroke(); } c.fillStyle = ink; } }
  if (ft.stache && !ft.mask) F(0, MY - (big ? 0.165 : 0.112), () => { lw(ft.stache === 'thick' ? 0.075 : 0.046); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 0.035, -0.012); c.quadraticCurveTo(s * 0.12, -0.012, s * 0.205, 0.024); c.stroke(); } });
  if (ft.wr) for (const s of [-1, 1]) F(s * 0.3, MY - 0.02, () => { c.globalAlpha = 0.45; lw(0.026); c.beginPath(); c.arc(-s * 0.1, 0, 0.13, s > 0 ? -0.3 * MPI : 0.8 * MPI, s > 0 ? 0.2 * MPI : 1.3 * MPI); c.stroke(); });
  if (ft.glasses) { const rect = ft.glasses === 'rect', R = rect ? 0.19 : 0.2; for (const s of [-1, 1]) { F(s * EX, EY + 0.015, () => { c.beginPath(); if (rect) c.roundRect(-0.2, -0.145, 0.4, 0.29, 0.07); else c.arc(0, 0, R, 0, 7); c.fillStyle = 'rgba(210,232,246,0.26)'; c.fill(); lw(0.042); c.stroke(); c.strokeStyle = 'rgba(255,255,255,0.85)'; lw(0.022); c.beginPath(); c.moveTo(-0.1, -0.075); c.lineTo(-0.035, -0.115); c.stroke(); c.strokeStyle = ink; });
      F(s * 0.72, EY - 0.01, () => { lw(0.04); c.beginPath(); c.moveTo(-s * 0.23, 0.01); c.lineTo(s * 0.26, -0.03); c.stroke(); }); }
    F(0, EY - 0.01, () => { lw(0.04); c.beginPath(); c.moveTo(-0.095, 0.02); c.quadraticCurveTo(0, -0.03, 0.095, 0.02); c.stroke(); }); }
  // a white face mask over nose and mouth, with pleats and ear loops; it follows the turn of the head and moves a little with the jaw when the wearer speaks
  if (ft.mask) { const jd = { ta: 0.03, tb: 0.07, tc: 0.012, td: 0.05, te: 0.03 }[m] || 0, top = fx => 0.07 - 0.085 * Math.exp(-fx * fx / 0.05), bot = fx => 0.78 + jd - 0.2 * (fx / 0.62) * (fx / 0.62);
    const P = [], N = 14; for (let i = 0; i <= N; i++) { const fx = -0.64 + 1.28 * i / N; P.push(map(fx, top(fx))); } for (let i = N; i >= 0; i--) { const fx = -0.6 + 1.2 * i / N; P.push(map(fx, bot(fx))); } const Q = P.filter(Boolean);
    if (Q.length > 5) { const path = () => { c.beginPath(); Q.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.closePath(); };
      c.strokeStyle = '#e4e4dc'; c.lineWidth = Math.max(1.2, rx * 0.032); for (const s of [-1, 1]) for (const fy of [0.12, 0.52]) { const a = map(s * 0.62, fy), b = map(s * 0.975, 0.14 + (fy - 0.12) * 0.3); if (a && b) { c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); } }
      path(); c.fillStyle = ft.maskCol || '#f3f3ee'; c.fill(); c.save(); path(); c.clip(); c.strokeStyle = 'rgba(120,130,150,0.5)'; c.lineWidth = Math.max(1, rx * 0.022);
      for (const fy of [0.3, 0.46, 0.6]) { c.beginPath(); let st = 0; for (let i = 0; i <= N; i++) { const fx = -0.64 + 1.28 * i / N, q = map(fx, fy + jd * (fy - 0.07) - 0.05 * (fx / 0.64) * (fx / 0.64)); if (!q) continue; if (st++) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); } c.stroke(); }
      c.fillStyle = 'rgba(64,58,84,0.14)'; c.fillRect(-rx * 1.2, ry * 0.5, rx * 2.4, ry); c.restore(); path(); c.strokeStyle = ink; c.lineWidth = rx * 0.045; c.stroke(); c.fillStyle = ink; } }
  if (f.sweat) for (let i = 0; i < f.sweat; i++) { const x = (i ? -0.66 : 0.64) * rx + sp * rx * 0.2, y = (-0.36 + i * 0.25) * ry, u = rx; c.fillStyle = '#74c6f4'; c.strokeStyle = '#27679c'; c.lineWidth = u * 0.028; c.beginPath(); c.moveTo(x, y - u * 0.13); c.bezierCurveTo(x + u * 0.105, y + u * 0.016, x + u * 0.08, y + u * 0.113, x, y + u * 0.113); c.bezierCurveTo(x - u * 0.08, y + u * 0.113, x - u * 0.105, y + u * 0.016, x, y - u * 0.13); c.fill(); c.stroke(); } }

// ------------------------------------------------------------------ hair and hats
// Hair is a region on the head sphere: everything above the hairline line(az), az = angle round the head from the middle of the face (radians).
// Because it lives on the sphere it turns with the head: fringe slides sideways, and from behind the low back hairline shows.
const _tri = x => { x = ((x % 1) + 1) % 1; return 1 - Math.abs(2 * x - 1); };
const HAIRDEF = {
  crop: { th: 0.035, spikes: 1, line: az => { const a = Math.abs(az); return a < 0.9 ? 0.63 - 0.06 * _tri(az * 2.4 + 0.2) : a < 1.75 ? lerp(0.6, 0.5, _sm((a - 0.9) / 0.85)) : lerp(0.5, 0.2, _sm((a - 1.75) / 1.39)); },
    fade: az => { const a = Math.abs(az); return a < 0.95 ? 0.7 : a < 1.3 ? lerp(0.7, 0.3, _sm((a - 0.95) / 0.35)) : lerp(0.3, -0.12, _sm((a - 1.3) / 1.6)); } },
  part: { th: 0.06, partAt: -0.62, line: az => { const a = Math.abs(az); const fr = 0.56 - 0.085 * Math.sin(az * 1.3 + 0.5); return a < 0.95 ? fr : a < 1.6 ? lerp(fr, 0.16, _sm((a - 0.95) / 0.65)) : lerp(0.16, -0.3, _sm((a - 1.6) / 1.5)); } },
  granny: { th: 0.07, line: az => { const a = Math.abs(az); return a < 0.9 ? 0.5 + 0.045 * Math.cos(az * 9) - 0.06 * Math.exp(-az * az * 30) : a < 1.6 ? lerp(0.5, -0.02, _sm((a - 0.9) / 0.7)) : lerp(-0.02, -0.4, _sm((a - 1.6) / 1.5)); } },
  long: { th: 0.05, curtain: 1, line: az => { const a = Math.abs(az); return a < 0.5 ? 0.62 - 0.06 * (a / 0.5) * (a / 0.5) + 0.1 * Math.exp(-az * az * 60) : a < 0.92 ? lerp(0.56, -0.45, _sm((a - 0.5) / 0.42)) : lerp(-0.45, -0.97, _sm((a - 0.92) / 0.22)); } },
  tufts: { th: 0.06, line: az => { const a = Math.abs(az); return a < 1.02 ? 0.75 : a < 1.4 ? lerp(0.75, -0.14 + 0.03 * Math.cos(az * 7), _sm((a - 1.02) / 0.22)) : lerp(-0.14, -0.36, _sm((a - 1.7) / 1.4)) + 0.03 * Math.cos(az * 7); } },
  under: { th: 0.03, line: az => { const a = Math.abs(az); return a < 0.95 ? 0.75 : a < 1.4 ? lerp(0.75, 0.28, _sm((a - 0.95) / 0.35)) : lerp(0.28, -0.05, _sm((a - 1.4) / 1.7)); } },
  // the Bangungot styles, kept so the old shots still draw
  m: { th: 0.06, line: az => { const a = Math.abs(az); const fr = 0.5 + 0.09 * Math.abs(Math.sin(az * 2.6 + 0.9)) + 0.05 * Math.sin(az * 1.3 + 0.4); return a < 0.95 ? fr : a < 1.7 ? lerp(fr, 0.3, _sm((a - 0.95) / 0.75)) : lerp(0.3, -0.2, _sm((a - 1.7) / 1.44)); } },
  short: { th: 0.04, line: az => { const a = Math.abs(az); return a < 1.0 ? 0.56 + 0.02 * Math.sin(az * 9) : a < 1.7 ? lerp(0.56, 0.38, _sm((a - 1.0) / 0.7)) : lerp(0.38, -0.1, _sm((a - 1.7) / 1.44)); } },
  lola: { th: 0.05, line: az => { const a = Math.abs(az); return a < 0.8 ? 0.56 + 0.04 * Math.cos(az * 5) : a < 1.7 ? lerp(0.56, 0.1, _sm((a - 0.8) / 0.9)) : lerp(0.1, -0.38, _sm((a - 1.7) / 1.44)); } },
  cap: { th: 0.075, line: az => { const a = Math.abs(az); return a < 1.2 ? 0.57 : lerp(0.57, 0.36, _sm((a - 1.2) / 1.9)); } } };
// outline of a hair region as seen with the head turned by psi (yaw) and phi (pitch). spike(a): extra height along the top silhouette (a = angle, pi/2 = top)
function capPath(c, rx, ry, psi, phi, line, th, spike) { const N = 30, pts = [], cph = Math.cos(phi), sph = Math.sin(phi);
  for (let i = 0; i <= N; i++) { const b = -MPI / 2 + i / N * MPI; let az = b - psi; az = Math.atan2(Math.sin(az), Math.cos(az)); const y = clamp(line(az), -0.98, 0.985), q = Math.sqrt(1 - y * y); pts.push([q * Math.sin(b), clamp(y * cph - q * Math.cos(b) * sph, -0.99, 0.995)]); }
  c.beginPath(); pts.forEach((p, i) => { if (i) c.lineTo(p[0] * rx, -p[1] * ry); else c.moveTo(p[0] * rx, -p[1] * ry); });
  const a1 = Math.atan2(pts[N][1], pts[N][0]); let a0 = Math.atan2(pts[0][1], pts[0][0]); if (a0 < a1) a0 += MPI * 2; const n = 56;
  for (let i = 0; i <= n * 2; i++) { const a = a1 + (a0 - a1) * i / (n * 2); const e = Math.min(1, Math.min(a - a1, a0 - a) / 0.3), k = 1 + th * e * (2 - e) + (spike ? spike(a) * e : 0); c.lineTo(Math.cos(a) * rx * k, -Math.sin(a) * ry * k); }
  c.closePath(); }
// sphere direction (az round the head, el up) -> screen offset in head radii, plus depth z (> 0 = on the visible side)
function headDir(az, el, psi, phi) { const b = az + psi, ce = Math.cos(el); const x = ce * Math.sin(b), z1 = ce * Math.cos(b), y = Math.sin(el); return { x, y: y * Math.cos(phi) - z1 * Math.sin(phi), z: z1 * Math.cos(phi) + y * Math.sin(phi) }; }

// ------------------------------------------------------------------ costumes (the body is the costume)
// fit: { col, shape: 'capsule' | 'dress' | 'broad', w (width x), bot (colour of the lower band: trousers / shorts), botH, split (trouser line), belt, rib, dots, stripes,
//        neck: 'v' | 'round' | 'polo' | 'sando' | 'barong' | 'high' | 'coat', trim, skin, buttons, pocket, shawl: {col, hem}, towel: {col, stripe}, brooch }
const OUTFITS = { tee: { col: '#e2573a', bot: '#27324d', neck: 'round', trim: '#f3e9d2', pocket: 1 }, duster: { col: '#7fb39f', neck: 'round', trim: '#f3ead8', dots: '#c8456b', shape: 'dress' }, coat: { col: '#f4f2ec', bot: '#2c3440', neck: 'coat' },
  polo: { col: '#3f7fb5', bot: '#4a3526', trim: '#f3e9d2', neck: 'polo', buttons: 2 }, plain: { col: '#8c8f96', bot: '#2b2b33' } };
function bodyPath(c, wt, wb, yt, yb, shape) { c.beginPath(); const L = yb - yt;
  if (shape === 'dress') { c.moveTo(-wt, yt + wt); c.arc(0, yt + wt, wt, MPI, 0); c.bezierCurveTo(wt, yt + L * 0.52, wb, yb - L * 0.34, wb, yb - wb * 0.26); c.quadraticCurveTo(wb, yb, wb * 0.72, yb); c.quadraticCurveTo(0, yb + L * 0.035, -wb * 0.72, yb); c.quadraticCurveTo(-wb, yb, -wb, yb - wb * 0.26); c.bezierCurveTo(-wb, yb - L * 0.34, -wt, yt + L * 0.52, -wt, yt + wt); }
  else { c.moveTo(-wt, yt + wt); c.arc(0, yt + wt, wt, MPI, 0); c.bezierCurveTo(wt, yt + L * 0.55, wb, yb - wb * 1.5, wb, yb - wb * 0.8); c.bezierCurveTo(wb, yb - wb * 0.26, wb * 0.58, yb, 0, yb); c.bezierCurveTo(-wb * 0.58, yb, -wb, yb - wb * 0.26, -wb, yb - wb * 0.8); c.bezierCurveTo(-wb, yb - wb * 1.5, -wt, yt + L * 0.55, -wt, yt + wt); }
  c.closePath(); }
function costume(c, fit, B) { const { wt, wb, yt, yb, OW } = B, L = yb - yt, ink = a => `rgba(28,18,14,${a})`, skin = fit.skin || SKINC; c.lineCap = 'round'; c.lineJoin = 'round';
  if (fit.rib) { c.strokeStyle = ink(0.1); c.lineWidth = Math.max(1, wt * 0.03); for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(i * wt * 0.17, yt); c.lineTo(i * wb * 0.17, yb); c.stroke(); } }
  if (fit.stripes) { c.fillStyle = fit.stripes; for (let y = yt + L * 0.2; y < yb; y += L * 0.16) c.fillRect(-wb * 1.4, y, wb * 2.8, L * 0.065); }
  if (fit.dots) { const r = rng(B.seed * 7 + 3); for (let i = 0; i < 34; i++) { const x = (r() - 0.5) * 2.3 * wb, y = yt + r() * L, k = r(); c.fillStyle = k > 0.3 ? fit.dots : (fit.dots2 || '#f6efdf'); c.beginPath(); c.arc(x, y, L * (0.018 + k * 0.012), 0, 7); c.fill(); } }
  if (fit.bot) { const by = yb - L * (fit.botH || 0.2); c.fillStyle = fit.bot; c.fillRect(-wb * 1.4, by, wb * 2.8, L); c.strokeStyle = ink(0.8); c.lineWidth = OW * 0.55; c.beginPath(); c.moveTo(-wb * 1.4, by); c.quadraticCurveTo(0, by + L * 0.02, wb * 1.4, by); c.stroke();
    if (fit.split !== 0) { c.beginPath(); c.moveTo(0, yb + 2); c.lineTo(0, yb - L * 0.075); c.stroke(); }
    if (fit.belt) { c.fillStyle = fit.belt; c.fillRect(-wb * 1.4, by - L * 0.012, wb * 2.8, L * 0.05); c.beginPath(); c.moveTo(-wb * 1.4, by + L * 0.04); c.lineTo(wb * 1.4, by + L * 0.04); c.stroke(); } }
  if (fit.hem) { c.strokeStyle = fit.hem; c.lineWidth = L * 0.035; c.beginPath(); c.moveTo(-wb * 1.3, yb - L * 0.06); c.quadraticCurveTo(0, yb - L * 0.03, wb * 1.3, yb - L * 0.06); c.stroke(); }
  if (fit.sash) { const by = yt + L * (fit.sashY || 0.5); c.fillStyle = fit.sash; c.fillRect(-wb * 1.4, by, wb * 2.8, L * 0.05); c.strokeStyle = ink(0.75); c.lineWidth = OW * 0.45; c.beginPath(); c.moveTo(-wb * 1.4, by); c.lineTo(wb * 1.4, by); c.moveTo(-wb * 1.4, by + L * 0.05); c.lineTo(wb * 1.4, by + L * 0.05); c.stroke(); }
  if (!B.front) return;
  c.save(); c.translate(B.sx, 0); c.scale(B.cs, 1); const thin = () => { c.strokeStyle = ink(0.82); c.lineWidth = OW * 0.55; };
  if (fit.neck === 'v') { c.fillStyle = skin; c.beginPath(); c.moveTo(-wt * 0.56, yt - 2); c.lineTo(0, yt + L * 0.37); c.lineTo(wt * 0.56, yt - 2); c.closePath(); c.fill(); if (fit.trim) { c.strokeStyle = fit.trim; c.lineWidth = OW * 1.5; c.beginPath(); c.moveTo(-wt * 0.6, yt + L * 0.01); c.lineTo(0, yt + L * 0.4); c.lineTo(wt * 0.6, yt + L * 0.01); c.stroke(); }
    thin(); c.beginPath(); c.moveTo(-wt * 0.56, yt - 2); c.lineTo(0, yt + L * 0.37); c.lineTo(wt * 0.56, yt - 2); c.stroke(); }
  if (fit.neck === 'round') { c.strokeStyle = fit.trim || ink(0.5); c.lineWidth = L * 0.045; c.beginPath(); c.ellipse(0, yt + L * 0.085, wt * 0.6, L * 0.115, 0, 0.04 * MPI, 0.96 * MPI); c.stroke(); thin(); c.lineWidth = OW * 0.4; c.beginPath(); c.ellipse(0, yt + L * 0.085, wt * 0.74, L * 0.15, 0, 0.1 * MPI, 0.9 * MPI); c.stroke(); }
  if (fit.neck === 'sando') { c.fillStyle = skin; thin(); for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * wt * 1.04, yt + L * 0.2, wt * 0.4, L * 0.25, 0, 0, 7); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(0, yt + L * 0.1, wt * 0.4, L * 0.19, 0, 0, 7); c.fill(); c.stroke(); }
  if (fit.neck === 'polo' || fit.neck === 'barong') { const cd = fit.neck === 'barong' ? 0.3 : 0.27; thin(); c.beginPath(); c.moveTo(0, yt + L * cd); c.lineTo(0, yt + L * (fit.placket || 0.62)); c.stroke();
    if (fit.neck === 'barong') { c.strokeStyle = fit.emb || '#c2a356'; c.lineWidth = Math.max(1, wt * 0.035); for (const s of [-1, 1]) for (const k of [0.2, 0.36]) { c.beginPath(); for (let i = 0; i <= 14; i++) { const u = i / 14, x = s * wt * (k + 0.05 * Math.sin(u * MPI * 7)), y = yt + L * (0.3 + 0.48 * u); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); } }
    c.fillStyle = skin; c.beginPath(); c.moveTo(-wt * 0.3, yt - 2); c.lineTo(0, yt + L * cd); c.lineTo(wt * 0.3, yt - 2); c.closePath(); c.fill(); c.fillStyle = fit.trim || fit.col; thin();
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, yt + L * cd); c.lineTo(s * wt * 0.66, yt + L * (cd - 0.09)); c.lineTo(s * wt * 0.5, yt - 2); c.lineTo(s * wt * 0.28, yt - 2); c.closePath(); c.fill(); c.stroke(); } }
  if (fit.neck === 'high') { thin(); c.strokeStyle = fit.trim || '#aeb6c8'; c.lineWidth = OW * 0.6; c.beginPath(); c.moveTo(0, yt + L * 0.1); c.lineTo(0, yb - L * 0.02); c.stroke(); c.fillStyle = fit.col2 || fit.col; thin(); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, yt + L * 0.2); c.lineTo(s * wt * 0.52, yt + L * 0.13); c.lineTo(s * wt * 0.56, yt - 2); c.lineTo(0, yt - 2); c.closePath(); c.fill(); c.strokeStyle = fit.trim || '#aeb6c8'; c.lineWidth = OW * 0.5; c.stroke(); }
    c.strokeStyle = fit.trim || '#aeb6c8'; c.lineWidth = OW * 0.7; for (const k of [0.34, 0.46, 0.58]) { c.beginPath(); c.moveTo(-wt * 0.3, yt + L * k); c.lineTo(wt * 0.3, yt + L * k); c.stroke(); c.fillStyle = fit.trim || '#aeb6c8'; c.beginPath(); c.arc(0, yt + L * k, OW * 0.75, 0, 7); c.fill(); } }
  if (fit.neck === 'coat') { thin(); c.fillStyle = '#3a6ea8'; c.beginPath(); c.moveTo(-wt * 0.14, yt); c.lineTo(wt * 0.14, yt); c.lineTo(wt * 0.08, yt + L * 0.3); c.lineTo(0, yt + L * 0.35); c.lineTo(-wt * 0.08, yt + L * 0.3); c.closePath(); c.fill(); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * wt * 0.7, yt); c.lineTo(0, yt + L * 0.38); c.stroke(); } c.beginPath(); c.moveTo(0, yt + L * 0.38); c.lineTo(0, yb); c.stroke(); }
  if (fit.neck === 'trench') { thin(); c.fillStyle = fit.inner || '#2a2422'; c.beginPath(); c.moveTo(-wt * 0.2, yt - 2); c.lineTo(wt * 0.2, yt - 2); c.lineTo(0, yt + L * 0.24); c.closePath(); c.fill();
    c.fillStyle = fit.lapel || fit.col; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * wt * 0.18, yt - 2); c.lineTo(s * wt * 0.84, yt + L * 0.02); c.lineTo(s * wt * 0.52, yt + L * 0.19); c.lineTo(s * wt * 0.64, yt + L * 0.23); c.lineTo(0, yt + L * 0.36); c.closePath(); c.fill(); c.stroke(); }
    c.beginPath(); c.moveTo(wt * 0.05, yt + L * 0.36); c.lineTo(wb * 0.12, yb); c.stroke(); c.fillStyle = fit.btn || '#2a2422'; for (const s of [-1, 1]) for (const k of [0.42, 0.62, 0.74]) { c.beginPath(); c.arc(s * wt * 0.3 + wt * 0.05, yt + L * k, Math.max(1.5, L * 0.017), 0, 7); c.fill(); }
    if (fit.sash) { const by = yt + L * (fit.sashY || 0.5); c.fillStyle = fit.buckle || '#d9b44a'; c.beginPath(); c.roundRect(-wt * 0.16 + wt * 0.05, by - L * 0.008, wt * 0.32, L * 0.066, L * 0.012); c.fill(); c.stroke(); } }
  if (fit.pack) { c.fillStyle = fit.pack; thin(); for (const s of [-1, 1]) { c.beginPath(); c.roundRect(s * wt * 0.56 - wt * 0.11, yt - 2, wt * 0.22, L * 0.5, wt * 0.08); c.fill(); c.stroke(); } }
  if (fit.buttons) { c.fillStyle = fit.btn || '#f4efe2'; thin(); c.lineWidth = OW * 0.4; const y0 = fit.btnY || 0.36; for (let i = 0; i < fit.buttons; i++) { c.beginPath(); c.arc(0, yt + L * (y0 + i * 0.12), Math.max(1.5, L * 0.024), 0, 7); c.fill(); c.stroke(); } }
  if (fit.pocket) { thin(); c.lineWidth = OW * 0.45; c.beginPath(); c.roundRect(wt * 0.2, yt + L * 0.4, wt * 0.5, L * 0.13, L * 0.02); c.stroke(); }
  // school lanyard: two straps from the collar to an ID card on the chest
  if (fit.lanyard) { const yc = yt + L * (fit.cardY || 0.5); c.strokeStyle = fit.lanyard; c.lineWidth = Math.max(2, wt * 0.09); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * wt * 0.42, yt - 2); c.quadraticCurveTo(s * wt * 0.3, yt + L * 0.3, s * wt * 0.05, yc - L * 0.02); c.stroke(); }
    thin(); c.lineWidth = OW * 0.35; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * wt * 0.42 + wt * 0.05, yt - 2); c.quadraticCurveTo(s * wt * 0.3 + wt * 0.04, yt + L * 0.3, s * wt * 0.05 + wt * 0.03, yc - L * 0.02); c.stroke(); }
    const cw = wt * 0.42, ch = L * 0.21; c.fillStyle = '#fbfbf7'; thin(); c.lineWidth = OW * 0.45; c.beginPath(); c.roundRect(-cw / 2, yc, cw, ch, L * 0.012); c.fill(); c.stroke(); c.fillStyle = fit.lanyard; c.fillRect(-cw / 2 + 1, yc + 1, cw - 2, ch * 0.24); c.fillStyle = 'rgba(60,70,90,0.55)'; c.fillRect(-cw * 0.32, yc + ch * 0.38, cw * 0.24, ch * 0.34); c.fillRect(cw * 0.0, yc + ch * 0.42, cw * 0.3, ch * 0.07); c.fillRect(cw * 0.0, yc + ch * 0.6, cw * 0.22, ch * 0.07); }
  if (fit.patch) { c.fillStyle = fit.patch; thin(); c.lineWidth = OW * 0.4; c.beginPath(); c.roundRect(-wt * 0.72, yt + L * 0.52, wt * 0.42, L * 0.11, L * 0.015); c.fill(); c.stroke(); }
  if (fit.brooch) { c.fillStyle = fit.brooch; thin(); c.lineWidth = OW * 0.4; c.beginPath(); c.arc(0, yt + L * 0.23, Math.max(2, L * 0.035), 0, 7); c.fill(); c.stroke(); }
  c.restore(); }
// things worn over the body, with their own outline
function overBody(c, fit, B) { const { wt, wb, yt, yb, OW } = B, L = yb - yt;
  if (fit.pack && B.bz < 0.3) { const k = Math.abs(Math.cos(B.psi)), sd = Math.sin(B.psi), hw = wt * (0.92 * k + 0.42 * (1 - k)), x0 = -sd * wt * (0.3 + 0.75 * (1 - k)), y0 = yt + L * 0.06, y1 = yt + L * 0.74;
    const path = () => { c.beginPath(); c.roundRect(x0 - hw, y0, hw * 2, y1 - y0, hw * 0.3); }; path(); c.fillStyle = fit.pack; c.fill(); c.save(); path(); c.clip(); c.fillStyle = 'rgba(255,255,255,0.16)'; c.fillRect(x0 - hw, y0, hw * 0.5, y1 - y0); c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(x0 - hw, y0 + (y1 - y0) * 0.6, hw * 2, 3 + OW * 0.5); c.restore();
    path(); c.strokeStyle = OUTC; c.lineWidth = OW * 0.9; c.stroke(); c.fillStyle = fit.packTrim || '#d9b44a'; c.beginPath(); c.roundRect(x0 - hw * 0.14, y0 + (y1 - y0) * 0.6, hw * 0.28, (y1 - y0) * 0.14, 2); c.fill(); c.lineWidth = OW * 0.4; c.stroke(); }
  if (fit.shawl) { const sh = fit.shawl, w = wt * 1.16; const path = () => { c.beginPath(); c.moveTo(-w, yt + L * 0.3); c.bezierCurveTo(-w * 1.02, yt + L * 0.02, -wt * 0.5, yt - L * 0.03, 0, yt - L * 0.03); c.bezierCurveTo(wt * 0.5, yt - L * 0.03, w * 1.02, yt + L * 0.02, w, yt + L * 0.3);
      const n = 7; for (let i = 1; i <= n; i++) { const u = i / n, x = lerp(w, 0, u), y = yt + L * (0.3 + 0.27 * u); c.quadraticCurveTo(lerp(w, 0, u - 0.5 / n) + L * 0.012, yt + L * (0.3 + 0.27 * (u - 0.5 / n)) + L * 0.045, x, y); }
      for (let i = 1; i <= n; i++) { const u = i / n, x = lerp(0, -w, u), y = yt + L * (0.57 - 0.27 * u); c.quadraticCurveTo(lerp(0, -w, u - 0.5 / n) - L * 0.012, yt + L * (0.57 - 0.27 * (u - 0.5 / n)) + L * 0.045, x, y); } c.closePath(); };
    path(); c.fillStyle = sh.col; c.fill(); c.save(); path(); c.clip(); c.strokeStyle = sh.line || 'rgba(120,96,70,0.35)'; c.lineWidth = Math.max(1, L * 0.012); for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(i * w * 0.2 - w * 0.5, yt - L * 0.05); c.lineTo(i * w * 0.2 + w * 0.3, yt + L * 0.65); c.stroke(); c.beginPath(); c.moveTo(i * w * 0.2 + w * 0.5, yt - L * 0.05); c.lineTo(i * w * 0.2 - w * 0.3, yt + L * 0.65); c.stroke(); }
    const g = c.createLinearGradient(-w, 0, w, 0); g.addColorStop(B.lit < 0 ? 0 : 1, 'rgba(40,34,60,0)'); g.addColorStop(0.5, 'rgba(40,34,60,0)'); g.addColorStop(B.lit < 0 ? 1 : 0, 'rgba(40,34,60,0.22)'); c.fillStyle = g; c.fillRect(-w * 1.2, yt - L * 0.1, w * 2.4, L); c.restore();
    path(); c.strokeStyle = OUTC; c.lineWidth = OW * 0.9; c.stroke(); if (B.front) { c.fillStyle = sh.pin || '#b9892f'; c.beginPath(); c.arc(B.sx * 0.8, yt + L * 0.4, Math.max(2, L * 0.032), 0, 7); c.fill(); c.lineWidth = OW * 0.45; c.stroke(); } }
  if (fit.towel && B.bz > -0.25) { const tw = fit.towel, side = tw.side || 1, x0 = (side * 0.6 * B.cs + Math.sin(B.psi) * 0.75) * wt, hw = wt * 0.3 * Math.max(0.45, B.cs), y0 = yt - L * 0.02, y1 = yt + L * 0.56;
    const path = () => { c.beginPath(); c.moveTo(x0 - hw, y0); c.lineTo(x0 + hw, y0); c.lineTo(x0 + hw * 1.08, y1); c.quadraticCurveTo(x0, y1 + L * 0.03, x0 - hw * 1.08, y1); c.closePath(); };
    path(); c.fillStyle = tw.col; c.fill(); c.save(); path(); c.clip(); c.fillStyle = tw.stripe || '#c9473a'; for (const k of [0.4, 0.46]) c.fillRect(x0 - hw * 1.3, yt + L * k, hw * 2.6, L * 0.03); c.restore(); path(); c.strokeStyle = OUTC; c.lineWidth = OW * 0.8; c.stroke(); } }

// ------------------------------------------------------------------ the figure
// direction of the strongest light at a point, on the screen: [x, y (down), strength 0..1]
function keyLight2D(cm, env, p) { const lum = c => (c[0] + c[1] + c[2]) / 3; let L = V.mul(V.norm(env.sunDir || [0.4, 0.8, 0.3]), lum(env.sunCol || [1, 1, 1]) * 0.5);
  for (const l of (env.lights || [])) { const d = V.sub(l.p, p), dl = V.len(d); let att = clamp(1 - dl / l.r, 0, 1); att = att * att / (1 + dl * dl * 0.35); L = V.add(L, V.mul(V.norm(d), lum(l.c) * l.i * att * 0.6)); }
  const x = V.dot(L, cm.right), y = -V.dot(L, cm.up), n = Math.hypot(x, y), tot = V.len(L) || 1; if (n < 1e-5) return [-0.5, -0.86, 0.4]; return [x / n, y / n, 0.4 + 0.6 * Math.min(1, n / tot * 1.25)]; }
// o (the character): { face (name or object), hair: { style, col, bun: { az, el, r, pin }, puffs: [{ az, el, r, fluff }], hat: { type: 'brim' | 'cap', col, band, ... } } or an old style name, outfit (name or object),
//                      feat: face extras { brows (always drawn), browW, browL, browUp, browCol, stache, glasses, stubble, wr, blush, glint, eyeS }, skin, seed, lag: [x, y, z] world offset the hair / hat trails by, layers: 2 }
// J: joints from stickman({ flat2d: 1 }).  Queued; painted by flush2D just before the scene is rendered.
function stick2D(o, J, cam) { Q2D.push({ o, J, cam, g: SPR_GROUP }); }
// crowd members share one layer per group: paint each group far to near so nearer people overlap farther ones
function flush2D(cam, env) { const e = Object.assign({}, ENV2, env), d = q => { const c = (q.cam || cam).eye, h = q.J.head; return (h[0] - c[0]) ** 2 + (h[1] - c[1]) ** 2 + (h[2] - c[2]) ** 2; };
  const solo = Q2D.filter(q => !q.g), grp = Q2D.filter(q => q.g).sort((a, b) => d(b) - d(a));
  for (const q of solo) paintStick(q.o, q.J, q.cam || cam, e); for (const q of grp) { SPR_GROUP = q.g; try { paintStick(q.o, q.J, q.cam || cam, e); } finally { SPR_GROUP = null; const g = SPR_GROUPS[q.g];   // a shared layer: drop whatever clip / transform the painter left behind before the next person
      if (g) { const c = g.c; for (let i = 0; i < 64; i++) c.restore(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.filter = 'none'; c.lineCap = 'round'; c.lineJoin = 'round'; } } } Q2D.length = 0; }
{ const _rs = renderScene; renderScene = function (cam, env, time) { flush2D(cam, env || {}); _rs(cam, env, time); }; }
function paintStick(o, J, cam, env) { const cm = camMats(cam), Vm = cm.VP, K = (H / 2) / Math.tan(cm.fovy / 2);
  const pr = p => { const x = Vm[0] * p[0] + Vm[4] * p[1] + Vm[8] * p[2] + Vm[12], y = Vm[1] * p[0] + Vm[5] * p[1] + Vm[9] * p[2] + Vm[13], w = Vm[3] * p[0] + Vm[7] * p[1] + Vm[11] * p[2] + Vm[15]; return [(x / w * 0.5 + 0.5) * W, (1 - (y / w * 0.5 + 0.5)) * H, w]; };
  const hip = pr(J.hip), neck = pr(J.neck), hc = pr(J.head); if (hip[2] < 0.12 || neck[2] < 0.12 || hc[2] < 0.12) return;
  { const mx = Math.max(hip[0], neck[0], hc[0]), nx = Math.min(hip[0], neck[0], hc[0]), my = Math.max(hip[1], neck[1], hc[1]), ny = Math.min(hip[1], neck[1], hc[1]), pad = 0.9 * K / hc[2]; if (mx < -pad || nx > W + pad || my < -pad || ny > H + pad) return; }   // off screen: no sprite layer used
  const s0 = o.s || 1, D = J.dim || { HD: SK.HD * s0, HDH: SK.HDH * s0, TH: SK.TH * s0, TW: SK.TW * s0, s: s0, sq: 1 }, seed = o.seed || 1, sq = D.sq || 1;
  const fit = (typeof o.outfit === 'object' ? o.outfit : OUTFITS[o.outfit || 'tee']) || OUTFITS.plain, skin = o.skin || SKINC;
  const hs = typeof o.hair === 'string' ? { style: o.hair, col: o.hairCol || 'black', bun: o.bun ? { az: MPI, el: 1.25, r: 0.27 } : null } : (o.hair || null);
  const wT = (hip[2] + neck[2]) / 2, ppm = K / wT, ppmH = K / hc[2], OW = Math.max(2.2, 0.04 * D.HD * ppm), LW = Math.max(2.2, 0.037 * D.HD * ppm);
  const split = o.layers === 2 || Math.abs(wT - hc[2]) > 0.3, zB = Math.max(0.1, wT - 0.1), zH = Math.max(0.1, hc[2] - D.HD * 0.5);
  const cB = sprLayer(V.lerp(J.hip, J.neck, 0.6), split ? zB : Math.min(zB, Math.max(0.1, hc[2] - 0.1))); if (!cB) return; const cH = split ? sprLayer(J.head, zH) : cB; if (!cH) return;
  const KL = keyLight2D(cm, env, J.neck), shd = a => `rgba(64,58,84,${a})`;
  // ---------------- limbs: one smooth curve each
  const curve = (c, L) => { const a = pr(L.a), q = pr(L.c || L.j), t = pr(L.t); c.strokeStyle = LIMBC; c.lineWidth = LW; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); if (L.c) c.quadraticCurveTo(q[0], q[1], t[0], t[1]); else { c.lineTo(q[0], q[1]); c.lineTo(t[0], t[1]); } c.stroke(); return { a, t }; };
  // cloth over a limb (sleeves, socks): a thick coloured band along part of the same curve, outlined
  const _lp = (L, u) => { const a = pr(L.a), q = pr(L.c || L.j), t = pr(L.t); if (L.c) { const v = 1 - u; return [v * v * a[0] + 2 * v * u * q[0] + u * u * t[0], v * v * a[1] + 2 * v * u * q[1] + u * u * t[1]]; } const s2 = u < 0.5 ? u * 2 : u * 2 - 1, A = u < 0.5 ? a : q, B2 = u < 0.5 ? q : t; return [A[0] + (B2[0] - A[0]) * s2, A[1] + (B2[1] - A[1]) * s2]; };
  const cover = (c, L, u0, u1, col, w, cuff) => { const pts = []; for (let i = 0; i <= 12; i++) pts.push(_lp(L, u0 + (u1 - u0) * i / 12)); const path = () => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (const p of pts) c.lineTo(p[0], p[1]); };
    c.lineCap = 'round'; c.lineJoin = 'round'; path(); c.strokeStyle = OUTC; c.lineWidth = w + OW * 1.1; c.stroke(); path(); c.strokeStyle = col; c.lineWidth = w; c.stroke();
    if (cuff) { const p = pts[pts.length - 1], q2 = pts[pts.length - 3]; c.beginPath(); c.moveTo(q2[0], q2[1]); c.lineTo(p[0], p[1]); c.strokeStyle = cuff; c.lineWidth = w * 0.92; c.stroke(); } };
  for (const L of J.legs) { if (fit.socks) { curve(cB, L); cover(cB, L, fit.socks.u0 === undefined ? 0.45 : fit.socks.u0, 0.98, fit.socks.col, LW * (fit.socks.w || 2.1)); } const q = fit.socks ? { t: pr(L.t) } : curve(cB, L); const fp = pr(V.add(L.t, V.mul(L.f, 0.1))); let dx = fp[0] - q.t[0], dy = fp[1] - q.t[1]; const dl = Math.hypot(dx, dy), len = D.HD * 0.17 * ppm; if (dl < 0.045 * ppm) { dx = L.s * 0.94; dy = 0.34; } else { dx /= dl; dy /= dl; }
    cB.fillStyle = fit.shoes || LIMBC; cB.beginPath(); cB.ellipse(q.t[0] + dx * len * 0.4, q.t[1] + dy * len * 0.4, len * (fit.shoes ? 0.72 : 0.6), LW * (fit.shoes ? 1.25 : 0.85), Math.atan2(dy, dx), 0, 7); cB.fill(); if (fit.shoes) { cB.strokeStyle = OUTC; cB.lineWidth = OW * 0.6; cB.stroke(); if (fit.shoeStripe) { cB.strokeStyle = fit.shoeStripe; cB.lineWidth = Math.max(1.2, LW * 0.45); cB.beginPath(); cB.moveTo(q.t[0] + dx * len * 0.1, q.t[1] + dy * len * 0.1 - LW * 0.3); cB.lineTo(q.t[0] + dx * len * 0.6, q.t[1] + dy * len * 0.6 + LW * 0.3); cB.stroke(); } } }
  const arm = (c, L) => { const q = curve(c, L); if (fit.sleeve) cover(c, L, 0.0, fit.sleeve.len, fit.sleeve.col, LW * (fit.sleeve.w || 2.4), fit.sleeve.cuff); const hr = Math.max(3, 0.06 * D.HD * K / Math.max(0.2, q.t[2])); c.fillStyle = LIMBC; c.beginPath(); c.arc(q.t[0], q.t[1], hr, 0, 7); c.fill();
    if (L.fg) { const d = L.fg === 1 ? [0, -1] : L.fg; c.lineWidth = LW * 0.9; c.beginPath(); c.moveTo(q.t[0], q.t[1]); c.lineTo(q.t[0] + d[0] * hr * 2.6, q.t[1] + d[1] * hr * 2.6); c.stroke(); } };
  const dOf = L => (pr(L.t)[2] + pr(L.c || L.j)[2]) / 2, behind = L => dOf(L) > wT + 0.03, over = L => pr(L.t)[2] < hc[2] - 0.1 && !behind(L);
  for (const L of J.arms) if (behind(L)) arm(cB, L);
  // ---------------- body: a capsule from hip to neck, painted as the costume
  let dx = neck[0] - hip[0], dy = neck[1] - hip[1]; let Lp = Math.hypot(dx, dy); if (Lp < 1e-3) { dx = 0; dy = -1; Lp = 1; } const ux = dx / Lp, uy = dy / Lp; const TWp = D.TW * ppm / Math.sqrt(sq) * (fit.w || 1), Ld = Math.max(Lp, TWp * 1.05), rot = Math.atan2(ux, -uy);
  const bx = V.dot(J.fwd, cm.right), bz = -V.dot(J.fwd, cm.fwd), psiB = Math.atan2(bx, bz), wt = TWp * 0.5 * (fit.top || 1), wb = TWp * 0.5 * (fit.shape === 'dress' ? (fit.flare || 1.34) : fit.shape === 'broad' ? 0.9 : 1.03), yb = Ld * 0.045, yt = -Ld;
  const lxB = KL[0] * Math.cos(rot) + KL[1] * Math.sin(rot);
  const B = { wt, wb, yt, yb, OW, seed, front: bz > 0.12, sx: Math.sin(psiB) * wt * 0.86, cs: Math.max(0.12, Math.cos(psiB)), psi: psiB, bz, lit: lxB };
  cB.save(); cB.translate(hip[0] - ux * (Ld - Lp) * 0.5, hip[1] - uy * (Ld - Lp) * 0.5); cB.rotate(rot);
  bodyPath(cB, wt, wb, yt, yb, fit.shape); cB.fillStyle = fit.col; cB.fill(); cB.save(); bodyPath(cB, wt, wb, yt, yb, fit.shape); cB.clip(); costume(cB, fit, B);
  { const wm = Math.max(wt, wb), g = cB.createLinearGradient(-wm, 0, wm, 0), a = 0.34 * KL[2]; if (lxB < 0) { g.addColorStop(0, 'rgba(255,255,255,0.1)'); g.addColorStop(0.3, shd(0)); g.addColorStop(0.52, shd(0)); g.addColorStop(1, shd(a)); } else { g.addColorStop(0, shd(a)); g.addColorStop(0.48, shd(0)); g.addColorStop(0.7, shd(0)); g.addColorStop(1, 'rgba(255,255,255,0.1)'); }
    cB.fillStyle = g; cB.fillRect(-wm * 1.3, yt - 4, wm * 2.6, yb - yt + 8); const g2 = cB.createLinearGradient(0, yt, 0, yb); g2.addColorStop(0, shd(0.3)); g2.addColorStop(0.24, shd(0)); g2.addColorStop(0.84, shd(0)); g2.addColorStop(1, shd(0.16)); cB.fillStyle = g2; cB.fillRect(-wm * 1.3, yt - 4, wm * 2.6, yb - yt + 8); }
  cB.restore(); cB.strokeStyle = OUTC; cB.save(); cB.translate(OW * 0.16, OW * 0.2); bodyPath(cB, wt, wb, yt, yb, fit.shape); cB.lineWidth = OW * 0.8; cB.stroke(); cB.restore(); bodyPath(cB, wt, wb, yt, yb, fit.shape); cB.lineWidth = OW; cB.stroke();
  overBody(cB, fit, B); cB.restore();
  for (const L of J.arms) if (!behind(L) && !over(L)) arm(cB, L);
  // ---------------- head
  const sqH = 1 + (sq - 1) * 0.55, c = cH, rx = D.HD / 2 * ppmH / Math.sqrt(sqH), ry = D.HDH / 2 * ppmH * sqH, OWh = Math.max(2.2, 0.04 * D.HD * ppmH);
  const upP = pr(V.add(J.head, V.mul(J.hUp, 0.1))); const ax = upP[0] - hc[0], ay = upP[1] - hc[1]; const ang = Math.hypot(ax, ay) > 0.5 ? Math.atan2(ax, -ay) : 0;
  const fx = V.dot(J.hFwd, cm.right), fy = V.dot(J.hFwd, cm.up), fz = -V.dot(J.hFwd, cm.fwd); const lx = fx * Math.cos(ang) - fy * Math.sin(ang), ly = -fx * Math.sin(ang) - fy * Math.cos(ang), psi = Math.atan2(lx, fz), phi = Math.asin(clamp(ly, -1, 1)) * 0.8;
  const klx = KL[0] * Math.cos(ang) + KL[1] * Math.sin(ang), kly = -KL[0] * Math.sin(ang) + KL[1] * Math.cos(ang);
  // secondary motion: hair and hat trail behind a moving head (o.lag = where the head was a moment ago, relative to now, in world space)
  let lgx = 0, lgy = 0; if (o.lag) { const q = pr(V.add(J.head, o.lag)); const ddx = q[0] - hc[0], ddy = q[1] - hc[1]; lgx = clamp((ddx * Math.cos(ang) + ddy * Math.sin(ang)) / rx, -0.5, 0.5); lgy = clamp((-ddx * Math.sin(ang) + ddy * Math.cos(ang)) / rx, -0.5, 0.5); }
  const hcol = hs ? (HAIRS[hs.col] || HAIRS.black) : null, hd = hs && hs.style ? HAIRDEF[hs.style] : null, hat = hs && hs.hat;
  c.save(); c.translate(hc[0], hc[1]); c.rotate(ang); c.lineCap = 'round'; c.lineJoin = 'round';
  const lagT = k => { c.translate(lgx * rx * k, lgy * rx * k * 0.8); c.rotate(-lgx * k * 0.5); };
  // buns and tufts: little hair balls that sit on the head sphere (behind the skull when they are on the far side)
  const puffs = hs ? [].concat(hs.bun ? [hs.bun] : [], hs.puffs || []) : [];
  const puff = b => { const d = headDir(b.az, b.el, psi, phi), R = 1.0 + (b.r || 0.27) * 0.42, bx2 = d.x * rx * R + lgx * rx * 0.3, by2 = -d.y * ry * R + lgy * rx * 0.25, br = (b.r || 0.27) * rx, am = b.fluff || 0.03;
    if (b.pin) { c.strokeStyle = OUTC; c.lineWidth = OWh * 1.5; c.beginPath(); c.moveTo(bx2 - br * 1.5, by2 + br * 0.75); c.lineTo(bx2 + br * 1.5, by2 - br * 0.75); c.stroke(); c.strokeStyle = b.pin; c.lineWidth = OWh * 0.7; c.stroke(); }
    blobPath(c, bx2, by2, br, seed + 3 + b.az, am); c.fillStyle = hcol.base; c.fill(); c.strokeStyle = hcol.hi; c.lineWidth = Math.max(1.2, rx * 0.03); c.beginPath(); c.arc(bx2, by2, br * 0.55, 0.9 * MPI, 1.7 * MPI); c.stroke(); blobPath(c, bx2, by2, br, seed + 3 + b.az, am); c.strokeStyle = OUTC; c.lineWidth = OWh; c.stroke(); };
  const puffZ = b => headDir(b.az, b.el, psi, phi).z;
  // long hair hanging behind the head and shoulders
  const curtain = () => { const w = rx * (hd.cW || 1.0), yl = ry * (hd.cL || 1.72), sw = lgx * rx * 1.5 + Math.sin(psi) * rx * -0.12; const path = () => { c.beginPath(); c.moveTo(-w, -ry * 0.2); c.bezierCurveTo(-w * 1.12, ry * 0.9, -w * 1.02 + sw * 0.5, yl * 0.8, -w * 0.72 + sw, yl); c.quadraticCurveTo(-w * 0.36 + sw, yl * 0.94, sw, yl * 1.02); c.quadraticCurveTo(w * 0.36 + sw, yl * 0.94, w * 0.72 + sw, yl); c.bezierCurveTo(w * 1.02 + sw * 0.5, yl * 0.8, w * 1.12, ry * 0.9, w, -ry * 0.2); c.closePath(); };
    path(); c.fillStyle = hcol.base; c.fill(); c.save(); path(); c.clip(); c.strokeStyle = hcol.hi; c.lineWidth = Math.max(1.2, rx * 0.035); for (const k of [-0.62, -0.2, 0.3, 0.7]) { c.beginPath(); c.moveTo(k * w, ry * 0.3); c.quadraticCurveTo(k * w * 1.05 + sw * 0.5, yl * 0.6, k * w * 0.8 + sw, yl * 0.98); c.stroke(); } c.restore(); path(); c.strokeStyle = OUTC; c.lineWidth = OWh; c.stroke(); };
  if (hd && hd.curtain && fz > -0.15) curtain();
  for (const b of puffs) if (puffZ(b) < 0.12) puff(b);
  // skull
  headPath(c, rx, ry, seed); c.fillStyle = skin; c.fill(); c.save(); headPath(c, rx, ry, seed); c.clip();
  { const g = c.createRadialGradient(klx * rx * 0.5, kly * ry * 0.5, rx * 0.52, klx * rx * 0.2, kly * ry * 0.2, rx * 1.42); g.addColorStop(0, shd(0)); g.addColorStop(0.5, shd(0.1 * KL[2])); g.addColorStop(1, shd(0.5 * KL[2])); c.fillStyle = g; c.fillRect(-rx * 1.2, -ry * 1.2, rx * 2.4, ry * 2.4); }
  // soft shadow under hair or hat
  if (hat && hat.type === 'brim') { c.save(); c.filter = `blur(${Math.max(2, rx * 0.1)}px)`; c.fillStyle = shd(0.42); c.beginPath(); c.ellipse(-klx * rx * 0.1, -ry * 0.5, rx * 1.3, rx * 0.34, 0, 0, 7); c.fill(); c.restore(); }
  else if (hd || (hat && hat.type === 'cap')) { const ln = hat ? HAIRDEF.cap.line : hd.line; c.save(); c.filter = `blur(${Math.max(1.5, rx * 0.06)}px)`; c.translate(-klx * rx * 0.05, rx * (hat ? 0.14 : 0.08)); capPath(c, rx, ry, psi, phi, ln, 0.05); c.fillStyle = shd(hat ? 0.4 : 0.26); c.fill(); c.restore(); }
  if (hd && hd.fade && hcol) { c.save(); capPath(c, rx, ry, psi, phi, hd.fade, 0.02); c.clip(); c.fillStyle = hcol.base; c.globalAlpha = 0.16; c.fillRect(-rx * 1.2, -ry * 1.2, rx * 2.4, ry * 2.4); c.globalAlpha = 0.3; c.strokeStyle = hcol.base; c.lineWidth = Math.max(1, rx * 0.014); for (let i = -22; i <= 22; i++) { c.beginPath(); c.moveTo(i * rx * 0.05, -ry); c.lineTo(i * rx * 0.05 - rx * 0.04, ry); c.stroke(); } c.restore(); }
  if (fz > -0.25) faceDraw(c, rx, ry, o.face || 'neutral', psi, phi, Object.assign({ seed }, o.feat));
  c.restore(); c.strokeStyle = OUTC; c.save(); c.translate(OWh * 0.16, OWh * 0.2); headPath(c, rx, ry, seed); c.lineWidth = OWh * 0.8; c.stroke(); c.restore(); headPath(c, rx, ry, seed); c.lineWidth = OWh; c.stroke();
  // hair
  if (hd && hcol) { c.save(); lagT(0.22); let spike = null;
    if (hd.spikes) { const aC = MPI / 2 - 0.55 * Math.sin(psi) - lgx * 0.5, wd = 0.8; spike = a => { const d = (a - aC) / wd; if (Math.abs(d) >= 1) return 0; const t = (d * 3 + 50.5) % 1, tooth = t < 0.3 ? t / 0.3 : 1 - (t - 0.3) / 0.7, i = Math.floor(d * 3 + 50.5); return (0.075 + 0.06 * (((i * 37 + seed * 11) % 7) / 6)) * Math.pow(tooth, 1.3) * (1 - d * d * 0.8) * (1 + 0.6 * Math.abs(lgy)); }; }
    const path = () => capPath(c, rx, ry, psi, phi, hd.line, hd.th || 0.05, spike); path(); c.fillStyle = hcol.base; c.fill(); c.save(); path(); c.clip(); c.strokeStyle = hcol.hi; c.lineWidth = Math.max(1.3, rx * 0.036);
    const shx = Math.sin(psi) * 0.5; for (const [x0, y0, x1, y1, k] of [[-0.6, -0.86, -0.42, -0.58, 0.1], [-0.2, -1.02, -0.02, -0.66, 0.14], [0.24, -1.0, 0.4, -0.64, 0.1], [0.62, -0.84, 0.7, -0.58, 0.05]]) { c.beginPath(); c.moveTo((x0 + shx * 0.6) * rx, y0 * ry); c.quadraticCurveTo(((x0 + x1) / 2 + k + shx * 0.8) * rx, (y0 + y1) / 2 * ry, (x1 + shx) * rx, y1 * ry); c.stroke(); }
    if (hd.curtain) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * rx * 0.5, -ry * 0.9); c.quadraticCurveTo(s * rx * 0.98, -ry * 0.3, s * rx * 0.9, ry * 0.8); c.stroke(); }
    c.restore(); path(); c.strokeStyle = OUTC; c.lineWidth = OWh; c.stroke();
    if (hd.partAt !== undefined) { const b = hd.partAt + psi; if (Math.cos(b) > 0.1) { const y0 = hd.line(hd.partAt), q = Math.sqrt(1 - y0 * y0); c.lineWidth = OWh * 0.6; c.beginPath(); c.moveTo(q * Math.sin(b) * rx, -y0 * ry); c.quadraticCurveTo(Math.sin(b) * rx * 0.62, -ry * 0.86, Math.sin(b) * rx * 0.34, -ry * 1.0); c.stroke(); } }
    c.restore(); }
  if (hd && hd.curtain && fz <= -0.15) curtain();
  // hat
  // a fluffy fur hat: a puffy dome pulled down to the brows, scalloped edge, fur strokes
  if (hat && hat.type === 'fur') { c.save(); lagT(0.3); const ln = az => HAIRDEF.cap.line(az) - 0.1 - 0.12 * Math.min(1, Math.abs(az) / 2.2), sp = a => 0.03 * Math.abs(Math.sin(a * 11)), path = () => capPath(c, rx * 1.1, ry * 1.07, psi, phi, ln, 0.2, sp);
    path(); c.fillStyle = hat.col; c.fill(); c.save(); path(); c.clip(); const r = rng(17); c.lineWidth = Math.max(1, rx * 0.022);
    for (let i = 0; i < 70; i++) { const x = (r() - 0.5) * rx * 2.5, y = -ry * (0.15 + r() * 1.15); c.strokeStyle = r() < 0.55 ? (hat.fur || 'rgba(140,128,118,0.3)') : 'rgba(255,255,255,0.55)'; c.beginPath(); c.arc(x, y, rx * (0.05 + r() * 0.07), r() * 6.3, r() * 6.3 + 1.7); c.stroke(); }
    const g = c.createRadialGradient(-rx * 0.35, -ry * 1.0, rx * 0.1, 0, -ry * 0.5, rx * 1.4); g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(90,80,90,0.22)'); c.fillStyle = g; c.fillRect(-rx * 1.6, -ry * 1.6, rx * 3.2, ry * 1.6); c.restore();
    path(); c.strokeStyle = OUTC; c.lineWidth = OWh; c.stroke(); c.restore(); }
  if (hat && hat.type === 'cap') { c.save(); lagT(0.3); const ln = HAIRDEF.cap.line, d = headDir(0, Math.asin(ln(0)) - 0.06, psi, phi);
    if (d.z > -0.3) { const vx = d.x * rx * 1.2, vy = -d.y * ry - rx * 0.01, hw = rx * (0.66 * Math.abs(Math.cos(psi)) + 0.4 * Math.abs(Math.sin(psi))), hh = rx * (0.115 + 0.05 * Math.abs(Math.sin(psi))); c.beginPath(); c.ellipse(vx, vy, hw, hh, Math.sin(psi) * 0.16, 0, 7); c.fillStyle = hat.visor || hat.col; c.fill(); c.strokeStyle = OUTC; c.lineWidth = OWh; c.stroke(); }
    const path = () => capPath(c, rx, ry, psi, phi, ln, 0.085); path(); c.fillStyle = hat.col; c.fill(); c.save(); path(); c.clip(); c.strokeStyle = 'rgba(28,18,14,0.3)'; c.lineWidth = Math.max(1.2, rx * 0.03); for (const k of [-0.75, 0, 0.75]) { const b = k + psi; if (Math.cos(b) < 0) continue; c.beginPath(); c.moveTo(Math.sin(b) * rx * 0.94, -ry * 0.4); c.quadraticCurveTo(Math.sin(b) * rx * 0.7, -ry * 0.95, 0, -ry * 1.1); c.stroke(); }
    if (hat.band) { c.strokeStyle = hat.band; c.lineWidth = rx * 0.1; c.beginPath(); c.ellipse(0, -ry * 0.44, rx * 1.05, rx * 0.1, 0, 0, MPI); c.stroke(); } c.restore(); path(); c.strokeStyle = OUTC; c.lineWidth = OWh; c.stroke();
    c.fillStyle = hat.col; c.beginPath(); c.arc(-Math.sin(psi) * rx * 0.1, -ry * 1.09, rx * 0.07, 0, 7); c.fill(); c.stroke(); c.restore(); }
  if (hat && hat.type === 'brim') { c.save(); lagT(0.42); const by = -ry * 0.74 + phi * rx * 0.25, bw = rx * (hat.w || 1.58), bh = rx * (0.27 + 0.2 * Math.abs(phi)), cw = rx * 0.8, ch = ry * 0.72; c.strokeStyle = OUTC; c.lineWidth = OWh;
    c.beginPath(); c.ellipse(0, by, bw, bh, 0, 0, 7); c.fillStyle = hat.col; c.fill(); c.save(); c.clip(); c.strokeStyle = hat.weave || 'rgba(120,84,30,0.38)'; c.lineWidth = Math.max(1, rx * 0.022); for (let i = 0; i < 16; i++) { const a = i / 16 * MPI * 2 + 0.2; c.beginPath(); c.moveTo(Math.cos(a) * cw * 0.9, by + Math.sin(a) * bh * 0.55); c.lineTo(Math.cos(a) * bw, by + Math.sin(a) * bh); c.stroke(); }
    c.fillStyle = shd(0.2); c.beginPath(); c.ellipse(klx * rx * 0.15, by + bh * 0.5, bw * 1.1, bh * 0.75, 0, 0, MPI); c.fill(); c.restore(); c.strokeStyle = OUTC; c.lineWidth = OWh; c.beginPath(); c.ellipse(0, by, bw, bh, 0, 0, 7); c.stroke();
    const crown = () => { c.beginPath(); c.moveTo(-cw, by - bh * 0.1); c.bezierCurveTo(-cw * 0.96, by - ch * 0.82, -cw * 0.6, by - ch * 1.04, 0, by - ch * 1.04); c.bezierCurveTo(cw * 0.6, by - ch * 1.04, cw * 0.96, by - ch * 0.82, cw, by - bh * 0.1); c.bezierCurveTo(cw * 0.7, by + bh * 0.42, -cw * 0.7, by + bh * 0.42, -cw, by - bh * 0.1); c.closePath(); };
    crown(); c.fillStyle = hat.col; c.fill(); c.save(); crown(); c.clip(); c.strokeStyle = hat.weave || 'rgba(120,84,30,0.38)'; c.lineWidth = Math.max(1, rx * 0.022); for (const k of [0.38, 0.62, 0.84]) { c.beginPath(); c.ellipse(0, by - ch * k, cw * 1.1, bh * 0.4, 0, 0, MPI); c.stroke(); }
    if (hat.band) { c.strokeStyle = hat.band; c.lineWidth = rx * 0.13; c.beginPath(); c.ellipse(0, by - ch * 0.14, cw * 1.04, bh * 0.42, 0, 0, MPI); c.stroke(); }
    const g = c.createLinearGradient(-cw, 0, cw, 0); g.addColorStop(klx < 0 ? 1 : 0, shd(0.3)); g.addColorStop(0.5, shd(0)); g.addColorStop(klx < 0 ? 0 : 1, shd(0)); c.fillStyle = g; c.fillRect(-cw * 1.2, by - ch * 1.2, cw * 2.4, ch * 1.8); c.restore(); crown(); c.strokeStyle = OUTC; c.lineWidth = OWh; c.stroke(); c.restore(); }
  for (const b of puffs) if (puffZ(b) >= 0.12) puff(b);
  c.restore();
  for (const L of J.arms) if (over(L)) arm(cH, L); }
