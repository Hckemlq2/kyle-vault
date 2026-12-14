'use strict';
// loop tail: the last 1.2 s zoom from his phone back to the opening picture (her on her second floor with the bouquet), so the last frame equals the first; captions stop after the last word
shot(TAIL, (lt, u, T) => SH[0].f(T - DUR, 0, T - DUR), { tr: 'zoom', d: 0.2, zin: 0.5, zout: 0.4 });
{ const cap0 = captions; window.captions = T => { if (T < TIMING.voiceEnd + 0.12) cap0(T); }; }
