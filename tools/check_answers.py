"""Recomputes the answers in content/unit1 with sympy. The expected values are typed in by hand,
so add a line here whenever a question changes. Run: python3 tools/check_answers.py (needs sympy)."""

from sympy import *
from sympy.solvers.inequalities import *
x,n,m,p=symbols('x n m p',real=True)
R=Rational; I=Interval; oo_=oo
def eq(l,r): return solveset(Eq(l,r),x,S.Reals)
def ine(e): 
    return e.as_set() if e not in (True,False) and e not in(S.true,S.false) else (S.Reals if e else S.EmptySet)
def u(e): return solve_univariate_inequality(e,x,relational=False)
A=Abs
T=[
('p1ex1',20-2*(7-4)**2/S(6)*5,5),('p1ex2',R(3,4)-R(5,6)/R(10,3),R(1,2)),('p1m1',12+4*16/S(8),20),
('p1f1a',30-20+2,12),('p1f1b',R(5,6)-R(3,8),R(11,24)),('p1f2',(R(1,2)+R(1,3))**2/R(5,9),R(5,4)),
('p1f3',(R(3,4)-R(1,6))/(2-R(5,8)),R(14,33)),('p1f3b',(4+6)*3-1,29),
('p2a',sqrt(72),6*sqrt(2)),('p2b',5*-cbrt(54),-15*cbrt(2)),('p2c',sqrt(75)-sqrt(12),3*sqrt(3)),('p2f1b',cbrt(40),2*cbrt(5)),
('p2f2',sqrt(18)+sqrt(50)-sqrt(8),6*sqrt(2)),('p2f2b',2*sqrt(3)*5*sqrt(6),30*sqrt(2)),('p2f3',sqrt(98)-sqrt(32),3*sqrt(2)),('p2f3b',(sqrt(98)+sqrt(32))**2,242),
('p3',R(32,10)*10**5+4*10**4,360000),('p3f2a',S(3)*10**8/(6*10**3),50000),('p3f2b',R(61,10000)-R(5,10000),R(56,10000)),
('p3f3',R(52,10)/500,R(104,10000)),('p3f3b',R(25,10)*10**6*R(104,10000)/100,260),
('p4',eq(5*(x-2),2*x+11),{7}),('p4s',eq(2*(3*x+1),6*x-5),set()),('p4m1',eq(4*(x+3),7*x-6),{6}),('p4m4',eq(9-2*(x-4),3),{7}),
('p4f1',eq(7*x-5,3*x+19),{6}),('p4f1b',eq(3*(x+4),5*x),{6}),('p4f2',eq(4*(2*x-1)-3*x,5*x+6),set()),('p4f2b',eq(6-2*(x-1),8-5*x),{0}),('p4f3',eq(4*(x+2),6*x+3),{R(5,2)}),
('p5',eq(x/3-(x-2)/4,1),{6}),('p5b',eq(R(4,10)*x+R(5,4),R(15,100)*x+2),{3}),('p5c',eq((x+1)/6,(x-3)/2),{5}),('p5m1',eq(x/4+R(1,6),2),{R(22,3)}),('p5m2',eq((x+2)/5,x/3),{3}),('p5m3',eq(x/2-(x+4)/3,1),{14}),
('p5f1',eq(x/12,R(5,8)),{R(15,2)}),('p5f1b',eq(3*x/10-R(12,10),R(9,10)),{7}),('p5f2',eq((2*x-1)/3,(x+5)/4),{R(19,5)}),('p5f2b',eq(x/2-(x-1)/5,2),{6}),('p5f3',eq(x/6+x/4,1),{R(12,5)}),('p5f3c',eq(x/6+x/4-x/12,1),{3}),
('p6',u(-3*x<12),I.open(-4,oo)),('p6m2',u(x/-5<=2),I(-10,oo)),('p6f1c',u(-4*x>=10),I(-oo,-R(5,2))),('p6f2',u(-R(2,3)*x<8),I.open(-12,oo)),
('p7',u(2*(x-5)>6*x+2),I.open(-oo,-3)),('p7t',u(35+7*x<=126),I(-oo,13)),('p7m1',u(3*x+4<8*x-11),I.open(3,oo)),('p7f1a',u(4*x-7>=13),I(5,oo)),('p7f1b',u(9-2*x<1),I.open(4,oo)),('p7f2',u(3*(2*x-1)-4<=8*x+5),I(-6,oo)),('p7f3',u(1500+900*x<300+1100*x),I.open(6,oo)),
('p8',u(5-2*x>=11),I(-oo,-3)),('p8f2',u(7-3*(x+1)<10),I.open(-2,oo)),('p8f3',I.Ropen(-3,4)&I.Lopen(1,6),I.open(1,4)),
('p9a',u(-3<=2*x+1)&u(2*x+1<9),I.Ropen(-2,4)),('p9b',u(3*x-2<-8)|u(x+4>=9),I.open(-oo,-2)|I(5,oo)),('p9m2',u(1<3*x-5)&u(3*x-5<=10),I.Lopen(2,5)),
('p9f1',u(-7<4*x+5)&u(4*x+5<=13),I.Lopen(-3,2)),('p9f2',u(2*x+3>11)|u(5-x>=6),I(-oo,-1)|I.open(4,oo)),('p9f2b',u(x-3<2)&u(4-3*x<=10),I.Ropen(-2,5)),
('p9f3',(R(9,5)*-22+32,R(9,5)*-16+32),(-R(76,10),R(32,10))),
('p10a',u(2*x-1>9)&u(3-x>=1),set()),('p10b',u(x+1>4)|u(2*x>-2),I.open(-1,oo)),('p10f2',u(4*x+1<=-7)&u(6-x<3),set()),('p10f2b',u(5-2*x>1)|u(3*x+2>=-1),S.Reals),
('p11a',eq(2*A(x+1)-3,7),{4,-6}),('p11b',eq(A(3*x-6),9),{5,-1}),('p11m2',eq(4*A(x-2)+1,13),{5,-1}),('p11m3',eq(A(2*x+1),9),{4,-5}),('p11f1',eq(A(x+4),10),{6,-14}),('p11f1b',eq(3*A(x)-5,16),{7,-7}),('p11f2',eq(5-2*A(3*x-1),-9),{R(8,3),-2}),
('p11f3',eq(A(x-R(195,100)),R(1,10)),{R(185,100),R(205,100)}),
('p12a',eq(A(2*x-5)+8,3),set()),('p12b',eq(A(x-1),2*x-5),{4}),('p12m4',eq(A(x+2),3*x),{1}),('p12f2',eq(A(2*x+3),x+6),{3,-3}),('p12f3',eq(A(x-4),3*x+2),{R(1,2)}),
('p13a',u(A(2*x-3)<=7),I(-2,5)),('p13b',u(3*A(x+1)-2>10),I.open(-oo,-5)|I.open(3,oo)),('p13m2',u(A(3*x+1)>=8),I(-oo,-3)|I(R(7,3),oo)),('p13m3',u(4-A(x)>=1),I(-3,3)),('p13m4',u(A(x-3)>7),I.open(-oo,-4)|I.open(10,oo)),
('p13f1',u(A(x-6)<2),I.open(4,8)),('p13f1b',u(A(x+3)>=5),I(-oo,-8)|I(2,oo)),('p13f2',u(9-2*A(x+4)>-1),I.open(-9,1)),('p13f3',u(A(x-2)>1)&u(A(x-2)<=5),I.Ropen(-3,1)|I.Lopen(3,7)),('p13f3b',u(A(x-R(5,2))<=4),I(-R(3,2),R(13,2))),
('p14a',u(A(5*x-2)+7<4),set()),('p14b',u(6-A(x+1)<=8),S.Reals),('p14m1',u(A(x+8)-5<-9),set()),('p14f2',u(3*A(x-2)+10<=4),set()),('p14f2b',u(7-4*A(x+3)<7),S.Reals-FiniteSet(-3)),('p14f3b',u(A(x-5)-1<3),I.open(1,9)),('p14f3c',u(A(x-5)+1<3),I.open(3,7)),
('sm1',6-2*9,-12),('sm3',eq(3,4*x-1),{1}),('sm3b',eq(-4*x+3,4*x-1),{R(1,2)}),('sm3c',eq(3*x+3,4*x-1),{4}),('sm4',eq((x-1)/4,x/6+1),{15}),('sm9',eq(A(x+1),4*x-2),{1}),('sm10',u(A(x-3)<5),I.open(-2,8)),('sm10b',u(A(x+3)<5),I.open(-8,2)),
('sf1',R(7,8)-R(2,3)/4,R(17,24)),('sf2',sqrt(27)+2*sqrt(48),11*sqrt(3)),('sf3',S(45)*10**6/(15*10**4),300),('sf4',eq(7-2*(3*x-4),3-2*x),{3}),('sf5',eq((3*x+1)/4-x/6,2),{3}),('sf6',u(-x/7>=3),I(-oo,-21)),('sf7',u(4*(x+2)<3*x-2*(1-x)),I.open(10,oo)),
('sf9',u(-5<1-3*x)&u(1-3*x<=13),I.Ropen(-4,2)),('sf10',u(2*x+7<1)|u(4-x<=9),S.Reals),('sf11',eq(A(2*x-5)/3+1,4),{7,-2}),('sf12',eq(A(3*x-2),x-6),set()),('sf13',u(2*A(x-3)+1>=9),I(-oo,-1)|I(7,oo)),('sf14',u(8-2*A(x+6)>=8),{-6}),
('t1b',eq(600+120*x,160*x),{15}),('t1c',u(3000<=600+120*x)&u(600+120*x<=4200),I(20,30)),('t2',u(A(x-26)<=R(5,2)),I(R(47,2),R(57,2))),('t2d',u(26-R(4,10)*x<R(47,2)),I.open(R(25,4),oo)),
('t3a',eq(A(2*x-6),x),{6,2}),('t3b',eq(A(2*x-6),x-3),{3}),('t3c',eq(A(2*x-6),x-5),set()),('t4',4*sqrt(128)-4*sqrt(50),12*sqrt(2)),
]
bad=0
for nme,a,b in T:
    if isinstance(b,set): b=FiniteSet(*b)
    ok = (a==b) or (not isinstance(a,(Set,tuple)) and simplify(a-b)==0) or (isinstance(a,Set) and Eq(a,b)==True) or (isinstance(a,Set) and a.symmetric_difference(b)==S.EmptySet)
    if not ok: bad+=1; print('CHECK',nme,a,b)
print(len(T),'checked,',bad,'to look at')
