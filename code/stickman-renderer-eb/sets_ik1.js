// ANG BABAE SA ISAWAN - sets, part 1: the corner by the school (school wall and gate, the isaw stall, the sari-sari store across the side street).
// Main road runs along x (z -3.5 .. 3.5). School sidewalk z -3.5 .. -6.6 (top y 0.15), school wall at z = -6.75, gate centre x = -3. Side street x 5.6 .. 9.8 going north.
'use strict';
const IK = { STALL: [3.6, 0.15, -5.25], GRILL: [3.75, 1.16, -4.95], STOOL: [2.0, 0.15, -4.5], STOOL2: [2.85, 0.15, -4.05], TABLE: [2.42, 0.15, -4.4], VEND: [3.75, -6.02], POLE: [5.75, -3.8], GATE: [-3, -6.75] };
const IK_BAMBOO = [0.62, 0.53, 0.3], IK_TARP = [0.16, 0.34, 0.6];
// a broad tropical tree (acacia / mango): a forked trunk and a canopy of many leaf lumps
function ikTree(x, z, s, seed, dark) { const r = rng(seed * 13 + 5), m = M.mm(M.T(x, 0, z), M.RY(r() * 6), M.S(s)), bk = { mesh: 'cyl', mat: 'bark', matS: 0.5 }, tc = [0.3, 0.22, 0.15];
  put(M.mm(m, M.T(0, 1.3, 0), M.S(0.36, 2.6, 0.36)), tc, bk); for (const [rz, ry, l] of [[0.55, 0, 1.6], [-0.6, 1.3, 1.5], [0.5, 2.6, 1.3], [-0.4, 4.0, 1.2]]) put(M.mm(m, M.T(0, 2.5, 0), M.RY(ry), M.RZ(rz), M.T(0, l / 2, 0), M.S(0.17, l, 0.17)), tc, bk);
  const dk = dark ? 0.7 : 1; for (let i = 0; i < 14; i++) { const a = r() * 6.283, d = r() * 1.9, bx = Math.cos(a) * d, bz = Math.sin(a) * d, by = 3.6 + r() * 1.5 - d * 0.25, w = 1.3 + r() * 1.1, k = (0.8 + r() * 0.45) * dk;
    put(M.mm(m, M.T(bx, by, bz), M.RY(r() * 6), M.S(w, w * 0.72, w)), [0.17 * k, 0.33 * k, 0.12 * k], { mesh: 'ball', mat: 'leaf', matS: 0.7 }); } }
// a far ring of buildings and trees so no horizon is ever empty (fog softens it)
function ikSkyline(cx, cz, seed, R0) { const r = rng(seed), C = [[0.62, 0.6, 0.56], [0.55, 0.58, 0.6], [0.66, 0.62, 0.54], [0.5, 0.52, 0.5]]; R0 = R0 || 58;
  for (let i = 0; i < 56; i++) { const a = i / 56 * 6.283 + r() * 0.08, R = R0 + r() * 28, h = 4 + r() * 14 + (i % 7 === 0 ? 10 : 0), w = 5 + r() * 9; box(cx + Math.cos(a) * R, h / 2 - 0.3, cz + Math.sin(a) * R, w, h, w * 0.8, C[i % 4], { noShadow: 1, mat: 'block', matS: 3 }); }
  for (let i = 0; i < 70; i++) { const a = r() * 6.283, R = R0 * 0.75 + r() * 10, s = 2.5 + r() * 3; ball([cx + Math.cos(a) * R, s * 0.9, cz + Math.sin(a) * R], s, [0.14, 0.26, 0.11], { noShadow: 1, mat: 'leaf', matS: 1 }); } }
// a plain house front for the side streets. front toward +z (ry turns it)
function ikHouse(x, z, ry, w, h, seed, nt) { const r = rng(seed), C = [[0.8, 0.72, 0.58], [0.68, 0.76, 0.72], [0.84, 0.8, 0.7], [0.74, 0.66, 0.7], [0.78, 0.82, 0.68]][seed % 5], m = M.mm(M.T(x, 0, z), M.RY(ry)), P = jP(m);
  P(0, h / 2, -2.5, w, h, 5, C, { mat: seed % 2 ? 'block' : 'stucco', matS: 0.7 }); put(M.mm(m, M.T(0, h + 0.55, -2.5), M.RY(Math.PI / 2), M.S(5.4, 1.1, w + 0.4)), [[0.42, 0.3, 0.26], [0.32, 0.36, 0.42], [0.5, 0.2, 0.16]][seed % 3], { mesh: 'prism', mat: 'roof', matS: 1 });
  for (const wx of [-w * 0.25, w * 0.25]) P(wx, h * 0.6, 0.02, 1.0, 0.9, 0.04, nt && r() > 0.4 ? [1, 0.8, 0.5] : [0.2, 0.25, 0.3], { em: nt ? 0.6 : 0, spec: 0.9 }); P(0, 1.0, 0.03, 0.9, 2.0, 0.04, [0.45, 0.3, 0.2], { mat: 'planks', matS: 0.5 });
  P(0, 0.6, 1.2, w, 1.2, 0.12, [0.84, 0.82, 0.76], { mat: 'stucco', matS: 0.5 }); jPot(x + Math.cos(ry) * (w * 0.3), z - Math.sin(ry) * (w * 0.3) + Math.cos(ry) * 0.9, 0.9, 0, seed, seed % 2 ? [0.95, 0.35, 0.55] : 0); }
