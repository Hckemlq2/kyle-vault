// ANG BABAE SA ISAWAN - PART 3 sets and props: the pink bouquet, Christmas decorations (parols, garlands, a tree, balloons),
// his classroom (a normal day and the Christmas party), her building dressed for Christmas, her porch, the mall inside (atrium tree, shops, arcade)
// and the mall front at dusk (tricycles), the calendar in his room.
'use strict';
// ---------------------------------------------------------------- props
// the pink bouquet: wrapping cone, pink roses, leaves, a ribbon. p = where the hands hold it (the narrow end)
function pBouquet(p, yaw, s, tilt) { s = s || 1; const m = M.mm(M.T(p[0], p[1], p[2]), M.RY(yaw || 0), M.RX(tilt || 0), M.S(s)), r = rng(5), PK = [[0.98, 0.45, 0.62], [0.97, 0.62, 0.75], [0.9, 0.3, 0.5], [1, 0.8, 0.87]];
  put(M.mm(m, M.T(0, 0.12, 0), M.RX(Math.PI), M.S(0.27, 0.42, 0.27)), [0.98, 0.7, 0.8], { mesh: 'cone', mat: 'cloth', matS: 0.3, spec: 0.5 });
  put(M.mm(m, M.T(0, 0.16, 0.012), M.RX(Math.PI), M.S(0.24, 0.35, 0.22)), [0.99, 0.95, 0.96], { mesh: 'cone', spec: 0.5 });
  for (let i = 0; i < 13; i++) { const a = i * 2.4, rr = 0.025 + 0.085 * Math.sqrt(i / 13), y = 0.335 + 0.04 * (1 - rr / 0.12) + r() * 0.02; put(M.mm(m, M.T(Math.cos(a) * rr, y, Math.sin(a) * rr), M.S(0.072)), PK[i % 4], { mesh: 'sphere', mat: 'cloth', matS: 0.2, spec: 0.3 }); }
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3; put(M.mm(m, M.T(Math.cos(a) * 0.12, 0.31, Math.sin(a) * 0.12), M.RY(-a), M.RZ(0.6), M.S(0.08, 0.015, 0.035)), [0.25, 0.55, 0.3], { mesh: 'sphere' }); }
  put(M.mm(m, M.T(0, 0.03, 0.06), M.S(0.06, 0.045, 0.03)), [0.95, 0.35, 0.55], { mesh: 'sphere', spec: 0.8 }); for (const sx of [-1, 1]) put(M.mm(m, M.T(sx * 0.045, 0.03, 0.062), M.RZ(sx * 0.5), M.S(0.065, 0.032, 0.02)), [0.95, 0.35, 0.55], { mesh: 'sphere', spec: 0.8 }); }
// a parol: five-point star lantern with tails, glowing
function pParol(p, s, col, T, cam, L) { const sw = Math.sin(T * 1.3 + p[0] * 2) * 0.06, m = M.mm(M.T(p[0], p[1], p[2]), M.RZ(sw), M.S(s));
  for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5; put(M.mm(m, M.RZ(a), M.T(0, 0.17, 0), M.S(0.07, 0.3, 0.06)), col, { mesh: 'cone', em: 0.9, spec: 0.4, noShadow: 1 }); }
  ball([p[0], p[1], p[2]], 0.08 * s, col.map(v => Math.min(1, v * 1.1)), { em: 1.4, noShadow: 1 }); for (const sx of [-1, 1]) tube([p[0] + sx * 0.04 * s, p[1] - 0.12 * s, p[2]], [p[0] + sx * 0.08 * s, p[1] - 0.6 * s, p[2]], 0.008 * s, col, { stud: 0, em: 0.5, noShadow: 1 });
  tube([p[0], p[1] + 0.15 * s, p[2]], [p[0], p[1] + 0.6, p[2]], 0.004, [0.2, 0.2, 0.2], { stud: 0, noShadow: 1 }); if (cam) glowB(p, 0.55 * s, col, 1.0, cam); if (L) L.push({ p: [p[0], p[1] - 0.1, p[2]], r: 2.2, c: col, i: 0.5 }); }
// a sagging garland of tinsel balls between two points; lights twinkle if `tw`
function pGarland(a, b, n, sag, T, tw) { const C = [[0.85, 0.12, 0.15], [0.12, 0.55, 0.25], [0.95, 0.75, 0.2], [0.85, 0.85, 0.9]];
  for (let i = 0; i <= n; i++) { const u = i / n, p = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - sag * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u], c = C[i % 4], on = tw ? 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(T * 3 + i * 1.7)) : 0;
    ball(p, 0.045, c, { em: tw ? on * 1.6 : 0.15, spec: 0.9, noShadow: 1 }); } }
