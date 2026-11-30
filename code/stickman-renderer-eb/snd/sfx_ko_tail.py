# ------------------------------------------------------------------ voice on top, master
from scipy.ndimage import maximum_filter1d, uniform_filter1d
SFXG = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0; B *= SFXG
sr, v = wavfile.read('../voice/voice_ko.wav'); v = v.astype(np.float64)/32768; v = v[:N]; vv = np.zeros(N); vv[:len(v)] = v
# the effects step back a little while the voice is speaking (about 3 dB), so every word stays clear
env = uniform_filter1d(np.abs(vv), int(SR*0.12)); env = np.clip(env/np.percentile(env, 90), 0, 1); B *= (1 - 0.3*env)[:, None]
if len(sys.argv) <= 3: B[:, 0] += vv*VG; B[:, 1] += vv*VG
B[:int(0.012*SR)] *= np.linspace(0, 1, int(0.012*SR))[:, None]; B[-int(0.04*SR):] *= np.linspace(1, 0.3, int(0.04*SR))[:, None]
# peak limiter with a short look-ahead (no clipping, no distortion): ceiling -1.5 dB
pk = np.abs(B).max(); ceil = 10**(-1.5/20); e = maximum_filter1d(np.abs(B).max(1), int(SR*0.008)); g = np.minimum(1.0, ceil/np.maximum(e, 1e-9)); g = uniform_filter1d(g, int(SR*0.004)); g = np.minimum(g, ceil/np.maximum(np.abs(B).max(1), 1e-9)); B *= g[:, None]
wavfile.write(sys.argv[1], SR, (B*32767).astype(np.int16)); print('peak before limiter %.3f; limiter touched %.2f%% of samples; written %.2f s' % (pk, 100*np.mean(g < 0.999), END))
