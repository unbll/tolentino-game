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
function batch(p){p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert(),ps=[],cs=[],v=new V;p.traverse(o=>{if(!o.isMesh)return;let g=o.geometry,m=inv.clone().multiply(o.matrixWorld),a=g.attributes.position,c=o.material.color;for(let i=0;i<(g.index||a).count;i++){v.fromBufferAttribute(a,g.index?g.index.getX(i):i).applyMatrix4(m);ps.push(v.x,v.y,v.z);cs.push(c.r,c.g,c.b)}});let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('color',new T.Float32BufferAttribute(cs,3));g.computeVertexNormals();p.clear();let o=add(p,new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:false})),0,0,0);o.receiveShadow=o.castShadow=true}
const brick=0xc87a54,cream=0xffda99,stone=0xe6b07d,roof=0xa44934,wood=0x663333,dark=0x362639,gold=0xffaf26,greens=[0x476637,0x809533,0x9ca72f,0x345941,0x637b28],red=[0xe82c40,0xff5436,0xff9670]
const iron=0x34313a, plaster=0xe59666,white=0xffeed2,glass=0x304553,slate=0x576261, bg=group(S)
const B=(...a)=>box(world,...a), round=new T.SphereGeometry(1,16,12),o=(p,c,x,y,z,a,b=a,d=a)=>mesh(p,round,c,x,y,z,a,b,d)
const skin=0xf6a16c,hair=0x552617,pants=0x3f3546,coat=0x788143,boot=0x76361e
function person(old){
 const root=group(S),spine=group(root,0,.857,0),head=group(spine,0,.69,0),legs=[],arms=[],eyes=[]
 let shirt=old?0x2d4666:coat
 const mouth=null
 o(root,pants,0,.82,0,.17,.118,.123)
 const bag=group(spine,.185,.02,0)
 if(!old){
  box(spine,0x753820,0,.247,.165,.053,.64,.029).rotation.z=.659
  box(spine,boot,0,.247,-.155,.053,.64,.029).rotation.z=.659
  box(bag,boot,.032,-.10,.009,.145,.264,.296)
  box(bag,0x9b4423,.103,-.041,.009,.04,.155,.31)
  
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
 return {root,head,spine,eyes,arms,legs,bag,mouth}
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
function sculpt(h,old){
 const {head,spine,bag,legs,arms}=h
 head.clear();h.eyes=[]
 head.position.y=old?.655:.698
 form(head,skin,[[-.201,.008,.01,.111],[-.194,.075,.069,.096],[-.15,.106,.106,.06],[-.11,.126,.118,.043],[-.056,.158,.15,.014],[.014,.164,.155,.003],[.094,.171,.144,-.005],[.159,.137,.129,-.01],[.199,.045,.062,0],[.203,.001,.001]])
 form(head,0xf09559,[[-.063,.008,.025,.166],[-.045,.049,.048,.193],[-.019,.043,.059,.212],[.012,.03,.044,.18],[.059,.024,.021,.154]])
 for(let side of [-1,1]){
 let a=side
 o(head,skin,.164*a,-.024,-.007,.043,.055,.041)
 o(head,0xc45e38,.181*a,-.022,.018,.021,.035,.021)
 let eye=group(head,.068*a,.036,.14);h.eyes.push(eye)
 eye.rotation.y=.27*a
 o(eye,0xfff8d8,0,0,0,.042,.054,.027)
 o(eye,0x552d1c,-a*.004,0,.021,.022,.035,.013)
 o(eye,0x251919,-a*.004,0,.03,.015,.025,.009)
 o(eye,white,-.007,.014,.038,.007)
 curl(head,old?0xe6d6c6:0x391819,[[.024*a,.096,.156],[.078*a,.121,.137],[.134*a,.094,.084]],.017,.38)
 curl(head,0x66251b,[[.022*a,.063,.151],[.075*a,.089,.144],[.112*a,.068,.134]],.005,.3)
 o(head,old?0xc7b7ad:hair,.141*a,.053,-.04,.037,.103,.106)
 if(!old)curl(head,hair,[[.132*a,.114,.072],[.154*a,.051,.056],[.16*a,-.013,.044]],.026,.2)
 else o(head,white,a*.042,-.067,.17,.057,.024,.023).rotation.z=-a*.2
 }
 h.mouth=o(head,0x5e1816,0,-.106,.163,.068,.011,.014)
 curl(head,0x632520,[[-.092,-.074,.133],[-.051,-.099,.16],[0,-.105,.171],[.06,-.096,.157],[.09,-.074,.135]],.009,.35)
 o(head,0xfff6df,0,-.101,.175,.057,.007,.004)
 if(old){
 head.scale.set(1.17,.98,1.04)
 o(head,0x474147,0,.156,-.02,.198,.096,.19);o(head,iron,0,.116,.13,.177,.019,.146)
 o(head,0x312f39,0,.246,-.011,.019)
 }else{
 o(head,hair,0,.06,-.083,.177,.175,.123)
 for(let j=0;j<20;j++){
 let a=pi*(.15+j*.085),sx=sin(a),cz=cos(a),length=j%3*.016
 curl(head,[0x673019,0x482017,0x7d3619,0x592112][j%4],[[.04*sx,.212,-.018],[.152*sx,.164+.02*sin(j),.137*cz-.012],[.183*sx,.091+.058*cz,.179*cz-.023],[.207*sx,.047+.07*cz-length,.204*cz-.07]],.047+length*.4)
 }
 curl(head,0x7c3918,[[-.153,.125,.061],[-.061,.204,.106],[.063,.222,.12],[.095,.148,.161],[.079,.106,.158]],.057)
 curl(head,0x984715,[[-.135,.142,.08],[-.055,.232,.098],[.019,.249,.127],[.057,.211,.17]],.028)
 curl(head,0x6d2c12,[[.037,.205,.032],[.089,.284,.064],[.052,.356,.072],[-.017,.377,.071],[-.061,.339,.08]],.025)
 curl(head,0x8c3d13,[[.056,.185,.054],[.136,.247,.09],[.206,.241,.102],[.234,.29,.135]],.026)
 }
 // Replace the temporary jacket and shoes while preserving the joint hierarchy.
 for(let child of [...spine.children])if(child.isMesh)spine.remove(child)
 const shirt=old?0x324161:0x85843e
 form(spine,shirt,[[-.025,.155,.115],[.009,.165,.122],[.062,.172,.12],[.084,.156,.121],[.16,.154,.118],[.34,.192,.148],[.416,.227,.14],[.462,.191,.111],[.501,.097,.097],[.5,.008,.016]])
 cyl(spine,skin,0,.519,0,.063,.222)
 for(let a of [-1,1]){
  curl(spine,old?0x172b46:0x686b32,[[a*.052,.018,.12],[a*.064,.29,.144],[a*.095,.438,.133]],.012,.5)
  box(spine,old?white:0xa29d55,.081*a,.463,.092,.081,.094,.076).rotation.z=-a*.63
  box(spine,shirt,a*.12,.308,.112,.085,.081,.035).rotation.y=.34*a
  o(spine,0xc2a675,a*.115,.33,.138,.008)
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
  for(let j=0;j<3;j++)o(hand,skin,.022*s,-.045,.019-j*.021,.032,.055,.014)
 }
 for(let {foot} of legs){
  foot.clear()
  form(foot,0x472218,[[-.09,.064,.125,.049],[-.083,.076,.146,.048],[-.062,.078,.149,.046],[-.055,.071,.145,.05]])
  form(foot,0x8b401d,[[-.059,.072,.143,.05],[-.026,.074,.142,.046],[-.005,.067,.128,.042],[.021,.067,.091,.002],[.066,.061,.071,0],[.085,.058,.057,0]])
  for(let j=0;j<3;j++)box(foot,0xdaa065,0,.017+j*.013,.106-j*.015,.103,.007,.021)
 }
 return h
}

const fill=new T.DirectionalLight(0xffdb9c,2.1);fill.position.set(-5,5,-4);S.add(fill)
const ground=add(S,new T.Mesh(new T.PlaneGeometry(10,4),new T.ShadowMaterial({opacity:.34,color:0x351b34,depthWrite:false})),8.7,0,0)
ground.rotation.x=-pi/2;ground.receiveShadow=true;ground.renderOrder=-1
const ben=sculpt(person(false),false),man=sculpt(person(true),true)
ben.bag.position.x*=-1
ben.bag.scale.x=-1
man.root.scale.setScalar(.81)
man.root.position.set(8.76,.18,-2.14);man.root.rotation.y=-.83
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
box(pic,0xdfbb8e,0,.031,.013,.141,.032,.003)
for(let i=-2;i<3;i++){box(pic,0x3f302c,i*.029,-.011,.016,.009,.069,.004)};pic.rotation.x=.8;pic.rotation.y=.35
// Contact shadows and feet locked to the platform
let sh=document.createElement('canvas');sh.width=sh.height=96
let sc=sh.getContext('2d'),grad=sc.createRadialGradient(48,48,1,48,48,48);grad.addColorStop(0,'#1b0e19bb');grad.addColorStop(1,'#1b0e1900');sc.fillStyle=grad;sc.fillRect(0,0,96,96)
let sm=new T.MeshBasicMaterial({map:new T.CanvasTexture(sh),transparent:true,depthWrite:false})
function shadow(x,z,w,d){let h=add(S,new T.Mesh(new T.PlaneGeometry(w,d),sm),x,.026,z);h.rotation.x=-pi/2;return h}
let shade=shadow(0,0,1.2,.65);shadow(8.72,-1.78,1.6,1.78).position.y=.405;shadow(8.82,-1.58,.85,.82).position.y=.398
let entering=true;let x=7.20,target=x,t=1,phase=0,speed=0,dir=1,turn=null,action=null,zoom=0,closer=false,greet=0,talkUntil=0,who,follow=x,yaw=0,gesture=.96,clickTime=-1,slow=false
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
  settle=turn.walk*(1-smooth(turn.age/.15));let u=clamp((turn.age-.07)/.52);spin=sin(pi*u);heading=turn.from*(1-2*smooth(u))
  lean=turn.from*spin
  if(u>=1){dir=-turn.from;turn=null;phase=0}
 }else if(remaining>.001){
  speed=min(speed+dt*6.2,1.63,Math.sqrt(9*remaining))
  let step=min(remaining,dt*speed/Math.hypot(1,Math.tan(angle(x))))
  phase+=step*Math.hypot(1,Math.tan(angle(x)))*pi/.61
  x+=step*dir
 }else{speed=0;if(action){let fn=action;action=null;fn()}}
 let walk=speed/1.63+settle,cycle=sin(phase)*walk,bob=.035*cycle*cycle
 let a=angle(x),rel=clamp(a-yaw,-.31,.31)
 let facing=yaw+heading*1.22+rel*abs(heading)*.21
 // Rotate about the inside foot, bring the free leg through the turn.
 let pivot=turn?turn.from*.087:0
 ben.root.position.set(x-pivot*cos(facing)*spin,0,path(x)+pivot*sin(facing)*spin)
 ben.root.rotation.y=facing
 shade.position.set(x,.026,path(x))
 let hipH=(entering?.834:.85)-bob-.031*spin
 ben.spine.position.y=hipH+.006*sin(t*2.8)
 ben.spine.rotation.set(.052*walk+.035*spin+.11*gesture,-.15*cycle-.24*lean,.023*cos(phase)*walk)
 ben.head.rotation.set(.028*sin(t*2.1)+gesture*.21,-.16*lean+.075*cycle+.048*sin(t*1.7),.045*sin(t*1.9))
 ben.bag.rotation.x=.23*cycle+.45*lean;ben.bag.rotation.z=.15*spin+.05*walk
 for(let {s,hip,knee,foot} of ben.legs){
  let u=(phase/(2*pi)+(s===1?.5:0))%1
  let swing=clamp((u-.5)*2),lift=.134*sin(pi*swing)*walk+(turn&&s!==turn.from?.105*spin:0)
  let pose=(1-walk)*(1-spin)*(entering?.264:.135)*s*dir;let forward=pose+(u<.5?.305-1.22*u:-.305+.61*smooth(swing))*walk+.11*lift
  let down=hipH-.09-lift,flex=Math.acos(clamp(Math.hypot(down,forward)/.794))
  hip.position.y=hipH;hip.rotation.x=-Math.atan2(forward,down)-flex;knee.rotation.x=flex*2;foot.rotation.x=-hip.rotation.x-knee.rotation.x+.24*sin(2*pi*swing)*walk
 }
 gesture+=((t<greet?1:entering?.96:0)-gesture)*min(1,dt*7);pic.visible=gesture>.08;pic.scale.setScalar(gesture*1.30)
 for(let {s,arm,elbow} of ben.arms){
  let hold=s>0?gesture:0
  arm.rotation.x=-s*cos(phase)*.5*walk-.10-.67*hold+(s<0?.58*gesture:0)+.21*lean
  arm.rotation.z=s*(.12+.09*walk+.13*spin+(s===-1?.17*(1-hold):0))
  elbow.rotation.x=-.22-.19*walk-1.47*hold
 }
 if(pic.visible){
 ben.arms[1].hand.getWorldPosition(pic.position)
 pic.position.y+=.107;pic.position.x+=.048*sin(ben.root.rotation.y);pic.position.z+=.048*cos(ben.root.rotation.y)
 pic.rotation.set(.08,yaw+.42*dir,-.16*dir,'YXZ')
 }
 let chatting=who===man&&talkUntil>t
 man.spine.rotation.x=.15+.02*sin(t*1.8);man.root.rotation.y=-.86;man.head.rotation.y=clamp((x-8.76)*.31+.46,-.38,1.01);man.head.rotation.x=.05*sin(3*t)-.12
 for(let {s,arm,elbow} of man.arms){arm.rotation.x=-.67-(chatting&&s<0?.39+.17*sin(t*6):0);elbow.rotation.x=-.51-(chatting&&s<0?.91+.18*sin(t*5):0)}
 for(let h of [man,ben]){h.mouth.scale.y=.011+(who===h&&t<talkUntil?.019*abs(sin(t*13)):0);h.eyes.forEach(e=>e.scale.y=(t+(h===ben?0:1))%3.62<.12?.09:1)}
 dog.scale.y=.85+.041*sin(t*2.8)
}
const pointer=group(S)
mesh(pointer,new T.RingGeometry(.105,.142,32),cream,0,.033,0).rotation.x=-pi/2
const stage=$('#stage')
let scale=1,panX=0,panY=0
function resize(){
 let r=$('main').getBoundingClientRect()
 R.setPixelRatio(min(devicePixelRatio,2,2100/r.width))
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
function say(h,str,dur=4){who=h;talkUntil=t+dur;$('#say').textContent=str;$('#say').style.color=h===ben?'#ffdc90':'#fff9e2'}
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
function move(q,fn){entering=false;target=clamp(q,lo,hi);action=fn;clickTime=t;pointer.position.set(target,0,path(target));$('#tip').hidden=$('#panel').hidden=true;$('#hover').textContent='';choices();talkUntil=0;greet=0}
canvas.onpointerdown=e=>{
 const [a,b]=coords(e),it=hit(a,b)
 if(it){move(it.x,it.fn);return}
 const u=(a/canvas.clientWidth-panX)/scale
 move(u*1672/143)
 if(u<.5&&x===lo) say(ben,'Ho appena fatto otto ore di volo. Fammi almeno uscire dalla stazione.',3)
}
$('#closeup').onclick=()=>{closer=!closer;$('#closeup').classList.toggle('on',closer);$('#closeup').textContent=closer?'Campo largo':'Dettaglio';$('#tip').hidden=true}
$('#fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
$('#bag').onclick=()=>{let p=$('#panel');p.hidden=!p.hidden;p.innerHTML='<p>'+(got?'Il pensionato riconosce il Chinatown.':'Sul retro della foto c’è la grafia di Vittorio.')+'</p><button id="photo">Foto di Ada</button> <button id="tape">Registratore</button>';$('#photo').onclick=()=>move(7.77,photo);$('#tape').onclick=()=>move(10.12,items[2].fn)}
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
 else if(who){let [a,b]=proj(who.root.position.clone().add(new V(0,who===ben?2.05:1.58,0)));place($('#say'),a,b)}
 air(t);R.render(S,C);requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