// a Christmas tree: stacked cones, baubles, twinkling lights, a glowing star on top
function pXTree(x, z, h, T, cam, L, seed) { const r = rng(seed || 4), G = [0.08, 0.3, 0.15];
  put(M.mm(M.T(x, h * 0.06, z), M.S(h * 0.08, h * 0.12, h * 0.08)), [0.35, 0.22, 0.12], { mesh: 'cyl32', mat: 'bark', matS: 0.4 });
  for (let k = 0; k < 4; k++) { const y0 = h * (0.12 + k * 0.2), w = h * (0.62 - k * 0.13); put(M.mm(M.T(x, y0 + h * 0.17, z), M.S(w, h * 0.36, w)), G.map(v => v * (1 - k * 0.06)), { mesh: 'cone', mat: 'leaf', matS: 0.6, spec: 0.2 }); }
  const BC = [[0.85, 0.1, 0.15], [0.95, 0.75, 0.2], [0.8, 0.82, 0.88], [0.2, 0.35, 0.8], [0.9, 0.4, 0.6]];
  for (let i = 0; i < 34; i++) { const yy = h * (0.18 + r() * 0.72), w = h * 0.62 * (1 - (yy / h - 0.12) / 0.95) * 0.5, a = r() * 6.28; const p = [x + Math.cos(a) * w, yy, z + Math.sin(a) * w];
    if (i % 2) ball(p, h * 0.022, BC[i % 5], { spec: 1, em: 0.08 }); else { const on = 0.5 + 0.5 * Math.sin(T * 4 + i * 2.1); ball(p, h * 0.012, [[1, 0.85, 0.5], [1, 0.4, 0.5], [0.5, 0.8, 1]][i % 3], { em: 1 + 2.4 * on, noShadow: 1 }); } }
  const st = [x, h * 0.97, z]; for (let k = 0; k < 5; k++) put(M.mm(M.T(st[0], st[1], st[2]), M.RZ(k * Math.PI * 2 / 5), M.T(0, h * 0.04, 0), M.S(h * 0.03, h * 0.08, h * 0.02)), [1, 0.85, 0.35], { mesh: 'cone', em: 2.2, noShadow: 1 });
  if (cam) glowB(st, h * 0.28, [1, 0.85, 0.5], 1.4, cam); if (L) L.push({ p: [x, h * 0.6, z + h * 0.2], r: h * 1.8, c: [1, 0.8, 0.55], i: 0.8 });
  for (let i = 0; i < 5; i++) { const a = i * 1.3, d = h * 0.32; box(x + Math.cos(a) * d, 0.09, z + Math.sin(a) * d, 0.2 + (i % 2) * 0.08, 0.18, 0.2, [[0.85, 0.15, 0.2], [0.2, 0.5, 0.3], [0.95, 0.8, 0.3], [0.3, 0.4, 0.85], [0.9, 0.9, 0.9]][i], { mesh: 'rbox', spec: 0.6 }); } }
// balloons on strings
function pBalloons(x, y, z, seed, T) { const r = rng(seed), C = [[0.92, 0.2, 0.25], [0.15, 0.6, 0.3], [0.95, 0.8, 0.25], [0.95, 0.95, 0.95], [0.9, 0.45, 0.65]];
  for (let i = 0; i < 5; i++) { const p = [x + (r() - 0.5) * 0.4, y + r() * 0.35 + Math.sin(T * 1.2 + i) * 0.02, z + (r() - 0.5) * 0.4]; put(M.mm(M.T(p[0], p[1], p[2]), M.S(0.26, 0.31, 0.26)), C[i % 5], { mesh: 'sphere', spec: 1.0 }); tube([p[0], p[1] - 0.15, p[2]], [x, y - 0.6, z], 0.004, [0.9, 0.9, 0.9], { stud: 0, noShadow: 1 }); } }
// a ceiling fan
function pCeilFan(x, z, y, T, k) { tube([x, y, z], [x, y - 0.35, z], 0.02, [0.85, 0.85, 0.82], { stud: 0 }); put(M.mm(M.T(x, y - 0.4, z), M.S(0.22, 0.1, 0.22)), [0.85, 0.85, 0.82], { mesh: 'cyl32', spec: 0.6 });
  for (let i = 0; i < 3; i++) put(M.mm(M.T(x, y - 0.42, z), M.RY(T * 9 * (k === undefined ? 1 : k) + i * 2.094), M.T(0.42, 0, 0), M.S(0.62, 0.015, 0.13)), [0.88, 0.88, 0.85], { mesh: 'rbox', spec: 0.4 }); }
// a white monobloc chair
function pMonobloc(x, z, yaw) { const m = M.mm(M.T(x, 0, z), M.RY(yaw || 0)), P = jP(m), W = [0.93, 0.93, 0.9], o = { mesh: 'rbox', spec: 0.6 }; P(0, 0.42, 0, 0.44, 0.04, 0.42, W, o); P(0, 0.72, -0.2, 0.42, 0.5, 0.04, W, o);
  for (const [a, b] of [[-0.19, 0.18], [0.19, 0.18], [-0.19, -0.18], [0.19, -0.18]]) P(a, 0.21, b, 0.05, 0.42, 0.05, W, o); for (const s of [-1, 1]) P(s * 0.21, 0.6, -0.02, 0.04, 0.03, 0.4, W, o); }
// a school armchair with the writing board on the right; facing +z at yaw 0
function pArmchair(x, z, yaw, col) { const m = M.mm(M.T(x, 0, z), M.RY(yaw || 0)), P = jP(m), C = col || [0.55, 0.36, 0.2], F = [0.25, 0.27, 0.3], w = { mat: 'wood', matS: 0.5, spec: 0.35 };
  P(0, 0.44, 0, 0.42, 0.035, 0.42, C, w); P(0, 0.72, -0.2, 0.42, 0.34, 0.03, C, w); P(-0.17, 0.72, 0.1, 0.3, 0.025, 0.5, C, w);
  for (const [a, b] of [[-0.18, 0.17], [0.18, 0.17], [-0.18, -0.17], [0.18, -0.17]]) P(a, 0.22, b, 0.025, 0.44, 0.025, F, { spec: 0.7 }); P(-0.3, 0.58, 0.1, 0.025, 0.28, 0.025, F, { spec: 0.7 }); P(0, 0.56, -0.2, 0.025, 0.24, 0.025, F, { spec: 0.7 }); }
