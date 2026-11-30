// Our own stick cast, 3D side: the skeleton (proportions SK, two-bone IK, joints) and the shadow proxies.
// With flat2d the 3D parts only cast the character's shadow; the visible figure is drawn in 2D from the returned joints (stick2d.js).
// Style measured from the reference: head 1.0 wide x 0.9 tall, narrow capsule body, long noodle legs, total about 3.3 heads (about 1.45 m here).
'use strict';
const ATL_W = 2048, ATL_H = 4096; const acv2 = document.createElement('canvas'); acv2.width = ATL_W; acv2.height = ATL_H; const ac = acv2.getContext('2d'); const TX = {}; let _sx = 0, _sy = 0, _sh = 0;
function slot(name, w, h, draw) { if (_sx + w > ATL_W) { _sx = 0; _sy += _sh; _sh = 0; } ac.save(); ac.translate(_sx, _sy); ac.beginPath(); ac.rect(0, 0, w, h); ac.clip(); draw(ac, w, h); ac.restore();
  TX[name] = [(_sx + 1) / ATL_W, (_sy + 1) / ATL_H, (w - 2) / ATL_W, (h - 2) / ATL_H]; _sx += w; _sh = Math.max(_sh, h); }
const INK = '#150d09';
// face texture for the 3D head (old 3D mode only): the same vector face the 2D painter uses, seen from the front. FACES and faceDraw live in stick2d.js.
function drawFace(c, w, h, f) { c.save(); c.translate(w / 2, h / 2); faceDraw(c, w * 0.5, w * 0.45, f, 0, 0, {}); c.restore(); }
const ATLAS_FACES = ['neutral', 'sleep', 'sleep_o', 'uneasy', 'moan1', 'moan2', 'still', 'worry', 'shout', 'serious', 'smile', 'smirk', 'sad', 'scared', 'stern', 'stern_o', 'talk', 'wide', 'sad_o', 'happy', 'think', 'grit'];
// shirt details drawn on the front of the body; the bottom band wraps all the way round
function drawShirt(c, w, h, o) { const dk = a => `rgba(20,12,8,${a})`; c.lineCap = 'round'; c.lineJoin = 'round';
  for (let y = 26; y < h; y += 15) { c.strokeStyle = dk(0.055); c.lineWidth = 3; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  const by = h * (1 - (o.band || 0.19)); c.fillStyle = o.bandCol || '#27324d'; c.fillRect(0, by, w, h - by); c.strokeStyle = dk(0.6); c.lineWidth = 6; c.beginPath(); c.moveTo(0, by); c.lineTo(w, by); c.stroke();
  if (o.string) { c.strokeStyle = '#e9e2d0'; c.lineWidth = 6; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(256, by + 16); c.quadraticCurveTo(256 + s * 26, by + 30, 256 + s * 16, by + 54); c.stroke(); } }
  if (o.buckle) { c.fillStyle = '#d9b44a'; c.strokeStyle = dk(0.8); c.lineWidth = 5; c.beginPath(); c.roundRect(236, by + 8, 40, 30, 5); c.fill(); c.stroke(); }
  if (o.collar === 'ring') { c.strokeStyle = o.trim || '#f1e7cf'; c.lineWidth = 22; c.beginPath(); c.ellipse(256, 6, 86, 50, 0, 0.08 * Math.PI, 0.92 * Math.PI); c.stroke(); c.strokeStyle = dk(0.5); c.lineWidth = 4; c.beginPath(); c.ellipse(256, 6, 98, 62, 0, 0.1 * Math.PI, 0.9 * Math.PI); c.stroke(); }
  if (o.collar === 'polo') { c.fillStyle = o.trim || '#f1e7cf'; c.strokeStyle = dk(0.7); c.lineWidth = 5; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(256, 62); c.lineTo(256 + s * 84, 20); c.lineTo(256 + s * 60, 0); c.lineTo(256, 0); c.closePath(); c.fill(); c.stroke(); }
    c.strokeStyle = dk(0.45); c.beginPath(); c.moveTo(256, 62); c.lineTo(256, 190); c.stroke(); c.fillStyle = '#f4efe2'; for (const y of [92, 132, 172]) { c.beginPath(); c.arc(256, y, 9, 0, 7); c.fill(); c.stroke(); } }
  if (o.pocket) { c.strokeStyle = dk(0.45); c.lineWidth = 5; c.beginPath(); c.roundRect(306, 150, 52, 58, 8); c.stroke(); c.beginPath(); c.moveTo(306, 166); c.lineTo(358, 166); c.stroke(); }
  if (o.coat) { c.fillStyle = '#f6f4ee'; c.fillRect(0, 0, w, h); c.strokeStyle = dk(0.5); c.lineWidth = 5; for (const s of [-1, 1]) { c.fillStyle = '#f6f4ee'; c.beginPath(); c.moveTo(256, 150); c.lineTo(256 + s * 96, 30); c.lineTo(256 + s * 70, 0); c.lineTo(256, 0); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle = '#3a6ea8'; c.beginPath(); c.moveTo(240, 0); c.lineTo(272, 0); c.lineTo(264, 130); c.lineTo(256, 146); c.lineTo(248, 130); c.closePath(); c.fill(); c.beginPath(); c.moveTo(256, 150); c.lineTo(256, h); c.stroke(); c.beginPath(); c.roundRect(310, 180, 50, 56, 6); c.stroke(); c.fillStyle = '#c0392b'; c.fillRect(326, 168, 7, 30); }
  if (o.dots) { for (let i = 0; i < 90; i++) { const x = (i * 97) % w, y = (i * 61 + (i % 7) * 23) % (by - 10); c.fillStyle = i % 3 ? o.dots : '#f3ead8'; c.beginPath(); c.arc(x, y, 7 + (i % 3) * 2, 0, 7); c.fill(); } } }
