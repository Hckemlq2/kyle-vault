# Kuchisake-onna: sound effects under the voice. Beds gated by scene, spot effects at word / shot times. No music.
# python3 sfx_ko.py out.wav [sfx gain] [novoice]
import numpy as np, json, sys
from scipy import signal
from scipy.io import wavfile
SR = 44100; TM = json.load(open('../voice/timing_ko.json')); W = TM['words']; END = float(TM['dur']); N = int(SR*END); rng = np.random.default_rng(7)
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
# ------------------------------------------------------------------ EINSTEIN'S BRAIN: scenes (seconds). No music: room tones and spot effects only.
P = PH; TAIL = END - 1.2
t2, t3, t4, t5, t6, t7, t8, t10, t11, t12, t13, t15, t16, t17, t18, t19, t20, t21, t23, t24, t26, t27, t28, t29, t30, t31, t32, t34, t35, t36, t37, t38, t39 = [P(i) for i in (1, 2, 3, 4, 7, 8, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 21, 23, 24, 26, 27, 28, 29, 30, 31, 32, 34, 35, 36, 37, 38, 39, 39)]
# the list above is shot starts; named again here so the cues below read like the shot plan
S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24 = P(1), P(2), P(3), P(4), P(7), P(8), P(10), P(12), P(13), P(15), P(18), P(19), P(21), P(24), P(26), P(27), P(28), P(29), P(30), P(31), P(32), P(34), P(36)
JAR = [(0, S2), (TAIL, END)]; HOSP = [(S2, S6), (S8, S11)]; STUDY = [(S6, S7)]; RIVER = [(S7, S8)]; LABDAY = [(S11, S13)]; BASE = [(S13, S15)]
KOUT = [(S15, S16)]; KIN = [(S16, S19)]; RLAB = [(S19, S22)]; MUS = [(S22, TAIL)]

def bell(f=174, d=3.2): tx = tt(d); return fade(sum(a*np.sin(2*np.pi*f*r*tx + p)*np.exp(-tx/(d*q)) for r, a, q, p in [(1, 1, 0.35, 0), (2.02, 0.5, 0.22, 1), (2.76, 0.35, 0.16, 2), (4.1, 0.18, 0.1, 0.5)]), 0.004, 0.5)
def buzz(d=0.11): tx = tt(d); x = np.sign(np.sin(2*np.pi*100*tx))*0.5 + hp(noise(d), 3000)*(rng.uniform(size=len(tx)) > 0.6); return fade(bp(x, 150, 7000), 0.004, 0.03)
def shim(d=1.6): tx = tt(d); x = sum(np.sin(2*np.pi*f*tx + 2*np.sin(2*np.pi*(5 + i)*tx)) for i, f in enumerate([2093, 2794, 3136])); return fade(x*np.sin(np.pi*tx/d)**2, 0.3, 0.6)
def hit(d=2.2): tx = tt(d); x = np.sin(2*np.pi*(36 + 70*np.exp(-tx/0.04))*tx)*np.exp(-tx/0.5)*1.2 + lp(noise(d), 220, 3)*np.exp(-tx/0.3)*5 + 0.5*sum(np.sin(2*np.pi*f*tx + i)*np.exp(-tx/0.7) for i, f in enumerate([233, 247, 370, 392])) + 0.6*hp(noise(d), 2500)*np.exp(-tx/0.06); return fade(x, 0.001, 0.5)
def psst(d=0.34): tx = tt(d); return fade(hp(noise(d), 3000)*(0.25 + 0.75*np.abs(np.sin(2*np.pi*8.5*tx)))*np.sin(np.pi*tx/d), 0.02, 0.05)
def gasp(d=0.28): tx = tt(d); x = bp(noise(d), 900, 2600); return fade(x*(tx/d)**1.3, 0.02, 0.03)
def chirp(f0, f1, d=0.09): tx = tt(d); return fade(np.sin(2*np.pi*np.cumsum(f0 + (f1 - f0)*tx/d)/SR)*np.sin(np.pi*tx/d)**2, 0.005, 0.02)
def bubble(f=420, d=0.09): tx = tt(d); return fade(np.sin(2*np.pi*np.cumsum(f*(1 + 1.6*tx/d))/SR)*np.sin(np.pi*tx/d)**1.5, 0.004, 0.02)
def drip(d=0.5): tx = tt(d); return fade(np.sin(2*np.pi*np.cumsum(1500 - 600*np.exp(-tx/0.02))/SR)*np.exp(-tx/0.05) + 0.4*np.sin(2*np.pi*1900*tx)*np.exp(-tx/0.12)*(tx > 0.09), 0.002, 0.2)
def knock(): d = 0.12; tx = tt(d); return fade(np.sin(2*np.pi*(190 + 120*np.exp(-tx/0.006))*tx)*np.exp(-tx/0.03) + 0.5*bp(noise(d), 500, 2400)*np.exp(-tx/0.008), 0.0005, 0.04)
def clink(f=2700, d=0.35): tx = tt(d); return fade((np.sin(2*np.pi*f*tx) + 0.6*np.sin(2*np.pi*f*1.71*tx) + 0.3*np.sin(2*np.pi*f*2.9*tx))*np.exp(-tx/0.07) + 0.4*hp(noise(d), 5000)*np.exp(-tx/0.004), 0.0005, 0.08)
def scrape(d=1.0, lo=250, hi=2400): tx = tt(d); x = bp(noise(d), lo, hi)*(0.55 + 0.45*np.abs(np.sin(2*np.pi*13*tx + 2*np.sin(2*np.pi*3*tx)))); return fade(x*np.sin(np.pi*np.clip(tx/d, 0, 1))**0.7, 0.04, 0.1)
def tock(hi=0): d = 0.07; tx = tt(d); f = 1150 if hi else 820; return fade(np.sin(2*np.pi*f*tx)*np.exp(-tx/0.012) + 0.5*bp(noise(d), 1500, 5000)*np.exp(-tx/0.004), 0.0005, 0.02)
def echo(x, t0, g, pan=0.0, n=3, dt=0.11, k=0.42):
    for i in range(n): place(lp(x, 6000/(1 + i)) if i else x, t0 + i*dt, g*k**i, pan*(1 - 0.3*i))
