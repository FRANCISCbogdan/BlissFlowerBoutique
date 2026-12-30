import sys;sys.path.insert(0,'.')
from cala import *
import time
s=clean();M=mats();world(s,(.147,.042,.305),1.3);R=random.Random(4);cols=[]
for k in range(4):
    c=bpy.data.collections.new(f'c{k}');o=calla(M,seed=k+3,open_=.8,yaw=0,tilt=.35) if k<3 else leaf(M,1)
    for x in [o]+list(o.children_recursive):
        bpy.context.collection.objects.unlink(x);c.objects.link(x)
    cols.append(c)
for ro,n in [(.35,7),(.6,13),(.85,18),(1.1,22),(1.4,26),(1.8,28)]:
    for i in range(n):
        ph=i/n*6.283+ro*7+R.random()*.2;e=bpy.data.objects.new('i',None);e.instance_type='COLLECTION';e.instance_collection=cols[R.randrange(4)];bpy.context.collection.objects.link(e)
        e.location=(math.sin(ph)*ro,-math.cos(ph)*ro,-.86+R.random()*.15+max(0,ro-1)*.3);e.scale=(.38,)*3;e.rotation_euler=(0,0,R.random()*1.2-.6)
def soft(loc,sz,col,st):
    m,t,N,L=node_mat('e');o=N.new('ShaderNodeOutputMaterial');em=N.new('ShaderNodeEmission');em.inputs[0].default_value=col+(1,);em.inputs[1].default_value=st;L.new(em.outputs[0],o.inputs[0])
    bpy.ops.mesh.primitive_plane_add(size=1,location=loc);p=bpy.context.object;p.scale=(sz[0],sz[1],1);p.rotation_euler=(-Vector(loc)).to_track_quat('Z','Y').to_euler();p.data.materials.append(m)
soft((-5,-4,4.5),(2.4,6),(1,.96,.9),16);soft((5,-4.5,2.5),(1.1,6),(.9,.88,1),13);soft((0,-2,7),(7,1.6),(1,1,1),11);soft((.8,-7,1.4),(.5,5),(1,1,1),8);soft((-3,6,3),(2,5),(1,.95,.98),9);soft((4.5,5,3),(2,5),(.86,.78,1),7)
c=bpy.data.cameras.new('c');c.type='PANO';c.panorama_type='EQUIRECTANGULAR';o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.rotation_euler=(math.pi/2,0,0);s.camera=o
s.render.film_transparent=False;s.render.resolution_x=1024;s.render.resolution_y=512;s.cycles.samples=48;s.render.image_settings.file_format='HDR';s.render.filepath='./env.hdr';t=time.time();bpy.ops.render.render(write_still=True);print('OK env',time.time()-t)
