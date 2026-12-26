"""Detailed character geometry. Rest space is metres, camera faces +Y."""
from math import cos, sin, pi, sqrt, copysign
from mathutils import Vector as V
import bpy


def build_character(ctx):
    tube, egg, rod, bones, scale, w, h, cfg = (
        ctx[k] for k in ('tube','egg','rod','bones','scale','w','h','spec'))
    variant = cfg.get('variant','mage')
    ranger = variant == 'ranger'
    archer = cfg.get('profession') == 'archer'
    outfit = cfg.get('outfit', {'mage':'robe','ranger':'scout','archer':'leather'}[variant])
    scout = outfit == 'scout'
    leather = outfit == 'leather'
    tied = cfg.get('hair') == 'tied'
    short = cfg.get('hair') == 'short'
    swept = cfg.get('bangs') == 'swept'
    almond = cfg.get('eyes') == 'almond'
    pointed = cfg.get('ears') == 'elf'
    hat = outfit == 'robe'
    shape = cfg.get('shape', {})
    def tune(k, lo, hi, default=1):
        return min(hi,max(lo,float(shape.get(k,default))))
    # Neck at 1.36, chin at 1.344, crown at 2.04 -> 2.93 heads.
    H = 1.97 * h * tune('head',.8,1.12)
    eyes = tune('eyes',.84,1.08,.91 if ranger else 1)
    locks = tune('hair_length',.65,1.32)
    brim = tune('brim',.84,1.16)
    hem = tune('robe_length',.65,1.12)
    origin = V((0,0,1.36))
    def pos(x,y,z):
        return origin+V((x,y,z))*H

    def sculpt(ob, fn, n, smooth=False):
        for p in ob.data.vertices:
            p.co=V(fn(p.index//n, p.index%n, 2*pi*(p.index%n)/n))*scale
        if smooth:
            for f in ob.data.polygons:
                f.use_smooth=True
        ob.data.update()
        return ob

    def shell(name,bone,part,col,count,n,fn,smooth=False):
        # Keep the existing closed ring topology, UV charts and skinning contract.
        ob=tube(name,bone,part,col,(0,0,0),(0,0,1),
                [(k/(count-1),1,1) for k in range(count)],n)
        return sculpt(ob,fn,n,smooth)

    def head(name,part,col,rows,n=24,smooth=False,warp=None):
        def point(k,i,a):
            z,x,y,rx,ry=rows[k]
            xyz=(x+rx*cos(a),y+ry*sin(a),z)
            return pos(*(warp(*xyz,a) if warp else xyz))
        return shell(name,'Head',part,col,len(rows),n,point,smooth)

    def head_egg(name,part,col,c,r,n=12):
        return egg(name,'Head',part,col,pos(*c),V(r)*H,n)

    # Make additional matte swatches first-slot materials. The base palette is
    # appended afterwards by build(), all polygons here use material index 0.
    custom={}
    def tint(ob,key,rgb,glow=0):
        if key not in custom:
            mat=bpy.data.materials.new(key)
            mat.use_nodes=True
            bs=mat.node_tree.nodes.get('Principled BSDF')
            col=tuple(rgb)+(1,)
            mat.diffuse_color=col
            bs.inputs['Base Color'].default_value=col
            bs.inputs['Roughness'].default_value=.68
            if glow:
                bs.inputs['Emission Color'].default_value=col
                bs.inputs['Emission Strength'].default_value=glow
            custom[key]=mat
        ob.data.materials.append(custom[key])
    def dye(index,default):
        colors=cfg.get('palette',[])
        c=colors[index] if len(colors)>index else default
        return tuple((int(c[i:i+2],16)/255)**2.2 for i in (1,3,5))
    hair_rgb=dye(4,'#ac6d39')
    gem=dye(3,'#4ddfed')

    jaw=[(-.009,.018,.031,-.061),(.003,.061,.071,-.052),
         (.026,.111,.107,-.040),(.058,.152,.133,-.028),
         (.091,.175,.149,-.017),(.126,.182,.155,-.011),
         (.160,.183,.159,-.006),(.20,.180,.161,0),(.242,.17,.155,.006),
         (.282,.151,.137,.011),(.315,.116,.105,.017),(.343,.052,.053,.018),
         (.346,.009,.009,.018)]
    if cfg.get('face') == 'tapered':
        # Draw in the chin and cheeks without displacing the forehead.
        jaw = [(z,rx*(1-.19*max(0,1-z/.158)),ry,cy) for z,rx,ry,cy in jaw]
    def sp(x):
        return copysign(abs(x)**.8,x)
    def skull(k,i,a):
        z,rx,ry,cy=jaw[k]
        return pos(rx*sp(cos(a)),cy+ry*sp(sin(a)),z)
    shell('Face','Head','head',5,len(jaw),48,skull,True)

    def surface(x,z):
        for (z0,rx,ry,y),(z1,b,c,d) in zip(jaw,jaw[1:]):
            if z<=z1:
                f=(z-z0)/(z1-z0)
                return y+f*(d-y)-(ry+f*(c-ry))*max(0,1-(abs(x)/(rx+f*(b-rx)))**2.5)**.4
        raise ValueError('Outside facial profile')

    # Thin closed ribbons swept left to right with their fronts facing -Y.
    # Reversing the samples on the right side keeps winding consistent.
    def mark(name,part,col,s,rows,depth,thick=.0017,n=8):
        if s<0:
            rows=rows[::-1]
        def pt(k,i,a):
            x,z,r=rows[k]
            x*=s
            z+=r*sin(a)
            return pos(x,surface(x,z)-depth+thick*cos(a),z)
        return shell(name,'Head',part,col,len(rows),n,pt,True)

    def disc(name,col,s,x,z,rx,rz,d,n=20):
        # Ring axis is -Y. The front cap subdivides into concentric rings.
        profile=[(.94,-.001),(1,0),(.94,.0007),(.68,.0009),(.32,.001),(.08,.0011)]
        def pt(k,i,a):
            r,dep=profile[k]
            u=s*x+rx*r*cos(a)
            v=z+rz*r*sin(a)
            if almond:
                # A sloped canthus shared by all coats of the iris.
                v=.121+.80*(v-.121)+.133*(s*u-.076)
                if name in ('White','Lash'):
                    v-=.105*rz*r*sin(a)*cos(a)**2
            return pos(u,surface(u,v)-.62*(d+dep),v)
        return shell(name,'Head','eyes',col,len(profile),n,pt,True)

    def elf_ear(sign):
        # Loft from the rounded rear through a rolled helix into a recessed bowl.
        # The socket remains in the skull as length changes.
        length=tune('ear_length',.6,1.4)
        rim=[(.161,.093),(.188,.077),(.209,.079),(.235,.093),(.265,.119),
             (.291,.151),(.309,.185),(.317,.207),(.307,.204),(.278,.189),
             (.241,.173),(.205,.164),(.177,.160),(.162,.143)]
        if sign<0:
            rim.reverse()
        def ear_point(x,y,z):
            return pos(sign*(x+(length-1)*max(0,x-.195)),
                       y+.36*(x-.195),z+(length-1)*max(0,x-.195)*.31)
        def layer(name,col,rows):
            def pt(k,i,a):
                f,y=rows[k]
                x,z=rim[i]
                return ear_point(.210+f*(x-.210),y,.123+f*(z-.123))
            return shell(name,'Head','head',col,len(rows),len(rim),pt,True)
        layer('Ear',5,[(.22,.027),(.74,.019),(.97,.003),(1,-.009),(.91,-.023),
                      (.78,-.027),(.69,-.021),(.46,-.007),(.15,-.004)])
        tint(layer('Concha',5,[(.18,-.003),(.46,-.008),(.695,-.022),
                              (.63,-.020),(.44,-.009),(.14,-.005)]),
             'Rose inner ear',[v*f for v,f in zip(dye(5,'#FFCAAB'),(.89,.49,.49))])
        stud=ear_point(.208,-.026,.093)
        egg('Stud','Head','head',2,stud,V((.010,.007,.010))*H,10)
        end=stud-V((0,0,.023))*H
        rod('Drop chain','Head','head',2,stud,end,.0025*H,n=8)
        egg('Dewdrop','Head','head',3,end,V((.007,.006,.012))*H,8)

    for s in (-1,1):
        if pointed:
            elf_ear(s)
        else:
            head_egg('Ear','head',5,(s*.178,.004,.118),(.033,.024,.049))
            tint(head_egg('Concha','head',5,(s*.190,-.015,.119),(.015,.007,.028)),
                 'Warm ear',(.74,.24,.14))
            head_egg('Stud','head',2,(s*.19,-.013,.082),(.011,.009,.011),8)
        def eye(name,col,x,z,rx,rz,d,n=20):
            return disc(name,col,s,.076+(x-.076)*eyes,.121+(z-.121)*eyes,
                        rx*eyes,rz*eyes,d,n)
        eye('Lash',6,.076,.121,.053,.045,.0027,28)
        eye('White',7,.076,.120,.050,.042,.005,28)
        eye('Limbus',6,.073,.121,.033,.043,.0075,24)
        tint(eye('Iris',3,.073,.121,.029,.039,.010),
             'Iris dusk',[.23*c for c in gem],.08)
        tint(eye('IrisLight',3,.073,.110,.026,.026,.0125),
             'Iris tide',[.75*c for c in gem],.16)
        eye('Pupil',6,.073,.127,.016,.027,.015)
        tint(eye('Glint',7,.073-s*.014,.143,.009,.009,.0175,12),
             'Catch light',(1,1,1),.58)
        tint(eye('Reflex',7,.073+s*.015,.104,.004,.004,.0175,10),
             'Catch light',(1,1,1),.58)
        lid=[(.022,.125,.001),(.027,.140,.003),(.039,.155,.005),
             (.055,.162,.006),(.076,.165,.007),(.096,.163,.007),
             (.114,.155,.007),(.127,.141,.006),(.139,.153,.0008)]
        if almond:
            lid=[(x,.121+.80*(z-.121)+.133*(x-.076),r) for x,z,r in lid]
            lid[-1]=(.146,.164,.0005)
            mark('LowerLid','eyes',6,s,[(.076+(x-.076)*eyes,.121+(z-.121)*eyes,r)
                 for x,z,r in [(.088,.088,.0005),(.105,.095,.0015),
                               (.117,.106,.002),(.126,.118,.0005)]],.005)
        mark('UpperLid','eyes',6,s,[(.076+(x-.076)*eyes,.121+(z-.121)*eyes,r)
                                    for x,z,r in lid],.008)
        brow=mark('Brow','face',4,s,[(.030,.177 if ranger else .186,.001),
             (.049,.185 if ranger else .190,.005),(.083,.196,.006),
             (.105,.196,.004),(.124,.188,.0008)],.004)
        if almond:
            tint(brow,'Brow shadow',[v*.18 for v in hair_rgb])
        ctx['morph'](brow,'Surprise',lambda x,y,z:(x,y,z+.009*H))
    head_egg('Nose','face',5,(0,-.164,.083),(.010,.009,.012),8)
    mouth=mark('Mouth','face',6,1,[(-.025,.051,.0006),(-.014,.049,.0023),
        (0,.048,.0025),(.015,.050,.0022),(.024,.054,.0005)],.003)
    ctx['morph'](mouth,'Talk',lambda x,y,z:(x,y,z+2*(z-1.36-.05*H)))

    # Strand sections run clockwise as seen from above, along a descending path.
    def lock(name,part,path,r,d,ang=0,light=False):
        prof=[.64,1,.93,.55,.035]
        def fn(k,i,a):
            x,y,z=path[k]
            b=ang+.17*sin(k*1.04+x*7)
            u,v=r*prof[k]*cos(a),-d*prof[k]*sin(a)
            X,Y=x+u*cos(b)-v*sin(b),y+u*sin(b)+v*cos(b)
            if part!='hat':
                f=1-min(1,max(0,(z-(.19 if ranger else .231))/.042))*.27
                X,Y=X*f,Y*f
            return pos(X,Y,z)
        ob=shell(name,'Head',part,0 if part=="hat" else 4,5,8,fn)
        if light:
            tint(ob,'Sunlit locks',[min(1,c*1.36+.024) for c in hair_rgb])
        return ob

    def strand(name,part,path,width,depth,normal,highlight=False,bone='Head'):
        """Asymmetric swept section. Transport the side frame around bends."""
        path=[V(p) for p in path]
        profile=[(-1,0),(-.63,.58),(.13,1),(.71,.56),(1,-.08),(.31,-.86),(-.56,-.69)]
        rows=[]
        last=None
        for j,p in enumerate(path):
            tangent=(path[min(j+1,4)]-path[max(j-1,0)]).normalized()
            side=tangent.cross(V(normal)).normalized()
            if last is not None:
                if side.dot(last)<0:
                    side.negate()
                side=(side*.78+last*.22).normalized()
            last=side
            face=side.cross(tangent).normalized()
            f=[.68,1,.91,.56,.043][j]
            rows.append([pos(*(p+side*(x*width*f)+face*(y*depth*f))) for x,y in profile])
        ob=shell(name,bone,part,4,5,7,lambda k,i,a:rows[k][i])
        tint(ob,'Hair mid',hair_rgb)
        tint(ob,'Hair depth',[v*.62 for v in hair_rgb])
        tint(ob,'Hair sheen',[min(1,v*1.32+.028) for v in hair_rgb])
        for face in ob.data.polygons:
            row,facet=divmod(face.index,7)
            face.material_index=(1 if facet>=4 or row==4 else
                                 2 if highlight and row==1 and facet in (1,2) else 0)

    def layered_hair():
        for row in range(2):
            for j in range(-5,6):
                a=j*.282+.08*row
                # Pull side locks behind the ears. Alternate tips in depth.
                end=.135-.063*locks+.045*row+.012*cos(j*3.1)+.035*abs(sin(a))
                path=[]
                for k,(rad,z) in enumerate(zip([.077,.149,.192,.210,.194],
                          [.341,.298,.224,.169+.022*row,end])):
                    b=a+sin(2*j+row)*.034*k
                    rad+=row*.012
                    path.append((rad*sin(b),.016+rad*cos(b),z))
                strand('Sweep','hairBack',path,.048,.028,(sin(a),cos(a),.22),row and j%2==0)
        for s in (-1,1):
            for j in range(3):
                tip=.148-.045*locks if short else .122-.100*locks
                path=[(s*(x+.018*j),y+.025*j,z) for x,y,z in
                    [(.086,-.073,.310),(.135,-.116,.261),(.158,-.119,.196),
                     (.163,-.103,.151),(.147+j*.012,-.106,tip+.014*j)]]
                strand('Temple','hairFront',path,.031,.020,(s*.59,-.78,0),j==1)
        if tied:
            for j in range(-3,4):
                x=j*.035
                strand('Nape','hairBack',[(x*.6,.151,.191),(x,.181,.147),(x,.188,.091),
                       (x,.17,.04),(x*1.07,.137,-.012+.026*cos(j*2))],
                       .031,.022,(0,1,.25),j%3==0)
            # Rear knot just beneath the brim on hat-wearing combinations.
            z=.196 if hat else .315
            y=.230 if hat else .203
            head_egg('Knot','hairBack',4,(-.052,y-.028,z),(.069,.069,.061))
            rod('Tie','Head','hairBack',2,pos(-.053,y-.007,z),pos(-.056,y+.020,z),.056*H,n=16)
            for j in range(-3,4):
                side=j*.026
                path=[(-.055+side*.4,y+.007,z),
                      (-.068+side*.85,y+.066,z+.038),
                      (-.083+side,y+.126,z-.026),
                      (-.156+side,y+.131+.023*sin(j*2),z-.13*locks),
                      (-.201+side*1.21,y+.11+.035*cos(j),z-(.323+.035*sin(j*4))*locks)]
                strand('Ponytail','hairBack',path,.044,.038,(0,1,1),j%2==0,'Hair')
        if not hat:
            strand('Crest','hairFront',[(.007,-.041,.329),(-.032,-.053,.363),
                   (-.072,-.042,.377),(-.103,-.026,.374),(-.124,-.016,.389)],
                   .021,.016,(0,-1,0),True)

    def diagonal_bangs():
        # Swept away from the left eye, with two shorter counter-locks.
        for j in range(4):
            path=[(.078-j*.024,-.075,.318+j*.005),
                  (.064-j*.037,-.145,.302+j*.006),
                  (.025-j*.042,-.179+.006*j,.259+.009*j),
                  (-.031-j*.037,-.181+.009*j,.220+.006*j),
                  (-.099-j*.030,-.166+.017*j,.183+.017*j)]
            strand('Fringe','hairFront',path,.042,.020,(0,-1,.15),j%2==0)
        for j in range(3):
            path=[(.046,-.078,.324),(.087+j*.011,-.130,.290),
                  (.104+j*.024,-.159+.014*j,.253),(.127+j*.023,-.144+.016*j,.208),
                  (.148+j*.029,-.127+.027*j,.153+.028*j)]
            strand('Fringe','hairFront',path,.037,.022,(.42,-1,.1),j==1)
        strand('Part','hairFront',[(.062,-.105,.313),(.060,-.161,.274),(.045,-.184,.237),
               (.023,-.181,.203),(-.009,-.171,.166)],.023,.014,(0,-1,.1),True)

    if cfg.get('hair')!='bald':
        head_egg('Crown','hairBack',4,(0,.018,.245),(.184,.157,.121),24)
        head_egg('Nape','hairBack',4,(0,.090,.16),(.185,.124,.158),24)
        if tied or short:
            layered_hair()
        else:
            for row in range(2):
                for j in range(-5,6):
                    a=j*.29+.10*row
                    length=(.033 if ranger else .081)*locks*(.9+.26*cos(j*4.6))
                    end=(.107 if row else .04)-length+.015*sin(j*2.8+row)+.029*abs(sin(a))
                    path=[]
                    for k,(rad,z) in enumerate(zip(
                            [.112,.175,.202,.214,.219 if row else .201],
                            [.323,.26,.193,.137+.37*(end-.137),end])):
                        b=a+.038*k*sin(2*j+row)
                        rad+=row*.012
                        path.append((rad*sin(b),rad*cos(b)+.015,z))
                    lock('Sweep','hairBack',path,.050,.031,pi-a,row and j%3==0)
        for s in (-1,1):
            if not (tied or short):
                for j in range(3):
                    path=[(s*(x+j*.021),y+j*.039,z) for x,y,z in
                        [(.102,-.079,.293),(.144,-.111,.233),(.162,-.108,.167),
                         (.164,-.100,.11),(.147+.016*j,-.117,.107-.074*locks+.019*j)]]
                    lock('Temple','hairFront',path,.032,.023,s*(.60+j*.34),j==1)
            if not swept:
                for j in range(3):
                    tip=[.196,.211,.155][j]+s*.009
                    x=.044+j*.049
                    path=[(s*.017,-.086,.330),(s*x*.48,-.146,.298),
                          (s*x*.85,-.175+.012*j*j,.263),
                          (s*x,-.186+.012*j*j,.24-.009*j),
                          (s*(x+.007),-.177+.012*j*j,tip)]
                    lock('Fringe','hairFront',path,.040,.024,s*j*.22,j==1)
        if swept:
            diagonal_bangs()
        else:
            lock('Part','hairFront',[(.035,-.12,.33),(.006,-.16,.303),
                 (-.017,-.183,.251),(-.018,-.191,.213),(.004,-.179,.157)],.032,.019,.06,True)

    if hat:
        def wave(x,y,z,a):
            return x,y,z+.019*sin(a*2+.4)+.012*cos(a*3)-.016*sin(a)
        R=.329*brim
        head('Brim','hat',0,[(.256,0,.026,.181,.168),(.263,0,.026,R-.006,R*.84),
             (.27,0,.026,R,R*.86),(.282,0,.026,R,R*.86),
             (.289,0,.026,R-.008,R*.84),(.302,0,.026,.176,.171)],48,False,wave)
        head('Piping','hat',2,[(.271,0,.026,.174,.151),(.271,0,.026,R+.001,R*.86+.001),
             (.277,0,.026,R+.002,R*.86+.002),(.277,0,.026,.174,.151)],48,False,wave)
        head('Hat','hat',0,[(.244,0,.020,.205,.19),(.311,0,.019,.196,.178),
            (.362,-.007,.024,.177,.162),(.410,-.017,.029,.138,.13),
            (.425,-.024,.031,.143,.135),(.441,-.017,.036,.132,.124),
            (.511,.013,.041,.096,.092),(.557,.055,.049,.074,.071),
            (.581,.102,.053,.054,.050),(.591,.144,.056,.023,.028)])
        lock('HatTip','hat',[(.128,.054,.589),(.151,.055,.578),(.172,.056,.559),
            (.195,.059,.537),(.233,.063,.528)],.037,.035)
        head('Ribbon','hat',1,[(.315,0,.019,.199,.181),(.337,-.003,.022,.192,.177),
            (.368,-.008,.024,.179,.166)],32)
        head_egg('Crest','hat',2,(0,-.16,.345),(.041,.014,.042),8)
        head_egg('CrestGem','hat',3,(0,-.172,.345),(.023,.009,.027),8)
    elif ranger and not swept and not tied and not short:
        head('Bandana','hairFront',1,[(.215,0,.007,.213,.208),(.266,0,.007,.216,.208),
             (.289,0,.009,.202,.19)],32)
        for i in (-1,1):
            lock('RibbonTail','hairBack',[(.124,.147,.28),(.171,.16,.25),
                 (.202,.18,.208),(.228,.19,.16),(.258,.20,.11+i*.054)],.032,.012)

    egg('Pelvis','Hips','base',8,(0,0,.82),(.167*w,.124,.123))
    rod('Neck','Neck','neck',5,(0,0,1.21),(0,0,1.41),.079,.070)
    tube('Doublet','Spine','torso',0,(0,0,.81),(0,0,1.265),
        [(0,.163*w,.121),(.32,.144*w,.105),(.57,.166*w,.119),
         (.77,.211*w,.137),(.93,.201*w,.128),(1,.116*w,.105)],24,'Chest')
    def band(name,bone,part,col,z,r,d,height):
        return tube(name,bone,part,col,(0,0,z),(0,0,z+height),
                [(0,r*.95,d*.95),(.14,r,d),(.86,r,d),(1,r*.95,d*.95)],24)
    def hide(ob,light=False):
        tint(ob,'Saddle' if light else 'Umber',(.31,.120,.052) if light else (.126,.042,.024))

    def leather_coat():
        # Scalloped and fluted short jacket. The raised front clears the knees.
        def panel(k,i,a):
            t=[0,.31,.68,.89,.93,.99,1][k]
            f=1+.046*t*cos(8*a+.2)
            drop=.204+.049*sin(a)+.019*cos(5*a)
            return ((.159+.111*t)*w*f*cos(a),-(.130+.084*t)*f*sin(a),
                    .932-hem*t*(drop-.092*sin(a)))
        for label,col,lo,hi in [('Jacket',1,0,3),('JacketEdge',0,3,5),('Braid',2,5,6)]:
            shell(label,'Hips','belt',col,hi-lo+1,40,lambda k,i,a:panel(lo+k,i,a))
        hide(band('Sash','Spine','belt',8,.876,.190*w,.157,.085))
        for z in (.881,.943):
            hide(band('Welt','Spine','belt',8,z,.192*w,.159,.012),True)
        egg('Seal','Spine','belt',2,(0,-.161,.918),(.061,.019,.047),8)
        egg('Opal','Spine','belt',3,(0,-.177,.918),(.031,.013,.029),8)
        hide(egg('Pouch','Hips','belt',8,(-.164*w,-.096,.861),(.067,.046,.080),10))
        hide(egg('Flap','Hips','belt',8,(-.164*w,-.118,.886),(.071,.034,.044),10),True)
        egg('Snap','Hips','belt',2,(-.164*w,-.153,.877),(.012,.007,.012),8)
        band('Collar','Chest','scarf',1,1.234,.165*w,.132,.079)
        band('CollarLip','Chest','scarf',2,1.299,.167*w,.134,.014)
        for s in (-1,1):
            rod('Lapel','Chest','scarf',1,(s*.138*w,-.092,1.26),(0,-.155,1.139),.045,.022)
            rod('Braid','Chest','scarf',2,(s*.129*w,-.137,1.255),(0,-.178,1.149),.006)
        egg('Clasp','Chest','scarf',2,(0,-.184,1.166),(.033,.016,.042),8)
        egg('Star','Chest','scarf',3,(0,-.198,1.166),(.018,.011,.026),8)

    def quiver():
        # Slant the upper rim beyond the shoulder, away from the ponytail.
        a,b=V((-.11*w,.244,.827)),V((.324*w,.238,1.30))
        axis=(b-a).normalized()
        side=V((axis.z,0,-axis.x)).normalized()
        hide(tube('Quiver','Chest','quiver',8,a,b,[(0,.045,.045),(.04,.063,.063),
               (.86,.078,.078),(.94,.084,.084),(1,.084,.084)],16))
        for t in (.06,.75,.965):
            rod('QuiverBand','Chest','quiver',2,a.lerp(b,t-.018),a.lerp(b,t+.018),
                .068 if t<.1 else .085,n=16)
        rod('Liner','Chest','quiver',6,b,b+axis*.004,.073,n=16)
        for j in range(4):
            angle=j*pi/2+.26
            foot=b+side*(.042*cos(angle))+V((0,.042*sin(angle),0))
            tip=foot+(axis+side*(.21*cos(angle)))*(.185+.027*sin(j*4))
            rod('SpareShaft','Chest','quiver',8,foot,tip,.006,n=8)
            for s in (-1,1):
                # Two flattened feather blades and a contrasting nock.
                vane=side*s
                rod('Fletching','Chest','quiver',1 if j%2 else 3,
                    foot.lerp(tip,.53),foot.lerp(tip,.91)+vane*.017,.005,.012,n=5)
            rod('NockCap','Chest','quiver',2,foot.lerp(tip,.92),tip,.008,n=8)
        rows=[(-.128,-.124,.929),(-.081,-.149,1.015),(.026,-.158,1.121),
              (.122,-.146,1.206),(.182,-.097,1.259),(.190,.012,1.290),
              (.182,.132,1.271),(.159,.216,1.19),(.102,.24,1.108)]
        def strap(k,i,a):
            x,y,z=rows[k]
            t=.72 if k<4 else 0 if k<7 else -.52
            d=.53*(k-5)
            d=max(-pi/2,min(pi/2,d))
            return (w*x+.031*cos(a)*cos(t),
                    y-.009*sin(a)*sin(d),z-.031*cos(a)*sin(t)-.009*sin(a)*cos(d))
        hide(shell('Crossbelt','Chest','torso',8,len(rows),10,strap),True)
        egg('Buckle','Chest','torso',2,(-.074*w,-.162,1.036),(.034,.010,.034),8)
        egg('Rivet','Chest','torso',8,(-.074*w,-.172,1.036),(.020,.008,.020),8)

    if leather:
        leather_coat()
    else:
        band('Sash','Spine','belt',8,.875,.188*w,.151,.091)
        band('Binding','Spine','belt',1,.937,.19*w,.152,.024)
        egg('Seal','Spine','belt',2,(0,-.149,.918),(.066,.019,.053),8)
        egg('Opal','Spine','belt',3,(0,-.166,.918),(.033,.014,.034),8)
        band('Collar','Chest','scarf',1,1.239,.188*w,.157,.083)
        band('CollarLip','Chest','scarf',0,1.291,.194*w,.162,.033)
        egg('Mantle','Chest','scarf',1,(0,0,1.241),(.259*w,.17,.068))
        for s in (-1,1):
            rod('Lapel','Chest','scarf',1,(s*.15*w,-.113,1.253),(0,-.154,1.123),.052,.026)
            rod('Braid','Chest','scarf',2,(s*.151*w,-.157,1.245),(0,-.183,1.135),.008)
        egg('Clasp','Chest','scarf',2,(0,-.177,1.156),(.043,.019,.054),8)
        egg('Star','Chest','scarf',3,(0,-.194,1.156),(.024,.011,.031),8)
        if scout:
            rod('Baldric','Spine','torso',8,(-.165*w,-.122,1.23),(.101*w,-.132,.914),.034)
            egg('Pouch','Hips','belt',8,(.155*w,-.099,.849),(.071,.052,.086),10)
        def cloth(name,col,levels):
            def fn(k,i,a):
                t=levels[k]
                a=-a
                f=1+.038*cos(10*a+.27*t)+.011*sin(5*a)
                z=.93-hem*t*((.202 if scout else .328)+.057*abs(sin(a))**8+.024*sin(a))
                return w*(.166+.095*t)*f*cos(a),(.134+.151*t)*f*sin(a),z
            shell(name,'Hips','belt',col,len(levels),40,fn)
        cloth('Coat',0,[0,.34,.68,.92])
        cloth('Hem',1,[.92,.985])
        cloth('Binding',2,[.985,1])
        if not scout:
            # Overlapping front panel, raised binding and inset lozenge.
            def insert(k,i,a):
                t=[0,.17,.77,.92,1][k]
                x=(.069+.038*t)*cos(a)
                return x,-.151-.163*t-.013*sin(a),.89-hem*t*(.35+.052*(1-abs(cos(a))))
            shell('Tabard','Hips','belt',1,5,24,insert)
            for sign in [-1,1]:
                rod('Facing','Hips','belt',2,(sign*.068,-.154,.88),
                    (sign*.105,-.315,.89-.347*hem),.005)
            egg('Knot','Hips','belt',2,(0,-.298,.89-.282*hem),(.026,.012,.05),8)
            egg('KnotGem','Hips','belt',3,(0,-.309,.89-.282*hem),(.013,.007,.029),8)
    if archer:
        quiver()
    if cfg.get('cape',True):
        for j in range(1,5):
            key='Cape'+str(j)
            a,b=bones[key][:2]
            def panel(k,i,u):
                t=[-.07,.45,1.08][k]
                width=.154+.038*(j-1+t)
                x=cos(u)*width
                return a.lerp(b,t)+V((x,.049-.035*sin(u)+.024*cos(4*pi*x/width),
                    -.067*abs(cos(u))**4 if j==4 and k==2 else 0))
            shell('Cape',key,'cape',1,3,32,panel)

    for s,t in [(-1,'.R'),(1,'.L')]:
        arm,fore,hand,thigh,shin,foot=[b+t for b in ('UpperArm','Forearm','Hand','Thigh','Shin','Foot')]
        side=t[-1]
        a,b=bones[arm][:2]
        c,e=bones[hand][:2]
        if leather:
            tube('Sleeve',arm,'arm'+side,0,a,b,[(-.14,.080,.086),(.21,.099,.105),
                 (.68,.079,.088),(.87,.079,.082),(1.08,.065,.070)])
            if s<0:
                for j in range(2):
                    d=j*.24
                    r=.121-.013*j
                    hide(tube('Pauldron',arm,'shoulder'+side,8,a,b,
                        [(-.36+d,.060,.069),(-.16+d,r-.012,r+.001),(.095+d,r,r+.014),
                         (.26+d,r,r+.010),(.29+d,r-.005,r+.005)],12),j==0)
                    tube('ShoulderLip',arm,'shoulder'+side,2,a,b,
                        [(.225+d,r+.002,r+.014),(.276+d,r+.001,r+.012)],12)
                egg('Rivet',arm,'shoulder'+side,2,a.lerp(b,.08)+V((0,-.135,0)),(.021,.009,.021),8)
            else:
                tube('ShoulderLip',arm,'shoulder'+side,1,a,b,[(.18,.104,.109),(.31,.101,.107)])
            hide(tube('Cuff',fore,'arm'+side,8,b,c,[(-.06,.066,.071),(.18,.081,.085),
                 (.42,.079,.083),(.87,.065,.071),(1,.060,.062)]))
            for d in (.20,.74):
                r=.087-.017*d
                hide(tube('Turnback',fore,'arm'+side,8,b,c,[(d,r,r+.004),(d+.12,r,r+.004)]),True)
                rod('Trim',fore,'glove'+side,2,b.lerp(c,d),b.lerp(c,d+.039),r+.006)
        else:
            tube('Sleeve',arm,'arm'+side,0,a,b,[(-.17,.083,.084),(.26,.103,.11),
                (.68,.081,.089),(.81,.088,.093),(.91,.076,.082),(1.1,.062,.065)])
            tube('Pauldron',arm,'shoulder'+side,2 if not scout or s==1 else 8,a,b,
                [(-.32,.048,.059),(-.19,.106,.121),(.05,.126,.139),
                 (.32,.124,.133),(.36,.115,.129)],12)
            tube('ShoulderLip',arm,'shoulder'+side,1,a,b,[(.31,.125,.136),(.4,.122,.132)])
            tube('Cuff',fore,'arm'+side,0,b,c,[(-.11,.069,.071),(.15,.077,.084),
                (.27,.073,.076),(.57,.082,.087),(.91,.091 if scout else .111,.104),
                (.96,.080,.081),(1,.060,.062)])
            tube('Turnback',fore,'arm'+side,1,b,c,[(.69,.102,.101),(.85,.112,.110),(.9,.115,.113)])
            rod('Trim',fore,'glove'+side,2,b.lerp(c,.87),b.lerp(c,.913),.115)
        if cfg.get('weapon')=='bow':
            p=c.lerp(e,.5)
            # Partial finger arcs curl around the grip. Leave a gap for the nock.
            radius=.043 if s<0 else .029
            egg('Palm',hand,'glove'+side,8,p+V((s*(radius+.011),.008,0)),(.025,.049,.062),12)
            rod('Wrist',hand,'glove'+side,8,c,p+V((s*radius,.020,0)),.053,.034)
            for j in range(4):
                z=(j-1.5)*.029
                def finger(k,i,a):
                    ang=-s*(-.32+k*.47)+(.0 if s>0 else pi)
                    r=radius+(.004 if j==0 else 0)
                    thick=[.015,.016,.017,.017,.016,.014,.012,.007][k]
                    distance=r+thick*cos(a)
                    return p+V((distance*cos(ang),distance*sin(ang),z+s*thick*sin(a)))
                hide(shell('Finger',hand,'glove'+side,8,8,8,finger,True),j==3)
            egg('Thumb',hand,'glove'+side,8,p+V((-s*.022,.036,.020)),(.037,.019,.027),12)
        else:
            p=c.lerp(e,.5)
            egg('Palm',hand,'glove'+side,8,p+V((s*.026,.008,0)),(.044,.052,.067),12)
            rod('Wrist',hand,'glove'+side,6,c,p,.058,.051)
            for j in range(4):
                base=p+V((s*.030,-.031,(j-1.5)*.025))
                end=base+V((-s*.056,.004,-.007))
                tube('Finger',hand,'glove'+side,8,base,end,[(-.15,.010,.012),(.23,.015,.019),
                     (.77,.014,.020),(1.09,.011,.013),(1.17,.006,.007)],8)
            egg('Thumb',hand,'glove'+side,8,p+V((-s*.031,-.019,.024)),(.023,.034,.037),10)
        q,r=bones[thigh][:2]
        ankle=bones[foot][0]
        rod('Leg',thigh,'leg'+side,8,q,r,.095,.074)
        egg('Knee',shin,'leg'+side,8,r,(.077,.083,.081),12)
        rod('Shin',shin,'leg'+side,8,r,ankle,.070,.049)
        boot='boot'+side
        tube('Boot',shin,boot,0,r,ankle,[(.18,.087,.094),(.31,.09,.094),
            (.61,.076,.079),(.79,.069,.071),(.87,.081,.084),(1,.078,.08)])
        cuff=rod('BootCuff',shin,boot,8,r.lerp(ankle,.13),r.lerp(ankle,.29),.102,.098)
        if leather:
            hide(cuff,True)
            hide(rod('AnkleWrap',shin,boot,8,r.lerp(ankle,.79),r.lerp(ankle,.89),.086,.087))
            egg('BootSeal',shin,boot,2,r.lerp(ankle,.835)+V((s*.052,-.071,0)),(.018,.011,.020),8)
            egg('KneeGuard',shin,boot,1,r+V((0,-.063,-.019)),(.066,.032,.068),10)
        rod('Band',shin,boot,2,r.lerp(ankle,.16),r.lerp(ankle,.19),.103)
        egg('Shoe',foot,boot,8,(ankle.x,-.033,.090),(.088,.123,.075))
        egg('Toe','Toe'+t,boot,0,(ankle.x,-.131,.068),(.088,.103,.053))
        tube('Sole',foot,boot,6,(ankle.x,-.072,0),(ankle.x,-.072,.049),
             [(0,.087,.145),(.18,.094,.157),(.76,.094,.157),(1,.09,.149)],20)
