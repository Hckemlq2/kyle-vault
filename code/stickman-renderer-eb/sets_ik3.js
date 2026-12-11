// ANG BABAE SA ISAWAN - sets, part 3: Kyle's bedroom (night with the phone glowing, and the next morning), and the phone itself for the close-ups.
// Room x -2..2, z -2..2, ceiling 2.7. Bed along the west wall (head at z -1.95), window in the north wall, desk with the editing PC on the east wall, door in the south wall.
'use strict';
const ROOM = { SIT: [-1.38, 0.56, -1.2], EDGE: [-0.78, 0, -0.55], PHONE_I: [-1.3, 0.98, -0.62], FAN: [0.3, -1.45] };
// the phone. p = centre, R = rotation matrix (screen faces local +z, top is local +y). o: { em, ov: [{ tex, x, y, w, h, s }], thumbs: [[x, y, press], ...] (in screen units, -0.5..0.5), glow, L, cam }
function ikPhone(p, R, scr, o) { o = o || {}; const m = M.mm(M.T(p[0], p[1], p[2]), R), SWd = 0.067, SH = 0.146;
  put(M.mm(m, M.S(0.074, 0.156, 0.009)), [0.06, 0.06, 0.07], { mesh: 'rbox', spec: 0.9 }); put(M.mm(m, M.T(0, 0, -0.0046), M.S(0.07, 0.15, 0.002)), [0.16, 0.2, 0.32], { spec: 0.9 }); put(M.mm(m, M.T(-0.022, 0.06, -0.006), M.S(0.016, 0.016, 0.004)), [0.03, 0.03, 0.03], { mesh: 'cyl32', spec: 1 });
  const em = o.em === undefined ? 0.85 : o.em; put(M.mm(m, M.T(0, 0, 0.0047), M.S(SWd, SH, 1)), [1, 1, 1], { mesh: 'quad', tex: TX[scr], em, noShadow: 1, spec: 0.9 });
  (o.ov || []).forEach((v, i) => { if (!v || (v.s !== undefined && v.s <= 0.01)) return; const s = v.s === undefined ? 1 : v.s; put(M.mm(m, M.T(v.x * SWd, v.y * SH, 0.0049 + i * 0.00012), M.S(v.w * SWd * s, v.h * SH * s, 1)), [1, 1, 1], { mesh: 'quad', tex: typeof v.tex === 'string' ? TX[v.tex] : v.tex, em, noShadow: 1 }); });
  for (const [x, y, pr] of (o.thumbs || [])) ball(M.pt(m, [x * SWd, y * SH, 0.009 - 0.005 * (pr || 0)]), 0.0055, [0.035, 0.03, 0.035], { stud: 0, spec: 0, noShadow: 1 });
  if (o.L && o.glow) { const n = M.pt(m, [0, -0.09, 0.1]); o.L.push({ p: n, r: 1.6, c: [0.72, 0.84, 1], i: o.glow }); if (o.cam) glowB(M.pt(m, [0, 0, 0.01]), 0.22, [0.7, 0.85, 1], 0.1 * o.glow, o.cam); }
  return m; }
// rotation that turns the phone's screen toward a point (eye), screen top roughly up
function ikFace(p, eye, roll) { const f = V.norm(V.sub(eye, p)), up0 = [0, 1, 0], x = V.norm(V.cross(up0, f)), y = V.cross(f, x); const R = [x[0], x[1], x[2], 0, y[0], y[1], y[2], 0, f[0], f[1], f[2], 0, 0, 0, 0, 1]; return roll ? M.mm(R, M.RZ(roll)) : R; }
// the stand fan, blowing toward -x
function ikFan(x, z, T) { const G = [0.92, 0.92, 0.9], B = [0.45, 0.68, 0.86]; put(M.mm(M.T(x, 0.03, z), M.S(0.42, 0.06, 0.42)), G, { mesh: 'cyl32', spec: 0.6 }); tube([x, 0.05, z], [x, 1.02, z], 0.022, G, { stud: 0, spec: 0.8 });
  const sw = Math.sin(T * 0.7) * 0.5, hm = M.mm(M.T(x, 1.12, z), M.RY(-Math.PI / 2 + sw)); put(M.mm(hm, M.T(0, 0, -0.1), M.RX(Math.PI / 2), M.S(0.11, 0.16, 0.11)), G, { mesh: 'cyl32' });
  for (const dz of [0.03, 0.1]) put(M.mm(hm, M.T(0, 0, dz), M.S(0.42, 0.42, 0.02)), G.map(v => v * 0.9), { mesh: 'ring', noShadow: 1 });
  for (let i = 0; i < 3; i++) put(M.mm(hm, M.T(0, 0, 0.065), M.RZ(T * 9 + i * 2.094), M.T(0, 0.085, 0), M.RY(0.35), M.S(0.075, 0.15, 0.004)), B, { mesh: 'sphere', noShadow: 1, spec: 0.8 });
  put(M.mm(hm, M.T(0, 0, 0.068), M.S(0.05, 0.05, 0.03)), G, { mesh: 'sphere' }); }
