'use strict'
const T=THREE,$=s=>document.querySelector(s),canvas=$('canvas'),S=new T.Scene,C=new T.OrthographicCamera(-836/143,836/143,470.5/143,-470.5/143,.1,65),V=T.Vector3,pi=Math.PI,{sin,cos,abs,min,max}=Math,clamp=(v,l=0,h=1)=>max(l,min(v,h)),smooth=v=>clamp(v)**2*(3-2*clamp(v))
if(!canvas.getContext('webgl2',{antialias:true,alpha:true})){ $('#tip').textContent='Attiva WebGL 2 per vedere la stazione in 3D.';throw Error('WebGL2')}
const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
let seed=138,rnd=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(rnd()*a.length)]
R.setClearColor(0,0)
const softGPU=/swiftshader|llvmpipe/i.test(R.getContext().getParameter(R.getContext().getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL||R.getContext().RENDERER))
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
S.add(new T.HemisphereLight(0xfff7ff,0xffc7b9,1.68))
let sun=new T.DirectionalLight(0xffe6bc,3.05);sun.position.set(15,14,4);sun.target.position.set(8,0,0);S.add(sun.target);sun.castShadow=true;sun.shadow.mapSize.setScalar(softGPU?512:innerWidth<950?1024:1536);Object.assign(sun.shadow.camera,{left:-4.8,right:4.8,top:4.3,bottom:-4.3,near:1,far:65});sun.shadow.normalBias=.025;sun.shadow.bias=-.00025;S.add(sun)
function add(p,o,x,y,z){p.add(o);o.position.set(x,y,z);return o}
let group=(p,x=0,y=0,z=0)=>add(p,new T.Group,x,y,z),world=group(S),cube=new T.BoxGeometry,ball=new T.DodecahedronGeometry(1),mats={},geos={}
function mesh(p,g,c,x,y,z,a=1,b=1,d=1){let o=add(p,new T.Mesh(g,mats[c]??=new T.MeshStandardMaterial({color:c,flatShading:false})),x,y,z);o.scale.set(a,b,d);o.castShadow=o.receiveShadow=true;return o}
let box=(p,c,x,y,z,a,b,d)=>mesh(p,cube,c,x,y,z,a,b,d),orb=(p,c,x,y,z,a,b=a,d=a)=>mesh(p,ball,c,x,y,z,a,b,d),cyl=(p,c,x,y,z,r,h,k=1,n=12)=>mesh(p,geos[k+'_'+n]??=new T.CylinderGeometry(k,1,1,n),c,x,y,z,r,h,r)
const brick=0xc87a54,cream=0xffda99,stone=0xe6b07d,roof=0xa44934,wood=0x663333,dark=0x362639,gold=0xffaf26,greens=[0x476637,0x809533,0x9ca72f,0x345941,0x637b28],red=[0xe82c40,0xff5436,0xff9670]
const iron=0x34313a, plaster=0xe59666,white=0xffeed2,glass=0x304553,slate=0x576261, bg=group(S)
const round=new T.SphereGeometry(1,16,12),o=(p,c,x,y,z,a,b=a,d=a)=>mesh(p,round,c,x,y,z,a,b,d)
const skin=0xf6a16c,hair=0x552617,pants=0x3f3546,coat=0x788143,boot=0x76361e
function person(old){
 const root=group(S),spine=group(root,0,.857,0),head=group(spine,0,.69,0),legs=[],arms=[],eyes=[]

 const mouth=null
 o(root,pants,0,.82,0,.17,.118,.123)
 const bag=group(spine,.185,.02,0)
 if(!old){
  box(spine,0x753820,0,.247,.165,.053,.64,.029).rotation.z=.659
  box(spine,boot,0,.247,-.155,.053,.64,.029).rotation.z=.659
  form(bag,0x672c19,[[-.243,.001,.001],[-.231,.074,.158],[-.18,.093,.173],[-.018,.085,.168],[.038,.067,.147],[.042,.002,.003]],32).position.x=.046
  for(let f of [-1,1])curl(bag,0xc07941,[[.116,.016,.136*f],[.126,-.047,.149*f],[.122,-.111,.128*f],[.135,-.118,0]],.006,.6)
  box(bag,0x904321,.108,-.038,.009,.04,.145,.29)

 }
 for(let s of [-1,1]){
  let arm=group(spine,s*.219,.42,0),elbow=group(arm,0,-.286,0),hand=group(elbow,0,-.257,0)
  arm.rotation.z=s*.11


  o(elbow,skin,0,-.112,0,.05,.164,.055);o(hand,skin,0,-.02,0,.056,.084,.043);o(hand,skin,-s*.039,.008,.024,.024,.051,.024)
  arms.push({s,arm,elbow,hand})
  const hip=group(root,.087*s,.84,0),knee=group(hip,0,-.397,0),foot=group(knee,0,-.397,0)
  cyl(hip,pants,0,-.197,0,.066,.401,1.26)
  o(knee,pants,0,0,0,.068,.074,.071)
  cyl(knee,pants,0,-.174,0,.052,.364,1.26)
  cyl(knee,0x5b4b55,0,-.322,0,.066,.06)


  legs.push({s,hip,knee,foot})
 }
 return {voice:0,stop:0,root,head,spine,eyes,arms,legs,bag,mouth}
}
// Sculpted rings describe the jaw, the lifted toe of each shoe and the cloth silhouettes.
function form(parent,col,rings,n=20){
 let xyz=[],idx=[]
 rings.forEach(([y,w,d,z=0],j)=>{
 for(let i=0;i<n;i++){
 let a=i*2*pi/n
 xyz.push(w*sin(a),y,z+d*cos(a))
 if(j){let b=(j-1)*n+i,c=(j-1)*n+(i+1)%n;idx.push(b,c,b+n,b+n,c,c+n)}
 }})
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(idx);g.computeVertexNormals()
 return mesh(parent,g,col,0,0,0)
}
function curl(parent,col,arr,r=0.02,end=.1){
 let path=new T.CatmullRomCurve3(arr.map(a=>new V(...a)))
 let geo=new T.TubeGeometry(path,12,r,7,false),p=geo.attributes.position
 for(let j=0;j<=12;j++){let v=path.getPointAt(j/12),f=.46*(1-j/12)+.72*sin(pi*j/12)+end
 for(let q=j*8;q<j*8+8;q++){
 let a=new V().fromBufferAttribute(p,q).sub(v).multiplyScalar(f).add(v)
 p.setXYZ(q,a.x,a.y,a.z)
 }}
 geo.computeVertexNormals();return mesh(parent,geo,col,0,0,0)
}
// Merge rigid pieces per bone, retaining normals and hand-painted material colours.
function bake(bone){
 const pos=[],norm=[],rgb=[],idx=[],v=new V
 for(const m of [...bone.children]){
  if(m.isGroup){bake(m);continue}
  if(!m.isMesh||m.material.map)continue
  m.updateMatrix()
  let normal=new T.Matrix3().getNormalMatrix(m.matrix),g=m.geometry,a=g.attributes.position,b=g.attributes.normal,k=pos.length/3,c=m.material.color
  for(let i=0;i<a.count;i++){
   v.fromBufferAttribute(a,i).applyMatrix4(m.matrix);pos.push(v.x,v.y,v.z)
   v.fromBufferAttribute(b,i).applyMatrix3(normal).normalize();norm.push(v.x,v.y,v.z)
   rgb.push(c.r,c.g,c.b)
  }
  for(let j=0;j<(g.index||a).count;j++)idx.push(k+(g.index?g.index.getX(j):j))
  bone.remove(m)
 }
 if(!pos.length)return
 const g=new T.BufferGeometry
 for(const [key,data] of Object.entries({position:pos,normal:norm,color:rgb}))g.setAttribute(key,new T.Float32BufferAttribute(data,3))
 g.setIndex(idx)
 let body=add(bone,new T.Mesh(g,paint),0,0,0);body.castShadow=true
}
const paint=new T.MeshBasicMaterial({vertexColors:true})
paint.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 vn;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vn=normalize(normalMatrix*normal);')
 s.fragmentShader='varying vec3 vn;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 n=normalize(vn);
 float l=dot(n,normalize(vec3(.64,.82,.52)));
 float r=dot(n,normalize(vec3(-.84,.5,-.34)));
 float edge=smoothstep(.03,.37,n.z);
 vec3 light=mix(vec3(.34,.21,.33),vec3(1.11,.98,.90),smoothstep(-.47,.38,l));
 outgoingLight=outgoingLight*light*(.42+.58*edge)+vec3(1.,.51,.18)*(.68*smoothstep(.60,.95,r)+.23*pow(max(l,0.),22.));
 #include <opaque_fragment>`)
}
function face(h,old){
 const p=h.head; p.position.y=old?.633:.782
 h.brows=[];h.eyes=[]
 const flesh=old?0xe49362:0xffae71,rose=old?0xcb6549:0xef8053,ink=0x381625
 if(old){
  form(p,flesh,[[-.215,.01,.01,.055],[-.196,.107,.116,.039],[-.147,.169,.16,.022],[-.082,.2,.177,.006],[.035,.194,.176],[.14,.167,.155],[.18,.002,.001]])
  for(let s of [-1,1]){
   o(p,0xd1beb1,.158*s,.012,-.06,.054,.121,.113)
   for(let j=0;j<4;j++)curl(p,0xf5dfc0,[[.168*s,.086,.061-j*.03],[.206*s,.039,.037-j*.034],[.196*s,-.056,-.014-j*.032]],.015)
   o(p,0xea9261,s*.116,-.068,.112,.066,.059,.046)
  }
  form(p,0x303343,[[.09,.17,.155],[.117,.213,.206,-.017],[.166,.239,.237,-.019],[.201,.207,.22,-.027],[.243,.086,.096,-.045],[.249,.001,.001,-.054]])
  o(p,0x1f1b27,0,.108,.13,.197,.021,.153).rotation.x=.099
  o(p,0x51474a,0,.25,-.047,.024,.013,.022)
  for(let s of [-1,1])curl(p,0x64595c,[[0,.25,-.04],[s*.128,.23,.015],[s*.194,.17,.117],[s*.182,.117,.091]],.004,.3)
 }else{
  form(p,flesh,[[-.231,.005,.006,.136],[-.228,.061,.069,.118],[-.196,.087,.096,.098],[-.145,.093,.106,.074],[-.09,.118,.128,.045],[-.044,.151,.149,.022],[.044,.165,.161,.001],[.143,.152,.135],[.207,.08,.096],[.22,.001,.001]])
  o(p,0x43181b,0,.063,-.087,.185,.179,.146)
  for(let j=0;j<15;j++){
   let a=.77+j*.337,u=sin(a),v=cos(a),dy=.033*cos(4*j)
   let lock=[[.051*u,.218,-.072],[.167*u,.192+dy,.155*v-.021],[.2*u,.082+dy,.192*v-.019],[.216*u,.061*v+dy,.24*v-.061],[.231*u,.061*v+dy+.018,.248*v-.108]]
   curl(p,[0x612217,0x853314,0x4c1d19][j%3],lock,.051)
   curl(p,0x994318,lock.map(([x,y,z])=>[x+u*.034,y+.025,z+v*.025]),.005)
  }
  for(let s of [-1,1]){
   curl(p,hair,[[.12*s,.13,.084],[.159*s,.063,.071],[.155*s,-.039,.061]],.033)
   curl(p,0x6a2a17,[[.082*s,-.015,-.152],[.143*s,-.11,-.115],[.096*s,-.142,-.047]],.038)
  }
  for(let j=0;j<3;j++){
   let a=j*.061
   curl(p,[0x7d2c12,0x9b4119,0x5e2119][j],[[.092,.194,.03],[-.023+a,.229,.101],[-.156+a,.173,.129],[-.21+a,.106+a*.45,.129],[-.237+a,.124+a*.41,.113]],.042)
  }
  curl(p,0x7a2c15,[[.017,.222,.054],[.079,.295,.071],[.034,.353,.081],[-.043,.339,.09],[-.061,.289,.081]],.027)
  curl(p,0x963c17,[[.01,.188,.104],[.092,.215,.106],[.152,.152,.148],[.14,.111,.149]],.034)
  curl(p,0x682514,[[.064,.205,.048],[.173,.191,.102],[.216,.223,.126]],.026)
 }
 for(let s of [-1,1]){
  let x=(old?.2:.163)*s
  o(p,flesh,x,-.036,0,.051,.062,.041)
  o(p,rose,x+s*.009,-.032,.024,.036,.044,.024)
  o(p,0x9e442e,x+s*.016,-.027,.039,.019,.027,.009)
  o(p,flesh,x,-.054,.043,.018,.019,.008)
  let eye=group(p,s*.069,old?.013:.034,old?.165:.147);eye.rotation.y=.36*s;h.eyes.push(eye)
  o(eye,0x733125,0,.006,0,.05,.058,.027)
  o(eye,0xfffae7,0,0,.005,.049,.056,.028)
  let iris=group(eye,0,0,.027);eye.userData.iris=iris
  o(iris,0x623020,0,0,0,.024,.035,.012);o(iris,0x221523,0,0,.007,.018,.028,.011)
  o(iris,0xfffbea,-.007,.014,.017,.007)
  let brow=group(p,.066*s,old?.077:.111,old?.153:.141);h.brows.push(brow)
  curl(brow,old?0xd4b9a2:ink,[[-.05*s,-.006,.019],[-.005*s,.017,.008],[.048*s,.008,-.027],[.072*s,-.017,-.052]],old?.019:.016,.35)
  if(old){
   curl(p,0xffe6c6,[[0,-.074,.211],[.052*s,-.073,.208],[.098*s,-.085,.172],[.136*s,-.068,.145]],.029,.19)
   curl(p,0x9a472f,[[.111*s,-.012,.154],[.136*s,-.006,.13],[.15*s,.001,.117]],.004)
  }
 }
 if(old)o(p,rose,0,-.036,.205,.064,.053,.077)
 else form(p,0xff985b,[[-.055,.006,.014,.181],[-.048,.043,.067,.202],[-.029,.045,.074,.212],[-.009,.033,.062,.212],[.026,.025,.039,.179],[.068,.019,.023,.15]])
 for(let s of [-1,1])o(p,0xa54a34,.032*s,-.045,old?.24:.231,.012,.007,.012)
 let mouth=h.mouth=group(p,0,old?-.113:-.103,old?.181:.172)
 o(mouth,ink,0,-.007,0,.077,.022,.014)
 o(mouth,0xfff8d4,0,.001,.012,.063,.009,.006)
 o(mouth,0xe57464,0,-.02,.009,.039,.006,.005)
 for(let s of [-1,1])curl(p,ink,[[.021*s,-.111,.182],[.067*s,-.101,.167],[.096*s,-.081,.141],[.104*s,-.068,.138]],.007,.24)
}

