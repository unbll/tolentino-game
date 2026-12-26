'use strict'
const T=THREE,$=s=>document.querySelector(s),canvas=$('canvas'),S=new T.Scene,C=new T.PerspectiveCamera(36,16/9,.06,145),V=T.Vector3,pi=Math.PI,{sin,cos,abs,min,max}=Math,clamp=(v,l=0,h=1)=>max(l,min(v,h)),smooth=v=>clamp(v)**2*(3-2*clamp(v))
if(!canvas.getContext('webgl2',{antialias:true})){ $('#tip').textContent='Attiva WebGL 2 per vedere la stazione in 3D.';throw Error('WebGL2')}
const R=new T.WebGLRenderer({canvas,antialias:true})
let seed=138,rnd=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(rnd()*a.length)]
S.background=new T.Color(0x93caff);S.fog=new T.FogExp2(0xffedda,.017)
const softGPU=/swiftshader|llvmpipe/i.test(R.getContext().getParameter(R.getContext().getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL||R.getContext().RENDERER))
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
S.add(new T.HemisphereLight(0xfff2fc,0xffcfb9,1.45))
let sun=new T.DirectionalLight(0xffe6bc,3.05);sun.position.set(11,18,8);sun.castShadow=true;sun.shadow.mapSize.setScalar(softGPU?512:innerWidth<950?1024:1536);Object.assign(sun.shadow.camera,{left:-24,right:24,top:21,bottom:-21,near:1,far:65});sun.shadow.normalBias=.025;sun.shadow.bias=-.00025;S.add(sun)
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
for(let x=-39;x<=32;x+=7){if(x>-15&&x<14)continue;cyl(world,slate,x,1.66,8,.048,3.35);cyl(world,cream,x,3.36,8,.24,.18,1.17);cyl(world,iron,x,3.48,8,.31,.11,.44)}
// Station building and canopy
B(0xb9ae8b,0,-1.16,0,180,.66,155)
for(let x of [-18.16,1.68])for(let i=0;i<19;i++) B(0xd48558,x,.46+i*.21,-2.16,.65,.195,.18)
for(let x of [-12.5,-9.5,-6.5,-3.5,-.5]){
 for(let i=0;i<10;i++)B(0xce8258,x,.38+i*.36,-2.21,1.31,.014,.028)
}
B(plaster,-8.25,4,-5.22,20.5,8,6)
for(let y of [.23,4.46,7.75])B(y<1?0xa47661:white,-8.25,y,-2.19,20.5,.18,.22)
for(let x=-17;x<2;x+=3){
for(let i of [0,1]){
let windowOnly=!i&&[-8,1].includes(x),y=i?6.03:windowOnly?2.16:1.55,h=i?1.84:windowOnly?1.86:3.1
B(white,x,y,-2.18,1.68,h+.24,.13);B(0x444441,x,y,-2.095,1.43,h,.13);B(glass,x,y,-2.02,1.25,h-.18,.05)
for(let dx of [-.58,0,.58]) B(slate,x+dx,y,-1.98,.058,h,.072)
for(let a of [-.22,.21])B(slate,x,y+h*a,-1.98,1.3,.069,.08)
if(i){for(let dx of [-1,1]){B(0x4e5e58,x+dx,y,-2.05,.44,h,.1);for(let j=-8;j<9;j++)B(0x374846,x+dx,y+j*.10,-1.98,.41,.035,.05)}}
else if(windowOnly){B(white,x,1.18,-1.96,1.76,.11,.4);for(let n=-5;n<=5;n++)B(iron,x+n*.11,2.1,-1.91,.013,1.75,.015)}else{B(slate,x,.46,-1.98,1.36,.91,.08);B(gold,x+.12,1,-1.922,.045,.29,.06)}
}}
// End bay, end fascia, tile mouldings, iron brackets and carved eaves
for(let d of [0,1]){
 let y=d?4.44:.24
 B(d?white:0xb67355,2,y,-5.24,.14,d?.21:.44,6.12)
}
for(let i=0;i<18;i++)B(0xe8996c,2.01,.5+i*.213,-5.2,.06,.202,5.98)
for(let z of [-3.88,-6.79]){
 B(white,2.05,2.05,z,.12,2.08,1.66)
 B(glass,2.125,2.05,z,.065,1.85,1.4)
 for(let j=0;j<12;j++)B(iron,2.182,2.05,z-.65+j*.118,.034,1.9,.027)
 for(let j of [-.68,.64])B(iron,2.19,2.05,z+j,.06,1.93,.055)
 B(white,2.143,1,z,.25,.135,1.73)
}
for(let [y,z,c,h] of [[4.13,2.02,0x854531,.23],[4.32,2.04,0xc96a40,.06],[4.38,2.06,0x573525,.06],[4.24,2.05,0xca8255,.03]]){
 B(c,z,y,-.15,.1,h,4.27)
}
for(let j=0;j<26;j++){
 let z=-2.19+j*.165
 B(0x9b5439,2.025,4,z,.074,.23,.157)
 cyl(world,0x9b5439,2.026,3.892,z,.078,.073,1,16).rotation.z=pi/2
 B(0xd28958,2.066,4.04,z-.068,.015,.15,.014)
 B(0x713720,2.066,3.985,z,.014,.143,.05)
 orb(world,0xe29259,2.067,3.899,z,.009,.022,.021)
}
for(let x of [1.73,-1.25,-4.25,-7.25,-10.25,-13.25,-16.25]){
 B(iron,x,3.12,-1.946,.1,1.85,.123)
 for(let j=0;j<15;j++){
 let u=j/15,v=(j+1)/15
 rod(world,iron,[x,2.37+1.57*Math.sqrt(u),-1.94+2.63*u],[x,2.37+1.57*Math.sqrt(v),-1.94+2.63*v],.048)
 }
}

