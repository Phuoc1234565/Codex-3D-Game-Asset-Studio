"""Emberfall bestiary, additive armature-space models. Blender 5.3 at 30 Hz.

Call upgrade on a fresh local copy of the original rig. There is no file I/O.
Coordinates in metres relative to the V2 armature. Facing -Y with Z up.
"""
from math import sin, cos, tau, radians, sqrt, pi
import bpy
import bmesh
from mathutils import Vector as V, Euler, Quaternion
from collections import defaultdict

GOLD = 'F5AF41'
LIT = 'FFF090'
BONE = 'FFEAC8'
STEEL = '48516D'
INK = '2A203D'
BLUE = '26CCD8'
IDS = {
    'slime': ('slime', 'slime_ice', 'slime_thorn', 'slime_king'),
    'goblin': ('goblin', 'goblin_armored', 'goblin_warrior', 'goblin_king'),
    'bat': ('bat', 'bat_fire', 'bat_arcane', 'vampire_bat_queen'),
}
TITLES = {
    'slime': ('Mầm sương', 'Slime băng', 'Slime gai', 'Slime King'),
    'goblin': ('Gác rừng Gai Đồng', 'Goblin giáp', 'Goblin chiến binh', 'Goblin King'),
    'bat': ('Dơi trăng khuyết', 'Dơi lửa', 'Dơi ma thuật', 'Vampire Bat Queen'),
}


def linear(c):
    def chan(v):
        t = v/255
        return t/12.92 if t < .04045 else ((t+.055)/1.055)**2.4
    return tuple(chan(v) for v in bytes.fromhex(c))+(1.,)


def material(key):
    name = 'V4 • '+key
    old = bpy.data.materials.get(name)
    if old:
        return old
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bs = nt.nodes.get('Principled BSDF')
    glow = key.startswith('*')
    mesh_color = key == 'Paint'
    c = linear('FFFFFF' if mesh_color else key.lstrip('*'))
    mat.diffuse_color = c
    mat.roughness = .28 if glow or mesh_color or key == GOLD else .53
    mat.metallic = .27 if key in (STEEL, GOLD, LIT) else .015
    bs.inputs['Base Color'].default_value = c
    bs.inputs['Roughness'].default_value = mat.roughness
    bs.inputs['Metallic'].default_value = mat.metallic
    bs.inputs['Emission Color'].default_value = c
    bs.inputs['Emission Strength'].default_value = .6 if glow else .14
    bs.inputs['Specular IOR Level'].default_value = .22
    if mesh_color:
        node = nt.nodes.new('ShaderNodeVertexColor')
        node.layer_name = 'Paint'
        node.location = (-470, 270)
        nt.links.new(node.outputs['Color'], bs.inputs['Base Color'])
        bs.inputs['Emission Strength'].default_value = 0
    return mat


