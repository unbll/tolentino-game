'use strict'
const T=THREE,$=s=>document.querySelector(s),canvas=$('canvas'),S=new T.Scene,C=new T.PerspectiveCamera(36,16/9,.06,145),V=T.Vector3,pi=Math.PI,{sin,cos,abs,min,max}=Math,clamp=(v,l=0,h=1)=>max(l,min(v,h)),smooth=v=>clamp(v)**2*(3-2*clamp(v))
if(!canvas.getContext('webgl2',{antialias:true})){ $('#tip').textContent='Attiva WebGL 2 per vedere la stazione in 3D.';throw Error('WebGL2')}
const R=new T.WebGLRenderer({canvas,antialias:true})
let seed=138,rnd=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(rnd()*a.length)]
S.background=new T.Color(0x84b9ee);S.fog=new T.FogExp2(0xffdfbc,.016)
const softGPU=/swiftshader|llvmpipe/i.test(R.getContext().getParameter(R.getContext().getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL||R.getContext().RENDERER))
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
S.add(new T.HemisphereLight(0xfff5ff,0xffccb9,1.42))
let sun=new T.DirectionalLight(0xffe6bc,3.05);sun.position.set(-16,19,17);sun.castShadow=true;sun.shadow.mapSize.setScalar(softGPU?512:innerWidth<950?1024:1536);Object.assign(sun.shadow.camera,{left:-24,right:24,top:21,bottom:-21,near:1,far:65});sun.shadow.normalBias=.025;sun.shadow.bias=-.00025;S.add(sun)
function add(p,o,x,y,z){p.add(o);o.position.set(x,y,z);return o}
let group=(p,x=0,y=0,z=0)=>add(p,new T.Group,x,y,z),world=group(S),cube=new T.BoxGeometry,ball=new T.DodecahedronGeometry(1),mats={},geos={}
function mesh(p,g,c,x,y,z,a=1,b=1,d=1){let o=add(p,new T.Mesh(g,mats[c]??=new T.MeshStandardMaterial({color:c,flatShading:false})),x,y,z);o.scale.set(a,b,d);o.castShadow=o.receiveShadow=true;return o}
let box=(p,c,x,y,z,a,b,d)=>mesh(p,cube,c,x,y,z,a,b,d),orb=(p,c,x,y,z,a,b=a,d=a)=>mesh(p,ball,c,x,y,z,a,b,d),cyl=(p,c,x,y,z,r,h,k=1,n=12)=>mesh(p,geos[k+'_'+n]??=new T.CylinderGeometry(k,1,1,n),c,x,y,z,r,h,r)
function batch(p){p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert(),ps=[],cs=[],v=new V;p.traverse(o=>{if(!o.isMesh)return;let g=o.geometry,m=inv.clone().multiply(o.matrixWorld),a=g.attributes.position,c=o.material.color;for(let i=0;i<(g.index||a).count;i++){v.fromBufferAttribute(a,g.index?g.index.getX(i):i).applyMatrix4(m);ps.push(v.x,v.y,v.z);cs.push(c.r,c.g,c.b)}});let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('color',new T.Float32BufferAttribute(cs,3));g.computeVertexNormals();p.clear();let o=add(p,new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:false})),0,0,0);o.receiveShadow=o.castShadow=true}
const brick=0xc87a54,cream=0xffda99,stone=0xe6b07d,roof=0xa44934,wood=0x663333,dark=0x362639,gold=0xffaf26,greens=[0x476637,0x809533,0x9ca72f,0x345941,0x637b28],red=[0xe82c40,0xff5436,0xff9670]
const iron=0x34313a, plaster=0xe59666,white=0xffeed2,glass=0x304553,slate=0x576261, bg=group(S)
const B=(...a)=>box(world,...a), round=new T.SphereGeometry(1,16,12),o=(p,c,x,y,z,a,b=a,d=a)=>mesh(p,round,c,x,y,z,a,b,d)
function plate(x,y,z,w,h,ang,text,col='#0b5487',ink='#fff',size=.58){
let g=document.createElement('canvas');g.width=1024;g.height=Math.round(g.width*h/w);let ctx=g.getContext('2d')
ctx.fillStyle=col;ctx.fillRect(0,0,g.width,g.height);ctx.strokeStyle=ctx.fillStyle=ink;ctx.lineWidth=7;ctx.strokeRect(7,7,1010,g.height-14);ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+g.height*size+'px Arial,sans-serif';ctx.fillText(text,512,g.height*.53,940)
let map=new T.CanvasTexture(g);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
let a=add(S,new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map})),x,y,z);a.rotation.y=ang;return a}
function rod(p,c,a,b,r){let f=new V(...a),d=new V(...b).sub(f),v=f.addScaledVector(d,.5),m=cyl(p,c,v.x,v.y,v.z,r,d.length());m.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());return m}
// Slab, coping stones and tactile band
B(0x958a81,0,-.32,0,100,.59,6)
for(let x=-26;x<=24;x++)for(let j=0;j<8;j++)B(pick([0xc3b7ab,0xc3b5ac,0xbfb5ac,0xc9baae]),x,-.03,-2.62+j*.75,.994,.06,.743)
for(let i=-37;i<33;i++){
B(0xeee0ca,i,.001,2.85,.99,.028,.30);B(0xf9b62b,i,.006,2.32,.994,.021,.34)
for(let j=-1;j<2;j++)B(0xffc745,i,.019,2.32+j*.096,.97,.014,.025)}
B(0x716462,0,-.89,8,140,.46,28)
for(let z of [4.67,10.4]){
for(let i=-66;i<58;i++)B(pick([0x8c7970,0x806e67,0x6a6060]),i*.71,-.62,z,.225,.14,2.36)
for(let j of [-.745,.745]){B(0x674035,0,-.47,z+j,110,.17,.11);B(0xbdb6a9,0,-.38,z+j,110,.04,.143)}}
B(0xb7aba3,0,-.31,7.6,100,.59,2.64);B(0xe9a639,0,0,6.6,100,.036,.16)
for(let x=-39;x<=32;x+=7){cyl(world,slate,x,1.66,8,.048,3.35);cyl(world,cream,x,3.36,8,.24,.18,1.17);cyl(world,iron,x,3.48,8,.31,.11,.44)}
// Station building and canopy
B(0xb9ae8b,0,-1.16,0,180,.66,155)
for(let x of [-18.16,10.18])for(let i=0;i<19;i++) B(0xd48558,x,.46+i*.21,-2.16,.65,.195,.18)
for(let x of [-12.5,-9.5,-6.5,-3.5,-.5,2.5,5.5]){
 for(let i=0;i<10;i++)B(0xce8258,x,.38+i*.36,-2.21,1.31,.014,.028)
}
B(plaster,-4,4,-5.22,29,8,6)
for(let y of [.23,4.46,7.75])B(y<1?0xa47661:white,-4,y,-2.19,29,.18,.22)
for(let x=-17;x<11;x+=3){
for(let i of [0,1]){
let windowOnly=!i&&[-8,1,7].includes(x),y=i?6.03:windowOnly?2.16:1.55,h=i?1.84:windowOnly?1.86:3.1
B(white,x,y,-2.18,1.68,h+.24,.13);B(0x444441,x,y,-2.095,1.43,h,.13);B(glass,x,y,-2.02,1.25,h-.18,.05)
for(let dx of [-.58,0,.58]) B(slate,x+dx,y,-1.98,.058,h,.072)
for(let a of [-.22,.21])B(slate,x,y+h*a,-1.98,1.3,.069,.08)
if(i){for(let dx of [-1,1]){B(0x4e5e58,x+dx,y,-2.05,.44,h,.1);for(let j=-8;j<9;j++)B(0x374846,x+dx,y+j*.10,-1.98,.41,.035,.05)}}
else if(windowOnly){B(white,x,1.18,-1.96,1.76,.11,.4);for(let n=-5;n<=5;n++)B(iron,x+n*.11,2.1,-1.91,.013,1.75,.015)}else{B(slate,x,.46,-1.98,1.36,.91,.08);B(gold,x+.12,1,-1.922,.045,.29,.06)}
}}
B(iron,-5,4.16,-.25,26,.17,4.33);B(0x965138,-5,4.20,1.91,26,.28,.09);B(0xb86c43,-5,4.35,1.91,26,.045,.11)
for(let i=0;i<153;i++)orb(world,0x864432,7.9-i*.17,4.06,1.91,.094,.125,.043)
for(let x=-17.5;x<8;x+=.5)B(0x493937,x,4.03,-.21,.074,.11,4.2)
for(let x=-15.5;x<8;x+=3){
 B(iron,x,3.95,-.2,.11,.13,4.2);B(iron,x,3.21,-1.88,.15,1.48,.17)
 rod(world,iron,[x,2.72,-1.88],[x,3.94,.04],.069)
 mesh(world,new T.TorusGeometry(.35,.035,6,24),iron,x,3.54,-1.45).rotation.y=pi/2
 cyl(world,iron,x,3.77,.6,.018,.4);cyl(world,iron,x,3.54,.6,.185,.15,.29);o(world,0xffd18a,x,3.46,.6,.12,.068,.12)
}
for(let z of [-.76,1.02])cyl(world,iron,.52,3.79,z,.02,.52)
B(iron,.52,3.25,.13,.073,.67,2.72)
for(let i of [-1,1])plate(.56+(i-1)*.04,3.25,.13,2.70,.656,i*pi/2,'TOLENTINO','#1678a2')
plate(-5,2.72,-1.915,1.36,.28,0,'SALA D’ATTESA')
plate(5.24,2.47,-1.91,.65,.7,0,'1')
let clock=group(S,2.95,2.32,-1.83)
cyl(clock,iron,0,0,0,.38,.09,1,32).rotation.x=pi/2
cyl(clock,white,0,0,.05,.33,.02,1,32).rotation.x=pi/2
for(let i=0;i<12;i++)box(clock,iron,.28*sin(i*pi/6),.28*cos(i*pi/6),.069,.016,.06,.01).rotation.z=-i*pi/6
rod(clock,dark,[0,0,.08],[.17,.16,.08],.012);rod(clock,dark,[0,0,.08],[-.12,.05,.08],.018)
plate(-3.12,1.95,-2.065,.97,.25,0,"LA RADIO","#965131")
B(0xf3d7a1,-3.12,1.55,-2.112,.98,1.18,.08)
B(iron,-3.12,1.53,-2.055,.23,.42,.015)
for(let j=0;j<7;j++)B(0xefbd7e,-3.12,1.4+j*.043,-2.043,.18,.014,.014)
B(iron,-3.12,1.21,-2.046,.043,.24,.02);B(iron,-3.12,1.1,-2.046,.29,.03,.02)
for(let x of [-8,1,7]){
 for(let i=0;i<5;i++){B(wood,x,.44,-1.48+i*.096,2.28,.071,.085);B(i%2?0x954926:0x874125,x,.59+i*.104,-1.52-i*.022,2.28,.091,.063)}
 for(let j of [-.91,.91]){B(iron,x+j,.26,-1.3,.085,.48,.39);B(iron,x+j,.68,-1.52,.07,.87,.07)}}