// what is outside the window: the neighbours' houses, a tree, the sky
function ikOutside(T, cam, night, L) { for (let i = 0; i < 5; i++) { const x = -7 + i * 3.6, h = 3 + (i % 2) * 2.4, c = [[0.8, 0.7, 0.56], [0.68, 0.74, 0.7], [0.82, 0.8, 0.72]][i % 3]; box(x, h / 2 - 1.2, -9 - (i % 2) * 2, 3.3, h, 3, c, { mat: i % 2 ? 'block' : 'stucco', matS: 0.6 });
    put(M.mm(M.T(x, h - 0.7, -9 - (i % 2) * 2), M.RY(Math.PI / 2), M.S(3.3, 1, 3.6)), [0.4, 0.3, 0.26], { mesh: 'prism', mat: 'roof', matS: 1 }); for (const wx of [-0.8, 0.8]) box(x + wx, h - 2.4, -7.48 - (i % 2) * 2, 0.7, 0.8, 0.04, night ? [1, 0.78, 0.45] : [0.2, 0.25, 0.3], { em: night ? (i * 3 + wx > 2 ? 0.8 : 0) : 0, spec: 0.9 }); }
  ikTree(2.5, -6.5, 0.9, 4); box(0, -1.25, -6, 30, 0.1, 10, [0.3, 0.3, 0.3], { mat: 'asphalt', matS: 1 });
  if (night) { L.push({ p: [1.2, 1.8, -4.5], r: 6, c: [1, 0.66, 0.36], i: 3.2 }); glowB([1.2, 2.2, -5], 1.2, [1, 0.7, 0.4], 0.5, cam); } }
