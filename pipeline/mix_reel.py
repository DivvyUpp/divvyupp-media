# House Remotion Reel voice track (from mix_v4.py): ElevenLabs take -> real-silence pause floors -> ducked music bed
# usage: python mix_reel.py <spec.json> <out_id>   (run from the repo root) -> remotion/public/<id>.wav + remotion/src/words_<id>.json
import json, sys, os
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make_diagram_reel as D
from music_upbeat import upbeat_bed
spec = json.load(open(sys.argv[1])); oid = sys.argv[2]
END_P, COMMA_P = 0.34, 0.16
spec["max_gap"] = max(spec.get("max_gap", 0.3), 0.4)
tmp = f"pipeline/.cache/tmp_{oid}"; os.makedirs(tmp, exist_ok=True)
audio, words, counts = D.take(spec, tmp)
SR = D.SR; L = D.LEAD
hop = int(0.01 * SR); env = np.sqrt(np.array([np.mean(audio[i:i + hop] ** 2) for i in range(0, len(audio) - hop, hop)]) + 1e-12)
quiet = env < 0.06 * np.percentile(env, 95)
def silence_before(t):
    k = int(t / 0.01) - 1; n = 0
    while k >= 0 and quiet[k]: n += 1; k -= 1
    return n * 0.01
ins = []
for (w0, a0, e0), (w1, a1, e1) in zip(words, words[1:]):
    need = END_P if w0[-1] in ".?!" else COMMA_P if w0[-1] in ",:;" else 0
    if not need: continue
    real = silence_before(a1 - L)
    if real < need: ins.append((a1 - L - real / 2, need - real))
pieces, prev = [], 0
for t, d in ins:
    i = int(t * SR); pieces += [audio[prev:i], np.zeros(int(d * SR))]; prev = i
pieces.append(audio[prev:]); audio = np.concatenate(pieces)
words = [(w, a + sum(d for t, d in ins if t + L < a), b + sum(d for t, d in ins if t + L < a)) for w, a, b in words]
total = words[-1][2] + 1.6
n = int(total * SR); v = np.zeros(n); a0 = int(L * SR); v[a0:a0 + len(audio)] += audio[:n - a0]; v *= 0.89 / (np.abs(v).max() or 1)
bed = upbeat_bed(len(v) / SR, SR); bed = np.pad(bed, (0, max(0, len(v) - len(bed))))[:len(v)]
wl = int(0.25 * SR); loud = np.convolve(np.abs(v), np.ones(wl) / wl, "same"); act = np.clip(loud / 0.03, 0, 1)
sm = int(0.4 * SR); act = np.convolve(act, np.ones(sm) / sm, "same")
mix = v + bed * 1.6 * (1 - 0.5 * act); mix = mix / max(1.0, np.abs(mix).max() / 0.98)
fade = int(1.0 * SR); mix[-fade:] *= np.linspace(1, 0, fade)
sf.write(f"remotion/public/{oid}.wav", mix, SR)
json.dump([{"w": w, "s": round(a, 3), "e": round(b, 3)} for w, a, b in words], open(f"remotion/src/words_{oid}.json", "w"))
print("total", round(total, 1), "padded", len(ins))
for i, (w, a, b) in enumerate(words): print(i, w, round(a, 2), end=" | ")
print()
