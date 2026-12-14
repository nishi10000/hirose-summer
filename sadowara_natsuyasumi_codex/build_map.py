"""Convert bundled OpenFreeMap z14 tiles into the local atlas. See metadata/atlas/README.md."""
import glob,collections,math,json
def var(b):
 v=n=0
 while True:
  a=next(b);v|=(a&127)<<n
  if a<128:return v
  n+=7
def fields(data):
 out=collections.defaultdict(list)
 b=iter(data)
 for a in b:
  assert a<128
  k=a>>3;t=a&7
  if t==0:v=var(b)
  else:v=bytes(next(b) for i in range(var(b) if t==2 else {1:8,5:4}[t]))
  out[k].append(v)
 return out
def numbers(d):
 b=iter(d)
 for a in b:yield (a&127)+(128*var(b) if a>=128 else 0)
def zz(i):return (i>>1)^-(i&1)
def geom(d,X,Y):
 b=iter(numbers(d));x=y=0;out=[]
 for q in b:
  if q%8==7:continue
  for i in range(q>>3):
   if q%8==1:out.append([])
   x+=zz(next(b));y+=zz(next(b));out[-1].extend((X+x,Y+y))
 return out
def point(a,b):
 return [round(((b+180)/360*16384-14174)*4096),round((8192*(1-math.asinh(math.tan(math.radians(a)))/math.pi)-6651)*4096)]
data=[]
for f in sorted(glob.glob('metadata/atlas/*.pbf')):
 x,y=map(int,f.split('/')[-1][:-4].split('-'));X=(x-14174)*4096;Y=(y-6651)*4096
 for layer in fields(open(f,'rb').read())[3]:
  l=fields(layer);name=l[1][0].decode()
  keys=[k.decode() for k in l[3]]
  vals=[(fields(v)[1] or [b''])[0].decode() for v in l[4]]
  for ft in l[2]:
   d=fields(ft);tags=iter(numbers(d[2][0])) if d[2] else iter([])
   attrs={keys[k]:vals[next(tags)] for k in tags}
   cl=attrs.get('class','')
   data.append((name,cl,attrs,geom(d[4][0],X,Y),X,Y))

m={int(d['file'][:2]):d for p in glob.glob('metadata/*.json') for d in json.load(open(p))}
ids=dict(station=1,hume=2,pipes=18,danchi=3,school=4,school_gate=19,pool=20,kindergarten=5,postoffice=6,jidokan=21,hisamine=11,hisamine_slope=29,bamboo=31,grass_hill=32,kujirakan=27,ooida=8,vacant_lot=33,coop=9,beach=14,ichiko=52,meirindo=54,saito_toy=55)
pins={k:point(m[v]['lat'],m[v]['lon']) for k,v in ids.items()}
pins['beach_shore']=[9310,9251]
layers={}
for l,c,a,g,x,y in data:
 kind=None
 if l=='transportation' and c!='path':kind='rail' if c=='rail' else 'main' if c in ['primary','secondary','trunk'] else 'street' if c=='tertiary' else 'road'
 if l=='water':kind='sea' if c=='ocean' else 'water'
 if l=='waterway':kind='stream'
 if l=='landuse' and c in ['school','kindergarten','pitch']:kind='school'
 if l=='landcover':kind=c
 if not kind:continue
 layer=layers.setdefault(str(x)+','+str(y),{})
 for line in g:
  if not line:continue
  layer.setdefault(kind,[]).append(line)
out='  const pinPoints='+json.dumps(pins,ensure_ascii=False)+';\n  const terrain='+json.dumps(layers,separators=(',',':'))+';\n'
open('assets/hirose-map.js','w').write(out)