// Back street
for(let i=0;i<27;i++){
 let x=-48+i*3.7,z=14+rnd()*3,h=2+rnd()*3
 cyl(bg,wood,x,h/2,z,.135,h,.6)
 let colors=pick([[0x998431,0xe89c34,0xd66a25],[0x963c22,0xc44c23,0xe47c2e],[0x6d8134,0x9c9b36,0x848326]])
 for(let j=0;j<14;j++)orb(bg,pick(colors),x+2*rnd()-1,h+rnd()*1.7,z+1.6*rnd()-.8,1.04,1.38,1.06)
}
for(let i=0;i<14;i++){
 let x=-53+i*8,h=6+Math.floor(4*rnd())*2.7,z=22+rnd()*4
 box(bg,pick([plaster,0xe8c599,0xfddeb9]),x,h/2,z,7,h,7);box(bg,roof,x,h,z,7.4,.29,7.5)
 for(let y=2;y<h-1;y+=2.7)for(let k=-1;k<=1;k++){box(bg,glass,x+2*k,y,z-3.52,1,1.5,.1);box(bg,white,x+2*k,y-.73,z-3.83,1.4,.14,.67)}
}
for(let i=-48;i<24;i+=2){B(slate,i,.36,12.9,.05,2,.05)}
for(let y of [.2,.7,1.2])B(slate,-12,y,12.9,74,.034,.038)
for(let i=0;i<13;i++)orb(bg,greens[i%5],-55,rnd()*3,4*i-18,12,5,11)
for(let i of [2.87,12])B(iron,-24,2.5,i,.12,6,.12)
B(iron,-24,5.46,7.4,.15,.13,9.3)
for(let z of [4.7,10.4]){B(iron,-24,4.94,z,.27,.87,.5);orb(world,0xfc4733,-23.84,4.98,z,.14)}
for(let j=0;j<19;j++){
 let x=-21-rnd()*10,z=-4-rnd()*12,h=1.8+rnd()*3
 cyl(bg,wood,x,h/2,z,.17,h,.58)
 for(let k=0;k<8;k++)orb(bg,pick([0x9e5731,0xc37824,0xc59433,0x768832]),x+rnd()*2,h+rnd()*1.7,z+rnd()*2,1.3,1.36,1.4)
}
for(let j=0;j<7;j++){
 let x=-38-rnd()*8,z=j<4?-6-j*6:19+(j-4)*6,h=5+rnd()*6
 box(bg,pick([0xd7a482,0xf5c597,0xd39872]),x,h/2,z,7,h,5)
 for(let i=1.3;i<h;i+=2.5)for(let k of [-1,1])box(bg,glass,x+3.51,i,z+k,.08,1.22,1)
}
batch(world);batch(bg);bg.children[0].castShadow=false
const skin=0xf09a67,hair=0x552617,pants=0x3f3546,coat=0x788143,boot=0x76361e
function person(old){
 const root=group(S),spine=group(root,0,.857,0),head=group(spine,0,.69,0),legs=[],arms=[],eyes=[]
 let shirt=old?0x2d4666:coat
 o(head,skin,0,.01,0,.168,.201,.163)
 o(head,skin,0,-.076,.051,old?.18:.135,.127,.121)
 o(head,0xf39460,0,-.019,.169,.044,.043,.074)
 let mouth=o(head,0x65271d,0,-.09,.171,.068,.011,.012)
 for(let s of [-1,1]){
  o(head,skin,.163*s,-.018,.005,.041,.061,.037)
  let eye=group(head,.069*s,.028,.147);eyes.push(eye)
  o(eye,0xfff6dc,0,0,0,.044,.054,.024);o(eye,0x361b12,0,.001,.02,.021,.033,.011);o(eye,white,.006,.013,.031,.007)
  o(head,old?0xaaa49b:hair,.071*s,.097,.135,.064,.016,.018).rotation.z=s*.28
  o(head,old?0xbfb8a5:hair,.145*s,.061,-.026,.041,.091,.119)
  if(old)o(head,0xfff0d9,s*.042,-.067,.172,.064,.025,.024).rotation.z=-s*.18
 }
 if(old){o(head,iron,0,.151,-.015,.216,.11,.217);o(head,iron,0,.115,.126,.184,.023,.163)}
 else{
  o(head,hair,0,.045,-.081,.19,.192,.141)
  for(let i=0;i<17;i++){let a=i*2.4;o(head,[hair,0x813819,0x692818,0x9a4a1f][i%4],.146*cos(a),.154+.037*sin(i*3.54),.122*sin(a),.102,.086,.084).rotation.z=sin(a)}
  o(head,0x713017,.053,.244,.044,.049,.097,.049).rotation.z=.73
  o(head,hair,-.046,.205,.135,.041,.106,.045).rotation.z=-.66
 }
 cyl(spine,skin,0,.508,0,.072,.237)
 let chest=cyl(spine,shirt,0,.223,0,.148,.49,1.42,16);chest.scale.z*=.72
 o(spine,shirt,0,.418,0,.223,.08,.14)
 o(spine,white,0,.312,.127,.08,.205,.034)
 for(let s of [-1,1])box(spine,shirt,.066*s,.444,.133,.079,.123,.039).rotation.z=-s*.44
 cyl(spine,boot,0,.002,0,.16,.069).scale.z*=.81
 o(root,pants,0,.82,0,.17,.118,.123)
 const bag=group(spine,.185,.02,0)
 if(!old){
  box(spine,0x753820,0,.247,.165,.053,.64,.029).rotation.z=.659
  box(spine,boot,0,.247,-.155,.053,.64,.029).rotation.z=.659
  box(bag,boot,.032,-.10,.009,.145,.264,.296)
  box(bag,0x9b4423,.103,-.041,.009,.04,.155,.31)
  box(bag,gold,.128,-.093,.01,.025,.067,.06)
 }
 for(let s of [-1,1]){
  let arm=group(spine,s*.219,.42,0),elbow=group(arm,0,-.286,0),hand=group(elbow,0,-.257,0)
  arm.rotation.z=s*.11
  o(arm,old?white:shirt,0,-.119,0,.076,.185,.085)
  cyl(arm,old?0xd4ac87:0x9a9e5e,0,-.234,0,.083,.073)
  o(elbow,skin,0,-.112,0,.05,.164,.055);o(hand,skin,0,-.02,0,.056,.084,.043);o(hand,skin,-s*.039,.008,.024,.024,.051,.024)
  arms.push({s,arm,elbow,hand})
  const hip=group(root,.087*s,.84,0),knee=group(hip,0,-.397,0),foot=group(knee,0,-.397,0)
  cyl(hip,pants,0,-.197,0,.066,.401,1.26)
  o(knee,pants,0,0,0,.068,.074,.071)
  cyl(knee,pants,0,-.174,0,.052,.364,1.26)
  cyl(knee,0x5b4b55,0,-.322,0,.066,.06)
  o(foot,boot,0,-.011,.043,.073,.073,.137)
  o(foot,0x3f231c,0,-.056,.045,.077,.034,.143)
  legs.push({s,hip,knee,foot})
 }
 return {root,head,spine,eyes,arms,legs,bag,mouth}
}
const ben=person(false),man=person(true)
man.root.position.set(.9,-.31,-1.34);man.root.rotation.y=-.12
man.legs.forEach(({hip,knee,foot})=>{hip.rotation.x=-1.46;knee.rotation.x=1.38;foot.rotation.x=.14})
let dog=group(S,1.72,.13,-.82)
o(dog,0xb96c35,0,0,0,.356,.153,.211);o(dog,0xe29d55,-.2,.015,.12,.163,.138,.162);o(dog,cream,-.27,-.035,.224,.117,.072,.088);o(dog,iron,-.29,-.014,.29,.038)
for(let s of [-1,1]){o(dog,boot,-.2+s*.127,.033,.16,.053,.107,.079);o(dog,dark,-.219+s*.06,.052,.258,.032,.006,.014)}
o(dog,cream,.113,-.062,.172,.216,.068,.076)
const pic=group(ben.arms[0].hand,0,.075,.065)
box(pic,white,0,0,0,.17,.13,.012);box(pic,0x9d7751,0,0,-.008,.145,.11,.01);pic.rotation.x=-.5
// Contact shadows and feet locked to the platform
let sh=document.createElement('canvas');sh.width=sh.height=96
let sc=sh.getContext('2d'),grad=sc.createRadialGradient(48,48,1,48,48,48);grad.addColorStop(0,'#1b0e19bb');grad.addColorStop(1,'#1b0e1900');sc.fillStyle=grad;sc.fillRect(0,0,96,96)
let sm=new T.MeshBasicMaterial({map:new T.CanvasTexture(sh),transparent:true,depthWrite:false})
function shadow(x,z,w,d){let h=add(S,new T.Mesh(new T.PlaneGeometry(w,d),sm),x,.026,z);h.rotation.x=-pi/2;return h}
let shade=shadow(0,0,1.2,.65);shadow(1,-1.12,3,1.45);shadow(1.7,-.82,1,.62)
let x=-2.4,target=x,t=0,phase=0,speed=0,dir=1,turn=null,action=null,zoom=0,closer=false,greet=0,talkUntil=0,who,follow=x,yaw=0,gesture=0,clickTime=-1,slow=false
const path=u=>.52-.44*Math.tanh((u+2)*1.13)+.18*sin(u*.79),angle=u=>Math.atan2(path(u-.01)-path(u+.01),.02)
const lo=-9,hi=7.6
function animate(dt){
 let d=target-x,sign=Math.sign(d),remaining=abs(d)
 if(action&&remaining<=.001&&target===-.23&&dir<0)sign=1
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
 let facing=yaw+heading*1.22+rel*abs(heading)*.30
 // Rotate about the inside foot, bring the free leg through the turn.
 let pivot=turn?turn.from*.087:0
 ben.root.position.set(x-pivot*cos(facing)*spin,0,path(x)+pivot*sin(facing)*spin)
 ben.root.rotation.y=facing
 shade.position.set(x,.026,path(x))
 let hipH=.866-bob-.031*spin
 ben.spine.position.y=hipH+.006*sin(t*2.8)
 ben.spine.rotation.set(.052*walk+.035*spin,-.15*cycle-.24*lean,.023*cos(phase)*walk)
 ben.head.rotation.set(.028*sin(t*2.1)+gesture*.21,-.16*lean+.075*cycle+.048*sin(t*1.7),.045*sin(t*1.9))
 ben.bag.rotation.x=.23*cycle+.45*lean;ben.bag.rotation.z=.15*spin+.05*walk
 for(let {s,hip,knee,foot} of ben.legs){
  let u=(phase/(2*pi)+(s===1?.5:0))%1
  let swing=clamp((u-.5)*2),lift=.134*sin(pi*swing)*walk+(turn&&s!==turn.from?.105*spin:0)
  let forward=(u<.5?.305-1.22*u:-.305+.61*smooth(swing))*walk+.11*lift
  let down=hipH-.09-lift,flex=Math.acos(clamp(Math.hypot(down,forward)/.794))
  hip.position.y=hipH;hip.rotation.x=-Math.atan2(forward,down)-flex;knee.rotation.x=flex*2;foot.rotation.x=-hip.rotation.x-knee.rotation.x+.24*sin(2*pi*swing)*walk
 }
 gesture+=((t<greet?1:0)-gesture)*min(1,dt*7);pic.visible=gesture>.08;pic.scale.setScalar(gesture)
 for(let {s,arm,elbow} of ben.arms){
  let hold=s<0?gesture:0
  arm.rotation.x=-s*cos(phase)*.5*walk-.10-.36*hold+.21*lean
  arm.rotation.z=s*(.12+.09*walk+.13*spin+(s===1?.17:0))
  elbow.rotation.x=-.22-.19*walk-1.56*hold
 }
 let chatting=who===man&&talkUntil>t
 man.spine.rotation.x=.09+.02*sin(t*1.8);man.head.rotation.y=clamp((x-.9)*.35,-.8,.8);man.head.rotation.x=.06*sin(3*t)-.18
 for(let {s,arm,elbow} of man.arms){arm.rotation.x=-.43-(chatting&&s<0?.39+.17*sin(t*6):0);elbow.rotation.x=-.79-(chatting&&s<0?.91+.18*sin(t*5):0)}
 for(let h of [man,ben]){h.mouth.scale.y=.011+(who===h&&t<talkUntil?.019*abs(sin(t*13)):0);h.eyes.forEach(e=>e.scale.y=(t+(h===ben?0:1))%3.62<.12?.09:1)}
 dog.scale.y=1+.045*sin(t*2.8)
}
const pointer=group(S)
mesh(pointer,new T.RingGeometry(.105,.142,32),cream,0,.033,0).rotation.x=-pi/2
function resize(){
 let r=canvas.getBoundingClientRect();C.aspect=r.width/r.height
 R.setPixelRatio(min(devicePixelRatio,1.6,(softGPU?860:1550)/r.width));R.setSize(r.width,r.height,false)
 C.updateProjectionMatrix()
}
window.onresize=resize;resize()
function camera(dt){
 zoom+=((closer?1:0)-zoom)*(1-Math.exp(-dt*5))
 follow+=(x-follow)*(1-Math.exp(-dt*5))
 let k=1-smooth((follow+3.9)/5.5)
 yaw=.09+1.12*k-.22*smooth((follow-3)/4)
 let dist=(11.35-5.8*zoom)*(C.aspect<1.3?1.12:1)
 let pitch=.33-.23*k-.06*zoom
 const center=new V(follow,1.95-.85*zoom+.26*k,path(follow))
 C.position.set(center.x+sin(yaw)*cos(pitch)*dist,center.y+sin(pitch)*dist,center.z+cos(yaw)*cos(pitch)*dist)
 C.lookAt(center);C.updateMatrixWorld()
}
function proj(v){v.project(C);return [(v.x+1)*canvas.clientWidth/2,(1-v.y)*canvas.clientHeight/2]}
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
 {v:[.9,1,-1.23],n:'Parla con il pensionato',x:-.23,fn:converse},
 {v:[1.73,.18,-.78],n:'Osserva il cane',x:1.55,fn:()=>say(ben,'Dormendo corre più di me da sveglio.')},
 {v:[-5,1.38,-1.91],n:'Ascolta la radio',x:-4.83,fn:()=>{say(ben,'Quella voce… è la ragazza della foto.');choices([['Entra nella mostra',()=>location.href='../narrativa/Ben_Detto_12_Forestiero.html']])}},
 {v:[.52,3.25,.13],n:'Leggi il cartello',x:.56,fn:()=>say(ben,'Tolentino. Bene. Per ora coincide tutto col biglietto.')}
]
function hit(px,py){
 let best,score=1
 for(let [i,it] of items.entries()){
 let [a,b]=proj(new V(...it.v)),unit=canvas.clientHeight*(1+.85*zoom),val=Math.hypot((px-a)/max(21,unit*(i===3?.094:.057)),(py-b)/max(16,unit*([.099,.044,.14,.054][i])))
 if(val<score){score=val;best=it}
 }return best
}
function coords(e){let r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
canvas.onpointermove=e=>{if(e.pointerType!=='mouse')return;let [a,b]=coords(e),it=hit(a,b);canvas.style.cursor=it?'pointer':'default';$('#hover').textContent=it?.n||'';place($('#hover'),a,b-11)}
canvas.onpointerleave=()=>$('#hover').textContent=''
function move(q,fn){target=clamp(q,lo,hi);action=fn;clickTime=t;pointer.position.set(target,0,path(target));$('#tip').hidden=$('#panel').hidden=true;$('#hover').textContent='';choices();talkUntil=0;greet=0}
canvas.onpointerdown=e=>{
 const [a,b]=coords(e),it=hit(a,b)
 if(it){move(it.x,it.fn);return}
 // Invert the horizontal projection of the 3D rail. Depth is never user controlled.
 let L=lo,H=hi
 for(let i=0;i<16;i++){let u=(L+H)/2;let v=new V(u,0,path(u)).applyMatrix4(C.matrixWorldInverse)
 if(v.x* C.projectionMatrix.elements[0]<(a/canvas.clientWidth*2-1)*(-v.z))L=u;else H=u}
 move((L+H)/2)
}
$('#closeup').onclick=()=>{closer=!closer;$('#closeup').classList.toggle('on',closer);$('#closeup').textContent=closer?'Campo largo':'Dettaglio';$('#tip').hidden=true}
$('#fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
$('#bag').onclick=()=>{let p=$('#panel');p.hidden=!p.hidden;p.innerHTML='<p>'+(got?'Il pensionato riconosce il Chinatown.':'Sul retro della foto c’è la grafia di Vittorio.')+'</p><button id="photo">Foto di Ada</button> <button id="tape">Registratore</button>';$('#photo').onclick=()=>move(-.23,photo);$('#tape').onclick=()=>move(-4.83,items[2].fn)}
let last=0
function tick(ms){
 let dt=min(.065,(ms-last)/1000);last=ms;t+=dt
 animate(dt);camera(dt)
 pointer.visible=t-clickTime<.5&&abs(target-x)>.12
 if(t>talkUntil)$('#say').textContent=''
 else if(who){let [a,b]=proj(who.root.position.clone().add(new V(0,who===ben?2.05:1.82,0)));place($('#say'),a,b)}
 R.render(S,C);requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
