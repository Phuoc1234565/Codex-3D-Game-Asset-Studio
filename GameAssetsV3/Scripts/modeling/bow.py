"""Leafspring recurve. Bow space is metres, grip at origin, shot along -X."""
from math import pi, sin, cos, sqrt, radians
from mathutils import Matrix, Vector as V, Euler
import bpy
import bmesh

# First hand contact, full draw, first frame off string, return to guard,
# draw length in metres, elevation (degrees), bow cant, upper-body rotation.
SHOTS = {
    'Attack_01': (4, 9, 10, 16, .510, -4, 31, 10),
    'Attack_02': (5, 13, 19, 23, .614, 3, 21, 19),
    'Attack_03': (8, 20, 25, 32, .583, 27, 23, 17),
}
FLEX = ('LimbTop','LimbBase')
PIVOT = 'Weapon_R'
NOCK = 'BowNock'
ARROW = 'Arrow'
BRACE = .202
REST = V((BRACE,-.034,.082))


def rig_points(bones, spec):
    length = float(spec.get('weapon_shape',{}).get('weapon_length',1))
    grip = bones[PIVOT][0]
    for key,point in [(NOCK,REST),(ARROW,REST),
                      (FLEX[0],V((BRACE,0,.672*length))),
                      (FLEX[1],V((BRACE,0,-.672*length)))]:
        p = grip+point
        bones[key] = (p,p+V((-.085,0,0)),PIVOT)


