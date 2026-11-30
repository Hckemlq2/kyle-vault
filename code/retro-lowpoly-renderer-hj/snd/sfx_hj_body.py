# ------------------------------------------------------------------ ANG HULING JEEP: scenes (mirrors film_hj.js)
P = [PH(i) for i in range(len(TM['phrases']))]
TAIL = 64.25; FLASH = [7.48, 16.3, 35.52, 49.02, 59.78]
ZB = -150.0; Z0 = ZB + 2.6; T_STOP, T_DEP, T_KANTO = 19.75, 21.6, 39.5
accel = lambda x: np.where(x < 0, 0, np.where(x < 2, x*x/4, x - 1))
VJ = -Z0/float(accel(np.array(T_KANTO - T_DEP)))
jzG = lambda T: np.where(T < T_STOP, Z0 - 2.5*(T_STOP - T)**2, Z0 + VJ*accel(T - T_DEP))
INSIDE = [(P[2], P[3]), (P[10], P[21]), (P[22], P[27]), (P[29], P[30])]
MORNING = [(P[27], P[28])]
OUTSIDE = [(0, P[2]), (P[3], P[10]), (P[21], P[22]), (P[28], P[29]), (P[30], END)]
SHED = [(P[4], P[6]), (P[7], P[8]), (P[31], TAIL)]
# ------------------------------------------------------------------ rain
def patter(n, rate, lo, hi):
    h = np.zeros(n); idx = rng.integers(0, n, int(rate*n/SR)); h[idx] = rng.uniform(0.2, 1, len(idx)); return bp(h, lo, hi)
rain_out = bp(rng.standard_normal(N), 500, 7000)*0.05 + lp(rng.standard_normal(N), 280)*0.07 + patter(N, 900, 1500, 6500)*0.9
rain_out *= (0.85 + 0.15*np.sin(2*np.pi*0.13*t) + 0.25*sum(np.exp(-np.maximum(0, t - f - 0.1)/1.5)*(t > f) for f in FLASH))
roof = patter(N, 2600, 900, 5200)*1.6 + bp(rng.standard_normal(N), 160, 700)*0.07 + bp(rng.standard_normal(N), 2500, 8000)*0.02
shed = patter(N, 2000, 1200, 6500)*1.4 + bp(rng.standard_normal(N), 200, 900)*0.05
drips = np.zeros(N)
for k in range(int(END*7)):
    T0 = rng.uniform(0, END); n = int(0.12*SR); x = tt(0.12); s = np.sin(2*np.pi*np.cumsum(1200 + 900*np.exp(-x/0.01))/SR)*np.exp(-x/0.025)
    i = int(T0*SR); m = min(n, N - i); drips[i:i+m] += s[:m]*rng.uniform(0.3, 1)
bed(rain_out, OUTSIDE, 0.55, -0.1); bed(np.roll(rain_out, 2100), OUTSIDE, 0.55, 0.1)
bed(roof, INSIDE, 0.27, -0.15); bed(np.roll(roof, 1700), INSIDE, 0.27, 0.15); bed(rain_out*0.5, INSIDE, 0.22, 0)
bed(shed, SHED, 0.3, -0.3); bed(np.roll(shed, 900), SHED, 0.3, 0.3)
# morning: no rain, water still dripping from the roofs, birds, a rooster far off, a tricycle somewhere
bed(drips, MORNING, 0.05, 0.2); bed(lp(rng.standard_normal(N), 900)*0.05 + bp(rng.standard_normal(N), 300, 2000)*0.012, MORNING, 0.5)
def chirp(f0=4200, d=0.09): x = tt(d); f = f0*(1 + 0.35*np.sin(np.pi*x/d)); return fade(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*x/d), 0.004, 0.01)
for T0 in np.arange(P[27] + 0.2, P[28] - 0.1, 0.33):
    if rng.uniform() < 0.7: place(chirp(rng.uniform(3600, 5200), rng.uniform(0.05, 0.11)), T0 + rng.uniform(0, 0.15), 0.035, rng.uniform(-0.7, 0.7))
