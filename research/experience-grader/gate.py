"""Gates 2 and 3: pass/fail from the experience grader (Srini, 2026-11-30: "use the new grading model, not the old one").

usage:
  python3 research/experience-grader/gate.py script <opening_text> <words_file> [--out f.json]
  python3 research/experience-grader/gate.py render <opening_text> <words_file> <cover.jpg> [--out f.json]
  python3 research/experience-grader/gate.py ping      # pre-flight: one tiny call, exits 1 if the model can't be reached

<opening_text> is what is on screen at second 0; <words_file> holds every spoken word. Each gate runs the locked
rubric v2 twice (two independent reads) and averages. Bars come from the 333-Short labelled bank (README, "Gate
bars"): at these bars about 45% of breakouts pass and about 18% of flops do.
Exit code: 0 pass, 2 borderline (Srini's call), 3 fail, 1 error.
"""
import base64, json, os, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from grader import RUBRIC, MODEL  # noqa: E402
from score import experience_score, num  # noqa: E402

BARS = {  # stage: (pass at or above, borderline at or above)
    'script': (40, 33),   # experience score
    'render': (50, 43),   # combined = experience score + 4 x visual_hook
}
VIS = ('\n- visual_hook 0-5: from the image, would the first frame alone make a scroller stop (a face mid-reaction, a '
       'person in a scene, a striking number) (5) vs a plain talking head or a text slide (0).')


def _call(content):
    key = os.environ.get('OPENAI_API_KEY') or 'sk-proxy'  # cloud sessions inject auth at the egress proxy
    req = urllib.request.Request('https://api.openai.com/v1/responses',
                                 data=json.dumps({'model': MODEL, 'input': content}).encode(),
                                 headers={'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json'})
    r = json.load(urllib.request.urlopen(req, timeout=400))
    t = ''.join(x.get('text', '') for o in r.get('output', []) for x in o.get('content', []) or []
                if x.get('type') == 'output_text')
    return json.loads(t[t.index('{'): t.rindex('}') + 1])


def _prompt(opening, words, with_image):
    rubric, tmpl = RUBRIC['v2']
    see = 'its cover image (attached), the text on screen at the start and every spoken word. Use the image as part of what you see.' \
        if with_image else 'the text on screen at the start and every spoken word.'
    extra, tail = (VIS, tmpl[:-1] + ',"visual_hook":0}') if with_image else ('', tmpl)
    return f'''You are scrolling short money videos on your phone, distracted and skeptical; you are 25-40.
Here is one video: {see}
On-screen at the start: """{opening}"""
Spoken: """{words[:3500]}"""

{rubric}{extra}
Reply JSON only: {tail}'''


def _one(opening, words, cover):
    text = _prompt(opening, words, bool(cover))
    if cover:
        img = 'data:image/jpeg;base64,' + base64.b64encode(open(cover, 'rb').read()).decode()
        content = [{'role': 'user', 'content': [{'type': 'input_text', 'text': text},
                                                {'type': 'input_image', 'image_url': img}]}]
    else:
        content = text
    err = ''
    for _ in range(3):
        try:
            return _call(content)
        except Exception as e:  # retried; reported if all three fail
            err = str(e)
    raise RuntimeError(err)


def gate(stage, opening, words, cover=None, runs=2):
    with ThreadPoolExecutor(runs) as ex:
        reads = list(ex.map(lambda _: _one(opening, words, cover), range(runs)))
    exp = [experience_score(g) for g in reads]
    score = sum(exp) / runs
    out = {'stage': stage, 'model': MODEL, 'rubric': 'v2', 'experience_score': round(score, 1), 'reads': reads}
    if stage == 'render':
        vh = sum(num(g.get('visual_hook')) for g in reads) / runs
        out['visual_hook'] = round(vh, 1)
        score = score + 4 * vh
        out['combined'] = round(score, 1)
    bar, border = BARS[stage]
    out.update(bar=bar, borderline_from=border,
               verdict='pass' if score >= bar else 'borderline' if score >= border else 'fail',
               dm=[g.get('dm') for g in reads],
               weakest=sorted(['story', 'turn', 'reaction', 'stakes', 'conflict', 'tell_someone'],
                              key=lambda k: sum(num(g.get(k)) for g in reads))[:3],
               instruction=sum(num(g.get('instruction')) for g in reads) / runs)
    return out


if __name__ == '__main__':
    a = sys.argv[1:]
    outf = None
    if '--out' in a:
        i = a.index('--out'); outf = a[i + 1]; del a[i:i + 2]
    try:
        if a and a[0] == 'ping':
            print(json.dumps(_call('Reply with the JSON {"ok":true}'))); sys.exit(0)
        stage = a[0]
        opening, words = a[1], open(a[2]).read()
        cover = a[3] if stage == 'render' else None
        res = gate(stage, opening, words, cover)
    except Exception as e:
        print(json.dumps({'error': str(e)})); sys.exit(1)
    s = json.dumps(res, indent=1, ensure_ascii=False)
    if outf:
        open(outf, 'w').write(s)
    print(json.dumps({k: res[k] for k in res if k != 'reads'}, ensure_ascii=False))
    sys.exit({'pass': 0, 'borderline': 2, 'fail': 3}[res['verdict']])
