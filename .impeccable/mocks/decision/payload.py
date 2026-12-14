import json
M='/Users/mario/Documents/Projects/Web/bytecraft/.impeccable/mocks/decision/'
B='https://impeccable.style/worlds/cards/'
def ch(i,label,cid,verdict,lineage,thesis,pal,mat,view,risk,case,**kw):
    d=dict(id=i,kind='challenger',catalogId=cid,label=label,verdict=verdict,lineage=lineage,thesis=thesis,palette=pal,materials=mat,viewport=view,risk=risk,case=case,hero=B+cid+'-hero.webp',board=B+cid+'.webp'); d.update(kw); return d
opts=[
 dict(id='kit',kind='assigned',label='The Model Kit',kicker='THE ROLL',lineage='plastic model kits and their instruction sheets',
  thesis='Every project is a part, and its status is its physical state: on the sprue, snapped off and painted, or in the spares box.',
  palette=['#1638c4','#2a52e8','#ffd400','#ff4d2e','#ffffff'],materials=['moulded plastic with real relief','wide heavy sans'],
  viewport='The whole screen is one moulded frame; headline on the nameplate, projects hanging as parts.',
  risk='Needs well drawn part shapes for each project, or it turns into toy-like decoration. Phones need the frame restacked.',
  raised=[{'from':'hand-drawn-zine-explainer','raise':'Each part carries a callout that explains the project.'},
   {'from':'neon-circuit','raise':'The frame is one continuous piece; nothing floats.'},
   {'from':'chromatophore-skin','raise':'A status change visibly changes the part itself.'},
   {'from':'desert-sign-drawing','raise':'Part numbers are a real key, not decoration.'},
   {'from':'boutique-sleeve','raise':'Dense instructions sit against wide empty plastic.'}],
  html=M+'kit.html'),
 dict(id='network',kind='pick',label='Two Lines, One Lab',kicker='IMPECCABLE’S PICK',lineage='transit maps and station signage',
  thesis='Software and hardware are two lines; projects are stations and RetroBoy is the interchange.',
  palette=['#0d3b2e','#ff6b4a','#ffd23f','#f4fff9'],materials=['enamel signage','route lines'],
  viewport='Huge headline beside a network that runs off both edges.',
  risk='Transit maps are a known portfolio idea, and it is flatter than the kit.',html=M+'map.html'),
 ch('teletext','Teletext','broadcast-programming-teletext-service','competitive','broadcast teletext magazines',
  'The lab as a teletext magazine: every project has a three-digit page you can key.',['#000000','#ffff00','#00ffff','#00ff00','#ff00ff','#0000ff'],['block mosaic','character grid'],
  'Page 100: blocky wordmark, then the project index.','Reads as retro novelty, and long notes are tiring in a pixel face.',
  'Very memorable and very Irish-television; loses on clarity for client work.',html=M+'teletext.html'),
 ch('zine','Hand-drawn zine','hand-drawn-zine-explainer','declined','illustrated technical zines','Marker drawings explain each project.',['#f5f0e0','#111111','#ffd400'],['marker','paper'],'A doodled diagram with a mascot.','Close to the look you just rejected.','Too near the old doodle style.',kept='Explanations attached to the thing.'),
 ch('neon','Neon bench','magnetism-electricity-plasma-hand-bent-neon-circuit','declined','hand-bent neon fabrication','The name bent as one glass tube.',['#05060a','#2f5bff','#ff5a3c'],['glass','gas glow'],'One lit script word in a dark room.','Looks like a bar sign.','Says nothing about projects.',kept='One continuous structure.'),
 ch('skin','Living skin','reefs-bioluminescent-nocturnal-chromatophore-skin-language','declined','cephalopod skin','A surface that signals by changing pattern.',['#efe7d6','#7a2e1d','#18b7a6'],['pigment cells'],'A pattern that ripples across the page.','Spectacle with no link to the lab.','No tie to software or hardware.',kept='State changes are visible.'),
 ch('sign','Sign drawing','vernacular-ephemera-desert-neon-sign-program','declined','roadside sign shop drawings','A stacked sign with each project billed.',['#f1e6c8','#2bb3b0','#d9462f'],['enamel','lamps'],'A tall sign beside its drawing.','Nostalgia from someone else’s road.','Wrong place and era.',kept='Numbering that means something.'),
 ch('sleeve','Sleeve and band','posters-covers-sleeves-shibuya-boutique-sleeve','declined','Tokyo record sleeves','A bare face crossed by a dense credit band.',['#e8e4da','#e8442e','#111111'],['printed card','paper band'],'One mark and a crowded band.','Hides the projects behind styling.','Projects end up as small print.',kept='Dense against empty.'),
]
json.dump(dict(title='Pick a direction for bytecraft',question='Three working first screens. Pick one, say what to change, or ask for a new hand.',options=opts,
 reroll={'registers':['safer','bolder']},buildPath={'value':'code'},canon=True,steer=True,
 canonCard=dict(kind='canon',label='The usual studio site',thesis='A clean portfolio, done very well.',palette=['#ffffff','#111111','#2455e6'],materials=['grid','screenshots'],viewport='Headline, project list, footer.',risk='Looks like everyone else, which you said you do not want.',wireframe={'cols':12,'rows':10,'regions':[{'label':'nav','x':0,'y':0,'w':12,'h':1},{'label':'headline','x':1,'y':2,'w':8,'h':3},{'label':'projects','x':1,'y':6,'w':10,'h':4}]})),
 open(M+'payload.json','w'),indent=1)
