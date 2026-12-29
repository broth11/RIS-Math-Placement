"""Cleans fx-CG50 captures: RAW/raw-<name>.png (396x224) -> docs/img/gdc/<name>.png, exact screen colors, 3 times the size.

    python3 tools/clean_captures.py RAW

A raw file is a window screenshot of the emulator's DispCap window (396x282) cropped to rows 58 to 281."""
import sys
import os,glob
from PIL import Image
B=[(0,0,0),(255,255,255),(0,0,248),(216,0,0)]
G=B+[(160,255,255),(255,0,255)]; Y=B+[(255,0,255),(144,255,64)]
CY=(160,255,255)
os.makedirs('docs/img/gdc',exist_ok=True)
tot=0; ns=[]
for f in sorted(glob.glob(sys.argv[1]+'/raw-*.png')):
    n=os.path.basename(f)[4:-4]; im=Image.open(f); ns.append(n)
    if n in('menu','solver-2-equation'):
        o=im.resize((1188,672),Image.LANCZOS).quantize(256,dither=0)
    else:
        P=B[:3] if 'vwin' in n else B if n.startswith('solver') or n.endswith(('-w','vwin')) else Y if '-y' in n or n.endswith('empty') else G
        o=im.copy();px=o.load();c={}
        for y in range(224):
            for x in range(396):
                p=px[x,y]
                if p not in c: c[p]=min(P,key=lambda q:2*(q[0]-p[0])**2+4*(q[1]-p[1])**2+3*(q[2]-p[2])**2)
                px[x,y]=c[p]
                if P is G and p[0]-min(p[1:])<75 and p[2]-max(p[:2])<60 and c[p] not in(CY,(255,0,255)): px[x,y]=(0,0,0) if sum(p)<610 else (255,255,255)
        if P is G:
            src=im.load(); W=(255,255,255); top,bot=26,(190 if 'gsolv' in n or n=='q2' else 215)
            cy=lambda x,y:px[x,y]==CY or (src[x,y][0]<214 and min(src[x,y][1:])>240)
            cols=[x for x in range(9,390) if sum(cy(x,y) for y in range(top,bot))>.45*(bot-top)]
            rows=[y for y in range(top,bot) if sum(cy(x,y) for x in range(9,390))>.45*381]
            # one line per run of neighbours
            def one(v,s):
                r=[]
                for a in v:
                    if r and a-r[-1][-1]==1: r[-1].append(a)
                    else: r.append([a])
                return [max(g,key=s) for g in r]
            cols=one(cols,lambda x:sum(255-src[x,y][0] for y in range(top,bot) if min(src[x,y][1:])>240))
            rows=one(rows,lambda y:sum(255-src[x,y][0] for x in range(9,390) if min(src[x,y][1:])>240))
            for y in range(top,bot):
                for x in range(9,390):
                    if px[x,y]==CY: px[x,y]=W
                    if px[x,y]==W and (x in cols or y in rows): px[x,y]=CY
            print(n,cols,rows)
        o=o.resize((1188,672),0).quantize(8,dither=0)
    q=f'docs/img/gdc/{n}.png'; o.save(q,optimize=True); tot+=os.path.getsize(q)
print(len(ns),tot)
