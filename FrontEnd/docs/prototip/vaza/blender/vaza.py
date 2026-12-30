import sys;sys.path.insert(0,'.')
from cala import *
import time
what=sys.argv[1:]
def soft(loc,sz,col,st,cam=False):
    m,t,N,L=node_mat('e');o=N.new('ShaderNodeOutputMaterial');em=N.new('ShaderNodeEmission');em.inputs[0].default_value=col+(1,);em.inputs[1].default_value=st;L.new(em.outputs[0],o.inputs[0])
    bpy.ops.mesh.primitive_plane_add(size=1,location=loc);p=bpy.context.object;p.scale=(sz[0],sz[1],1);p.rotation_euler=(-Vector(loc)).to_track_quat('Z','Y').to_euler();p.data.materials.append(m);p.visible_camera=cam;return p
def rend(s,n,w,h,sm=64,to=(0,0,0),ortho=2.5,el=6):
    e=math.radians(el);camera(s,(to[0],to[1]-8*math.cos(e),to[2]+8*math.sin(e)),to,ortho=ortho);s.render.resolution_x=w;s.render.resolution_y=h;s.cycles.samples=sm;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.02;s.render.filepath=f'/home/claude/bliss/bl/{n}.png';t=time.time();bpy.ops.render.render(write_still=True);print('OK',n,round(time.time()-t),flush=True)
def L3(s,k=1):
    world(s,(.5,.47,.55),.55);area((-4,-2.5,4),2.2,560*k,(1,.96,.9));area((4,-3,1.6),3,120*k,(.88,.86,1));area((1.8,4,2.6),2,380*k,(1,.96,.95))
def spin(prof,n=96):
    a=np.linspace(0,2*math.pi,n);P=np.array(prof);return np.stack([np.outer(P[:,0],np.cos(a)),np.outer(P[:,0],np.sin(a)),np.repeat(P[:,1:2],n,1)],-1)
def smooth(pts,n=120):
    P=np.array(pts,float);d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];t=np.linspace(0,d[-1],n);from numpy import interp
    q=np.c_[interp(t,d,P[:,0]),interp(t,d,P[:,1])];k=np.ones(7)/7
    for c in(0,1):q[3:-3,c]=np.convolve(q[:,c],k,'valid')
    return q
if 'vaza' in what:
    s=clean();s.cycles.film_transparent_glass=True;s.cycles.film_transparent_roughness=.1;s.cycles.transmission_bounces=12;s.cycles.max_bounces=16
    out=smooth([(0,-1),(.40,-1),(.47,-.95),(.485,-.8),(.47,-.3),(.42,.2),(.355,.55),(.335,.7),(.35,.85),(.39,.97)]);inn=smooth([(.375,.965),(.335,.85),(.318,.7),(.337,.55),(.40,.2),(.45,-.3),(.462,-.78),(.43,-.87),(0,-.88)])
    m,t,N,L=node_mat('sticla');o=N.new('ShaderNodeOutputMaterial');g=N.new('ShaderNodeBsdfGlass');g.inputs['IOR'].default_value=1.45;g.inputs['Roughness'].default_value=0;g.inputs[0].default_value=(.97,.99,.985,1);L.new(g.outputs[0],o.inputs[0])
    X=spin(np.r_[out,inn]);grid('v',X,np.zeros(X.shape[:2]+(2,)),m)
    m2,t,N,L=node_mat('apa');o=N.new('ShaderNodeOutputMaterial');g=N.new('ShaderNodeBsdfGlass');g.inputs['IOR'].default_value=1.2;g.inputs['Roughness'].default_value=0;g.inputs[0].default_value=(.93,.97,.97,1);L.new(g.outputs[0],o.inputs[0])
    W=spin([(0,-.075),(.41,-.08),(.424,-.06),(.44,-.3),(.452,-.78),(.42,-.865),(0,-.87)]);grid('w',W,np.zeros(W.shape[:2]+(2,)),m2)
    world(s,(.62,.6,.68),.35);soft((-3.6,-3,1.2),(.9,5),(1,1,1),7);soft((3.8,-2.4,.6),(.45,5),(1,.98,1),6);soft((0,-3,6),(4,2),(1,1,1),3);soft((-2.2,4,1),(1.4,5),(1,1,1),2.5);soft((2.4,4,1),(1.2,5),(.9,.86,1),2.5)
    for x in(-1.35,1.35):soft((x,.6,0),(.35,4),(.12,.08,.18),1)
    rend(s,'v/vaza',700,1250,160,(0,0,0),2.3,7)
