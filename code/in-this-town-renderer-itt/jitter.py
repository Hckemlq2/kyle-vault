# How steady is a video? For each cut-free stretch: frame-to-frame change (must not alternate big/small = stepped animation) and camera drift (global shift) smoothness.
import cv2, numpy as np, sys, subprocess, os, glob, tempfile
f = sys.argv[1]; d = tempfile.mkdtemp(); subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', 'scale=270:480', os.path.join(d, 'f%05d.png')], check=True)
fs = sorted(glob.glob(os.path.join(d, '*.png'))); g = [cv2.cvtColor(cv2.imread(x), cv2.COLOR_BGR2GRAY).astype(np.float32) for x in fs]
df = np.array([np.abs(g[i + 1] - g[i]).mean() for i in range(len(g) - 1)]); sh = np.array([cv2.phaseCorrelate(g[i], g[i + 1])[0] for i in range(len(g) - 1)])
cuts = [0] + [i + 1 for i in range(len(df)) if df[i] > 6 * np.median(df) and df[i] > 12] + [len(g)]
print('frames', len(g), 'cuts at', cuts[1:-1])
for a, b in zip(cuts[:-1], cuts[1:]):
    if b - a < 12: continue
    x = df[a:b - 1]; alt = np.abs(np.diff(x)).mean() / (x.mean() + 1e-6); s = sh[a:b - 1]; acc = np.abs(np.diff(s, axis=0)).mean() * 4      # px at full size
    sign = np.sign(np.diff(x)); flips = (sign[1:] * sign[:-1] < 0).mean()
    print('frames %4d-%4d  mean change %.2f  alternation %.2f  up/down flips %.0f%%  camera jerk %.2f px/frame^2' % (a, b, x.mean(), alt, flips * 100, acc))
