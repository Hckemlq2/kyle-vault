'use strict';
// loop tail: the last 1.2 s whip from the admin building back to the opening picture (the grill at night), so the last frame equals the first; captions stop after the last word
shot(TAIL, (lt, u, T) => SH[0].f(T - DUR, 0, T - DUR), { tr: 'whip', dir: 1, d: 0.2, th: 0.6 });
{ const cap0 = captions; window.captions = T => { if (T < TIMING.voiceEnd + 0.12) cap0(T); }; }