B(iron,-8,4.16,-.25,20,.17,4.33);B(0x965138,-8,4.20,1.91,20,.28,.09);B(0xb86c43,-8,4.35,1.91,20,.045,.11)
for(let i=0;i<117;i++)orb(world,0x864432,1.9-i*.17,4.06,1.91,.094,.125,.043)
for(let x=-17.5;x<2;x+=.5)B(0x493937,x,4.03,-.21,.074,.11,4.2)
for(let x=-15.5;x<2;x+=3){
 B(iron,x,3.95,-.2,.11,.13,4.2);B(iron,x,3.21,-1.88,.15,1.48,.17)
 
 mesh(world,new T.TorusGeometry(.35,.035,6,24),iron,x,3.54,-1.45).rotation.y=pi/2
 cyl(world,iron,x,3.77,.6,.018,.4);cyl(world,iron,x,3.54,.6,.185,.15,.29);o(world,0xffd18a,x,3.46,.6,.12,.068,.12)
}
for(let z of [-.76,1.02])cyl(world,iron,.52,3.79,z,.02,.52)
B(iron,.52,3.25,.13,.073,.67,2.72)
for(let i of [-1,1])plate(.56+(i-1)*.04,3.25,.13,2.70,.656,i*pi/2,'TOLENTINO','#1678a2')
plate(-5,2.72,-1.915,1.36,.28,0,'SALA D’ATTESA')
plate(-3.12,1.95,-2.065,.97,.25,0,"LA RADIO","#965131")
B(0xf3d7a1,-3.12,1.55,-2.112,.98,1.18,.08)
B(iron,-3.12,1.53,-2.055,.23,.42,.015)
for(let j=0;j<7;j++)B(0xefbd7e,-3.12,1.4+j*.043,-2.043,.18,.014,.014)
B(iron,-3.12,1.21,-2.046,.043,.24,.02);B(iron,-3.12,1.1,-2.046,.29,.03,.02)
for(let x of [-8,1]){
 for(let i=0;i<5;i++){B(wood,x,.44,-1.48+i*.096,2.28,.071,.085);B(i%2?0x954926:0x874125,x,.59+i*.104,-1.52-i*.022,2.28,.091,.063)}
 for(let j of [-.91,.91]){B(iron,x+j,.26,-1.3,.085,.48,.39);B(iron,x+j,.68,-1.52,.07,.87,.07)}}
