// ANG BABAE SA ISAWAN - PART 2: shared helpers (the Part 1 ones that lived in its shot files), the new light presets and the kilig helpers.
'use strict';
const ST0 = IK.STOOL, HER_SIT = { at: [ST0[0], ST0[1], ST0[2]], yaw: 0.85, sit: { h: 0.6, fwd: 0.28 } }, HER_HEAD = [2.0, 1.29, -4.5], KY_SIT = { at: [IK.STOOL2[0], IK.STOOL2[1], IK.STOOL2[2]], yaw: -0.75, sit: { h: 0.6, fwd: 0.28 } };
function pamaypay(p, T, k) { const a = Math.sin(T * 9) * 0.5 * (k === undefined ? 1 : k); put(M.mm(M.T(p[0], p[1], p[2]), M.RZ(0.3 + a), M.T(0, 0.12, 0), M.S(0.2, 0.24, 0.012)), [0.78, 0.66, 0.42], { mesh: 'sphere', mat: 'banig', matS: 0.2, noShadow: 1 }); tube(p, [p[0], p[1] - 0.12, p[2]], 0.008, [0.6, 0.5, 0.3], { stud: 0 }); }
function manong(T, cam) { perform(CAST.manong, T, cam, { at: [IK.VEND[0], SW_, IK.VEND[1]], yaw: 0, keys: [[-9, 'idle', { face: 'calm', aR: [0.35, -0.05, 0.6], eR: [1, -0.4, 0], hp: 0.25 }]], look: [-9, IK.GRILL] }); pamaypay([4.35, 1.28, -5.12], T); }
const KY_NOW = [5.3, SW_, -3.62];
const HOLD = { aL: [-0.06, -0.12, 0.6], aR: [-0.06, -0.12, 0.6], eL: [1, -0.5, 0], eR: [1, -0.5, 0], hp: 0.32 }, HUG = { aL: [-0.22, -0.2, 0.32], aR: [-0.22, -0.2, 0.32], eL: [1, -0.2, 0.2], eR: [1, -0.2, 0.2], hp: -0.05 };
const IN_BED = { at: ROOM.SIT, yaw: 0, sit: { h: 0.1, fwd: 0.62 } }, AT_DESK = { at: [1.08, 0, -0.95], yaw: Math.PI / 2, sit: { h: 0.5, fwd: 0.3 } };
// the phone between his hands, turned to his face
function phoneInHands(J, scr, L, cam, o) { const mid = V.lerp(J.armL, J.armR, 0.5), p = [mid[0], mid[1] + 0.07, mid[2]]; return ikPhone(p, ikFace(p, J.head), scr, Object.assign({ em: 0.4, glow: 0.9, L, cam }, o || {})); }
const PH_EYE0 = [-1.34, 1.31, -0.98], PH_EYE = V.lerp(PH_EYE0, ROOM.PHONE_I, 0.34), PH_R = ikFace(ROOM.PHONE_I, PH_EYE0, 0.04);
// a phone anywhere, its screen turned to `eye` (for close-ups outdoors)
function phoneAt(p, eye, scr, o) { return ikPhone(p, ikFace(p, eye, (o && o.roll) || 0), scr, o); }
// part of a texture (for scrolling a long chat): y0 = where the window starts (0 top .. 1), frac = how much of it shows
const texSub = (t, y0, frac) => [t[0], t[1] + t[3] * y0, t[2], t[3] * frac];
// a bubble pops: 0 before t, springs to 1 after
const pop = (T, t, d) => backOut(sat((T - t) / (d || 0.18)));
// typing thumbs (screen units) that jiggle while he types
const typeThumbs = (T, on) => on ? [[0.24 + Math.sin(stepT(T, 15) * 23) * 0.06, -0.36, 0.3 + 0.3 * Math.sin(stepT(T, 15) * 41)], [-0.26 + Math.sin(stepT(T, 15) * 17) * 0.05, -0.37, 0.3 + 0.3 * Math.cos(stepT(T, 15) * 37)]] : [[0.62, -0.3, 0], [-0.62, -0.28, 0]];
// a palamig cup in her left hand
function palamigCup(J) { const h = J.armL; put(M.mm(M.T(h[0], h[1] + 0.05, h[2] + 0.02), M.S(0.07, 0.11, 0.07)), [0.95, 0.6, 0.2], { mesh: 'cyl32', spec: 1.2 }); tube([h[0] + 0.01, h[1] + 0.1, h[2] + 0.02], [h[0] + 0.03, h[1] + 0.2, h[2] + 0.02], 0.004, [0.9, 0.2, 0.3], { stud: 0 }); }
// a laptop open on his lap (sitting at p, facing yaw)
function lapLaptop(p, yaw, scrEm) { const m = M.mm(M.T(p[0] + Math.sin(yaw) * 0.32, 0.68, p[2] + Math.cos(yaw) * 0.32), M.RY(yaw)); put(M.mm(m, M.S(0.34, 0.018, 0.24)), [0.55, 0.57, 0.6], { spec: 0.9 }); put(M.mm(m, M.T(0, 0.11, -0.115), M.RX(-0.25), M.S(0.34, 0.22, 0.012)), [0.3, 0.31, 0.33], { spec: 0.9 });
  if (scrEm) put(M.mm(m, M.T(0, 0.11, -0.108), M.RX(-0.25), M.S(0.3, 0.19, 1)), [1, 1, 1], { mesh: 'quad', tex: TX.ik_mon, em: scrEm, noShadow: 1 }); }
