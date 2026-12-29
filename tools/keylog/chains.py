import sys
def num(x): return ' '.join({'.':'DOT','-':'NEG'}.get(c,c) for c in str(x))
PI='SHIFT EXP'
def V(a,b,xs,c,d,ys,cap=None):
    f=lambda v:v if ' ' in str(v) and 'SHIFT' in str(v) else num(v)
    return f"SHIFT F3 {f(a)} EXE {f(b)} EXE {f(xs)} EXE DOWN {f(c)} EXE {f(d)} EXE {f(ys)} EXE "+(f"@{cap} " if cap else '')+"EXIT"
VI="SHIFT F3 F1 EXIT"
def ex(s):
    """typed expression: tokens split by space already are keys; else characters"""
    m={'+':'ADD','-':'SUB','*':'MUL','x':'XTT','^':'POW','>':'RIGHT','.':'DOT','~':'NEG','2':'2'}
    return ' '.join(m.get(c,c) for c in s)
G=lambda k:"F6 SHIFT F5 "+k
ONE="EXIT UP"            # after one function: Y= list, back on Y1
TWO="EXIT UP UP"         # after two functions
DEL2="DOWN F2 F1 UP"     # from Y1: clear Y2
def y1(e): return ex(e)+" EXE"
sq=lambda s:s
U5=" ".join([
"EXIT EXIT EXIT MENU 5",
# zeros
"0 DOT 5 XTT POW 3 RIGHT SUB 2 XTT SUB 1 EXE @zeros-2-y1 F6 @zeros-3-draw SHIFT F5 @zeros-4-gsolv F1 @zeros-5-first RIGHT @zeros-6-second RIGHT @zeros-7-third",
ONE,"LN LP XTT ADD 3 RP SUB 1 EXE",G("F1"),"@z1",
ONE,"0 DOT 2 XTT POW 3 RIGHT SUB 1 DOT 6 XTT SQR SUB 0 DOT 2 XTT ADD 1 DOT 6 EXE F6 @z3",
"EXIT",V(-4,10,1,-18,12,5),G("F1"),"@_ RIGHT @_ RIGHT @z3-wide",
ONE,"2 POW XTT RIGHT SUB XTT SUB 4 EXE",VI,G("F1"),"@zb-1 RIGHT @zb-2",
ONE,"3 0 ADD 8 XTT SUB 4 DOT 9 XTT SQR EXE",V(-3,5,1,-15,40,10),G("F1"),"@zo-1 RIGHT @zo-2",
ONE,"XTT POW 3 RIGHT SUB 3 XTT SQR ADD 4 EXE",V(-3,4,1,-4,6,1),G("F1"),"@za-1 RIGHT @za-2",
"EXIT EXIT EXIT MENU XTT F2 @poly-3-degree F2 @poly-4-empty 0 DOT 5 EXE 0 EXE NEG 2 EXE NEG 1 EXE @poly-5-typed F1 @poly-6-solved",
"EXIT EXIT EXIT EXIT MENU 5 @_",
# after returning, cursor position is not certain: the pause above checks it
"UP NEG XTT POW 3 RIGHT ADD 3 XTT SQR ADD 2 XTT SUB 1 EXE @mm-2-y1",V(-2,4,1,-4,10,2,'mm-3-vwin'),"F6 @mm-4-draw SHIFT F5 @mm-5-gsolv F2 @mm-6-max EXIT @mm-7-list",G("F3"),"@mm-8-min",
ONE,"NEG 2 XTT SQR ADD 1 7 XTT SUB 2 0 EXE",V(0,9,1,-6,20,2),G("F2"),"@m1",
ONE,"XTT POW 3 RIGHT SUB 6 XTT SQR ADD 9 XTT ADD 1 EXE",V(0,5,1,-5,24,5),G("F2"),"@m3",
ONE,"SHIFT LN XTT RIGHT SUB 4 XTT EXE",VI,G("F3"),"@mb",
ONE,"4 XTT POW 3 RIGHT SUB 1 0 0 XTT SQR ADD 6 0 0 XTT EXE",V(0,10,1,-250,1200,200),G("F2"),"@mo",
ONE,"XTT POW 4 RIGHT SUB 5 XTT SQR ADD 2 XTT ADD 3 EXE",V(-4,4,1,-9,8,1),G("F3"),"@ma-1 RIGHT @ma-2 EXIT",G("F2"),"@ma-3",
# x for a given y
ONE,"1 2 0 MUL 0 DOT 8 5 POW XTT EXE @xc-2-y1",V(0,12,1,-20,130,20,'xc-3-vwin'),"F6 @xc-4-draw SHIFT F5 F6 @xc-5-page2 F2 @xc-6-ask 4 0 @xc-7-typed EXE @xc-8-answer",
ONE,"2 2 ADD 6 8 MUL 0 DOT 9 3 POW XTT EXE",V(0,40,5,-15,100,10),G("F6 F2 5 0 EXE"),"@x1",
ONE,"1 DOT 8 ADD 1 2 XTT SUB 4 DOT 9 XTT SQR EXE",V(0,3,1,-2,11,1),G("F6 F2 6 EXE"),"@x3-1 RIGHT @x3-2",
ONE,"4 SUB XTT SQR EXE",VI,G("F6 F2 5 EXE"),"@x4 EXIT EXIT EXIT @_",
"UP 0 DOT 3 XTT POW 3 RIGHT ADD XTT EXE",G("F6 F2 2 EXE"),"@xb",
ONE,"8 5 0 MUL 1 DOT 0 4 2 POW XTT EXE",V(0,25,5,-400,2400,500),G("F6 F2 1 5 0 0 EXE"),"@xo",
ONE,"4 ADD 2 DOT 5 COS 0 DOT 5 XTT EXE",V(0,24,2,-2,8,1),"F6 @_ SHIFT F5 F6 F2 5 DOT 2 EXE @xa-1 RIGHT @xa-2 RIGHT @xa-3 RIGHT @xa-4",
])
U5b=" ".join([
"EXIT EXIT EXIT MENU 5",
"SHIFT MENU DOWN DOWN DOWN DOWN DOWN DOWN F2 @tr-2-setup EXIT 3 SIN 2 XTT EXE 1 DOT 5 EXE @tr-3-ylist",V(0,'2 '+PI,1,-4,4,1,'tr-4-vwin'),"F6 @tr-5-draw SHIFT F5 F5 @tr-6-first RIGHT @tr-7-second RIGHT @tr-8-third RIGHT @tr-9-last",
TWO,"2 COS 3 XTT EXE 1 EXE",V(0,PI,1,-3,3,1),"F6 @t1",
TWO,"4 COS XTT EXE 1 EXE",V(0,'2 '+PI,1,-5,5,1),"F6 @_ SHIFT F5 F5 @tb-1 RIGHT @tb-2",
TWO,"SIN 2 XTT EXE 0 DOT 3 XTT EXE",V('NEG '+PI,PI,1,-1.5,1.5,.5),"F6 @_ SHIFT F5 F5 @ta-1 RIGHT @ta-2 RIGHT @ta-3",
TWO,"SIN XTT EXE F2 F1 @_",V(0,360,90,-2,2,1),"F6 @t3-rad EXIT SHIFT MENU DOWN DOWN DOWN DOWN DOWN DOWN F1 EXIT F6 @t3-deg",
"EXIT UP 1 2 SUB 1 0 COS 3 0 XTT EXE 1 8 EXE",V(0,12,1,-4,25,5),"F6 @_ SHIFT F5 F5 @to-1 RIGHT @to-2",
# inequalities
TWO,"XTT POW 3 RIGHT SUB 4 XTT EXE 1 EXE @in-3-ylist",V(-3,3,1,-5,6,1,'in-4-vwin'),"F6 @in-5-draw SHIFT F5 F5 @in-6-first RIGHT @in-7-second RIGHT @in-8-third",
TWO,"XTT SQR SUB 3 EXE 2 XTT EXE",V(-4,5,1,-6,10,2),"F6 @i1",
TWO,"LN XTT EXE 2 SUB XTT EXE",V(-1,6,1,-4,4,1),"F6 SHIFT F5 F5 @i3",
TWO,"2 POW XTT EXE 5 SUB XTT EXE",V(-3,6,1,-3,8,1),"F6 @_ SHIFT F5 F5 @ib",
TWO,"2 0 0 0 MUL 1 DOT 0 5 POW XTT EXE 2 6 0 0 ADD 6 0 XTT EXE",V(0,15,5,-900,4500,500),"F6 @_ SHIFT F5 F5 @io",
TWO,"FRAC 2 DOWN XTT SUB 1 EXE XTT EXE",V(-4,5,1,-5,6,1),"F6 @_ SHIFT F5 F5 @ia-1 RIGHT @ia-2",
])
ALL={'u5':U5,'u5b':U5b}
if __name__=='__main__':
    import subprocess,glob
    n=sys.argv[1]; c=ALL[n].split(); segs=[];cur=0
    for t in c:
        if t[0]=='@': segs.append((t[1:],cur));cur=0
        else: cur+=1
    print(len(segs),'caps',sum(s[1] for s in segs),'keys'); print(' '.join(f"{a}:{b}" for a,b in segs))
    S=glob.glob('/root/.claude/skills/synced/*/fx-cg50-capture')[0]
    out='/mnt/project-files/casio-course/keylog/gdc_casio_course.g3k'
    subprocess.run(['python3',S+'/scripts/g3k_write.py',out,' '.join('PAUSE' if t[0]=='@' else t for t in c)],check=True)