// Back street
for(let i=0;i<24;i++){
 let x=-47+i*2.7,z=14.5,h=2.5
 cyl(bg,wood,x,h/2-.4,z,.115,h+.8,.6)
 
 
}
for(let i=0;i<14;i++){
 let x=-53+i*8,h=6+Math.floor(4*rnd())*2.7,z=22+rnd()*4
 box(bg,pick([plaster,0xe8c599,0xfddeb9]),x,h/2,z,7,h,7);box(bg,roof,x,h,z,7.4,.29,7.5)
 for(let y=2;y<h-1;y+=2.7)for(let k=-1;k<=1;k++){box(bg,glass,x+2*k,y,z-3.52,1,1.5,.1);box(bg,white,x+2*k,y-.73,z-3.83,1.4,.14,.67)}
}
for(let i=-48;i<24;i+=2){B(slate,i,.36,12.9,.05,2,.05)}
for(let y of [.2,.7,1.2])B(slate,-12,y,12.9,74,.034,.038)

for(let i of [2.87,12])B(iron,-24,2.5,i,.12,6,.12)
B(iron,-24,5.46,7.4,.15,.13,9.3)
for(let z of [4.7,10.4]){B(iron,-24,4.94,z,.27,.87,.5);orb(world,0xfc4733,-23.84,4.98,z,.14)}
for(let j=0;j<19;j++){
 let x=-31-rnd()*10,z=-4-rnd()*12,h=1.8+rnd()*3
 cyl(bg,wood,x,h/2,z,.17,h,.58)
 for(let k=0;k<8;k++)orb(bg,pick([0x9e5731,0xc37824,0xc59433,0x768832]),x+rnd()*2,h+rnd()*1.7,z+rnd()*2,1.3,1.36,1.4)
}
for(let j=0;j<7;j++){
 let x=-38-rnd()*8,z=j<4?-6-j*6:19+(j-4)*6,h=5+rnd()*6
 box(bg,pick([0xd7a482,0xf5c597,0xd39872]),x,h/2,z,7,h,5)
 for(let i=1.3;i<h-.8;i+=2.5)for(let k of [-1,1])box(bg,glass,x+3.51,i,z+k,.08,1.22,1)
}
// More distant houses, signal truss, platform edge
B(0x72675b,-59,-.76,8,42,.22,29)
for(let i=0;i<18;i++){
 let z=2.86+i*.51
 rod(world,iron,[-24,5.44,z],[-24,5.09,z+.25],.025);rod(world,iron,[-24,5.09,z+.25],[-24,5.44,z+.51],.025)
}
B(iron,-24,5.09,7.4,.11,.07,9.3)
for(let i=-54;i<16;i++){
 for(let z of [3.925,5.415]){
  B(0x5c423c,i,-.548,z,.23,.044,.33)
  B(0x372b2d,i,-.505,z+.098,.085,.062,.047)
 }
}
for(let x=-42;x<=9;x+=1.2)for(let j=0;j<8;j++)B(0x878d87,x+j*.15,.36,12.9,.008,1.83,.012)
for(let z of [15.5,23,29]){
 let x=-30+rnd()*3,h=6+rnd()*4
 box(bg,0xdfb082,x,h*.5,z,6,h,5.6)
 box(bg,white,x,h,z,6.2,.33,5.94)
 for(let j=2;j<h-1;j+=2.6){
  for(let k of [-1.6,0,1.6]){
   box(bg,glass,x+3.03,j,z+k,.09,1.8,1)
   box(bg,white,x+3.44,j-.85,z+k,.94,.17,1.53)
   box(bg,iron,x+3.89,j-.07,z+k,.035,.038,1.52)
   for(let q=0;q<7;q++)box(bg,slate,x+3.89,j-.44,z+k+.2*q-.6,.025,.79,.023)
  }
 }
}
for(let i=0;i<23;i++){
 let z=-14+rnd()*37
 box(bg,pick([plaster,0xcab495,0xffdba7]),-61+rnd()*8,1,z,6,rnd()*6+2,4)
}
// Courtyard beyond end wall
B(0xb9ae9d,11,-.16,-7,18,.28,14)
for(let i=0;i<14;i++){
 let x=2.2+i*.9;B(0x485354,x,.57,-4.8,.054,1.22,.058)
 for(let j=0;j<6;j++)B(0x4b514c,x+j*.15,.54,-4.8,.024,1.07,.024)
}
B(iron,8,1.12,-4.8,12,.052,.04)
B(iron,8,.12,-4.8,12,.052,.04)
for(let i=0;i<7;i++){
 let x=4+i*2.7,z=-8.5
 cyl(bg,0x714029,x,1.9,z,.19,4.6,.59)
 
}
for(let i=0;i<7;i++){
 let x=1+i*6.4,z=-17-rnd()*3,h=6+Math.floor(4*rnd())*2.7
 box(bg,pick([plaster,0xe8c599,0xfddeb9]),x,h/2,z,7,h,7);box(bg,roof,x,h,z,7.4,.29,7.5)
 for(let y=2;y<h-1;y+=2.7)for(let k=-1;k<=1;k++){box(bg,glass,x+2*k,y,z+3.52,1,1.5,.1);box(bg,white,x+2*k,y-.73,z+3.83,1.4,.14,.67)}
}
for(let j=0;j<20;j++){
 let z=j*1.65-9,h=2+rnd()*3
 if(z>2&&z<12)continue
 box(bg,0xe0b496,-47,h/2,z,4,h,1.9)
 box(bg,0xb85e3b,-47,h,z,4,.34,1.95)
 box(bg,glass,-44.97,h-.8,z,.08,1,.62)
}
for(let j=0;j<35;j++){
 let z=j*1.04-12,h=1.5+rnd()*2.2
 cyl(bg,0x604027,-51,h/2,z,.17,h+1,.49)
 for(let k=0;k<8;k++)orb(bg,pick([0x527237,0x537444,0x718234]),-51+rnd(),h+rnd()*.82,z+rnd()*1.6,.7,.87,.8)
}
for(let j=0;j<19;j++){
 let z=j*2.7-18,h=1.5+rnd()*6
 box(bg,pick([0xd4af8b,0xb19c85,0xf2debd]),-59,h/2,z,7,h,3.55)
 for(let a=1;a<h-.78;a+=2.1)box(bg,glass,-55.47,a,z,.09,1,.62)
}