def steps(a, b, period, g, pan=0.0, jit=0.02, snd=None, ech=0):
    s = a; k = 0
    while s < b:
        x = (snd or step)(); tm = s + rng.uniform(-jit, jit); gg = g*(0.85 + 0.3*rng.uniform())
        if ech: echo(x, tm, gg, pan + 0.1*(k % 2))
        else: place(x, tm, gg, pan + 0.1*(k % 2))
        s += period; k += 1
def whip(tm, g=0.12): place(whoosh(0.4, 300, 3200), tm - 0.14, g)
def zoom(tm, g=0.09): place(whoosh(0.55, 140, 1500), tm - 0.2, g)

# ------------------------------------------------------------------ beds
air = lp(noise(END), 320, 2)*(0.6 + 0.4*np.sin(2*np.pi*0.13*t + 1)); hum = np.sin(2*np.pi*60*t) + 0.5*np.sin(2*np.pi*120*t + 1) + 0.25*np.sin(2*np.pi*180*t + 2); fl = np.sin(2*np.pi*120*t) + 0.6*np.sin(2*np.pi*240*t + 0.4) + 0.3*hp(noise(END), 6000)
bed(lp(noise(END), 140, 3)*6 + 0.5*hum, JAR, 0.045, 0.0, 0.25)                                                         # the dark lab: fridge hum
bed(air, HOSP, 0.07); bed(hum, HOSP, 0.012); bed(hp(noise(END), 5200)*(0.7 + 0.3*np.sin(2*np.pi*0.8*t)), HOSP, 0.003, 0.5)   # hospital at night
bed(lp(noise(END), 260, 2), STUDY, 0.07)                                                                               # the study
wat = bp(noise(END), 350, 2600)*(0.55 + 0.45*np.sin(2*np.pi*0.37*t))*(0.8 + 0.2*np.sin(2*np.pi*2.3*t + 1)); bed(wat, RIVER, 0.05, -0.2, 0.3); bed(lp(noise(END), 500, 2)*(0.6 + 0.4*np.sin(2*np.pi*0.21*t)), RIVER, 0.09, 0.2, 0.3)
bed(air, LABDAY, 0.1); bed(hum, LABDAY, 0.008)
bed(lp(noise(END), 180, 3)*3 + hum, BASE, 0.03); bed(np.sin(2*np.pi*120*t)*(0.8 + 0.2*np.sin(2*np.pi*7*t)), BASE, 0.006, 0.2)   # basement: bulb hum
wind = bp(noise(END), 300, 2600)*(0.45 + 0.55*np.clip(np.sin(2*np.pi*0.31*t + 0.6), 0, 1))*(0.8 + 0.2*np.sin(2*np.pi*1.7*t)); bed(wind, KOUT, 0.06, 0.0, 0.3); bed(lp(noise(END), 400, 2), KOUT, 0.07)
cic = bp(noise(END), 3800, 7500)*(0.55 + 0.45*np.sign(np.sin(2*np.pi*96*t)))*(0.45 + 0.55*np.clip(np.sin(2*np.pi*0.42*t + 1), 0, 1)); bed(cic, KOUT, 0.012, -0.3, 0.3)
bed(lp(noise(END), 240, 2), KIN, 0.075); bed(wind, [(S16, S17)], 0.02, -0.3, 0.3)
bed(air, RLAB, 0.06); bed(fl, RLAB, 0.008, 0.1)
bed(lp(noise(END), 200, 3)*2.5*(0.7 + 0.3*np.sin(2*np.pi*0.17*t)), MUS, 0.06, 0.0, 0.3); bed(hp(noise(END), 6000), MUS, 0.0015)

