# Ang Huling Jeep: sound effects under the voice. Beds gated by scene, spot effects at word / shot times. No music.
# python3 sfx_hj.py out.wav [sfx gain] [novoice]
import numpy as np, json, sys
from scipy import signal
from scipy.io import wavfile
SR = 44100; TM = json.load(open('../voice/timing_hj.json')); W = TM['words']; END = float(TM['dur']); N = int(SR*END); rng = np.random.default_rng(7)
def at(w, n=1, d=0.0):
    k = 0
    for x in W:
        if x['w'].strip('.,?!:"').lower() == w:
            k += 1
            if k == n: return x['t'] + d
    raise KeyError(w)
tt = lambda d: np.arange(int(SR*d))/SR
def lp(x, fc, o=2): b, a = signal.butter(o, fc/(SR/2)); return signal.lfilter(b, a, x)
def hp(x, fc, o=2): b, a = signal.butter(o, fc/(SR/2), 'high'); return signal.lfilter(b, a, x)
def bp(x, f1, f2, o=2): b, a = signal.butter(o, [f1/(SR/2), f2/(SR/2)], 'band'); return signal.lfilter(b, a, x)
def fade(x, a=0.01, r=0.05): n = len(x); e = np.ones(n); na = max(1, min(n, int(SR*a))); nr = max(1, min(n, int(SR*r))); e[:na] *= np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return x*e
noise = lambda d: rng.standard_normal(int(SR*d))
B = np.zeros((N, 2)); t = tt(END)
def place(x, t0, g=1.0, pan=0.0):
    i = int(t0*SR)
    if i >= N or i < 0: return
    x = x[:N-i]; l = np.cos((pan+1)*np.pi/4); r = np.sin((pan+1)*np.pi/4); B[i:i+len(x), 0] += x*g*l*1.414; B[i:i+len(x), 1] += x*g*r*1.414
def gate(iv, xf=0.12):
    e = np.zeros(N)
    for a, b in iv: e += np.clip((t - a)/xf, 0, 1)*np.clip((b - t)/xf, 0, 1)
    return np.clip(e, 0, 1)
def bed(x, iv, g, pan=0.0, xf=0.12): place(x[:N]*gate(iv, xf), 0, g, pan)
LEAD = 0.06
# ------------------------------------------------------------------ spot effects
def creak(d=0.55, f1=180, f2=260):
    tx = tt(d); f = f1 + (f2 - f1)*tx/d + 14*np.sin(2*np.pi*31*tx); x = signal.sawtooth(2*np.pi*np.cumsum(f)/SR); x = bp(x, 300, 2200)*(0.6 + 0.4*np.sin(2*np.pi*47*tx)); return fade(x, 0.04, 0.12)
def rustle(d=0.5): return fade(bp(noise(d), 900, 5000)*np.abs(np.sin(2*np.pi*3.1*tt(d)))**2, 0.05, 0.2)
def beat(f=52, d=0.26): tx = tt(d); return fade(np.sin(2*np.pi*(f + 30*np.exp(-tx/0.03))*tx)*np.exp(-tx/0.07), 0.002, 0.08)
def heart(t0, g=0.4, pan=0.0): place(beat(), t0, g, pan); place(beat(44, 0.22), t0 + 0.2, g*0.72, pan)
def snore(d=0.85): tx = tt(d); flut = 0.55 + 0.45*np.sign(np.sin(2*np.pi*27*tx + 3*np.sin(2*np.pi*3*tx)))*np.abs(np.sin(2*np.pi*27*tx)); x = bp(noise(d), 140, 900)*flut; e = np.sin(np.pi*np.clip(tx/d, 0, 1))**1.5; return fade(x*e, 0.05, 0.1)
def lizard(): d = 0.03; tx = tt(d); return fade(np.sin(2*np.pi*3100*tx)*np.exp(-tx/0.004) + 0.5*hp(noise(d), 4000)*np.exp(-tx/0.002), 0.0005, 0.006)
def whoosh(d=0.4, lo=400, hi=3000):
    tx = tt(d); x = bp(noise(d), lo, hi); e = np.sin(np.pi*tx/d)**2; return fade(x*e*(0.6 + 0.4*np.sin(2*np.pi*(3/d)*tx)), 0.02, 0.05)
