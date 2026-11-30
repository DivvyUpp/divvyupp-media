"""Build the labelled Shorts bank: per channel, top/bottom/middle Shorts by views ÷ channel median, with transcripts.
usage: build_bank.py <shorts.csv> <out.json>   (needs youtube-transcript-api)"""
import csv,json,re,sys,random,statistics as st
from concurrent.futures import ThreadPoolExecutor
from youtube_transcript_api import YouTubeTranscriptApi as Y
src,out=sys.argv[1:3]
rows=[r for r in csv.DictReader(open(src)) if r['list']!='format_teacher' and r['published']<='2026-11-22' and float(r['channel_median'] or 0)>=300]
by={}
for r in rows: by.setdefault(r['account'],{})[r['url']]=r
pick=[]
for acct,d in by.items():
  v=sorted(d.values(),key=lambda r:float(r['multiple']))
  if len(v)<12: continue
  mid=len(v)//2
  for r,tier in [(x,'flop') for x in v[:5]]+[(x,'middle') for x in v[mid-2:mid+2]]+[(x,'breakout') for x in v[-5:]]:
    pick.append(dict(id=r['url'].rsplit('/',1)[-1],url=r['url'],channel=acct,title=r['title'],views=int(r['views']),
                     likes=int(r['likes'] or 0),comments=int(r['comments'] or 0),channel_median=float(r['channel_median']),
                     multiple=float(r['multiple']),tier=tier,published=r['published']))
api=Y()
def tr(p):
  try: p['transcript']=' '.join(s.text for s in api.fetch(p['id'],languages=['en','en-US']))
  except Exception as e: p['transcript']=None;p['err']=type(e).__name__
  return p
with ThreadPoolExecutor(6) as ex: pick=list(ex.map(tr,pick))
chans=sorted({p['channel'] for p in pick});random.Random(11).shuffle(chans)
test=set(chans[:len(chans)//3])
for p in pick: p['split']='test' if p['channel'] in test else 'dev'
json.dump(pick,open(out,'w'),indent=1)
ok=[p for p in pick if p['transcript']]
print(f"{len(pick)} picked, {len(ok)} with transcripts, {len(chans)} channels ({len(test)} held out)")
for t in ('breakout','middle','flop'): print(t, sum(1 for p in ok if p['tier']==t), 'median multiple', round(st.median(p['multiple'] for p in ok if p['tier']==t),2))
print('errors', {e:sum(1 for p in pick if p.get('err')==e) for e in {p.get('err') for p in pick if p.get('err')}})
