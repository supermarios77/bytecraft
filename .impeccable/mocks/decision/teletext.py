W,H=40,24
cw,ch=36,37.5
C={'w':'#fff','y':'#ff0','c':'#0ff','g':'#0f0','r':'#f22','m':'#f0f','b':'#00f','k':'#000'}
o=[]
def bg(r,x,n,c): o.append(f'<rect x="{x*cw}" y="{r*ch}" width="{n*cw}" height="{ch+.5}" fill="{C[c]}"/>')
def t(r,x,s,c='w',dbl=False,href=None):
    el=f'<text transform="translate({x*cw} {(r+(2 if dbl else 1))*ch-7}) scale(1 {2 if dbl else 1})" fill="{C[c]}" textLength="{len(s)*cw}" lengthAdjust="spacingAndGlyphs" xml:space="preserve">{s}</text>'
    o.append(f'<a href="{href}">{el}</a>' if href else el)
F={'B':'110101110101110','Y':'101101010010010','T':'111010010010010','E':'111100110100111','C':'111100100100111','R':'110101110101101','A':'010101111101101','F':'111100110100100'}
def big(word,r,x,c):
    px,py=cw*1.07,cw*.95
    for i,l in enumerate(word):
        for j,v in enumerate(F[l]):
            if v=='1':
                o.append(f'<rect x="{x*cw+(i*4+j%3)*px}" y="{r*ch+(j//3)*py}" width="{px-4}" height="{py-4}" fill="{C[c]}"/>')
t(0,0,'P100','w'); t(0,8,'BYTECRAFT','g'); t(0,19,'Sun 13 Dec','w'); t(0,31,'17:03:47','y')
bg(2,0,40,'b')
big('BYTECRAFT',2.45,0.3,'y')
t(8,1,'TWO SIBLINGS. ONE LAB. DUBLIN.','c',dbl=True)
t(11,1,'BUILDING','m')
t(12,1,'RetroBoy    ESP32 handheld','w',href='#101'); t(12,36,'101','y')
t(13,1,'Altyzo      AI tools for SEO','w',href='#102'); t(13,36,'102','y')
t(15,1,'SHIPPED','g')
t(16,1,'Tasbihly    47 downloads a day','w',href='#103'); t(16,36,'103','y')
t(17,1,'PagePocket  offline browser','w',href='#104'); t(17,36,'104','y')
t(19,1,'ARCHIVE     six, resting','c',href='#105'); t(19,36,'105','y')
bg(21,0,40,'b'); t(21,1,'Key 101 to open what we are building','w',href='#101')
t(23,0,'Lab','r'); t(23,9,'Lab notes','g'); t(23,22,'Siblings','y'); t(23,32,'Hire us','c')
open('teletext.html','w').write('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>bytecraft P100</title><link href="https://fonts.googleapis.com/css2?family=VT323&display=swap" rel="stylesheet"><style>html,body{margin:0;background:#000}svg{display:block;width:100%;height:auto;font:42px VT323,monospace}a:hover text,a:focus text{text-decoration:underline}</style><svg viewBox="0 0 1440 900" role="img" aria-label="bytecraft index page">'+''.join(o)+'</svg>')
