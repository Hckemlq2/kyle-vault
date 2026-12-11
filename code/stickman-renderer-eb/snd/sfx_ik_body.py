# ------------------------------------------------------------------ ANG BABAE SA ISAWAN: scenes (seconds). No music: room tones, street and school ambience, spot effects.
P = PH; TAIL = END - 1.2
# shot starts (same plan as the film files) and how each one arrives
SHOTS = [(P(1), 'w'), (P(2), 'z'), (P(3), 'w'), (P(5), 'z'), (P(7), 'w'), (P(9), 'z'), (P(11), 'w'), (P(12), 'z'), (P(13), 'w'), (P(16), 'z'), (P(18), 'w'), (P(19), 'z'), (P(21), 'z'), (at('nag-friend') - 0.12, 'z'), (P(22), 'z'), (P(23), 'd'),
         (P(24), 'z'), (P(25), 'z'), (P(26), 'z'), (P(27), 'z'), (P(28), 'z'), (P(29), 'w'), (P(30), 'z'), (P(32), 'w'), (P(33), 'z'), (P(34), 'w'), (P(36), 'z'), (P(38), 'w'), (P(39), 'z'), (TAIL, 'w')]
NIGHT = [(0, P(5)), (TAIL, END)]; CORR = [(P(5), P(7))]; DUSK = [(P(7), P(13))]; FAIR = [(P(13), P(21))]; ROOMN = [(P(21), P(23)), (P(24), P(28))]; MEMORY = [(P(23), P(24))]; MORN = [(P(28), P(34))]; ADMIN = [(P(34), TAIL)]
# ---- extra sounds for this story
def chirp(f0, f1, d=0.09): tx = tt(d); return fade(np.sin(2*np.pi*np.cumsum(f0 + (f1 - f0)*tx/d)/SR)*np.sin(np.pi*tx/d)**2, 0.005, 0.02)
def sizzle(d): x = hp(noise(d), 2500)*0.35; e = (rng.uniform(size=int(SR*d)) > 0.9993).astype(float); cr = np.convolve(e, np.exp(-np.arange(300)/30.0))[:int(SR*d)]*noise(d); return fade(x*(0.7 + 0.3*np.sin(2*np.pi*0.7*tt(d))) + bp(cr, 1500, 8000)*2.2, 0.3, 0.3)
def crickets(d, f=4600, rate=1.0):
    tx = tt(d); out = np.zeros(len(tx))
    for k, (ff, ph) in enumerate([(f, 0), (f*1.07, 1.3), (f*0.93, 2.1)]):
        pulse = (np.sin(2*np.pi*(14 + k*2.5)*tx + ph) > 0.2).astype(float) * (np.sin(2*np.pi*(0.55 + 0.17*k)*rate*tx + ph*2) > 0.1)
        out += np.sin(2*np.pi*ff*tx)*lp(pulse, 120)*(0.6 - 0.15*k)
    return fade(out, 0.5, 0.5)
def hum(d, f=55): tx = tt(d); return fade(lp(noise(d), 160, 3)*3 + 0.3*np.sin(2*np.pi*f*tx), 0.5, 0.5)
def chatter(d, n=7, lo=300, hi=2800, seed=3):
    r = np.random.default_rng(seed); tx = tt(d); out = np.zeros(len(tx))
    for k in range(n):
        syl = np.zeros(len(tx)); t0 = r.uniform(0, 0.4)
        while t0 < d:
            ln = r.uniform(0.07, 0.2); i0, i1 = int(t0*SR), min(len(tx), int((t0 + ln)*SR)); syl[i0:i1] += np.sin(np.linspace(0, np.pi, i1 - i0))
            t0 += ln + (r.uniform(0.02, 0.1) if r.uniform() > 0.12 else r.uniform(0.4, 1.2))
        f0 = r.uniform(500, 1400); out += bp(noise(d), max(lo, f0*0.55), min(hi, f0*1.9))*lp(syl, 30)*r.uniform(0.5, 1.0)
    return fade(out, 0.4, 0.4)
def birds(d, n=10, seed=5):
    r = np.random.default_rng(seed); out = np.zeros(int(SR*d))
    for k in range(n):
        t0 = r.uniform(0, d - 0.6); f0 = r.uniform(2600, 4200)
        for j in range(r.integers(2, 5)): x = chirp(f0, f0*r.uniform(1.15, 1.5), r.uniform(0.05, 0.11)); i = int((t0 + j*0.13)*SR); out[i:i+len(x)] += x*r.uniform(0.4, 1)
    return out
