# Ang Babae sa Isawan Part 2 (TAGLISH): cut the dead air out of the voice (speech itself untouched), then time every word.
# The words are matched to the spoken phrases by length (syllables per second) and punctuation; no speech recognition is used.
import numpy as np, json, re, sys, subprocess
from scipy.io import wavfile
from scipy.signal import stft
from scipy.ndimage import maximum_filter1d, uniform_filter1d
SR = 44100; PRE = 0.03; POST = 0.05
SPEED = float(sys.argv[1]) if len(sys.argv) > 1 else 1.0          # only used for the file name; tempo change is done by ffmpeg afterwards
sr, x = wavfile.read('raw.wav'); assert sr == SR; x = x.astype(np.float64)/32768
if x.ndim > 1: x = x.mean(1)
BEAT_TXT = [
 "Akala ko, alam ko na kung gaano siya kaganda.", "I was wrong.", "Ako nga pala si Kyle,", "and this is Part 2 ng story namin.",
 "Nung nagkita kami, kasama niya yung ate niya.", "Kilig at kaba, sabay.", "That afternoon, recess time, chinat ko siya.", "Sabay tayo mag-recess.",
 "Paglabas namin,", "nandun na siya sa first floor ng building nila, naghihintay sa railing.", "Natulala ako.", "She was so pretty.",
 "Kinakabahan pa ako, kasi nandun yung tropa ko.", "Pero tinawag ko siya,", "and I held her hand.", "Sabi ko sa tropa ko,", '"Una na muna kayo.', 'Sasabay ako sa kanya."',
 "The whole recess, puro kwentuhan at tawanan.", "Dun na namin nakilala ang isa't isa.", "Pagkatapos ng recess, hinatid ko siya pabalik sa building nila.",
 "Gabi na nung uwian.", "Hinintay ko siya sa baba, kasi nasa second floor yung room niya.", "Pagbaba niya, starstruck talaga ako.", "Ganun pala siya kaganda.",
 "Nahiya ako, may kasama pa siya.", "Pero kinaya ko, first interaction pa lang namin.", '"Akin na yung bag mo.', 'Ako na magbubuhat."', "Lowkey, kinikilig ako.",
 "Tinanong ko kung saan siya nakatira.", "Dun lang daw sa may kanto, tapos liliko.", "Kaya hinatid ko siya hanggang sa bahay nila.",
 "Pagpasok niya, ang gaan ng pakiramdam ko.", "Chinat ko pa yung ate niya, safe na siya.", "Pauwi ako, hindi mapakali.", "Nagse-send ako ng pictures para hindi siya mag-worry.",
 "Pagdating ko, nagbihis agad ako, then chinat ko siya.", '"I\'m home na."', "Then we talked about a lot of things.", "Life, random things, lahat.",
 "Since then, lagi na kaming magkasama.", "Binawasan ko yung time ko sa pag-hu-hustle para sa kanya.", "Kinwento ko sa kanya yung hustle ko.",
 "She understood kung hindi ako laging mabilis mag-reply,", "pero I stayed consistent.", "Sobrang sweet namin noon.", "Hinding-hindi ko 'yon makakalimutan.", "Ang hirap pakawalan.",
 "Pero after a few days, hindi na kami kasing sigla ng dati.", "Every night, magka-chat pa rin kami.", "Kasi kahit pagod ako sa hustle,", "siya lang yung nakakapagtanggal ng lahat ng pagod ko."]
