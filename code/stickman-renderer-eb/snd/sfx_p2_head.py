# Ang Babae sa Isawan: sound effects under the voice. Beds gated by scene, spot effects at word / shot times. No music.
# python3 sfx_p2.py out.wav [sfx gain] [novoice]
import numpy as np, json, sys
from scipy import signal
from scipy.io import wavfile
SR = 44100; TM = json.load(open('../voice/timing_p2.json')); W = TM['words']; END = float(TM['dur']); N = int(SR*END); rng = np.random.default_rng(7)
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
