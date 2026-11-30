# Multi-voice dialogue track for Remotion Reels (The Money Line and other call-in/story formats).
# usage: python mix_dialogue.py <spec.json> <out_id>   (run from the repo root)
# writes remotion/public/<id>.wav (voices + ducked music bed), remotion/public/<id>_<who>.wav (that speaker only,
# no music, same length: for lip-sync) and remotion/src/words_<id>.json ([{w, s, e, who, line}]).
# spec: {"voices": {who: voice_id}, "model": "eleven_v3", "speed": {who: x}, "gap": 0.22, "lines": [{who, text, gap?}]}
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_scene_reel import speak, SR
from music_upbeat import upbeat_bed

spec = json.load(open(sys.argv[1])); oid = sys.argv[2]
tmp = f"pipeline/.cache/tmp_{oid}"; os.makedirs(tmp, exist_ok=True)
LEAD = 0.15

def trim(a, words, thr=0.02):
    """Cut silence before the first and after the last word (keep 40 ms), shift word times."""
    env = np.abs(a); idx = np.where(env > thr * env.max())[0]
    if not len(idx): return a, words
    s = max(0, min(int(words[0][1] * SR), idx[0]) - int(0.04 * SR)); e = min(len(a), idx[-1] + int(0.06 * SR))
    return a[s:e], [(w, x - s / SR, y - s / SR) for w, x, y in words]

def stretch(a, words, sp, j):
    if sp == 1.0: return a, words
    pi, po = os.path.join(tmp, f"l{j}.wav"), os.path.join(tmp, f"l{j}x.wav"); sf.write(pi, a, SR)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", pi, "-filter:a", f"atempo={sp}", po], check=True)
    b, _ = sf.read(po); return b, [(w, x / sp, y / sp) for w, x, y in words]

clips, t = [], LEAD
for j, ln in enumerate(spec["lines"]):
    a, words = speak(spec["voices"][ln["who"]], spec.get("model", "eleven_v3"), ln["text"], ln.get("settings"))
    a, words = trim(a, words)
    a, words = stretch(a, words, spec.get("speed", {}).get(ln["who"], 1.0), j)
    clips.append((ln["who"], t, a, words, j)); t += len(a) / SR + ln.get("gap", spec.get("gap", 0.22))
total = t + 1.4
n = int(total * SR)
whos = sorted(spec["voices"])
tracks = {w: np.zeros(n) for w in whos}
out_words = []
for who, t0, a, words, j in clips:
    i = int(t0 * SR); tracks[who][i:i + len(a)] += a[:n - i]
    out_words += [{"w": w, "s": round(t0 + x, 3), "e": round(t0 + y, 3), "who": who, "line": j} for w, x, y in words]
v = sum(tracks.values()); peak = np.abs(v).max() or 1; g = 0.89 / peak
v *= g
for w in whos:
    sf.write(f"remotion/public/{oid}_{w}.wav", np.clip(tracks[w] * g, -1, 1), SR)
bed = upbeat_bed(n / SR, SR); bed = np.pad(bed, (0, max(0, n - len(bed))))[:n]
wl = int(0.25 * SR); loud = np.convolve(np.abs(v), np.ones(wl) / wl, "same"); act = np.clip(loud / 0.03, 0, 1)
sm = int(0.4 * SR); act = np.convolve(act, np.ones(sm) / sm, "same")
mix = v + bed * 1.2 * (1 - 0.6 * act); mix = mix / max(1.0, np.abs(mix).max() / 0.98)
fade = int(1.0 * SR); mix[-fade:] *= np.linspace(1, 0, fade)
sf.write(f"remotion/public/{oid}.wav", mix, SR)
json.dump(out_words, open(f"remotion/src/words_{oid}.json", "w"))
print("total", round(total, 2))
for who, t0, a, words, j in clips:
    print(f"{j:2} {who:7} {t0:6.2f}-{t0 + len(a) / SR:6.2f}  " + " ".join(f"{k}:{w}" for k, (w, x, y) in enumerate(words)))
