# ------------------------------------------------------------------ ANG BABAE SA ISAWAN - PART 3: scenes (seconds). No music: ambience, footsteps, phone sounds, heartbeats, sparkles.
import json as _js
P = PH; TAIL = END - 1.2
_sh = _js.load(open('../shots_p3.json')); SHOTS = [(s['a'], 'w' if s['tr'] == 'whip' else ('t' if s['tr'] == 'tilt' else 'z')) for s in _sh[1:]]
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
# ---- extra sounds for Part 3
def crinkle(d=0.45, seed=1):                                       # the cellophane of the bouquet
    r = np.random.default_rng(seed); n = int(SR*d); e = (r.uniform(size=n) > 0.992).astype(float)*r.uniform(0.3, 1, n)
    x = np.convolve(e, np.exp(-np.arange(160)/14.0))[:n]*noise(d); return fade(hp(x, 2200)*2.0*np.sin(np.pi*tt(d)/d)**0.6, 0.01, 0.06)
def clap(n=12, d=1.6, seed=4):
    r = np.random.default_rng(seed); out = np.zeros(int(SR*d))
    for k in range(n):
        x = bp(noise(0.05), 900, 4500)*np.exp(-tt(0.05)/0.009)*r.uniform(0.5, 1); i = int(r.uniform(0, d - 0.06)*SR); out[i:i+len(x)] += x
    return out
def laughs(d, n=5, seed=8):                                         # bursts of laughing voices (filtered noise in ha-ha rhythm)
    r = np.random.default_rng(seed); out = np.zeros(int(SR*d))
    for k in range(n):
        t0 = r.uniform(0, max(0.01, d - 1.0)); f0 = r.uniform(600, 1300)
        for j in range(r.integers(3, 6)): dd = 0.09; x = bp(noise(dd), f0*0.7, f0*1.8)*np.sin(np.pi*tt(dd)/dd); i = int((t0 + j*0.16)*SR); out[i:i+len(x)] += x*r.uniform(0.4, 1)
    return out
def arcade(d, seed=6):                                              # little bleeps and bloops from the machines
    r = np.random.default_rng(seed); out = np.zeros(int(SR*d)); t0 = 0.05
    while t0 < d - 0.3:
        f0 = r.choice([523, 659, 784, 988, 1175, 1318]); x = chirp(f0, f0*r.choice([0.5, 1.5, 2.0]), r.uniform(0.06, 0.14))*0.5; i = int(t0*SR); out[i:i+len(x)] += x; t0 += r.uniform(0.07, 0.3)
    return out
