"""Procedural stylised adventurers, metres, front -Y. Run in a fresh scene."""
import json
import unicodedata
from math import sin, cos, pi, radians, sqrt
from mathutils import Vector as V, Euler
import bpy

ROLES = {
    "mage": ("mage","staff"), "phap_su": ("mage","staff"), "wizard": ("mage","staff"),
    "healer": ("healer","staff"), "warrior": ("warrior","sword"),
    "kiem_si": ("warrior","sword"), "knight": ("warrior","sword"),
    "swordsman": ("warrior","sword"), "assassin": ("assassin","daggers"),
    "sat_thu": ("assassin","daggers"), "fighter": ("fighter","unarmed"),
    "dau_si": ("fighter","unarmed"), "tank": ("tank","shield"),
    "thuong_si": ("lancer","spear"), "lancer": ("lancer","spear")
}
DURATIONS = dict(zip("""Idle Idle_02 Walk Walk_Backward Run Sprint Strafe_Left Strafe_Right
Jump_Start Jump_Loop Jump_Land Jump Fall Combat_Idle Attack_01 Attack_02 Attack_03
Combo_Attack Heavy_Attack Skill_01 Skill_02 Skill_03 Ultimate Block Dodge Dash
Hit Hit_Front Hit_Back Stun Knockback Death Respawn Wave Sit Talk Pick_Up Victory""".split(),
[90,110,30,34,20,16,26,26,10,20,10,36,26,54,24,28,40,78,48,40,50,60,78,26,20,16,
16,18,18,44,32,48,50,44,52,60,44,64]))
WALK = dict(Walk=(0,-1,.9),Walk_Backward=(0,1,.68),Run=(0,-1,1.8),
            Sprint=(0,-1,2.5),Strafe_Left=(1,0,.56),Strafe_Right=(-1,0,.56))
HITS = dict(Attack_01=[10],Attack_02=[11],Attack_03=[21],Combo_Attack=[10,32,59],
            Heavy_Attack=[28],Skill_01=[21],Skill_02=[24],Skill_03=[36],Ultimate=[49])

def write(path,data):
    path.write_text(json.dumps(data,indent=2,ensure_ascii=False),encoding="utf8")

def slug(s):
    s=unicodedata.normalize("NFD",s.lower().replace("đ","d"))
    return "_".join("".join(c for c in s if not unicodedata.combining(c)).split())

def layout(width,head):
    bones={}
    def put(n,a,b,p=None):
        bones[n]=(V(a),V(b),p)
    put("Root",(0,0,0),(0,0,.18))
    put("Hips",(0,0,.80),(0,0,.95),"Root")
    put("Spine",(0,0,.95),(0,0,1.10),"Hips")
    put("Chest",(0,0,1.10),(0,0,1.29),"Spine")
    put("Neck",(0,0,1.29),(0,0,1.36),"Chest")
    put("Head",(0,0,1.36),(0,0,1.36+.30*head),"Neck")
    put("Hair",(0,.14*head,1.49),(0,.20*head,1.18),"Head")
    for key,n,start,step in (("Cape",4,(0,.11,1.25),(0,.055,-.215)),
                             ("Scarf",2,(0,.14,1.31),(.1,.085,-.11))):
        a=V(start)
        for j in range(n):
            put(key+str(j+1),a,a+V(step),key+str(j) if j else "Chest")
            a=a+V(step)
    for s,t in [(-1,".R"),(1,".L")]:
        x=s*.195*width
        a=(x,0,1.21)
        b=(x+s*.144,-.015,.994)
        c=(x+s*.29,-.055,.79)
        e=(x+s*.351,-.085,.696)
        put("Shoulder"+t,(0,0,1.23),a,"Chest")
        put("UpperArm"+t,a,b,"Shoulder"+t)
        put("Forearm"+t,b,c,"UpperArm"+t)
        put("Hand"+t,c,e,"Forearm"+t)
        if s<0:
            p=(V(c)+V(e))*.5
            put("Weapon_R",p,p+V((0,-.12,0)),"Hand.R")
        x=s*.102*width
        put("Thigh"+t,(x,0,.825),(x,-.052,.466),"Hips")
        put("Shin"+t,(x,-.052,.466),(x,0,.112),"Thigh"+t)
        put("Foot"+t,(x,0,.112),(x,-.119,.054),"Shin"+t)
        put("Toe"+t,(x,-.119,.054),(x,-.189,.054),"Foot"+t)
        put("IK"+t,(x,0,.112),(x,-.119,.054),"Root")
        put("Pole"+t,(x,-.47,.466),(x,-.57,.466),"Root")
    return bones

