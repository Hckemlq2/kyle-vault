# Ambience for the look test (no voice, no music): town air, birds, a far clock bell, the camera's rush of air, Kyle's footsteps on the paving, a sleeve swish on the wave.
import numpy as np, math
from scipy.io import wavfile
from scipy.signal import butter, lfilter
SR = 44100; DUR = 7.2; N = int(SR*DUR); rng = np.random.default_rng(11); B = np.zeros((N, 2))
def bp(x, lo, hi): b, a = butter(2, [lo/(SR/2), hi/(SR/2)], 'band'); return lfilter(b, a, x)
def lp(x, f): b, a = butter(2, f/(SR/2)); return lfilter(b, a, x)
def place(x, t, g=1.0, pan=0.0):
    i = int(t*SR); n = min(len(x), N - i)
    if n <= 0 or i < 0: return
    B[i:i+n, 0] += x[:n]*g*(1 - max(0, pan)); B[i:i+n, 1] += x[:n]*g*(1 + min(0, pan))
def env(n, a, r): e = np.ones(n); na, nr = int(a*SR), int(r*SR); e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
# town air
air = bp(rng.standard_normal(N), 180, 2600)*0.02 + lp(rng.standard_normal(N), 160)*0.05; sw = 0.75 + 0.25*np.sin(2*np.pi*0.13*np.arange(N)/SR); B[:, 0] += air*sw; B[:, 1] += np.roll(air, 700)*sw[::-1]
# birds
for k in range(9):
    t0 = rng.uniform(0.1, 6.6); f0 = rng.uniform(3200, 5200); n = int(rng.uniform(0.07, 0.14)*SR); tt = np.arange(n)/SR
    for j in range(int(rng.integers(2, 5))): place(np.sin(2*np.pi*(f0 + 900*np.sin(2*np.pi*rng.uniform(18, 30)*tt))*tt)*np.sin(np.pi*tt/tt[-1])**2, t0 + j*rng.uniform(0.11, 0.17), 0.012*rng.uniform(0.5, 1), rng.uniform(-0.8, 0.8))
# far bell
n = int(3.0*SR); tt = np.arange(n)/SR; bell = (np.sin(2*np.pi*392*tt) + 0.5*np.sin(2*np.pi*784.5*tt) + 0.25*np.sin(2*np.pi*1180*tt))*np.exp(-tt/0.9); place(lp(bell, 1800)*env(n, 0.004, 0.3), 0.25, 0.03, 0.1)
# the camera coming down
n = int(2.6*SR); tt = np.arange(n)/SR; wh = bp(rng.standard_normal(n), 300, 1500)*np.sin(np.pi*tt/2.6)**2; place(wh, 0.7, 0.05)
# footsteps: same easing as rbWalkTo / smoothEnds in rbx.js
def smooth_ends(x, a=0.14):
    v = 1/(1 - a)
    return 0 if x <= 0 else 1 if x >= 1 else v*x*x/(2*a) if x < a else 1 - v*(1 - x)**2/(2*a) if x > 1 - a else v*(x - a/2)
t0, t1, dist, cyc = 0.3, 4.5, 5.4, 0.3*3.12; last = 0
for i in range(1, 2000):
    T = t0 + (t1 - t0)*i/2000; st = int(dist*smooth_ends(i/2000)/cyc*2)
    if st > last:
        last = st; near = min(1, max(0, (T - 1.4)/1.8)); n = int(0.09*SR); tt = np.arange(n)/SR
        tap = bp(rng.standard_normal(n), 500, 2600)*np.exp(-tt/0.012) + 0.8*np.sin(2*np.pi*110*tt)*np.exp(-tt/0.03); place(tap, T, 0.11*near*rng.uniform(0.85, 1.1), 0.25 if st % 2 else 0.1)
n = int(0.35*SR); tt = np.arange(n)/SR; place(bp(rng.standard_normal(n), 900, 5000)*np.sin(np.pi*tt/0.35)**2, 4.95, 0.025, -0.2); place(bp(rng.standard_normal(n), 900, 5000)*np.sin(np.pi*tt/0.35)**2, 5.35, 0.018, -0.2)
B[:int(0.05*SR)] *= np.linspace(0, 1, int(0.05*SR))[:, None]; B[-int(0.25*SR):] *= np.linspace(1, 0, int(0.25*SR))[:, None]
pk = np.abs(B).max(); B *= 0.5/pk; wavfile.write('amb_test.wav', SR, (B*32767).astype(np.int16)); print('peak', round(float(pk), 3), 'steps', last)