// money: a 500 bill
function pBill(p, yaw, tilt) { put(M.mm(M.T(p[0], p[1], p[2]), M.RY(yaw || 0), M.RX(tilt === undefined ? -1.2 : tilt), M.S(0.16, 0.075, 1)), [1, 1, 1], { mesh: 'quad', tex: TX.p3_bill, noShadow: 1, twoSided: 1 }); }
// ---------------------------------------------------------------- HIS CLASSROOM (normal day, or the Christmas party)
const CR = { DOOR: [-4.45, 1.9], SELLER: [1.2, 0, 0.9], BOARD: [0, 1.55, -3.46] };
const CR_COLS = [-3.0, -1.6, -0.2, 1.2, 2.6], CR_ROWS = [-1.5, -0.4, 0.7, 1.8, 2.8];
function classroom(T, cam, o) { o = o || {}; const L = [], H = 3.0, party = !!o.party, W = { col: [0.88, 0.9, 0.8], mat: 'stucco', matS: 0.9, wains: { h: 1.0, col: [0.36, 0.56, 0.47], mat: 'stucco', matS: 0.8 } };
  box(0, -0.05, 0, 9.3, 0.1, 7.3, [0.76, 0.74, 0.7], { mat: 'tile', matS: 1.5, spec: 0.45 }); box(0, H + 0.05, 0, 9.3, 0.1, 7.3, [0.92, 0.92, 0.9], { mat: 'plaster', matS: 1 });
  eWall('x', -3.6, -4.65, 4.65, H, [], W); eWall('x', 3.6, -4.65, 4.65, H, [], W); eWall('z', -4.6, -3.6, 3.6, H, [[1.4, 2.4, 0, 2.15]], W);
  eWall('z', 4.6, -3.6, 3.6, H, [[-2.8, -0.6, 1.0, 2.35], [0.4, 2.6, 1.0, 2.35]], W); eWin('z', 4.6, -2.8, -0.6, 1.0, 2.35, EC.WHITE, {}); eWin('z', 4.6, 0.4, 2.6, 1.0, 2.35, EC.WHITE, {});
  // outside: trees and sky through the windows, the corridor light through the door
  ikTree(8.5, -2.5, 1.1, 31); ikTree(9.5, 2.2, 1.2, 32); box(9.5, -0.05, 0, 10, 0.1, 14, [0.35, 0.55, 0.28], { mat: 'grass', matS: 1.2 }); box(-6, -0.05, 1.9, 3, 0.1, 6, [0.66, 0.65, 0.62], { mat: 'concrete', matS: 1 });
  box(-4.62, 1.05, 2.4, 0.06, 2.1, 0.05, EC.WOOD, {}); put(M.mm(M.T(-4.75, 1.05, 2.9), M.RY(-1.2), M.S(0.06, 2.05, 0.98)), [0.45, 0.28, 0.17], { mat: 'planks', matS: 0.6 });
  // the board and the teacher's table
  box(0, 1.55, -3.5, 3.9, 1.35, 0.06, EC.WOODD, {}); put(M.mm(M.T(0, 1.55, -3.46), M.S(3.7, 1.2, 1)), [1, 1, 1], { mesh: 'quad', tex: party ? TX.p3_board_party : TX.p3_board_day, noShadow: 1 }); box(0, 0.92, -3.44, 3.7, 0.04, 0.1, EC.WOOD, {});
  pTable(-2.7, -2.6, 1.3, 0.7, 0.76, EC.WOOD); box(-2.9, 0.8, -2.6, 0.32, 0.06, 0.24, [0.2, 0.4, 0.7], { mesh: 'rbox' }); pChair(-2.7, -3.15, 0);
  // the back wall: bulletin board with coloured papers; a wall clock; a flag of the class
  box(0.5, 1.6, 3.53, 3.0, 1.1, 0.04, [0.62, 0.45, 0.28], { mat: 'planks', matS: 0.4 }); { const r = rng(12), C = [[0.95, 0.85, 0.3], [0.5, 0.75, 0.95], [0.95, 0.55, 0.6], [0.6, 0.9, 0.6], [1, 1, 1]]; for (let i = 0; i < 12; i++) box(-0.8 + (i % 6) * 0.5 + r() * 0.06, 1.85 - Math.floor(i / 6) * 0.45, 3.5, 0.34, 0.3, 0.01, C[i % 5], {}); }
  pClock(-2.5, 2.4, 3.52, 'x', T, { r: 0.16, hour: party ? 13.4 : 10.3 });
  // lights and fans
  for (const x of [-1.8, 1.8]) { box(x, H - 0.03, 0, 0.18, 0.05, 2.4, [0.95, 0.97, 1], { em: 2.4, noShadow: 1 }); L.push({ p: [x, H - 0.4, 0], r: 6, c: [0.92, 0.96, 1], i: 1.1 }); }
  pCeilFan(0, -1.2, H, T); pCeilFan(0, 1.8, H, T, 0.9);
  if (!party) { for (const x of CR_COLS) for (const z of CR_ROWS) pArmchair(x, z, Math.PI, [0.55, 0.36, 0.2]); }
  else { // chairs pushed to the walls, food tables in the middle, decorations everywhere
    for (let i = 0; i < 8; i++) pArmchair(-3.4 + i * 0.95, 3.0, Math.PI, [0.55, 0.36, 0.2]); for (let i = 0; i < 5; i++) pArmchair(4.1, -2.4 + i * 1.1, -Math.PI / 2, [0.55, 0.36, 0.2]); for (let i = 0; i < 3; i++) pArmchair(-4.1, -2.4 + i * 0.95, Math.PI / 2, [0.55, 0.36, 0.2]);
    for (const x of [-0.6, 1.0]) { pTable(x, 0.3, 1.5, 0.8, 0.76, EC.WOOD); box(x, 0.765, 0.3, 1.56, 0.012, 0.86, [0.75, 0.1, 0.14], { mat: 'cloth', matS: 0.5 }); }
    const r = rng(21), FOOD = [[0.92, 0.55, 0.2], [0.8, 0.2, 0.12], [0.95, 0.85, 0.55], [0.55, 0.32, 0.18]]; for (let i = 0; i < 6; i++) { const x = -1.2 + i * 0.5, zz = 0.3 + (i % 2 ? 0.18 : -0.18); box(x, 0.79, zz, 0.36, 0.03, 0.26, [0.85, 0.85, 0.82], { mesh: 'rbox', spec: 0.8 }); put(M.mm(M.T(x, 0.82, zz), M.S(0.3, 0.06, 0.2)), FOOD[i % 4], { mesh: 'sphere', mat: 'cloth', matS: 0.2 }); }
    for (let i = 0; i < 5; i++) pBottle(-1.0 + i * 0.55, 0.77, 0.62 + r() * 0.05, 0.045, 0.32, [[0.15, 0.1, 0.08], [0.9, 0.5, 0.1], [0.2, 0.6, 0.25]][i % 3], { spec: 0.95 });
    for (let i = 0; i < 8; i++) put(M.mm(M.T(-1.2 + i * 0.36, 0.82, 0.05), M.S(0.07, 0.1, 0.07)), [0.95, 0.95, 0.95], { mesh: 'cyl32', spec: 0.6 });
    pXTree(3.75, -2.85, 1.9, T, cam, L, 7); put(M.mm(M.T(0, 2.55, -3.44), M.S(3.8, 0.95, 1)), [1, 1, 1], { mesh: 'quad', tex: TX.p3_banner, noShadow: 1 });
    const PC = [[1, 0.35, 0.4], [0.4, 0.85, 1], [1, 0.85, 0.35], [0.5, 1, 0.55], [1, 0.5, 0.85], [0.85, 0.6, 1]]; let k = 0; for (const x of [-2.6, 0, 2.6]) for (const z of [-1.6, 1.4]) pParol([x, 2.45, z], 0.9, PC[k++ % 6], T, cam, k < 4 ? L : null);
    for (const [a, b] of [[[-4.45, 2.85, -3.45], [4.45, 2.85, -3.45]], [[-4.45, 2.85, 3.45], [4.45, 2.85, 3.45]], [[4.45, 2.85, -3.4], [4.45, 2.85, 3.4]], [[-4.45, 2.85, -3.4], [-4.45, 2.85, 1.2]]]) pGarland(a, b, 36, 0.25, T, 1);
    pBalloons(-4.1, 1.9, -3.1, 3, T); pBalloons(4.1, 1.9, 3.1, 4, T); pBalloons(-4.1, 1.9, 3.1, 5, T); }
  return { L }; }