def branch(M,kind,seed):
    R=random.Random(seed);n=60;t=np.linspace(0,1,n);bx,by=R.uniform(-.16,.16),R.uniform(-.05,.1);P=np.c_[bx*np.sin(t*2.2),by*t**2,-1.2+2.25*t];A=np.linspace(0,2*math.pi,14);rad=.019*(1-.6*t)
    C=np.stack([P[:,0:1]+np.outer(rad,np.cos(A)),P[:,1:2]+np.outer(rad,np.sin(A)),np.repeat(P[:,2:3],14,1)],-1);grid('s',C,np.zeros((n,14,2)),M['ram'])
    k=13 if kind=='euc' else 17
    for i in range(k):
        f=.40+.6*i/(k-1);j=int(f*(n-1));p=P[j]
        for sd in(-1,1):
            sz=(.20 if kind=='euc' else .27)*(1-.55*(f-.4)/.6)*R.uniform(.85,1.12);a,b=np.meshgrid(np.linspace(-1,1,15),np.linspace(0,1,19))
            w=np.sin(np.pi*np.clip(b,0,1)**(.8 if kind=='euc' else .75))**(.55 if kind=='euc' else .9)*(.52 if kind=='euc' else .24);x=a*w*sz;y=b*sz;z=.18*sz*(a**2)*w-.22*sz*b**2+.02*sz*np.sin(b*9+i)
            V=np.stack([x,y,z],-1).reshape(-1,3);az=(R.uniform(.15,.9) if i%2 else R.uniform(-.7,.2));up=R.uniform(.35,.95);d=np.array([sd*math.cos(az)*math.cos(up),math.sin(az)*math.cos(up)*-1,math.sin(up)]);nx=np.cross(d,[0,0,1.]);nx/=np.linalg.norm(nx);nn=np.cross(nx,d);nn=nn*(-1 if nn[1]>0 else 1)
            V=V[:,0:1]*nx+V[:,1:2]*d+V[:,2:3]*nn+p;grid('l',V.reshape(19,15,3),np.dstack([a,b]),M['euc' if kind=='euc' else 'rus'],thick=.003,sub=1)
def gm():return dict(ram=green('ram',(.16,.13,.05),(.24,.25,.09),.6,.05,9),euc=green('euc',(.10,.19,.13),(.22,.33,.25),.55,.12,5,(1,1,1),.2),rus=green('rus',(.03,.11,.02),(.08,.22,.04),.32,.08,6,(1,1,.5),.2))
for n,k,sd in[('euc1','euc',1),('euc2','euc',5),('rus1','rus',2)]:
    if n in what or 'verde' in what:
        s=clean();L3(s);branch(gm(),k,sd);rend(s,'v/'+n,560,1120,40,(0,0,0),2.5,5)
def paper(col,name='hartie'):
    m,t,N,L=node_mat(name);o=N.new('ShaderNodeOutputMaterial');p=N.new('ShaderNodeBsdfPrincipled');p.inputs['Base Color'].default_value=col+(1,);p.inputs['Roughness'].default_value=.62;p.inputs['Sheen Weight'].default_value=.15;c=N.new('ShaderNodeTexCoord');v=N.new('ShaderNodeTexVoronoi');v.inputs['Scale'].default_value=4.2;v.feature='DISTANCE_TO_EDGE';n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=3;n.inputs['Detail'].default_value=7;L.new(c.outputs['Object'],n.inputs[0]);L.new(c.outputs['Object'],v.inputs[0]);b=N.new('ShaderNodeBump');b.inputs['Strength'].default_value=.35;b.inputs['Distance'].default_value=.05;L.new(n.outputs[0],b.inputs['Height']);L.new(b.outputs[0],p.inputs['Normal']);tr=N.new('ShaderNodeBsdfTranslucent');tr.inputs[0].default_value=col+(1,);mx=N.new('ShaderNodeMixShader');mx.inputs[0].default_value=.12;L.new(p.outputs[0],mx.inputs[1]);L.new(tr.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],o.inputs[0]);return m
