// ANG HULING JEEP: the drawn 2D cast. KYLE is the client's own character (unchanged). Everyone else is new for this video.
// The passengers and the driver are the dead: grey skin, heads down, eyes shut; when they look up the eyes are hollow (face 'multo').
'use strict';
FACES.multo = { eye: 'hollow', mouth: 'void', mw: 15, mh: 40 };   // empty black eyes, mouth hanging open
FACES.multo2 = { eye: 'hollow', mouth: 'line' };                  // empty black eyes, mouth shut
FACES.bowed = { eye: 'closed', mouth: 'line' };
const GHOST = '#aeb7c8';
const CAST = {
  kyle: { name: 'Kyle', seed: 1, s: 1, face: 'smile', hair: { style: 'crop', col: 'black' }, feat: { brows: 1, browW: 1.3, browL: 1.22, browUp: 7, stache: 'thin' },
    outfit: { col: '#f4e9a4', neck: 'v', trim: '#e2d27c', bot: '#3d4b6e', botH: 0.2 } },
  paolo: { name: 'Paolo', seed: 21, s: 0.98, face: 'calm', hair: { style: 'part', col: 'black' }, feat: { brows: 1, browW: 1.1 }, outfit: { col: '#4f86c6', neck: 'polo', trim: '#e9eef5', bot: '#2a2f3c', botH: 0.22, buttons: 2 } },
  lola: { name: 'Lola', seed: 33, s: 0.88, k: { leg: 0.86, tw: 1.05 }, face: 'bowed', skin: GHOST, hair: { style: 'granny', col: 'white', bun: { az: Math.PI, el: 0.9, r: 0.26 } }, feat: { brows: 1, wr: 1 },
    outfit: { col: '#8d7f9c', shape: 'dress', neck: 'round', trim: '#b9aec6', dots: '#6b5d7c', shawl: { col: '#5c5364', hem: '#463e4e' } } },
  driver: { name: 'Drayber', seed: 44, s: 1.06, k: { tw: 1.25, th: 1.05 }, face: 'bowed', skin: GHOST, hair: { style: 'short', col: 'black' }, feat: { brows: 1 },
    outfit: { col: '#6f7466', neck: 'polo', trim: '#585c50', bot: '#2a2a2a', botH: 0.2, shape: 'broad', towel: { col: '#d9d6c8', stripe: '#8e2f2a' } } },
  manong: { name: 'Manong', seed: 51, s: 1.0, face: 'bowed', skin: GHOST, hair: { style: 'short', col: 'grey', hat: { type: 'brim', col: '#a88d55', band: '#5a4a2a', w: 1.5 } }, feat: { brows: 1, wr: 1 }, outfit: { col: '#a9aba3', neck: 'sando', trim: '#8d8f88', bot: '#3a3d44', botH: 0.22 } },
  ate: { name: 'Ate', seed: 52, s: 0.97, k: { tw: 0.9 }, face: 'bowed', skin: GHOST, hair: { style: 'long', col: 'ink' }, feat: { brows: 0, lash: 1 }, outfit: { col: '#a3adbf', shape: 'dress', neck: 'round', trim: '#8791a4', hem: '#7b8597' } },
  empleyado: { name: 'Empleyado', seed: 53, s: 1.02, face: 'bowed', skin: GHOST, hair: { style: 'part', col: 'dark' }, feat: { brows: 1, glasses: 'rect' }, outfit: { col: '#b4bbc2', neck: 'polo', trim: '#9aa1a8', bot: '#2d3038', botH: 0.22, buttons: 2, pocket: 1 } },
  estudyante: { name: 'Estudyante', seed: 54, s: 0.9, k: { tw: 0.9 }, face: 'bowed', skin: GHOST, hair: { style: 'part', col: 'ink', puffs: [{ az: 2.0, el: 0.1, r: 0.3 }, { az: -2.0, el: 0.1, r: 0.3 }] }, feat: { brows: 0, lash: 1 }, outfit: { col: '#cdd1d6', neck: 'round', trim: '#2f3c63', bot: '#2f3c63', botH: 0.3 } },
  kargador: { name: 'Kargador', seed: 55, s: 1.05, k: { tw: 1.2 }, face: 'bowed', skin: GHOST, hair: { style: 'under', col: 'black' }, feat: { brows: 1, browW: 1.3, stubble: 1 }, outfit: { col: '#86706c', neck: 'round', trim: '#6e5b58', bot: '#34343a', botH: 0.2, shape: 'broad', towel: { col: '#c9c6ba', stripe: '#4a5a7a' } } },
  nanay: { name: 'Nanay', seed: 56, s: 0.95, face: 'bowed', skin: GHOST, hair: { style: 'lola', col: 'dark', bun: { az: Math.PI, el: 1.0, r: 0.25 } }, feat: { brows: 1 }, outfit: { col: '#7f9a90', shape: 'dress', neck: 'round', trim: '#aebfb7', dots: '#5d766d' } },
  binata: { name: 'Binata', seed: 57, s: 1.0, face: 'bowed', skin: GHOST, hair: { style: 'crop', col: 'black', hat: { type: 'cap', col: '#4a5568', band: '#2f3745' } }, feat: { brows: 1 }, outfit: { col: '#5f6670', neck: 'round', trim: '#4c525b', bot: '#26282e', botH: 0.2 } },
  // the neighbour who finds the slipper in the morning (alive: normal skin)
  aling: { name: 'Aling', seed: 61, s: 0.94, face: 'worry', hair: { style: 'lola', col: 'black', bun: { az: Math.PI, el: 1.0, r: 0.26 } }, feat: { brows: 1 }, outfit: { col: '#6fae9c', shape: 'dress', neck: 'round', trim: '#f3ead8', dots: '#c8456b' } } };
CAST.paoloG = Object.assign({}, CAST.paolo, { name: 'PaoloG', skin: GHOST, face: 'bowed' });