// ---------------------------------------------------------------- HER BUILDING, dressed for Christmas (call after herBldg)
const HB2 = { Y: 3.46, HER: [11.9, 3.46, -3.3], KYLE: [13.25, 3.46, -3.05], LAND: [14.9, 3.3, -3.0] };
function hbXmas(T, cam, L) { const PC = [[1, 0.35, 0.4], [0.4, 0.85, 1], [1, 0.85, 0.35], [0.5, 1, 0.55], [1, 0.5, 0.85]];
  let k = 0; for (let x = -11.7; x < 14; x += 4) { pParol([x, 2.75, -2.6], 0.8, PC[k % 5], T, cam, null); pParol([x + 2, 6.05, -2.6], 0.8, PC[(k + 2) % 5], T, cam, null); k++; }
  for (let x = -13.7; x < 13; x += 4) { pGarland([x + 0.2, 6.2, -1.95], [x + 3.8, 6.2, -1.95], 46, 0.34, T, 1); pGarland([x + 0.2, 2.92, -1.95], [x + 3.8, 2.92, -1.95], 46, 0.3, T, 1); }
  put(M.mm(M.T(8.3, 3.95, -1.93), M.S(3.0, 0.75, 1)), [1, 1, 1], { mesh: 'quad', tex: TX.p3_banner, noShadow: 1 }); }
// ---------------------------------------------------------------- HER PORCH (call after herStreet): table, chairs, a parol at the door, lights on the fence
const PORCH = { TABLE: [-1.35, 0.04, -5.0], KYLE: [-2.1, 0.04, -4.5], HER: [-2.1, 0.04, -5.5] };   // side by side, facing the gate side of the yard
function herPorch(T, cam, L, o) { o = o || {}; ikTable(PORCH.TABLE[0], 0.04, PORCH.TABLE[2], [0.9, 0.9, 0.88]); pMonobloc(PORCH.KYLE[0] - 0.05, PORCH.KYLE[2], Math.PI / 2 - 0.25); pMonobloc(PORCH.HER[0] - 0.05, PORCH.HER[2], Math.PI / 2 + 0.25);
  if (o.bouquet) pBouquet([PORCH.TABLE[0] - 0.05, 0.6, PORCH.TABLE[2] - 0.12], 1.2, 0.62, 1.45); if (o.glasses) for (let i = 0; i < 3; i++) put(M.mm(M.T(PORCH.TABLE[0] - 0.18 + i * 0.16, 0.62, PORCH.TABLE[2] - 0.1 + (i % 2) * 0.08), M.S(0.065, 0.11, 0.065)), [0.95, 0.6, 0.2], { mesh: 'cyl32', spec: 1.2 });
  pParol([0.6, 2.75, -6.25], 0.75, [1, 0.45, 0.5], T, cam, L); pGarland([-3.6, 3.0, -6.5], [3.6, 3.0, -6.5], 44, 0.18, T, 1); }
// ---------------------------------------------------------------- HIS ROOM: the December calendar on the wall above the desk (call after room)
// o.west: on the wall beside his bed instead (where the camera can turn to it straight from his phone)
function roomCal(o) { if (o && o.west) { put(M.mm(M.T(-1.955, 1.6, -0.2), M.RY(Math.PI / 2), M.S(0.42, 0.42, 1)), [1, 1, 1], { mesh: 'quad', tex: TX.p3_cal, noShadow: 1 }); tube([-1.96, 1.82, -0.2], [-1.96, 1.88, -0.2], 0.006, [0.3, 0.3, 0.3], { stud: 0 }); return; }
  put(M.mm(M.T(1.955, 1.92, -0.25), M.RY(-Math.PI / 2), M.S(0.42, 0.42, 1)), [1, 1, 1], { mesh: 'quad', tex: TX.p3_cal, noShadow: 1 }); tube([1.96, 2.14, -0.25], [1.96, 2.2, -0.25], 0.006, [0.3, 0.3, 0.3], { stud: 0 }); }
