// ANG BABAE SA ISAWAN - shared by all parts: light presets, small acting helpers, the loop start.
'use strict';
const TAIL = DUR - 1.2;
// the corner today, at night: street light, the stall bulb, the embers
const envStreetN = (L, o) => E(ENV_J.night(), Object.assign({ lights: L, shadowC: [3.2, 0, -4.4], shadowR: 7, ambTop: [0.05, 0.065, 0.12], ambBot: [0.025, 0.03, 0.05], exposure: 1.42, bloom: 0.85, bloomThr: 0.95, vig: 0.55, focus: 4, aperture: 0.06 }, o || {}));
// the corner a year and a half ago, at dusk
const envStreetD = (L, o) => E(ENV_J.dusk(), Object.assign({ lights: L, shadowC: [1.5, 0, -4.2], shadowR: 9, exposure: 1.3, focus: 5, aperture: 0.05 }, o || {}));
// the same corner as a memory: warmer, softer, more glow
const envMemory = (L, o) => E(ENV_J.dusk(), Object.assign({ lights: L, shadowC: [2, 0, -4.4], shadowR: 6, sunCol: [1.0, 0.62, 0.45].map(v => v * 1.4), exposure: 1.5, bloom: 1.25, bloomThr: 0.7, vig: 0.72, sat: 1.05, contrast: 0.98, hiTint: [1.08, 1.0, 0.92], focus: 2, aperture: 0.14, grain: 0.05 }, o || {}));
// school in the morning: bright, warm sun, soft shadows
const SUN_AM = V.norm([0.45, 0.62, 0.64]);
const envCampus = (L, o) => E(ENV_J.day(), Object.assign({ sunDir: SUN_AM, sunCol: [1.0, 0.92, 0.78].map(v => v * 3.1), lights: L, shadowC: [0, 0, -6], shadowR: 12, exposure: 0.9, focus: 5, aperture: 0.04, vig: 0.36 }, o || {}));
// under the court roof the sun only comes in from the sides
const envCourt = (L, o) => envCampus(L, Object.assign({ ambTop: [0.24, 0.3, 0.4], ambBot: [0.2, 0.19, 0.16], exposure: 1.08 }, o || {}));
// the bedroom at night: moonlight through the window, the phone and the monitor
const envRoomN = (L, o) => E(ENV_J.night(), Object.assign({ sunDir: V.norm([0.25, 0.5, -0.83]), sunCol: [0.5, 0.65, 1.0].map(v => v * 1.3), ambTop: [0.035, 0.045, 0.075], ambBot: [0.018, 0.02, 0.03], fogDen: 0.008, lights: L, shadowC: [-0.6, 0, -0.8], shadowR: 3.2, shadowSoft: 1.3,
  exposure: 1.62, bloom: 0.75, bloomThr: 0.95, vig: 0.55, ao: 0.95, aoRad: 0.32, focus: 2.5, aperture: 0.05 }, o || {}));
// the bedroom next morning: low sun straight through the window
const envRoomM = (L, o) => E(ENV_J.day(), Object.assign({ sunDir: V.norm([0.62, 0.45, -0.64]), sunCol: [1.0, 0.84, 0.6].map(v => v * 4.2), ambTop: [0.2, 0.22, 0.27], ambBot: [0.15, 0.13, 0.11], fogDen: 0.003, lights: L, shadowC: [-0.4, 0, -0.6], shadowR: 3.2, shadowSoft: 1.3,
  vol: 0.6, volDen: 0.06, volMax: 7, exposure: 1.0, bloom: 0.6, bloomThr: 1.1, vig: 0.42, ao: 0.95, aoRad: 0.32, focus: 2.5, aperture: 0.04 }, o || {}));
// talk spans helper: the phrases a character says
const SAYS = (...idx) => idx.map(i => [TIMING.phrases[i].t, TIMING.phrases[i].e]);
// a stick held in a hand (isaw), pointing up and a little forward
function heldStick(J, kind, tilt) { const h = J.armR; ikSkewerAt(M.mm(M.T(h[0], h[1], h[2]), M.RY(J.yaw || 0), M.RX(-(tilt === undefined ? 1.15 : tilt)), M.T(0, 0, 0.1)), kind || 'isaw', 0.6, 0.24); }
// she eats: the hand goes up to her mouth now and then. t0: when this starts
const EAT = { aR: [-0.12, 0.42, 0.52], eR: [1, -0.3, 0.4], hp: 0.06 }, REST = { aR: [0.15, -0.35, 0.45], eR: [1, 0, 0.3], aL: [0.1, -0.6, 0.35] };
function eatKeys(t0, n, face) { const k = [[-9, REST, { face: face || 'calm' }]]; for (let i = 0; i < n; i++) { k.push([t0 + i * 1.7, EAT, { face: 'chew', dur: 0.25 }]); k.push([t0 + i * 1.7 + 0.75, REST, { face: face || 'calm', dur: 0.3 }]); } return k; }
// phone close-ups at night: the screen is the brightest thing but must stay readable
const envPhoneN = (L, o) => envRoomN(L, Object.assign({ exposure: 1.3, bloom: 0.45, bloomThr: 1.4, vig: 0.62, aperture: 0.02, vol: 0, ao: 0 }, o || {}));
const SW_ = 0.15;   // sidewalk height
