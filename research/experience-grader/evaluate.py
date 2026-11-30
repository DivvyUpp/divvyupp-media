"""Within-channel test: for every (breakout, flop) pair from the SAME channel, does the score rank the breakout higher?
usage: evaluate.py <bank.json> <scores.json> [split]"""
import json,sys,itertools,re
bank={b['id']:b for b in json.load(open(sys.argv[1]))};S={s['id']:s for s in json.load(open(sys.argv[2])) if 'error' not in s}
split=sys.argv[3] if len(sys.argv)>3 else None
items=[bank[i] for i in S if split is None or bank[i]['split']==split]
def num(v):
  if isinstance(v,bool): return float(v)
  try: return float(v)
  except: return 0.0
feats={k:(lambda s,k=k:num(s.get(k))) for k in ['hook_scene','open_question','reveal','mirror','conflict','payoff','sender_look','p_send','story','turn','reaction','stakes','instruction','tell_someone'] if any(k in s for s in S.values())}
feats['minus_instruction']=lambda s:-num(s.get('instruction'))
feats['not_you_callout']=lambda s:0.0 if s.get('you_callout') in (True,'true','True') else 1.0
feats['dm_named']=lambda s:0.0 if str((s.get('dm') if isinstance(s.get('dm'),dict) else {}).get('to','nobody')).strip().lower() in ('nobody','','none') else 1.0
pl=re.compile(r'\b(she|he|her|his|husband|wife|partner|mom|dad|boyfriend|girlfriend|couple)\b',re.I)
def pairs():
  for ch in {i['channel'] for i in items}:
    b=[i for i in items if i['channel']==ch and i['tier']=='breakout'];f=[i for i in items if i['channel']==ch and i['tier']=='flop']
    yield from itertools.product(b,f)
P=list(pairs())
def acc(fn):
  w=sum((fn(a)>fn(b))+0.5*(fn(a)==fn(b)) for a,b in P);return w/len(P)
res={}
for k,f in feats.items(): res[k]=acc(lambda i,f=f:f(S[i['id']]))
res['RULE title names a person']=acc(lambda i:1.0 if pl.search(i['title']) else 0.0)
res['RULE likes per view']=acc(lambda i:i['likes']/max(1,i['views']))
print(f'{len(items)} videos, {len(P)} same-channel breakout-vs-flop pairs ({split or "all"}); 0.50 = chance')
for k,v in sorted(res.items(),key=lambda x:-x[1]): print(f'  {k:28} {v:.2f}')