// ---------------------------------------------------------------- THE MALL, inside: a long concourse, shops on both sides, a giant tree in the atrium, the arcade
const MALL = { TREE: [0, 0, 0], ARC: [10, 0, 3.4], HOOP: [6.4, 0, 4.6], CLAW: [13.4, 0, 5.6], ENTRY: [-17, 0, 0] };
function pShop(x, z, side, idx, col) { const s = side, zf = z, D = 3.2, w = 4.6, back = zf + s * D; // s = -1: north side (front faces +z)
  box(x, 0.02, zf + s * D / 2, w, 0.04, D, [0.85, 0.83, 0.8], { mat: 'tile', matS: 1.2, spec: 0.5 }); box(x, 1.8, back, w, 3.6, 0.1, col, { em: 0.25, mat: 'stucco', matS: 0.6 });
  for (const e of [-1, 1]) box(x + e * w / 2, 1.8, zf + s * D / 2, 0.12, 3.6, D, [0.9, 0.9, 0.88], { mat: 'stucco', matS: 0.6 });
  const r = rng(idx * 7 + 3); for (let i = 0; i < 3; i++) { const sx = x - 1.4 + i * 1.4; box(sx, 0.9, back - s * 0.35, 1.0, 1.8, 0.4, [0.92, 0.92, 0.9], { mat: 'planks', matS: 0.5 }); for (let j = 0; j < 8; j++) box(sx - 0.38 + (j % 4) * 0.25, 0.55 + Math.floor(j / 4) * 0.55, back - s * 0.58, 0.18, 0.22, 0.12, [[0.9, 0.3, 0.3], [0.3, 0.5, 0.9], [0.95, 0.8, 0.3], [0.4, 0.8, 0.5], [0.95, 0.95, 0.95]][Math.floor(r() * 5)], { mesh: 'rbox', spec: 0.6 }); }
  box(x, 3.75, zf, w + 0.2, 0.7, 0.3, [0.15, 0.15, 0.17], {}); put(M.mm(M.T(x, 3.75, zf - s * 0.16), M.RY(s < 0 ? 0 : Math.PI), M.S(2.6, 0.62, 1)), [1, 1, 1], { mesh: 'quad', tex: TX['p3_s' + idx], em: 1.1, noShadow: 1 });
  box(x, 3.3, zf + s * 0.6, w, 0.05, 1.2, [0.95, 0.95, 0.92], { em: 1.4, noShadow: 1 }); }
function pArcade(x, z, yaw, col, scr, T, i) { const m = M.mm(M.T(x, 0, z), M.RY(yaw)), P = jP(m); P(0, 0.85, 0, 0.7, 1.7, 0.75, col, { mesh: 'rbox', spec: 0.6 }); P(0, 1.95, 0.05, 0.72, 0.4, 0.8, [0.1, 0.1, 0.12], { mesh: 'rbox' });
  P(0, 1.95, 0.46, 0.6, 0.28, 0.01, scr, { em: 1.6 + Math.sin(T * 6 + i) * 0.4, noShadow: 1 }); put(M.mm(m, M.T(0, 1.32, 0.3), M.RX(-0.5), M.S(0.56, 0.42, 0.02)), [0.05, 0.05, 0.06], { spec: 0.95 });
  put(M.mm(m, M.T(0, 1.32, 0.315), M.RX(-0.5), M.S(0.5, 0.36, 1)), scr.map(v => v * 0.8), { mesh: 'quad', em: 1.5 + Math.sin(T * 9 + i * 2) * 0.5, noShadow: 1 }); P(0, 0.98, 0.42, 0.66, 0.1, 0.3, [0.12, 0.12, 0.14], {});
  for (const sx of [-0.15, 0.12]) ball(M.pt(m, [sx, 1.06, 0.48]), 0.025, [[0.95, 0.2, 0.2], [0.2, 0.6, 0.95]][sx > 0 ? 1 : 0], { em: 0.8, stud: 0 }); for (const sx of [-0.36, 0.36]) P(sx, 0.85, 0, 0.02, 1.7, 0.77, scr, { em: 1.2, noShadow: 1 }); }
function pHoop(x, z, yaw, T) { const m = M.mm(M.T(x, 0, z), M.RY(yaw)), P = jP(m), N = [0.95, 0.3, 0.55]; P(0, 0.45, 0, 0.9, 0.9, 1.0, [0.2, 0.2, 0.55], { mesh: 'rbox', spec: 0.6 }); put(M.mm(m, M.T(0, 1.05, -0.6), M.RX(0.45), M.S(0.86, 0.04, 1.4)), [0.92, 0.55, 0.2], { mat: 'planks', matS: 0.8 });
  P(0, 2.05, -1.25, 0.95, 0.7, 0.05, [0.95, 0.95, 0.97], { em: 0.4 }); P(0, 2.45, -1.25, 0.95, 0.12, 0.08, N, { em: 1.8, noShadow: 1 }); for (const s of [-1, 1]) P(s * 0.48, 1.5, -0.4, 0.05, 2.4, 1.8, [0.2, 0.2, 0.25], { mesh: 'rbox' });
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; ball(M.pt(m, [Math.cos(a) * 0.16, 1.85, -1.06 + Math.sin(a) * 0.16]), 0.012, [0.95, 0.5, 0.1], { stud: 0, spec: 0.8 }); }
  for (let i = 0; i < 4; i++) ball(M.pt(m, [-0.25 + i * 0.17, 0.98, 0.35]), 0.11, [0.9, 0.45, 0.12], { spec: 0.5, mat: 'cloth', matS: 0.4 }); }
function pClaw(x, z, yaw, T) { const m = M.mm(M.T(x, 0, z), M.RY(yaw)), P = jP(m), C = [0.95, 0.4, 0.65]; P(0, 0.45, 0, 0.9, 0.9, 0.9, C, { mesh: 'rbox', spec: 0.6 }); P(0, 2.1, 0, 0.92, 0.25, 0.92, C, { mesh: 'rbox', spec: 0.6 });
  for (const [a, b] of [[-0.43, -0.43], [0.43, -0.43], [0.43, 0.43], [-0.43, 0.43]]) P(a, 1.45, b, 0.04, 1.1, 0.04, [0.9, 0.9, 0.92], { spec: 0.9 }); P(0, 1.97, 0, 0.8, 0.02, 0.8, [1, 0.95, 0.9], { em: 2.2, noShadow: 1 });
  const r = rng(8), PL = [[0.95, 0.85, 0.3], [0.5, 0.8, 0.95], [0.95, 0.6, 0.7], [0.6, 0.9, 0.6], [0.95, 0.95, 0.95]]; for (let i = 0; i < 14; i++) ball(M.pt(m, [(r() - 0.5) * 0.7, 0.98 + r() * 0.15, (r() - 0.5) * 0.7]), 0.08, PL[i % 5], { mat: 'cloth', matS: 0.3 });
  const cx = Math.sin(T * 0.8) * 0.25; tube(M.pt(m, [cx, 1.97, 0]), M.pt(m, [cx, 1.6, 0]), 0.006, [0.8, 0.8, 0.8], { stud: 0 }); ball(M.pt(m, [cx, 1.57, 0]), 0.04, [0.85, 0.85, 0.88], { spec: 0.9 }); }
