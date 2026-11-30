"""Shareable-experience grader. Scores one Reel/Short from what a viewer gets: the on-screen hook (title) and the
spoken words. usage: grader.py <bank.json> <out.json> [rubric_version] [split]"""
import json, os, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor

MODEL = os.environ.get('GATE_MODEL', 'gpt-6.2-sol')
HEAD = 'Experience it as a viewer, then answer each item from what is actually said or shown (not what is intended):\n'
RUBRIC = {
 'v1': (HEAD + '''- hook_scene 0-5: the first sentence puts ONE specific person or couple in a specific money moment (5), vs a topic, tip, list, statistic or a question to "you" (0).
- you_callout true/false: it opens by addressing "you" ("If you...", "Stop...", "You need...", "Are you...").
- open_question 0-5: by the 3rd second there is a specific unanswered question the viewer wants answered.
- reveal 0-5: the answer arrives as a surprising turn the viewer did not predict.
- mirror 0-5: a viewer would think "that's me" or "that's my partner/friend".
- conflict 0-5: two people (or a person and a host) disagree, judge or react to each other.
- payoff 0-5: the viewer leaves with something specific they can do or say.
- end_emotion one word: how the viewer feels in the last seconds.
- dm: the exact message a viewer would send with it, and to whom, or "nobody".
- sender_look 0-5: sending it makes the sender look funny, caring or in-the-know (5) vs exposed, preachy or blaming (0).
- p_send 0-100: of 1,000 people who watch it, how many send it to someone (as a relative score; your best guess).''',
  '{"hook_scene":0,"you_callout":false,"open_question":0,"reveal":0,"mirror":0,"conflict":0,"payoff":0,"end_emotion":"","dm":{"to":"","message":""},"sender_look":0,"p_send":0}'),
 'v2': (HEAD + '''- story 0-5: something HAPPENS to a specific person over the video (a story, a call, a confrontation, a reaction) (5), vs an explanation, list or advice (0).
- turn 0-5: there is a moment where what you expected flips (a twist, a punchline, a number you did not see coming, a verdict). 5 = you would not have guessed it.
- reaction 0-5: someone in the video visibly or audibly reacts (laughs, gasps, gets angry, judges, is judged).
- stakes 0-5: a real person stands to lose or win something specific (money, a relationship, pride) right now.
- instruction 0-5: how much of the video is the speaker telling the viewer what to do (5 = almost all of it).
- conflict 0-5: two people (or a person and a host) disagree, judge or react to each other.
- you_callout true/false: it opens by addressing "you".
- tell_someone 0-5: after watching, how strong is the urge to show or retell it to a specific person ("you have to see this").
- sender_look 0-5: sending it makes the sender look funny, caring or in-the-know (5) vs exposed, preachy or blaming (0).
- dm: the exact message a viewer would send with it, and to whom, or "nobody".''',
  '{"story":0,"turn":0,"reaction":0,"stakes":0,"instruction":0,"conflict":0,"you_callout":false,"tell_someone":0,"sender_look":0,"dm":{"to":"","message":""}}'),
}


def call(text):
    req = urllib.request.Request('https://api.openai.com/v1/responses', data=json.dumps({'model': MODEL, 'input': text}).encode(),
                                 headers={'Authorization': 'Bearer ' + os.environ['OPENAI_API_KEY'], 'Content-Type': 'application/json'})
    r = json.load(urllib.request.urlopen(req, timeout=400))
    t = ''.join(x.get('text', '') for o in r.get('output', []) for x in o.get('content', []) or [] if x.get('type') == 'output_text')
    return json.loads(t[t.index('{'): t.rindex('}') + 1])


def grade(item, ver='v2'):
    rubric, tmpl = RUBRIC[ver]
    text = f'''You are scrolling short money videos on your phone, distracted and skeptical; you are 25-40.
Here is one video: the text on screen at the start and every spoken word.
On-screen at the start: """{item['title']}"""
Spoken: """{(item.get('transcript') or '(no speech)')[:3500]}"""

{rubric}
Reply JSON only: {tmpl}'''
    err = ''
    for _ in range(3):
        try:
            return {**call(text), 'id': item['id'], 'rubric': ver}
        except Exception as e:
            err = str(e)
    return {'id': item['id'], 'error': err}


if __name__ == '__main__':
    bank, out = sys.argv[1:3]
    ver = sys.argv[3] if len(sys.argv) > 3 else 'v2'
    split = sys.argv[4] if len(sys.argv) > 4 else None
    items = [i for i in json.load(open(bank)) if i.get('transcript') and (split is None or i.get('split') == split)]
    with ThreadPoolExecutor(12) as ex:
        res = list(ex.map(lambda i: grade(i, ver), items))
    json.dump(res, open(out, 'w'), indent=1)
    print(len(res), 'graded,', sum(1 for r in res if 'error' in r), 'errors')