// heartbeat: lub-dub pulses (0..1) every 1/rate seconds from t0
function hbPulse(T, t0, rate) { if (T < t0) return 0; const x = ((T - t0) * (rate || 1.6)) % 1 / (rate || 1.6), a = Math.exp(-(((x - 0.02) / 0.035) ** 2)), b = 0.7 * Math.exp(-(((x - 0.2) / 0.035) ** 2)); return Math.max(a, b); }
// a little camera "thump" on the heartbeat (only on kilig beats)
const thump = (cam, k) => Object.assign({}, cam, { fov: cam.fov * (1 - 0.035 * k) });
// where she waits at her building: behind the first-floor railing, next to the opening
const WAIT2 = [4.0, 0.16, -2.45], HER_WH = [4.0, 1.23, -2.45];
// the boys stop in the yard: Kyle, the tropa, the other tropa
const KS = [6.9, 0, 1.0], TS = [7.65, 0, 1.45], T2S = [7.25, 0, 1.95], KS_H = [6.9, 1.21, 1.0];
// holding hands in front of her building
const K_H = [5.5, 0, -0.8], H_H = [5.12, 0, -1.18], HANDS = [5.31, 0.8, -0.99];
// then, talking to the tropa: Kyle turns to them, she stands at his left, hands still held
const K_YT = 0.8, H_T = [5.92, 0, -1.15], HANDS_T = [5.72, 0.66, -0.9];
const yawTo = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
// her stepping out from the corridor (0.16 up) to the yard
const corrY = z => z < -2.02 ? 0.16 : Math.max(0, 0.16 - (z + 2.02) * 0.9);
// students in her building's yard by day (behind the action)
function hbYard(T, cam, skip) { skip = skip || {};
  if (!skip.ef) { perform(CAST.stuE, T, cam, { at: [5.6, 0, 3.15], yaw: Math.PI + 0.2, sit: { h: 0.45, fwd: 0.25 }, keys: [[-9, 'laugh', { face: 'laugh' }]] }); perform(CAST.stuF, T, cam, { at: [6.4, 0, 3.15], yaw: Math.PI - 0.3, sit: { h: 0.45, fwd: 0.25 }, keys: [[-9, 'explain', { face: 'happy' }]] }); }
  if (!skip.d) perform(CAST.stuD, T, cam, { walk: { from: [-9, 2.3], to: [13, 2.1], t0: skip.tw || 0, t1: (skip.tw || 0) + 16, stride: 0.42 }, yaw: Math.PI / 2, keys: [[-9, 'idle', { face: 'smile' }]] }); }