def rooster(d=1.5):
    x = tt(d); f = np.interp(x, [0, 0.12, 0.3, 0.55, 0.9, 1.3, 1.5], [520, 610, 560, 700, 760, 600, 420]); s = sum(np.sin(2*np.pi*k*np.cumsum(f)/SR)/k for k in range(1, 7))
    e = np.interp(x, [0, 0.05, 0.25, 0.3, 0.5, 0.55, 1.25, 1.5], [0, 1, 1, 0.5, 1, 1, 0.8, 0]); return lp(s*e, 2200)
place(rooster(), P[27] + 0.35, 0.05, 0.5)
x = tt(3.6); trike = lp(np.sign(np.sin(2*np.pi*np.cumsum(58 + 4*np.sin(2*np.pi*0.7*x))/SR))*0.5 + rng.standard_normal(len(x))*0.3, 600)*np.sin(np.pi*x/3.6)**2; place(trike, P[27] + 0.1, 0.035, -0.6)
# ------------------------------------------------------------------ the engine (one old diesel): firing rate f(t) and loudness g(t) from where the jeep is in each shot
def kp(pairs): a = np.array(pairs); return np.interp(t, a[:, 0], a[:, 1])
f_eng = kp([(0, 36), (P[2], 36), (P[3], 37), (P[4], 36), (P[8], 35), (T_STOP - 0.9, 30), (T_STOP, 22), (T_DEP, 22), (T_DEP + 1.4, 42), (T_DEP + 1.6, 30), (T_DEP + 3.5, 38), (30, 37), (36, 38),
            (39.5, 39), (44, 37), (P[27], 37), (P[28], 36), (57.17, 34), (58.75, 22), (63.2, 22), (64.2, 38), (TAIL, 36), (END, 36)]) + 0.8*np.sin(2*np.pi*0.23*t)
dist = lambda d: 1.15/(1 + 0.25*d)
g_eng = np.zeros(N); lpf = np.zeros(N)                              # lpf 0 = muffled (inside / far), 1 = bright (close, outside)
def seg(a, b, g, l):
    m = (t >= a) & (t < b); g_eng[m] = g[m] if hasattr(g, '__len__') else g; lpf[m] = l[m] if hasattr(l, '__len__') else l
d1 = np.hypot(10*(t - 4.2) - 9.8, 2.9); seg(0, P[2], dist(d1), np.clip(1 - d1/30, 0, 1))
seg(P[2], P[3], 0.24, 0.15)
d3 = np.hypot(26 + 7.5*(t - P[3]) - 2 - 17.5, 0.6); seg(P[3], P[4], dist(d3), np.clip(1 - d3/30, 0, 1))
seg(P[4], P[6], 0.025, 0)
d5 = 24 + 8.5*(t - 12.9); seg(P[6], P[7], dist(d5)*0.8, 0.1)
seg(P[7], P[8], 0.0, 0)
d7 = np.abs(-2.1 - 2.5*np.maximum(0, T_STOP - t)**2); seg(P[8], P[9] - 0.12, dist(d7), np.clip(1 - d7/25, 0.2, 1))
seg(P[9] - 0.12, P[10], 0.4, 0.7)
seg(P[10], P[21], 0.24, 0.12)
d16 = np.hypot(4.75, jzG(t) + 1.3); seg(P[21], P[22], dist(d16)*1.1, np.clip(1 - d16/20, 0.3, 1))
seg(P[22], P[27], 0.24, 0.12); seg(P[27], P[28], 0, 0)
d21 = np.hypot(1.5, 5.4 - 9*(t - 56.4) - 2.9); seg(P[28], P[29], dist(d21), np.clip(1 - d21/30, 0, 1))
seg(P[29], P[30], 0.24, 0.12)
seg(P[30], P[31], np.where(t < 58.75, 0.55, 0.36), 0.6)
seg(P[31], TAIL, np.where(t < 63.2, 0.3, 0.3 + 0.25*np.clip((t - 63.2)/0.8, 0, 1)), 0.55)
dT = np.hypot(10*(t - END - 4.2) - 9.8, 2.9); seg(TAIL, END + 1, dist(dT), np.clip(1 - dT/30, 0, 1))
from scipy.ndimage import uniform_filter1d as _uf
g_eng = _uf(g_eng, int(SR*0.08)); lpf = _uf(lpf, int(SR*0.08))
ph_e = 2*np.pi*np.cumsum(f_eng)/SR
eng = sum(np.sin(k*ph_e + 0.7*k)/k**0.8 for k in range(1, 9))*0.25 + rng.standard_normal(N)*(0.5 + 0.5*np.sin(ph_e))**4*0.9
eng += np.sin(0.5*ph_e)*0.25                                          # the half-order lope of a tired old engine
dark, bright = lp(eng, 380, 3), lp(eng, 1800, 2)
eng_mix = (dark*(1 - lpf) + bright*lpf)*g_eng
place(eng_mix, 0, 0.55, 0.05)
# ------------------------------------------------------------------ spot effects
def thunder(d, crack):
    n = int(d*SR); x = np.arange(n)/SR; r = lp(rng.standard_normal(n), 110, 3)*18*np.exp(-x/(d*0.4))*(0.6 + 0.4*np.sin(2*np.pi*3.1*x + 1)) + lp(rng.standard_normal(n), 300)*3*np.exp(-x/(d*0.25))
    if crack: m = int(0.5*SR); k = np.arange(m)/SR; r[:m] += hp(rng.standard_normal(m), 1500)*1.6*np.exp(-k/0.05) + bp(rng.standard_normal(m), 400, 3000)*1.2*np.exp(-k/0.14)
    return fade(r, 0.002, 0.4)
