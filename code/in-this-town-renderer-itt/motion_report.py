# prints, per shot and character, the biggest one-frame move of head / hands / feet found by motion_check.js (out/motion.json). A hand step above about 0.2 m is a pop.
import json, numpy as np
R = json.load(open('out/motion.json')); names = ['head', 'handL', 'handR', 'root']
for s in sorted(set(r['shot'] for r in R)):
    fr = [r for r in R if r['shot'] == s]; cam = np.array([[*r['cam'][0], *r['cam'][1]] for r in fr]); v = np.diff(cam, axis=0) if len(cam) > 1 else np.zeros((1, 6)); a = np.diff(v, axis=0) if len(v) > 1 else np.zeros((1, 6))
    print('--- shot at %.2f s (%d frames): camera max move/frame %.3f m, max change of that %.4f' % (s, len(fr), np.abs(v[:, :3]).max(), np.abs(a[:, :3]).max()))
    for c in sorted(set(k for r in fr for k in r['ch'])):
        seq = [(r['f'], r['ch'][c]) for r in fr if c in r['ch']]
        if len(seq) < 4: continue
        P = np.array([x[1] for x in seq]); f0 = seq[0][0]; v = np.linalg.norm(np.diff(P, axis=0), axis=2); i = np.unravel_index(v.argmax(), v.shape)
        print('  %-18s biggest step %.3f m (%s at %.2f s)%s' % (c, v.max(), names[i[1]], (f0 + i[0]) / 30, '   <-- POP?' if v.max() > 0.2 and names[i[1]] != 'root' else ''))
