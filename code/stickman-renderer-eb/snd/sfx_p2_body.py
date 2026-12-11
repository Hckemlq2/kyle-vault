# ------------------------------------------------------------------ ANG BABAE SA ISAWAN - PART 2: scenes (seconds). No music: ambience, footsteps, phone sounds, heartbeats, sparkles.
import json as _js
P = PH; TAIL = END - 1.2
_sh = _js.load(open('../shots_p2.json')); SHOTS = [(s['a'], 'w' if s['tr'] == 'whip' else 'z') for s in _sh[1:]]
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
def shutter(): d = 0.12; tx = tt(d); return fade(hp(noise(d), 1800)*(np.exp(-tx/0.01) + 0.7*np.exp(-np.maximum(tx - 0.06, 0)/0.012)*(tx > 0.06)), 0.0005, 0.02)
def twinkle(d=1.2, seed=3):
    r = np.random.default_rng(seed); out = np.zeros(int(SR*d))
    for k in range(7):
        f = r.choice([2093, 2349, 2637, 3136, 3520, 4186]); x = ting(f, 0.5)*r.uniform(0.25, 0.6); i = int(r.uniform(0, d - 0.5)*SR); out[i:i+len(x)] += x
    return out
def heartpop(): return pop(1400, 0.06)*0.6 + pop(2100, 0.06)*0.4
def wind(d): tx = tt(d); return fade(bp(noise(d), 200, 1200)*(0.6 + 0.4*np.sin(2*np.pi*0.13*tx + 1.0*np.sin(2*np.pi*0.07*tx))), 0.6, 0.6)
def walk(t0, t1, every=0.34, g=0.05, pan=0.0):
    k = 0
    while t0 + k*every < t1: place(step(), t0 + k*every, g*(0.85 + 0.15*(k % 2)), pan + 0.1*((k % 2)*2 - 1)); k += 1
def typing(t0, t1, g=0.07):
    k = 0
    while t0 + k*0.13 < t1: place(tap(0.05), t0 + k*0.13 + 0.02*(k % 3), g, 0.05*((k % 2)*2 - 1)); k += 1
# ---- scenes
MEMORY = [(0, P(1)), (P(46), P(48)), (TAIL, END)]; GOLD = [(P(1), P(2)), (P(8), P(18)), (P(20), P(21))]; CORNER = [(P(2), P(4)), (P(48), P(49))]
ADMIN = [(P(4), P(6)), (P(18), P(20)), (P(41), P(42)), (P(43), P(45))]; COURT = [(P(6), P(8))]; HBN = [(P(21), P(30))]; STREETN = [(P(30), P(32))]; HERST = [(P(32), P(37))]
ROOMN = [(P(37), P(41)), (P(42), P(43)), (P(45), P(46)), (P(50), TAIL)]; COOL = [(P(49), P(50))]
D = END
bed(sizzle(D), MEMORY, 0.06, 0.2); bed(hum(D, 60), MEMORY, 0.035); bed(birds(D, 26, 9), MEMORY, 0.04, 0.3); bed(chatter(D, 4, seed=19), MEMORY, 0.02, -0.4)
bed(birds(D, 50, 7), GOLD, 0.075, 0.3); bed(chatter(D, 8, seed=11), GOLD, 0.04, -0.3); bed(wind(D), GOLD, 0.02)
bed(crickets(D), CORNER, 0.05, 0.2); bed(hum(D), CORNER, 0.05); bed(sizzle(D), CORNER, 0.07, -0.3); bed(engine(D, 40), [(P(2) + 1.0, P(2) + 3.5)], 0.03, 0.6)
bed(birds(D, 40, 21), ADMIN, 0.07, 0.2); bed(chatter(D, 5, seed=31), ADMIN, 0.03, -0.3); bed(flap(D), ADMIN, 0.03, -0.5); bed(rustle(D), ADMIN, 0.03, 0.3)
bed(chatter(D, 12, seed=23), COURT, 0.06); bed(birds(D, 14, 13), COURT, 0.03, -0.5)
bed(crickets(D, 4400), HBN, 0.045, 0.3); bed(chatter(D, 6, seed=41), [(P(21), P(24))], 0.035, -0.2); bed(hum(D, 58), HBN, 0.03)
bed(crickets(D), STREETN, 0.045, 0.2); bed(hum(D), STREETN, 0.045); bed(sizzle(D), STREETN, 0.04, 0.5); bed(engine(D, 42), [(P(30) + 0.5, P(31) + 1.5)], 0.035, -0.6)
bed(crickets(D, 4800, 1.2), HERST, 0.05, -0.2); bed(hum(D, 50), HERST, 0.03); bed(engine(D, 36), [(P(35), P(36) + 0.6)], 0.03, 0.7)
bed(fanbed(D), ROOMN, 0.045, 0.3); bed(crickets(D, 4200, 0.8), ROOMN, 0.022, -0.4)
bed(wind(D), COOL, 0.05); bed(birds(D, 6, 51), COOL, 0.02, 0.4)
# ---- camera moves: a whoosh on every whip, a softer air on every zoom
for t0, k in SHOTS:
    if k == 'w': place(whoosh(0.36, 500, 3500), t0 - 0.18, 0.12, 0.2)
    else: place(whoosh(0.32, 300, 1800), t0 - 0.16, 0.075)