# ------------------------------------------------------------------ S1 the jar (also the loop tail)  /  S2 the room  /  S3 the corridor  /  S4 the lab door
place(hit(1.6), 0.0, 0.15); place(drone(1.5, 46), 0.0, 0.08); place(shim(1.2), 0.05, 0.012)
for c, f in [(0.38, 380), (0.83, 470), (1.08, 340)]: place(bubble(f), c, 0.035, 0.2)
whip(S2); tD = at('died')
for k, c in enumerate(np.arange(S2 + 0.18, tD + 0.05, 0.5)): place(tock(k % 2), c, 0.03, 0.4)
place(tick(), tD + 0.1, 0.07); place(boom(1.3), tD + 0.12, 0.1); place(bell(147, 2.6), tD + 0.14, 0.055, -0.2)
whip(S3); place(drone(S4 - S3, 50), S3, 0.05)
for c in [S3 + 0.3, S3 + 0.95, S3 + 1.55]: heart(c, 0.2)
for c, g in [(S3 + 0.5, 0.04), (S3 + 0.62, 0.05), (S3 + 1.4, 0.035)]: place(buzz(), c, g, 0.3)
zoom(S4); tG = at('gone'); place(clink(2500), S4 + 0.3, 0.05, 0.1); place(bubble(300, 0.14), S4 + 0.45, 0.04); place(clink(3100, 0.25), S4 + 0.62, 0.03, 0.2)
place(creak(0.3, 170, 240), tG + 0.02, 0.05, 0.2); place(slam(), tG + 0.3, 0.2); place(tick(), tG + 0.36, 0.06, 0.2)
# ------------------------------------------------------------------ S5 Kyle in the corridor, the bed wheeled away
whip(S5); tK = P(5); tS = P(6); tM = at('missing')
steps(S5 - 0.05, tK + 0.3, 0.36, 0.05, -0.1); place(swish(0.22), tK + 0.02, 0.04, -0.2); place(pop(950, 0.08), tK + 0.1, 0.055, -0.2); place(ting(2637, 0.35), at('kyle') + 0.22, 0.03, 0.4)
rol = lp(noise(3.4), 220, 2)*4*(0.7 + 0.3*np.sin(2*np.pi*5*tt(3.4))); place(fade(rol, 0.3, 0.8), tS + 0.2, 0.035, -0.5)
for c in np.arange(tS + 0.35, tS + 3.3, 0.52): place(squeak(1350 + 200*rng.uniform(), 0.08), c, 0.014, -0.5)
steps(tS + 0.3, tS + 3.4, 0.4, 0.02, -0.5)
for c, g in [(tM + 0.15, 0.06), (tM + 0.3, 0.07)]: place(buzz(), c, g, 0.2)
place(thud(60, 0.5), tM + 0.02, 0.12); place(pop(380, 0.12), at('brain', 2) + 0.28, 0.05)
# ------------------------------------------------------------------ S6 the study  /  S7 the river  /  S8 the lab  /  S9 the crate  /  S10 down the corridor
zoom(S6)
for k, c in enumerate(np.arange(S6 + 0.2, S7 - 0.1, 0.5)): place(tock(k % 2), c, 0.04, 0.5)
for c in [S6 + 0.5, S6 + 0.85, S6 + 1.2]: place(scratch(0.2), c, 0.022, -0.2)
place(ting(1568, 0.5), at('wish') + 0.2, 0.025, 0.2)
whip(S7); tSc = at('scatter')
for c, f0, f1, pn in [(S7 + 0.3, 3200, 4300, -0.6), (S7 + 0.42, 3500, 4600, -0.6), (S7 + 1.5, 4100, 3300, 0.6), (S7 + 2.3, 3000, 4200, 0.4), (S7 + 2.42, 3300, 4400, 0.4)]: place(chirp(f0, f1), c, 0.02, pn)
place(poof(0.5), tSc + 0.05, 0.07); place(whoosh(1.5, 500, 4200), tSc + 0.1, 0.07, 0.2)
for c in [tSc + 0.9, tSc + 1.25, tSc + 1.5]: place(bubble(700, 0.05), c, 0.012, 0.3)
whip(S8); tN = P(11); place(drone(S9 - S8, 48), S8, 0.06); place(thud(58, 0.55), tN + 0.04, 0.13); heart(tN + 0.45, 0.24)
zoom(S9); place(clink(2600), S9 + 0.3, 0.05, 0.1); place(thud(120, 0.2), S9 + 0.6, 0.1, 0.1); place(chop(0.22), S9 + 0.8, 0.09, 0.1); place(tick(), S9 + 0.86, 0.06, 0.2)
whip(S10); tNo = at('nobody'); place(drone(S11 - S10, 52), S10, 0.05)
steps(S10 - 0.1, S11 + 0.2, 0.42, 0.03, 0.0)
for c in np.arange(S10 + 0.1, S11, 0.84): place(clink(3300, 0.12), c + 0.06, 0.012, 0.1)
for c, g in [(S10 + 0.7, 0.05), (S10 + 0.82, 0.06), (tNo + 0.5, 0.05)]: place(buzz(), c, g, -0.3)
for c in [S10 + 0.4, S10 + 1.05, S10 + 1.65, S10 + 2.2]: heart(c, 0.18)
# ------------------------------------------------------------------ S11 the son  /  S12 out  /  S13 the basement  /  S14 the years
whip(S11); tC = P(16); tSci = P(17)
for c, f0, f1, pn in [(S11 + 0.5, 3300, 4200, 0.7), (S11 + 0.63, 3500, 4400, 0.7), (S11 + 1.6, 3900, 3200, 0.6)]: place(chirp(f0, f1), c, 0.008, pn)
place(whoosh(0.5, 200, 2200), tC + 0.02, 0.07); place(pop(950, 0.08), tC + 0.5, 0.05, 0.2); place(ting(1760, 0.5), tC + 0.55, 0.035, 0.2)
place(whoosh(0.6, 200, 2200), tSci + 0.3, 0.07); place(tick(), at('science') - 0.1, 0.05, 0.2); place(tick(0.8), at('science') + 0.12, 0.05, 0.2); place(clink(3400, 0.2), at('science') + 0.3, 0.018, 0.2)
whip(S12); steps(S12 - 0.1, S13 + 0.2, 0.42, 0.045, 0.1); place(thud(90, 0.3), at('lost') - 0.08, 0.1, -0.2); place(slam(), at('hospital') + 0.42, 0.11, -0.3)
zoom(S13); tCut = P(20); place(buzz(), S13 + 0.4, 0.05, 0.2); place(drone(S14 - S13, 44), S13, 0.05)
for c in [S13 + 0.7, tCut + 1.0, tCut + 2.2]: echo(drip(), c, 0.03, -0.4)
place(whoosh(0.6, 200, 2200), tCut - 0.05, 0.07); place(chop(0.2), at('cut') + 0.02, 0.08)
for i in range(20): place(tock(i % 2), tCut + 0.38 + i*0.1, 0.02 + 0.0012*i, -0.3 + 0.03*i)
place(ting(2093, 0.5), at('pieces') + 0.32, 0.03)
whip(S14); tDrop = P(23)
for i, c in enumerate(np.arange(S14 + 0.15, tDrop, 0.11)): place(tock(i % 2), c, 0.022, 0.4)
place(riser(tDrop - S14 - 0.2, 110, 300), S14 + 0.15, 0.03); place(whoosh(tDrop - S14, 150, 1200), S14 + 0.1, 0.05)
for c in [S14 + 0.58, S14 + 1.18, S14 + 1.78]: place(page(0.26), c, 0.06, -0.2)
place(scrape(0.5), tDrop - 0.1, 0.05, 0.1); place(thud(110, 0.25), tDrop + 0.2, 0.09, -0.2); place(thud(95, 0.25), tDrop + 0.45, 0.09, 0.2); place(boom(1.2), at('sight') + 0.05, 0.1)
# ------------------------------------------------------------------ S15 Kansas  /  S16 the doorway  /  S17 the box  /  S18 the jars
zoom(S15); t1 = S16
for c, f0, f1, pn in [(S15 + 0.25, 2600, 3600, -0.6), (S15 + 0.37, 3100, 2500, -0.6), (S15 + 0.5, 2700, 3700, -0.6), (S15 + 1.7, 3000, 3900, 0.6), (S15 + 1.83, 3400, 2700, 0.6)]: place(chirp(f0, f1, 0.1), c, 0.022, pn)
for c in np.arange(S15 + 0.15, S16 - 1.0, 1.25): place(creak(0.4, 150, 190), c, 0.016, -0.6)
place(thud(85, 0.3), S15 + 0.12, 0.07, 0.4)                                                                             # the car door
steps(S15 + 0.9, t1 - 0.95, 0.44, 0.045, 0.0, snd=tap)
for c in [t1 - 1.12, t1 - 0.98, t1 - 0.84]: place(knock(), c, 0.11, 0.1)
place(creak(0.42, 190, 280), t1 - 0.74, 0.07, 0.1)
whip(S16)
for k, c in enumerate(np.arange(S16 + 0.25, S19 - 0.1, 0.5)): place(tock(k % 2), c, 0.022, -0.6)
place(thud(62, 0.5), at('brain', 5) + 0.38, 0.1)
whip(S17); tP = at('pulled'); place(scrape(1.0), tP + 0.1, 0.075, 0.2); place(clink(2900, 0.2), tP + 0.3, 0.02, 0.4); place(clink(3300, 0.2), tP + 0.66, 0.018, 0.4); place(thud(120, 0.2), tP + 1.12, 0.08, 0.2)
zoom(S18); place(poof(0.25), S18 + 0.1, 0.07, -0.2); place(poof(0.25), S18 + 0.28, 0.07, 0.2); place(clink(2400), S18 + 0.62, 0.05, -0.1); place(clink(2950), S18 + 0.9, 0.045, 0.2); place(bubble(320, 0.14), S18 + 0.75, 0.03)
place(gasp(), at('two', 2) - 0.08, 0.06, 0.3); place(shim(1.3), at('two', 2), 0.014); place(hit(1.4), at('jars') + 0.3, 0.07)
# ------------------------------------------------------------------ S19-S21 the researchers
whip(S19)
for c, f in [(S19 + 0.2, 1400), (S19 + 0.32, 1750), (S19 + 1.1, 1400), (S19 + 1.9, 1750)]: place(beep(f, 0.045), c, 0.012, -0.5)
for c in [S19 + 0.5, S19 + 0.78, S19 + 1.5]: place(tick(0.8), c, 0.04, -0.2)
place(clink(3600, 0.2), at('pieces', 2) + 0.15, 0.02, 0.3)
zoom(S20); place(tap(), at('small') + 0.02, 0.07, 0.2); place(tap(), at('small') + 0.3, 0.05, 0.2); place(ting(2349, 0.4), at('differences') + 0.3, 0.02)
whip(S21)
for c in [S21 + 0.3, S21 + 0.48]: place(tap(), c, 0.04, 0.3)
place(pop(300, 0.14), at('proven') - 0.02, 0.06); place(ting(1568, 0.6), at('genius') + 0.25, 0.028)
# ------------------------------------------------------------------ S22-S24 the museum, Kyle's question
zoom(S22); steps(S22 + 0.1, S22 + 2.5, 0.42, 0.03, 0.4, ech=1); place(whoosh(1.2, 140, 1300), S22 + 0.75, 0.06); place(shim(1.4), at('museum') + 0.1, 0.012); place(bell(196, 2.4), at('philadelphia') + 0.05, 0.03, -0.2)
whip(S23); tQ = P(35); place(psst(0.3), tQ + 0.04, 0.025, -0.3); place(psst(0.26), tQ + 0.45, 0.02, -0.3); echo(tap(), tQ - 0.35, 0.02, 0.5)
whip(S24); tSt = at('story', 2)
steps(S24 + 0.3, S24 + 3.4, 0.41, 0.018, -0.5, ech=1)
place(ting(1760, 0.4), at('right') + 0.12, 0.03, 0.3); place(pop(300, 0.14), at('wrong') + 0.1, 0.06, -0.3); place(pop(950, 0.08), at('comment') + 0.05, 0.055); place(tick(), at('comment') + 0.2, 0.04); place(ting(2637, 0.4), at('follow') + 0.1, 0.03, 0.3)
for c, g in [(tSt + 0.12, 0.06), (tSt + 0.27, 0.07)]: place(buzz(), c, g, 0.2)
place(gasp(0.2), tSt + 0.2, 0.05, 0.1); place(thud(58, 0.4), tSt + 0.22, 0.11)
# ------------------------------------------------------------------ tail: back to the jar, so the last second runs into the first
whip(TAIL, 0.13); place(drone(END - TAIL, 46), TAIL + 0.05, 0.07); place(shim(1.0), TAIL + 0.15, 0.01)
for c, f in [(TAIL + 0.45, 420), (TAIL + 0.85, 360)]: place(bubble(f), c, 0.03, 0.2)
VG = 0.88
# ------------------------------------------------------------------ voice on top, master
from scipy.ndimage import maximum_filter1d, uniform_filter1d
SFXG = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0; B *= SFXG
sr, v = wavfile.read('../voice/voice_ko.wav'); v = v.astype(np.float64)/32768; v = v[:N]; vv = np.zeros(N); vv[:len(v)] = v
# the effects step back a little while the voice is speaking (about 3 dB), so every word stays clear
env = uniform_filter1d(np.abs(vv), int(SR*0.12)); env = np.clip(env/np.percentile(env, 90), 0, 1); B *= (1 - 0.3*env)[:, None]
if len(sys.argv) <= 3: B[:, 0] += vv*VG; B[:, 1] += vv*VG
B[:int(0.012*SR)] *= np.linspace(0, 1, int(0.012*SR))[:, None]; B[-int(0.04*SR):] *= np.linspace(1, 0.3, int(0.04*SR))[:, None]
# peak limiter with a short look-ahead (no clipping, no distortion): ceiling -1.5 dB
pk = np.abs(B).max(); ceil = 10**(-1.5/20); e = maximum_filter1d(np.abs(B).max(1), int(SR*0.008)); g = np.minimum(1.0, ceil/np.maximum(e, 1e-9)); g = uniform_filter1d(g, int(SR*0.004)); g = np.minimum(g, ceil/np.maximum(np.abs(B).max(1), 1e-9)); B *= g[:, None]
wavfile.write(sys.argv[1], SR, (B*32767).astype(np.int16)); print('peak before limiter %.3f; limiter touched %.2f%% of samples; written %.2f s' % (pk, 100*np.mean(g < 0.999), END))