SCRIPT = ' '.join(BEAT_TXT)
WORDS = SCRIPT.split()
SPECIAL = {'i': 1, 'was': 1, 'wrong': 1, 'and': 1, 'this': 1, 'is': 1, 'part': 1, 'story': 2, 'that': 1, 'afternoon': 3, 'recess': 2, 'time': 1, 'chinat': 2, 'magrecess': 3, 'first': 1, 'floor': 1, 'building': 2, 'railing': 2, 'she': 1, 'so': 1, 'pretty': 2, 'held': 1, 'her': 1, 'hand': 1, 'the': 1, 'whole': 1, 'second': 2, 'room': 1, 'starstruck': 2, 'interaction': 4, 'bag': 1, 'lowkey': 2, 'safe': 1, 'nagsesend': 3, 'pictures': 2, 'magworry': 3, 'then': 1, 'im': 1, 'home': 1, 'we': 1, 'talked': 1, 'about': 2, 'a': 1, 'lot': 1, 'of': 1, 'things': 1, 'life': 1, 'random': 2, 'since': 1, 'paghuhustle': 4, 'hustle': 2, 'understood': 3, 'magreply': 3, 'stayed': 1, 'consistent': 3, 'sweet': 1, 'after': 2, 'few': 1, 'days': 1, 'every': 2, 'night': 1, 'magkachat': 3, 'ng': 1, 'mga': 2, 'kyle': 1, 'siya': 2, 'niya': 2, 'yung': 1, 'yon': 1, 'kwentuhan': 3, 'ate': 2, 'hinding': 2}
def syl(w):
    if re.sub(r"[^0-9]", "", w) == '2': return 1
    c = re.sub(r"[^a-z]", "", w.lower())
    return SPECIAL.get(c, max(1, len(re.findall(r"[aeiou]", c))))
SY = np.array([syl(w) for w in WORDS], float); CS = np.concatenate([[0], np.cumsum(SY)])
def segment(x, maxgap):
    HS = SR*0.005; n = int(len(x)/HS) - 1
    e = 20*np.log10(np.array([np.sqrt(np.mean(x[int(round(i*HS)):int(round((i+1)*HS))]**2)) for i in range(n)]) + 1e-7)
    thr = np.percentile(e, 98) - 30; sp = e > thr; segs = []; i = 0
    while i < n:
        if sp[i]:
            j = i; gap = 0; last = i
            while j < n and gap < maxgap:
                if sp[j]: last = j; gap = 0
                else: gap += 1
                j += 1
            segs.append([i*0.005, (last+1)*0.005]); i = j
        else: i += 1
    return [s for s in segs if s[1]-s[0] > 0.04]
segs = segment(x, 34)                                               # a phrase ends at a pause of 170 ms or more
# drop tiny blips (breath/click) that sit alone between two real pauses
segs = [s for k, s in enumerate(segs) if s[1]-s[0] >= 0.16 or (k > 0 and s[0]-segs[k-1][1] < 0.2) or (k+1 < len(segs) and segs[k+1][0]-s[1] < 0.2)]
K = len(segs); N = len(WORDS); D = np.array([b-a for a, b in segs]); G = np.array([segs[k+1][0]-segs[k][1] for k in range(K-1)] + [9.0])
rate = CS[-1]/D.sum()
def punct(i):
    w = WORDS[i].rstrip('"')
    return 2 if w[-1] in '.?!' else 1 if w[-1] in ',:' else 0
INNER = np.concatenate([[0], np.cumsum([1.0 if punct(i) == 2 else 0.0 for i in range(N)])])   # sentence ends inside a phrase are unlikely
def cost(k, i, j):                                                  # words i..j-1 spoken in phrase k
    c = (D[k] - (CS[j]-CS[i])/rate)**2
    p = punct(j-1)
    if G[k] >= 0.34: c += 0.0 if p == 2 else 0.25 if p == 1 else 2.5
    else: c += 0.0 if p else 0.35
    c += 0.8*(INNER[j-1] - INNER[i])
    return c
INF = 1e18; best = np.full((K+1, N+1), INF); back = np.zeros((K+1, N+1), int); best[0, 0] = 0
for k in range(K):
    for i in range(N):
        if best[k, i] >= INF: continue
        jmax = min(N, i + int(D[k]*rate*2.2) + 3)
        for j in range(i+1, jmax+1):
            c = best[k, i] + cost(k, i, j)
            if c < best[k+1, j]: best[k+1, j] = c; back[k+1, j] = i
