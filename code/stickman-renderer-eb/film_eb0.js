// EINSTEIN'S BRAIN - shared by all parts: light presets and the loop.
'use strict';
const TAIL = DUR - 1.2;
const MOON_S = V.norm([0.3, 0.42, 0.86]), MOON_N = V.norm([-0.3, 0.5, -0.81]);
// inside at night: almost no sky light, the lamps do the work, the moon comes through the windows
const envNightIn = (L, o) => E(ENV_J.night(), Object.assign({ sunDir: MOON_S, moonDir: MOON_S, sunCol: [0.55, 0.7, 1.05].map(v => v * 1.5), ambTop: [0.05, 0.06, 0.09], ambBot: [0.03, 0.03, 0.04], fogCol: [0.03, 0.04, 0.06], fogDen: 0.012, lights: L, shadowC: [0, 0, 0], shadowR: 9, shadowSoft: 1.6,
  vol: 0.3, volDen: 0.03, volMax: 12, exposure: 1.5, bloom: 0.7, bloomThr: 1.0, vig: 0.52, ao: 0.95, aoRad: 0.42 }, o || {}));
const envDayIn = (L, o) => E(ENV_J.day(), Object.assign({ ambTop: [0.34, 0.36, 0.4], ambBot: [0.24, 0.22, 0.19], fogDen: 0.004, lights: L, shadowC: [0, 0, 0], shadowR: 9, shadowSoft: 1.5, vol: 0.3, volDen: 0.02, volMax: 12, exposure: 1.0, bloom: 0.5, bloomThr: 1.25, vig: 0.42, ao: 0.95, aoRad: 0.42 }, o || {}));
