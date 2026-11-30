// set / cast test views: t.html?v=<view>
'use strict';
const QV = new URLSearchParams(location.search).get('v') || 'k1';
const BOW = [[-9, 'idle', { face: 'bowed', hp: 0.55, lean: 0.14 }]];
function testRiders(T, cam, jx, jy, jz, o) { o = o || {}; const seat = (side, k) => hjSeat(jx, jy, jz, side, k), bow = c => Object.assign({ keys: BOW, life: 0.25 }, c);
  if (!o.noPaolo) perform(CAST.paolo, T, cam, Object.assign({ keys: [[-9, 'idle', { face: 'nervous' }]] }, seat(-1, 0)));
  perform(CAST.lola, T, cam, bow(seat(-1, 1))); perform(CAST.manong, T, cam, bow(seat(-1, 2))); perform(CAST.ate, T, cam, bow(seat(-1, 3))); perform(CAST.binata, T, cam, bow(seat(-1, 4)));
  perform(CAST.estudyante, T, cam, bow(seat(1, 0))); perform(CAST.kargador, T, cam, bow(seat(1, 1))); perform(CAST.nanay, T, cam, bow(seat(1, 2))); perform(CAST.empleyado, T, cam, bow(seat(1, 3)));
  perform(CAST.driver, T, cam, { at: [jx + 0.4, jy + JP_.F, jz + 0.95], yaw: 0, sit: { h: 0.45, fwd: 0.3 }, keys: [[-9, 'idle', { face: 'bowed', hp: 0.1 }]], life: 0.2, handL: [jx + 0.24, jy + 1.5, jz + 1.13], handR: [jx + 0.56, jy + 1.5, jz + 1.13] }); }
shot(0, (lt, u, T) => { const L = []; let cam, jz = 0, jx = LANE, day = 0, riders = 1, jo = { il: 1, hl: 1, tl: 1, wip: Math.sin(T * 3) }, mini = 0; const J = (x, y, z) => [jx + x, y, jz + z];
  if (QV === 'k1') { jz = -16; cam = CAM([1.2, 1.0, 9], [-1.2, 1.9, -8], 58); }
  if (QV === 'k2') { jz = -40; cam = CAM([1.5, 1.6, 7.5], [-4.2, 1.5, 1.2], 58); }
  if (QV === 'k3') { jz = -40; cam = CAM([-2.8, 1.6, 4.6], [5, 1.7, 0.2], 58); }
  if (QV === 'k4') { jz = -40; cam = CAM([0.5, 9, 16], [-0.5, 0, -2], 58); }
  if (QV === 'j1') cam = CAM([1.9, 1.3, 7.6], [-1.5, 1.25, 1.5], 58);
  if (QV === 'j2') cam = CAM([-3.0, 1.5, -7.2], [-1.5, 1.3, -2], 58);
  if (QV === 'j3') cam = CAM([-7.5, 1.6, 0.4], [-1.5, 1.25, 0.2], 62);
  if (QV === 'in1') cam = CAM(J(0, 1.6, -3.3), J(0, 1.42, 1.2), 64);
  if (QV === 'in2') cam = CAM(J(0.12, 1.75, 0.4), J(-0.1, 1.3, -2.6), 64);
  if (QV === 'in3') cam = CAM(J(0.5, 1.55, -0.75), J(-0.62, 1.5, -1.9), 58);
  if (QV === 'drv') cam = CAM(J(-0.15, 1.62, -0.45), J(0.3, 1.6, 1.4), 58);
  if (QV === 'mir') { cam = CAM(J(-0.2, 1.62, 0.25), J(0, 1.95, 1.49), 40); jo.portal = 1; jo.glass = 1; mini = 1; }
  if (QV === 'mir2') { cam = CAM(J(-0.1, 1.82, 0.45), J(0, 1.95, 1.49), 40); jo.portal = 1; jo.glass = 1; mini = 1; }
  if (QV === 'mir3') { cam = CAM(J(-0.3, 1.7, -1.3), J(0, 1.93, 1.49), 26); jo.portal = 1; jo.glass = 1; mini = 1; }
  if (QV === 'drv2') cam = CAM(J(-0.25, 1.78, 0.1), J(0.32, 1.62, 1.4), 58);
  if (QV === 'in4') cam = CAM(J(0.1, 1.62, -1.25), J(-0.62, 1.55, -1.9), 58);
  if (QV === 'in5') cam = CAM(J(-0.2, 1.7, -3.05), J(-0.55, 1.5, 0.3), 50);
  if (QV === 'stop') { jz = ZB + 2.6; cam = CAM([0.8, 1.6, ZB + 8.5], [-3.8, 1.5, ZB], 58); }
  if (QV === 'day') { jz = -400; day = 1; riders = 0; cam = CAM([1.0, 1.5, 7.5], [-3.2, 0.8, 0.5], 58); }
  const B = M.T(jx, 0, jz); hjStreet(T, cam, L, { wet: 1, rain: day ? 0 : 1, day, lamps: day ? 0 : 1, kanto: day ? { lamp: 0, bulb: 0 } : {}, skip: (x, z) => Math.abs(x - jx) < 0.95 && z > jz - 2.7 && z < jz + 3.0 });
  if (jz > -300) hjJeep(B, T, cam, L, jo);
  if (mini) { const q = new URLSearchParams(location.search), s = +(q.get('s') || 0.33), Bm = M.mm(B, M.T(0, JP_.MIR[1], JP_.MIR[2] + 0.06), M.RY(Math.PI), M.RX(+(q.get('a') || 0.35)), M.S(s, s, s), M.T(0, -(+(q.get('y') || 1.72)), -0.5)); hjJeep(Bm, T, cam, L, { sc: s, mini: 1, il: 1 }); }
  if (day) { hjTsinelas([-2.2, 0.01, 1.2], 0.7); perform(CAST.aling, T, cam, { at: [-3.4, 0.6], yaw: 1.2, keys: [[-9, 'think', { face: 'worry' }]] }); }
  if (riders && jz > -300) testRiders(T, cam, jx, 0, jz, {});
  if (QV === 'k2') perform(CAST.kyle, T, cam, { at: [-3.7, 0.12, 1.6], yaw: 1.0, keys: [[-9, 'explain', { face: 'smile' }]] });
  if (QV === 'stop') perform(CAST.paolo, T, cam, { at: [-3.6, 0.09, ZB + 0.2], yaw: 1.2, keys: [[-9, 'idle', { face: 'worry' }]] });
  return { cam, env: hjEnv(day ? 'day' : 'night', L, { sc: cam.target }) }; });