def thud(f=70, d=0.35): tx = tt(d); return fade(np.sin(2*np.pi*(f + 60*np.exp(-tx/0.02))*tx)*np.exp(-tx/0.09) + 0.4*lp(noise(d), 300)*np.exp(-tx/0.03)*4, 0.001, 0.1)
def boom(d=1.4): tx = tt(d); return fade(np.sin(2*np.pi*(38 + 50*np.exp(-tx/0.05))*tx)*np.exp(-tx/0.45) + 0.5*lp(noise(d), 160, 3)*np.exp(-tx/0.25)*6, 0.002, 0.3)
def pop(f=900, d=0.08): tx = tt(d); return fade(np.sin(2*np.pi*(f + 1400*np.exp(-tx/0.012))*tx)*np.exp(-tx/0.02), 0.001, 0.02)
def ting(f=2600, d=0.6): tx = tt(d); return fade((np.sin(2*np.pi*f*tx) + 0.5*np.sin(2*np.pi*f*2.76*tx) + 0.25*np.sin(2*np.pi*f*5.4*tx))*np.exp(-tx/0.16), 0.001, 0.1)
def chop(d=0.25): tx = tt(d); return fade(bp(noise(d), 250, 3200)*np.exp(-tx/0.025)*3 + np.sin(2*np.pi*(150 + 200*np.exp(-tx/0.01))*tx)*np.exp(-tx/0.05), 0.0005, 0.08)
def tap(d=0.1): tx = tt(d); return fade(bp(noise(d), 900, 5000)*np.exp(-tx/0.008)*3 + 0.6*np.sin(2*np.pi*1250*tx)*np.exp(-tx/0.02), 0.0005, 0.03)
def riser(d=1.5, f1=180, f2=520): tx = tt(d); f = f1*(f2/f1)**(tx/d); x = np.sin(2*np.pi*np.cumsum(f)/SR) + 0.6*np.sin(2*np.pi*np.cumsum(f*1.498)/SR + 1) + 0.4*bp(noise(d), 800, 3000)*0.5; return fade(x*(tx/d)**1.8, 0.05, 0.08)
def drone(d, f=55): tx = tt(d); x = np.sin(2*np.pi*f*tx + 1.5*np.sin(2*np.pi*0.6*tx)) + 0.5*np.sin(2*np.pi*f*1.5*tx + 0.8*np.sin(2*np.pi*0.43*tx)) + lp(noise(d), 90, 3)*4; return fade(x, min(0.5, d/3), min(0.6, d/3))
def shing(d=0.7): tx = tt(d); return fade((np.sin(2*np.pi*3300*tx + 3*np.sin(2*np.pi*7*tx)) + 0.6*np.sin(2*np.pi*4960*tx))*np.exp(-tx/0.22), 0.01, 0.15)
def poof(d=0.45): tx = tt(d); return fade(lp(noise(d), 1400)*np.exp(-tx/0.1)*2.5, 0.005, 0.15)
def squeak(f=1500, d=0.07): tx = tt(d); return fade(np.sin(2*np.pi*(f + 500*np.sin(2*np.pi*14*tx))*tx)*np.sin(np.pi*tx/d), 0.004, 0.02)
def crunch(d=0.16): tx = tt(d); e = (rng.uniform(size=len(tx)) > 0.985).astype(float); return fade(bp(np.convolve(e, np.exp(-np.arange(200)/25.0))[:len(tx)]*noise(d), 800, 5000)*np.exp(-tx/0.06)*3, 0.001, 0.04)
def swish(d=0.3): tx = tt(d); return fade(hp(noise(d), 2500)*np.sin(np.pi*tx/d)**1.5, 0.01, 0.08)
def bounce(d=0.18): tx = tt(d); return fade(np.sin(2*np.pi*(120 + 160*np.exp(-tx/0.015))*tx)*np.exp(-tx/0.04) + 0.3*bp(noise(d), 500, 2500)*np.exp(-tx/0.01), 0.001, 0.05)
def scratch(d=0.22): tx = tt(d); return fade(bp(noise(d), 2500, 7000)*(0.5 + 0.5*np.sin(2*np.pi*23*tx))*np.sin(np.pi*tx/d), 0.01, 0.04)
def beep(f=980, d=0.09): tx = tt(d); return fade(np.sin(2*np.pi*f*tx), 0.004, 0.02)
def page(d=0.3): tx = tt(d); return fade(bp(noise(d), 1500, 7000)*(tx/d)*np.exp(-(d - tx)/0.2)*np.abs(np.sin(2*np.pi*9*tx)), 0.01, 0.03)
PH = lambda i: TM['phrases'][i]['t'] - LEAD
VE = TM['voiceEnd'] + 0.1                                            # the closing loop second starts here
def tick(hi=1.0): d = 0.05; x = hp(noise(d), 2500)*np.exp(-tt(d)/0.004) + 0.7*np.sin(2*np.pi*1900*tt(d))*np.exp(-tt(d)/0.006); return fade(x, 0.0005, 0.01)*hi
def step(): return thud(170, 0.07)
def horn(d=1.4): tx = tt(d); x = np.sin(2*np.pi*98*tx) + 0.6*np.sin(2*np.pi*147*tx + 0.5) + 0.3*np.sin(2*np.pi*196*tx); return fade(lp(x, 900)*(0.85 + 0.15*np.sin(2*np.pi*5*tx)), 0.15, 0.35)
def zap(d=0.35): tx = tt(d); f = 2600*np.exp(-tx/0.09) + 120; return fade(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tx/0.12), 0.002, 0.08)
def purr(d=0.8): tx = tt(d); return fade(lp(noise(d), 180, 3)*6*(0.5 + 0.5*np.sign(np.sin(2*np.pi*24*tx)))*np.sin(np.pi*tx/d), 0.05, 0.1)
def slam(): return thud(55, 0.6)*1.0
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
VG = 0.92
# ------------------------------------------------------------------ voice on top, master
from scipy.ndimage import maximum_filter1d, uniform_filter1d
SFXG = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0; B *= SFXG
sr, v = wavfile.read('../voice/voice_hj.wav'); v = v.astype(np.float64)/32768; v = v[:N]; vv = np.zeros(N); vv[:len(v)] = v
# the effects step back a little while the voice is speaking (about 3 dB), so every word stays clear
env = uniform_filter1d(np.abs(vv), int(SR*0.12)); env = np.clip(env/np.percentile(env, 90), 0, 1); B *= (1 - 0.3*env)[:, None]
if len(sys.argv) <= 3: B[:, 0] += vv*VG; B[:, 1] += vv*VG
B[:int(0.012*SR)] *= np.linspace(0, 1, int(0.012*SR))[:, None]; B[-int(0.04*SR):] *= np.linspace(1, 0.3, int(0.04*SR))[:, None]
# peak limiter with a short look-ahead (no clipping, no distortion): ceiling -1.5 dB
pk = np.abs(B).max(); ceil = 10**(-1.5/20); e = maximum_filter1d(np.abs(B).max(1), int(SR*0.008)); g = np.minimum(1.0, ceil/np.maximum(e, 1e-9)); g = uniform_filter1d(g, int(SR*0.004)); g = np.minimum(g, ceil/np.maximum(np.abs(B).max(1), 1e-9)); B *= g[:, None]
wavfile.write(sys.argv[1], SR, (B*32767).astype(np.int16)); print('peak before limiter %.3f; limiter touched %.2f%% of samples; written %.2f s' % (pk, 100*np.mean(g < 0.999), END))