assert best[K, N] < INF
cuts = [N]
for k in range(K, 0, -1): cuts.append(back[k, cuts[-1]])
cuts = cuts[::-1]; PH = [' '.join(WORDS[cuts[k]:cuts[k+1]]) for k in range(K)]
print('phrases', K, ' words', N, ' rate %.2f syll/s' % rate, ' total cost %.2f' % best[K, N])
bad = 0
for k in range(K):
    r = (CS[cuts[k+1]]-CS[cuts[k]])/D[k]; flag = '  <-- check' if (r < 0.62*rate or r > 1.5*rate) else ''; bad += bool(flag)
    print('%6.2f-%6.2f %4.2fs gap %.2f  %4.1f/s  %s%s' % (segs[k][0], segs[k][1], D[k], G[k] if k < K-1 else 0, r, PH[k], flag))
print('phrases with an odd speaking rate:', bad)
# ---- tighten: sentence pauses 0.20 s, comma pauses 0.12 s, a few longer beats; never longer than the original pause
BEATS = {'I': 0.3, 'Ako': 0.3, 'Nung': 0.36, 'Kilig': 0.3, 'That': 0.36, 'Sabay': 0.26, 'Paglabas': 0.36, 'Natulala': 0.36, 'She': 0.3, 'Kinakabahan': 0.3, 'Pero': 0.28, 'Sabi': 0.28, '"Una': 0.26, 'The': 0.36, 'Dun': 0.28, 'Pagkatapos': 0.36, 'Gabi': 0.42, 'Hinintay': 0.28, 'Pagbaba': 0.34, 'Ganun': 0.28, 'Nahiya': 0.34, '"Akin': 0.3, 'Lowkey,': 0.32, 'Tinanong': 0.36, 'Kaya': 0.3, 'Pagpasok': 0.36, 'Chinat': 0.28, 'Pauwi': 0.36, 'Nagse-send': 0.26, 'Pagdating': 0.36, '"I\'m': 0.28, 'Then': 0.32, 'Life,': 0.28, 'Since': 0.42, 'Binawasan': 0.3, 'Kinwento': 0.32, 'She': 0.3, 'Sobrang': 0.4, 'Hinding-hindi': 0.3, 'Ang': 0.3, 'Every': 0.34, 'Kasi': 0.32}
out = []; new = []; fd = int(0.008*SR)
for k, (a, b) in enumerate(segs):
    a0 = max(0, a - PRE); b0 = min(len(x)/SR, b + POST)
    if k > 0: a0 = max(a0, (segs[k-1][1] + a)/2)
    if k + 1 < K: b0 = min(b0, (b + segs[k+1][0])/2)
    piece = x[int(a0*SR):int(b0*SR)].copy(); piece[:fd] *= np.linspace(0, 1, fd); piece[-fd:] *= np.linspace(1, 0, fd)
    if k > 0:
        p = punct(cuts[k]-1); cap = 0.20 if p == 2 else 0.12 if p == 1 else 0.09
        first = WORDS[cuts[k]]
        if p == 2: cap = max(cap, BEATS.get(first, 0))
        g = min(G[k-1], cap); pos = new[-1][1] + g - (a - a0)
    else: pos = 0.02
    out.append((int(round(pos*SR)), piece)); new.append([pos + (a - a0), pos + (a - a0) + (b - a)])
L = max(s + len(p) for s, p in out) + int(0.05*SR); y = np.zeros(L)
for s, p in out: y[s:s+len(p)] += p
print('length before %.2f s, after %.2f s (cut %.2f s of pauses)' % (len(x)/SR, len(y)/SR, len(x)/SR - len(y)/SR))
def lufs(z):
    wavfile.write('_tmp.wav', SR, np.clip(z*32767, -32768, 32767).astype(np.int16)); r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', '_tmp.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float([l for l in r.splitlines() if ' I:' in l][-1].split('I:')[1].split('LUFS')[0])
