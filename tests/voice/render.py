# Read-aloud recordings, step 2: renders each live story with Kokoro-82M (Apache-2.0), voice bf_emma (Sofia's pick, 15 Dec 2026),
# into one small MP3 per story plus cue times per line, in app/assets/voice/. Only stories with new or reworded lines are rendered again.
# Model files: kokoro-v1.0.onnx + voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx releases (model-files-v1.0).
# Run both steps with: sh tests/voice/refresh.sh. This one alone: python3 tests/voice/render.py /tmp/voice-lines.json <model dir> [story names]
# (pip install kokoro-onnx soundfile; needs ffmpeg), or --drop in place of the model dir to take out-of-date recordings away.
import json, os, re, subprocess, sys, tempfile
import numpy as np

VOICE, SR = 'bf_emma', 24000
GAP, GAP_H = 0.40, 0.70  # seconds of quiet after a line, after a heading
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'app', 'assets', 'voice')

def key(t):  # same as rdKey in app/js/readaloud.js: djb2 over UTF-16 code units, base 36
    h, b = 5381, t.encode('utf-16-le')
    for i in range(0, len(b), 2):
        h = ((h * 33) ^ (b[i] | (b[i + 1] << 8))) & 0xffffffff
    return np.base_repr(h, 36).lower()

def slug(n): return re.sub(r'[^a-z0-9]+', '-', n.lower()).strip('-')[:60] or 'story'

def trim(a, th=0.004):
    idx = np.where(np.abs(a) > th)[0]
    if not len(idx): return a[:0]
    return a[max(0, idx[0] - int(.03 * SR)): idx[-1] + int(.06 * SR)]

def main(lines_path, model_dir, *only):
    drop = model_dir == '--drop'
    lines = json.load(open(lines_path))
    os.makedirs(ROOT, exist_ok=True)
    mp = os.path.join(ROOT, 'voice.json')
    old = json.load(open(mp)) if os.path.exists(mp) else {'s': {}}
    out = {'v': VOICE, 'm': 'Kokoro-82M v1.0', 's': {}}
    k = None
    for n, L in lines.items():
        if not L: continue
        for l in L:
            if l['k'] != key(l['t']): sys.exit(f'key mismatch in {n}: {l["t"][:60]}')
        h = key(VOICE + '\n' + '\n'.join(l['t'] for l in L))
        f = f'{slug(n)}-{h}.mp3'
        if old['s'].get(n, {}).get('f') == f and os.path.exists(os.path.join(ROOT, f)):
            out['s'][n] = old['s'][n]; continue
        had = [c[0] for c in old['s'].get(n, {}).get('c', [])]; it = iter(had)
        if had and all(l['k'] in it for l in L) and os.path.exists(os.path.join(ROOT, old['s'][n]['f'])):
            out['s'][n] = old['s'][n]; continue  # lines were only taken away: the app plays line by line, so the recording still fits
        if drop or (only and n not in only):
            if n in old['s'] and not (drop and {l['k'] for l in L} - {c[0] for c in old['s'][n]['c']}): out['s'][n] = old['s'][n]
            elif n in old['s']: print(f'{n}: recording taken away')
            continue
        if not k:
            import soundfile as sf
            from kokoro_onnx import Kokoro
        k = k or Kokoro(os.path.join(model_dir, 'kokoro-v1.0.onnx'), os.path.join(model_dir, 'voices-v1.0.bin'))
        parts, cues, t = [], [], 0.0
        for l in L:
            a, sr = k.create(l['t'], voice=VOICE, speed=1.0, lang='en-gb')
            a = trim(np.asarray(a, dtype=np.float32))
            d = len(a) / SR
            cues.append([l['k'], round(t, 2), round(t + d, 2)])
            gap = np.zeros(int((GAP_H if l['h'] else GAP) * SR), dtype=np.float32)
            parts += [a, gap]; t += d + len(gap) / SR
        audio = np.concatenate(parts)
        with tempfile.NamedTemporaryFile(suffix='.wav') as w:
            sf.write(w.name, audio, SR)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w.name, '-ac', '1', '-ar', str(SR), '-c:a', 'libmp3lame', '-b:a', '32k', os.path.join(ROOT, f)], check=True)
        out['s'][n] = {'f': f, 'd': round(t, 1), 'c': cues}
        print(f'{n}: {len(L)} lines, {t/60:.1f} min', flush=True)
        json.dump(out | {'s': {**old['s'], **out['s']}}, open(mp, 'w'), separators=(',', ':'))  # saved as it goes, so a stop loses one story at most
    json.dump(out, open(mp, 'w'), separators=(',', ':'))
    keep = {v['f'] for v in out['s'].values()} | {'voice.json'}
    for x in os.listdir(ROOT):
        if x not in keep: os.remove(os.path.join(ROOT, x))

if __name__ == '__main__': main(*sys.argv[1:])