function mallIn(T, cam, o) { o = o || {}; const L = [], H = 7.6, FL = [0.9, 0.88, 0.85];
  box(0, -0.05, 0, 44, 0.1, 15, FL, { mat: 'marble', matS: 1.0, spec: 0.85 }); box(0, H + 0.1, 0, 44, 0.2, 15, [0.95, 0.95, 0.93], {}); for (let x = -18; x <= 18; x += 6) box(x, H, 0, 2.2, 0.05, 6, [0.95, 0.97, 1], { em: 2.0, noShadow: 1 });
  // upper level: walkways with rails, shopfronts above
  for (const s of [-1, 1]) { box(0, 4.15, s * 6.3, 44, 0.3, 2.6, [0.88, 0.87, 0.84], { mat: 'marble', matS: 1, spec: 0.6 }); box(0, 4.65, s * 5.0, 44, 0.06, 0.08, [0.7, 0.72, 0.75], { spec: 0.9 }); for (let x = -21; x <= 21; x += 1.5) box(x, 4.48, s * 5.0, 0.04, 0.6, 0.04, [0.7, 0.72, 0.75], { spec: 0.9 });
    box(0, 4.42, s * 5.02, 44, 0.5, 0.02, [0.75, 0.85, 0.9], { spec: 1.0, em: 0.05 }); box(0, 6.0, s * 7.55, 44, 3.4, 0.2, [0.9, 0.88, 0.84], { mat: 'stucco', matS: 0.8 });
    for (let x = -19; x <= 19; x += 5.5) { box(x, 5.6, s * 7.4, 4.6, 2.2, 0.1, [[0.3, 0.45, 0.7], [0.7, 0.35, 0.45], [0.35, 0.6, 0.4], [0.75, 0.6, 0.3]][Math.abs(Math.round(x)) % 4], { em: 0.35 }); box(x, 7.0, s * 7.35, 4.0, 0.5, 0.1, [0.15, 0.15, 0.17], {}); } }
  // ground-floor shops
  const NS = [0, 1, 2, 3, 4, 5], SS = [7, 1, 3, 5]; NS.forEach((idx, i) => pShop(-15 + i * 5, -5.0, -1, idx, [[0.95, 0.9, 0.8], [0.9, 0.8, 0.7], [0.85, 0.92, 0.85], [0.95, 0.85, 0.9], [0.8, 0.85, 0.95], [0.98, 0.88, 0.75]][i]));
  SS.forEach((idx, i) => pShop(-15 + i * 5, 5.0, 1, idx, [[0.95, 0.88, 0.8], [0.9, 0.85, 0.75], [0.95, 0.85, 0.9], [0.98, 0.9, 0.78]][i]));
  for (const s of [-1, 1]) for (let x = -17.5; x <= 17.5; x += 5) box(x, 1.8, s * 5.0, 0.5, 3.6, 0.5, [0.92, 0.9, 0.86], { mat: 'stucco', matS: 0.6 });
  // the atrium tree, hanging stars, benches and planters
  pXTree(0, 0, 6.2, T, cam, L, 9); box(0, 0.12, 0, 4.2, 0.24, 4.2, [0.75, 0.1, 0.14], { mat: 'cloth', matS: 0.4 }); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; box(Math.cos(a) * 2.3, 0.35, Math.sin(a) * 2.3, 0.06, 0.7, 0.06, [0.85, 0.75, 0.3], { spec: 0.9 }); }
  const PC = [[1, 0.85, 0.4], [0.6, 0.85, 1], [1, 0.55, 0.7]]; let k = 0; for (let x = -16; x <= 16; x += 4) { if (Math.abs(x) < 3) continue; pParol([x, 6.6, (k % 2 ? 1.8 : -1.8)], 1.3, PC[k % 3], T, cam, null); k++; }
  for (const x of [-11, -6, 5]) { pBench(x, -2.6, 0, 1.6); pBench(x + 0.2, 2.6, Math.PI, 1.6); } for (const x of [-8.5, 7.5]) { box(x, 0.35, 0, 1.4, 0.7, 1.4, [0.85, 0.83, 0.78], { mat: 'marble', matS: 0.8 }); pPlant(x, 0, 1.6, x > 0 ? 6 : 7); }
  // the arcade (south-east): dark carpet, neon, machines
  box(MALL.ARC[0], 0.012, 4.6, 10.5, 0.02, 4.6, [0.12, 0.1, 0.22], { mat: 'carpet', matS: 0.8 }); box(MALL.ARC[0], 3.55, 2.4, 10, 0.08, 0.08, [1, 0.35, 0.75], { em: 3, noShadow: 1 }); box(MALL.ARC[0], 3.4, 2.4, 10, 0.06, 0.06, [0.35, 0.9, 1], { em: 3, noShadow: 1 });
  const AC = [[0.75, 0.15, 0.25], [0.2, 0.3, 0.8], [0.95, 0.6, 0.1], [0.2, 0.65, 0.4], [0.55, 0.2, 0.7]], SC = [[0.3, 0.9, 1], [1, 0.4, 0.7], [0.5, 1, 0.5], [1, 0.85, 0.3], [0.7, 0.5, 1]];
  for (let i = 0; i < 5; i++) pArcade(9.0 + i * 0.85, 6.4, Math.PI, AC[i], SC[i], T, i); for (let i = 0; i < 3; i++) pArcade(16.6, 2.4 + i * 0.85, -Math.PI / 2, AC[(i + 2) % 5], SC[(i + 3) % 5], T, i + 5);
  pHoop(MALL.HOOP[0], MALL.HOOP[2], Math.PI, T); pHoop(MALL.HOOP[0] + 1.05, MALL.HOOP[2], Math.PI, T); pClaw(MALL.CLAW[0], MALL.CLAW[2], Math.PI, T); pClaw(MALL.CLAW[0] + 1.0, MALL.CLAW[2], Math.PI, T);
  L.push({ p: [8, 3.0, 3.6], r: 7, c: [0.9, 0.4, 1], i: 1.2 }); L.push({ p: [11, 2.6, 5.0], r: 5, c: [0.4, 0.8, 1], i: 0.9 }); L.push({ p: [-8, 5.5, 0], r: 12, c: [1, 0.95, 0.85], i: 0.9 }); L.push({ p: [-17, 5.5, 0], r: 12, c: [1, 0.95, 0.85], i: 0.7 });
  // the east end: a department store front with its lit sign
  box(22, 3.8, 0, 0.2, 7.6, 15, [0.9, 0.88, 0.84], { mat: 'stucco', matS: 0.8 }); box(21.85, 1.6, 0, 0.06, 3.2, 7, [0.95, 0.9, 0.8], { em: 0.45 }); box(21.8, 3.75, 0, 0.1, 0.8, 5.2, [0.15, 0.15, 0.17], {}); put(M.mm(M.T(21.74, 3.75, 0), M.RY(-Math.PI / 2), M.S(4.6, 0.7, 1)), [1, 1, 1], { mesh: 'quad', tex: TX.p3_s3, em: 1.1, noShadow: 1 });
  for (let i = 0; i < 6; i++) box(21.6, 0.9, -2.5 + i, 0.4, 1.8, 0.5, [[0.9, 0.3, 0.3], [0.3, 0.5, 0.9], [0.95, 0.8, 0.3], [0.4, 0.8, 0.5], [0.95, 0.95, 0.95], [0.8, 0.5, 0.8]][i], { mesh: 'rbox', spec: 0.5 }); pXTree(19.6, -4.6, 2.6, T, cam, null, 13);
  // the entrance at the west end: glass doors, the evening outside
  box(-22, 3.8, 0, 0.2, 7.6, 15, [0.9, 0.88, 0.84], { mat: 'stucco', matS: 0.8 }); box(-21.85, 1.5, 0, 0.06, 3.0, 5.0, [0.9, 0.7, 0.55], { em: 0.6, spec: 1 }); for (let z = -2.5; z <= 2.5; z += 1.25) box(-21.8, 1.5, z, 0.08, 3.0, 0.06, [0.25, 0.27, 0.3], {});
  return { L }; }
