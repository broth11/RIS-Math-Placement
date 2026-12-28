"""Kokoro narration for a skill animation. python narrate.py <script.json> <out dir> [voice ...]
script.json: {"beats": [{"at": animation time, "say": [[from, to, "text"], ...]}]}. Each piece of speech plays the animation from..to, then the picture holds until the piece is finished.
Needs next to MODEL: kokoro.onnx and voices.bin (kokoro-onnx v1.0 release files). Packages: onnxruntime, onnx, misaki[en] (Python 3.12), numpy, soundfile; ffmpeg.
Best results found in the research: high graded voices; whole scenes of about 100 to 200 phonemes per render, never single short phrases;
a slower base speed for each voice; math written out in words."""
import hashlib, json, os, re, subprocess, sys
import numpy as np, onnx, onnxruntime as ort, soundfile as sf
from misaki import en
MODEL = os.environ.get('KOKORO', 'kokoro')
SR, HOP = 24000, 600
VOICES = {  # name: (mix of Kokoro voices, British pronunciation, careful t sounds, speed that gives about 168 words a minute)
    'michael': ({'am_michael': 1}, 0, 0, 1), 'heart': ({'af_heart': 1}, 0, 0, .94)}
TEMPOS = [1]


def session():
    p = MODEL + '/kokoro-dur.onnx'
    if not os.path.exists(p):  # also return each phoneme's length, so that the scenes can follow the speech exactly
        m = onnx.load(MODEL + '/kokoro.onnx'); m.graph.output.append(onnx.helper.make_empty_tensor_value_info('/encoder/Clip_output_0')); onnx.save(m, p)
    o = ort.SessionOptions(); o.intra_op_num_threads = int(os.environ.get('THREADS', 4)); return ort.InferenceSession(p, o, providers=['CPUExecutionProvider'])


def level(y, w=int(.03 * SR)): return np.sqrt(np.convolve(y.astype(float) ** 2, np.ones(w) / w, 'same'))


def pieces(au, st):
    """Cuts one take into its lines. A cut goes to the quietest moment between two lines, never to the phoneme time, which is up to .4 s off: that leaves a bit of the next line before the pause, heard as a glitch.
    Each piece is trimmed to its sound and has a soft fade on both sides."""
    lv = level(au); on = np.nonzero(lv > .012)[0]; cut = [max(0, on[0] - int(.05 * SR))]
    for m in st[1:]:
        a, b = max(cut[-1] + SR // 4, m - int(.5 * SR)), min(len(au) - 1, m + int(.25 * SR)); q = a + np.nonzero(lv[a:b] <= lv[a:b].min() * 1.3 + 1e-4)[0]; cut.append(int(q[np.argmin(abs(q - m))]))
    cut.append(min(len(au), on[-1] + int(.12 * SR))); out = []
    for lo, hi in zip(cut, cut[1:]):
        q = np.nonzero(level(au[lo:hi]) > .008)[0]; x = au[lo + max(0, int(q[0]) - int(.06 * SR)):min(hi, lo + int(q[-1]) + int(.09 * SR))].astype(float)
        f = int(.02 * SR); x[:f] *= np.sin(np.linspace(0, np.pi / 2, f)) ** 2; f = int(.05 * SR); x[-f:] *= np.cos(np.linspace(0, np.pi / 2, f)) ** 2; out.append(x)
    return out


def main(script, out, names):
    from kokoro_onnx.config import DEFAULT_VOCAB as vocab
    S, V, run = json.load(open(script)), np.load(MODEL + '/voices.bin'), session()
    if 'scenes' in S: S['beats'] = [{'say': [[l['from'], l['to'], l['say']] for l in x['lines']]} for x in S['scenes']]   # the site repository's scripts/ format
    for name in names or VOICES:
        mix, gb, careful, base = VOICES[name]; style = sum(V[k] * w for k, w in mix.items()); g2p = en.G2P(trf=False, british=bool(gb), fallback=None)
        def ph(text):
            p = g2p(re.sub(r'\bA(?= (?:given|and B|or B)\b)', '[A](/ˈA/)', re.sub(r'\*([^*]+)\*', r'[\1](+1)', text)))[0];   # *word* is stressed
            assert '❓' not in p, (text, p)
            return p.replace('T', 't') if careful else p  # no soft American d sound in "negative", "quantity"
        beats = [[(a, b, t, ph(t)) for a, b, t in x['say']] for x in S['beats']]
        def speak(parts, speed):
            text, starts = '', []
            for *_, p in parts: starts.append(len(text)); text += p + ' '
            text = text.strip(); bad = [c for c in text if c not in vocab]; assert not bad, bad
            key = hashlib.sha1(repr((text, round(speed, 3), name)).encode()).hexdigest()[:16]; hit = f'{MODEL}/cache/{key}.npz'   # a scene that did not change is not recorded again
            if os.path.exists(hit): z = np.load(hit); au, d = z['au'], z['d']
            else:
                au, d = run.run(None, {'tokens': np.array([[0, *[vocab[c] for c in text], 0]]), 'style': style[len(text) - 1].astype(np.float32), 'speed': np.array([speed], np.float32)}); os.makedirs(MODEL + '/cache', exist_ok=True); np.savez(hit, au=au, d=d)
            t = np.concatenate([[0], np.cumsum(d.ravel())]) * HOP; au = au.ravel()
            return au, [int(t[1 + i]) for i in starts], int(t[-2]), len(text)
        words = sum(len(t.split()) for b in beats for *_, t, _ in b)
        for tempo in TEMPOS:
            pcm, cues, now = [], [], 0
            def add(x):
                nonlocal now; pcm.append(x); now += len(x)
            add(np.zeros(int(.5 * SR), np.float32))
            for n, b in enumerate(beats):
                au, st, end, size = speak(b, base * tempo); X = pieces(au, st)
                for i, (a, z, text, _) in enumerate(b):
                    x = X[i]
                    cues.append([round(now / SR, 3), a, z, n, text]); s0 = now; add(x)
                    stop = text[-1] in '.?'; rest = (.55 if i + 1 == len(b) else .22 if stop else 0) / tempo   # time to look before the next idea
                    need = (z - a) / tempo + .1 - ((now - s0) / SR + rest)
                    add(np.zeros(int((rest + (max(0, need) if stop else 0)) * SR), np.float32))
            add(np.zeros(int(.6 * SR), np.float32))
            y = np.concatenate(pcm); stem = f'{out}/{name}-{int(tempo * 100)}'; sf.write(stem + '.wav', y, SR)
            # one gain for the whole recording: loudnorm changes the level after every pause
            loud = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-i', stem + '.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', stem + '.wav', '-af', f'volume={-18 - loud:.2f}dB,alimiter=limit=0.8:level=false', '-ar', '24000', '-ac', '1', '-b:a', '64k', stem + '.mp3'], check=True)
            json.dump({'length': round(len(y) / SR, 3), 'speed': round(base * tempo, 3), 'cues': [c[:4] for c in cues]}, open(stem + '.json', 'w'))
            print(stem.split('/')[-1], f'{len(y) / SR:.1f}s speed {base:.2f} words {words}', flush=True)


if __name__ == '__main__': main(sys.argv[1], sys.argv[2], sys.argv[3:])