def blade(spec,kind='bow'):
    """Create one mesh. Vertex groups can also be used as standalone selection sets."""
    if kind != 'bow':
        raise ValueError('Unsupported bow construction')
    shape = spec.get('weapon_shape',{})
    w = float(shape.get('weapon_width',1))
    l = float(shape.get('weapon_length',1))
    if not (.75<=w<=1.25 and .8<=l<=1.2):
        raise ValueError('needs_analysis: bow proportions')
    mats = []
    def dye(key,rgb,metal=.25,rough=.4,emission=0):
        h = spec.get('weapon_colors',{}).get(key,rgb).lstrip('#')
        col = tuple((int(h[j:j+2],16)/255)**2.2 for j in (0,2,4))+(1.,)
        m = bpy.data.materials.new('Leafspring_'+key)
        m.diffuse_color = col
        m.use_nodes = True
        node = m.node_tree.nodes.get('Principled BSDF')
        for k,v in [('Base Color',col),('Metallic',metal),('Roughness',rough),
                    ('Emission Color',col),('Emission Strength',emission)]:
            node.inputs[k].default_value = v
        mats.append(m)
        return len(mats)-1
    core = dye('shaft','3B2331',.05,.6)
    oak = dye('piping','BC6840',.05)
    wrap = dye('leather','643731',0,.75)
    dusk = dye('bronze','844326',.46)
    gilt = dye('gold','F1AD49',.54)
    rim = dye('gilt','FFE0A0',.36)
    leaf = dye('enamel','11504B')
    glass = dye('reef','28D3A5',.14,.31,.14)
    light = dye('spark','C4FFEA',.08,.32,.26)
    metal = dye('edge','CDE1EE',.6,.25)
    verts,faces,ids,weights = [],[],[],[]
    def sweep(rows,colors,skin=PIVOT):
        start,n = len(verts), len(rows[0])
        for j,row in enumerate(rows):
            verts.extend(row)
            weight = skin(j) if callable(skin) else {skin:1.}
            weights.extend([weight]*n)
            if j:
                for i in range(n):
                    a = start+(j-1)*n+i
                    b = start+(j-1)*n+(i+1)%n
                    faces.append((a,b,b+n,a+n))
                    ids.append(colors[i%len(colors)])
        faces.extend((tuple(reversed(range(start,start+n))),
                      tuple(range(len(verts)-n,len(verts)))))
        ids.extend([colors[0]]*2)

    def spindle(a,b,profile,colors,skin=PIVOT,n=12):
        a,b = V(a),V(b)
        axis = (b-a).normalized()
        u = axis.orthogonal().normalized()
        v = axis.cross(u)
        sweep([[a.lerp(b,t) + (u*cos(i*2*pi/n)+v*sin(i*2*pi/n))*r
                for i in range(n)] for t,r in profile],colors,skin)

    def grip(a,b,r,c):
        spindle((0,0,a),(0,0,b),[(0,r*.77),(.16,r),(.84,r),(1,r*.77)],c)
    grip(-.126,.128,.022,[wrap])
    # Real spiral wrap and two stepped ferrules.
    sweep([[(r*cos(t*pi/6),r*sin(t*pi/6),-.09+t*.00168+dz)
              for r,dz in ((.021,-.011),(.025,-.007),(.026,.006),(.022,.011))]
           for t in range(106)],[core,wrap,oak,wrap])
    for side,key in [(1,FLEX[0]),(-1,FLEX[1])]:
        grip(.091*side,.112*side,.031,[gilt,dusk,gilt,rim])
        grip(.116*side,.134*side,.034,[gilt])
        tip = V((BRACE,0,side*.672*l))
        # Limb core with a double recurve. Lamination and scrolls share the
        # same arc-length envelope so they stay attached during flex.
        def scroll(path,colors,y=0):
            rows = []
            fractions = []
            for j,(x,z,r,d) in enumerate(path):
                x = x if z>=.64 else x*w
                low = path[max(0,j-1)]
                high = path[min(len(path)-1,j+1)]
                direction = V((high[0]-low[0],0,side*(high[1]-low[1]))).normalized()
                normal = V((side*direction.z,0,-side*direction.x))
                center = V((x,y,side*z*l))
                rows.append([center + normal*(w*r*u) + V((0,d*v,0))
                             for u,v in ((-1,0),(-.85,-.71),(-.49,-.96),(0,-1),
                                         (.54,-.94),(.90,-.64),(1,0),(.9,.64),
                                         (.54,.94),(0,1),(-.49,.96),(-.85,.71))])
                fractions.append(min(1,max(0,(z-.187)/.47))**2)
            def blend(j):
                t = fractions[j]
                return {PIVOT:1.-t,key:t}
            sweep(rows,colors,blend)
        scroll([(0,.09,.021,.017),(-.019,.167,.038,.028),(-.04,.223,.042,.023),
                (-.041,.275,.031,.021),(-.014,.345,.028,.020),(.031,.412,.025,.019),
                (.088,.47,.022,.018),(.147,.524,.019,.015),(.186,.578,.015,.014),
                (.204,.623,.012,.012),(BRACE,.672,.009,.011),(.184,.704,.002,.003)],
               [dusk,gilt,oak,core,leaf,gilt,dusk,gilt,leaf,core,oak,gilt])
        scroll([(-.018,.136,.018,.024),(-.064,.183,.026,.029),(-.087,.219,.021,.024),
                (-.099,.266,.015,.018),(-.091,.32,.001,.002)],
               [gilt,rim,leaf,leaf,gilt,dusk])
        scroll([(-.034,.231,.016,.025),(-.021,.289,.016,.027),(.005,.346,.012,.024),
                (.047,.404,.007,.021),(.117,.498,.001,.001)],
               [rim,gilt,glass,leaf,gilt,dusk])
        scroll([(.163,.556,.014,.018),(.202,.609,.019,.017),
                (BRACE,.669,.014,.015),(.183,.702,.005,.006),(.171,.716,.001,.001)],
               [gilt,rim,gilt,dusk,leaf,gilt])
        # Faceted central cabochon nested inside a golden lozenge.
        for sign in [-1,1]:
            for radius,depth,tones in [(.037,.035,[gilt,rim,dusk,gilt]),
                                       (.026,.048,[light,glass,leaf,glass])]:
                sweep([[(-.041*w+radius*r*cos(i*pi/4),sign*y*depth,
                         side*.225*l+radius*r*1.46*sin(i*pi/4)) for i in range(8)]
                       for r,y in [(1,.43),(.94,.79),(.58,.96),(.13,1)]],tones)
        # End loops and string. Only the centre travels with BowNock.
        spindle(tip-V((0,0,.012)),tip+V((0,0,.012)),
                [(0,.011),(.23,.017),(.78,.017),(1,.011)],[rim,gilt],key)
        spindle(tip,REST,[(0,.0033),(1,.0033)],[rim,light],
                lambda j:{NOCK if j else key:1.},8)

    spindle(REST-V((0,0,.021)),REST+V((0,0,.021)),
            [(0,.005),(.29,.009),(.72,.009),(1,.005)],[gilt,oak],NOCK)
    # Rest shelf sits to the near side of the riser. Arrow moves independently.
    spindle((0,0,.07),(0,-.045,.07),[(0,.01),(1,.008)],[gilt,dusk])
    shaft = V((-.70,0,0))
    spindle(REST,REST+shaft,[(0,.008),(.16,.0067),(.92,.0062),(1,.007)],
            [oak,core,oak,rim],ARROW,8)
    spindle(REST+shaft*.93,REST+shaft*1.015,[(0,.009),(.38,.012),(1,.009)],
            [gilt,dusk],ARROW)
    sweep([[REST+V((-dist,depth*v,rad*u)) for u,v in ((-1,0),(0,-1),(1,0),(0,1))]
           for dist,depth,rad in [(.676,.006,.034),(.71,.015,.026),(.785,.001,.001)]],
          [metal,rim,gilt,metal],ARROW)
    for i in range(3):
        a = 2*pi*i/3
        v,u = V((0,cos(a),sin(a))),V((0,-sin(a),cos(a)))
        sweep([[REST+V((-x,0,0))+v*height*t+u*d
                for t,d in ((0,-.002),(1,-.001),(1,.001),(0,.002))]
               for x,height in [(.038,.009),(.055,.024),(.119,.017),(.164,.006)]],
              [leaf,rim,glass,leaf],ARROW)

    mesh = bpy.data.meshes.new('Leafspring')
    mesh.from_pydata(verts,[],faces)
    for mat in mats:
        mesh.materials.append(mat)
    for polygon,index in zip(mesh.polygons,ids):
        polygon.material_index = index
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    uv = mesh.uv_layers.new()
    for poly in mesh.polygons:
        axis = max(range(3),key=lambda i:abs(poly.normal[i]))
        for index in poly.loop_indices:
            v = mesh.vertices[mesh.loops[index].vertex_index].co
            uv.data[index].uv = tuple(.5+.54*v[i] for i in range(3) if i!=axis)
    obj = bpy.data.objects.new(spec.get('id','Leafspring'),mesh)
    bpy.context.collection.objects.link(obj)
    groups = {k:obj.vertex_groups.new(name=k) for k in (PIVOT,NOCK,ARROW,*FLEX)}
    for index,row in enumerate(weights):
        for key,weight in row.items():
            if weight>0:
                groups[key].add([index],weight,'REPLACE')
    obj['item_id'] = obj.name
    obj['weapon'] = 'bow'
    obj['axis'] = '+Z'
    obj['tip'] = [.171,0,.716*l]
    obj['nock'] = list(REST)
    obj['shot_direction'] = [-1.,0.,0.]
    obj['socket'] = PIVOT
    obj['builder'] = 'leafspring.1'
    bpy.context.view_layer.update()
    return obj