def palette(d,colors):
    fallback=["#3c3774","#99478b","#f7bd51","#5fecfa","#332337","#edab88"]
    colors=list(colors)+fallback[len(colors):]
    colors=colors[:6]+["#1b1429","#fff6ec","#483246","#abc8e1"]
    mats=[]
    for i,color in enumerate(colors):
        col=tuple((int(color[k:k+2],16)/255)**2.2 for k in (1,3,5))+(1.,)
        mat=bpy.data.materials.new("Dye_%02d"%i)
        mat.use_nodes=True
        mat.diffuse_color=col
        bs=mat.node_tree.nodes.get("Principled BSDF")
        bs.inputs["Base Color"].default_value=col
        bs.inputs["Metallic"].default_value=.68 if i in (2,9) else 0.
        bs.inputs["Roughness"].default_value=.34 if i in (2,3,9) else .74
        if i==3:
            bs.inputs["Emission Color"].default_value=col
            bs.inputs["Emission Strength"].default_value=.4
        im=bpy.data.images.new("Weave_%02d"%i,32,32)
        im.colorspace_settings.name="sRGB"
        im.pixels.foreach_set([v for j in range(1024) for v in
             tuple(c**(1/2.2)*(.96+.04*((j+j//32)%2)) for c in col[:3])+(1,)])
        im.filepath_raw=str(d/"Textures"/(im.name+".png"))
        im.file_format="PNG"
        im.save()
        im.pack()
        node=mat.node_tree.nodes.new("ShaderNodeTexImage")
        node.image=im
        node.location=(-420,300)
        mat.node_tree.links.new(node.outputs["Color"],bs.inputs["Base Color"])
        mats.append(mat)
    return mats

def build(d,spec):
    detail=spec.get('quality')=='detail'
    if detail:
        from detail_catalog import validate_pair
        validate_pair(spec)
    cfg=spec.copy() if detail else {**spec.get("reference_analysis",{}),**spec}
    role=(cfg['profession'],cfg['weapon']) if detail else ROLES.get(slug(cfg["profession"]))
    if not role:
        raise ValueError("needs_analysis: profession")
    job,default=role
    weapon=cfg.get("weapon",default)
    if not detail and weapon!=default:
        raise ValueError("needs_analysis: matching weapon motion required")
    w=float(cfg.get("build_scale",1.16 if job in ("tank","fighter") else 1))
    h=float(cfg.get("head_scale",1))
    scale=float(cfg.get("height_m",1.7))/(1.36+.34*h)
    if not (.8<=w<=1.25 and .75<=h<=1.35 and scale>0):
        raise ValueError("needs_analysis: proportions")
    if detail and cfg.get('body')=='slender':
        w*=.88
    clips=cfg.get("clips","full")
    if clips=="full" or not clips:
        clips=list(DURATIONS)
    if isinstance(clips,str):
        clips=clips.split(",")
    if set(clips)-DURATIONS.keys() or len(set(clips))!=len(clips):
        raise ValueError("unknown or repeated clip")
    scene=bpy.context.scene
    if bpy.data.actions or bpy.data.objects.get("Rig"):
        raise RuntimeError("fresh Blender session required")
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete()
    scene.unit_settings.system="METRIC"
    scene.unit_settings.scale_length=1
    scene.render.fps=30
    scene.render.fps_base=1
    scene.frame_start=0
    bpy.context.preferences.filepaths.save_version=0
    bones=layout(w,h)
    if detail and weapon=='bow':
        from modeling.bow import rig_points
        rig_points(bones,spec)
    parts=[]
    def save(name,copy=True):
        bpy.ops.wm.save_as_mainfile(filepath=str(d/"Blender"/(name+".blend")),copy=copy)

    def tube(label,bone,part,color,a,b,profile,n=16,blend=None):
        # Elliptical rings perpendicular to the segment. One seamed UV chart
        # for the barrel, two separate projected discs for end caps.
        a,b=V(a),V(b)
        z=(b-a).normalized()
        u=V((0,1,0)).cross(z)
        if u.length<.001:
            u=V((1,0,0)).cross(z)
        u.normalize()
        v=z.cross(u)
        vertices=[]
        faces=[]
        uv=[]
        for k,(t,rx,ry) in enumerate(profile):
            for i in range(n):
                angle=2*pi*i/n
                vertices.append((a.lerp(b,t)+u*rx*cos(angle)+v*ry*sin(angle))*scale)
                if k:
                    m=(k-1)*n
                    j=(i+1)%n
                    faces.append((m+i,m+j,m+j+n,m+i+n))
                    uv.extend((.02+.96*x/n,.02+.64*y/(len(profile)-1))
                              for x,y in [(i,k-1),(i+1,k-1),(i+1,k),(i,k)])
        for end in (0,1):
            indices=list(range(n)) if end else list(reversed(range(n)))
            faces.append(tuple(end*n*(len(profile)-1)+i for i in indices))
            uv.extend((.25+.5*end+.14*cos(2*pi*i/n),.83+.14*sin(2*pi*i/n)) for i in indices)
        label=label+"_%03d"%len(parts)
        mesh=bpy.data.meshes.new(label)
        mesh.from_pydata(vertices,[],faces)
        mesh.update()
        layer=mesh.uv_layers.new()
        for loop,co in zip(layer.data,uv):
            loop.uv=co
        ob=bpy.data.objects.new(label,mesh)
        scene.collection.objects.link(ob)
        ob["part"]=part
        ob["region"]=part
        ob["mesh_id"]=label
        ob["socket"]=bone
        parts.append((ob,bone,color,blend,n,profile))
        return ob

    def egg(label,bone,part,color,c,r,n=16):
        axis=V((0,0,r[2]))
        rings=[]
        for i in range(n//2+1):
            a=(i*2/n-.5)*3.06
            rings.append(((sin(a)+1)*.5,cos(a)*r[0],cos(a)*r[1]))
        return tube(label,bone,part,color,V(c)-axis,V(c)+axis,rings,n)

    def rod(label,bone,part,col,a,b,r,s=None,n=12):
        s=s if s is not None else r
        return tube(label,bone,part,col,a,b,[(0,r,r),(1,s,s)],n)

    def morph(ob,name,fn):
        ob.shape_key_add(name="Basis")
        key=ob.shape_key_add(name=name,from_mix=False)
        key.value=0.0
        ob.active_shape_key_index=0
        for p in key.data:
            p.co=V(fn(*(p.co/scale)))*scale

    magic=job in ("mage","healer")
    hair=cfg.get("hair","long" if magic else "short")
    if detail:
        from modeling.character import build_character
        build_character(locals())
    else:
        egg("Pelvis","Hips","base",8,(0,0,.82),(.175*w,.128,.139))
        tube("Doublet","Spine","torso",0,(0,0,.82),(0,0,1.265),
             [(0,.166*w,.123),(.25,.138*w,.105),(.48,.149*w,.111),
              (.75,.209*w,.136),(.91,.205*w,.118),(1,.108*w,.099)],24,"Chest")
        rod("Neck","Neck","neck",5,(0,0,1.23),(0,0,1.41),.079,.071)
        tube("Coat","Hips","belt",0,(0,0,.61 if magic else .718),(0,0,.932),
             [(0,.244*w,.185),(.13,.242*w,.182),(.72,.187*w,.155),(1,.16*w,.133)],24)
        egg("Sash","Spine","belt",8,(0,0,.918),(.183*w,.146,.06))
        egg("Seal","Spine","belt",2,(0,-.146,.917),(.054,.022,.051),8)
        egg("Opal","Spine","belt",3,(0,-.166,.917),(.025,.012,.029),8)
        if not magic:
            tube("Cuirass","Chest","chest",9,(0,0,.986),(0,0,1.25),
                 [(0,.153*w,.117),(.27,.175*w,.136),(.71,.227*w,.159),(1,.162*w,.123)],12)
        egg("Mantle","Chest","scarf",1,(0,0,1.262),(.24*w,.174,.075))
        egg("Collar","Chest","scarf",0,(0,.019,1.307),(.166,.144,.061))
        egg("Clasp","Chest","scarf",2,(0,-.172,1.241),(.052,.025,.058),10)
        egg("Star","Chest","scarf",3,(0,-.19,1.241),(.034,.016,.042),8)
        for i in range(1,3):
            key="Scarf"+str(i)
            tube("Tail",key,"scarf",1,*bones[key][:2],[(0,.058,.015),(1,.047,.013)])
        if cfg.get("cape",job!="assassin"):
            for i in range(1,5):
                key="Cape"+str(i)
                a,b,_=bones[key]
                u=.178+(i-1)*.037
                tube("Cape",key,"cape",1,a,b, [(-.06,u,.05),(.47,u+.018,.046),(1.06,u+.04,.04)],24)
                for sign in (-1,1):
                    rod("Braid",key,"cape",2,a+V((sign*u,0,0)),b+V((sign*(u+.037),0,0)),.009)
        def face(c):
            return V((0,0,1.36))+V(c)*h
        def size(*r):
            return V(r)*h
        egg("Face","Head","head",5,face((0,-.007,.145)),size(.168,.151,.176),32)
        if hair!="bald":
            egg("Crown","Head","hairBack",4,face((0,.025,.22)),size(.186,.163,.12),24)
            egg("Nape","Head","hairBack",4,face((0,.071,.146)),size(.178,.124,.144),24)
            for i in range(-3,4):
                x=i*.044
                y=-.149+.052*(i/3)**2
                rod("Fringe","Head","hairFront",4,face((x,y+.054,.267-.002*i*i)),
                    face((x-.028,y,.198-.007*i*i)),.048*h,.005*h)
            if hair=="long":
                for i in range(-2,3):
                    rod("Lock","Hair","hairBack",4,face((i*.059,.135,.17)),
                        face((i*.075,.245,-.285+.026*i*i)),.069*h,.014*h)
        if cfg.get("hat",job=="mage"):
            egg("Brim","Head","hat",0,face((0,.022,.29)),size(.329,.278,.035),32)
            tube("Hat","Head","hat",0,face((0,.025,.29)),face((.084,.067,.61)),
                 [(0,.192*h,.18*h),(.35,.144*h,.137*h),(.79,.073*h,.07*h),(1,.044*h,.04*h)],24)
            rod("Tip","Head","hat",0,face((.079,.065,.589)),face((.221,.099,.563)),.058*h,.003*h)
            rod("Band","Head","hat",2,face((0,.023,.32)),face((.011,.03,.351)),.19*h,.18*h,24)
        for s,t in [(-1,".R"),(1,".L")]:
            egg("Ear","Head","head",5,face((s*.165,0,.129)),size(.037,.025,.052))
            for label,col,y,rx,rz,dx,dz in (("Lash",6,-.143,.044,.049,0,.003),
                                           ("White",7,-.147,.039,.043,0,0),
                                           ("Iris",3,-.159,.026,.038,-.005,0),
                                           ("Pupil",6,-.168,.015,.028,-.007,0),
                                           ("Glint",7,-.179,.008,.009,-.011,.017)):
                eye=egg(label,"Head","eyes",col,face((s*(.065+dx),y-.011,.122+dz)),size(rx,.012,rz))
                center=1.36+.122*h
                morph(eye,"Blink",lambda x,y,z:(x,y,center+.06*(z-center)))
            brow=rod("Brow","Head","face",4,face((s*.027,-.155,.175)),
                     face((s*.097,-.134,.188)),.009*h,.005*h)
            morph(brow,"Surprise",lambda x,y,z:(x,y,z+.018*h))
            arm="UpperArm"+t
            fore="Forearm"+t
            hand="Hand"+t
            thigh="Thigh"+t
            shin="Shin"+t
            foot="Foot"+t
            a,b,_=bones[arm]
            c,e,_=bones[hand]
            side=t[-1]
            egg("Sleeve",arm,"arm"+side,0,a,(.103,.103,.106))
            tube("Arm",arm,"arm"+side,0,a,b,[(0,.086,.082),(.54,.078,.08),(1.08,.062,.064)])
            egg("Pauldron",arm,"shoulder"+side,1 if magic else 9,a+V((s*.024,0,.02)),
                (.119,.135,.102),16)
            egg("Rim",arm,"shoulder"+side,2,a+V((s*.027,0,-.012)),(.12,.136,.039))
            tube("Cuff",fore,"arm"+side,1,b,c,[(-.08,.065,.068),(.33,.076,.08),
                (.89,.103 if magic else .059,.103 if magic else .059),(1,.071,.07)])
            rod("Trim",fore,"glove"+side,2,b.lerp(c,.84),b.lerp(c,.93),.105 if magic else .071)
            p=c.lerp(e,.5)
            egg("Palm",hand,"glove"+side,8,p,(.062,.056,.069))
            for j in range(4):
                finger=p+V((s*.022,(j-1.5)*.024,-.028))
                egg("Finger",hand,"glove"+side,8,finger,(.041,.016,.038),10)
            egg("Thumb",hand,"glove"+side,8,p+V((-s*.026,-.04,.003)),(.027,.03,.037))
            q,r,_=bones[thigh]
            ankle=bones[foot][0]
            rod("Leg",thigh,"leg"+side,8,q,r,.096,.074)
            egg("Knee",shin,"leg"+side,8,r,(.076,.082,.081))
            rod("Shin",shin,"leg"+side,8,r,ankle,.071,.048)
            rod("Boot",shin,"boot"+side,0,r.lerp(ankle,.18),ankle,.09,.071)
            rod("Band",shin,"boot"+side,2,r.lerp(ankle,.17),r.lerp(ankle,.24),.094)
            egg("Shoe",foot,"boot"+side,8,(ankle.x,-.037,.083),(.086,.135,.083))
            egg("Toe","Toe"+t,"boot"+side,0,(ankle.x,-.133,.057),(.087,.092,.057))
            if s>0 and weapon=="shield":
                egg("Shield",hand,"shield",9,p+V((0,-.088,.023)),(.245,.063,.318))
                egg("Boss",hand,"shield",2,p+V((0,-.148,.023)),(.084,.031,.084))
            if weapon=="unarmed" or (s>0 and weapon!="daggers"):
                continue
            pivot=hand if s>0 else "Weapon_R"
            part="off_hand" if s>0 else "sword"
            if weapon in ("staff","spear"):
                z=V((0,-.16,.987))
                rod("Shaft",pivot,part,8,p-z*.604,p+z*.69,.022)
                for j in (-.59,.53,.66):
                    rod("Ring",pivot,part,2,p+z*j,p+z*(j+.03),.037)
                hub=p+z*.806
                if weapon=="staff":
                    egg("Core",pivot,part,3,hub,(.078,.078,.109),10)
                    for j in (-1,1):
                        edge=hub+V((j*.107,0,0))
                        rod("Fork",pivot,part,2,p+z*.67,edge,.035,.019)
                        rod("Prong",pivot,part,2,edge,edge+V((-j*.056,0,.125)),.019,.001)
                else:
                    rod("Spear",pivot,part,9,p+z*.68,p+z*.976,.067,.001,6)
            else:
                z=V((0,-.92,.39))
                rod("Grip",pivot,part,8,p-z*.125,p+z*.124,.021)
                origin=p+z*.1
                rod("Guard",pivot,part,2,origin-V((.12,0,0)),origin+V((.12,0,0)),.023)
                tube("Blade",pivot,part,9,origin,origin+z*(.29 if weapon=="daggers" else .68),
                     [(0,.044,.016),(.12,.065,.018),(.83,.045,.013),(1,.001,.001)],4)
        mouth=egg("Mouth","Head","face",6,face((0,-.144,.067)),size(.031,.009,.006))
        morph(mouth,"Talk",lambda x,y,z:(x,y,z*3-2*(1.36+.067*h)))
    # Neutral source and export, independent of Blender's active key.
    for ob,*_ in parts:
        if ob.data.shape_keys:
            for k in list(ob.data.shape_keys.key_blocks)[1:]:
                k.value=0
            ob.show_only_shape_key=False
            ob.active_shape_key_index=0
    save("01_Blockout")
    mats=palette(d,cfg["palette"])
    for ob,bone,col,*_ in parts:
        if not ob.data.materials:
            ob.data.materials.append(mats[col])
    if detail:
        from detail_catalog import weapon_module
        weapon_module(weapon).attach(locals(),weapon)
    save("02_Materials")
    rig=bpy.data.objects.new("Rig",bpy.data.armatures.new("Skeleton"))
    scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active=rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    for name,(a,b,parent) in bones.items():
        eb=rig.data.edit_bones.new(name)
        eb.head,eb.tail=a*scale,b*scale
        if parent:
            eb.parent=rig.data.edit_bones[parent]
        eb.use_deform=not name.startswith(("IK.","Pole."))
    bpy.ops.object.mode_set(mode="OBJECT")
    for ob,bone,col,blend,n,profile in parts:
        ob.parent=rig
        mod=ob.modifiers.new("Skin","ARMATURE")
        mod.object=rig
        if ob.get('weapon')=='bow':
            # Limb, string and arrow skinning share one mesh.
            if not all(any(g.weight>0 for g in v.groups) for v in ob.data.vertices):
                raise ValueError("bow contains unbound vertices")
            continue
        vg=ob.vertex_groups.new(name=bone)
        if blend:
            upper=ob.vertex_groups.new(name=blend)
            for i,(t,*_) in enumerate(profile):
                ids=list(range(i*n,i*n+n))
                weight=min(1,max(0,(t-.34)*2))
                vg.add(ids,1-weight,"REPLACE")
                upper.add(ids,weight,"REPLACE")
        else:
            vg.add(list(range(len(ob.data.vertices))),1,"REPLACE")
    pb=rig.pose.bones
    for t in (".L",".R"):
        ik=pb["Shin"+t].constraints.new("IK")
        ik.target=ik.pole_target=rig
        ik.subtarget="IK"+t
        ik.pole_subtarget="Pole"+t
        ik.chain_count=2
        ik.use_stretch=False
        ik.influence=0
    for key,angles in cfg.get("reference_pose",{}).items():
        pb[key].rotation_quaternion=Euler(tuple(map(radians,angles))).to_quaternion()
    bpy.context.view_layer.update()
    save("03_Rig")
    for bone in pb:
        bone.rotation_quaternion.identity()
    lod=[]
    for level,ratio in enumerate((1,.62,.34)):
        mods=[]
        for ob,*_ in parts:
            if level and not ob.data.shape_keys and len(ob.data.vertices)>45 and not ob.name.startswith(("Finger","Grip","Thumb")):
                mod=ob.modifiers.new("LOD","DECIMATE")
                mod.ratio=ratio
                mods.append((ob,mod))
        dg=bpy.context.evaluated_depsgraph_get()
        counts={}
        for ob,*_ in parts:
            mesh=ob.evaluated_get(dg).data
            counts[ob.name]=sum(len(f.vertices)-2 for f in mesh.polygons)
        if min(counts.values())==0:
            raise ValueError("LOD removed component")
        lod.append(dict(level=level,triangles=sum(counts.values()),materials=len({m.name for ob,*_ in parts for m in ob.data.materials if m}),parts=counts))
        if level:
            save("LOD"+str(level))
        for ob,mod in mods:
            ob.modifiers.remove(mod)
    write(d/"QA"/"lod.json",lod)
    rig.animation_data_create()
    records=[animate(rig,name,bones,scale,job) for name in clips]
    rig.animation_data.action=bpy.data.actions[clips[0]]
    scene.frame_end=DURATIONS[clips[0]]
    scene.frame_set(0)
    write(d/"animations.json",dict(character=cfg["id"],animations=records))
    save(cfg["id"],False)
    pts=[tuple(p) for ob,*_ in parts for p in ob.bound_box]
    return dict(dimensions_m=[max(v)-min(v) for v in zip(*pts)],pivot=[0,0,0])

def animate(rig,name,bones,scale,job):
    action=bpy.data.actions.new(name)
    action.use_fake_user=True
    rig.animation_data.action=action
    pose=rig.pose.bones
    length=DURATIONS[name]
    loop=name in WALK or name in ("Idle","Idle_02","Combat_Idle","Jump_Loop","Fall","Talk","Stun")
    dx,dy,speed=WALK.get(name,(0,0,0))
    speed*=scale
    archery=job=='archer'
    shot=None
    gaps=[]
    if archery:
        from modeling.bow import SHOTS, shoot, timing
        shot=SHOTS.get(name)
    hits=[shot[2]] if shot else HITS.get(name,[])
    contacts={"L":[0],"R":[length//2]} if speed else None
    slip=[]
    previous={}
    magic=job in ("mage","healer")
    impact="heal" if job=="healer" else "cast" if magic else "strike"
    socket="Hand.R" if job=="fighter" else "Weapon_R"
    events=[dict(frame=f,type=impact,socket=socket) for f in hits]
    if shot:
        start,full,fire,recover=shot[:4]
        events=[dict(frame=start,type='draw_start',socket='BowNock'),
                dict(frame=fire,type='release',socket='Arrow'),
                dict(frame=recover,type='recovery',socket='Weapon_R')]
        for ev in events:
            action.pose_markers.new(ev['type']).frame=ev['frame']
    if speed:
        events.extend(dict(frame=v[0],type="step",socket="Foot."+s) for s,v in contacts.items())
    if name=="Jump":
        events=[dict(frame=6,type="takeoff",socket="Hips"),dict(frame=30,type="land",socket="Hips")]
    rest={k:rig.data.bones[k].matrix_local.to_quaternion() for k in bones}
    driven=[k for k in bones if not k.startswith(("Shoulder","Toe","Pole","IK","Neck","Root"))]
    last={}
    def rot(k,x=0,y=0,z=0):
        pose[k].rotation_quaternion=rest[k].inverted() @ Euler(tuple(map(radians,(x,y,z)))).to_quaternion() @ rest[k]
    def offset(k,v):
        pose[k].location=rest[k].inverted() @ (v*scale)
    for f in range(length+1):
        t=f/length
        a=2*pi*t
        wave=sin(a)
        pulse=sin(pi*t)**2
        lean=turn=side=lift=reach=0
        r=l=0
        curl=5
        breath=.005*(cos(a)-1)
        drop=breath
        if speed:
            fast=name in ("Run","Sprint")
            lean=17 if fast else 6
            drop=-(.05 if fast else .036)-.019*cos(2*a)
            r=(42 if fast else 22)*cos(a)
            l=-r
            curl=50 if fast else 14
            turn=7*cos(a)
            if dx:
                side=dx*7
                r,l=14,-10
        elif name in ("Idle","Idle_02","Combat_Idle"):
            turn=wave*(14 if name=="Idle_02" else 3)
            side=wave*3
            if name=="Combat_Idle":
                curl=42
                lean=9+wave*3
                drop-=.049
                l=23
            if name=="Idle_02":
                l=pulse*72
        elif name.startswith("Jump") or name=="Fall":
            if name=="Jump":
                flight=max(0,1-((f-18)/12)**2)
                drop=.46*flight-.115*(sin(pi*f/6)**2 if f<6 or f>30 else 0)
                lift=.103*flight
            elif name=="Jump_Start":
                drop=-.11*pulse
                lift=t*.09
            elif name=="Jump_Land":
                drop=-.126*pulse
                lift=(1-t)*.09
            else:
                lift=.086+.018*wave
            lean=-drop*55
            r=l=lift*(940 if name=="Fall" else 490)
        elif shot:
            ready,aim,pull,kick=timing(name,f,length)
            turn=shot[7]*aim+4*kick
            lean=(5*ready-7*aim if name=='Attack_03' else 4*ready+2*kick)
            side=(-4 if name=='Attack_01' else 2)*aim
            drop=-.031*ready-(.025 if name=='Attack_01' else .012)*aim
        elif hits:
            index=list(HITS).index(name)
            beat=min(range(len(hits)),key=lambda i:abs(f-hits[i]))
            dt=f-hits[beat]
            variant=beat if name=="Combo_Attack" else index
            wind=max(0,1-abs(dt+5)/5)*min(1,f/4)
            strike=max(0,1-abs(dt)/8)
            energy=(wind+strike)*min(1,f/4,(length-f)/4)
            sign=(-1)**variant
            turn=sign*(32*wind-41*strike)
            lean=(12+index)*strike-9*wind
            drop=-.078*energy
            r=(95 if magic else 69)*strike+(113 if variant in (2,4,7) else -32)*wind
            curl=7+37*wind
            l=energy*(58+variant*5) if magic else -r*.45
            if job=="assassin" and variant%2:
                l,r=r,l
            if job=="fighter" and variant==2:
                lift=.32*strike
                reach=-.36*strike
            if job=="lancer":
                r=90*strike+25*wind
            if job=="tank":
                l=72*strike
            if index>=5:
                side=(index-6)*11*energy
                l+=31*sin(a*2)*energy
                r+=17*index*wind/5
            if name=="Ultimate":
                r=l=142*wind+89*strike
                drop+=.23*pulse
        elif name=="Block":
            l=78*pulse
            r=34*pulse
            curl+=53*pulse
            drop-=.11*pulse
        elif name in ("Dodge","Dash"):
            side=32*pulse if name=="Dodge" else 0
            lean=39*pulse
            drop-=.18*pulse
            r,l=-45*pulse,53*pulse
        elif name in ("Hit","Hit_Front","Hit_Back","Knockback","Stun"):
            sign=1 if name=="Hit_Back" else -1
            lean=12+wave*11 if name=="Stun" else sign*pulse*(42 if name=="Knockback" else 25)
            turn=18*pulse if name=="Hit" else 7*wave
            drop+=.16*pulse if name=="Knockback" else -.057*pulse
            l=r=-lean
        elif name in ("Death","Respawn"):
            fall=(1-cos(pi*t))*.5
            if name=="Respawn":
                fall=1-fall
            drop=-.662*fall
            lean=-88*fall
            reach=-.65*fall
            r=l=-39*fall
        elif name=="Wave":
            l=pulse*126
            curl+=pulse*(24+19*sin(a*4))
        elif name=="Talk":
            l=25+13*wave
            curl=31+18*sin(2*a)
            lean=4*sin(3*a)
        elif name=="Sit":
            drop=-.34*(1-cos(pi*t))*.5
            reach=drop
            r=l=-drop*196
        elif name=="Pick_Up":
            drop=-.28*pulse
            lean=67*pulse
            r=19*pulse
            turn=12*pulse
        elif name=="Victory":
            r=l=149*pulse
            lean=-11*pulse
            turn=11*sin(2*a)
        offset("Hips",V((0,0,drop)))
        rot("Spine",lean*.64,side,turn*.38)
        rot("Chest",lean*.36,0,turn*.62)
        rot("Head",-.23*lean+2*wave,0,-.42*turn)
        if shot:
            rot("Head",-.45*lean-.34*shot[5]*aim,-side,-turn-28*aim)
        rot("Hair",-lean*.25+6*wave)
        for i in range(1,5):
            rot("Cape"+str(i),3+2*speed+3*sin(a-i*.47),2*wave)
        for i in (1,2):
            rot("Scarf"+str(i),7+9*sin(a-i*.5),4*wave)
        rot("Weapon_R",(r+curl)*.95-lean if magic else (r+curl)*.76 if job=="lancer" else -r*.26,0,-turn*.28)
        for s,k in ((1,".L"),(-1,".R")):
            rot("UpperArm"+k,-(l if s>0 else r),s*16,turn*.22)
            rot("Forearm"+k,-curl,s*4)
            rot("Hand"+k,4*wave)
            thigh,shin,foot="Thigh"+k,"Shin"+k,"Foot"+k
            hip,knee,_=bones[thigh]
            ankle=bones[foot][0]
            delta=V((0,reach,lift))
            if speed:
                u=(t+(0 if s>0 else .5))%1
                stride=speed*length/30/scale
                swing=u>.5
                travel=stride*(u-.75 if swing else .25-u)
                delta=V((dx*travel,dy*travel,(.155 if fast else .074)*sin(2*pi*(u-.5))**2 if swing else 0))
            if name=="Jump" or name in ("Knockback","Ultimate"):
                delta.z+=max(0,drop)
            start=hip+V((0,0,drop))
            target=ankle+delta
            axis=target-start
            norm=axis.normalized()
            p,q=(knee-hip).length,(ankle-knee).length
            dist=min(axis.length,p+q-.00001)
            along=(dist*dist+p*p-q*q)/(2*dist)
            pole=V((0,-1,0))
            bend=(pole-norm*pole.dot(norm)).normalized()
            joint=start+norm*along+bend*sqrt(max(0,p*p-along*along))
            end=start+norm*dist
            qa=(knee-hip).rotation_difference(joint-start)
            qb=(ankle-knee).rotation_difference(end-joint)
            for key,world in ((thigh,qa),(shin,qa.inverted()@qb),(foot,qb.inverted())):
                pose[key].rotation_quaternion=rest[key].inverted()@world@rest[key]
            offset("IK"+k,delta)
            pose["IK"+k].keyframe_insert(data_path="location",frame=f,group="Controls")
            if speed and u<=.5:
                pos=(end-ankle)*scale+V((dx,dy,0))*speed*f/30
                if k in previous and u>0:
                    slip.append((pos-previous[k]).length)
                previous[k]=pos
        if archery:
            gap=shoot(name,f,length,drop,pose,rest,bones,offset)
            if gap is not None:
                gaps.append(gap*scale)
        pose["Hips"].keyframe_insert(data_path="location",frame=f,group="Hips")
        for key in driven:
            bone=pose[key]
            if key in last and last[key].dot(bone.rotation_quaternion)<0:
                bone.rotation_quaternion.negate()
            last[key]=bone.rotation_quaternion.copy()
            bone.keyframe_insert(data_path="rotation_quaternion",frame=f,group=key)
    extras={}
    if shot:
        extras.update(draw_start=shot[0],full_draw=shot[1],release=shot[2],recovery=shot[3],
                      max_draw_hand_target_error_m=max(gaps),projectile_socket='Arrow',
                      nock_socket='BowNock')
    return dict(name=name,fps=30,start_frame=0,end_frame=length,loop=loop,
                speed_m_s=speed or None,units="m",direction=[dx,dy,0] if speed else None,
                root_motion=None,in_place=True,foot_contacts=contacts,
                hit_windows=[[f,f+1] for f in hits] or None,
                hit_start=hits[0] if hits else None,hit_end=hits[-1]+1 if hits else None,
                impact_frames=hits or None,combo_window=None if shot else {"Attack_01":[13,16],"Attack_02":[16,19]}.get(name),
                events=events,socket=socket if hits else None,max_slip_m=max(slip,default=None),
                preview_frames=[0,length//4,length//2,3*length//4,length-1],
                jump_height_m=.46*scale if name=="Jump" else None,**extras)

def reclip(d,spec):
    detail=spec.get('quality')=='detail'
    if detail:
        from detail_catalog import validate_pair
        validate_pair(spec)
    cfg=spec.copy() if detail else {**spec.get("reference_analysis",{}),**spec}
    role=(cfg['profession'],cfg['weapon']) if detail else ROLES.get(slug(cfg["profession"]))
    if not role:
        raise ValueError("needs_analysis: profession")
    job,default=role
    weapon=cfg.get("weapon",default)
    if not detail and weapon!=default:
        raise ValueError("needs_analysis: matching weapon motion required")
    w=float(cfg.get("build_scale",1.16 if job in ("tank","fighter") else 1))
    h=float(cfg.get("head_scale",1))
    scale=float(cfg.get("height_m",1.7))/(1.36+.34*h)
    if not (.8<=w<=1.25 and .75<=h<=1.35 and scale>0):
        raise ValueError("needs_analysis: proportions")
    if detail and cfg.get('body')=='slender':
        w*=.88
    clips=cfg.get("clips","full")
    if clips=="full" or not clips:
        clips=list(DURATIONS)
    if isinstance(clips,str):
        clips=clips.split(",")
    if set(clips)-DURATIONS.keys() or len(set(clips))!=len(clips):
        raise ValueError("unknown or repeated clip")
    rig=bpy.data.objects['Rig']
    bones=layout(w,h)
    if detail and weapon=='bow':
        from modeling.bow import rig_points
        rig_points(bones,spec)
    old={c['name']:c for c in json.loads((d/'animations.json').read_text('utf8'))['animations']}
    rig.animation_data_create()
    records=[old[n] if n in old else animate(rig,n,bones,scale,job) for n in clips]
    rig.animation_data.action=bpy.data.actions[clips[0]]
    for action in list(bpy.data.actions):
        if action.name in old and action.name not in clips:bpy.data.actions.remove(action)
    bpy.context.scene.frame_end=DURATIONS[clips[0]]
    bpy.context.scene.frame_set(0)
    write(d/'animations.json',dict(character=spec['id'],animations=records))
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(d/'Blender'/(spec['id']+'.blend')))