def ding(): return fade(0.7*np.sin(2*np.pi*1318*tt(0.5))*np.exp(-tt(0.5)/0.12) + 0.6*np.concatenate([np.zeros(int(SR*0.09)), np.sin(2*np.pi*1760*tt(0.41))*np.exp(-tt(0.41)/0.14)]), 0.002, 0.08)
def pling(f=1568): tx = tt(0.25); return fade(np.sin(2*np.pi*f*tx)*np.exp(-tx/0.06) + 0.3*np.sin(2*np.pi*f*2*tx)*np.exp(-tx/0.04), 0.001, 0.05)
def sendswish(): return swish(0.16)*0.7 + 0
def buzz(d=0.38): tx = tt(d); x = lp(np.sign(np.sin(2*np.pi*175*tx)), 900)*0.6 + lp(noise(d), 300)*0.6; return fade(x*(0.75 + 0.25*np.sin(2*np.pi*31*tx)), 0.01, 0.03)
def rooster():
    notes = [(0.0, 0.16, 620, 720), (0.18, 0.16, 720, 820), (0.36, 0.2, 820, 860), (0.58, 0.55, 880, 700)]; out = np.zeros(int(SR*1.25))
    for t0, d, f1, f2 in notes:
        tx = tt(d); f = f1 + (f2 - f1)*tx/d + 18*np.sin(2*np.pi*23*tx); ph = 2*np.pi*np.cumsum(f)/SR; x = sum(np.sin(k*ph)/k**0.9 for k in range(1, 7)); x = bp(x, 500, 5000)*np.sin(np.pi*tx/d)**0.5; i = int(t0*SR); out[i:i+len(x)] += x
    return fade(out, 0.01, 0.15)
def fanbed(d): tx = tt(d); return fade(lp(noise(d), 700)*(0.65 + 0.35*np.sin(2*np.pi*13*tx)) + 0.25*np.sin(2*np.pi*118*tx), 0.4, 0.4)
def flap(d): tx = tt(d); return fade(bp(noise(d), 300, 2500)*(0.5 + 0.5*np.abs(np.sin(2*np.pi*4.5*tx + 2*np.sin(2*np.pi*0.7*tx)))), 0.3, 0.3)
def spring(d=0.22): tx = tt(d); th = np.zeros(len(tx)); q = thud(90, 0.18); th[:len(q)] = q[:len(tx)]; return fade(np.sin(2*np.pi*(900 + 250*np.sin(2*np.pi*18*tx))*tx)*np.exp(-tx/0.08)*0.5 + th*0.6, 0.002, 0.05)
def shimmer(d=1.8): tx = tt(d); x = sum(np.sin(2*np.pi*f*tx + 1.5*np.sin(2*np.pi*(4 + i)*tx))*np.exp(-tx/(0.6 + 0.2*i)) for i, f in enumerate([1568, 2093, 2637, 3136])); return fade(x*0.35, 0.05, 0.5)
def engine(d, f=38): tx = tt(d); x = lp(np.sign(np.sin(2*np.pi*f*tx*(1 + 0.04*np.sin(2*np.pi*0.8*tx)))), 600)*0.5 + lp(noise(d), 400)*0.6; return fade(x, 0.4, 0.6)
# ---- beds
D = END
bed(crickets(D), NIGHT, 0.05, 0.2); bed(hum(D), NIGHT, 0.05); bed(sizzle(D), [(0, P(3)), (TAIL, END)], 0.11, 0.15); bed(sizzle(D), [(P(3), P(5))], 0.045, -0.3)
bed(chatter(D, 6, seed=11), CORR, 0.05, -0.2); bed(birds(D, 30, 7), CORR, 0.09, 0.3)
bed(hum(D, 60), DUSK, 0.04); bed(sizzle(D), DUSK, 0.06, 0.25); bed(chatter(D, 4, seed=19), DUSK, 0.025, -0.4); bed(birds(D, 22, 9), DUSK, 0.05, 0.3)
bed(chatter(D, 14, seed=23), FAIR, 0.085); bed(chatter(D, 9, 400, 3200, seed=29), FAIR, 0.05, 0.4); bed(birds(D, 14, 13), FAIR, 0.03, -0.5)
bed(fanbed(D), ROOMN, 0.05, 0.3); bed(crickets(D, 4200, 0.8), ROOMN, 0.025, -0.4)
bed(sizzle(D), MEMORY, 0.05); bed(crickets(D, 4400), MEMORY, 0.02)
bed(fanbed(D), MORN, 0.035, 0.3); bed(birds(D, 40, 17), MORN, 0.08, -0.3)
bed(birds(D, 40, 21), ADMIN, 0.08, 0.2); bed(chatter(D, 5, seed=31), ADMIN, 0.025, -0.3); bed(flap(D), [(P(34), P(34) + 1.6)], 0.07, -0.4); bed(rustle(D), [(P(38), TAIL)], 0.05, 0.2)
# ---- camera moves: a whoosh on every whip, a softer air on every zoom
for t0, k in SHOTS:
    if k == 'w': place(whoosh(0.36, 500, 3500), t0 - 0.18, 0.13, 0.2)
    elif k == 'z': place(whoosh(0.32, 300, 1800), t0 - 0.16, 0.08)
    else: place(shimmer(1.6), t0 - 0.1, 0.12)
