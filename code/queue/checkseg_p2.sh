#!/bin/bash
# frame strip + flash/black scan of one rendered piece: bash checkseg.sh w00000
S=/tmp/claude-0/-home-claude/b7bd13fa-76cf-5b30-989c-083c94f8116f/scratchpad; f=$S/segs_p2/$1.mp4
ffmpeg -v error -y -i $f -vf "select='not(mod(n\,8))',scale=135:240,tile=16x1" -frames:v 1 -q:v 4 $S/ik/strip_$1.jpg
python3 -W ignore - "$f" <<'PY'
import subprocess, sys, numpy as np
f = sys.argv[1]; w, h = 54, 96
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'scale={w}:{h}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True).stdout
a = np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(float); m = a.mean((1, 2)); d = np.abs(np.diff(m))
bad = [i for i in range(1, len(m) - 1) if (m[i] < 8) or (abs(m[i] - m[i-1]) > 40 and abs(m[i] - m[i+1]) > 40)]
print(len(m), 'frames; mean %.0f..%.0f; biggest jump %.0f at %d; suspicious:' % (m.min(), m.max(), d.max(), d.argmax()), bad[:20])
PY