def mallbed(d): tx = tt(d); return fade(lp(noise(d), 500, 2)*1.6 + 0.12*np.sin(2*np.pi*120*tx), 0.5, 0.5)
def traffic(d): tx = tt(d); return fade(lp(noise(d), 260, 3)*3.5*(0.7 + 0.3*np.sin(2*np.pi*0.09*tx)), 0.6, 0.6)
def tbeep(): return fade(lp(np.sign(np.sin(2*np.pi*420*tt(0.16))), 2500)*0.5, 0.005, 0.03)
def gatecreak(): return creak(0.7, 160, 240)
def chairscrape(d=0.3): tx = tt(d); return fade(bp(noise(d), 300, 1800)*(0.6 + 0.4*np.sin(2*np.pi*40*tx)), 0.02, 0.08)
def ballbounce(): return bounce(0.2)*0.8
def slowdown(d=0.9): tx = tt(d); f = 900*np.exp(-tx/0.35) + 80; return fade(bp(noise(d), 120, 1600)*np.exp(-tx/0.5) + 0.3*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tx/0.4), 0.02, 0.25)
# ---- scenes (P(i) = phrase start). Every bed is gated to its scene.
S = [s['a'] for s in _sh]; S.append(END)
HOOK = [(0, S[1]), (TAIL, END)]; CORNER = [(S[1], S[2])]; BENCH = [(S[2], S[3])]; ROOM3 = [(S[3], S[4])]; CLASS = [(S[4], S[5])]; PARTY = [(S[5], S[6])]; CORR = [(S[6], S[7])]
HB = [(S[7], S[8])]; HERST = [(S[8], S[9])]; MALL = [(S[9], S[10])]; FRONT = [(S[10], S[11])]; WALKN = [(S[11], S[12])]; ROOM14 = [(S[12], S[13])]
SLOW = [(P(22) - 0.05, TM['phrases'][24]['e'] + 0.2)]
D = END
# the hook (and the loop tail): golden afternoon on her floor, distant students, birds, a shimmer
bed(birds(D, 26, 9), HOOK, 0.05, 0.3); bed(chatter(D, 6, seed=19), HOOK, 0.03, -0.3); bed(wind(D), HOOK, 0.02); place(shimmer(2.0), 0.05, 0.1); place(twinkle(1.4, 3), at('birthday') - 0.1, 0.07, 0.2)
# Kyle today at the corner: crickets, the grill, people eating, a passing motorbike
bed(crickets(D), CORNER, 0.05, 0.2); bed(hum(D), CORNER, 0.045); bed(sizzle(D), CORNER, 0.07, -0.3); bed(chatter(D, 4, seed=27), CORNER, 0.03, -0.4); bed(engine(D, 40), [(S[1] + 0.8, S[1] + 3.2)], 0.03, 0.6)
# the yard bench: birds, the yard full of students; the warm moment: twinkles and heart pops
bed(birds(D, 40, 21), BENCH, 0.06, 0.2); bed(chatter(D, 10, seed=31), BENCH, 0.045, -0.3); bed(wind(D), BENCH, 0.02)
place(laughs(1.6, 2, 5), P(7) + 0.05, 0.035, 0.1); place(twinkle(1.3, 5), P(7) + 0.1, 0.07); for_i = [place(heartpop(), P(7) + 0.4 + i*0.35, 0.07, 0.15*(i - 1)) for i in range(3)]
place(whoosh(0.5, 200, 900), P(8) + 0.05, 0.03)
# his room: fan, crickets, typing, his question goes, her answer comes back (pling), "sige!", the calendar
bed(fanbed(D), ROOM3, 0.045, 0.3); bed(crickets(D, 4200, 0.8), ROOM3, 0.02, -0.4)
typing(at('kailan') - 0.7, at('kailan') - 0.12, 0.06); place(swish(0.16), at('kailan') - 0.08, 0.09); place(pling(1760), at('parents') - 0.05, 0.13); place(pling(2093), at('parents') + 0.05, 0.06)
typing(at('kasi') - 0.55, at('kasi') - 0.1, 0.06); place(swish(0.16), at('kasi') - 0.05, 0.09); place(shimmer(1.6), at('malapit') + 0.1, 0.09); for_i = [place(heartpop(), at('malapit') + 0.4 + i*0.3, 0.07, 0.2*(i - 1)) for i in range(3)]
# the classroom on a normal day: chatter, the fans, birds outside; his steps; the 500 bill; scrolling to pink
bed(chatter(D, 16, seed=41), CLASS, 0.06, -0.1); bed(fanbed(D), CLASS, 0.025, 0.4); bed(birds(D, 10, 13), CLASS, 0.02, 0.6); bed(laughs(D, 10, 9), CLASS, 0.018, -0.4)
walk(at('sino') + 0.35, at('sino') + 2.1, 0.36, 0.045, 0.1); place(page(0.25), at('five') - 0.2, 0.07, 0.1); place(page(0.22), at('five') + 0.45, 0.05)
place(swish(0.3), at('pink') - 0.25, 0.05); place(heartpop(), at('pink', 2) - 0.05, 0.1); place(ting(2637, 0.5), at('pink', 2), 0.05)
# the Christmas party: the room loud with talk and laughing, clapping, cheering; feet bouncing
bed(chatter(D, 22, seed=51), PARTY, 0.08); bed(laughs(D, 18, 17), PARTY, 0.04, 0.2); place(clap(16, 1.6, 4), P(16) + 0.3, 0.05, -0.2); place(clap(10, 1.2, 7), at('ilang', 2) + 0.2, 0.04, 0.3)
for i in range(9): place(bounce(0.12), S[5] + 0.6 + i*0.52, 0.02, 0.3*((i % 3) - 1))
# the corridor: the bouquet changes hands (cellophane), the tropa tease, his heart
bed(chatter(D, 12, seed=61), CORR, 0.05, -0.2); place(crinkle(0.55, 2), at('kinuha') + 0.05, 0.12, 0.1); place(laughs(1.4, 3, 21), at('tropa') - 0.1, 0.06, -0.2)
place(crinkle(0.4, 3), at('nahihiya') - 0.2, 0.09, 0.2); heart(at('nahihiya') - 0.02, 0.36); heart(at('nahihiya') + 0.55, 0.28)
# her building: up the stairs (steps), the second floor, slow motion on her (the world goes soft), the bouquet, his heart, the photo
bed(birds(D, 30, 23), HB, 0.05, 0.3); bed(chatter(D, 10, seed=71), HB, 0.04, -0.3); walk(S[7] + 0.1, S[7] + 5.0, 0.33, 0.055, 0.15)
place(thud(60, 0.4), at('natulala') - 0.02, 0.12); heart(at('natulala') + 0.2, 0.36)
place(slowdown(1.0), SLOW[0][0] - 0.1, 0.06); place(shimmer(2.4), SLOW[0][0], 0.12); place(twinkle(1.8, 9), SLOW[0][0] + 0.4, 0.07); place(twinkle(1.6, 11), at('gorgeous') - 0.1, 0.07)
for i in range(4): heart(SLOW[0][0] + 0.3 + i*0.85, 0.3)
place(riser(0.7, 300, 700), SLOW[0][1] - 0.35, 0.03)
place(swish(0.25), at('tinawag') + 0.05, 0.06); walk(at('tinawag') + 0.3, at('tinawag') + 1.0, 0.33, 0.04, -0.1); place(crinkle(0.6, 5), at('inabot') - 0.1, 0.12)
for i in range(3): place(heartpop(), at('inabot') + 0.4 + i*0.2, 0.08, 0.2*(i - 1))
for i in range(4): heart(at('kinakabahan') - 0.05 + i*0.5, 0.42)
place(shutter(), at('pinicturan') + 0.3, 0.16); place(ting(3136, 0.4), at('pinicturan') + 0.36, 0.035)
# her street in the afternoon: birds, kids playing, neighbours, the gate, the chairs, talk on the porch, the door opens
bed(birds(D, 36, 33), HERST, 0.05, 0.3); bed(chatter(D, 5, 900, 3400, seed=81), [(S[8], S[8] + 4.5)], 0.04, -0.4); bed(laughs(D, 6, 29), [(S[8], S[8] + 4.0)], 0.03, -0.5); bed(wind(D), HERST, 0.018); bed(engine(D, 44), [(S[8] + 6.0, S[8] + 9.0)], 0.015, 0.6)
walk(S[8] - 0.1, S[8] + 5.4, 0.35, 0.05, 0.1); place(gatecreak(), S[8] + 2.45, 0.08, -0.1); place(chairscrape(), S[8] + 5.6, 0.07, -0.2); place(chairscrape(0.25), S[8] + 6.05, 0.05, 0.1)
place(creak(0.6, 200, 300), P(34) - 0.3, 0.06, 0.3); walk(P(34) - 0.1, P(34) + 0.8, 0.34, 0.04, 0.3)
# the mall: the big hall, crowds; the photo at the tree; the arcade; walking and laughing
bed(mallbed(D), MALL, 0.05); bed(chatter(D, 24, seed=91), MALL, 0.06, -0.1); place(shutter(), S[9] + 1.2, 0.12, 0.2)
bed(arcade(D, 6), [(P(36) - 0.3, P(37) + 0.3)], 0.07, 0.3); for_i = [place(ballbounce(), P(36) + 0.15 + i*0.9, 0.06, 0.2) for i in range(2)]
place(laughs(1.5, 4, 33), P(37) + 0.2, 0.06); walk(P(37) - 0.2, S[10], 0.36, 0.04)
# the mall front at dusk: traffic, the crowd thinning, his sad heart, the lock screen, the tricycle comes and goes
bed(traffic(D), FRONT, 0.05); bed(chatter(D, 10, seed=101), FRONT, 0.035, 0.3); bed(crickets(D, 4800, 0.6), [(P(42), S[11])], 0.015, -0.4)
walk(S[10] - 0.2, S[10] + 2.8, 0.36, 0.05); heart(at('nalungkot') + 0.05, 0.28); heart(at('nalungkot') + 1.2, 0.2); place(tick(0.8), P(41) - 0.05, 0.05)
place(wind(1.8), P(43) - 0.1, 0.06); walk(P(44) + 0.05, P(44) + 0.9, 0.38, 0.04)
bed(engine(D, 34), [(P(45) + 1.0, P(46) + 2.8)], 0.06, 0.4); place(tbeep(), P(45) + 1.9, 0.05, 0.5); place(tbeep(), P(45) + 2.1, 0.04, 0.5); place(whoosh(0.8, 150, 900), at('nag-bye') + 0.4, 0.05, 0.6)
# walking home alone: crickets, the grill, people passing; his steps
bed(crickets(D), WALKN, 0.05, 0.2); bed(hum(D), WALKN, 0.04); bed(sizzle(D), WALKN, 0.04, 0.5); bed(chatter(D, 5, seed=111), WALKN, 0.025, -0.4); walk(S[11] - 0.1, S[12], 0.4, 0.05)
# his room: the door, quiet, typing, the message goes, sent
bed(fanbed(D), ROOM14, 0.04, 0.3); bed(crickets(D, 4200, 0.8), ROOM14, 0.022, -0.4); place(thud(80, 0.3), S[12] + 0.1, 0.06, 0.4)
typing(at('chinat') - 0.1, at('okay', 2) - 0.05, 0.06); place(swish(0.18), at('okay', 2), 0.1); place(tick(0.7), at('tayo') + 0.12, 0.05)
# ---- camera moves: a whoosh on every whip, a lower one on every tilt, a soft air on every zoom
for t0, k in SHOTS:
    if k == 'w': place(whoosh(0.36, 500, 3500), t0 - 0.18, 0.12, 0.2)
    elif k == 't': place(whoosh(0.4, 250, 1800), t0 - 0.2, 0.11, -0.1)
    else: place(whoosh(0.32, 300, 1800), t0 - 0.16, 0.075)
