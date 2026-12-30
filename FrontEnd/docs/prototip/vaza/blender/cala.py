import bpy,math,random,sys
from mathutils import Vector
import numpy as np
def clean():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.device='CPU';c.use_denoising=True;c.max_bounces=10;c.transmission_bounces=6;c.diffuse_bounces=5
    try:c.denoiser='OPENIMAGEDENOISE'
    except Exception as e:print(e)
    s.render.film_transparent=True;s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
    return s
def node_mat(name):
    m=bpy.data.materials.new(name);m.use_nodes=True;t=m.node_tree;t.nodes.clear();return m,t,t.nodes,t.links
def petal_mat():
    m,t,N,L=node_mat('petala');out=N.new('ShaderNodeOutputMaterial');uv=N.new('ShaderNodeUVMap');sep=N.new('ShaderNodeSeparateXYZ');L.new(uv.outputs[0],sep.inputs[0])
    # culoare: verde la baza, alb cald sus, varf usor verzui
    r=N.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.0;e[0].color=(.17,.27,.05,1);e[1].position=.42;e[1].color=(.86,.84,.74,1)
    k=e.new(.16);k.color=(.42,.52,.2,1);k=e.new(.28);k.color=(.72,.75,.5,1);k=e.new(.75);k.color=(.90,.885,.82,1);L.new(sep.outputs[1],r.inputs[0])
    # nervuri longitudinale fine
    comb=N.new('ShaderNodeCombineXYZ');mu=N.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.inputs[1].default_value=95;L.new(sep.outputs[0],mu.inputs[0]);mv=N.new('ShaderNodeMath');mv.operation='MULTIPLY';mv.inputs[1].default_value=2.2;L.new(sep.outputs[1],mv.inputs[0]);L.new(mu.outputs[0],comb.inputs[0]);L.new(mv.outputs[0],comb.inputs[1])
    ns=N.new('ShaderNodeTexNoise');ns.inputs['Scale'].default_value=1;ns.inputs['Detail'].default_value=3;L.new(comb.outputs[0],ns.inputs['Vector'])
    big=N.new('ShaderNodeTexNoise');big.inputs['Scale'].default_value=7;big.inputs['Detail'].default_value=5
    b1=N.new('ShaderNodeBump');b1.inputs['Strength'].default_value=.16;b1.inputs['Distance'].default_value=.006;L.new(ns.outputs[0],b1.inputs['Height'])
    b2=N.new('ShaderNodeBump');b2.inputs['Strength'].default_value=.12;b2.inputs['Distance'].default_value=.02;L.new(big.outputs[0],b2.inputs['Height']);L.new(b1.outputs[0],b2.inputs['Normal'])
    mx=N.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=.16;L.new(r.outputs[0],mx.inputs[6]);cr=N.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].position=.35;cr.color_ramp.elements[0].color=(.6,.62,.5,1);cr.color_ramp.elements[1].position=.6;L.new(ns.outputs[0],cr.inputs[0]);L.new(cr.outputs[0],mx.inputs[7])
    p=N.new('ShaderNodeBsdfPrincipled');L.new(mx.outputs[2],p.inputs['Base Color']);p.inputs['Roughness'].default_value=.42;p.inputs['Specular IOR Level'].default_value=.35;p.inputs['Subsurface Weight'].default_value=.35;p.inputs['Subsurface Radius'].default_value=(.06,.05,.03);p.inputs['Subsurface Scale'].default_value=.6;p.inputs['Sheen Weight'].default_value=.12;L.new(b2.outputs[0],p.inputs['Normal'])
    tr=N.new('ShaderNodeBsdfTranslucent');L.new(mx.outputs[2],tr.inputs[0]);L.new(b2.outputs[0],tr.inputs[1]);ms=N.new('ShaderNodeMixShader');ms.inputs[0].default_value=.3;L.new(p.outputs[0],ms.inputs[1]);L.new(tr.outputs[0],ms.inputs[2]);L.new(ms.outputs[0],out.inputs[0]);return m
