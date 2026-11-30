"""Back-test hook-judging questions on labelled Shorts titles (views / channel median). usage: titles_test.py"""
import csv,json,os,random,re,math,statistics as st,urllib.request
from concurrent.futures import ThreadPoolExecutor
SRC='research/shorts-2026-11-29.csv'
rows=[r for r in csv.DictReader(open(SRC)) if float(r['channel_median'] or 0)>=500 and r['title'].strip()]
seen=set();R=[]
for r in rows:
  k=r['url']
  if k in seen: continue
  seen.add(k);R.append({'t':re.sub(r'\s*#\S+','',r['title']).strip()[:160],'m':float(r['multiple']),'acct':r['account']})
random.Random(7).shuffle(R)
Q={
'old':'Score 0-5: how strongly would this opening stop a distracted, skeptical stranger scrolling short videos?',
'exp':('Answer three things, each 0-5. scene: in the first 2 seconds, is this ONE specific person or couple in a money moment that a '
       'viewer might be living right now (5), or a topic, list, tip, statistic or a question aimed at "you" (0)? send: would a typical '
       '25-40 year old send this to one specific person in their life (partner, sibling, friend) because it is about THEM or US? '
       'look: does sending it make the sender look funny, caring or in-the-know (5), or does it expose or blame them or the recipient (0)?'),
}
def call(qk,batch):
  txt=(f"Below are {len(batch)} opening lines of short money videos (as titles). {Q[qk]}\nReply JSON only: "+
       ('{"scores":[{"i":1,"s":0}, ...]}' if qk=='old' else '{"scores":[{"i":1,"scene":0,"send":0,"look":0}, ...]}')+
       '\n\n'+'\n'.join(f'{i+1}. {b["t"]}' for i,b in enumerate(batch)))
  req=urllib.request.Request('https://api.openai.com/v1/responses',data=json.dumps({'model':'gpt-6.2-sol','input':txt}).encode(),
    headers={'Authorization':'Bearer '+os.environ['OPENAI_API_KEY'],'Content-Type':'application/json'})
  r=json.load(urllib.request.urlopen(req,timeout=400));t=''.join(x.get('text','') for o in r['output'] for x in o.get('content',[]) or [] if x.get('type')=='output_text')
  return json.loads(t[t.index('{'):t.rindex('}')+1])['scores']
B=[R[i:i+30] for i in range(0,len(R),30)]
out={}
for qk in Q:
  with ThreadPoolExecutor(12) as ex: res=list(ex.map(lambda b:call(qk,b),B))
  for b,sc in zip(B,res):
    for s in sc:
      i=int(s['i'])-1
      if 0<=i<len(b): b[i][qk]=s.get('s') if qk=='old' else (s['scene'],s['send'],s['look'])
def auc(xs,ys):
  pos=[x for x,y in zip(xs,ys) if y];neg=[x for x,y in zip(xs,ys) if not y]
  return sum((p>n)+0.5*(p==n) for p in pos for n in neg)/(len(pos)*len(neg))
D=[r for r in R if 'old' in r and 'exp' in r]
y=[r['m']>=3 for r in D]
print(f'n={len(D)}  breakouts (3x+ channel median)={sum(y)}  base rate {sum(y)/len(D):.0%}')
feats={'old: stops the scroll':[r['old'] for r in D],'exp: scene':[r['exp'][0] for r in D],'exp: send':[r['exp'][1] for r in D],
       'exp: look':[r['exp'][2] for r in D],'exp: mean of 3':[sum(r['exp'])/3 for r in D]}
for k,v in feats.items():
  hi=[yy for vv,yy in zip(v,y) if vv>=4];print(f'{k:24} AUC {auc(v,y):.2f}   breakout rate when score>=4: {sum(hi)/max(1,len(hi)):.0%} (n={len(hi)})')
json.dump(D,open('titles_scored.json','w'),indent=0)
