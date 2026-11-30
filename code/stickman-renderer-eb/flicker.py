# python3 flicker.py <piece.mp4 ...> : finds single-frame flashes (a block that differs from both neighbours while the neighbours agree) = z-fighting or pops
import subprocess, numpy as np, sys, os
W, H, B = 135, 240, 15
for f in sys.argv[1:]:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.uint8).reshape(-1, H // B, B, W // B, B).astype(float).mean((2, 4)); f0 = int(os.path.basename(f)[1:6])
    if len(a) < 3: continue
    sc = np.minimum(np.abs(a[1:-1] - a[:-2]), np.abs(a[1:-1] - a[2:])) - np.abs(a[2:] - a[:-2]); m = sc.reshape(len(sc), -1).max(1); hits = np.where(m > 14)[0]
    if len(hits): print(os.path.basename(f), ' '.join('%.2fs(%.0f)' % ((f0 + h + 1) / 30, m[h]) for h in hits))
    else: print(os.path.basename(f), 'clean')