// the cool, flat look for "hindi na kami kasing sigla"
const envCool = (L, o) => E(ENV_J.day(), Object.assign({ sunDir: V.norm([0.2, 0.8, 0.5]), sunCol: [0.75, 0.8, 0.9].map(v => v * 1.5), ambTop: [0.42, 0.46, 0.52], ambBot: [0.26, 0.27, 0.28], lights: L, shadowR: 10, exposure: 0.95, bloom: 0.3, vig: 0.5, sat: 0.6, hiTint: [0.94, 0.98, 1.04], focus: 4, aperture: 0.05 }, o || {}));
// the kilig look: warm low sun, glow, soft vignette
const envGold = (L, o) => E(ENV_J.day(), Object.assign({ sunDir: V.norm([-0.75, 0.35, 0.55]), sunCol: [1.0, 0.72, 0.42].map(v => v * 3.2), ambTop: [0.32, 0.3, 0.32], ambBot: [0.24, 0.18, 0.13], lights: L, shadowR: 10, exposure: 1.0, bloom: 0.85, bloomThr: 0.95, vig: 0.45, sat: 1.08, hiTint: [1.08, 1.0, 0.9], focus: 4, aperture: 0.05 }, o || {}));
// her building and the walk home at night
const envHBN = (L, o) => E(ENV_J.night(), Object.assign({ lights: L, shadowR: 10, ambTop: [0.05, 0.065, 0.12], ambBot: [0.025, 0.03, 0.05], exposure: 1.45, bloom: 0.9, bloomThr: 0.9, vig: 0.5, focus: 4, aperture: 0.05 }, o || {}));
// a phone close-up outdoors at night (screen readable)
const envPhoneO = (L, o) => envHBN(L, Object.assign({ exposure: 1.25, bloom: 0.45, bloomThr: 1.4, vig: 0.6, aperture: 0.02, vol: 0, ao: 0 }, o || {}));
// afternoon in the school court (warmer than the Part 1 morning)
const envCourtPM = (L, o) => envCourt(L, Object.assign({ sunDir: V.norm([-0.5, 0.42, 0.75]), sunCol: [1.0, 0.8, 0.55].map(v => v * 3.2), hiTint: [1.06, 1.0, 0.92], bloom: 0.6 }, o || {}));
// poses for Part 2
const LEAN = { aL: [0.1, -0.05, 0.5], aR: [0.1, -0.05, 0.5], lean: 0.12, hp: 0.1 };                                         // forearms on the railing
const TUCK = { aL: [0.1, -0.05, 0.5], aR: [0.28, 0.68, 0.1], eR: [1, -0.8, 0], lean: 0.06, hp: -0.04 };                     // tucks her hair behind her ear
const CHEEKS = { aL: [-0.16, 0.08, 0.42], aR: [-0.16, 0.08, 0.42], eL: [1, -0.5, 0.2], eR: [1, -0.5, 0.2], hp: 0.06 };       // hands clutched to his chest: kinikilig
const MOUTH = { aL: [-0.08, 0.5, 0.5], aR: [-0.08, 0.5, 0.5], eL: [1, -0.4, 0.3], eR: [1, -0.4, 0.3], hp: 0.1 };          // hands over her mouth, smiling
const SCRATCH = { aR: [0.2, 0.8, 0.05], eR: [1, -0.9, 0], aL: [0.08, -0.6, 0.25], hp: 0.14 };                               // scratches the back of his head, shy
const OFFER = { aR: [0.02, -0.02, 0.78], eR: [1, -0.15, 0], hp: 0.04 };                                                     // hand held out: akin na
const BAGHOLD = { aR: [0.16, -0.78, 0.12], eR: [1, 0.2, 0], hp: 0.02 };                                                     // carrying a bag at his side
const RELIEF = { aR: [-0.28, 0.12, 0.3], eR: [1, -0.3, 0.2], aL: [0.1, -0.6, 0.2], hp: -0.06 };                            // hand on his chest
const SNAP = { aL: [-0.02, 0.38, 0.72], aR: [-0.02, 0.38, 0.72], eL: [1, -0.3, 0], eR: [1, -0.3, 0], hp: -0.05 };          // phone held up to take a picture
const KEYS = { aL: [-0.04, -0.22, 0.62], aR: [-0.04, -0.22, 0.62], eL: [1, -0.4, 0], eR: [1, -0.4, 0], hp: 0.12 };         // hands on the keyboard
const HOLDT = ty => Object.assign({}, HOLD, { aL: [-0.06, -0.12 + ty, 0.6], aR: [-0.06, -0.12 - ty, 0.6] });              // HOLD with typing thumbs
// someone going up or down her building's stairs (y follows the steps)
function stairWalk(c, T, cam, w, o) { const p = walkPath(T, T, w); return perform(c, T, cam, Object.assign({ walk: w, at: [0, hbStairY(p.z), 0] }, o)); }
// people crossing in front of the admin building (t0: when they start)
function adminExtras(T, cam, t0) { perform(CAST.stuD, T, cam, { walk: { from: [-9, -4.0], to: [9, -4.1], t0: t0, t1: t0 + 14, stride: 0.42 }, yaw: Math.PI / 2, keys: [[-9, 'idle', { face: 'smile' }]] });
  perform(CAST.stuE, T, cam, { walk: { from: [8.5, -1.0], to: [-8.5, -0.6], t0: t0 + 1, t1: t0 + 15, stride: 0.42 }, yaw: -Math.PI / 2, keys: [[-9, 'explain', { face: 'talk' }]] }); }
// the bench under the narra tree (admin set): where they sit at recess
const BN_K = [4.0, 0, -3.48], BN_H = [3.2, 0, -3.48], BN_KH = [4.0, 0.98, -3.48], BN_HH = [3.2, 0.86, -3.48];
// the night stairs: Kyle waits here, she stops here
const HER_B = [14.3, 0, 1.9], HER_BH = [14.3, 1.07, 1.9], KW_H = [13.7, 1.21, 2.5];