function drawHairTex(c, w, h) { c.fillStyle = 'rgb(150,150,150)'; c.fillRect(0, 0, w, h); c.lineCap = 'round';
  for (let i = 0; i < 46; i++) { const x = (i * 53.7 + (i % 5) * 9) % w, lt = i % 3 === 0; c.strokeStyle = lt ? 'rgba(255,255,255,0.75)' : 'rgba(40,40,40,0.55)'; c.lineWidth = lt ? 5 : 4; const y0 = 20 + (i % 4) * 22, y1 = h * (0.62 + 0.3 * ((i * 37) % 10) / 10);
    c.beginPath(); c.moveTo(x, y0); c.bezierCurveTo(x + 10, y0 + 40, x - 8, y1 - 50, x + 6, y1); c.stroke(); } }
function buildAtlas2() { ac.clearRect(0, 0, ATL_W, ATL_H);
  for (const k of ATLAS_FACES) slot('f_' + k, 512, 512, (c, w, h) => drawFace(c, w, h, FACES[k]));
  slot('clock', 512, 512, (c, w, h) => { c.fillStyle = '#f3efe3'; c.beginPath(); c.arc(256, 256, 250, 0, 7); c.fill(); c.strokeStyle = '#1b1a18'; c.lineWidth = 5; c.beginPath(); c.arc(256, 256, 236, 0, 7); c.stroke();
    c.fillStyle = '#1b1a18'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 58px Inter';
    for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; c.fillText(String(i), 256 + Math.sin(a) * 182, 258 - Math.cos(a) * 182); }
    for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r0 = i % 5 ? 222 : 212; c.lineWidth = i % 5 ? 3 : 7; c.beginPath(); c.moveTo(256 + Math.sin(a) * r0, 256 - Math.cos(a) * r0); c.lineTo(256 + Math.sin(a) * 232, 256 - Math.cos(a) * 232); c.stroke(); }
    c.font = '600 22px Inter'; c.fillStyle = '#6d675c'; c.fillText('QUARTZ', 256, 338); });
  slot('soft', 256, 256, (c, w, h) => { const g = c.createRadialGradient(128, 128, 0, 128, 128, 126); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  slot('picture', 256, 320, (c, w, h) => { c.fillStyle = '#d8cfb6'; c.fillRect(0, 0, w, h); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8fa3ad'); g.addColorStop(0.6, '#c9b98f'); g.addColorStop(1, '#6f7d58'); c.fillStyle = g; c.fillRect(22, 22, w - 44, h - 44);
    c.fillStyle = '#3d3a33'; for (const [x, s] of [[92, 1], [150, 0.86], [196, 0.6]]) { c.beginPath(); c.arc(x, 150, 26 * s, 0, 7); c.fill(); c.fillRect(x - 20 * s, 172, 40 * s, 80 * s); } });
  slot('hairtex', 512, 256, drawHairTex);
  slot('sh_tee', 512, 512, (c, w, h) => drawShirt(c, w, h, { collar: 'ring', pocket: 1, string: 1 }));
  slot('sh_polo', 512, 512, (c, w, h) => drawShirt(c, w, h, { collar: 'polo', buckle: 1, bandCol: '#4a3526' }));
  slot('sh_duster', 512, 512, (c, w, h) => drawShirt(c, w, h, { collar: 'ring', trim: '#f3ead8', dots: '#c8456b', band: 0.001 }));
  slot('sh_coat', 512, 512, (c, w, h) => drawShirt(c, w, h, { coat: 1, band: 0.14, bandCol: '#2c3440' }));
  slot('sh_plain', 512, 512, (c, w, h) => drawShirt(c, w, h, { band: 0.19 }));
  uploadAtlas(acv2); }
// ---- shapes for the cast
const _sm = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
function rrProfile(hw, cr, n) { const P = [[0, -0.5]]; for (let k = 0; k <= n; k++) { const a = -Math.PI / 2 + k / n * Math.PI / 2; P.push([hw - cr + cr * Math.cos(a), -0.5 + cr + cr * Math.sin(a)]); }
  for (let k = 0; k <= n; k++) { const a = k / n * Math.PI / 2; P.push([hw - cr + cr * Math.cos(a), 0.5 - cr + cr * Math.sin(a)]); } P.push([0, 0.5]); return P; }
const TORSO_HW = 0.325; addMesh('torso', meshLathe(rrProfile(TORSO_HW, 0.2, 9), 40));
addMesh('ring', meshTorus(0.5, 0.05, 40, 8));
// hair: a drawn-looking cap with a scalloped fringe; u runs round the head, v from crown to hairline (strand texture)
addMesh('hair_m', meshCap(az => { const a = Math.abs(az); const fr = 0.255 + 0.05 * Math.abs(Math.sin(az * 2.6 + 0.9)) + 0.03 * Math.sin(az * 1.3 + 0.4); return a < 0.95 ? fr : a < 1.7 ? lerp(fr, 0.17, _sm((a - 0.95) / 0.75)) : lerp(0.17, -0.12, _sm((a - 1.7) / 1.44)); },
  (az, el) => 0.014 + 0.04 * Math.pow(Math.max(0, Math.sin(el)), 1.3) + 0.05 * Math.exp(-Math.pow((az - 0.5) / 0.5, 2) - Math.pow((el - 0.85) / 0.38, 2)) + 0.03 * Math.exp(-Math.pow((az + 0.7) / 0.4, 2) - Math.pow((el - 1.0) / 0.3, 2))));
addMesh('hair_lola', meshCap(az => { const a = Math.abs(az); return a < 0.8 ? 0.3 + 0.02 * Math.cos(az * 5) : a < 1.7 ? lerp(0.3, 0.05, _sm((a - 0.8) / 0.9)) : lerp(0.05, -0.2, _sm((a - 1.7) / 1.44)); }, (az, el) => 0.02 + 0.02 * Math.max(0, Math.sin(el))));
addMesh('hair_f', meshCap(az => { const a = Math.abs(az); return a < 0.7 ? 0.25 + 0.05 * Math.cos(az * 2.4) : a < 1.5 ? lerp(0.27, -0.2, _sm((a - 0.7) / 0.8)) : -0.36; }, (az, el) => 0.03 + 0.035 * Math.max(0, Math.sin(el))));
addMesh('hair_short', meshCap(az => { const a = Math.abs(az); return a < 1.0 ? 0.29 + 0.012 * Math.sin(az * 9) : a < 1.7 ? lerp(0.29, 0.2, _sm((a - 1.0) / 0.7)) : lerp(0.2, -0.05, _sm((a - 1.7) / 1.44)); }, (az, el) => 0.01 + 0.022 * Math.max(0, Math.sin(el))));
const INKC = [0.14, 0.09, 0.065];
function mAlign(a, b, r) { const d = V.sub(b, a), L = V.len(d) || 1e-4, y = V.mul(d, 1 / L); const x = V.norm(V.cross(y, Math.abs(y[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])); const z = V.cross(x, y); const m = V.mul(V.add(a, b), 0.5);
  return [x[0] * 2 * r, x[1] * 2 * r, x[2] * 2 * r, 0, d[0], d[1], d[2], 0, z[0] * 2 * r, z[1] * 2 * r, z[2] * 2 * r, 0, m[0], m[1], m[2], 1]; }
function tube(a, b, r, col, o) { put(mAlign(a, b, r), col, Object.assign({ mesh: 'cyl', stud: 1 }, o)); }
function ball(p, r, col, o) { put(M.mul(M.T(p[0], p[1], p[2]), M.S(2 * r)), col, Object.assign({ mesh: 'sphere', stud: 1 }, o)); }
function ik2(a, t, L, hint) { let d = V.sub(t, a), dl = V.len(d); const mx = L * 0.999; if (dl > mx) { d = V.mul(d, mx / dl); dl = mx; t = V.add(a, d); } const dir = V.mul(d, 1 / (dl || 1e-4)); const hgt = Math.sqrt(Math.max(L * L / 4 - dl * dl / 4, 0));
  let hh = V.sub(hint, V.mul(dir, V.dot(hint, dir))); hh = V.norm(hh); return { j: V.add(V.add(a, V.mul(d, 0.5)), V.mul(hh, hgt)), t }; }
// a limb is one smooth "noodle": the two-bone IK only finds where the bend goes, the limb itself is a single curve from root to tip.
// Returns { j: bend point, c: control point of the quadratic curve (root, c, tip), t: tip }.
function noodle(a, t, L, hint, r, col, dry, bow) { const k = ik2(a, t, L, hint); const m = V.lerp(a, k.t, 0.5), c = V.add(m, V.mul(V.sub(k.j, m), bow || SK.NOODLE));
  if (!dry) { let p = a; const n = 5; for (let i = 1; i <= n; i++) { const u = i / n, v = 1 - u; const q = [v * v * a[0] + 2 * u * v * c[0] + u * u * k.t[0], v * v * a[1] + 2 * u * v * c[1] + u * u * k.t[1], v * v * a[2] + 2 * u * v * c[2] + u * u * k.t[2]]; tube(p, q, r, col); if (i < n) ball(q, r, col); p = q; } }
  return { j: k.j, c, t: k.t }; }
function limb(a, t, L, hint, r, col) { return noodle(a, t, L, hint, r, col, false); }
// Proportions in metres. HD/HDH head width/height, TH/TW body height/width, NECK = head centre above the top of the body (the head overlaps the body a little),
// ARM/LEG limb lengths, R limb radius of the shadow proxy, HAND ball radius, STANCE half distance between the feet, NOODLE how far the curve bows toward the bend.
const SK = { HD: 0.44, HDH: 0.40, TH: 0.44, TW: 0.27, NECK: 0.155, ARM: 0.46, LEG: 0.67, R: 0.0135, HAND: 0.026, STANCE: 0.062, NOODLE: 1.7, NOODLE_ARM: 1.32 };
// hip height of a standing figure. k: per-character proportion multipliers { leg, arm, th, tw, hd }, s: overall scale
const standY = (s, k) => (SK.LEG * ((k && k.leg) || 1) * 0.985 - 0.035) * (s || 1);
// o: { M: matrix at the hip point (y up = spine, z = facing), s: scale, k: proportion multipliers, sq: squash/stretch of the whole figure (1 = none, <1 squash, >1 stretch),
//      pose, flat2d: 3D parts cast shadows only, dry: build no 3D parts at all (joints only), brim: radius of a hat brim that should cast a shadow (in head widths) }
// pose: twist, lean, side, headYaw/Pitch/Roll, armL/armR/legL/legR: { t: [x,y,z] (torso space, or world with w: 1), h: bend hint, f: foot direction }, noLegs, noArmL, noArmR
// L / R mean screen-left / screen-right when the figure faces the camera (x negative / positive in torso space).
function snapMeshes() { const s = {}; for (const k in MESHES) s[k] = MESHES[k].data.length; return s; }
function markShadowOnly(s) { for (const k in MESHES) { const d = MESHES[k].data; for (let i = (s[k] || 0) + 28; i < d.length; i += INST) d[i] = -1; } }
function stickman(o) { const P = o.pose || {}, K = o.k || {}, s = o.s || 1, sq = o.sq || 1, dry = !!o.dry; const hk = K.hd || 1;
  const TH = SK.TH * (K.th || 1), TW = SK.TW * (K.tw || 1), HD = SK.HD * hk, HDH = SK.HDH * hk, ARM = SK.ARM * (K.arm || 1), LEG = SK.LEG * (K.leg || 1), R = SK.R * (o.thick || 1) * s;
  const snap = (o.flat2d && !dry) ? snapMeshes() : null; const sx = s / Math.sqrt(sq), sy = s * sq;
  const Mt = M.mm(o.M, M.RY(P.twist || 0), M.RX(P.lean || 0), M.RZ(P.side || 0), M.S(sx, sy, sx)); const W2 = p => M.pt(Mt, p); const dirW = v => V.sub(M.pt(Mt, v), M.pt(Mt, [0, 0, 0]));
  const Mh = M.mm(Mt, M.T(0, TH + SK.NECK * hk, 0), M.RY(P.headYaw || 0), M.RX(P.headPitch || 0), M.RZ(P.headRoll || 0));
  if (!dry) { put(M.mm(Mt, M.T(0, TH / 2, 0), M.S(TW / (2 * TORSO_HW), TH, TW * 0.8 / (2 * TORSO_HW))), o.shirt || [0.86, 0.33, 0.2], { mesh: 'torso', out: 1, stud: 1, tex: o.flat2d ? undefined : TX[o.shirtTex || 'sh_tee'], texMode: 2 });
    put(M.mm(Mh, M.S(HD, HDH, HD * 0.92)), o.skin || [1.0, 0.995, 0.98], { mesh: 'sphere', tex: o.flat2d ? undefined : TX['f_' + (o.face || 'neutral')], texMode: 2, stud: 1, out: 1, em: 0.02 });
    if (o.hair && MESHES['hair_' + o.hair]) put(M.mm(Mh, M.S(HD, HDH, HD * 0.92)), o.hairCol || [0.33, 0.24, 0.19], { mesh: 'hair_' + o.hair, out: 1, stud: 1, tex: TX.hairtex, texMode: 1 });
    if (o.bun) ball(M.pt(Mh, [0, HDH * 0.4, -HD * 0.36]), HD * 0.15 * s, V.mul(o.hairCol || [0.5, 0.5, 0.5], 0.6), { out: 1 });
    if (o.brim) put(M.mm(Mh, M.T(0, HDH * 0.26, 0), M.S(HD * o.brim * 2, HDH * 0.07, HD * o.brim * 2)), [0.8, 0.7, 0.4], { mesh: 'cyl32' }); }
  const nrm = v => V.norm(v); const out = { Mt, Mh, head: M.pt(Mh, [0, 0, 0]), hip: W2([0, 0, 0]), neck: W2([0, TH, 0]), up: nrm(dirW([0, 1, 0])), right: nrm(dirW([1, 0, 0])), fwd: nrm(dirW([0, 0, 1])),
    hUp: nrm(V.sub(M.pt(Mh, [0, 1, 0]), M.pt(Mh, [0, 0, 0]))), hFwd: nrm(V.sub(M.pt(Mh, [0, 0, 1]), M.pt(Mh, [0, 0, 0]))), arms: [], legs: [],
    dim: { HD: HD * s, HDH: HDH * s, TH: TH * s, TW: TW * s, ARM: ARM * s, LEG: LEG * s, s, sq } };
  for (const sd of [-1, 1]) { const key = sd < 0 ? 'armL' : 'armR'; if (P[sd < 0 ? 'noArmL' : 'noArmR']) continue; const A = P[key] || {}; const sh = W2([sd * TW * 0.46, TH * 0.76, 0]);
    const tgt = A.t ? (A.w ? A.t : W2(A.t)) : W2([sd * (TW * 0.5 + 0.09), TH * 0.76 - ARM * 0.9, 0.03]); const k = noodle(sh, tgt, ARM * s, dirW(A.h || [sd, -0.1, -0.5]), R, INKC, dry, SK.NOODLE_ARM); if (!dry) ball(k.t, SK.HAND * s, INKC);
    out[key] = k.t; out.arms.push({ s: sd, a: sh, j: k.j, c: k.c, t: k.t, fg: A.fg }); }
  if (!P.noLegs) for (const sd of [-1, 1]) { const key = sd < 0 ? 'legL' : 'legR'; const A = P[key] || {}; const hip = W2([sd * TW * 0.2, 0.035, 0]);
    const tgt = A.t ? (A.w ? A.t : W2(A.t)) : W2([sd * SK.STANCE, -LEG * 0.985, 0]); const k = noodle(hip, tgt, LEG * s * Math.max(1, sq), dirW(A.h || [sd * 0.3, 0, 1]), R, INKC, dry);
    const f = V.norm(dirW(A.f || [sd * 0.18, 0, 1])), upv = V.norm(dirW(A.u || [0, 1, 0])), rt = V.norm(V.cross(upv, f)), u2 = V.cross(f, rt); const c = V.add(V.add(k.t, V.mul(f, 0.03 * s)), V.mul(u2, 0.01 * s));
    if (!dry) put([rt[0] * 0.045 * s, rt[1] * 0.045 * s, rt[2] * 0.045 * s, 0, u2[0] * 0.034 * s, u2[1] * 0.034 * s, u2[2] * 0.034 * s, 0, f[0] * 0.09 * s, f[1] * 0.09 * s, f[2] * 0.09 * s, 0, c[0], c[1], c[2], 1], INKC, { mesh: 'sphere', stud: 1 });
    out[key] = k.t; out.legs.push({ s: sd, a: hip, j: k.j, c: k.c, t: k.t, f }); }
  if (snap) markShadowOnly(snap);
  return out; }