// ---------------------------------------------------------------- THE MALL FRONT at dusk: the lit sign, the glass entrance, the plaza, tricycles at the curb
const MO = { DOOR: [0, 0, -9.6], CURB: -1.4, TRIKE: [2.6, 0, 0.0] };
function mallOut(T, cam, o) { o = o || {}; const L = [], FC = [0.88, 0.85, 0.8];
  box(0, -0.05, 0, 160, 0.1, 160, [0.29, 0.29, 0.3], { mat: 'asphalt', matS: 1.5 }); box(0, 0.075, -6.0, 60, 0.15, 9.2, [0.7, 0.68, 0.64], { mat: 'tile', matS: 1.4 }); box(0, 0.03, -1.4, 60, 0.06, 0.08, [0.7, 0.7, 0.66], {});
  box(0, 0.075, 8.0, 60, 0.15, 2.4, [0.6, 0.59, 0.56], { mat: 'concrete', matS: 1 }); for (let x = -20; x <= 20; x += 3) box(x, 0.012, 3.2, 1.6, 0.012, 0.12, [0.9, 0.88, 0.7], { em: 0.05 });
  // the building: a long facade, glass entrance with the warm inside, canopy, the sign, strings of lights
  box(0, 6, -14.6, 56, 12, 9, FC, { mat: 'stucco', matS: 0.8 }); box(0, 1.8, -10.08, 9, 3.6, 0.06, [0.95, 0.78, 0.6], { em: 0.32, spec: 1 }); for (let i = 0; i < 6; i++) box(-3.6 + i * 1.45, 0.9, -10.3, 0.9, 1.8, 0.3, [[0.85, 0.35, 0.35], [0.35, 0.5, 0.85], [0.9, 0.8, 0.35], [0.4, 0.75, 0.5], [0.9, 0.9, 0.9], [0.75, 0.5, 0.75]][i], { mesh: 'rbox', em: 0.15 }); for (let x = -4.5; x <= 4.5; x += 1.5) box(x, 1.8, -10.0, 0.1, 3.6, 0.08, [0.22, 0.24, 0.27], {});
  box(0, 3.85, -8.6, 11, 0.3, 3.2, [0.2, 0.22, 0.26], {}); for (const x of [-5.2, 5.2]) box(x, 1.9, -7.2, 0.25, 3.8, 0.25, [0.22, 0.24, 0.27], {}); for (let x = -4.5; x <= 4.5; x += 1.5) box(x, 3.69, -7.6, 0.5, 0.04, 0.5, [1, 0.92, 0.75], { em: 2, noShadow: 1 });
  put(M.mm(M.T(0, 8.4, -10.05), M.S(8.5, 4.2, 1)), [1, 1, 1], { mesh: 'quad', tex: TX.p3_mallsign, em: 1.6, noShadow: 1 }); L.push({ p: [0, 7.5, -8], r: 9, c: [1, 0.95, 0.85], i: 1.0 }); L.push({ p: [0, 2.6, -8.0], r: 7, c: [1, 0.82, 0.6], i: 0.9 });
  for (let x = -26; x <= 26; x += 4) if (Math.abs(x) > 5) { box(x, 3.0, -10.06, 2.6, 2.4, 0.05, [[0.85, 0.6, 0.45], [0.6, 0.75, 0.9], [0.9, 0.75, 0.55]][Math.abs(x) % 3], { em: 0.45 }); box(x, 7.5, -10.06, 2.6, 2.0, 0.05, [0.7, 0.72, 0.78], { em: 0.25 }); }
  for (let i = 0; i <= 60; i++) { const x = -27 + i * 0.9, on = 0.5 + 0.5 * Math.sin(T * 3 + i * 1.3); ball([x, 11.6 - 0.25 * Math.sin(i * 0.52) ** 2, -10.0], 0.07, [[1, 0.85, 0.5], [1, 0.4, 0.5], [0.5, 0.85, 1]][i % 3], { em: 1 + 2 * on, noShadow: 1 }); }
  // the plaza: planters with trees, a big parol, benches; street lights; across the road, shops
  for (const x of [-10, -6.5, 6.5, 10]) { box(x, 0.45, -3.6, 1.4, 0.6, 1.4, [0.8, 0.78, 0.72], { mat: 'concrete', matS: 0.8 }); ikTree(x, -3.6, 0.75, Math.round(x * 3 + 40)); }
  pParol([0, 5.2, -7.0], 2.2, [1, 0.5, 0.55], T, cam, L); pBench(-8.2, -5.6, 0, 1.6); pBench(8.2, -5.6, 0, 1.6);
  const pa = jPole(-13, -1.8, 1, T, L, cam, { k: 1 }), pb = jPole(13, -1.8, 1, T, L, cam, { k: 1 }); jWires(pa.top, pb.top, 12, { sag: 0.8 });
  for (const [x, s] of [[-14, 81], [-6, 82], [2, 83], [10, 84]]) ikHouse(x, 11.0, Math.PI, 7, 4.2, s, 1);
  // tricycles waiting at the curb (one leaves with them in the shot that needs it)
  ikTrike(-6.5, -0.6, Math.PI / 2, [0.75, 0.15, 0.15]); ikTrike(-3.4, -0.6, Math.PI / 2, [0.15, 0.4, 0.75]); if (!o.noTrike) ikTrike(MO.TRIKE[0], MO.TRIKE[2] - 0.6, Math.PI / 2, [0.2, 0.55, 0.3]);
  // a fishball cart with an umbrella
  box(10.8, 0.55, -2.6, 1.0, 0.7, 0.6, [0.75, 0.55, 0.3], { mat: 'planks', matS: 0.6 }); tube([10.8, 0.9, -2.6], [10.8, 2.3, -2.6], 0.02, [0.3, 0.3, 0.3], {}); put(M.mm(M.T(10.8, 2.3, -2.6), M.S(1.8, 0.5, 1.8)), [0.95, 0.3, 0.25], { mesh: 'cone', mat: 'cloth', matS: 0.4 }); L.push({ p: [10.8, 1.8, -2.6], r: 3, c: [1, 0.75, 0.45], i: 0.8 });
  return { L }; }