# ---- the corner today: a trike passes far off, the fan
place(engine(3.0), 2.6, 0.035, 0.6)
for i in range(6): place(swish(0.12), 0.25 + i*0.34, 0.02, 0.3)
# ---- Grade 11: keyboard taps, the shrug
for i in range(16): place(tap(0.05), P(5) + 0.15 + i*0.17 + (i % 3)*0.02, 0.04, -0.1)
# ---- dusk: footsteps of the three, a trike going past, the friend's nudge
for i in range(12): place(step(), P(7) - 0.4 + i*0.33, 0.06, -0.2 + (i % 2)*0.2)
place(engine(3.4, 42), P(7) + 0.3, 0.05, -0.6); place(bounce(0.15), at('kapatid') - 0.05, 0.05)
for i in range(4): place(step(), P(12) + i*0.32, 0.06, -0.2)
# ---- the fair: the shout gets a crash-zoom hit, the denial a quick swish
place(whoosh(0.3, 800, 5000), at('reto') - 0.2, 0.14); place(thud(80, 0.3), at('reto') + 0.02, 0.12); place(swish(0.25), at('uy') - 0.05, 0.08); place(bounce(0.2), at('wala', 2) - 0.05, 0.05)
# ---- that night: the friend request ding, his heart, the tap, the notes, the typing, the bubbles
place(ding(), at('nag-friend') + 0.15, 0.22, 0.1)
for i in range(3): heart(at('kinabahan') - 0.25 + i*0.5, 0.35)
place(tap(0.08), at('pag-accept') + 0.38, 0.18); place(pling(1760), at('pag-accept') + 0.42, 0.12)
place(pop(1100, 0.08), at('kami', 2) - 0.05, 0.12); place(pop(1300, 0.08), at('notes'), 0.12)
for i in range(9): place(tap(0.05), P(26) + 0.1 + i*0.12, 0.08, 0.05*(i % 2))
for i, d in enumerate([0.12, 0.42, 0.72, 1.02, 1.3, 1.58]): place(swish(0.14) if i % 2 == 0 else pop(1500, 0.07), P(27) + d, 0.08 if i % 2 == 0 else 0.12)
# ---- the morning: the rooster, the phone buzzing over and over, pings; the bed springs while he bounces
place(rooster(), P(28) + 0.02, 0.1, -0.5)
for i in range(3): place(buzz(), P(28) + 0.25 + i*1.25, 0.12, 0.2)
for i in range(6): place(buzz(0.26), P(29) + i*0.31, 0.12, 0.1); place(pling(1568 + 120*(i % 3)), P(29) + 0.05 + i*0.31, 0.06)
for d in (0.25, 0.8, 1.35, 1.9): place(spring(), P(33) + d, 0.12)
# ---- Monday: her footsteps, his heart, a soft shimmer when she smiles
for i in range(7): place(step(), at('nagkita') - 0.3 + i*0.38, 0.05, -0.3)
for i in range(3): heart(at('sobra') - 0.2 + i*0.48, 0.38)
place(whoosh(0.28, 700, 4500), at('sobra') - 0.18, 0.12); place(shimmer(2.2), at('babaeng', 2) - 0.1, 0.1)
