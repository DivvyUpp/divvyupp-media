"""v2 grader + the Short's cover image (YouTube thumbnail). usage: grader_vis.py <bank.json> <out.json> <split>"""
import json,os,sys,urllib.request
from concurrent.futures import ThreadPoolExecutor
from grader import RUBRIC,MODEL
EXTRA='\n- visual_hook 0-5: from the image, would the first frame alone make a scroller stop (a face mid-reaction, a person in a scene, a striking number) (5) vs a plain talking head or a text slide (0).'
def call(content):
  req=urllib.request.Request('https://api.openai.com/v1/responses',data=json.dumps({'model':MODEL,'input':[{'role':'user','content':content}]}).encode(),
      headers={'Authorization':'Bearer '+os.environ['OPENAI_API_KEY'],'Content-Type':'application/json'})
  r=json.load(urllib.request.urlopen(req,timeout=400))
  t=''.join(x.get('text','') for o in r.get('output',[]) for x in o.get('content',[]) or [] if x.get('type')=='output_text')
  return json.loads(t[t.index('{'):t.rindex('}')+1])
def grade(item):
  rubric,tmpl=RUBRIC['v2']
  text=f'''You are scrolling short money videos on your phone, distracted and skeptical; you are 25-40.
Here is one video: its cover image (attached), the text on screen at the start and every spoken word. Use the image as part of what you see.
On-screen at the start: """{item['title']}"""
Spoken: """{(item.get('transcript') or '(no speech)')[:3500]}"""

{rubric}{EXTRA}
Reply JSON only: {tmpl[:-1]},"visual_hook":0}}'''
  c=[{'type':'input_text','text':text},{'type':'input_image','image_url':f"https://i.ytimg.com/vi/{item['id']}/hqdefault.jpg"}]
  err=''
  for _ in range(3):
    try: return {**call(c),'id':item['id'],'rubric':'v2+thumb'}
    except Exception as e: err=str(e)
  return {'id':item['id'],'error':err}
if __name__=='__main__':
  bank,out,split=sys.argv[1:4]
  items=[i for i in json.load(open(bank)) if i.get('transcript') and i['split']==split]
  with ThreadPoolExecutor(12) as ex: res=list(ex.map(grade,items))
  json.dump(res,open(out,'w'),indent=1);print(len(res),'graded,',sum(1 for r in res if 'error' in r),'errors')