class Parts:
    """Batch rigid details into one skinned mesh per bone, with shared materials."""
    def __init__(self, rig, low, asset):
        self.rig, self.low, self.asset = rig, low, asset
        self.groups = defaultdict(lambda: ([], [], []))

    def geo(self, bone, verts, faces, keys):
        v, f, m = self.groups[bone]
        start = len(v)
        v.extend(verts)
        f.extend(tuple(start+x for x in face) for face in faces)
        if isinstance(keys, str):
            keys = [keys]
        m.extend(keys[i % len(keys)] for i in range(len(faces)))

    def lens(self, bone, ring, key, thick=.012, peak=.016, back=None):
        edge = list(map(V, ring))
        n = len(edge)
        centre = sum(edge, V((0, 0, 0)))/n
        p = edge + [x+V((0, thick, 0)) for x in edge]
        p.extend([centre-V((0, peak, 0)), centre+V((0, thick+peak*.4, 0))])
        faces = [(i,(i+1)%n,2*n) for i in range(n)]
        faces += [(i+n,2*n+1,(i+1)%n+n) for i in range(n)]
        faces += [(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
        if isinstance(key, str):
            key = [key]
        self.geo(bone, p, faces, [key[i%len(key)] for i in range(n)] + [back or key[-1]]*(2*n))

    def rings(self, b, rows, key):
        n = len(rows[0])
        p = [v for row in rows for v in row]
        faces = []
        for i in range(len(rows)-1):
            for j in range(n):
                a = i*n+j
                d = i*n+(j+1)%n
                faces.append((a,d,d+n,a+n))
        faces.extend([tuple(reversed(range(n))), tuple(range(len(p)-n,len(p)))])
        self.geo(b, p, faces, key)

    def rod(self, b, a, end, w, col, tip=None, n=7):
        direction = V(end)-V(a)
        q = direction.to_track_quat('Z', 'Y')
        if self.low:
            n = max(4,n-2)
        self.rings(b, [[V(pt)+q@V((r*cos(tau*j/n),r*sin(tau*j/n),0)) for j in range(n)]
                       for pt,r in [(a,w),(end,w if tip is None else tip)]], col)

    def egg(self, b, centre, size, col, n=9, rot=(0,0,0)):
        if isinstance(size,(int,float)):
            size = (size,)*3
        R = Euler(tuple(map(radians,rot))).to_matrix()
        if self.low:
            n = max(5,n-3)
        k = max(3,n//2)
        rows = []
        for i in range(k+1):
            a = pi*(i/k-.5)*.956
            rows.append([V(centre)+R@V((size[0]*sin(tau*j/n)*cos(a),-size[1]*cos(tau*j/n)*cos(a),size[2]*sin(a))) for j in range(n)])
        self.rings(b, rows, col)

    def finish(self):
        objs = []
        for key, (v,f,colors) in self.groups.items():
            bone = key.split(':')[0]
            assert bone in self.rig.data.bones, bone
            name = self.asset+' • '+key
            mesh = bpy.data.meshes.new(name)
            mesh.from_pydata(v, [], f)
            palette = list(dict.fromkeys(colors))
            for col in palette:
                mesh.materials.append(material(col))
            for poly,col in zip(mesh.polygons, colors):
                poly.material_index = palette.index(col)
                poly.use_smooth = key.endswith(':soft')
            bm = bmesh.new()
            bm.from_mesh(mesh)
            bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
            bm.to_mesh(mesh)
            bm.free()
            mesh.update()
            obj = bpy.data.objects.new(name,mesh)
            # A demo rig may also belong to the unlinked Asset collection
            # used to import it. Attach to its visible cast collection.
            coll = next((c for c in self.rig.users_collection if c.name.startswith('Cast • ')),
                        self.rig.users_collection[0])
            coll.objects.link(obj)
            obj.parent = self.rig
            obj.vertex_groups.new(name=bone).add(list(range(len(mesh.vertices))),1.0,'REPLACE')
            obj.modifiers.new('Skin','ARMATURE').object = self.rig
            obj['v4_asset'] = self.asset
            objs.append(obj)
        return objs


def skin(rig):
    return {o.vertex_groups[0].name:o for o in rig.children if o.type=='MESH'
            and len(o.vertex_groups)==1 and any(m.type=='ARMATURE' and m.object==rig for m in o.modifiers)}


def trim(obj, predicate):
    """Edit an isolated copy of a skinned mesh, preserving original indices for other actors."""
    obj.data = obj.data.copy()
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.verts.index_update()
    doomed = [v for v in bm.verts if predicate(v)]
    if doomed:
        bmesh.ops.delete(bm, geom=doomed, context='VERTS')
    bm.to_mesh(obj.data)
    bm.free()
    obj.data.update()


def jelly(s, parts, level):
    # Keep the original cheeks, mouth, feet, eyes and leaf bones. Replace the
    # 11 x 24 bell alone. Its outer contour still meets both eye sockets.
    # Seat the small white corneal highlights on the iris in profile.
    for key in ('Eye.L','Eye.R'):
        eye=parts[key]
        eye.data=eye.data.copy()
        white={i for i,m in enumerate(eye.data.materials) if min(m.diffuse_color[:3])>.95}
        ids={idx for f in eye.data.polygons if f.material_index in white for idx in f.vertices}
        for i in ids:
            v=eye.data.vertices[i]
            v.co.y+=.024 if key=='Eye.R' else .011
            v.co.z-=.014
            v.co.x+=.012 if key=='Eye.R' else .005
        print(key, 'corneal vertices',len(ids))
    obj = parts['Jelly']
    if len(obj.data.vertices)<264 or abs(obj.data.vertices[240].co.z-.625)>.001:
        raise ValueError('Jelly profile differs from the locked V2 mesh')
    trim(obj,lambda v:v.index<264)
    bands = [(0,.255,.233),(.022,.368,.321),(.067,.423,.38),(.151,.452,.408),
             (.245,.439,.396),(.322,.404,.363),(.417,.354,.317),(.503,.295,.27),
             (.57,.22,.211),(.613,.13,.154),(.625,.054,.067)]
    n = 24 if s.low else 40
    hull = 'Jelly:soft'
    stops = [
        ['182C86','123EA3','0B67DD','11ABF5','0779DD','1181DA','0FA9E8','22C4E3','50DBE8','87F7EF','C0FDF3'],
        ['173272','284192','107DA7','74C5EA','29ADCC','3691B9','3EA7D1','69D2E0','A8EBF8','CFFCFD','F3F6FF'],
        ['1B1442','4E2572','962B74','F5579C','B52658','8C185B','AB286A','C83A6D','F05D82','FF97AD','FFCBCA'],
        ['331984','4C27AF','1361DF','4EE2EB','1582E8','184AB8','156FDB','2182DA','21BFDC','78D2EE','BFFAE8'],
    ][level]
    rows, colors = [], []
    for i,(z,x,y) in enumerate(bands):
        row = []
        for j in range(n):
            a = tau*j/n
            w = 1 + .014*cos(4*a+.4)*max(0,1-i/4)
            ripple = (.024*sin(4*a+.55)+.011*cos(7*a))*(1 if i==3 else .4 if i in (2,4) else 0)
            row.append((x*sin(a)*w,-y*cos(a)*w,z+ripple))
            c = linear(stops[i])
            glint = max(0,cos(a+.71))**10*max(0,1-abs(i-7)/4)
            detail = .82+.14*cos(a+.68)+.25*glint
            colors.append(tuple(min(1,x*detail) for x in c[:3])+(1.,))
        rows.append(row)
    s.rings(hull,rows,'Paint')
    s.paint = colors
    b = 'Jelly'
    # A curved highlight on the rear three-quarter side remains readable
    # from overhead. Rounded flecks trace the blue caustic along the foot.
    for sign in (-1,1):
        for j in range(3 if not s.low else 1):
            a = sign*(1.03+.22*j)
            s.egg(b,(.449*sin(a),-.405*cos(a),.157+.017*j),
                  (.044-.009*j,.012,.012),'*79DFFF',9,(0,12*sign,a*180/pi))
    s.egg(b,(-.125,-.215,.536),(.100,.025,.042),'*E6FFFF',14,(-42,17,-23))
    s.egg(b,(.149,.183,.552),(.062,.019,.029),'*8AEFFF',12,(39,-13,-32))
    if not s.low:
        for x,z,r in [(.28,.421,.030),(.321,.385,.014),(-.25,.407,.019)]:
            y = -(.319-.47*(z-.417))*sqrt(1-(x/(.354-.56*(z-.417)))**2)
            s.egg(b,(x,y,z),r,'47CEEB')
            s.egg(b,(x-r*.42,y-.80*r,z+r*.35),r*.36,'*E9FFFF')
    for sign in (-1,1):
        tip = (.173*sign,.070,.836 if sign<0 else .798)
        s.lens('Sprout',[(0,.009,.703),(.04*sign,.055,.796),tip,(.108*sign,.045,.723)],
               ['257D4C','96D637','4AB653','297C39'],.021,.016)
    s.lens('Sprout',[(-.024,.021,.692),(-.087,.071,.785),(-.068,.095,.846),(.021,.070,.79),(.028,.038,.708)],
           ['318344','9FD946','73BD3C','297F45'],.015,.009)


def woodguard(s, parts, level):
    # Curved pauldron, stepped flanges and a fastening strap on the club arm.
    b = 'Arm.R'
    s.lens(b,[(-.136,-.044,.606),(-.199,-.063,.651),(-.291,-.050,.611),
              (-.339,-.041,.502),(-.231,-.084,.477),(-.166,-.086,.535)],
           [STEEL,'8796AC','73819D','42506E','28324D',STEEL],.126,.043)
    s.rod(b,(-.334,-.06,.504),(-.232,-.093,.477),.015,GOLD,.011)
    s.rod(b,(-.29,-.059,.613),(-.334,-.06,.504),.011,LIT,.014)
    s.egg(b,(-.253,-.114,.553),(.022,.012,.022),GOLD)
    s.lens('Arm.L',[(.172,-.081,.623),(.243,-.086,.603),(.289,-.056,.532),
                    (.212,-.098,.523),(.163,-.091,.565)],
           ['8E4131','D78842','985138','723632'],.114,.014)
    s.rod('Arm.L',(.19,-.115,.55),(.262,-.105,.573),.009,BONE)
    # Wind-swept red band, forked ends, compact leaf clasp.
    s.lens('Chest',[(.068,.104,.632),(.213,.14,.647),(.35,.133,.602),(.278,.14,.593),
                    (.298,.153,.552),(.212,.128,.574),(.098,.123,.583)],
           ['CB242E','F54231','D43028','912031','B42728'],.024,.024)
    s.lens('Chest',[(.121,.124,.604),(.265,.183,.565),(.352,.174,.49),(.301,.183,.497),
                    (.307,.175,.449),(.198,.149,.542)],['E54427','B7232B','8E1931'],.022,.016)
    # Raised flap and buckle on the left hip. Kept inside the elbow sweep.
    s.egg('Hips',(.126,-.108,.362),(.071,.042,.071),'5F3031',10)
    s.lens('Hips',[(.06,-.139,.408),(.172,-.132,.404),(.174,-.144,.364),(.13,-.161,.337),
                   (.083,-.158,.354)],['BB6D41','A45D32','72362B'],.021,.008)
    s.egg('Hips',(.13,-.17,.36),(.011,.008,.011),GOLD)
    for sign in (-1,1):
        side = 'L' if sign>0 else 'R'
        x = .123*sign
        s.lens('Shin.'+side,[(x-.063,-.073,.173),(x+.063,-.073,.173),(x+.053,-.096,.117),
                              (x,-.111,.08),(x-.053,-.096,.117)],
               ['B17C55','905435','663335'],.025,.016)
        if not s.low:
            for j in (-1,1):
                s.rod('Shin.'+side,(x-j*.036,-.120,.154),(x+j*.034,-.121,.119),.006,'E2B472')
        s.rod('Head',(.118*sign,-.261,.704),(.143*sign,-.279,.777),.022,BONE,.002)
    # Chips, angled grain and rope around the old Club bone.
    u = V((-.46,-.48,.84)).normalized()
    p = V((-.31,-.149,.407))
    q = u.to_track_quat('Z','Y')
    for j in range(7 if not s.low else 3):
        a = (j+.22)*tau/7
        d = q@V((cos(a),sin(a),0))
        s.rod('Club',p+.266*u+.09*d,p+.392*u+.101*d,.009,
              'E29250' if j%2 else '552A2A',.002,5)
        if j in (0,2,6):
            s.rod('Club',p+.454*u+.097*d,p+.507*u+.085*d,.019,['DA884D','985335','6C3627'],.005,5)
    for t in (.157,.173,.19):
        s.rod('Club',p+t*u,p+(t+.01)*u,.066+(t-.157)*.4,'D09A5B',n=9)


def moonwing(s, parts, level):
    # Distinct dorsal/ventral colours and a scalloped border for the two hand sails.
    for side,t in [('L',1),('R',-1)]:
        b = 'Fan.'+side
        ob = parts[b]
        ob.data = ob.data.copy()
        dark = material(['662E86','A32B22','332283','520E3D'][level])
        ob.data.materials.append(dark)
        for p in ob.data.polygons:
            if p.normal.y>.76:
                p.material_index = len(ob.data.materials)-1
        def pt(x,y,z):
            return (t*x,y,z)
        # Tapered gold-edged wrist spur echoes the head ornament.
        s.rod(b,pt(.406,.02,1.441),pt(.456,.039,1.554),.027,GOLD,.002)
        s.egg(b,pt(.407,-.019,1.442),.026,LIT)
        # Each panel follows a different support. A raised rib shadows the hem.
        for j,(a,m,c) in enumerate([((.389,.039,1.129),(.462,.017,1.32),(.565,.043,1.166)),
                                    ((.565,.043,1.166),(.611,.046,1.379),(.792,.092,1.288))]):
            cols = [('AD5FBE','71359A','D084CE'),('E85025','AA1C36','FFB034'),
                    ('795DE9','4232BE','45F0FF'),('9E145C','660F51','EE4872')][level]
            p,q,r = V(a),V(m),V(c)
            curve=[]
            k=5 if s.low else 9
            for i in range(k):
                u = i/(k-1)
                edge = p*(1-u)**2+q*(2*u*(1-u))+r*u*u
                curve.append(pt(edge.x,edge.y-.036,edge.z))
            apex = pt(.433,.003,1.427) if j==0 else pt(.514,.023,1.459)
            s.lens(b,[apex]+curve,[cols[0]]+[cols[1]]*(k-1)+[cols[0]],.028,.014,dark.name.split(' • ')[-1])
            if not s.low:
                for x,y in zip(curve,curve[1:]):
                    s.rod(b,x,y,.006,cols[2],n=5)
            s.rod(b,pt(.406,-.024,1.446),V(pt(*a))-V((0,.046,0)),
                  .019,'382054',.004)
        s.rod('Arm.'+side,pt(.172,-.013,1.259),pt(.404,-.005,1.446),.015,'824AB2',.009)
        s.lens('Head',[pt(.091,-.15,1.393),pt(.193,-.135,1.43),pt(.229,-.095,1.412),
                        pt(.161,-.161,1.386)],['C889EF','8C54BB','723997'],.011,.012)
    s.lens('Head',[(0,-.155,1.454),(.065,-.128,1.502),(.026,-.117,1.568),
                   (0,-.14,1.528),(-.057,-.104,1.55),(-.05,-.128,1.482)],
           ['7244B3','AA63DA','8744B3','612E98'],.058,.014)
    for t in (-1,1):
        s.lens('Float',[(0,-.154,1.14),(.09*t,-.147,1.119),(.139*t,-.065,1.059),
                         (.079*t,-.109,1.071),(.04*t,-.097,1.023)],
               ['DB438A','973373','77295F'],.027,.02)


def upgrade(rig, species, tier=0, low=False):
    if rig.type!='ARMATURE' or rig.get('v4_asset'):
        raise ValueError('Expected a fresh V2 monster armature')
    if species not in IDS or tier not in range(4):
        raise ValueError((species,tier))
    name = IDS[species][tier]
    parts = skin(rig)
    main = {'slime':'Jelly','goblin':'Club','bat':'Fan.L'}[species]
    if main not in parts:
        raise ValueError('Expected V2 skin with '+main+' on '+rig.name)
    s = Parts(rig, low, name)
    {'slime':jelly,'goblin':woodguard,'bat':moonwing}[species](s, parts, tier)
    if tier:
        ornaments(s, species, tier)
    objs = s.finish()
    if species=='slime':
        mesh = next(obj.data for obj in objs if obj.name.startswith(name+' • Jelly:soft'))
        assert len(mesh.vertices)==len(s.paint)
        attr = mesh.color_attributes.new(name='Paint', type='FLOAT_COLOR', domain='POINT')
        for pt, c in zip(attr.data,s.paint):
            pt.color = c
        mesh.color_attributes.active_color_index = 0
    rig['v4_asset'] = 'v4.'+name
    rig['v4_low'] = low
    result = dict(id=name,asset_id='v4.'+name,source_id=species,tier=tier,title=TITLES[species][tier],
                  lod='Balanced' if low else 'Showcase',details=len(objs))
    if tier:
        result['signature'] = flourish(rig,species,tier)
    bpy.context.view_layer.update()
    return result


SIGNATURES = {
    'slime': [('FrostBloom',8,12,15,30), ('BriarBurst',8,12,15,30), ('Sunseed',8,12,15,30)],
    'goblin': [('ShieldRush',11,15,18,34), ('WarDrum',11,15,18,34), ('RoyalSlam',11,15,18,34)],
    'bat': [('CinderDive',9,13,16,32), ('SigilDive',9,13,16,32), ('BloodMoon',9,13,16,32)],
}


def crystal(s, b, origin, tip, width, cols, n=5):
    u = V(tip)-V(origin)
    R = u.to_track_quat('Z','Y')
    rows = []
    for h,r in [(0,.66),(.56,1),(.74,.86),(1,.025)]:
        rows.append([V(origin)+u*h+R@V((r*width*cos(tau*i/n),r*width*sin(tau*i/n),0)) for i in range(n)])
    s.rings(b,rows,cols)


def crown(s, b, p, rx, ry, height, tones):
    centre = V(p)
    n = 10
    def point(a, scale, z):
        return centre+V((rx*scale*sin(a),-ry*scale*cos(a),z*height))
    rim = [[point(tau*i/n,w,z) for i in range(n)] for w,z in [(.92,0),(1,.1),(1.05,.25)]]
    s.rings(b, rim, tones)
    for i in range(n):
        a = tau*i/n
        h = 1. if not i else (.82 if i%2==0 else .55)
        tip = point(a,1.32,h)
        s.lens(b,[point(a-.37,1,.22),point(a-.19,1.16,h*.76),tip,
                  point(a+.19,1.16,h*.76),point(a+.37,1,.22)],
               tones,.013,.016)
        if i%2==0:
            s.egg(b,tip,.013,'*FFF093',7)


def ornaments(s, kind, t):
    if kind=='slime':
        b='Jelly'
        if t==1:
            for sign in (-1,1):
                for i,(x,y,z,l) in enumerate([(.27,.084,.47,.227),(.35,-.012,.36,.177),(.361,.098,.24,.126)]):
                    crystal(s,b,(x*sign,y,z-.06),((x+.127)*sign,y+.034,z+l),
                            .071-.01*i,['58C8EF','9DEAFF','*E9FFFF','3BA0CF','548EE0'])
            for i in range(3):
                a=tau*i/3
                d=V((.068*sin(a),0,.068*cos(a)))
                p=V((.015,-.32,.434))
                s.rod(b,p-d,p+d,.008,'*EEFFFF',n=6)
        if t==2:
            for i in range(9):
                a=.975+(tau-1.95)*i/8
                p=V((.368*sin(a),-.319*cos(a),.34))
                q=V((.555*sin(a),-.497*cos(a),.495+.082*(i%2)))
                crystal(s,b,p,q,.089,['581044','AA265F','D95D75','FCAB8D'])
                s.egg(b,p,(.09,.09,.085),'782157')
            for sign in (-1,1):
                crystal(s,b,(sign*.181,.05,.50),(sign*.251,.12,.78),.084,
                        ['86164A','DA3458','FBA278','FFEBC0'])
        if t==3:
            crown(s,'Sprout',(0,.014,.60),.216,.188,.301,['347735','92CA34','DBEC50',GOLD])
            s.egg(b,(0,-.307,.446),(.071,.034,.084),'0773C5')
            crystal(s,b,(0,-.351,.39),(0,-.322,.525),.052,[GOLD,LIT,'*FFFFBC','*FFF443'])
            for side in (-1,1):
                s.lens(b,[(.312*side,-.221,.406),(.407*side,-.183,.480),
                          (.484*side,-.176,.558),(.493*side,-.126,.404),(.384*side,-.207,.33)],
                       ['1E946C','4AC961','A1DD42','227358'],.036,.022)
    elif kind=='goblin':
        metal = [None,'73859A','9F422B','443154'][t]
        trim_color = [None,'C1CAD6','FCB55D',GOLD][t]
        b='Chest'
        s.lens(b,[(-.153,-.109,.579),(-.021,-.14,.55),(.153,-.11,.58),(.145,-.128,.474),
                  (0,-.155,.415),(-.137,-.121,.478)],
               [metal,trim_color,metal,STEEL,'303043'],.052,.024)
        for i in range(2):
            x=(i-.5)*.106
            s.egg(b,(x,-.17,.484),.014,trim_color)
        if t==1:
            # Riveted kettle cap and buckler.
            s.egg('Head',(0,.012,1.03),(.257,.223,.138),metal,14)
            s.rod('Head',(0,-.231,.978),(0,-.186,1.118),.026,trim_color,.019)
            for k in range(7):
                a=(k-3)*.40
                s.egg('Head',(.238*sin(a),-.217*cos(a),1.035),.012,trim_color,6)
            s.egg('Forearm.L',(.336,-.221,.411),(.168,.055,.176),STEEL,12)
            s.egg('Forearm.L',(.336,-.236,.411),(.145,.055,.15),metal,12)
            crystal(s,'Forearm.L',(.336,-.307,.334),(.336,-.307,.487),.047,
                    [GOLD,LIT,'B47536'])
        if t==2:
            for k in range(5):
                base = ((k-2)*.058,.02,1.068-.011*abs(k-2))
                end = ((k-2)*.104,.16,1.316-.094*abs(k-2))
                crystal(s,'Head',base,end,.064,['B41E25','EF4E29','FC9F44'])
            for k in (-1,1):
                s.rod('Head',(.156*k,-.205,.791),(.22*k,-.181,.814),.014,'B22126',.009)
                s.lens('Arm.'+('L' if k>0 else 'R'),
                       [(.165*k,-.09,.596),(.237*k,-.074,.642),(.394*k,-.02,.565),
                        (.324*k,-.052,.481),(.211*k,-.09,.51)],[metal,trim_color,'843C2F'],.154,.064)
        if t==3:
            crown(s,'Head',(0,0,1.002),.258,.218,.259,[GOLD,'BE6330',LIT,'D69238'])
            crystal(s,'Head',(0,-.268,.992),(0,-.279,1.169),.053,['0AA990','*28E2CC','30BDA3'])
            for sign in (-1,1):
                a='Arm.'+('L' if sign>0 else 'R')
                s.lens(a,[(.109*sign,-.084,.577),(.20*sign,-.101,.684),(.295*sign,-.084,.707),
                          (.436*sign,-.042,.564),(.299*sign,-.104,.464),(.176*sign,-.11,.50)],
                       [metal,STEEL,trim_color,metal,'24213B'],.182,.065)
                s.rod(a,(.434*sign,-.056,.564),(.301*sign,-.118,.463),.022,GOLD,.019)
                crystal(s,a,(.267*sign,-.16,.516),(.271*sign,-.15,.663),.038,[GOLD,'9E4C32',LIT])
            u=V((-.46,-.48,.84)).normalized()
            p=V((-.31,-.149,.407))
            q=u.to_track_quat('Z','Y')
            for a in range(6):
                d=q@V((cos(tau*a/6),sin(tau*a/6),0))
                crystal(s,'Club',p+.39*u+.083*d,p+.443*u+.153*d,.036,[GOLD,'99472A',LIT])
            s.rod('Club',p+.43*u,p+.456*u,.123,GOLD,.122,10)
            crystal(s,'Club',p+.482*u,p+.557*u,.075,[GOLD,'*20CFAA','158082'])
    else:
        for side,d in [('L',1),('R',-1)]:
            b='Fan.'+side
            def pts(ring):
                return [(x*d,y,z) for x,y,z in ring]
            if t==1:
                for x,y,z,scale in [(.462,.004,1.45,.19),(.593,.068,1.42,.17),(.715,.089,1.34,.134)]:
                    s.lens(b,pts([(x-.066,y,z-.035),(x-.043,y,z+.059),(x+.018,y,z+.076),
                                  (x+.063,y, z+scale),(x+.08,y,z+.041),(x+.052,y,z-.048)]),
                           ['BE2F17','*E34815','*FFC03E','F98E27','CC2527'],.028,.028)
                s.rod(b,(.409*d,-.043,1.441),(.559*d,-.011,1.182),.016,'*FFC54A',.005)
            if t==2:
                crystal(s,b,(.425*d,.017,1.428),(.456*d,.033,1.673),.052,
                        ['9345DB','3E31A8','*74FBFF'])
                for i in range(3):
                    x=.47+.086*i
                    y=-.037+.018*i
                    z=1.335+.023*(i%2)
                    s.lens(b,pts([(x-.032,y,z),(x,y,z+.051),(x+.032,y,z),(x,y,z-.051)]),
                           ['*40F8F1','*B4FFFE','318ACD'],.014,.009)
            if t==3:
                for j in range(2):
                    x=.348+j*.136
                    y=.113+.045*j
                    z=1.362-.041*j
                    s.lens(b,pts([(x,y,z),(x+.231,y,z+.10),(x+.391,y,z+.03),
                                  (x+.451,y,z-.12),(x+.301,y,z-.088),(x+.225,y,z-.236),
                                  (x+.161,y,z-.141),(x+.078,y,z-.279)]),
                           ['731438','A01A53','D42D52','C2224D','7A1455','941446','591054'],
                           .025,.028,'451439')
                    s.rod(b,(x*d,y-.025,z),((x+.225)*d,y-.015,z-.236),.014,'EF9D63',.005)
                s.lens('Ear.'+side,pts([(.169,-.139,1.493),(.201,-.109,1.593),
                                         (.37,-.031,1.736),(.289,-.062,1.562),(.206,-.112,1.45)]),
                       ['651234','A4204B','E43657','681248'],.058,.028)
        if t==3:
            crown(s,'Head',(0,-.021,1.445),.132,.146,.237,['C58A37','FAAB48',LIT])
            crystal(s,'Head',(0,-.195,1.424),(0,-.168,1.57),.047,['BC123C','*FF4069','971443'])


def flourish(rig, species, tier):
    """Bake a distinct anticipation pose plus the original contact and release.
    Sampling the exact attack frames leaves the planted foot and club grip intact.
    No base Action is edited. This path is only for individual variant files.
    """
    scene = bpy.context.scene
    ad = rig.animation_data
    if ad is None or ad.nla_tracks or not bpy.data.actions.get('Attack'):
        raise ValueError('Build variants only in a standalone original monster file')
    title, release, hit, last, end = SIGNATURES[species][tier-1]
    hold = (4,9,15)[tier-1]
    source = bpy.data.actions['Attack']
    if tuple(source.frame_range)!=(0,end):
        raise ValueError('Unexpected V2 Attack length')
    prior = ad.action
    previous_frame = scene.frame_current
    ad.action = source
    ad.action_slot = source.slots[0]
    pose = rig.pose.bones
    keys = ('location','rotation_quaternion','scale')
    samples = []
    for f in range(end+1):
        scene.frame_set(f)
        samples.append({b.name:[getattr(b,p).copy() for p in keys] for b in pose if b.name!='Root'})
    act = bpy.data.actions.new(title)
    act.use_fake_user = True
    ad.action = act
    lead = release-2
    for frame in range(end+hold+1):
        tick = frame if frame<=lead else max(lead,frame-hold)
        for name, transforms in samples[tick].items():
            for prop,value in zip(keys,transforms):
                setattr(pose[name],prop,value)
        if lead<frame<lead+hold:
            a = pi*(frame-lead)/hold
            pulse = sin(a)**2
            if species=='slime':
                pose['Sprout'].rotation_quaternion @= Quaternion((0,1,0),radians(18*tier*sin(a*2)*pulse))
                scale = pose['Jelly'].scale
                k=1-.11*pulse
                scale.z *= k
                scale.x /= sqrt(k)
                scale.y /= sqrt(k)
                for j in range(3):
                    pose['Drop'+str(j)].location.z += .12*(1+.4*cos(a*2+j))*pulse
            elif species=='goblin':
                pose['Head'].rotation_quaternion @= Quaternion((1,0,0),radians(-12*pulse))
                pose['Forearm.L'].rotation_quaternion @= Quaternion((1,0,0),radians(27*pulse))
                for sign,side in [(1,'L'),(-1,'R')]:
                    pose['Ear.'+side].rotation_quaternion @= Quaternion((0,1,0),radians(sign*17*sin(a*2)*pulse))
            else:
                pose['Float'].location.z += .13*pulse
                for sign,side in [(1,'L'),(-1,'R')]:
                    pose['Fan.'+side].rotation_quaternion @= Quaternion((0,0,1),radians(sign*(14+6*tier)*pulse))
                    pose['Arm.'+side].rotation_quaternion @= Quaternion((0,1,0),radians(-sign*13*pulse))
        for bone in pose:
            if bone.name!='Root':
                for prop in keys:
                    bone.keyframe_insert(data_path=prop,frame=frame,group=bone.name)
    for label,tick in [('Anticipate',0),('Release',release+hold),('Impact',hit+hold),('Follow-through',last+hold)]:
        act.pose_markers.new(label).frame = tick
    ad.action = prior
    if prior is not None and prior.slots:
        ad.action_slot = prior.slots[0]
    scene.frame_set(previous_frame)
    return dict(name=act.name,start=0,end=end+hold,fps=30,loop=False,
                anticipation=[0,release+hold],hit_window=[hit+hold,last+hold],
                source='Attack',extended_after=lead,extra_frames=hold)
