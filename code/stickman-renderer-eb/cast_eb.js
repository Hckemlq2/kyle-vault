// The cast of the Einstein's-brain video (1955 - today). Same drawing style as the other Stickman videos, a NEW cast: only KYLE is reused.
// These are simple stick figures in period clothes, not likenesses: the scientist is recognisable only by the white hair and moustache everyone knows.
'use strict';
const CAST = {
  // KYLE, the host (the client's own character, reused in every video)
  kyle: { name: 'Kyle', seed: 1, s: 1, face: 'smile', hair: { style: 'crop', col: 'black' }, feat: { brows: 1, browW: 1.3, browL: 1.22, browUp: 7, stache: 'thin' },
    outfit: { col: '#f4e9a4', neck: 'v', trim: '#e2d27c', bot: '#3d4b6e', botH: 0.2 } },
  // THE SCIENTIST: a cloud of white hair, white moustache, grey sweater
  einstein: { name: 'Einstein', seed: 51, s: 0.97, k: { tw: 1.06 }, face: 'calm', hair: { style: 'tufts', col: 'white', puffs: [{ az: 1.45, el: 0.5, r: 0.36 }, { az: -1.45, el: 0.5, r: 0.36 }, { az: 0.75, el: 1.0, r: 0.3 }, { az: -0.75, el: 1.0, r: 0.3 }, { az: 0, el: 1.25, r: 0.3 }, { az: 2.4, el: 0.45, r: 0.34 }, { az: -2.4, el: 0.45, r: 0.34 }, { az: 3.14, el: 0.85, r: 0.36 }] },
    feat: { brows: 1, browW: 1.5, browL: 1.15, browCol: '#d6d4cf', stache: 'thick', wr: 1 }, outfit: { col: '#8d9189', rib: 1, neck: 'round', trim: '#a8aca3', bot: '#4a4640', botH: 0.2 } },
  // THE DOCTOR in 1955: side parting, square glasses, long white coat over shirt and tie
  harvey: { name: 'Doctor', seed: 52, s: 1.0, face: 'serious', hair: { style: 'part', col: 'dark' }, feat: { brows: 1, browW: 1.1, glasses: 'rect' },
    outfit: { col: '#f1f0e8', shape: 'dress', flare: 1.02, neck: 'coat', hem: '#d9d7cc', pocket: 1, bot: '#3b3f48' } },
  // THE DOCTOR in 1978: grey now, the same glasses, mustard cardigan
  harveyOld: { name: 'Doctor 1978', seed: 53, s: 0.98, k: { tw: 1.05 }, face: 'calm', hair: { style: 'part', col: 'grey' }, feat: { brows: 1, browW: 1.1, browCol: '#b9b7b3', glasses: 'rect', wr: 1 },
    outfit: { col: '#b58a34', rib: 1, neck: 'v', trim: '#e9e4d4', buttons: 3, btnY: 0.42, placket: 0.62, bot: '#5a4a3a', botH: 0.2 } },
  // A NIGHT NURSE: hair pinned up, white dress with a pale-blue apron band
  nurse: { name: 'Nurse', seed: 54, s: 0.94, k: { leg: 0.92 }, face: 'sad', hair: { style: 'lola', col: 'dark', bun: { az: 3.0, el: 0.95, r: 0.25, pin: '#e9eef2' } }, feat: { brows: 1, browW: 0.9, lash: 1 },
    outfit: { col: '#f3f4f2', shape: 'dress', flare: 1.25, neck: 'round', trim: '#b9d2e2', hem: '#b9d2e2', sash: '#b9d2e2', sashY: 0.44 } },
  // THE SON: tall, brown suit, grey hat
  son: { name: 'Son', seed: 55, s: 1.05, k: { tw: 1.08 }, face: 'stern', hair: { style: 'short', col: 'brown', hat: { type: 'brim', col: '#6a655c', w: 1.2 } }, feat: { brows: 1, browW: 1.3 },
    outfit: { col: '#6f4f38', neck: 'coat', bot: '#4a3628', botH: 0.2 } },
  // THE HOSPITAL DIRECTOR: thin grey hair, round glasses, navy suit
  boss: { name: 'Director', seed: 56, s: 1.0, k: { tw: 1.14 }, face: 'stern', hair: { style: 'under', col: 'grey' }, feat: { brows: 1, browW: 1.4, browCol: '#8a8884', glasses: 'round', wr: 1 },
    outfit: { col: '#2f3a55', neck: 'coat', bot: '#262e44', botH: 0.2 } },
  // THE REPORTER, 1978: longer brown hair, moustache, orange shirt with a big collar, jeans
  reporter: { name: 'Reporter', seed: 57, s: 1.0, face: 'smile', hair: { style: 'm', col: 'brown' }, feat: { brows: 1, browW: 1.1, stache: 'thin' },
    outfit: { col: '#c8742c', neck: 'polo', trim: '#f0dcc0', buttons: 2, btnY: 0.34, placket: 0.5, pocket: 1, bot: '#3f587e', botH: 0.22, belt: '#3a2618' } },
  // TWO RESEARCHERS in white coats
  sciA: { name: 'Researcher', seed: 58, s: 0.95, face: 'think', hair: { style: 'lola', col: 'black', bun: { az: 2.9, el: 0.9, r: 0.24, pin: '#2a2a30' } }, feat: { brows: 1, browW: 0.9, lash: 1, glasses: 'round' },
    outfit: { col: '#f1f0e8', shape: 'dress', flare: 1.02, neck: 'coat', hem: '#d9d7cc', pocket: 1, bot: '#3d4660' } },
  sciB: { name: 'Researcher 2', seed: 59, s: 1.02, face: 'hmm', hair: { style: 'short', col: 'black' }, feat: { brows: 1, browW: 1.2, stubble: 'rgba(40,30,28,0.5)' },
    outfit: { col: '#f1f0e8', shape: 'dress', flare: 1.02, neck: 'coat', hem: '#d9d7cc', pocket: 1, bot: '#4a4038' } },
  // MUSEUM VISITORS: a boy in a red cap and his mother
  kid: { name: 'Boy', seed: 60, s: 0.7, k: { leg: 0.84, hd: 1.14, arm: 0.95 }, face: 'wide', hair: { style: 'short', col: 'brown', hat: { type: 'cap', col: '#c8322a', visor: '#a82620' } }, feat: { brows: 1, browW: 0.9, blush: 1 },
    outfit: { col: '#3f7fb8', stripes: '#eef2f6', neck: 'round', trim: '#eef2f6', bot: '#4a4a52', botH: 0.28, pack: '#d9a72a' } },
  mom: { name: 'Mother', seed: 61, s: 0.96, k: { leg: 0.92 }, face: 'smile', hair: { style: 'long', col: 'brown' }, feat: { brows: 1, browW: 0.9, lash: 1, blush: 1 },
    outfit: { col: '#2f8a84', shape: 'dress', flare: 1.25, neck: 'v', trim: '#d9efe9', hem: '#226a66', sash: '#226a66', sashY: 0.44 } } };