batch(world);batch(bg);bg.children[0].castShadow=false
// World-space granular surfaces, cavity shading, dappled sun and warm/cool contrast
let noiseData=new Uint8Array(256*256)
for(let i=0;i<noiseData.length;i++)noiseData[i]=rnd()*256
let N=new T.DataTexture(noiseData,256,256,T.RedFormat)
N.wrapS=N.wrapT=T.RepeatWrapping;N.magFilter=T.LinearFilter;N.minFilter=T.LinearMipMapLinearFilter;N.generateMipmaps=true;N.needsUpdate=true
const shadeCode=`
float tex(vec2 p){return texture2D(fleck,p).r-0.5;}
float stone(vec2 p){return tex(p*.09)*.15+tex(p*.37)*.21+tex(p*1.6)*.25+tex(p*.012)*.082;}
`
for (let model of [world,bg]){
 let mat=model.children[0].material
 mat.roughness=.86
 mat.onBeforeCompile=shader=>{
 shader.uniforms.fleck={value:N}
 shader.vertexShader='varying vec3 wp; varying vec3 wn;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n wp=position;wn=normal;')
 shader.fragmentShader='varying vec3 wp; varying vec3 wn;uniform sampler2D fleck;\n'+shadeCode+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 uv0=abs(wn.y)>.65?wp.xz:abs(wn.x)>.65?wp.zy:wp.xy;
 float detail=stone(uv0);
 if(wp.y<-.5&&wp.z>3.)detail+=stone(uv0*0.43)*2.5;
 diffuseColor.rgb*=1.+detail;
 `).replace('#include <opaque_fragment>',`
 float shadowWall=smoothstep(-2.2,-1.42,wp.z);
 float canopy=smoothstep(1.9,2.3,wp.x)+smoothstep(1.28,1.96,wp.z);
 if(wp.y<3.96&&wp.z>-2.25&&wp.x>-18.){
   outgoingLight*=mix(vec3(.57,.61,.8), vec3(1.),min(canopy,1.));
   outgoingLight*=.73+.27*shadowWall;
 }
 if(wp.y<.3&&wp.z<-1.95)outgoingLight*=.75;
 vec2 leaf=vec2(wp.x+wp.z*.92,wp.z-wp.y*.57);
 float shade=smoothstep(.03,.25,tex(leaf*.004)+.58*tex(leaf*.035)+.18*tex(leaf*.12));
 outgoingLight*=mix(vec3(1.),vec3(.48,.49,.59),shade*smoothstep(-1.,3.,wp.x));
 #include <opaque_fragment>`)
 }
}
const sky=new T.Mesh(new T.SphereGeometry(102,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{fleck:{value:N}},vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 dir;uniform sampler2D fleck;
`+shadeCode+`
void main(){
 vec3 n=normalize(dir);vec2 p=n.xz/max(.06,n.y+.16);
 float a=tex(p*.006)+tex(p*.012)*.54+tex(p*.026)*.34+tex(p*.06)*.14;
 vec3 sky=mix(vec3(.92,.84,.72),vec3(.085,.35,.92),smoothstep(-.05,.36,n.y));
 gl_FragColor=vec4(mix(sky,vec3(1.,.945,.84),.85*smoothstep(.13,.41,a)),1.);
 #include <colorspace_fragment>
}`}))
S.add(sky);let fill=new T.DirectionalLight(0xffddb4,1.13);fill.position.set(-5,5,8);S.add(fill)
// Individually oriented leaves on clustered crowns
let leaves=[],pigment=[]
let branches=group(S);for(let j=0;j<31;j++){
 let x=j<24?-47+j*2.7:4+(j-24)*2.7,z=j<24?13.93+rnd()*1.66:-8.5,h=j<24?2+rnd()*1.55:3.88
 let pal=pick([[0xa8290f,0xeb5421,0xfa943a],[0xa13d23,0xda6218,0xeb9445],[0x973314,0xcb5923,0xe38a24]])
 for(let k=0;k<9;k++){
  let a=k*2.4,l=k*.14,center=new V(x+sin(a)*l,h+1.14-k*.2,z+cos(a)*l)
  rod(branches,wood,[x,1.15,j<24?14.5:z],center.toArray(),.034)
  for(let m=0;m<138;m++){
   let v=new V(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(.86*Math.cbrt(rnd())),u=center.clone().add(v),r=.045+rnd()*.107,clr=new T.Color(pick(pal)).multiplyScalar(.55+rnd()*.85+v.y*.44)
   for(let [dx,dy,dz] of [[-r,0,-r],[r,.04,r],[0,r*1.36,-r*.6]]){leaves.push(u.x+dx,u.y+dy,u.z+dz);pigment.push(clr.r,clr.g,clr.b)}
  }
 }
}
batch(branches);branches.children[0].castShadow=false;let lg=new T.BufferGeometry;lg.setAttribute('position',new T.Float32BufferAttribute(leaves,3));lg.setAttribute('color',new T.Float32BufferAttribute(pigment,3))
S.add(new T.Mesh(lg,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})))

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

const ben=sculpt(person(false),false),man=sculpt(person(true),true)
ben.bag.position.x*=-1
ben.bag.scale.x=-1
man.root.position.set(.9,-.31,-1.34);man.root.rotation.y=.6
man.legs.forEach(({hip,knee,foot})=>{hip.rotation.x=-1.46;knee.rotation.x=1.38;foot.rotation.x=.14})
let dog=group(S,1.72,.13,-.82)
o(dog,0xb96c35,0,0,0,.356,.153,.211);o(dog,0xe29d55,-.2,.015,.12,.163,.138,.162);o(dog,cream,-.27,-.035,.224,.117,.072,.088);o(dog,iron,-.29,-.014,.29,.038)
for(let s of [-1,1]){o(dog,boot,-.2+s*.127,.033,.16,.053,.107,.079);o(dog,dark,-.219+s*.06,.052,.258,.032,.006,.014)}
o(dog,cream,.113,-.062,.172,.216,.068,.076)
const pic=group(S)
box(pic,white,0,0,0,.17,.13,.012);box(pic,0x4d3023,0,0,.011,.145,.105,.006)
box(pic,0xdfbb8e,0,.031,.013,.141,.032,.003)
for(let i=-2;i<3;i++){box(pic,0x3f302c,i*.029,-.011,.016,.009,.069,.004)};pic.rotation.x=.8;pic.rotation.y=.35
// Contact shadows and feet locked to the platform
let sh=document.createElement('canvas');sh.width=sh.height=96
let sc=sh.getContext('2d'),grad=sc.createRadialGradient(48,48,1,48,48,48);grad.addColorStop(0,'#1b0e19bb');grad.addColorStop(1,'#1b0e1900');sc.fillStyle=grad;sc.fillRect(0,0,96,96)
let sm=new T.MeshBasicMaterial({map:new T.CanvasTexture(sh),transparent:true,depthWrite:false})
function shadow(x,z,w,d){let h=add(S,new T.Mesh(new T.PlaneGeometry(w,d),sm),x,.026,z);h.rotation.x=-pi/2;return h}
let shade=shadow(0,0,1.2,.65);shadow(1,-1.12,3,1.45);shadow(1.7,-.82,1,.62)
let opening=1,entering=true;let x=-2.4,target=x,t=1,phase=0,speed=0,dir=1,turn=null,action=null,zoom=0,closer=false,greet=0,talkUntil=0,who,follow=x,yaw=0,gesture=.96,clickTime=-1,slow=false
const path=u=>.67-.92*Math.tanh((u+2)*.97)-.15*sin(u*.79),angle=u=>Math.atan2(path(u-.01)-path(u+.01),.02)
const lo=-9,hi=4.8
function animate(dt){
 let d=target-x,sign=Math.sign(d),remaining=abs(d)
 if(action&&remaining<=.001&&target===-.32&&dir<0)sign=1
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
 let facing=yaw+heading*1.04+rel*abs(heading)*.21
 // Rotate about the inside foot, bring the free leg through the turn.
 let pivot=turn?turn.from*.087:0
 ben.root.position.set(x-pivot*cos(facing)*spin,0,path(x)+pivot*sin(facing)*spin)
 ben.root.rotation.y=facing
 shade.position.set(x,.026,path(x))
 let hipH=.854-bob-.031*spin
 ben.spine.position.y=hipH+.006*sin(t*2.8)
 ben.spine.rotation.set(.052*walk+.035*spin+.11*gesture,-.15*cycle-.24*lean,.023*cos(phase)*walk)
 ben.head.rotation.set(.028*sin(t*2.1)+gesture*.21,-.16*lean+.075*cycle+.048*sin(t*1.7),.045*sin(t*1.9))
 ben.bag.rotation.x=.23*cycle+.45*lean;ben.bag.rotation.z=.15*spin+.05*walk
 for(let {s,hip,knee,foot} of ben.legs){
  let u=(phase/(2*pi)+(s===1?.5:0))%1
  let swing=clamp((u-.5)*2),lift=.134*sin(pi*swing)*walk+(turn&&s!==turn.from?.105*spin:0)
  let pose=(1-walk)*(1-spin)*.169*s*dir;let forward=pose+(u<.5?.305-1.22*u:-.305+.61*smooth(swing))*walk+.11*lift
  let down=hipH-.09-lift,flex=Math.acos(clamp(Math.hypot(down,forward)/.794))
  hip.position.y=hipH;hip.rotation.x=-Math.atan2(forward,down)-flex;knee.rotation.x=flex*2;foot.rotation.x=-hip.rotation.x-knee.rotation.x+.24*sin(2*pi*swing)*walk
 }
 gesture+=((t<greet?1:entering?.96:0)-gesture)*min(1,dt*7);pic.visible=gesture>.08;pic.scale.setScalar(gesture*1.30)
 for(let {s,arm,elbow} of ben.arms){
  let hold=s>0?gesture:0
  arm.rotation.x=-s*cos(phase)*.5*walk-.10-.63*hold+.21*lean
  arm.rotation.z=s*(.12+.09*walk+.13*spin+(s===-1?.17*(1-hold):0))
  elbow.rotation.x=-.22-.19*walk-1.47*hold
 }
 if(pic.visible){
 ben.arms[1].hand.getWorldPosition(pic.position)
 pic.position.y+=.107;pic.position.x+=.048*sin(ben.root.rotation.y);pic.position.z+=.048*cos(ben.root.rotation.y)
 pic.rotation.set(.08,yaw+.42*dir,-.16*dir,'YXZ')
 }
 let chatting=who===man&&talkUntil>t
 man.spine.rotation.x=.15+.02*sin(t*1.8);man.root.rotation.y=.51*sin(yaw);man.head.rotation.y=clamp((x-.9)*.22,-.48,.48)+.14*sin(yaw);man.head.rotation.x=.06*sin(3*t)-.18
 for(let {s,arm,elbow} of man.arms){arm.rotation.x=-.67-(chatting&&s<0?.39+.17*sin(t*6):0);elbow.rotation.x=-.51-(chatting&&s<0?.91+.18*sin(t*5):0)}
 for(let h of [man,ben]){h.mouth.scale.y=.011+(who===h&&t<talkUntil?.019*abs(sin(t*13)):0);h.eyes.forEach(e=>e.scale.y=(t+(h===ben?0:1))%3.62<.12?.09:1)}
 dog.scale.y=1+.045*sin(t*2.8)
}
const pointer=group(S)
mesh(pointer,new T.RingGeometry(.105,.142,32),cream,0,.033,0).rotation.x=-pi/2
function resize(){
 let r=canvas.getBoundingClientRect();C.aspect=r.width/r.height
 R.setPixelRatio(min(devicePixelRatio,1.65,(softGPU?1152:1740)/r.width));R.setSize(r.width,r.height,false)
 C.updateProjectionMatrix()
}
window.onresize=resize;resize()
function camera(dt){
 zoom+=((closer?1:0)-zoom)*(1-Math.exp(-dt*5))
 follow+=(x-follow)*(1-Math.exp(-dt*5))
 if(!entering)opening=max(0,opening-dt*.525);let k=smooth(opening)
 yaw=.10+1.42*k*(1-.65*zoom)-.25*smooth((follow-1)/3)+.19*smooth((-follow-3)/4)*(1-k)
 let dist=(12.3-6.75*zoom)*(C.aspect<1.3?1.12:1)
 let pitch=.26-.308*k+zoom*(.18*k-.07)
 const center=new V(follow,1.95-.85*zoom+.38*k,path(follow))
 C.position.set(center.x+sin(yaw)*cos(pitch)*dist,center.y+sin(pitch)*dist,center.z+cos(yaw)*cos(pitch)*dist)
 C.lookAt(center);C.setViewOffset(1600,900,-151*k*(1-zoom)*min(1,C.aspect/1.5),0,1600,900);C.updateMatrixWorld()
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
 {v:[.9,1,-1.23],n:'Parla con il pensionato',x:-.32,fn:converse},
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
function move(q,fn){entering=false;target=clamp(q,lo,hi);action=fn;clickTime=t;pointer.position.set(target,0,path(target));$('#tip').hidden=$('#panel').hidden=true;$('#hover').textContent='';choices();talkUntil=0;greet=0}
canvas.onpointerdown=e=>{
 const [a,b]=coords(e),it=hit(a,b)
 if(it){move(it.x,it.fn);return}
 // Invert the horizontal projection of the 3D rail. Depth is never user controlled.
 let L=lo,H=hi
 for(let i=0;i<16;i++){let u=(L+H)/2;let v=new V(u,0,path(u)).applyMatrix4(C.matrixWorldInverse)
 if(v.x* C.projectionMatrix.elements[0]<(a/canvas.clientWidth*2-1+C.projectionMatrix.elements[8])*(-v.z))L=u;else H=u}
 move(opening>.55?x+clamp((a-proj(new V(x,0,path(x)))[0])/canvas.clientWidth*13,-5,5):(L+H)/2)
}
$('#closeup').onclick=()=>{closer=!closer;$('#closeup').classList.toggle('on',closer);$('#closeup').textContent=closer?'Campo largo':'Dettaglio';$('#tip').hidden=true}
$('#fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
$('#bag').onclick=()=>{let p=$('#panel');p.hidden=!p.hidden;p.innerHTML='<p>'+(got?'Il pensionato riconosce il Chinatown.':'Sul retro della foto c’è la grafia di Vittorio.')+'</p><button id="photo">Foto di Ada</button> <button id="tape">Registratore</button>';$('#photo').onclick=()=>move(-.32,photo);$('#tape').onclick=()=>move(-4.83,items[2].fn)}
let last=0
function tick(ms){
 let dt=min(.065,(ms-last)/1000);last=ms;t+=dt
 camera(dt);animate(dt)
 pointer.visible=t-clickTime<.5&&abs(target-x)>.12
 if(t>talkUntil)$('#say').textContent=''
 else if(who){let [a,b]=proj(who.root.position.clone().add(new V(0,who===ben?2.05:1.82,0)));place($('#say'),a,b)}
 R.render(S,C);requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