// o: { night, sun, blanket: 0..1 (Kyle under the blanket in the morning), phoneOnBed: { scr, glow, buzz }, mon: monitor brightness }
function room(T, cam, o) { o = o || {}; const L = [], nt = o.night ? 1 : 0, WC = [0.66, 0.76, 0.8];
  box(0, -0.02, 0, 4.2, 0.04, 4.2, [0.86, 0.85, 0.82], { mat: 'tile', matS: 1.6, spec: 0.5 }); box(0, 2.74, 0, 4.2, 0.08, 4.2, [0.9, 0.9, 0.88], { mat: 'plaster', matS: 1 });
  const W = { col: WC, mat: 'plaster', matS: 0.8 }; eWall('x', -2.05, -2.1, 2.1, 2.7, [[0.0, 1.3, 0.95, 2.05]], W); eWall('z', -2.05, -2.1, 2.1, 2.7, [], W); eWall('z', 2.05, -2.1, 2.1, 2.7, [], W); eWall('x', 2.05, -2.1, 2.1, 2.7, [[0.6, 1.5, 0, 2.12]], W);
  for (const [ax, c] of [['x', -1.96], ['x', 1.96]]) box(0, 0.05, c, 4, 0.1, 0.02, [0.9, 0.9, 0.86], {}); box(-1.96, 0.05, 0, 0.02, 0.1, 4, [0.9, 0.9, 0.86], {}); box(1.96, 0.05, 0, 0.02, 0.1, 4, [0.9, 0.9, 0.86], {});
  // window: frame, glass jalousie slats, an iron grill outside, curtains
  eWin('x', -2.05, 0.0, 1.3, 0.95, 2.05, [0.92, 0.92, 0.88], { curtain: [0.86, 0.52, 0.38], sway: T, side: 1 }); for (let i = 0; i < 9; i++) put(M.mm(M.T(0.65, 1.0 + i * 0.12, -2.02), M.RX(-0.5), M.S(1.24, 0.11, 0.006)), [0.7, 0.82, 0.86], { spec: 1, noShadow: 1 });
  for (let i = 0; i < 6; i++) box(0.05 + i * 0.24, 1.5, -2.2, 0.02, 1.1, 0.02, [0.12, 0.12, 0.13], {}); for (const y of [1.0, 1.5, 2.0]) box(0.65, y, -2.2, 1.3, 0.02, 0.02, [0.12, 0.12, 0.13], {});
  ikOutside(T, cam, nt, L);
  // the bed: frame, mattress, pillows, the blanket (with Kyle under it in the morning)
  const BC = [0.36, 0.24, 0.16], bx = -1.42, bz = -0.9; box(bx, 0.2, bz, 1.16, 0.3, 2.1, BC, { mat: 'wood', matS: 0.6, spec: 0.3 }); box(bx, 0.45, bz, 1.1, 0.2, 2.04, [0.94, 0.94, 0.92], { mesh: 'rbox', mat: 'cloth', matS: 0.4 }); box(bx, 0.7, -1.98, 1.2, 1.0, 0.07, BC, { mat: 'wood', matS: 0.6, spec: 0.3 });
  put(M.mm(M.T(bx, 0.66, -1.72), M.RX(-0.35), M.S(0.82, 0.32, 0.18)), [0.96, 0.96, 0.98], { mesh: 'soft', mat: 'cloth', matS: 0.3 }); put(M.mm(M.T(bx + 0.2, 0.62, -1.5), M.RX(-0.2), M.S(0.5, 0.22, 0.14)), [0.74, 0.86, 0.96], { mesh: 'soft', mat: 'cloth', matS: 0.3 });
  const BL = [0.22, 0.34, 0.58]; if (o.blanket) { put(M.mm(M.T(bx + 0.02, 0.66, -0.55), M.RY(0.06), M.S(0.86, 0.26, 1.2)), BL, { mesh: 'soft', mat: 'cloth', matS: 0.5 }); put(M.mm(M.T(bx - 0.04, 0.72, -1.22), M.RY(-0.1), M.S(0.62, 0.3, 0.52)), BL, { mesh: 'soft', mat: 'cloth', matS: 0.5 }); put(M.mm(M.T(bx + 0.18, 0.62, 0.0), M.S(0.5, 0.2, 0.36)), BL, { mesh: 'soft', mat: 'cloth', matS: 0.5 }); put(M.mm(M.T(bx - 0.04, 0.76, -1.5), M.RY(0.3), M.S(0.5, 0.32, 0.42)), BL, { mesh: 'soft', mat: 'cloth', matS: 0.5 }); }
  else { put(M.mm(M.T(bx, 0.6, -0.35), M.S(1.06, 0.14, 1.05)), BL, { mesh: 'soft', mat: 'cloth', matS: 0.5 }); put(M.mm(M.T(bx + 0.1, 0.66, 0.05), M.RY(0.2), M.S(0.7, 0.12, 0.3)), BL, { mesh: 'soft', mat: 'cloth', matS: 0.5 }); }
  // the side table by the bed head
  box(-0.62, 0.3, -1.72, 0.4, 0.6, 0.4, BC, { mat: 'wood', matS: 0.5 }); put(M.mm(M.T(-0.68, 0.66, -1.7), M.S(0.07, 0.12, 0.07)), [0.82, 0.88, 0.9], { mesh: 'cyl32', spec: 1.2 }); box(-0.52, 0.61, -1.66, 0.1, 0.02, 0.05, [0.95, 0.95, 0.95], {});
  // posters, the shelf, the clock
  jQuad(M.mm(M.T(-1.965, 1.72, -1.25), M.RY(Math.PI / 2)), 0.48, 0.6, 'ik_post1', [1, 1, 1], {}); jQuad(M.mm(M.T(-1.965, 1.68, -0.52), M.RY(Math.PI / 2)), 0.46, 0.58, 'ik_post2', [1, 1, 1], {});
  pClock(-0.9, 2.15, -1.95, 'x', T, {});
  // the desk with the editing PC, the ring light, the chair with the backpack
  const DX = 1.72, DZ = -0.9; box(DX, 0.74, DZ, 0.52, 0.04, 1.5, [0.2, 0.2, 0.22], { spec: 0.5 }); for (const s of [-1, 1]) box(DX, 0.37, DZ + s * 0.72, 0.48, 0.74, 0.04, [0.15, 0.15, 0.16], {});
  box(1.9, 1.08, DZ, 0.04, 0.36, 0.64, [0.06, 0.06, 0.07], { spec: 0.6 }); box(1.92, 0.86, DZ, 0.05, 0.2, 0.06, [0.1, 0.1, 0.11], {}); box(1.9, 0.765, DZ, 0.18, 0.01, 0.24, [0.1, 0.1, 0.11], {}); const mk = o.mon === undefined ? (nt ? 0.18 : 0.5) : o.mon;
  jQuad(M.mm(M.T(1.877, 1.08, DZ), M.RY(-Math.PI / 2)), 0.6, 0.33, 'ik_mon', [1, 1, 1], { em: mk }); if (mk > 0.05) L.push({ p: [1.6, 1.1, DZ], r: 1.8, c: [0.6, 0.72, 1], i: 0.8 * mk });
  box(1.6, 0.77, DZ, 0.16, 0.02, 0.44, [0.12, 0.12, 0.13], {}); ball([1.6, 0.775, DZ + 0.36], 0.025, [0.12, 0.12, 0.13], {}); box(1.72, 0.26, DZ + 0.5, 0.22, 0.48, 0.44, [0.08, 0.08, 0.09], { spec: 0.7 });
  for (const [dy, c] of [[0.36, [0.7, 0.3, 1]], [0.18, [0.2, 0.8, 1]]]) put(M.mm(M.T(1.605, dy, DZ + 0.5), M.RY(Math.PI / 2), M.S(0.12, 0.12, 0.02)), c, { mesh: 'ring', em: 1.4, noShadow: 1 });
  tube([1.45, 0, 0.35], [1.45, 1.55, 0.35], 0.015, [0.1, 0.1, 0.1], { stud: 0 }); for (const [a, b] of [[0.2, 0], [-0.1, 0.18], [-0.1, -0.18]]) tube([1.45, 0.02, 0.35], [1.45 + a, 0, 0.35 + b], 0.012, [0.1, 0.1, 0.1], { stud: 0 }); put(M.mm(M.T(1.45, 1.62, 0.35), M.RY(Math.PI / 2), M.S(0.36, 0.36, 0.03)), [0.98, 0.98, 1], { mesh: 'ring', em: nt ? 0.05 : 0.3, noShadow: 1 });
  tube([1.95, 0.76, DZ - 0.6], [1.75, 1.15, DZ - 0.5], 0.01, [0.1, 0.1, 0.1], { stud: 0 }); tube([1.75, 1.15, DZ - 0.5], [1.55, 1.12, DZ - 0.38], 0.01, [0.1, 0.1, 0.1], { stud: 0 }); put(M.mm(M.T(1.55, 1.09, DZ - 0.38), M.S(0.05, 0.1, 0.05)), [0.15, 0.15, 0.16], { mesh: 'pill', spec: 0.8 });
  { const cx = 1.05, cz = DZ - 0.05; box(cx, 0.48, cz, 0.46, 0.08, 0.46, [0.12, 0.12, 0.14], { mesh: 'rbox', mat: 'cloth', matS: 0.3 }); box(cx - 0.24, 0.85, cz, 0.08, 0.7, 0.46, [0.12, 0.12, 0.14], { mesh: 'rbox', mat: 'cloth', matS: 0.3 }); tube([cx, 0.44, cz], [cx, 0.12, cz], 0.025, [0.3, 0.3, 0.32], { stud: 0 });
    for (let i = 0; i < 5; i++) { const a = i * 1.2566; tube([cx, 0.1, cz], [cx + Math.cos(a) * 0.3, 0.05, cz + Math.sin(a) * 0.3], 0.018, [0.2, 0.2, 0.22], { stud: 0 }); } if (!o.noPack) put(M.mm(M.T(cx + 0.02, 0.66, cz), M.S(0.32, 0.36, 0.22)), [0.14, 0.15, 0.18], { mesh: 'soft', mat: 'cloth', matS: 0.4 }); }
  box(1.85, 1.75, DZ, 0.26, 0.03, 1.3, [0.36, 0.24, 0.16], { mat: 'wood', matS: 0.5 }); { const rr = rng(8); for (let i = 0; i < 9; i++) box(1.86, 1.86, DZ - 0.55 + i * 0.07, 0.18, 0.18 + rr() * 0.06, 0.05, [[0.7, 0.2, 0.2], [0.2, 0.4, 0.7], [0.85, 0.7, 0.2], [0.25, 0.55, 0.3]][i % 4], {}); for (let i = 0; i < 3; i++) put(M.mm(M.T(1.86, 1.84, DZ + 0.2 + i * 0.14), M.S(0.06, 0.16, 0.06)), [[0.95, 0.5, 0.15], [0.3, 0.3, 0.9], [0.95, 0.85, 0.2]][i], { mesh: 'pill', spec: 0.9 }); }
  // the wardrobe with the school uniform hanging on it, the door, a rug, the ceiling light, the fan
  box(-1.4, 0.95, 1.74, 1.0, 1.9, 0.5, [0.45, 0.3, 0.18], { mat: 'wood', matS: 0.6, spec: 0.3 }); box(-1.4, 0.95, 1.485, 0.01, 1.8, 0.01, [0.2, 0.12, 0.08], {}); for (const s of [-1, 1]) box(-1.4 + s * 0.06, 1.0, 1.48, 0.02, 0.12, 0.02, EC.BRASS, { spec: 1 });
  tube([-1.12, 1.62, 1.46], [-1.12, 1.52, 1.42], 0.006, [0.6, 0.6, 0.62], { stud: 0 }); put(M.mm(M.T(-1.12, 1.25, 1.43), M.S(0.42, 0.52, 0.04)), [0.95, 0.95, 0.93], { mesh: 'rbox', mat: 'cloth', matS: 0.3 }); box(-1.12, 1.47, 1.405, 0.14, 0.08, 0.01, [0.96, 0.96, 0.94], {});
  eDoor(2.05, 0.6, 1.5, 2.1, 0, -1, { col: [0.5, 0.34, 0.2] }); box(0.2, 0.006, 0.4, 1.5, 0.012, 1.1, [0.55, 0.32, 0.26], { mat: 'carpet', matS: 0.6 });
  box(0, 2.67, 0.2, 1.22, 0.05, 0.12, [0.95, 0.95, 0.95], { em: 0 }); ikFan(ROOM.FAN[0], ROOM.FAN[1], T); put(M.mm(M.T(0.6, 0.16, 1.3), M.S(0.32, 0.32, 0.22)), [0.2, 0.22, 0.26], { mesh: 'soft', mat: 'cloth', matS: 0.4 });
  if (o.phoneOnBed) { const q = o.phoneOnBed, bz2 = q.buzz ? Math.sin(T * 90) * 0.0025 * q.buzz : 0; ikPhone([bx + 0.52 + bz2, 0.565, -0.4], M.mm(M.RX(-Math.PI / 2), M.RZ(0.3)), q.scr, { em: q.em === undefined ? 0.8 : q.em, glow: q.glow, L, cam }); }
  if (!nt) { const s = o.sun === undefined ? 1 : o.sun; for (let i = 0; i < 6; i++) hazeB([0.65 + Math.sin(T * 0.3 + i) * 0.1, 1.0 - i * 0.04, -1.2 + i * 0.35], 0.8, 1.6, [1, 0.86, 0.6], 0.035 * s, cam, { add: 1, noFog: 1 });
    for (let i = 0; i < 18; i++) { const r2 = rng(i + 30), ph = r2() * 6; glowB([0.2 + r2() * 1.0 + Math.sin(T * 0.4 + ph) * 0.1, 0.9 + r2() * 1.1 + Math.sin(T * 0.3 + ph) * 0.06, -1.4 + r2() * 1.6], 0.012, [1, 0.95, 0.8], 0.8 * s, cam); } }
  return { L }; }
