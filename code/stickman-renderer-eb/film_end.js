'use strict';
// renderFrame(T): picks the shot, applies the moving transition at its joins, draws the 3D scene with the 2D cast, then the overlay (transition blur + captions; no pop-up text).
for (let i = 0; i < SH.length; i++) { SH[i].b = i + 1 < SH.length ? SH[i + 1].a : DUR; }
// a camera tilted up (+) or down (-) by a radians about its own right axis (for the 'tilt' join: a vertical whip)
function pitchCam(c, a) { const d = V.sub(c.target, c.eye), r = V.norm(V.cross(d, [0, 1, 0])), ca = Math.cos(a), sa = Math.sin(a), k = V.cross(r, d), q = V.add(V.add(V.mul(d, ca), V.mul(k, sa)), V.mul(r, V.dot(r, d) * (1 - ca))); return { eye: c.eye, target: V.add(c.eye, q), fov: c.fov, roll: c.roll }; }
const _tmpCv = document.createElement('canvas'); _tmpCv.width = W; _tmpCv.height = H; const _tmpC = _tmpCv.getContext('2d'), _glCv = document.getElementById('gl');
function postBlur(kind, amt) { _tmpC.drawImage(_glCv, 0, 0, W, H); const n = kind === 'h' || kind === 'v' ? Math.min(30, 8 + Math.ceil(amt / 12)) : 22;
  for (let i = 0; i < n; i++) { const t = i / (n - 1); ox.globalAlpha = 1 / (i + 1); if (kind === 'h') ox.drawImage(_tmpCv, (t - 1) * amt, 0, W + amt, H); else if (kind === 'v') ox.drawImage(_tmpCv, 0, (t - 1) * amt, W, H + amt); else { const s = 1 + amt * t; ox.drawImage(_tmpCv, W / 2 - W / 2 * s, H / 2 - H / 2 * s, W * s, H * s); } } ox.globalAlpha = 1; }
function renderFrame(T) { sprBegin(); FXQ.length = 0; let si = SH.length - 1; for (let i = 0; i < SH.length; i++) if (T >= SH[i].a && T < SH[i].b) { si = i; break; } const s = SH[si], nx = SH[si + 1];
  const lt = T - s.a, u = sat(lt / (s.b - s.a)); const r = s.f(lt, u, T); let cam = r.cam, blur = null;
  const K = (H / 2) / Math.tan(cam.fov * Math.PI / 360);
  if (s.tr && lt < s.tr.d && si > 0) { const tr = s.tr, x = lt / tr.d, e = (1 - x) * (1 - x);
    if (tr.tr === 'whip') { const th = tr.th || 0.5; cam = yawCam(cam, (tr.dir || 1) * th * e); blur = ['h', 2 * th * (1 - x) / tr.d / 30 * K * 0.85]; }
    if (tr.tr === 'tilt') { const th = tr.th || 0.45; cam = pitchCam(cam, (tr.dir || 1) * th * e); blur = ['v', 2 * th * (1 - x) / tr.d / 30 * K * 0.85]; }
    if (tr.tr === 'zoom') { const z = tr.zout === undefined ? 0.5 : tr.zout; cam = Object.assign({}, cam, { fov: cam.fov * (1 - z * e) }); blur = ['z', Math.abs(2 * z * (1 - x) / (1 - z * e)) / tr.d / 30 * 0.8]; } }
  if (nx && nx.tr && s.b - T < nx.tr.d) { const tr = nx.tr, x = 1 - (s.b - T) / tr.d, e = x * x;
    if (tr.tr === 'whip') { const th = tr.th || 0.5; cam = yawCam(cam, -(tr.dir || 1) * th * e); blur = ['h', 2 * th * x / tr.d / 30 * K * 0.85]; }
    if (tr.tr === 'tilt') { const th = tr.th || 0.45; cam = pitchCam(cam, -(tr.dir || 1) * th * e); blur = ['v', 2 * th * x / tr.d / 30 * K * 0.85]; }
    if (tr.tr === 'zoom') { const z = tr.zin === undefined ? 0.6 : tr.zin; cam = Object.assign({}, cam, { fov: cam.fov * (1 - z * e) }); if (tr.to) cam.target = V.lerp(cam.target, tr.to, smooth(x)); blur = ['z', Math.abs(2 * z * x / (1 - z * e)) / tr.d / 30 * 0.8]; } }
  if (r.blur && !blur) blur = r.blur;
  if (cam !== r.cam) for (const q of Q2D) q.cam = cam;
  renderScene(cam, r.env, T); ovClear(); if (blur && blur[1] > (blur[0] === 'h' || blur[0] === 'v' ? 3 : 0.012)) postBlur(blur[0], blur[1]); if (r.flash) fill(r.flash[0], r.flash[1]); for (const f of FXQ) f(ox); FXQ.length = 0; captions(T); return s.a; }