def green(name,a,b,rough,sss=.1,scale=6,stretch=(1,1,.08),trans=0):
    m,t,N,L=node_mat(name);out=N.new('ShaderNodeOutputMaterial');co=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=stretch;ns=N.new('ShaderNodeTexNoise');ns.inputs['Scale'].default_value=scale;ns.inputs['Detail'].default_value=6;L.new(co.outputs['Object'],mp.inputs[0]);L.new(mp.outputs[0],ns.inputs[0]);r=N.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.3;r.color_ramp.elements[1].position=.7;r.color_ramp.elements[0].color=a+(1,);r.color_ramp.elements[1].color=b+(1,);L.new(ns.outputs[0],r.inputs[0])
    p=N.new('ShaderNodeBsdfPrincipled');L.new(r.outputs[0],p.inputs['Base Color']);p.inputs['Roughness'].default_value=rough;p.inputs['Subsurface Weight'].default_value=sss;p.inputs['Subsurface Scale'].default_value=.05;bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.12;bp.inputs['Distance'].default_value=.01;L.new(ns.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],p.inputs['Normal'])
    if trans:
        tr=N.new('ShaderNodeBsdfTranslucent');L.new(r.outputs[0],tr.inputs[0]);ms=N.new('ShaderNodeMixShader');ms.inputs[0].default_value=trans;L.new(p.outputs[0],ms.inputs[1]);L.new(tr.outputs[0],ms.inputs[2]);L.new(ms.outputs[0],out.inputs[0])
    else:L.new(p.outputs[0],out.inputs[0])
    return m
def grid(name,X,uvs,mat,thick=0,sub=0):
    nv,nu=X.shape[:2];vs=X.reshape(-1,3).tolist();fs=[(j*nu+i,j*nu+i+1,(j+1)*nu+i+1,(j+1)*nu+i) for j in range(nv-1) for i in range(nu-1)]
    me=bpy.data.meshes.new(name);me.from_pydata(vs,[],fs);l=me.uv_layers.new();U=uvs.reshape(-1,2)
    idx=np.zeros(len(me.loops),int);me.loops.foreach_get('vertex_index',idx);l.data.foreach_set('uv',U[idx].astype(np.float32).ravel());me.polygons.foreach_set('use_smooth',[True]*len(fs));me.materials.append(mat);o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o)
    if thick:md=o.modifiers.new('s','SOLIDIFY');md.thickness=thick;md.offset=0
    if sub:md=o.modifiers.new('d','SUBSURF');md.levels=md.render_levels=sub
    return o
ss=lambda x,a,b:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
def calla(M,seed=0,open_=1.,yaw=0,tilt=.35,tip=1.,lean=.0,stem=2.4):
    R=random.Random(seed);ph=[R.random()*6.28 for _ in range(6)];q=lambda a,b:R.uniform(a,b)
    nu,nv=121,64;u,v=np.meshgrid(np.linspace(0,1,nu),np.linspace(0,1,nv));th=(u-.5)*2*math.pi*1.17
    bk=(1+np.cos(np.clip(th,-math.pi,math.pi)))/2;fr=1-bk;seam=ss(np.abs(th),2.1,3.67)
    fl=np.clip((v-.4)/.6,0,1)
    r=.047+.085*ss(v,0,.5)+(.31*open_)*fl**1.75
    side=np.sin(np.clip(th,-math.pi,math.pi))**2
    r*=1+.10*side*v**2-.16*seam*v**2
    r*=1+.085*np.sign(th)*seam*(.5+v)                  # o margine trece peste cealalta
    z=.66*(1-(1-v)**1.25)+.05*v
    z+=.50*v**2.3*bk**1.5 -.17*v**2.6*fr**1.6
    b12=bk**9;r+=.05*tip*v**5*b12;z+=.13*tip*v**5*b12
    curl=ss(v,.8,1.0)**1.5                              # marginea se rasfrange
    amt=.35+.65*(fr*.6+side*.7);amt=np.clip(amt,0,1.1)
    r+=.055*curl*amt;z-=.085*curl*amt*open_
    z-=.075*tip*ss(v,.93,1)*b12;r+=.05*tip*ss(v,.93,1)*b12
    r*=1+.022*v**3*np.sin(3*th+ph[0])+.012*v**4*np.sin(7*th+ph[1]);z+=v**4*(.016*np.sin(4*th+ph[2])+.008*np.sin(9*th+ph[3]))
    x=np.sin(th)*r;y=np.cos(th)*r+.05*v**2*bk+ .02*v
    X=np.dstack([x,y,z]);root=bpy.data.objects.new('cala',None);bpy.context.collection.objects.link(root);head=bpy.data.objects.new('cap',None);bpy.context.collection.objects.link(head);head.parent=root
    pe=grid('petala',X,np.dstack([u,v]),M['p'],thick=.0065,sub=1);pe.parent=head
    # spadice cu granule de polen
    a,b=np.meshgrid(np.linspace(0,2*math.pi,60),np.linspace(0,1,150));L=.5;rr=.03*np.sqrt(np.clip(1-(np.clip((b-.88)/.12,0,1))**2,0,1))*(1-.18*b)
    k=np.sin(b*L*330)*np.cos(a*11+np.floor(b*L*330/math.pi)*math.pi/2);rr=rr*(1+.055*k)
    S=np.dstack([np.cos(a)*rr+.012*np.sin(b*3),np.sin(a)*rr+.02*b,.09+b*L]);sp=grid('spadice',S,np.dstack([a,b]),M['s'],sub=1);sp.parent=head
    # tulpina curbata, uneste capul inclinat cu solul
    n=60;t=np.linspace(0,1,n);A=np.linspace(0,2*math.pi,28);c0=Vector((0,0,.03));d=Vector((0,0,-1));pts=[];
    ax=Vector((math.cos(q(0,6.28))*.02,0,0))
    for i in t:
        ang=-tilt*(1-min(1,i*2.6))**2;pts.append((i,ang))
    P=[np.array([0,0,0.])];
    for i in range(1,n):
        g=pts[i][1];P.append(P[-1]+np.array([lean*.6*t[i],-math.sin(-g),-math.cos(g)])*stem/n)
    P=np.array(P);rad=.044+.012*t;C=np.zeros((n,28,3))
    for i in range(n):C[i,:,0]=P[i,0]+np.cos(A)*rad[i];C[i,:,1]=P[i,1]+np.sin(A)*rad[i];C[i,:,2]=P[i,2]+.02
    st=grid('tulpina',C,np.dstack(np.meshgrid(A,t)),M['t']);st.parent=root
    head.rotation_euler=(tilt,0,0);root.rotation_euler=(0,lean,yaw);return root