def cone(a0,a1,top,m,seed,rmul=1.,cut=None):
    R=np.random.RandomState(seed);nu,nv=220,120;u,v=np.meshgrid(np.linspace(0,1,nu),np.linspace(0,1,nv));th=a0+(a1-a0)*u;ph=R.rand(6)*6.28
    r=.13+.12*np.clip((.16-v)/.16,0,1)**1.4*1.3+.78*np.clip((v-.16)/.84,0,1)**1.12;fold=.035*np.sin(th*7+ph[0])+.022*np.sin(th*13+ph[1])+.05*np.abs(np.sin(th*3.5+ph[2]));r=r*rmul*(1+fold*(1.2-.5*v))
    H=top(u);z=-1.15+v*(H+1.15);x=np.sin(th)*r;y=-np.cos(th)*r*.62;return grid('h',np.dstack([x,y,z]),np.dstack([u,v]),m,thick=.006)
MOV=(.147,.042,.305);CR=(.93,.90,.85)
if 'hartie' in what:
    s=clean();L3(s,.95);cone(math.pi*.42,math.pi*1.58,lambda u:.78+.32*np.abs(np.sin(u*math.pi*3))**.8*np.sin(u*math.pi)+.05,paper(CR),3,1.12);cone(math.pi*.5,math.pi*1.5,lambda u:.62+.2*np.abs(np.cos(u*math.pi*2.5)),paper(MOV),4,1.3);rend(s,'v/spate',1180,1200,56,(0,0,0),2.7,6)
    s=clean();L3(s,.95)
    cone(-math.pi*.56,math.pi*.30,lambda u:.42-.78*np.clip(u-.18,0,1)**1.1+.03*np.sin(u*20),paper(MOV),7,1.0);cone(-math.pi*.26,math.pi*.56,lambda u:-.30+.72*u**1.05,paper(CR),9,1.045)
    sat=paper((.95,.94,.92),'satin');
    def strip(P,wd,nm):
        P=np.array(P);n=len(P);w=np.linspace(-1,1,9);T=np.gradient(P,axis=0);W=np.cross(T,[0,-1,0]);W/=np.linalg.norm(W,axis=1)[:,None]+1e-9;X=P[:,None]+W[:,None]*(w[None,:,None]*np.asarray(wd).reshape(-1,1,1));X[...,1]-=.008*(1-w**2)[None];return grid(nm,X,np.zeros(X.shape[:2]+(2,)),sat,thick=.004,sub=1)
    t=np.linspace(0,1,50)
    for sd in(-1,1):
        a=t*2*math.pi;strip(np.c_[sd*(.19*(1-np.cos(a))),-.30-.08*np.sin(a*.5),-.80+.12*np.sin(a)*np.sin(a/2)+.05*(1-np.cos(a))],.034+.030*np.sin(t*math.pi),'b');strip(np.c_[sd*(.05+.16*t+.03*np.sin(t*6)),-.29-.05*np.sin(t*5),-.80-.46*t],.036+.02*t,'c')
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.046,location=(0,-.33,-.80),segments=32,ring_count=16);k=bpy.context.object;k.scale=(1,.8,1.05);k.data.materials.append(sat);bpy.ops.object.shade_smooth()
    a=np.linspace(-1.9,1.9,60);strip(np.c_[np.sin(a)*.2,-np.cos(a)*.17-.01,0*a-.80],.036,'d')
    rend(s,'v/fata',900,1200,56,(0,0,0),2.7,6)
if 'seq' in what:
    for i in range(12):
        f=i/11;s=clean();M=mats();L3(s);o=calla(M,seed=5,open_=.02+.84*f**1.5,yaw=.25,tilt=.05+.33*f,tip=.5+.5*f);rend(s,f'seq/c{i:02d}',330,660,32,(0,0,.2),2.5,8)
