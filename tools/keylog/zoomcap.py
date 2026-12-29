"""Rebuild the exact 396x224 screen from a zoom of the emulator window at region [30,144,302,302], scale 1 (544x316)."""
import numpy as np
from PIL import Image
def box(n,m,off):
    # weights: device pixel i covers [i,i+1)/r of source
    r=m/n; A=np.zeros((m,n))
    for i in range(m):
        a,b=(i+off)/r,(i+1+off)/r
        for k in range(max(0,int(a)),min(n,int(np.ceil(b)))): A[i,k]=max(0,min(b,k+1)-max(a,k))*r
    return A
def raw(f,x0=8,y0=8,h=298+2/3):
    a=np.asarray(Image.open(f).convert('RGB')).astype(float)
    H=int(np.ceil(h)); sub=a[y0:y0+H,x0:x0+528]
    Ax=box(396,528,0)
    r=h/224; Ay=np.zeros((H,224))
    for i in range(H):
        A0,B0=i/r,min((i+1)/r,224)
        for k in range(int(A0),min(224,int(np.ceil(B0)))): Ay[i,k]=max(0,min(B0,k+1)-max(A0,k))*r
    t=np.einsum('ij,jkc->ikc',np.linalg.pinv(Ay),sub); t=np.einsum('ij,kjc->kic',np.linalg.pinv(Ax),t)
    return Image.fromarray(t.clip(0,255).round().astype('uint8'))
if __name__=='__main__':
    import glob,os
    D=glob.glob('/tmp/claude-tool-results/*/')[0]
    fs=sorted(glob.glob(D+'*.jpg'),key=lambda f:int(f.split('blob-')[1].split('-')[0]))
    z=[f for f in fs if Image.open(f).size==(544,316)][-1]; d=[f for f in fs if Image.open(f).size==(396,282)][-1]
    a=raw(z); b=Image.open(d).convert('RGB').crop((0,58,396,282))
    print(np.abs(np.asarray(a).astype(int)-np.asarray(b)).mean(), [(dx,dy,round(np.abs(np.roll(np.asarray(a).astype(int),(dy,dx),(0,1))-np.asarray(b)).mean(),2)) for dx in(-1,0,1) for dy in(-1,0,1)])
    s=Image.new('RGB',(1188,1344)); s.paste(a.resize((1188,672),0),(0,0)); s.paste(b.resize((1188,672),0),(0,672)); s.save('/tmp/w/cmp.png')