// a monobloc stool. col: plastic colour
function ikStool(x, y, z, col, ry) { const m = M.mm(M.T(x, y, z), M.RY(ry || 0)); put(M.mm(m, M.T(0, 0.43, 0), M.S(0.34, 0.035, 0.34)), col, { mesh: 'cyl32', spec: 0.7 }); put(M.mm(m, M.T(0, 0.405, 0), M.S(0.3, 0.03, 0.3)), col.map(v => v * 0.8), { mesh: 'cyl32' });
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.785, cx = Math.cos(a), cz = Math.sin(a); tube(M.pt(m, [cx * 0.11, 0.41, cz * 0.11]), M.pt(m, [cx * 0.17, 0, cz * 0.17]), 0.022, col, { stud: 0, spec: 0.6 }); } }
// the low plastic table
function ikTable(x, y, z, col) { box(x, y + 0.5, z, 0.62, 0.03, 0.62, col, { mesh: 'rbox', spec: 0.6 }); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) tube([x + a * 0.26, y + 0.49, z + b * 0.26], [x + a * 0.28, y, z + b * 0.28], 0.02, col, { stud: 0 }); }
// one stick on the grill. kind: 'isaw' | 'bbq' | 'hotdog' | 'betamax'. p = middle of the meat, along z. char 0..1
function ikSkewer(p, kind, char, len, yaw) { ikSkewerAt(M.mm(M.T(p[0], p[1], p[2]), M.RY(yaw || 0)), kind, char, len); }
function ikSkewerAt(m, kind, char, len) { const L2 = (len || 0.32) / 2; tube(M.pt(m, [0, 0, -L2]), M.pt(m, [0, 0, L2 + 0.05]), 0.0045, [0.82, 0.72, 0.5], { stud: 0, noShadow: 1 });
  const k = 1 - 0.45 * (char || 0);
  if (kind === 'isaw') for (let i = 0; i < 7; i++) { const z = -0.1 + i * 0.033, a = (i % 2 ? 0.7 : -0.7); put(M.mm(m, M.T(0, 0.006 * (i % 2), z), M.RY(a), M.RZ(1.57), M.S(0.022, 0.036, 0.022)), [0.6 * k, 0.43 * k, 0.27 * k], { mesh: 'pill', spec: 0.5, noShadow: 1 }); }
  if (kind === 'bbq') for (let i = 0; i < 4; i++) put(M.mm(m, M.T(0, 0, -0.09 + i * 0.055), M.RY(i * 0.5), M.S(0.03, 0.024, 0.032)), [0.5 * k, 0.17 * k, 0.08 * k], { mesh: 'rbox', spec: 0.9, noShadow: 1 });
  if (kind === 'hotdog') put(M.mm(m, M.T(0, 0, 0), M.RX(1.57), M.S(0.026, 0.15, 0.026)), [0.82 * k, 0.2 * k, 0.12 * k], { mesh: 'pill', spec: 0.8, noShadow: 1 });
  if (kind === 'betamax') for (let i = 0; i < 3; i++) put(M.mm(m, M.T(0, 0, -0.06 + i * 0.06), M.S(0.03, 0.024, 0.034)), [0.2 * k, 0.07 * k, 0.07 * k], { mesh: 'rbox', spec: 0.4, noShadow: 1 }); }
// a tricycle (motorbike + covered sidecar). front toward ry
function ikTrike(x, z, ry, col) { const m = M.mm(M.T(x, 0, z), M.RY(ry)), P = jP(m), K = [0.05, 0.05, 0.055], C = col || [0.12, 0.42, 0.66], wh = (lx, lz) => { put(M.mm(m, M.T(lx, 0.3, lz), M.RZ(1.5708), M.S(0.56, 0.12, 0.56)), K, { mesh: 'cyl32' }); put(M.mm(m, M.T(lx + 0.065 * Math.sign(lx || 1), 0.3, lz), M.RZ(1.5708), M.S(0.28, 0.02, 0.28)), [0.7, 0.7, 0.72], { mesh: 'cyl32', spec: 1 }); };
  wh(-0.55, 0.75); wh(-0.55, -0.55); wh(0.55, -0.1); P(-0.55, 0.62, 0.1, 0.24, 0.32, 1.25, [0.1, 0.1, 0.11], { mesh: 'rbox', spec: 0.8 }); P(-0.55, 0.86, -0.05, 0.3, 0.12, 0.62, [0.08, 0.08, 0.08], { mat: 'cloth', matS: 0.3 }); tube(m && M.pt(m, [-0.55, 0.62, 0.62]), M.pt(m, [-0.55, 1.1, 0.75]), 0.025, [0.6, 0.6, 0.62], { stud: 0 }); tube(M.pt(m, [-0.85, 1.12, 0.75]), M.pt(m, [-0.25, 1.12, 0.75]), 0.018, [0.2, 0.2, 0.2], { stud: 0 });
  P(0.35, 0.78, -0.08, 0.95, 0.84, 1.55, C, { mesh: 'rbox', spec: 0.9 }); P(0.35, 1.42, -0.2, 0.96, 0.06, 1.3, C.map(v => v * 0.8), { spec: 0.6 }); P(0.35, 1.62, -0.15, 1.08, 0.05, 1.7, [0.85, 0.85, 0.84], { spec: 0.7 }); for (const s of [-1, 1]) tube(M.pt(m, [0.35 + s * 0.45, 1.1, 0.62]), M.pt(m, [0.35 + s * 0.48, 1.6, 0.62]), 0.02, [0.7, 0.7, 0.72], { stud: 0 });
  P(0.35, 1.08, 0.7, 0.8, 0.4, 0.03, [0.12, 0.17, 0.22], { spec: 0.95 }); P(0.81, 0.85, -0.1, 0.02, 0.28, 0.9, [0.95, 0.95, 0.9], {}); P(0.82, 0.85, -0.1, 0.012, 0.18, 0.7, [0.85, 0.2, 0.18], {}); }
