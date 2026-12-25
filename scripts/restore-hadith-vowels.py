"""Adds vowel marks to the hadith Arabic, only to work out its pronunciation.

HadeethEnc's Arabic is shown exactly as published, but most of it is printed
without vowels. The same words appear fully vowelled in the classical books
(public-domain Arabic editions), so each word is looked up there together with
its neighbours. Words that stay uncertain are left out of the pronunciation.

  python3 scripts/restore-hadith-vowels.py <dir with collections/*/ar/*/*.json> <out.json>

Then: node --experimental-strip-types scripts/build-hadith-sounds.ts <out.json>
"""
import collections, glob, json, re, sys
M='\u0610-\u061a\u064b-\u065f\u0670\u0640\u200c\u200f\u200e'
strip=lambda s:re.sub('['+M+']','',s)
def bare(w):
  w=strip(w); return w.replace('ٱ','ا')
key=lambda w:re.sub('[إأآ]','ا',bare(w)).replace('ى','ي')
WORD=re.compile('[\u0621-\u065f\u0670\u0671\u0640]+')
def marked(w):  # enough marks to read
  L=[c for c in w if re.match('[\u0621-\u064a\u0671]',c)]
  if re.fullmatch('[وفبتكأ]?ا?لله',strip(w).replace('ٱ','ا')): return w[-1]!='ه'
  return bool(re.search('[\u064b-\u0652]',w))
def complete(w):
  # every consonant but the last carries a mark; long vowels need none
  L=[]
  for c in w:
    if re.match('[\u0621-\u064a\u0671]',c): L.append([c,''])
    elif L: L[-1][1]+=c
  if not marked(w): return False
  for i,(c,m) in enumerate(L[:-1]):
    if m or c in 'اىآٱ' : continue
    if c in 'وي' and i and re.search('[\u064f\u0650]',L[i-1][1]): continue
    if c=='ل' and '\u0651' in L[i+1][1]: continue
    if i and L[i-1][0]=='ا' and c=='ل': continue
    return False
  return True
T='[\u064b-\u0652]'
def tidy(w):
  w=re.sub('لا('+T+'+)',lambda m:'ل'+(m[1] if '\u0651' not in m[1] else '\u0651'+m[1].replace('\u0651',''))+'ا',w)
  w=re.sub('ى(?=\u0651?[\u064b-\u0652])','ي',w)
  w=re.sub('ا\u064b','\u064bا',w)
  w=re.sub('(ل[\u0650]?)ل[\u064e\u0651\u0670]*ه','\\1لَّه',w) if re.fullmatch('[وفبتكأ]?ا?لله[م]?',strip(w).replace('ٱ','ا')) else w
  w=w.replace('\u064e\u0651','\u0651\u064e').replace('\u0650\u0651','\u0651\u0650').replace('\u064f\u0651','\u0651\u064f').replace('\u064b\u0651','\u0651\u064b').replace('\u064d\u0651','\u0651\u064d').replace('\u064c\u0651','\u0651\u064c')
  return {'وَهْوَ':'وَهُوَ','فَهْوَ':'فَهُوَ','وَهْيَ':'وَهِيَ','فَهْيَ':'فَهِيَ','لَهْوَ':'لَهُوَ'}.get(w,w)
def toks(s): return [tidy(w) for w in WORD.findall(s.replace('\u0640','').replace('\u200c',''))]
uni=collections.defaultdict(collections.Counter);tri=collections.defaultdict(collections.Counter);bl=collections.defaultdict(collections.Counter);br=collections.defaultdict(collections.Counter)
def add(ws):
  ks=[key(w) for w in ws]
  for i,w in enumerate(ws):
    if not complete(w): continue
    p=ks[i-1] if i else '^'; n=ks[i+1] if i+1<len(ks) else '$'
    uni[ks[i]][w]+=1; tri[(p,ks[i],n)][w]+=1; bl[(p,ks[i])][w]+=1; br[(ks[i],n)][w]+=1
def walk(o):
  if isinstance(o,str):
    if re.search('[\u0621-\u064a]',o) : yield o
  elif isinstance(o,dict):
    for v in o.values(): yield from walk(v)
  elif isinstance(o,list):
    for v in o: yield from walk(v)
n=0
for f in glob.glob(sys.argv[1]+'/collections/*/ar/*/*.json'):
  for s in walk(json.load(open(f))): add(toks(s)); n+=1