function sculpt(h,old){
 const {head,spine,bag,legs,arms}=h
 face(h,old)
 for(let child of [...spine.children])if(child.isMesh)spine.remove(child)
 const shirt=old?0x24314a:0x928141
 form(spine,shirt,[[-.025,.155,.115],[.009,.165,.122],[.062,.172,.12],[.084,.156,.121],[.16,.154,.118],[.34,.192,.148],[.416,.227,.14],[.462,.191,.111],[.501,.097,.097],[.5,.008,.016]])
 cyl(spine,skin,0,.552,0,.054,.275,1.19)
 for(let a of [-1,1]){
  curl(spine,old?0x172b46:0x686b32,[[a*.052,.018,.12],[a*.064,.29,.144],[a*.095,.438,.133]],.012,.5)
  let lapel=group(spine,.089*a,.454,.11)
  lapel.rotation.z=-a*.38
  form(lapel,old?white:0xaa9754,[[-.079,.001,.001,.049],[-.016,.057,.024,.021],[.055,.046,.023,-.014],[.061,.001,.001,-.017]])
  if(old)for(let j=0;j<4;j++)o(spine,0xc99c64,.041,.103+j*.074,.158,.011)
  curl(spine,old?0x171f33:0x5e552c,[[.13*a,.091,.073],[.094*a,.111,.099],[.145*a,.143,.06]],.007)
  if(!old)box(spine,shirt,a*.12,.308,.112,.085,.081,.035).rotation.y=.34*a
  if(!old)o(spine,0xc2a675,a*.115,.33,.138,.008)
 }
 o(spine,0xffebcc,0,.253,.122,.059,.244,.034)
 cyl(spine,0x472116,0,.018,0,.164,.052).scale.z*=.81
 box(spine,0xe3aa54,0,.021,.147,.067,.041,.013)
 if(!old){
  for(let f of [-1,1])curl(spine,0x592717,[[.152,.469,.078*f],[.08,.389,.15*f],[-.036,.233,.165*f],[-.138,.108,.13*f],[-.216,-.013,.054*f]],.019,.81)
  for(let j of [-1,1]){
   box(bag,0x4c2010,.131,-.137,j*.092,.021,.166,.043)
   box(bag,gold,.143,-.115,j*.092,.011,.042,.05)
   box(bag,0x592916,.15,-.115,j*.092,.005,.024,.028)
  }
  box(bag,white,.056,.053,-.019,.018,.092,.192).rotation.x=.15
 }
 for(let {s,arm,elbow,hand} of arms){
  arm.clear();arm.add(elbow)
  form(arm,old?white:shirt,[[-.265,.058,.062],[-.23,.073,.079],[-.215,.066,.073],[-.176,.068,.08],[-.15,.067,.072],[-.045,.078,.073],[.014,.069,.064],[.045,.041,.043],[.052,.001,.001]])
  cyl(arm,old?0xb5876d:0xa39c54,0,-.23,0,.079,.053)
  for(let j=0;j<4;j++){
   let finger=group(hand,.018*s,-.047,.036-j*.023)
   finger.rotation.x=.15*(j-1);finger.rotation.z=-s*.18
   o(finger,skin,0,-.021,0,.019,.049-j*.003,.014)
  }
  o(arm,old?white:shirt,0,-.175,0,.072,.054,.082)
  if(old){arm.scale.set(1.11,1,1.11);elbow.scale.y=1.09}
 }
 for(let {foot} of legs){
  foot.clear()
  form(foot,0x472218,[[-.09,.064,.125,.049],[-.083,.076,.146,.048],[-.062,.078,.149,.046],[-.055,.071,.145,.05]])
  form(foot,0x8b401d,[[-.059,.072,.143,.05],[-.026,.074,.142,.046],[-.005,.067,.128,.042],[.021,.067,.091,.002],[.066,.061,.071,0],[.085,.058,.057,0]])
  for(let j=0;j<3;j++)box(foot,0xdaa065,0,.017+j*.013,.106-j*.015,.103,.007,.021)
 }
 if(old){
  spine.scale.set(1.13,1,1.11)
  o(spine,0x283349,0,.194,.013,.191,.212,.165)
  for(let {hip,knee,s} of legs){hip.scale.set(1.24,1,1.24);hip.position.x=s*.108;hip.rotation.z=s*.07;knee.rotation.z=-s*.07}
 }
 bake(h.root)
 return h
}

