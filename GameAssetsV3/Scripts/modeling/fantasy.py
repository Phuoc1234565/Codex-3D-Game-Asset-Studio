"""Moonwake weapons. Local metres, +Z from grip to tip, obverse facing -Y."""
import math
import bpy
import bmesh
from mathutils import Vector, Matrix

VERSION = "moonwake.2"


def blade(spec, kind=None):
    """Build one mesh, with independent closed castings and real chamfers."""
    kind = kind or spec.get("weapon") or spec.get("variant", "greatsword")
    if kind not in ("staff", "greatsword"):
        raise ValueError("needs_analysis: unknown weapon")
    staff = kind == "staff"
    shape = spec.get("weapon_shape", {})
    width = float(shape.get("weapon_width", 1))
    length = float(shape.get("weapon_length", 1))
    if not (.75 <= width <= 1.25 and .8 <= length <= 1.2):
        raise ValueError("needs_analysis: weapon proportions")
    tones = spec.get("weapon_colors", {})
    materials = {}
    verts, faces, ids = [], [], []

    def dye(name, color, metal=.38, rough=.34, glow=0):
        color = tones.get(name, color).lstrip("#")
        rgba = tuple((int(color[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1.,)
        mat = bpy.data.materials.new("Moonwake_"+name)
        mat.diffuse_color = rgba
        mat.use_nodes = True
        node = mat.node_tree.nodes.get("Principled BSDF")
        for key, val in (("Base Color",rgba),("Roughness",rough),("Metallic",metal),
                         ("Emission Color",rgba),("Emission Strength",glow)):
            node.inputs[key].default_value = val
        materials[name] = mat
        return len(materials)-1

    wood = dye("shaft","33233D",.08,.56)
    wrap = dye("leather","704055",0,.72)
    seam = dye("piping","BA7652",.12,.46)
    bronze = dye("bronze","884124")
    gold = dye("gold","E79A39",.48)
    lip = dye("gilt","FFDB83",.42)
    enamel = dye("enamel","293463",.18)
    deep = dye("abyss","062563",.08,.40,.05)
    mid = dye("sea","006BB1",.06,.36,.10)
    light = dye("reef","00B6C5",.05,.38,.15)
    flash = dye("spark","99FBEE",.03,.38,.18)

    def sections(rows, colors, cap=None):
        """Connect equal-length rings, with optional per-station facet values."""
        n = len(rows[0])
        start = len(verts)
        for j,row in enumerate(rows):
            verts.extend(row)
            if j:
                for i in range(n):
                    a = start+(j-1)*n+i
                    b = start+(j-1)*n+(i+1)%n
                    faces.append((a,b,b+n,a+n))
                    ids.append(colors(j,i) if callable(colors) else colors[i%len(colors)])
        faces.extend((tuple(reversed(range(start,start+n))),tuple(range(len(verts)-n,len(verts)))))
        ids.extend([ids[-1] if cap is None else cap]*2)

    def lathe(profile, colors, n=12):
        sections([[(r*math.cos(i*math.tau/n),r*math.sin(i*math.tau/n),z)
                   for i in range(n)] for z,r in profile],colors)

    def ring(z,r,h):
        lathe([(z-h,r*.78),(z-h*.55,r),(z+h*.55,r),(z+h,r*.78)],
              lambda j,i: (bronze,gold,lip)[j-1])

    def ribbon(path, colors):
        # Chamfered ridges perpendicular to the centreline in XZ.
        rows = []
        for i,(x,z,r,d) in enumerate(path):
            a,b = path[max(0,i-1)],path[min(i+1,len(path)-1)]
            dx,dz = b[0]-a[0],b[1]-a[1]
            norm = math.hypot(dx,dz)
            rows.append([(x+u*r*dz/norm,v*d,z-u*r*dx/norm)
                         for u,v in ((-1,-.42),(-.76,-.87),(0,-1),(.76,-.87),
                                     (1,-.42),(1,.42),(.76,.87),(0,1),(-.76,.87),(-1,.42))])
        sections(rows,colors)

    def bezel(z,r,d):
        for sign in (-1,1):
            rows = []
            for size,y in ((.81,.35),(1,.66),(.91,.80),(.72,.85),(.67,.80),
                           (.60,.89),(.30,1.10),(.08,1.15)):
                rows.append([(r*size*math.cos(i*math.pi/4),sign*d*y,
                              z+r*size*1.28*math.sin(i*math.pi/4)) for i in range(8)])
            sections(rows,lambda j,i: [None,bronze,gold,lip,bronze,deep,
                     [mid,light,light,mid,deep,deep,mid,mid][i],light][j],flash)

    # Grip extends behind the primary hand for a second contact point.
    bottom = -.62 if staff else -.215
    lathe([(bottom,.019),(-.19,.024),(.095,.024),(.14,.029)],[wood])
    rows = []
    for i in range(145):
        a = math.tau*i/12
        z = -.175+.267*i/144
        rows.append([(r*math.cos(a),r*math.sin(a),z+h) for r,h in
                     ((.023,-.0108),(.026,-.009),(.027,-.006),(.027,.006),(.023,.0108))])
    sections(rows,[wood,seam,wrap,wrap,wood])
    for z in (-.185,.103):
        ring(z,.034,.014)
    ring(bottom+.015,.038,.019)
    lathe([(bottom-.055,.003),(bottom-.012,.043),(bottom,.04),(bottom+.013,.026)],
          [gold,bronze,gold,lip,gold,bronze],8)
    if staff:
        top = .64*length
        lathe([(.12,.028),(.22,.021),(top-.15,.025),(top-.05,.034),(top,.048)],
              [wood,enamel,wood,wood],12)
        for z,r in ((-.52,.025),(.159,.032),(top-.14,.029),(top-.088,.036)):
            ring(z,r,.009)
        lathe([(top-.064,.032),(top-.018,.058),(top+.028,.045),(top+.062,.008)],
              [gold,lip,gold,bronze,gold,bronze],10)
        bezel(top-.01,.039,.071)
        # Open crescent. The short inner spear supports the jewel from below.
        for s in (-1,1):
            ribbon([(s*x*width,top+z,r*width,d) for x,z,r,d in
                    ((.012,-.018,.035,.036),(.082,.024,.037,.038),
                     (.132,.091,.028,.032),(.151,.168,.023,.029),
                     (.14,.227,.017,.019),(.096,.301,.002,.002))],
                   [lip,gold,bronze,gold,bronze,lip,gold,bronze,gold,bronze])
            ribbon([(s*x*width,top+z,r*width,d) for x,z,r,d in
                    ((.071,.019,.017,.031),(.15,.06,.026,.025),
                     (.194,.112,.018,.018),(.213,.18,.002,.002))],
                   [lip,enamel,enamel,gold,bronze])
        rows = []
        for dz,r,phase in ((.049,.003,0),(.134,.067,.20),(.183,.079,0),
                           (.249,.048,.27),(.292,.003,0)):
            rows.append([(r*width*math.cos(i*math.pi/4+phase),
                          r*.86*math.sin(i*math.pi/4+phase),top+dz) for i in range(8)])
        sections(rows,lambda j,i: ((deep,mid,deep,deep),(mid,light,mid,deep),
                                   (light,mid,light,mid),(mid,mid,light,light))[j-1][i%4],mid)
        # Small physical glint on the near and far tables.
        for s in (-1,1):
            sections([[(x+r*u,s*y,.207+top+r*v) for u,v in ((1,0),(0,1.6),(-1,0),(0,-1.6))]
                      for x,y,r in ((-.014,.042,.004),(-.014,.061,.009),(-.014,.065,.001))],[flash])
        tip = top+.301
        tip_x = .096*width
    else:
        silver = dye("edge","E6F4FF",.5,.26)
        steel = dye("steel","8997BD",.55,.32)
        shadow = dye("fuller","191B32",.32)
        tip = .19+float(spec.get("blade_length",1.03))*length
        if not .85 <= tip <= 1.65:
            raise ValueError("needs_analysis: blade length")
        tip_x = 0.
        rows = []
        for t,r,d in ((0,.071,.026),(.12,.119,.033),(.164,.104,.032),(.26,.088,.028),
                      (.73,.079,.025),(.81,.066,.021),(.95,.018,.007),(1,.0007,.0005)):
            section = ((-1,0),(-.74,-.58),(-.52,-.77),(-.12,-.88),(0,-1),
                       (.12,-.88),(.52,-.77),(.74,-.58))
            rows.append([(r*width*x,d*y,.19+(tip-.19)*t)
                         for x,y in (*section,*[(-x,-y) for x,y in section])])
        sections(rows,lambda j,i: [silver,steel,shadow,light if j in (3,4,5) else enamel,
                                   mid if j in (3,4,5) else enamel,enamel,steel,silver][i%8])
        lathe([(.12,.027),(.165,.051),(.191,.071),(.231,.068),(.265,.039)],
              [bronze,gold,bronze,lip],8)
        for s in (-1,1):
            ribbon([(s*x*width,z,r,d) for x,z,r,d in
                    ((.012,.197,.053,.047),(.084,.178,.035,.04),(.142,.188,.029,.034),
                     (.183,.224,.035,.036),(.214,.303,.002,.002))],
                   [lip,gold,bronze,gold,bronze])
            ribbon([(s*x*width,z,r,d) for x,z,r,d in
                    ((.135,.195,.019,.031),(.198,.193,.022,.025),(.262,.156,.002,.002))],
                   [gold,enamel,steel,lip,bronze])
            ribbon([(s*x*width,z,r,d) for x,z,r,d in
                    ((.027,.212,.024,.049),(.076,.258,.018,.042),(.082,.341,.002,.002))],
                   [lip,gold,bronze,gold,bronze])
        bezel(.202,.082,.086)

    name = spec.get("id",kind)
    mesh = bpy.data.meshes.new("Moonwake_"+kind)
    mesh.from_pydata(verts,[],faces)
    for mat in materials.values():
        mesh.materials.append(mat)
    for f,index in zip(mesh.polygons,ids):
        f.material_index = index
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    uv = mesh.uv_layers.new()
    for poly in mesh.polygons:
        axis = max(range(3),key=lambda j:abs(poly.normal[j]))
        for li in poly.loop_indices:
            v = mesh.vertices[mesh.loops[li].vertex_index].co
            uv.data[li].uv = tuple(.35+v[j]*.38 for j in range(3) if j!=axis)
    obj = bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    obj["item_id"] = name
    obj["weapon"] = kind
    obj["builder"] = VERSION
    obj["support_hand"] = [0.,0.,-.12]
    obj["tip"] = [tip_x,0.,tip]
    obj["axis"] = "+Z"
    bpy.context.view_layer.update()
    return obj


def attach(ctx, kind=None):
    """Attach immediately *after* the character palette pass, before rigging."""
    spec = ctx["spec"]
    kind = kind or spec.get("weapon","staff")
    obj = blade(dict(spec,id="Moonwake_"+kind),kind)
    axis = Vector((-.24,-.26,1.) if kind=="staff" else (-.46,-.71,.65)).normalized()
    grip = ctx["bones"]["Weapon_R"][0]
    obj.data.transform(Matrix.Scale(ctx["scale"],4) @ Matrix.Translation(grip) @
                       Vector((0,0,1)).rotation_difference(axis).to_matrix().to_4x4())
    obj["part"] = obj["region"] = "sword"
    obj["socket"] = "Weapon_R"
    obj["mesh_id"] = obj.name
    ctx["parts"].append((obj,"Weapon_R",0,None,0,[]))
    return obj