// a two-storey school block: classrooms behind a covered corridor. x0..x1, front of the corridor at z = zf (the rooms are at z < zf - 2.4). o: { floors, col, trim, doors: [[x, tex]] }
function ikSchool(x0, x1, zf, o) { o = o || {}; const n = o.floors || 2, H = 3.3, cw = o.col || [0.9, 0.86, 0.72], tr = o.trim || [0.22, 0.48, 0.32], zb = zf - 2.4, len = x1 - x0, cx = (x0 + x1) / 2, D = o.depth || 7;
  box(cx, n * H / 2, zb - D / 2, len, n * H, D, cw, { mat: 'stucco', matS: 0.8 }); box(cx, n * H + 0.1, zf - D / 2 - 1.2, len + 0.6, 0.2, D + 2.8, [0.5, 0.5, 0.5], { mat: 'concrete', matS: 1 });
  put(M.mm(M.T(cx, n * H + 0.75, zf - D / 2 - 1.2), M.RY(Math.PI / 2), M.S(D + 3.2, 1.1, len + 0.8)), [0.52, 0.2, 0.16], { mesh: 'prism', mat: 'roof', matS: 1.3 });
  for (let f = 0; f < n; f++) { const y0 = f * H; box(cx, y0 + 0.08, zf - 1.2, len, 0.16, 2.4, [0.66, 0.65, 0.62], { mat: 'concrete', matS: 0.9 }); if (f > 0) { box(cx, y0 + 0.55, zf - 0.05, len, 1.0, 0.1, cw, { mat: 'stucco', matS: 0.8 }); box(cx, y0 + 1.08, zf - 0.05, len + 0.1, 0.08, 0.2, tr, {}); }
    box(cx, y0 + H - 0.15, zf - 1.2, len, 0.3, 2.4, [0.8, 0.78, 0.72], { mat: 'stucco', matS: 0.8 }); box(cx, y0 + 0.5, zb + 0.02, len, 1.0, 0.04, tr, { mat: 'stucco', matS: 0.6 });
    for (let x = x0 + 0.3; x <= x1 - 0.2; x += 4) box(x, y0 + H / 2, zf - 0.15, 0.3, H, 0.3, cw, { mat: 'stucco', matS: 0.6 });
    for (let x = x0 + 1.5; x < x1 - 1; x += 4) { const isDoor = Math.round((x - x0) / 4) % 2 === 0; if (isDoor) { box(x + 0.6, y0 + 1.05, zb + 0.06, 0.95, 2.1, 0.06, [0.4, 0.26, 0.16], { mat: 'planks', matS: 0.6, spec: 0.3 }); box(x + 0.95, y0 + 1.05, zb + 0.1, 0.05, 0.05, 0.05, EC.BRASS, { spec: 1 }); }
      const wx = isDoor ? x + 2.1 : x + 1.2; box(wx, y0 + 1.75, zb + 0.04, 1.6, 1.1, 0.04, [0.2, 0.26, 0.3], { spec: 0.9 }); for (let i = 0; i < 6; i++) box(wx - 0.7 + i * 0.28, y0 + 1.75, zb + 0.08, 0.025, 1.1, 0.025, [0.2, 0.3, 0.24], {}); box(wx, y0 + 1.2, zb + 0.08, 1.7, 0.05, 0.08, [0.85, 0.85, 0.8], {}); }
    if (f > 0) for (let x = x0 + 0.5; x < x1; x += 0.35) box(x, y0 + 0.62, zf + 0.02, 0.025, 0.4, 0.025, [0.2, 0.3, 0.24], { noShadow: 1 }); }
  for (const [x, tex] of (o.doors || [])) jQuad(M.mm(M.T(x, 2.45, zb + 0.08)), 0.7, 0.22, tex, [1, 1, 1], {}); }
// sari-sari snack strips behind the grill: little coloured sachets
function ikSachets(x0, x1, y0, y1, z, seed, em) { const r = rng(seed), C = [[0.9, 0.2, 0.15], [0.95, 0.75, 0.1], [0.15, 0.45, 0.85], [0.2, 0.7, 0.3], [0.95, 0.45, 0.1], [0.7, 0.2, 0.6], [0.95, 0.95, 0.9]];
  for (let x = x0; x < x1; x += 0.13) { const c = C[Math.floor(r() * C.length)]; for (let y = y1; y > y0; y -= 0.15) put(M.mm(M.T(x + (r() - 0.5) * 0.02, y, z), M.RZ((r() - 0.5) * 0.15), M.S(0.1, 0.13, 0.01)), c, { em: em || 0, spec: 0.6, noShadow: 1 }); tube([x, y1 + 0.08, z], [x, y0, z], 0.003, [0.8, 0.8, 0.8], { stud: 0, noShadow: 1 }); } }