const fill=new T.DirectionalLight(0xffdb9c,2.1);fill.position.set(-5,5,-4);S.add(fill)
const ground=add(S,new T.Mesh(new T.PlaneGeometry(10,4),new T.ShadowMaterial({opacity:.34,color:0x351b34,depthWrite:false})),8.7,0,0)
ground.rotation.x=-pi/2;ground.receiveShadow=true;ground.renderOrder=-1
const ben=sculpt(person(false),false),man=sculpt(person(true),true)
ben.bag.position.x*=-1
ben.bag.scale.x=-1
man.root.scale.setScalar(.80)
man.root.position.set(8.76,.18,-2.14);man.root.rotation.y=-.97
man.root.traverse(n=>{n.castShadow=false})
const check=document.createElement('canvas');check.width=check.height=64
const pen=check.getContext('2d');pen.fillStyle='#ffeed6';pen.fillRect(0,0,64,64);pen.fillStyle='#2e314c99';pen.fillRect(0,0,26,64);pen.fillRect(0,0,64,26)
const weave=new T.CanvasTexture(check);weave.colorSpace=T.SRGBColorSpace;weave.wrapS=weave.wrapT=T.RepeatWrapping;weave.repeat.set(10,6)
for(const {arm,elbow} of man.arms){
 const sleeve=new T.MeshStandardMaterial({map:weave})
 const a=cyl(arm,white,0,-.106,0,.084,.307,1.08);a.material=sleeve
 const b=cyl(elbow,white,0,-.087,0,.065,.245,1.23);b.material=sleeve
}
man.legs.forEach(({hip,knee,foot})=>{hip.rotation.x=-1.46;knee.rotation.x=1.38;foot.rotation.x=.14})
let dog=group(S,8.82,.506,-1.58);dog.scale.setScalar(.85)
o(dog,0xb96c35,0,0,0,.356,.153,.211);o(dog,0xe29d55,-.2,.015,.12,.163,.138,.162);o(dog,cream,-.27,-.035,.224,.117,.072,.088);o(dog,iron,-.29,-.014,.29,.038)
for(let s of [-1,1]){o(dog,boot,-.2+s*.127,.033,.16,.053,.107,.079);o(dog,dark,-.219+s*.06,.052,.258,.032,.006,.014)}
o(dog,cream,.113,-.062,.172,.216,.068,.076)
dog.traverse(n=>n.castShadow=false)
const pic=group(S)
box(pic,white,0,0,0,.17,.13,.012);box(pic,0x4d3023,0,0,.011,.145,.105,.006)
o(pic,0x331a27,0,.006,.02,.025,.031,.004);o(pic,0xe9a775,.004,.006,.025,.016,.018,.003);o(pic,0x34212a,0,-.038,.02,.031,.023,.003)
box(pic,0xdfbb8e,0,.031,.013,.141,.032,.003)
for(let i=-2;i<3;i++){box(pic,0x3f302c,i*.029,-.011,.016,.009,.069,.004)};pic.rotation.x=.8;pic.rotation.y=.35
// Contact shadows and feet locked to the platform
let sh=document.createElement('canvas');sh.width=sh.height=96
let sc=sh.getContext('2d'),grad=sc.createRadialGradient(48,48,1,48,48,48);grad.addColorStop(0,'#1b0e19bb');grad.addColorStop(1,'#1b0e1900');sc.fillStyle=grad;sc.fillRect(0,0,96,96)
let sm=new T.MeshBasicMaterial({map:new T.CanvasTexture(sh),transparent:true,depthWrite:false})
function shadow(x,z,w,d){let h=add(S,new T.Mesh(new T.PlaneGeometry(w,d),sm),x,.026,z);h.rotation.x=-pi/2;return h}
let shade=shadow(0,0,1.2,.65);shadow(8.72,-1.78,1.6,1.78).position.y=.405;shadow(8.82,-1.58,.85,.82).position.y=.398
let introBlend=1,entering=true;let x=7.20,target=x,t=1,phase=0,speed=0,dir=1,turn=null,action=null,zoom=0,closer=false,greet=0,talkUntil=0,who,follow=x,yaw=0,gesture=.96,clickTime=-1,slow=false
// World X projects exactly onto the painted pavement. Constant depth throughout.
const path=()=>0,angle=()=>0
const lo=6.98,hi=11.15
function animate(dt){
 let d=target-x,sign=Math.sign(d),remaining=abs(d)
 if(action&&remaining<=.001&&target===7.77&&dir<0)sign=1
 if(!turn&&((remaining>.001&&sign!==dir)||(action&&remaining<=.001&&dir!==sign&&sign===1))){turn={age:0,from:dir,walk:speed/1.63};speed=0}
 let spin=0,lean=0,heading=dir,settle=0
 if(turn){
  turn.age+=dt
  settle=turn.walk*(1-smooth(turn.age/.15));let u=clamp((turn.age-.015)/.46);spin=sin(pi*u);heading=turn.from*(1-2*smooth(u))
  lean=turn.from*spin
  if(u>=1){dir=-turn.from;turn=null;phase=0}
 }else if(remaining>.001){
  speed=min(speed+dt*6.2,1.63,Math.sqrt(9*remaining))
  let step=min(remaining,dt*speed/Math.hypot(1,Math.tan(angle(x))))
  phase+=step*Math.hypot(1,Math.tan(angle(x)))*pi/.61
  x+=step*dir
 }else{speed=0;if(action){let fn=action;action=null;fn()}}
 let walk=smooth(speed/1.63+settle),cycle=sin(phase)*walk,bob=walk*(.003+.048*cos(phase)**2)
 let a=angle(x),rel=clamp(a-yaw,-.31,.31)
 let facing=yaw+heading*1.22+rel*abs(heading)*.21
 // Rotate about the inside foot, bring the free leg through the turn.
 let pivot=turn?turn.from*.087:0
 ben.root.position.set(x-pivot*cos(facing)*spin,0,path(x)+pivot*sin(facing)*spin)
 ben.root.rotation.y=facing
 shade.position.set(x,.026,path(x))
 introBlend*=entering?1:Math.exp(-dt*8)
 let hipH=.870-.033*introBlend-bob-.031*spin
 ben.spine.position.y=hipH+.006*sin(t*2.8)
 ben.spine.rotation.set(.052*walk+.035*spin+.11*gesture,-.15*cycle-.24*lean,.023*cos(phase)*walk)
 ben.head.rotation.set(.028*sin(t*2.1)+gesture*.21,-.29*lean+.075*cycle+.048*sin(t*1.7),.045*sin(t*1.9))
 ben.bag.rotation.x=.19*cycle+.085*walk*cos(phase)+.39*lean;ben.bag.rotation.z=.15*spin+.05*walk
 for(let {s,hip,knee,foot} of ben.legs){
  let u=(phase/(2*pi)+(s===1?.5:0))%1
  let swing=clamp((u-.5)*2),lift=.134*sin(pi*swing)*walk+(turn&&s!==turn.from?.105*spin:0)
  let pose=(1-walk)*(1-spin)*(.135+.129*introBlend)*s*heading;let forward=pose+(u<.5?.305-1.22*u:-.305+.61*smooth(swing))*walk+.11*lift
  let down=hipH-.09-lift,flex=Math.acos(clamp(Math.hypot(down,forward)/.794))
  hip.position.y=hipH;hip.rotation.x=-Math.atan2(forward,down)-flex;knee.rotation.x=flex*2;foot.rotation.x=-hip.rotation.x-knee.rotation.x+.24*sin(2*pi*swing)*walk
 }
 gesture+=((t<greet?1:entering?.96:0)-gesture)*min(1,dt*7);pic.visible=gesture>.08;pic.scale.setScalar(gesture*1.30)
 for(let {s,arm,elbow} of ben.arms){
  let hold=s>0?gesture:0, breathe=.024*sin(t*2.8+s)*(1-walk)
  arm.rotation.x=-s*cos(phase)*.5*walk+breathe-.08-.69*hold-(s<0?ben.voice*.33:0)+(s<0?.58*gesture:0)+.21*lean
  arm.rotation.z=s*(.12+.09*walk+.13*spin+(s===-1?.17*(1-hold):0))
  elbow.rotation.x=-.31-.16*walk+.08*hold-1.47*hold-(s<0?ben.voice*(.98+.24*sin(t*5)):0)
 }
 if(pic.visible){
 ben.arms[1].hand.getWorldPosition(pic.position)
 pic.position.y+=.094;pic.position.x+=.048*sin(ben.root.rotation.y);pic.position.z+=.048*cos(ben.root.rotation.y)
 pic.rotation.set(.08,yaw+.42*dir,-.16*dir,'YXZ')
 }


 let damp=(v,to,rate)=>v+(to-v)*(1-Math.exp(-dt*rate))

 let facingMan=dir===1&&x<8.76

 man.spine.rotation.x=.113+.018*sin(t*1.83)+.115*gesture*(1-introBlend)
 man.head.rotation.y=damp(man.head.rotation.y,clamp((x-8.76)*.47+.62,-.29,1.32),6)
 man.head.rotation.x=-.19+.037*sin(t*2.9)+.09*man.voice*sin(t*6.4)
 man.head.rotation.z=.049*sin(t*1.72)+.08*man.voice
 for(let {s,arm,elbow,hand} of man.arms){
  let lift=s<0?man.voice:0
  arm.rotation.x=-.52-lift*(.46+.14*sin(t*5.7))
  elbow.rotation.x=-.66-lift*(.9+.23*cos(t*5.7))
  hand.rotation.z=lift*.86;hand.rotation.y=-lift*.7
 }
 for(let h of [man,ben]){
  let speak=who===h&&t<h.stop
  h.voice=damp(h.voice,speak?1:0,9)
  let syllable=h.voice*(.25+.75*abs(sin(t*11.4)))*(.64+.36*sin(t*7))
  h.mouth.scale.y=.74+1.24*syllable;h.mouth.scale.x=1-.23*syllable
  h.mouth.position.y=(h===ben?-.103:-.113)-.013*syllable
  let blink=(t+(h===ben?0:1.75))%4.36
  h.eyes.forEach((e,i)=>{
    let side=i?1:-1
    e.scale.y=(h===ben?1:.73)*(1-.96*smooth(1-abs(blink-.12)/.104))
    let iris=e.userData.iris
    iris.position.x=damp(iris.position.x,-side*.006+(h===ben?.012*heading:clamp(x-8.76,-1,1)*.012),10)
    iris.position.y=(h===ben?-.007*gesture:.003)+.004*sin(2*t)
    h.brows[i].position.y=(h===ben?.111:.077)+h.voice*(.009+.011*sin(4*t+side))+.003*sin(t*2)
  })
 }
 ben.head.rotation.y+=-.216*heading*(1-walk)+.07*sin(t*2.8)*ben.voice
 ben.head.rotation.x+=ben.voice*.052*sin(t*6.2)-(facingMan?.092:0)*man.voice
  dog.scale.y=.85+.041*sin(t*2.8)
}
const pointer=group(S)
mesh(pointer,new T.RingGeometry(.105,.142,32),cream,0,.033,0).rotation.x=-pi/2
const stage=$('#stage')
let scale=1,panX=0,panY=0
function resize(){
 let r=$('main').getBoundingClientRect()
 R.setPixelRatio(min(max(innerWidth<960?1.35:1.55,devicePixelRatio),2.25,innerWidth<960?1620/r.width:2450/r.width))
 R.setSize(r.width,r.height,false)
 C.position.set(836/143,2.47+18*sin(.145),18*cos(.145))
 C.lookAt(836/143,2.47,0);C.updateMatrixWorld()
}
window.onresize=resize;resize()
function camera(dt){
 zoom+=((closer?1:0)-zoom)*(1-Math.exp(-dt*5))
 scale=1+.68*zoom
 // Optional detail is a common crop of every layer. No orbit or change of lens.
 panX=(1-scale)*.79;panY=(1-scale)*.86
 stage.style.transform='translate('+100*panX+'%,'+100*panY+'%) scale('+scale+')'
}
function screenPoint(u,v){return [(panX+u*scale)*canvas.clientWidth,(panY+v*scale)*canvas.clientHeight]}
function proj(v){v.project(C);return screenPoint((v.x+1)/2,(1-v.y)/2)}
function place(el,a,b){let w=el.offsetWidth/2+6;el.style.left=clamp(a,w,canvas.clientWidth-w)+'px';el.style.top=max(el.offsetHeight+6,b)+'px'}
function say(h,str,dur=4){if(who&&who!==h)who.stop=t;who=h;h.stop=t+min(dur,.55+str.length*.065);talkUntil=t+dur;$('#say').textContent=str;$('#say').style.color=h===ben?'#ffdc90':'#fff9e2'}
function choices(arr=[]){$('#choices').replaceChildren();for(let [n,fn] of arr){let b=document.createElement('button');b.textContent=n;b.onclick=()=>{choices();fn()};$('#choices').append(b)}}
let got=false
function converse(){
 say(man,'Tu de chi si’ fio?',12)
 choices([['Sono canadese.',()=>say(man,'Ho chiesto de chi si’ fio. Mica dove t’hanno parcheggiato.')],['Vittorio Detto era mio nonno.',()=>say(man,'E allora perché parli come il navigatore?')],['Mostra la foto',photo]])
}
function photo(){greet=t+4;got=true;say(man,'Quella è la vetrina del Chinatown. Guarda dietro.',6);choices([['Gira la foto',()=>{say(ben,'«Dove tutti parlano e nessuno ascolta.»',5);choices([['Guarda il riflesso',()=>say(man,'Dietro a lei, dentro la foto. Per carità, famme guidà a me.')]])}]])}
const items=[
 {v:[1253,620,64,78],n:'Parla con il pensionato',x:7.77,fn:converse},
 {v:[1261,717,63,29],n:'Osserva il cane',x:8.03,fn:()=>say(ben,'Dormendo corre più di me da sveglio.')},
 {v:[1340,563,36,151],n:'Ascolta la radio',x:10.12,fn:()=>{say(ben,'Quella voce… è la ragazza della foto.');choices([['Entra nella mostra',()=>location.href='../narrativa/Ben_Detto_12_Forestiero.html']])}},
 {v:[1046,344,172,49],n:'Leggi il cartello',x:7.29,fn:()=>say(ben,'Tolentino. Bene. Per ora coincide tutto col biglietto.')}
]
function hit(px,py){
 let best,score=1
 for(const it of items){
 let [u,v,w,h]=it.v,[a,b]=screenPoint(u/1672,v/941),unit=canvas.clientWidth*scale/1672
 let val=Math.hypot((px-a)/max(15,unit*w),(py-b)/max(14,unit*h))
 if(val<score){score=val;best=it}
 }return best
}
function coords(e){let r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
canvas.onpointermove=e=>{if(e.pointerType!=='mouse')return;let [a,b]=coords(e),it=hit(a,b);canvas.style.cursor=it?'pointer':'default';$('#hover').textContent=it?.n||'';place($('#hover'),a,b-11)}
canvas.onpointerleave=()=>$('#hover').textContent=''
function move(q,fn){entering=false;target=clamp(q,lo,hi);action=fn;clickTime=t;pointer.position.set(target,0,path(target));bagOpen(false);$('#hover').textContent='';choices();talkUntil=0;greet=0;if(who)who.stop=0}
canvas.onpointerdown=e=>{
 const [a,b]=coords(e),it=hit(a,b)
 if(it){move(it.x,it.fn);return}
 const u=(a/canvas.clientWidth-panX)/scale
 move(u*1672/143)
 if(u<.5&&x===lo) say(ben,'Ho appena fatto otto ore di volo. Fammi almeno uscire dalla stazione.',3)
}
$('#closeup').onclick=()=>{closer=!closer;$('#closeup').classList.toggle('on',closer);$('#closeup').setAttribute('aria-pressed',closer);$('#closeup').ariaLabel=$('#closeup').title=closer?'Campo largo':'Dettaglio';$('#tip').hidden=true}
$('#fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
function bagOpen(open){
 $('#panel').hidden=!open
 $('#bag').setAttribute('aria-expanded',open)
 $('#choices').hidden=open
 $('#tip').hidden=true
 $('#panel p').textContent=got?'Il pensionato ha riconosciuto il Chinatown.':'Sul retro della foto c’è la grafia di Vittorio.'
}
$('#bag').onclick=()=>bagOpen($('#panel').hidden)
$('#closebag').onclick=()=>bagOpen(false)
$('#photo').onclick=()=>move(7.77,photo)
$('#tape').onclick=()=>move(10.12,items[2].fn)
window.addEventListener('keydown',e=>{if(e.key==='Escape')bagOpen(false)})
if(!document.fullscreenEnabled)$('#fs').hidden=true
// Painted stage: particles, airborne birds, light pools and drifting leaf shadows.
const airLayer=$('#air'),ctx=airLayer.getContext('2d')
let wind=Array.from({length:26},()=>({u:rnd(),v:rnd(),f:rnd(),phase:rnd()*6.28}))
let lastAir=-1
function air(time){
 if(time-lastAir<1/30)return
 lastAir=time
 let g=ctx
 g.clearRect(0,0,1672,941)
 for(let [a,b,r] of [[1083,283,66],[1033,431,34],[1023,472,18],[892,512,13],[820,510,12]]){
  let h=g.createRadialGradient(a,b,0,a,b,r)
  h.addColorStop(0,'rgba(255,195,94,'+(.31+.055*sin(time*3+a))+')');h.addColorStop(1,'#ffb34100');g.fillStyle=h;g.fillRect(a-r,b-r,r*2,r*2)
 }
 for(let j=0;j<4;j++){
  const u=(time*37+j*33)%1190-370,v=86+j*13+13*sin(time*.8+j)
  if(u>686||u<0)continue
  let flap=sin(time*8+j)*4
  g.strokeStyle='#4b4a58ad';g.lineWidth=1.5;g.beginPath();g.moveTo(u-7,v-flap);g.quadraticCurveTo(u-2,v-2,u,v+2);g.quadraticCurveTo(u+3,v-2,u+7,v-flap);g.stroke()
 }
 for(let i=0;i<wind.length;i++){
  let {u,v,f,phase:a}=wind[i],d=(time*(.052+f*.045)+v)%1
  let px=80+u*486+sin(a+time*1.3)*41+145*d,py=412+d*264
  g.save();g.translate(px,py);g.rotate(a+time*2);g.fillStyle=i%2?'#b63c18':'#e47a1d';g.globalAlpha=sin(pi*d);g.beginPath();g.ellipse(0,0,1.7+f*3,1+.72*sin(4*time+a),0,0,2*pi);g.fill();g.restore()
  if(i<10){g.fillStyle='rgba(255,231,141,'+(.41+.3*sin(t+a))+')';g.beginPath();g.arc(957+u*563+sin(.4*t+a)*28,575+((v+time*.032)%1)*253,1.1+f,0,pi*2);g.fill()}
 }
 for(let j=0;j<64;j++){
  let l=wind[j%26],px=1454+l.u*269+sin(time*1.5+l.phase)*10,py=568+l.v*214+cos(time*1.1+l.phase)*6
  g.fillStyle='rgba(69,30,35,.078)';g.beginPath();g.ellipse(px,py,13+j%11,6+j%4,-.7+sin(l.phase+time)*.39,0,2*pi);g.fill()
 }
}

let last=0
function tick(ms){
 let dt=min(.065,(ms-last)/1000);last=ms;t+=dt
 camera(dt);animate(dt)
 pointer.visible=t-clickTime<.5&&abs(target-x)>.12
 if(t>talkUntil)$('#say').textContent=''
 else if(who){let [a,b]=proj(who.root.position.clone().add(new V(0,who===ben?2.13:1.58,0)));place($('#say'),a,b)}
 air(t);R.setScissor(canvas.clientWidth*.43,0,canvas.clientWidth*.57,canvas.clientHeight*.65);R.setScissorTest(true);R.render(S,C);requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
