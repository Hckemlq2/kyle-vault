// Sky and light presets (dusk / night / day), taken from the Kuchisake-onna street set.
'use strict';
const SUN_JD = V.norm([-0.25, 0.3, -0.92]), SUN_JN = V.norm([-0.38, 0.5, -0.78]), SUN_JDAY = V.norm([0.22, 0.86, 0.5]);
const ENV_J = {
  dusk: () => ({ sunDir: SUN_JD, sunCol: [1.0, 0.5, 0.5].map(v => v * 1.15), ambTop: [0.15, 0.14, 0.26], ambBot: [0.075, 0.06, 0.09], fogCol: [0.27, 0.13, 0.12], fogDen: 0.017, skyTop: [0.03, 0.045, 0.19], skyMid: [0.36, 0.15, 0.3], skyBot: [1.05, 0.44, 0.13],
    moonDir: V.norm([0.36, 0.55, -0.75]), moonCol: [1.0, 0.95, 0.85], moon: 1, stars: 0.3, cloud: 0.75, cloudCol: [0.5, 0.2, 0.2], shadowC: [0, 0, 0], shadowR: 16, shadowSoft: 2.2, exposure: 1.36, sat: 1.1, contrast: 1.07, shadowTint: [0.92, 0.96, 1.14], hiTint: [1.05, 1.0, 0.94], vol: 0.14, volDen: 0.012, volMax: 40,
    bloom: 0.8, bloomThr: 0.95, ao: 0.85, aoRad: 0.5, vig: 0.5, grain: 0.03, ca: 0.006, focus: 8, aperture: 0.2, dofR: 8, outCol: [0.012, 0.01, 0.012], outPx: 2.2 }),
  night: () => Object.assign(ENV_J.dusk(), { sunDir: SUN_JN, sunCol: [0.55, 0.72, 1.1].map(v => v * 1.7), ambTop: [0.045, 0.06, 0.11], ambBot: [0.022, 0.026, 0.042], fogCol: [0.03, 0.045, 0.085], fogDen: 0.02, skyTop: [0.004, 0.01, 0.04], skyMid: [0.02, 0.04, 0.115], skyBot: [0.075, 0.06, 0.12],
    moonDir: SUN_JN, moonCol: [0.85, 0.93, 1.0], stars: 1, cloud: 0.85, cloudCol: [0, 0, 0], exposure: 1.55, shadowSoft: 1.8 }),
  day: () => Object.assign(ENV_J.dusk(), { sunDir: SUN_JDAY, sunCol: [1.0, 0.94, 0.8].map(v => v * 3.5), ambTop: [0.3, 0.4, 0.56], ambBot: [0.2, 0.2, 0.16], fogCol: [0.62, 0.72, 0.8], fogDen: 0.01, skyTop: [0.08, 0.3, 0.82], skyMid: [0.38, 0.62, 0.94], skyBot: [0.8, 0.88, 0.94],
    moonDir: SUN_JDAY, moonCol: [1, 0.96, 0.82], stars: 0, cloud: 0.75, cloudCol: [0.7, 0.72, 0.74], exposure: 0.96, sat: 1.1, contrast: 1.06, shadowTint: [1, 1, 1.04], hiTint: [1.03, 1, 0.96], vol: 0.2, bloom: 0.45, bloomThr: 1.3, vig: 0.32, shadowSoft: 1.6 }) };