VEND = new[-1][1]; DUR = float(np.ceil((VEND + 1.2)*30)/30); full = np.zeros(int(round(DUR*SR))); full[:len(y)] = y[:len(full)]
l = lufs(full); full *= 10**((-15.3 - l)/20); ceil = 10**(-1.5/20); env = maximum_filter1d(np.abs(full), int(SR*0.006)); g = np.minimum(1.0, ceil/np.maximum(env, 1e-9)); g = uniform_filter1d(g, int(SR*0.003)); g = np.minimum(g, ceil/np.maximum(np.abs(full), 1e-9)); full *= g
print('loudness %.1f -> %.1f LUFS; limiter touched %.2f%% of samples' % (l, lufs(full), 100*np.mean(g < 0.999)))
wavfile.write('voice_p2.wav', SR, np.clip(full*32767, -32768, 32767).astype(np.int16))
# ---- words
FUNC = set("ng sa na at ang si ay mo ka ko pa nang may mga daw raw ba ni rin po".split())
def weight(w, last):
    c = re.sub(r"[^a-z]", "", w.lower()); wt = 0.6*syl(w) + 0.05*len(c) + 0.12
    if c in FUNC: wt *= 0.8
    if last: wt *= 1.22
    return wt
f, t, Z = stft(y, SR, nperseg=1024, noverlap=1024-220); Mg = np.log1p(40*np.abs(Z)); flux = np.maximum(Mg[:, 1:] - Mg[:, :-1], 0).sum(0); flux = np.concatenate([[0], flux]); tt = t
def snap(tm, lo, hi, win=0.04):
    a = max(tm - win, lo + 0.03); b = min(tm + win, hi - 0.03)
    if b <= a: return tm
    m = (tt >= a) & (tt <= b)
    if not m.any(): return tm
    idx = np.where(m)[0]; k = idx[np.argmax(flux[idx] - 0.5*np.abs(tt[idx]-tm)/win*flux[idx].max())]; return float(tt[k]) - 0.012
words = []; phrases = []
for (a, b), text in zip(new, PH):
    ws = text.split(); wts = np.array([weight(w, i == len(ws)-1) for i, w in enumerate(ws)]); cum = np.concatenate([[0], np.cumsum(wts)])/wts.sum(); starts = [a + (b-a)*c for c in cum[:-1]]
    for i in range(1, len(starts)): starts[i] = snap(starts[i], starts[i-1], b)
    for i, w in enumerate(ws): words.append({"w": w, "t": round(starts[i], 3), "e": round(starts[i+1] if i+1 < len(ws) else b, 3)})
    phrases.append({"text": text, "t": round(a, 3), "e": round(b, 3)})
beats = []; k = 0
for txt in BEAT_TXT:
    n = len(txt.split()); assert ' '.join(w['w'] for w in words[k:k+n]) == txt, txt
    beats.append({"text": txt, "t": words[k]['t'], "e": words[k+n-1]['e']}); k += n
assert k == len(words)
nfr = int(round(DUR*30)); spf = SR/30.0
r = np.array([np.sqrt(np.mean(full[int(i*spf):int((i+1)*spf)]**2)) for i in range(nfr)]); loud = [round(float(v), 2) for v in np.clip(r/np.percentile(r, 95), 0, 1)]
TM = {"words": words, "phrases": beats, "segs": phrases, "voiceEnd": round(VEND, 3), "dur": DUR}
json.dump(TM, open('timing_p2.json', 'w')); TM["loud"] = loud; open('../timing_p2.js', 'w').write('const TIMING = ' + json.dumps(TM) + ';\n')
print(len(words), 'words; voice ends', round(VEND, 2), '; video', DUR, '=', nfr, 'frames')
for i, b in enumerate(beats): print('%2d %6.2f %6.2f  %s' % (i, b['t'], b['e'], b['text']))