b='public/content/hadith/';E=json.load(open(b+'topics.json'))
H=[r for ref in E['languages']['en']['parts'] for r in json.load(open(b+ref['file']))]
def compatible(have,cand):
  # letters equal, and every mark present must agree
  def sp(w):
    out=[]
    for c in w:
      if re.match('[\u0621-\u064a\u0671]',c): out.append([c,''])
      elif out: out[-1][1]+=c
    return out
  a,b=sp(have),sp(cand)
  if len(a)!=len(b): return False
  for (x,m),(y,k) in zip(a,b):
    if key(x)!=key(y): return False
    m2=''.join(c for c in m if c in '\u064b\u064c\u064d\u064e\u064f\u0650\u0651')
    k2=''.join(c for c in k if c in '\u064b\u064c\u064d\u064e\u064f\u0650\u0651')
    for c in m2:
      if c not in k2: return False
  return True
FIXED={key(k):v for k,v in dict(zip('على إلى إلا إني إنه أنه إنا إنهم أنهم ألا لأن ولكن لكن عليه عليها عليهم عليك عليكم إليه إليها إليهم إليك متفق للبخاري وللبخاري ولمسلم لمسلم اقرؤوا الشام السماوات والسماوات كله مئة بمئة مائة ثلاثمئة عمرو جندب أسيد ورسوله عبدالله الفاتحة وأصحابه الراوي أنا أمك رأسه أبدا لما فلما البرقاني صحيحه وذكر ذكره اللصوص وإلا'.split(),
'عَلَى إِلَى إِلَّا إِنِّي إِنَّهُ أَنَّهُ إِنَّا إِنَّهُمْ أَنَّهُمْ أَلَا لِأَنَّ وَلَكِنْ لَكِنْ عَلَيْهِ عَلَيْهَا عَلَيْهِمْ عَلَيْكَ عَلَيْكُمْ إِلَيْهِ إِلَيْهَا إِلَيْهِمْ إِلَيْكَ مُتَّفَقٌ لِلْبُخَارِيِّ وَلِلْبُخَارِيِّ وَلِمُسْلِمٍ لِمُسْلِمٍ اقْرَؤُوا الشَّامِ السَّمَاوَاتِ وَالسَّمَاوَاتِ كُلَّهُ مِئَةُ بِمِئَةِ مِائَةُ ثَلَاثُمِئَةِ عَمْرِو جُنْدُبِ أُسَيْدِ وَرَسُولَهُ عَبْدُاللَّهِ الْفَاتِحَةِ وَأَصْحَابِهِ الرَّاوِي أَنَا أُمُّكَ رَأْسَهُ أَبَدًا لَمَّا فَلَمَّا الْبَرْقَانِيُّ صَحِيحِهِ وَذَكَرَ ذَكَرَهُ اللُّصُوصِ وَإِلَّا'.split())).items()}
# "in"/"an" share letters with other words, so only exact spellings count.
def restore(ws,force=False):
  ks=[key(w) for w in ws];out=[];ok=[]
  for i,w in enumerate(ws):
    p=ks[i-1] if i else '^'; nx=ks[i+1] if i+1<len(ks) else '$'
    best=None
    for table,k,need,share in ((tri,(p,ks[i],nx),2,.8),(bl,(p,ks[i]),4,.93),(br,(ks[i],nx),4,.93),(uni,ks[i],6,.97),(tri,(p,ks[i],nx),1,.99)):
      c=table.get(k)
      if not c: continue
      c=collections.Counter({x:v for x,v in c.items() if compatible(w,x)})
      t=sum(c.values())
      if t<need: continue
      x,v=c.most_common(1)[0]
      if v/t>=share: best=x;break
    if best is None and key(w)=='وسلم' and p in('عليه','واله','وصحبه','اله'): best='وَسَلَّمَ'
    if best is None and FIXED.get(ks[i]) and strip(w)[0]==strip(FIXED[ks[i]])[0] and compatible(w,FIXED[ks[i]]): best=FIXED[ks[i]]
    if best is None:
      # The reading is known but its last vowel is not: say it as at a stop.
      for table,k,need in ((bl,(p,ks[i]),3),(br,(ks[i],nx),3),(uni,ks[i],3)):
        c=collections.Counter()
        for x,v in (table.get(k) or {}).items():
          if compatible(w,x): c[re.sub('[\u064b-\u0650\u0652]+$','',x)]+=v
        t=sum(c.values())
        if t<need: continue
        x,v=c.most_common(1)[0]
        if x and v/t>=.95: best=x if x[-1] in 'اىوية' else x+'\u0652'; break
    out.append(best or w); ok.append(best is not None)
  return out,ok

out={}
gaps=0
for r in H:
  # The same characters as published, so positions can be matched afterwards.
  text=r[1]; spans=list(WORD.finditer(text)); ws=[tidy(m[0].replace('\u0640','')) for m in spans]
  found,ok=restore(ws)
  rows=[]
  for m,w,x,k in zip(spans,ws,found,ok):
    good=k or complete(w) or len(bare(w))<2
    rows.append([m.start(),m.end(),x if good else None])
    gaps+=not good
  out[r[0]]=rows
json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False)
print(len(out),'hadiths,',gaps,'words left open')