def mats():
    return dict(p=petal_mat(),s=green('polen',(.75,.36,.015),(.95,.62,.06),.75,.25,60,(1,1,1)),t=green('tulpina',(.10,.24,.03),(.24,.42,.08),.34,.15,9),f=green('frunza',(.018,.06,.016),(.05,.13,.03),.33,.05,5,(1,1,.3),.18))
def area(loc,size,power,col,to=(0,0,.4)):
    l=bpy.data.lights.new('a','AREA');l.size=size;l.energy=power;l.color=col;o=bpy.data.objects.new('a',l);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def world(s,col,st):
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;b=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground');b.inputs[0].default_value=col+(1,);b.inputs[1].default_value=st
def lights(s):
    world(s,(.42,.30,.62),.42);area((-3.4,-2.2,4.2),1.5,330,(1,.955,.89));area((3.8,-3,2.2),3,70,(.86,.84,1));area((1.5,4,3),2,170,(1,.95,.98))
def camera(s,loc,to,ortho=None,lens=60):
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();s.camera=o
    if ortho:c.type='ORTHO';c.ortho_scale=ortho
    else:c.lens=lens
    return o
def leaf(M,seed=0,yaw=0,h=1.55,w=.36,arch=.5):
    R=random.Random(seed+50);p1,p2=R.random()*6,R.random()*6;ns,na=90,41;a,s=np.meshgrid(np.linspace(-1,1,na),np.linspace(0,1,ns))
    W=w*np.sin(np.pi*np.clip(s*.97+.03,0,1)**.62)**.85*(1-.12*s);cx=0*s;cy=-arch*s**2.1*.75;cz=h*(s-.16*arch*s**3)
    lob=.16*np.exp(-(s/.09)**2)*np.abs(a)                      # baza in forma de sageata
    fold=.30*(1-.6*s);wav=.026*np.sin(s*17+p1+a*1.2)*np.abs(a)**2.5+.013*np.sin(s*31+p2)*np.abs(a)**3
    X=np.dstack([cx+a*W*math.cos(.35),cy-np.abs(a)*W*fold+wav,cz-lob+np.abs(a)*W*.16]);vein=.0035*np.abs(np.sin((s*13-np.abs(a)*2.3)*math.pi))**.5*np.abs(a)**.3
    X[...,1]-=vein;root=bpy.data.objects.new('fr',None);bpy.context.collection.objects.link(root)
    l=grid('frunza',X,np.dstack([a,s]),M['f'],thick=.006,sub=1);l.parent=root
    A=np.linspace(0,2*math.pi,20);t=np.linspace(0,1,20);C=np.zeros((20,20,3))
    for i in range(20):C[i,:,0]=np.cos(A)*(.026+.008*t[i]);C[i,:,1]=np.sin(A)*(.026+.008*t[i])+.05*t[i]**2;C[i,:,2]=.12-1.6*t[i]
    c=grid('petiol',C,np.dstack(np.meshgrid(A,t)),M['t']);c.parent=root
    root.rotation_euler=(0,0,yaw);return root
