import base64,json
p=json.load(open('payload.json'))
for o in p['options']:
    if 'comp' in o and 'html' in o:
        n=o['comp'].rsplit('/',1)[1][:-5]
        b=base64.b64encode(open(n+'.webp','rb').read()).decode()
        open(n+'-card.html','w').write(f'<!doctype html><meta charset="utf-8"><style>html,body{{margin:0;width:1440px;height:900px;background:url(data:image/webp;base64,{b}) 0 0/100% 100% no-repeat}}</style><body></body>')
        o['html']=o['html'].rsplit('/',1)[0]+'/'+n+'-card.html'
json.dump(p,open('payload.json','w'),indent=1)
