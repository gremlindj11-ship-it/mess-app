# Read-aloud recordings, step 2: renders each live story with Kokoro-82M (Apache-2.0), voice bf_emma (Sofia's pick, 15 Dec 2026),
# into one small MP3 per story plus cue times per line, in app/assets/voice/. Only new or reworded lines are rendered again (see patch).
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

def says(l): return key(l['s'])  # the words the voice is given; a cue keeps this name too when they differ from the line shown
def cue(l, a, z): return [l['k'], a, z] + ([says(l)] if l['s'] != l['t'] else [])
def fits(l, c): return c[0] == l['k'] and (c[3] if len(c) > 3 else c[0]) == says(l)

def slug(n): return re.sub(r'[^a-z0-9]+', '-', n.lower()).strip('-')[:60] or 'story'

def trim(a, th=0.004):
    idx = np.where(np.abs(a) > th)[0]
    if not len(idx): return a[:0]
    return a[max(0, idx[0] - int(.03 * SR)): idx[-1] + int(.06 * SR)]

# A few reworded lines in a long story: only those are rendered, and joined to the rest of the recording it already has. The MP3 is cut
# in the quiet between lines, frame by frame, so nothing is decoded and packed twice. Every file is mono, 24 kHz, 32 kbit/s:
# 576 samples and 96 bytes a frame. LAME puts sound 1105 samples late (its delay plus the decoder's), which players take off again.
F, FB, SIDE, LATE = 576, 96, 9, 1105

def encode(audio, reservoir=True):
    import soundfile as sf
    with tempfile.TemporaryDirectory() as d:
        w, m = os.path.join(d, 'a.wav'), os.path.join(d, 'a.mp3'); sf.write(w, audio, SR)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-ac', '1', '-ar', str(SR), '-c:a', 'libmp3lame', '-b:a', '32k', *([] if reservoir else ['-reservoir', '0']), m], check=True)
        return open(m, 'rb').read()

def frames(b):
    """(the header with its Info frame, the sound frames)"""
    i = 10 + ((b[6] << 21) | (b[7] << 14) | (b[8] << 7) | b[9]) if b[:3] == b'ID3' else 0
    i += FB * 2 if b[i + 2] == 0x84 else 0  # the Info frame is twice the size
    n = (len(b) - i) // FB; fr = [b[i + k * FB: i + (k + 1) * FB] for k in range(n)]
    if (len(b) - i) % FB or not n or any(x[0] != 0xff or x[1] != 0xf3 or x[2] & 0xfc != 0x44 for x in fr): raise ValueError('not the MP3 shape this can cut')
    return b[:i], fr

def hush(fr): return fr[:4] + bytes(SIDE) + fr[4 + SIDE:]  # silent, but the bytes a later frame may borrow stay in place

def cut(fr, a, z, lead=7, tail=4):
    """The frames of one line that sounds from a to z seconds, and where in them it starts (in samples)."""
    s, e = int((a * SR + LATE) // F), int((z * SR + LATE) // F) + 1
    k0 = max(0, s - lead); out = list(fr[k0:min(len(fr), e + tail)])
    for m in range(len(out)):  # a frame may borrow bytes from the ones before it: one that borrows from before the cut is made silent
        if out[m][4] > m * (FB - 4 - SIDE):
            if k0 and k0 + m >= s - 1: raise ValueError('no quiet place to cut')
            out[m] = hush(out[m])
    return out, a * SR + LATE - k0 * F

def patch(k, L, old, path):
    """The recording again with only its new lines rendered, or None when there is too little to keep."""
    had = {l['k']: c for l in L for c in old['c'] if fits(l, c)}; new = [l for l in L if l['k'] not in had]
    if len(new) > len(L) * .5: return None
    pad = np.zeros(int(.3 * SR), dtype=np.float32)
    try:
        src = frames(open(path, 'rb').read())[1]; quiet = src[0][:4] + bytes(FB - 4)
        out, cues = [], []
        for l in L:
            if l['k'] in had: fr, a, z = src, had[l['k']][1], had[l['k']][2]
            else:
                x, _ = k.create(l['s'], voice=VOICE, speed=1.0, lang='en-gb'); x = trim(np.asarray(x, dtype=np.float32))
                fr, a, z = frames(encode(np.concatenate([pad, x, pad]), False))[1], .3, .3 + len(x) / SR
            seg, at = cut(fr, a, z); t = (len(out) * F + at - LATE) / SR
            if cues:  # the same quiet between lines as a whole recording has
                more = max(0, round((cues[-1][2] + gap - t) * SR / F)); out += [quiet] * more; t += more * F / SR
            out += seg; cues.append(cue(l, round(max(0, t), 2), round(t + z - a, 2))); gap = GAP_H if l['h'] else GAP
        out += [quiet] * 12; n = len(out) * F - LATE
        for _ in range(6):  # a header that gives this length: from quiet of the same length
            head, same = frames(encode(np.zeros(n, dtype=np.float32)))
            if len(same) == len(out): return head + b''.join(out), cues, n / SR
            n += (len(out) - len(same)) * F
    except ValueError as e: print('  cannot join, so all of it is rendered:', e)
    return None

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
        h = key(VOICE + '\n' + '\n'.join(l['s'] for l in L))
        f = f'{slug(n)}-{h}.mp3'
        if old['s'].get(n, {}).get('f') == f and os.path.exists(os.path.join(ROOT, f)):
            out['s'][n] = old['s'][n]; continue
        had = old['s'].get(n, {}).get('c', []); it = iter(had)
        if had and all(any(fits(l, c) for c in it) for l in L) and os.path.exists(os.path.join(ROOT, old['s'][n]['f'])):
            out['s'][n] = old['s'][n]; continue  # lines were only taken away: the app plays line by line, so the recording still fits
        if drop or (only and n not in only):
            if n in old['s'] and not (drop and any(not any(fits(l, c) for c in old['s'][n]['c']) for l in L)): out['s'][n] = old['s'][n]
            elif n in old['s']: print(f'{n}: recording taken away')
            continue
        if not k:
            import soundfile as sf
            from kokoro_onnx import Kokoro
        k = k or Kokoro(os.path.join(model_dir, 'kokoro-v1.0.onnx'), os.path.join(model_dir, 'voices-v1.0.bin'))
        prev = old['s'].get(n); got = prev and os.path.exists(os.path.join(ROOT, prev['f'])) and patch(k, L, prev, os.path.join(ROOT, prev['f']))
        if got:
            open(os.path.join(ROOT, f), 'wb').write(got[0]); out['s'][n] = {'f': f, 'd': round(got[2], 1), 'c': got[1]}
            print(f'{n}: {len(L)} lines, new ones joined in', flush=True)
            json.dump(out | {'s': {**old['s'], **out['s']}}, open(mp, 'w'), separators=(',', ':')); continue
        parts, cues, t = [], [], 0.0
        for l in L:
            a, sr = k.create(l['s'], voice=VOICE, speed=1.0, lang='en-gb')
            a = trim(np.asarray(a, dtype=np.float32))
            d = len(a) / SR
            cues.append(cue(l, round(t, 2), round(t + d, 2)))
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
