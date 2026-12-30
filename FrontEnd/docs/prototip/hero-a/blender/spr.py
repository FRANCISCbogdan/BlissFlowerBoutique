import sys;sys.path.insert(0,'.')
from cala import *
import time,os
V=[('f0',.08,.82,.40),('f1',.42,.78,.33),('f2',-.48,.86,.38),('f3',.88,.76,.3),('f4',-.95,.82,.32),('f5',1.4,.74,.22),('f6',-1.45,.8,.26),('f7',-.15,.7,.46),('b0',.3,.42,.12),('b1',-.7,.55,.18)]
Lf=[('l0',.25,1.55,.36,.5),('l1',-.7,1.4,.33,.8),('l2',1.0,1.7,.32,.35)]
only=sys.argv[1:] 
for i,n in enumerate([v[0] for v in V]+[l[0] for l in Lf]):
    if only and n not in only: continue
    s=clean();M=mats();world(s,(.40,.30,.58),.42);area((-4.2,-1.5,3.4),2.2,620,(1,.955,.89));area((4,-3,1.6),3,85,(.80,.78,1));area((1.8,4,2.6),2,420,(1,.96,.95));area((0,-6,-1.5),3,45,(.9,1,.85))
    if i<len(V):_,yaw,op,ti=V[i];calla(M,seed=i+3,open_=op,yaw=yaw,tilt=ti)
    else:_,yaw,h,w,ar=Lf[i-len(V)];o=leaf(M,i,yaw,h,w,ar);o.location=(0,0,-.55)
    # vecini invizibili pentru camera: dau umbra si lumina reflectata ca intr-un camp
    for k,(x,y,z) in enumerate([(-.7,.7,-.35),(.75,.65,-.3)]):
        o=calla(M,seed=k+30,open_=.95,yaw=(k%3-1)*.4,tilt=.35);o.location=(x,y,z)
        for c in o.children_recursive:c.visible_camera=False
    el=math.radians(8.5);camera(s,(0,-8*math.cos(el),.2+8*math.sin(el)),(0,0,.2),ortho=2.5)
    s.render.resolution_x=560;s.render.resolution_y=1120;s.cycles.samples=40;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.03;s.render.filepath=f'./s/{n}.png';t=time.time();bpy.ops.render.render(write_still=True);print('OK',n,round(time.time()-t),flush=True)