def attach(ctx,kind='bow'):
    obj = blade(dict(ctx['spec'],id='Leafspring_bow'),kind)
    obj.data.transform(Matrix.Scale(ctx['scale'],4) @ Matrix.Translation(ctx['bones'][PIVOT][0]))
    obj['part'] = obj['region'] = 'bow'
    obj['mesh_id'] = obj.name
    ctx['parts'].append((obj,PIVOT,0,None,0,[]))
    return obj


def smooth(t):
    t = min(1,max(0,t))
    return t*t*(3-2*t)


def timing(name,f,length):
    if name not in SHOTS:
        return 0.,0.,0.,0.
    contact,full,fire,recover,*_ = SHOTS[name]
    ready = smooth(f/contact)*(1-smooth((f-recover)/(length-recover)))
    aim = smooth((f-contact)/(full-contact))*(1-smooth((f-fire-1)/(recover-fire-1)))
    pull = smooth((f-contact)/(full-contact))*(1-smooth((f-fire+1)/2))
    recoil = smooth((f-fire+1)/2)*(1-smooth((f-fire-1)/(recover-fire-1)))
    return ready,aim,pull,recoil


def shoot(name,f,length,drop,pose,rest,bones,offset):
    """Two-bone FK solve in armature space. All channels bake without constraints."""
    def q(k):
        return rest[k] @ pose[k].rotation_quaternion @ rest[k].inverted()
    def steer(key,relative):
        pose[key].rotation_quaternion = rest[key].inverted() @ relative @ rest[key]
    chest = q('Spine') @ q('Chest')
    spine = bones['Spine'][0]
    base = spine+V((0,0,drop))+q('Spine')@(bones['Chest'][0]-spine)

    def arm(side,goal,pole,hand_rotation):
        arm,fore,hand = [k+side for k in ('UpperArm','Forearm','Hand')]
        a,b = bones[arm][:2]
        c,e = bones[hand][:2]
        start = base+chest@(a-bones['Chest'][0])
        grip = hand_rotation @ ((e-c)*.5)
        axis = goal-grip-start
        p,r = (b-a).length,(c-b).length
        d = min(p+r-.0002,max(.04,axis.length))
        direction = axis.normalized()
        along = (d*d+p*p-r*r)/(2*d)
        bend = (pole-direction*pole.dot(direction)).normalized()
        elbow = start+direction*along+bend*sqrt(max(0,p*p-along*along))
        wrist = start+direction*d
        qa = (b-a).rotation_difference(elbow-start)
        qb = (c-b).rotation_difference(wrist-elbow)
        steer(arm,chest.inverted()@qa)
        steer(fore,qa.inverted()@qb)
        steer(hand,qb.inverted()@hand_rotation)
        return wrist+grip

    angle = 2*pi*f/length
    ready,aim,pull,recoil = timing(name,f,length)
    shot = SHOTS.get(name)
    distance,pitch,cant = shot[4:7] if shot else (BRACE,0,0)
    run = 1 if name=='Run' else .56 if name=='Walk' else 0
    launch = max(0,1-((f-18)/12)**2) if name=='Jump' else 0
    carry = V((-.458,-.338-run*(.064+.042*cos(angle)),.973+.021*sin(angle)+.118*launch))
    guard = V((-.238,-.384,1.046))
    target = V((-.527,-.432,1.146+.0076*pitch+.023*recoil))
    center = carry.lerp(guard,ready).lerp(target,aim)+V((0,0,drop))
    roll = (14+10*run+8*launch)*(1-ready)+18*(ready-aim)+cant*aim
    elevation = -10*(1-ready)+pitch*aim+4*recoil
    yaw = -8*(1-ready)+7*aim
    bow = Euler(tuple(map(radians,(roll,elevation,yaw)))).to_quaternion()
    right = bow @ Euler((-.29,.57,.16)).to_quaternion()
    grip = arm('.R',center,V((-.64,.48,-1)),right)
    steer(PIVOT,right.inverted()@bow)
    # Flex the tips inward enough to preserve both halves of the string.
    travel = pull*(distance-BRACE)
    flex = travel*.34
    for key in FLEX:
        dz = bones[key][0].z-bones[NOCK][0].z
        rest_span = abs(dz)
        compression = rest_span-sqrt(max(0,dz*dz-(travel-flex)**2))
        offset(key,V((flex,0,-compression if dz>0 else compression)))
    offset(NOCK,V((travel,0,0)))
    # Advance along the shaft at release. Shrink after the visible flight,
    # then reset under the hand at recovery for the next shot.
    arrow = travel
    size = 1.
    if shot and f>=shot[2]:
        dt = f-shot[2]
        if dt<=3:
            arrow = min(travel-.070,distance-BRACE-.226*(dt+1))
        else:
            arrow = 0.
        size = .001+.999*(1-smooth((dt-2)/1)+smooth((f-shot[3])/2))
    offset(ARROW,V((arrow,0,0)))
    pose[ARROW].scale = (size,)*3
    pose[ARROW].keyframe_insert(data_path='scale',frame=f,group=ARROW)
    for key in (*FLEX,NOCK,ARROW):
        pose[key].keyframe_insert(data_path='location',frame=f,group=key)
    loose = V((.383,-.183+.13*run*cos(angle),.768+.08*run+.14*launch+drop))
    anchor = grip + bow @ (REST+V(((distance-BRACE)*aim+.024+.079*recoil,.005,0)))
    hand = Euler((.03+.29*recoil,-.44*ready,-1.52*ready-.36*recoil)).to_quaternion()
    actual = arm('.L',loose.lerp(anchor,ready),V((1,.21,-.62+.49*aim)),hand)
    if shot and shot[0]<=f<shot[2]:
        return (actual-anchor).length
    return None