// ---------------------------------------------------------------- HER YARD, the far side (what you see behind the bench): windows on the back of the far block, trees, a milk tea kiosk, banderitas
function hbBack(T, cam) { const G = [0.2, 0.26, 0.3];
  for (let f = 0; f < 2; f++) for (let x = -12.5; x <= 12.5; x += 3.2) { box(x, 1.75 + f * 3.3, 8.57, 1.5, 1.1, 0.04, G, { spec: 0.9 }); box(x, 1.17 + f * 3.3, 8.52, 1.65, 0.06, 0.12, [0.85, 0.84, 0.8], {}); for (let i = 0; i < 5; i++) box(x - 0.6 + i * 0.3, 1.75 + f * 3.3, 8.53, 0.025, 1.1, 0.025, [0.2, 0.3, 0.24], {}); }
  for (const x of [-10.9, 1.9]) box(x, 2.4, 8.5, 0.6, 0.45, 0.4, [0.9, 0.9, 0.88], { mesh: 'rbox', spec: 0.5 });
  box(0, 0.35, 7.9, 30, 0.7, 0.2, [0.8, 0.78, 0.7], { mat: 'stucco', matS: 0.5 }); for (let x = -13; x <= 13; x += 2.2) jPot(x, 7.55, 0.8, T, x * 7 + 3, (Math.round(x) % 3 === 0) ? [0.95, 0.35, 0.55] : 0);
  ikTree(-7.4, 7.3, 1.0, 81); ikTree(0.6, 7.6, 0.95, 83); ikTree(4.8, 7.2, 1.05, 85); ikTree(-11.5, 7.0, 0.9, 87);
  // the kiosk
  const kx = -3.3, kz = 8.0; box(kx, 1.15, kz + 0.3, 2.8, 2.3, 1.2, [0.95, 0.9, 0.78], { mat: 'planks', matS: 0.5 }); box(kx, 0.55, kz - 0.35, 2.8, 1.1, 0.2, [0.55, 0.32, 0.2], { mat: 'planks', matS: 0.5 }); box(kx, 1.12, kz - 0.42, 2.9, 0.05, 0.4, [0.92, 0.9, 0.86], { spec: 0.6 });
  put(M.mm(M.T(kx, 2.5, kz - 0.55), M.RX(0.35), M.S(3.1, 0.04, 1.0)), [0.85, 0.2, 0.25], { mat: 'cloth', matS: 0.4 }); for (let i = 0; i < 8; i++) box(kx - 1.36 + i * 0.39, 2.3, kz - 1.0, 0.39, 0.16, 0.02, i % 2 ? [0.95, 0.95, 0.92] : [0.85, 0.2, 0.25], {});
  put(M.mm(M.T(kx, 2.85, kz - 0.32), M.RY(Math.PI), M.S(2.2, 0.55, 1)), [1, 1, 1], { mesh: 'quad', tex: TX.p3_s1, noShadow: 1 }); for (let i = 0; i < 5; i++) put(M.mm(M.T(kx - 1.0 + i * 0.45, 1.25, kz - 0.4), M.S(0.08, 0.16, 0.08)), [[0.85, 0.7, 0.5], [0.6, 0.4, 0.3], [0.95, 0.85, 0.7]][i % 3], { mesh: 'cyl32', spec: 0.8 });
  ikBanderitas([-11.5, 3.6, 7.0], [-7.4, 3.9, 7.3], 18, T, 2); ikBanderitas([-7.4, 3.9, 7.3], [0.6, 3.8, 7.6], 30, T, 4); ikBanderitas([0.6, 3.8, 7.6], [4.8, 3.9, 7.2], 18, T, 1); }