for f, g in zip(FLASH, [0.12, 0.15, 0.15, 0.16, 0.16]): place(thunder(2.4, 1), f + 0.03, g, rng.uniform(-0.4, 0.4))
def buzz(d=0.12): x = tt(d); return fade((np.sign(np.sin(2*np.pi*120*x))*0.5 + hp(rng.standard_normal(len(x)), 2000)*0.6)*np.exp(-x/0.05), 0.002, 0.03)
for T0 in [0.62, 0.74, 2.66, 2.79, 2.92, P[4] + 1.9, P[4] + 2.02, 39.38, 39.52, 39.66, 53.6, 53.72, 54.6, 35.46, 35.62, 43.72, 43.86, 59.82, 59.97, 60.5]: place(buzz(), T0, 0.05, -0.3)
def clink(f=3300, d=0.25): x = tt(d); return fade(sum(np.sin(2*np.pi*f*r*x + r)*np.exp(-x/(0.05/r**0.5))*a for r, a in ((1, 1), (1.53, 0.6), (2.41, 0.4), (3.67, 0.25))), 0.0005, 0.05)
def jingle(n=4, spread=0.12):
    out = np.zeros(int((spread + 0.25)*SR))
    for _ in range(n): c = clink(rng.uniform(2800, 4200), 0.2); i = int(rng.uniform(0, spread)*SR); out[i:i+len(c)] += c
    return out
place(jingle(5, 0.08), P[2] + 1.12, 0.07, -0.2)                                          # the fare drops into the tray
place(jingle(3, 0.3), 25.15, 0.05, -0.3)                                                 # coins in Paolo's hand
for T0 in [27.15, 27.62, 28.09, 28.56, 29.03]: place(jingle(2, 0.05), T0, 0.06, rng.uniform(-0.4, 0.2))
place(jingle(5, 0.08), 29.45, 0.07, 0.1)
for k in range(4): place(clink(1850, 0.14) + 0.5*clink(3900, 0.14), 38.05 + 0.165*k, 0.09, -0.3)   # "Para po!": a coin knocked on the rail
def step(d=0.16): x = tt(d); return fade(bp(rng.standard_normal(len(x)), 300, 3500)*np.exp(-x/0.035)*2 + np.sin(2*np.pi*(70 + 50*np.exp(-x/0.02))*x)*np.exp(-x/0.05), 0.001, 0.05)
for T0 in np.arange(13.1, 15.45, 0.25): place(step(), T0 + rng.uniform(-0.02, 0.02), 0.06, 0.25)
for T0 in [20.4, 20.62]: place(step(), T0, 0.05, 0.2)
for T0 in [20.9, 21.12]: place(clink(900, 0.16)*0.6 + step(0.16)*0.8, T0, 0.07, 0.1)                   # the metal step
def squeal(d, f0=2700):
    x = tt(d); f = f0 + 300*(x/d) + 60*np.sin(2*np.pi*11*x); return fade((np.sin(2*np.pi*np.cumsum(f)/SR) + 0.4*np.sin(2*np.pi*np.cumsum(f*1.5)/SR))*(0.4 + 0.6*(x/d))*(0.7 + 0.3*np.sin(2*np.pi*17*x)), 0.15, 0.05)