# ---- S0 / S1: her smile at the isawan, then "I was wrong": sparkles
place(twinkle(1.2, 3), at('kaganda') - 0.1, 0.07, 0.2); place(shimmer(1.8), P(1) - 0.05, 0.11); place(twinkle(1.3, 5), P(1) + 0.1, 0.08, -0.2)
# ---- S4 kilig at kaba: hearts pop, then the heart thumps
place(heartpop(), at('kilig'), 0.1, 0.1); place(heartpop(), at('kilig') + 0.25, 0.08, -0.1)
for i in range(4): heart(at('kaba') - 0.03 + i*0.56, 0.4)
# ---- S5 the chat: thumbs typing, his message goes, her "sige!" comes back
typing(at('chinat') - 0.05, P(7) - 0.1, 0.05); typing(P(7) + 0.02, at('sabay', 2), 0.08); place(swish(0.16), at('sabay', 2) + 0.05, 0.1); place(pling(1760), TM['phrases'][7]['e'] - 0.05, 0.14); place(pling(2093), TM['phrases'][7]['e'] + 0.05, 0.07)
# ---- S6..S9: the boys cross her yard; his heart when he sees her; slow-motion sparkle on her
walk(P(8) - 0.4, P(8) + 4.1, 0.34, 0.055, 0.2); heart(P(10) + 0.05, 0.42); heart(P(10) + 0.6, 0.3); place(shimmer(2.0), P(11) - 0.05, 0.11); place(twinkle(1.5, 7), P(11) + 0.1, 0.07)
place(bounce(0.18), at('tropa') - 0.15, 0.05); place(swish(0.2), at('tropa') + 0.05, 0.04)
# ---- S10 he calls her; S10b he takes her hand: shimmer, a soft heartbeat, hearts
place(swish(0.25), P(13) + 0.08, 0.06); place(shimmer(2.2), at('held') - 0.15, 0.13); heart(at('held') + 0.1, 0.32)
for i in range(3): place(heartpop(), at('hand') - 0.2 + i*0.18, 0.08, 0.2*(i - 1))
# ---- S11 the tropa "ayieee": a bump and a whoosh as they leave
place(bounce(0.2), P(17) + 0.3, 0.06); walk(P(18) - 0.55, P(18) + 0.1, 0.3, 0.05, 0.4)
# ---- S12 the bench: leaves, a few pops of hearts at the end
for i in range(3): place(heartpop(), P(19) + 0.35 + i*0.3, 0.07, 0.15*(i - 1))
# ---- S13 walking her back, hand in hand
walk(P(20) - 0.3, P(20) + 1.9, 0.36, 0.05, -0.1); place(swish(0.2), P(20) + 2.6, 0.04)
# ---- night at her building: footsteps on the stairs, his heart, the starstruck sparkle, the bag
walk(P(21) - 0.3, P(21) + 2.6, 0.36, 0.045); walk(P(23) - 0.3, P(23) + 0.9, 0.5, 0.035, 0.4); place(shimmer(2.2), P(23) - 0.05, 0.12); place(twinkle(1.5, 9), P(23) + 0.2, 0.07)
heart(at('starstruck') - 0.05, 0.42); heart(at('starstruck') + 0.5, 0.3); place(shimmer(1.8), P(24) - 0.05, 0.1); place(twinkle(1.4, 11), P(24) + 0.1, 0.06)
place(scratch(0.25), P(25) + 0.3, 0.05); place(scratch(0.25), P(25) + 0.6, 0.05)
for i in range(3): heart(P(26) + 0.1 + i*0.62, 0.34)
place(rustle(0.5), P(28) - 0.15, 0.08); place(swish(0.25), P(28) - 0.05, 0.06); place(heartpop(), P(28) + 0.25, 0.07)
walk(P(29) - 0.5, P(30), 0.36, 0.05, -0.1); place(heartpop(), P(29) + 0.1, 0.06); place(heartpop(), at('kinikilig') + 0.5, 0.06)
# ---- the walk home with her: footsteps, the gate creaks open, her wave, his relief
walk(P(30) - 0.5, P(30) + 1.2, 0.36, 0.05); walk(P(32) - 0.4, P(32) + 2.3, 0.36, 0.05, 0.1)
place(creak(0.7, 160, 240), P(33) + 0.05, 0.08, -0.1); walk(P(33) + 0.25, P(33) + 1.25, 0.34, 0.04, -0.2)
for i in range(3): place(heartpop(), at('gaan') + i*0.22, 0.07, 0.15*(i - 1))
# ---- the chat to her ate; his walk home; the pictures
typing(P(34) + 0.05, at('safe') - 0.35, 0.07); place(swish(0.16), at('safe') - 0.3, 0.1)
walk(P(35) - 0.4, P(36), 0.3, 0.05); place(bounce(0.15), P(35) + 0.35, 0.04); place(bounce(0.15), P(35) + 1.15, 0.04)
place(shutter(), at('pictures'), 0.16); place(swish(0.16), at('pictures') + 0.32, 0.08); place(pling(1568), at('pictures') + 0.7, 0.09); place(pling(1760), at('pictures') + 1.15, 0.09)
# ---- home: the door, a poof for the quick change, typing; "I'm home na"; her dots; the long chat
place(thud(90, 0.3), P(37) + 0.05, 0.06); place(poof(0.45), at('agad') - 0.12, 0.1); place(twinkle(0.8, 13), at('agad') - 0.1, 0.05); place(spring(), at('then') + 0.2, 0.08)
typing(at('then') + 0.3, at("i'm") - 0.02, 0.06); place(swish(0.16), at("i'm"), 0.1); place(pling(1976), TM['phrases'][38]['e'] + 0.05, 0.06)
for i in range(6): place(page(0.2), P(39) + 0.1 + i*0.32, 0.04)
place(spring(), P(40) + 0.1, 0.06); place(spring(), P(40) + 0.5, 0.05)
for i in range(4): place(heartpop(), at('lahat') + i*0.2, 0.07, 0.2*(i - 1.5))
# ---- since then: hand in hand; the desk: the phone buzzes, the monitor goes off
walk(P(41) - 0.5, P(41) + 2.4, 0.36, 0.045); typing(P(42) + 0.05, at('binawasan') + 0.2, 0.05); place(buzz(0.3), at('binawasan') + 0.2, 0.1, 0.2); place(beep(520, 0.08), at('para') + 0.05, 0.06); place(creak(0.4, 220, 260), at('para') + 0.3, 0.04)
# ---- the bench with the laptop; the streak of good nights
typing(P(43) + 0.2, P(43) + 0.9, 0.03)
for i in range(5): place(pop(1300 + 80*i, 0.06), P(45) + 0.1 + i*0.25, 0.05)
# ---- the isawan again, slow motion; today, the empty stool
place(twinkle(1.6, 15), P(46) + 0.2, 0.06); place(shimmer(2.2), P(47) - 0.05, 0.11); heart(P(48) + 0.3, 0.25)
# ---- quieter days; every night, the phone; her good night
place(buzz(0.3), P(50) + 0.55, 0.1, 0.2); typing(P(50) + 0.0, P(50) + 0.5, 0.04); place(pling(1568), P(51) + 0.3, 0.12); place(pling(2093), P(51) + 0.38, 0.06)
heart(at('nakakapagtanggal'), 0.3); place(shimmer(2.4), at('lahat', 2) - 0.1, 0.1)
for i in range(4): place(heartpop(), at('lahat', 2) + i*0.22, 0.06, 0.2*(i - 1.5))