// o: { night: 1 (today) | 0 (dusk, a year and a half ago), grill: ember brightness, bulb, lamp, plate (things on her table) }
function street(T, cam, o) { o = o || {}; const L = [], r = rng(31), nt = o.night ? 1 : 0, CON = [0.62, 0.61, 0.58], SW = 0.15;
  box(0, -0.05, -10, 200, 0.1, 200, [0.3, 0.3, 0.31], { mat: 'asphalt', matS: 1.6 });
  for (let x = -40; x < 5; x += 3) box(x, 0.004, 0, 1.6, 0.008, 0.12, [0.86, 0.84, 0.76], { noShadow: 1 });
  for (let x = -3.9; x <= -2.1; x += 0.36) box(x, 0.004, 1.8, 0.2, 0.008, 3.0, [0.86, 0.84, 0.76], { noShadow: 1 });   // the school crossing
  // sidewalks and curbs
  box(-17.2, SW / 2, -5.05, 45.6, SW, 3.1, CON, { mat: 'concrete', matS: 1.2 }); box(-17.2, SW / 2, -3.55, 45.6, SW + 0.01, 0.12, [0.72, 0.7, 0.66], { mat: 'concrete', matS: 0.5 });
  box(5.0, SW / 2, -18.2, 1.2, SW, 23.2, CON, { mat: 'concrete', matS: 1.2 }); box(10.5, SW / 2, -17.2, 1.4, SW, 27.4, CON, { mat: 'concrete', matS: 1.2 }); box(25.6, SW / 2, -4.05, 31.6, SW, 1.1, CON, { mat: 'concrete', matS: 1.2 });
  box(0, SW / 2, 4.6, 90, SW, 2.2, CON, { mat: 'concrete', matS: 1.2 }); box(0, SW / 2, 3.55, 90, SW + 0.01, 0.12, [0.72, 0.7, 0.66], {});
  box(-10, 0.006, -3.35, 0.5, 0.012, 0.3, [0.12, 0.12, 0.12], { noShadow: 1 }); put(M.mm(M.T(1.2, 0.003, 1.2), M.S(0.7, 0.006, 0.7)), [0.22, 0.22, 0.23], { mesh: 'cyl32', mat: 'metal', matS: 0.3, spec: 0.8 });
  // ---- the school: wall with pillars, the gate with its sign, the guard house, two school blocks and big trees behind
  const WC = [0.76, 0.73, 0.63], WG = [0.2, 0.42, 0.28];
  const wallSeg = (a, b) => { box((a + b) / 2, SW + 1.15, -6.75, b - a, 2.3, 0.25, WC, { mat: 'stucco', matS: 0.7 }); box((a + b) / 2, SW + 0.35, -6.6, b - a, 0.7, 0.06, WG, { mat: 'stucco', matS: 0.5 }); box((a + b) / 2, SW + 2.35, -6.75, b - a + 0.1, 0.1, 0.36, [0.8, 0.78, 0.7], {});
    for (let x = a; x <= b + 0.01; x += 3) { box(x, SW + 1.25, -6.75, 0.42, 2.5, 0.42, WC, { mat: 'stucco', matS: 0.6 }); box(x, SW + 2.55, -6.75, 0.5, 0.1, 0.5, [0.8, 0.78, 0.7], {}); }
    for (let x = a + 0.2; x < b; x += 0.25) tube([x, SW + 2.4, -6.75], [x, SW + 2.75, -6.75], 0.01, [0.12, 0.2, 0.15], { stud: 0, noShadow: 1 }); };
  wallSeg(-40, -5.6); wallSeg(-0.4, 5.0); box(5.15, SW + 1.15, -18.4, 0.25, 2.3, 23.3, WC, { mat: 'stucco', matS: 0.7 }); box(5.0, SW + 0.35, -18.4, 0.06, 0.7, 23.3, WG, {});
  jQuad(M.mm(M.T(-13, SW + 1.25, -6.6)), 6, 1.9, 'ik_mural', [1, 1, 1], {});
  for (const x of [-5.3, -0.7]) { box(x, 1.85, -6.75, 0.62, 3.7, 0.62, [0.82, 0.8, 0.72], { mat: 'stucco', matS: 0.6 }); box(x, 3.75, -6.75, 0.72, 0.12, 0.72, WG, {}); }
  box(-3, 3.95, -6.75, 5.3, 0.9, 0.36, WG, { mat: 'stucco', matS: 0.6 }); jQuad(M.mm(M.T(-3, 3.95, -6.56)), 4.6, 0.78, 'ik_gate', [1, 1, 1], { em: 0.06 + 0.12 * nt });
  for (const s of [-1, 1]) { const hx = -3 + s * 2.0, gm = M.mm(M.T(hx, SW, -6.8), M.RY(s * 1.25)); for (let i = 0; i <= 10; i++) put(M.mm(gm, M.T(-s * i * 0.18, 0.95, 0), M.S(0.025, 1.8, 0.025)), [0.15, 0.3, 0.22], { mesh: 'cyl', spec: 0.8 }); for (const y of [0.1, 0.95, 1.8]) put(M.mm(gm, M.T(-s * 0.9, y, 0), M.S(1.85, 0.05, 0.04)), [0.15, 0.3, 0.22], { spec: 0.8 }); }
  box(-3, 0.06, -9, 4, 0.12, 4.5, [0.66, 0.65, 0.6], { mat: 'concrete', matS: 1 }); box(-0.4, 1.3, -8.4, 1.6, 2.6, 1.6, [0.86, 0.84, 0.76], { mat: 'stucco', matS: 0.6 }); box(-0.4, 1.6, -7.59, 1.0, 0.7, 0.04, [0.2, 0.26, 0.3], { spec: 0.9, em: 0.25 * nt }); box(-0.4, 2.65, -8.4, 1.9, 0.12, 1.9, [0.4, 0.2, 0.16], {});
  ikSchool(-26, 4, -12, { floors: 2 }); ikSchool(-4, 4, -26, { floors: 3, col: [0.86, 0.82, 0.66] });
  ikTree(-9.5, -9.2, 1.6, 3); ikTree(2.2, -10.2, 1.35, 7); ikTree(-19, -9.4, 1.5, 11); ikTree(-28, -8.8, 1.2, 5);
  // ---- the isaw stall: a blue cart with a charcoal grill, a blue tarp on bamboo poles, the bulb, a cooler and the charcoal sack
  { const S = IK.STALL, P = jP(M.T(S[0], S[1], S[2])), MET = { mat: 'metal', matS: 0.4, spec: 0.9 };
    P(0, 0.88, 0, 1.9, 0.04, 0.62, [0.7, 0.71, 0.72], MET); P(0, 0.5, 0, 1.84, 0.72, 0.56, [0.18, 0.38, 0.6], { mat: 'metal', matS: 0.3, spec: 0.6 }); P(0, 0.5, 0.285, 1.7, 0.6, 0.01, [0.2, 0.42, 0.66], { spec: 0.5 });
    for (const s of [-1, 1]) { put(M.mm(M.T(S[0] + s * 0.86, S[1] + 0.27, S[2]), M.RZ(1.5708), M.S(0.54, 0.06, 0.54)), [0.06, 0.06, 0.06], { mesh: 'cyl32' }); put(M.mm(M.T(S[0] + s * 0.86, S[1] + 0.27, S[2]), M.RZ(1.5708), M.S(0.3, 0.07, 0.3)), [0.65, 0.65, 0.68], { mesh: 'cyl32', spec: 1 }); }
    jQuad(M.mm(M.T(S[0] - 0.35, S[1] + 0.52, S[2] + 0.295)), 0.62, 0.36, 'ik_isaw', [1, 1, 1], {});
    // the grill: an iron trough of embers, the grate, the sticks
    const G = IK.GRILL, k = (o.grill === undefined ? 1 : o.grill) * (0.85 + 0.1 * Math.sin(T * 7.1) + 0.05 * Math.sin(T * 13.7));
    box(G[0], G[1] - 0.09, G[2], 1.2, 0.12, 0.27, [0.08, 0.075, 0.07], { mat: 'metal', matS: 0.3, spec: 0.5 }); box(G[0], G[1] - 0.045, G[2], 1.12, 0.02, 0.2, [0.9, 0.28, 0.06], { em: 0.55 * k, noShadow: 1 });
    for (let i = 0; i < 70; i++) { const hot = r(), ph = r() * 6; ball([G[0] - 0.53 + r() * 1.06, G[1] - 0.035 + r() * 0.012, G[2] - 0.085 + r() * 0.17], 0.014 + r() * 0.012, hot > 0.62 ? [1, 0.42, 0.12] : [0.09, 0.08, 0.075], { em: hot > 0.62 ? (1.2 + 1.3 * hot) * k * (0.75 + 0.25 * Math.sin(T * 3 + ph)) : 0, stud: 0, noShadow: 1, mat: hot > 0.62 ? undefined : 'bark', matS: 0.2 }); }
    for (let i = 0; i < 9; i++) tube([G[0] - 0.58, G[1] - 0.008, G[2] - 0.11 + i * 0.0275], [G[0] + 0.58, G[1] - 0.008, G[2] - 0.11 + i * 0.0275], 0.003, [0.25, 0.24, 0.22], { stud: 0, noShadow: 1 });
    const kinds = ['isaw', 'isaw', 'bbq', 'isaw', 'hotdog', 'isaw', 'isaw', 'bbq', 'isaw', 'betamax', 'isaw', 'isaw', 'bbq', 'isaw']; kinds.forEach((kd, i) => ikSkewer([G[0] - 0.5 + i * 0.077, G[1] + 0.012, G[2] + 0.01], kd, 0.3 + 0.5 * ((i * 7) % 5) / 4, 0.32, (i % 3 - 1) * 0.03));
    if (k > 0.05) { L.push({ p: [G[0], G[1] + 0.1, G[2] + 0.1], r: 2.6, c: [1, 0.45, 0.15], i: 1.6 * k }); glowB([G[0], G[1] + 0.02, G[2]], 1.4, [1, 0.4, 0.1], 0.18 * k, cam);
      for (let i = 0; i < 7; i++) { const age = (T * 0.32 + i / 7 + 0.13) % 1, p = [G[0] - 0.3 + 0.12 * i + Math.sin(T * 0.8 + i * 1.7) * 0.12 + age * 0.35, G[1] + 0.12 + age * 1.9, G[2] + Math.cos(T * 0.6 + i) * 0.08 - age * 0.15], s = 0.35 + 1.5 * age;
        putB(billboard(p, s, s * 1.15, cam), nt ? [0.62, 0.62, 0.66] : [0.82, 0.74, 0.68], 0.16 * (1 - age) * Math.min(1, age * 6), { tex: TX.soft }); }
      for (let i = 0; i < 6; i++) { const age = (T * 0.9 + i / 6) % 1; glowB([G[0] - 0.4 + i * 0.16 + Math.sin(T * 3 + i) * 0.05, G[1] + 0.05 + age * 0.8, G[2] + Math.sin(T * 2.3 + i * 2) * 0.06], 0.035, [1, 0.6, 0.2], 1.6 * (1 - age) * k, cam); } }
    // left of the grill: vinegar jars, a basin of raw sticks
    for (let i = 0; i < 3; i++) { const x = S[0] - 0.85 + i * 0.13; put(M.mm(M.T(x, S[1] + 0.98, S[2] + 0.12), M.S(0.1, 0.16, 0.1)), [0.66, 0.5, 0.28], { mesh: 'cyl32', spec: 1.2 }); put(M.mm(M.T(x, S[1] + 1.065, S[2] + 0.12), M.S(0.11, 0.025, 0.11)), [0.9, 0.2, 0.15], { mesh: 'cyl32' }); for (let j = 0; j < 4; j++) ball([x - 0.02 + j * 0.013, S[1] + 0.95 + j * 0.02, S[2] + 0.16], 0.01, [0.9, 0.85, 0.75], { stud: 0, noShadow: 1 }); }
    put(M.mm(M.T(S[0] - 0.55, S[1] + 0.93, S[2] - 0.12), M.S(0.36, 0.07, 0.26)), [0.85, 0.85, 0.88], { mesh: 'cyl32', spec: 1 }); for (let i = 0; i < 8; i++) ikSkewer([S[0] - 0.62 + i * 0.02, S[1] + 0.98, S[2] - 0.12], i % 3 ? 'isaw' : 'bbq', 0, 0.26, Math.PI / 2 + (i - 4) * 0.05);
    // tarp roof on bamboo, the bulb under it
    for (const [dx, dz, h] of [[-1.05, -0.55, 2.55], [1.05, -0.55, 2.55], [-1.05, 0.75, 2.3], [1.05, 0.75, 2.3]]) tube([S[0] + dx, S[1], S[2] + dz], [S[0] + dx, S[1] + h, S[2] + dz], 0.035, IK_BAMBOO, { stud: 0 });
    put(M.mm(M.T(S[0], S[1] + 2.45, S[2] + 0.1), M.RX(0.18), M.S(2.5, 0.02, 1.62)), IK_TARP, { mat: 'cloth', matS: 0.6 }); put(M.mm(M.T(S[0], S[1] + 2.28, S[2] + 0.92), M.S(2.5, 0.22, 0.015)), IK_TARP.map(v => v * 0.9), { mat: 'cloth', matS: 0.6 });
    jBulb([S[0] + 0.15, S[1] + 2.05, S[2] + 0.15], T, L, cam, o.bulb === undefined ? 1 : o.bulb, 5, 1.7); tube([S[0] + 0.15, S[1] + 2.15, S[2] + 0.15], [S[0] + 0.15, S[1] + 2.42, S[2] + 0.15], 0.004, EC.BLK, { stud: 0 });
    box(S[0] + 1.25, S[1] + 0.22, S[2] - 0.75, 0.62, 0.44, 0.42, [0.94, 0.94, 0.92], { mesh: 'rbox', mat: 'plaster', matS: 0.4 }); put(M.mm(M.T(S[0] - 1.3, S[1] + 0.25, S[2] - 0.9), M.S(0.45, 0.5, 0.35)), [0.9, 0.88, 0.82], { mesh: 'soft', mat: 'cloth', matS: 0.5 });
    jBucket(S[0] - 1.6, S[2] - 0.95, [0.2, 0.55, 0.3]); ikStool(S[0] + 1.35, S[1], S[2] - 0.2, [0.2, 0.42, 0.75], 0.4); }
  // her table and the stools in front of the stall
  { const Tb = IK.TABLE; ikTable(Tb[0], Tb[1], Tb[2], [0.82, 0.16, 0.14]); ikStool(IK.STOOL[0], IK.STOOL[1], IK.STOOL[2], [0.85, 0.18, 0.15], 0.3); ikStool(IK.STOOL2[0], IK.STOOL2[1], IK.STOOL2[2], [0.2, 0.42, 0.75], -0.4);
    const top = Tb[1] + 0.52; put(M.mm(M.T(Tb[0] - 0.08, top, Tb[2] + 0.04), M.S(0.24, 0.012, 0.24)), [0.96, 0.96, 0.94], { mesh: 'cyl32' }); put(M.mm(M.T(Tb[0] + 0.14, top + 0.04, Tb[2] - 0.1), M.S(0.07, 0.09, 0.07)), [0.85, 0.88, 0.9], { mesh: 'cyl32', spec: 1.2 });
    if (o.plate !== 0) { ikSkewer([Tb[0] - 0.08, top + 0.02, Tb[2] + 0.04], 'isaw', 0.6, 0.26, 0.6); ikSkewer([Tb[0] - 0.1, top + 0.03, Tb[2] + 0.02], 'isaw', 0.5, 0.26, 0.9); }
    else tube([Tb[0] - 0.18, top + 0.012, Tb[2] + 0.02], [Tb[0] + 0.04, top + 0.012, Tb[2] + 0.1], 0.004, [0.82, 0.72, 0.5], { stud: 0 }); }
  // ---- the corner pole with the street light, more poles and the tangle of wires
  const p0 = jPole(IK.POLE[0], IK.POLE[1], -1, T, L, cam, { k: o.lamp === undefined ? 0.65 * nt : o.lamp }), p1 = jPole(-8, -3.8, 1, T, L, cam, { lamp: 0, trans: 0 }), p2 = jPole(-22, -3.8, 1, T, L, cam, { lamp: 0 }), p3 = jPole(19, -3.8, -1, T, L, cam, { k: 0.8 * nt, trans: 0 }), p4 = jPole(10.3, -16, 1, T, L, cam, { lamp: 0, trans: 0 });
  jWires(p0.top, p1.top, 8, { sag: 0.6 }); jWires(p1.top, p2.top, 8, { sag: 0.7 }); jWires(p0.top, p3.top, 8, { sag: 0.6 }); jWires(p0.top, p4.top, 8, { sag: 0.5, rows: [-0.3, 0.3] }); jWires(p2.top, [-38, 7.3, -3.8], 8, { sag: 0.7 });
  tube(p0.top, [IK.STALL[0] + 0.2, 2.55, IK.STALL[2] + 0.5], 0.008, EC.BLK, { stud: 0, noShadow: 1 }); box(IK.POLE[0] + 0.15, 1.6, IK.POLE[1], 0.16, 0.24, 0.12, [0.7, 0.7, 0.68], {});
  jSignPole(-7.0, -3.75, 0, 'ik_slow', 0.6, 0.6, 2.2);
  // ---- across the side street: the sari-sari store (yellow sign, grilled window full of snacks, tin awning), the house next to it
  { const x0 = 11.2, x1 = 17.4, zf = -4.6, cx = (x0 + x1) / 2, BC = [0.82, 0.8, 0.74];
    box(cx, 1.5 + SW, zf - 3, x1 - x0, 3, 6, BC, { mat: 'block', matS: 0.7 }); box(cx, 4.3 + SW, zf - 3.1, x1 - x0, 2.6, 5.8, [0.52, 0.38, 0.24], { mat: 'planks', matS: 0.7, spec: 0.25 }); put(M.mm(M.T(cx, 6.05 + SW, zf - 3.1), M.RY(Math.PI / 2), M.S(6.4, 0.9, x1 - x0 + 0.6)), [0.42, 0.44, 0.46], { mesh: 'prism', mat: 'roof', matS: 1 });
    for (const wx of [12.6, 15.8]) { box(wx, 4.4 + SW, zf - 0.18, 1.3, 1.1, 0.05, nt ? [0.95, 0.75, 0.45] : [0.2, 0.25, 0.3], { em: nt * 0.5, spec: 0.9 }); box(wx, 4.4 + SW, zf - 0.14, 1.36, 0.05, 0.06, [0.9, 0.9, 0.86], {}); box(wx, 4.4 + SW, zf - 0.14, 0.05, 1.12, 0.06, [0.9, 0.9, 0.86], {}); }
    jQuad(M.mm(M.T(13.8, 3.32 + SW, zf + 0.08)), 4.8, 1.03, 'ik_store', [1, 1, 1], { em: 0.05 + 0.15 * nt });
    box(13.5, 1.5 + SW, zf + 0.02, 3.4, 1.25, 0.04, [0.18, 0.15, 0.12], { em: 0.0 }); ikSachets(11.9, 15.1, 1.0 + SW, 2.05 + SW, zf + 0.08, 4, 0.12 * nt); for (let x = 11.85; x < 15.2; x += 0.12) box(x, 1.5 + SW, zf + 0.14, 0.018, 1.3, 0.018, [0.12, 0.12, 0.13], { spec: 0.8, noShadow: 1 });
    box(13.5, 0.88 + SW, zf + 0.25, 3.5, 0.06, 0.5, [0.55, 0.38, 0.22], { mat: 'planks', matS: 0.4 }); for (let i = 0; i < 6; i++) put(M.mm(M.T(12.1 + i * 0.5, 1.02 + SW, zf + 0.3), M.S(0.12, 0.22, 0.12)), [[0.2, 0.6, 0.85], [0.9, 0.3, 0.2], [0.2, 0.6, 0.3]][i % 3], { mesh: 'cyl32', spec: 1.1 });
    box(16.4, 1.1 + SW, zf + 0.03, 1.0, 2.2, 0.05, [0.5, 0.3, 0.2], { mat: 'planks', matS: 0.6 });
    put(M.mm(M.T(14.2, 2.85 + SW, zf + 0.65), M.RX(0.32), M.S(6.6, 0.03, 1.5)), [0.55, 0.57, 0.58], { mat: 'metal', matS: 1.5, spec: 0.8 }); for (const x of [11.4, 17.0]) tube([x, SW, zf + 1.25], [x, 2.62 + SW, zf + 1.25], 0.03, [0.4, 0.42, 0.44], { stud: 0 });
    if (nt) { box(14.0, 2.6 + SW, zf + 0.6, 1.2, 0.04, 0.06, [0.9, 1, 1], { em: 2.5 }); L.push({ p: [14, 2.3 + SW, zf + 0.8], r: 6, c: [0.85, 1, 0.95], i: 4 }); glowB([14, 2.6 + SW, zf + 0.6], 1.4, [0.8, 1, 0.95], 0.4, cam); }
    jBench(12.6, zf + 0.75, 0, 1.8); jCrate(15.6, SW, zf + 0.5, 0.1, [0.85, 0.15, 0.12], 1); jCrate(15.6, SW + 0.3, zf + 0.5, -0.1, [0.85, 0.15, 0.12], 1); jCrate(16.1, SW, zf + 0.55, 0.3, [0.15, 0.4, 0.75], 1); jPot(11.5, zf + 0.6, 1.1, T, 3, [0.95, 0.35, 0.55]); jPot(17.1, zf + 0.6, 1.0, T, 5, 0);
    box(21.2, 1.3 + SW, zf - 2.5, 7.4, 2.6, 5, [0.74, 0.78, 0.66], { mat: 'block', matS: 0.6 }); put(M.mm(M.T(21.2, 3.1 + SW, zf - 2.5), M.RY(Math.PI / 2), M.S(5.4, 1.1, 7.8)), [0.32, 0.36, 0.42], { mesh: 'prism', mat: 'roof', matS: 1 });
    box(21.2, 0.7 + SW, zf + 0.05, 7.4, 1.4, 0.15, [0.85, 0.83, 0.76], { mat: 'stucco', matS: 0.6 }); for (let x = 18.0; x < 24.6; x += 0.3) tube([x, 1.4 + SW, zf + 0.05], [x, 2.0 + SW, zf + 0.05], 0.012, [0.15, 0.15, 0.17], { stud: 0 }); for (let i = 0; i < 4; i++) jPot(18.5 + i * 1.6, zf + 0.35, 0.8, T, 10 + i, i % 2 ? [0.98, 0.8, 0.2] : 0); ikTree(22.5, -9.5, 1.1, 13); }
  // tricycles waiting at the corner and down the side street
  ikTrike(12.8, -2.75, -Math.PI / 2, [0.12, 0.42, 0.66]); ikTrike(15.6, -2.75, -Math.PI / 2, [0.75, 0.2, 0.16]); ikTrike(7.0, -10.5, Math.PI, [0.2, 0.5, 0.3]);
  // across the main road: a row of shopfronts so the far side is never empty
  { const C = [[0.78, 0.66, 0.5], [0.66, 0.74, 0.78], [0.82, 0.78, 0.7], [0.7, 0.62, 0.66], [0.76, 0.8, 0.68]]; for (let i = 0; i < 10; i++) { const x0 = -36 + i * 6.4, cx = x0 + 3.1, hh = 3 + (i % 3) * 1.4, c = C[i % 5];
      box(cx, hh / 2, 8.6, 6.1, hh, 6, c, { mat: i % 2 ? 'block' : 'stucco', matS: 0.7 }); box(cx, 1.3, 5.62, 4.4, 2.2, 0.05, nt ? [0.95, 0.78, 0.5] : [0.18, 0.2, 0.22], { em: nt * (i % 3 === 0 ? 0.6 : 0.15), spec: 0.8 });
      put(M.mm(M.T(cx, 2.75, 5.0), M.RX(-0.3), M.S(5.8, 0.03, 1.3)), [[0.75, 0.2, 0.16], [0.2, 0.42, 0.62], [0.55, 0.57, 0.58]][i % 3], { mat: 'metal', matS: 1.2, spec: 0.6 }); put(M.mm(M.T(cx, hh + 0.5, 8.6), M.RY(Math.PI / 2), M.S(6.4, 1, 6.4)), [0.4, 0.3, 0.26], { mesh: 'prism', mat: 'roof', matS: 1 }); } }
  // far down the main road: more trees and poles
  for (const x of [-34, -46, 30, 42]) ikTree(x, -9, 1.3, Math.abs(x)); ikTree(-30, 12, 1.4, 17); ikTree(26, 12, 1.2, 19);
  for (let i = 0; i < 5; i++) { ikHouse(14.2, -12.5 - i * 6.2, -Math.PI / 2, 5.6, 2.8 + (i % 2) * 2.2, 40 + i, nt); }
  for (let i = 0; i < 4; i++) ikHouse(30 + i * 7, -4.8, 0, 6.4, 3 + (i % 2) * 2.4, 50 + i, nt); for (let i = 0; i < 4; i++) ikHouse(-46 - i * 7, -6.8, 0, 6.4, 3 + (i % 2) * 2.4, 60 + i, nt);
  ikSkyline(0, -8, 3);
  return { L }; }
koTex('ik_slow', 'f_sad_o', [0, 0, 256, 256], (c, w, h) => { c.fillStyle = '#f5c518'; c.beginPath(); c.moveTo(w / 2, 6); c.lineTo(w - 6, h / 2); c.lineTo(w / 2, h - 6); c.lineTo(6, h / 2); c.closePath(); c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 8; c.stroke();
  c.font = IKF(900, 34); c.fillStyle = '#1a1a1a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SCHOOL', w / 2, h / 2 - 22); c.fillText('ZONE', w / 2, h / 2 + 18); });