place(squeal(1.1), T_STOP - 1.1, 0.05, 0.3); place(thud(55, 0.4), T_STOP, 0.25, 0.2); place(creak(0.4, 160, 120), T_STOP + 0.02, 0.05, 0.2)
place(squeal(0.8, 2500), 58.75 - 0.8, 0.05, 0.4); place(thud(55, 0.4), 58.75, 0.25, 0.3); place(creak(0.4, 160, 120), 58.77, 0.05, 0.3)
place(thud(80, 0.2), T_DEP + 0.02, 0.12, 0.1)                                              # into gear
for T0 in np.arange(21.5, P[21], 1.85): place(thud(160, 0.08)*0.5, T0, 0.025, 0.4)      # the wipers ending each sweep
for T0 in np.arange(P[22], P[27], 1.85): place(thud(160, 0.08)*0.5, T0, 0.025, 0.4)
place(whoosh(0.9, 300, 2500), 39.05, 0.18, -0.6); place(poof(0.5), 39.45, 0.12, 0.2)      # the pass-by: air and spray
# dread: a low drone inside, swelling at each scare
place(drone(P[21] - P[10], 46), P[10], 0.05); place(drone(P[27] - P[22], 44), P[22], 0.06); place(drone(P[30] - P[29], 46), P[29], 0.05)
place(riser(1.4, 120, 380), 34.0, 0.06); place(boom(1.6), 35.33, 0.24)                     # the lola lifts her head
for T0 in (30.2, 31.0, 44.6, 45.3): heart(T0, 0.3)
place(riser(1.0, 150, 420), 45.75, 0.05); place(thud(60, 0.5), 46.69, 0.3); place(boom(1.8), 48.09, 0.25)   # the mirror: empty... his seat too
x = tt(0.5); place(fade((np.sign(np.sin(2*np.pi*120*x))*0.4 + hp(rng.standard_normal(len(x)), 1500))*np.exp(-x/0.12), 0.002, 0.1), 48.96, 0.08, 0)   # the cabin light dies
place(riser(1.2, 140, 440), 58.4, 0.06); place(boom(2.0), 59.55, 0.26)                    # every head comes up
for T0 in (30.15, 30.95): place(lp(rng.standard_normal(int(0.5*SR)), 1800)*np.sin(np.pi*tt(0.5)/0.5)**2, T0, 0.03, -0.2)   # his cold breath
# the camera moves between shots
for T0, kind in [(P[2], 'w'), (P[3], 'z'), (P[4], 'w'), (P[6], 'w'), (P[7], 'w'), (P[8], 'w'), (P[9] - 0.12, 'w'), (P[10], 'z'), (P[12], 'w'), (P[14], 'z'), (P[15], 'w'), (P[16], 'z'), (P[19], 'z'), (P[20], 'w'), (P[21], 'w'), (P[22], 'z'), (P[24], 'z'), (45.65, 'z'), (P[27], 'z'), (P[28], 'z'), (P[29], 'w'), (P[30], 'w'), (P[31], 'w'), (TAIL, 'w')]:
    place(whoosh(0.34, 500, 3500) if kind == 'w' else whoosh(0.3, 250, 1800), T0 - 0.17, 0.05 if kind == 'w' else 0.035, rng.uniform(-0.3, 0.3))
