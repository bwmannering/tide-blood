import json,sys
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
d=json.load(open(sys.argv[1])); names=list(d)
fb=FontBuilder(2400,isTTF=True); order=['.notdef','space']+names; fb.setupGlyphOrder(order)
fb.setupCharacterMap({32:'space',**{0xE000+i:n for i,n in enumerate(names)}})
g={'.notdef':TTGlyphPen(None).glyph(),'space':TTGlyphPen(None).glyph()}
for n in names:
    p=TTGlyphPen(None)
    for c in d[n]:
        if len(c)<3: continue
        p.moveTo(tuple(c[0]))
        for q in c[1:]: p.lineTo(tuple(q))
        p.closePath()
    g[n]=p.glyph()
fb.setupGlyf(g); fb.setupHorizontalMetrics({n:(2400,getattr(g[n],'xMin',0) or 0) for n in order})
fb.setupHorizontalHeader(ascent=2000,descent=-400)
fb.setupNameTable({'familyName':'Tide Marks','styleName':'Regular'})
fb.setupOS2(sTypoAscender=2000,sTypoDescender=-400,sTypoLineGap=0,usWinAscent=2000,usWinDescent=400); fb.setupPost(); fb.save(sys.argv[2])
print({n:hex(0xE000+i) for i,n in enumerate(names)})
