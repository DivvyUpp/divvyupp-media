"""usage: judge.py hooks <hooks.json> <out.json>
          judge.py gate <2|3> <content.txt> <out.json> [stills_dir]"""
import json, sys, re, base64, glob, os, urllib.request
from concurrent.futures import ThreadPoolExecutor
REPO = '/home/user/divvyupp-media'
MODEL = 'gpt-6.2-sol'
PERSONAS = {
 'couple': 'a two-income couple (late 30s, US) who earn well together and still argue about where the money went',
 'high': 'a high earner (early 40s, US, $180K) who "should have more saved" at their income and age',
 'single': 'a single-income family (US) with one good salary that does not leave much saved',
 'parent': 'a parent (US, two kids) juggling childcare and household bills',
 'early': 'an early-career professional (late 20s, US) earning more than $100K within a few years of starting',
}
def call(content):
    body = {'model': MODEL, 'input': [{'role': 'user', 'content': content}]}
    req = urllib.request.Request('https://api.openai.com/v1/responses', data=json.dumps(body).encode(),
        headers={'Authorization': 'Bearer sk-dummy', 'Content-Type': 'application/json'})
    r = json.load(urllib.request.urlopen(req, timeout=500))
    t = ''.join(x.get('text', '') for o in r.get('output', []) for x in o.get('content', []) or [] if x.get('type') == 'output_text')
    return json.loads(t[t.index('{'): t.rindex('}') + 1])
def sections():
    v = open(f'{REPO}/VIEWER-FIRST.md').read()
    parts = re.split(r'\n(?=## )', v)
    keep = [p for p in parts if p.startswith(('## The Stranger Test', '## The experience spine', '## Scorecard', '## Non-negotiable', '## Rules for the independent'))]
    return '\n\n'.join(keep)
def hooks(path, out):
    lines = json.load(open(path))
    txt = '\n'.join(f'{i+1}. {l}' for i, l in enumerate(lines))
    def one(k):
        p = (f'You are {PERSONAS[k]}, scrolling Instagram Reels. Each line below is the first line of a Reel, said aloud and shown big on screen in the '
             'first 2 seconds. For each, decide honestly STOP or SCROLL, and the question it raises in your head (or "none"). Then for the lines you stopped on: '
             'what is this about at 2 s, and who would you send it to (a specific person or "nobody").\n\n' + txt +
             '\n\nAnswer JSON only: {"lines":[{"n":1,"verdict":"STOP|SCROLL","question":"","about_at_2s":"","send_to":""}]}')
        return k, call(p)
    with ThreadPoolExecutor(2) as ex: res = dict(ex.map(one, ['high', 'parent']))
    json.dump(res, open(out, 'w'), indent=1)
    for k, r in res.items():
        print(k, ' '.join(f"{l['n']}:{l['verdict'][0]}" for l in r['lines']))
def gate(g, cpath, out, sdir=None):
    content = open(cpath).read()
    imgs = sorted(glob.glob(os.path.join(sdir, '*.png'))) + sorted(glob.glob(os.path.join(sdir, '*.jpg'))) if sdir else []
    schema = ('{"understood_at_2s":"","changed_by_5s":"","scroll_away_second":"","question_waiting_on":"","payoff_answered":"","unexplained_premises":"",'
      '"spine":{"commit":"","tension":"","reveal":"","mirror":""},"scores":{"audience_relevance":{"pts":0,"evidence":""},"scroll_stopping":{"pts":0,"evidence":""},'
      '"retention":{"pts":0,"evidence":""},"payoff":{"pts":0,"evidence":""},"saveability":{"pts":0,"evidence":""},"shareability":{"pts":0,"evidence":""},'
      '"originality":{"pts":0,"evidence":""},"visual_experience":{"pts":0,"evidence":""}},"dm":{"to":"","message":""},"end_emotion":"","sender_look":""}')
    def one(k):
        txt = (f'You are {PERSONAS[k]}. ' + 'You are a skeptical, distracted stranger scrolling Instagram. You owe this video nothing. Do not reward effort, '
          'technical polish, research or the intended message; judge only what you actually experience.\n\nThe rules you judge by:\n' + sections() +
          f'\n\nThe Reel (Gate {g}). ' + ('You get the script with timings and still frames at each beat.' if g == '2' else
          'You get still frames at every beat (with their second in the file name order), the spoken words with timings, the caption and the cover.') +
          '\n\n' + content + '\n\nScore every scorecard line 0-5 with one sentence of evidence (exact line or second). Answer JSON only, this shape:\n' + schema)
        c = [{'type': 'input_text', 'text': txt}]
        for p in imgs:
            c.append({'type': 'input_text', 'text': 'Still: ' + os.path.basename(p)})
            c.append({'type': 'input_image', 'image_url': 'data:image/' + ('png' if p.endswith('png') else 'jpeg') + ';base64,' + base64.b64encode(open(p, 'rb').read()).decode()})
        return k, call(c)
    with ThreadPoolExecutor(5) as ex: res = dict(ex.map(one, PERSONAS))
    W = {'audience_relevance': 15, 'scroll_stopping': 15, 'retention': 15, 'payoff': 20, 'saveability': 10, 'shareability': 15, 'originality': 5, 'visual_experience': 5}
    tot = {}
    for k, r in res.items():
        s = r['scores']; tot[k] = round(sum(W[d] * s[d]['pts'] / 5 for d in W), 1); r['total'] = tot[k]
        print(k, tot[k], {d: s[d]['pts'] for d in W}, '| DM:', r['dm'])
    vals = sorted(tot.values()); print('MEDIAN', vals[2])
    json.dump(res, open(out, 'w'), indent=1)
if sys.argv[1] == 'hooks': hooks(sys.argv[2], sys.argv[3])
else: gate(sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5] if len(sys.argv) > 5 else None)
