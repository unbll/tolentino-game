const Tower=tower?(()=>{

let C=canvas,g=C.getContext('2d'),{cos,sin,PI,asin,sqrt,floor,min,max}=Math,P=PI*2,A=P/36,R=250,D=28,base=560
function make(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function grad(a,b,c,d,colors){let l=g.createLinearGradient(a,b,c,d);colors.forEach((v,i)=>l.addColorStop(i/(colors.length-1),v));return l}
function fill(color,...r){g.fillStyle=color;g.fillRect(...r)}
function poly(col,...p){g.beginPath();for(let [x,y] of p)g.lineTo(x,y);g.closePath();g.fillStyle=col;g.fill()}
function glow(x,y,r,c){let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,c);l.addColorStop(1,'#ffb34100');fill(l,x-r,y-r,2*r,2*r)}
function line(c,w,...pts){g.beginPath();for(let [x,y]of pts)g.lineTo(x,y);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
let stone,lamp,wall,brick,sheetBen,shaft=make(1572,1850),tex=make(1280,720)
let stairReady=Promise.all(['wall.webp','brick.webp','../passi.webp','stone.webp','lamp.webp'].map(src=>{let i=new Image;i.src=src;return i.decode().then(()=>i)})).then(images=>{
 [wall,brick,sheetBen,stone,lamp]=images
 g=shaft.getContext('2d')
 for(let x=0;x<1572;x+=786)for(let y=0;y<1850;y+=786)g.drawImage(brick,x,y,786,786)

 for(let y of [678,1125]){
 fill('#26111b88',0,y+6,1572,40);fill(grad(0,y,0,y+29,['#d59458','#573229','#2b1f26','#170e18']),0,y,1572,30)
 for(let x=4;x<1572;x+=65.5){g.fillStyle='#160f17';g.beginPath();g.arc(x,y+15,6,0,P);g.fill();fill('#ce9050',x-3,y+10,5,2)}
 }
 lamps()
 g=tex.getContext('2d');let seed=4391
 for(let i=0;i<68000;i++){seed=seed*16807%2147483647;let x=seed%1280;seed=seed*16807%2147483647;fill(i%2?'#fff5ce20':'#28131d24',x,seed%720,2,1)}
 g=C.getContext('2d')
})
function project(a,r,y){return [640+sin(a)*r,y+(r*cos(a)-427)*.218]}
function limbSprite(x,y,w,h,dx,dy,dw,dh){g.drawImage(sheetBen,370+x,y,w,h,dx,dy,dw,dh)}
let human=make(600,600),clock=0,light=.5,side=1
function pose(q,pace){
 let t=q+.5,cycle=t%1,hip=base-99-pace*4.5*sin(cycle*P-.72)+1.4*sin(clock*3.5),swing=cos((t-.05)*PI)*pace
 function leg(n){
 let z=(t+n)%2,step=t-z,u=max(0,z-1),s=u*u*(3-2*u)
 let a=(step+2*s-q)
 let [x,y]=project(a*A,427,base-D*a)
 x-=10;y-=33*(sin(u*PI)**.74)*(1+.12*cos(u*PI))
 let ax=x,ay=y-21,hx=628+n*9,dx=ax-hx,dy=ay-hip,len=Math.hypot(dx,dy),off=sqrt(max(0,55**2-len**2/4)),kx=hx+.5*dx+off*dy/len,ky=hip+.5*dy-off*dx/len
 function limb(X,Y,x,y,r,w){
  g.save();g.translate(X,Y);g.rotate(-Math.atan2(x-X,y-Y))
  let h=Math.hypot(x-X,y-Y)
  let c=grad(-r,0,r,0,['#1e1627','#302536','#544158','#46344a','#22182a'])
  g.fillStyle=c;g.beginPath();g.arc(0,0,r,PI,2*PI);g.lineTo(w,h);g.arc(0,h,w,0,PI);g.closePath();g.fill()
  line('#ab806572',.95,[r-2,0],[w-2,h-1])
  for(let i=0;i<3;i++){let b=h-6-i*5;line('#21172c90',1.6,[-w+1,b],[w*.32,b-3])}
  g.restore()
 }
 limb(hx,hip,kx,ky,12,9.5);limb(kx,ky,ax,ay,9.4,7)
 g.save();g.translate(ax,ay);g.rotate(.26*sin(P*u)*sin(PI*u));limbSprite(186,336,74,43,-11,-3,44,26);g.restore()
 g.save();g.translate(ax,ay);g.rotate(-Math.atan2(ax-kx,ay-ky));limbSprite(189,322,31,16,-10,-10,20,10);g.restore()
 }
 leg(0)
 g.globalCompositeOperation="source-atop";fill('#1a102e65',480,300,340,350);g.globalCompositeOperation="source-over"
 leg(1)
 g.save();g.translate(634,hip);g.scale(.612,.612);g.rotate(.104+.021*sin(P*cycle)*pace)
 g.translate(-174,-216)
 function clip(points){g.save();g.beginPath();for(let [x,y]of points)g.lineTo(x,y);g.closePath();g.clip();limbSprite(72,0,198,256,72,0,198,256);g.restore()}
 g.save();g.translate(185,146);g.rotate(.29*swing-.13);g.translate(-185,-146)
 clip([[182,150],[199,152],[210,160],[264,157],[265,202],[192,201],[182,166]])
 g.restore()
 clip([[162,94],[199,104],[203,157],[194,179],[193,201],[205,218],[180,237],[154,254],[112,248],[151,163],[157,139]])
 g.save();g.translate(180,103);g.rotate(.025*sin(clock*4)+.034*sin(P*cycle)*pace-.06*(1-pace));g.translate(-180,-103)
 clip([[116,2],[253,2],[252,103],[202,98],[197,119],[161,99],[128,94]])
 g.restore()
 g.save();g.translate(161,134);g.rotate(.34*swing-.08);g.translate(-161,-134)
 g.save();g.translate(138,162);g.rotate(.29-.15*swing);g.translate(-138,-162)
 clip([[122,148],[146,166],[122,215],[125,231],[111,250],[80,250],[78,165]])
 g.restore()
 clip([[137,136],[158,112],[173,112],[184,123],[176,141],[148,175],[121,160]])
 g.restore();g.restore()
}
function actor(q,pace){
 let ctx=g;g=human.getContext('2d');g.setTransform(2,0,0,2,-980,-620);g.clearRect(490,310,300,300)
 pose(q,pace)
 g.globalCompositeOperation='source-atop';g.globalAlpha=.4*(1-light);fill('#231937',490,310,300,300)
 g.globalAlpha=light*.34;fill(grad(548,0,728,0,side>0?['#ffb456','#ffb43e00']:['#ffb43e00','#ffb456']),490,310,300,300)
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g=ctx
}
let lights=[[135,1270],[605,990],[1025,622],[1390,392]]
function lamps(){
 let c=make(240,360),ct=c.getContext('2d');ct.drawImage(lamp,0,0,240,360)
 let pix=ct.getImageData(0,0,240,360),z=pix.data
 for(let i=0;i<z.length;i+=4){let edge=z[i+1]-Math.max(z[i],z[i+2]);if(edge>8){z[i+3]=255*max(0,1-edge/140);z[i+1]=max(z[i],z[i+2])}}
 ct.putImageData(pix,0,0)
 for(let [x,y] of lights){
 g.save();g.translate(x,y)
 g.globalCompositeOperation='screen';glow(0,-14,250,'#ff9122d8');glow(0,-14,115,'#ffb537c2')
 g.globalCompositeOperation='source-over';g.shadowColor='#220b0c';g.shadowBlur=9;g.shadowOffsetY=9;g.drawImage(c,-47,-70,94,141)
 g.restore()
 }
}
function rock(i,shade,a,b,c,d,top=false){
 g.save();g.beginPath();for(let [x,y] of [a,b,c,d])g.lineTo(x,y);g.closePath();g.clip()
 g.fillStyle='#be845c';g.fill()
 g.save();g.transform((b[0]-a[0])/168,(b[1]-a[1])/168,(d[0]-a[0])/90,(d[1]-a[1])/90,a[0],a[1])
 g.drawImage(stone,(i+60)*193%(stone.width-420),(i+60)*79%(stone.height-260),420,260,-10,-12,422,125)
 g.globalAlpha=.57;fill(grad(0,0,0,90,top?['#56302b','#d59056','#ffdda3','#ffefc0']:['#fff2b0','#d4945f','#955634','#472637']),-10,-12,422,125)
 g.restore();g.globalAlpha=shade;g.fillStyle='#221632';g.fill();g.restore()
}
function landing(i,q){
 let a=(i-q)*A,b=a-A/2,c=a+A/2,y=base-(i-q)*D
 let p=(a,r,h=0)=>project(a,r,y+h)
 let darkness=.19*(1-cos(a))+.048*sin(i*51)+.21*(1-light)
 rock(i,min(.85,.44+darkness),p(b,249),p(b,550),p(b,550,42),p(b,249,42))
 rock(i,max(0,darkness+.07),p(b,550),p(c,550),p(c,550,42),p(b,550,42))
 rock(i,max(0,darkness),p(b,248),p(c,248),p(c,550),p(b,550),true)
 line('#ffedb9a1',2,p(b,550),p(c,550));line('#54312470',1.8,p(b,550),p(b,550,41))
 if(Math.abs(a)>.96&&Math.abs(a)<3.05){
 g.globalAlpha=min(1,(Math.abs(a)-.96)*4);let pt=(an,h)=>project(an,546,base-an/A*D+h)
 line('#231722',7,pt(a,0),pt(a,-105));line('#bb7447',1.8,pt(a,0),pt(a,-105))
 for(let h of [-14,-82,-88]){let [x,y]=pt(a,h);fill('#231525',x-6,y,12,6);fill('#ce9050',x-5,y,7,1.8)}
 line('#281c21',11,pt(b,-104),pt(c,-104));line('#e39043',2,pt(b,-108),pt(c,-108));g.globalAlpha=1
 }
}
function render(q,pace,tm,back){
 clock=tm
 let delta=q*D
 let shift=q*100%1800,windows=[]
 for(let x=shift-1500;x<1600;x+=600)for(let y=delta-600;y<1000;y+=900)windows.push([x,y])
 let strength=(x,y)=>Math.exp(-((y-280)**2/159000+(min(Math.abs(x-210),Math.abs(x-1070)))**2/69000))
 let [X,Y]=windows.sort(([a,b],[c,d])=>strength(c,d)-strength(a,b))[0]
 side= X<640?1:-1; light=.26+.74*strength(X,Y)
 actor(q,pace)
 g.save();g.scale(C.width/1280,C.height/720);fill('#38202b',0,0,1280,720)
 for(let x=-1800+shift;x<1280;x+=1800)for(let y=-1050+delta;y<720;y+=900)g.drawImage(wall,x,y,1801,901)
 fill(grad(0,0,0,720,['#23172ca1','#34162e2a','#241328a0']),0,0,1280,720)
 for(let [x,y]of windows)if(x<390||x>890)glow(x,y,310,'#ffbd5460')
 let ids=Array.from({length:42},(_,j)=>floor(q)+j-18)
 for(let i of ids.filter(i=>Math.abs(i-q)>=9&&Math.abs(i-q)<18&&i-q<13).sort((a,b)=>Math.abs(b-q)-Math.abs(a-q)))landing(i,q)
 g.shadowColor='#170c1ee0';g.shadowBlur=60;fill('#502c22',390,0,500,720);g.shadowColor='transparent'
 for(let i=-375;i<375;i++){
 let sx=((asin((i+.5)/375)/P+q/36+1.14)%1)*1572
 g.drawImage(shaft,min(sx,1570),1060-delta,1.4,720,640+i/1.5,0,1/1.5,720)
 }
 fill(grad(390,0,890,0,['#220e2099','#ff972621','#ffd27214','#31142444','#180f20b0']),390,0,500,720)
 fill(grad(0,280,0,630,['#22162700','#26112238','#150813d9']),390,280,500,445)
 for(let [a,b] of lights){
  let r=(a/1572-q/36-.14)*P
  if(cos(r)>0){g.save();g.globalAlpha=cos(r)*(.85+.07*sin(8*clock)+.05*sin(clock*19));g.globalCompositeOperation='screen';glow(640+250*sin(r),b-1073+delta,126,'#ff932ccc');g.restore()}
 }
 g.save();g.beginPath();g.rect(390,0,500,720);g.clip()
 for(let dir of [-1,1]){
  let f=windows.filter(v=>dir*(640-v[0])>0).reduce((a,[x,y])=>a+strength(x,y),0)
  g.save();g.globalAlpha=min(1,f)*.39;g.translate(640,350);g.scale(dir,1);g.transform(1,.51,0,1,0,0)
  fill(grad(0,-145,0,200,['#ffb63300','#ffb433a8','#ffce6dda','#ffbb4600']),-300,-145,600,345);g.restore()
  g.save();g.globalAlpha=min(.38,f*(dir>0?.43:.13));g.filter='brightness(0) blur(4px)';g.drawImage(human,490+dir*45,280,300,300);g.restore()
 }
 g.restore()
 for(let i of ids.filter(i=>Math.abs(i-q)<9).sort((a,b)=>Math.abs(b-q)-Math.abs(a-q)))landing(i,q)
 for(let n=0;n<2;n++){let z=(q+.5+n)%2,d=.5-z;if(z>1)continue
 let [x,y]=project(d*A,427,base-D*d);g.save();g.translate(x+1,y);g.scale(1,.18);glow(0,0,41,'#230d0ae7');g.restore()}
 for(let [x,y] of windows){
 if(x>-180&&x<1460&&y>-208&&y<810){
 let dir=x<640?1:-1
 g.save();g.translate(x,y);g.scale(dir,1);g.globalCompositeOperation='screen';g.globalAlpha=min(1,strength(x,y)*.63)
 g.transform(1,.47,0,1,0,0)
 for(let off of [-92,-38,37]){
 let l=grad(0,0,780,0,['#ffd1780a','#ffbc4544','#ffc57218','#ffb44800'])
 poly(l,[-40,off],[740,off-64],[740,off+71],[0,off+42])}
 g.restore()
 }}
 fixtures(q)
 g.save();if(back){g.translate(1280,0);g.scale(-1,1)}g.filter='brightness('+( .83+.38*light)+') saturate(1.14)';g.shadowColor='#ffce78';g.shadowOffsetX=-1.3*cos(q*A*3);g.shadowBlur=2;g.drawImage(human,490,310,300,300);g.restore()
 for(let j=0;j<125;j++){let x=(j*337+clock*7+q*7)%1280,y=(j*167+delta*.63+15*sin(clock+j))%720
 g.globalAlpha=light*(.28+.26*sin(clock*2+j));fill('#ffedac',x,y,j%3?1:2,1.7)}
 g.globalAlpha=1
 let v=g.createRadialGradient(640,370,240,640,370,777);v.addColorStop(0,'#1c102000');v.addColorStop(1,'#140822d4');fill(v,0,0,1280,720)
 g.restore()
}


const flightImage=img('rampa')
let head=[0,0]
function rampObjects(){
 const z=q/2,pan=122.88*ease(z/14),rise=69.12*(1-ease(z/12))
 function ease(a){a=clamp(a);return a*a*(3-2*a)}
 const obj=(n,u,v,w,h,actions)=>({n,x:0,v:[(u*1.37-pan)*vw/1280,(v*1.37-rise)*724/720,w*1.37,h*1.37],actions})
 return [
 obj('Finestra',157,188,88,128,[look(()=>talk('Da qui si vede la panchina del Comune. E dalla panchina, a quanto pare, si vede me.'))]),
 obj('Contrappesi',745,147,36,65,[look(()=>talk('Tre pesi appesi a una catena. Sotto ci hanno messo le scale. Mi fido tantissimo.'))]),
 obj('Archivio',882,224,69,40,[use('Sali',()=>travel(1)),look(()=>talk('La polvere sui gradini finisce lassù. Qualcuno ci va ancora.'))]),
 obj('Piazza',118,472,62,20,[use('Scendi',()=>travel(0))])]
}
const flight=((wall)=>{
const {cos,sin,PI,hypot,sqrt,max,min,atan2}=Math
const clamp=t=>max(0,min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t))
function at(x,y,r,cb){g.save();g.translate(x,y);g.rotate(r);cb();g.restore()}
function path(p,c){g.fillStyle=c;g.fill(new Path2D(p))}
function part(x,y,p){const img=sheetBen;g.save();g.clip(new Path2D(p));g.drawImage(img,x,y);g.restore()}
function body(s,b,lean,t,effort){
at(0,0,lean,()=>{
g.translate(-198,-217)
at(216,130,-.04-.47*s,()=>{
path('M-16 -5 Q12 -24 19 41 L-9 49Z','#654520')
at(6,49,1.26-.73*effort-.44*s,()=>{
g.translate(-233,-180)
part(0,0,'M231 170 L244 168 300 150 305 201 231 192Z')
})
part(-720+57,-128,'M-12 -7 L12 -11 14 42 13 52 -15 53 -19 44Z')
})
path('M156 187 Q161 133 193 111 L219 124 200 203Z','#795a34')
part(0,0,'M160 181 L175 144 194 108 208 95 220 100 243 110 236 146 222 173 219 205 210 211 189 222Z')
at(209,101,.02*b-lean*.55,()=>{
g.translate(-209,-101)
part(0,0,'M149 0H270V104L228 100 220 114 196 97 155 94Z')
})
at(185,187,.058*s-.038*b,()=>{
g.translate(-185,-187)
part(0,0,'M135 227L147 202 156 190 175 156 215 174 200 204 181 249 156 249 131 237Z')
})
at(194+3*s,129,.58*s-.12+.27*(1-effort),()=>{
at(-6,44,-.22*effort+.27*s+.04*b,()=>{
g.translate(-158,-174)
part(-720,0,'M145 174 Q158 168 168 175 L180 213 193 239 183 263 161 258 162 231Z')
})
g.translate(-164,-129)
part(-720,0,'M143 165 Q141 111 164 115 Q190 119 173 166 L173 179 Q158 173 143 182Z')
})
})
}
function leg(f,n){
const hx=n?3:-3,x=f.x,y=f.y,dx=x-hx,l=hypot(dx,y),k=sqrt(100+180*Math.log1p(Math.exp((77*77-l*l*.25-100)/180))),kx=hx+.5*dx+k*y/l,ky=.5*y-k*dx/l
if(!n){g.save();g.filter='brightness(78%)'}
at(kx,ky,-atan2(x-kx,y-ky),()=>{
g.scale(1,hypot(x-kx,y-ky)/70)
path('M-15 0 Q0 -29 15 0L12 69H-12Z','#493649')
at(0,0,.49,()=>{g.translate(-233,-278);part(0,0,'M216 279 L237 261 277 328 250 344Z')})
})
at(x,y,f.r,()=>{g.translate(-164,-344);part(-720,0,'M150 335 H178 L216 361 215 380 H138Z')})
at(hx,0,-atan2(kx-hx,ky),()=>{
g.scale(1,hypot(kx-hx,ky)/71)
path('M-18 0 Q-1 -33 17 0 L15 70 Q0 96 -15 70Z','#453345')
at(0,0,.56,()=>{g.translate(-196,-217);part(0,0,'M184 238 L199 205 211 212 248 273 Q249 293 222 291Z')})
})
if(!n)g.restore()
}
const steps=[[44,477],[116,477],[181,448],[247,422],[316,399],[387,374],[461,348],[533,324],[607,300],[682,277],[751,253],[815,230],[871,208],[923,185],[973,162],[1025,139],[1080,116],[1135,93]]

function scene(t,q,down){
g.save();const sign=down?-1:1
g.setTransform(1.37,0,0,1.37,-122.88*ease(q/14),-69.12*(1-ease(q/12)))
g.drawImage(wall,0,0,1024,576)
g.save();g.clip(new Path2D("M0 0 H976 V63 H973 V84 H977 V272 H973 V291 H976 V576 H0Z"))
let i=min(16,Math.floor(q)),u=q-i,S=.515-.058*ease((q-9)/5),
a=i?steps[i-1]:[64,477],b=steps[i],d=steps[i+1],
eff=ease(q)*ease(17-q),m=u-.012*sin(2*PI*u),
X=(1-m)*(a[0]+b[0])/2+m*(b[0]+d[0])/2+7,
Y=b[1]-S*(162+6*sin(PI*u)**2*eff+23*(1-eff)+1.2*sin(t*3))+(a[1]-b[1])*.81*(1-ease(u*1.23))+(d[1]-b[1])*.19*ease(2*u-1)
if(down){[a,d]=[d,a];u=1-u}
let s=cos(PI*(i+u-.08))*eff,h=sin(PI*u),w=ease((u-.11)/.86)
const rotate=down?.28*h-.13*sin(2*PI*u):.26*sin(2*PI*u)*h+.10*h
let foot=(x,y,r,alpha)=>{
g.fillStyle='rgba(35,12,8,'+alpha+')';g.beginPath();g.ellipse(x+sign*9,y,23,2,0,0,7);g.fill()
return {x:sign*(x-X)/S,y:(y-Y)/S-34,r}}
const still=foot(...b,0,.62),move=foot(a[0]+(d[0]-a[0])*w,a[1]+(d[1]-a[1])*(down?ease((u-.36)/.64):ease(u*1.4))-(10+11*eff)*h-(down?-4:12)*eff*sin(2*PI*u)*h,rotate,.54*(1-h)**5)
at(X,Y,0,()=>{
g.scale(sign*S,S)
leg(i%2?move:still,false);leg(i%2?still:move,true)
body(-s,.9*sin(2*PI*q)*eff+.2*sin(t*3),(down?.015:.11)*eff-.042+.017*cos(2*PI*q)*eff,t,eff)
})
g.restore();g.restore()
return [(1.37*X-122.88*ease(q/14))/1280*vw,max(125,1.37*(Y-222*S)-69.12*(1-ease(q/12)))]
}
return scene
})(flightImage)
const state=evidence.tower??={room:0,step:0,weights:[1,1,1],wheels:[0,0,0,0],gear:0}
const titles=['Scala della torre','Archivio dell’orologiaio','Scala dei contrappesi','Cella campanaria']
const stops=[0,7,15,23,32],rooms=[null,img('archive'),null,img('bifora')]
const save=()=>saveStation(),stairs=()=>state.room%2===0
let q=0,dest=0,vel=0,descending=false,toolsAt=[],arrival=0,rings=0,nextRing=0,modal=null
const talk=str=>say(ben,str,5),exit=()=>location.href='./?v=47&luogo=piazza'+carry
const look=fn=>['see','Guarda',fn],use=(n,fn)=>['exit',n,fn]
function stop(){dest=q;vel=0;pending=-1}
function note(txt){$('#discoveryTitle').textContent='Torre degli orologi';$('#discoveryName').textContent=txt;$('#discovery').hidden=false;clearTimeout(hideTimer);hideTimer=setTimeout(hideDiscovery,2700)}
function obtain(k,name){if(state[k])return;state[k]=true;save();inventory();cue(770);note(name)}
function inventory(){
 const tray=$('#tray')
 tray.querySelectorAll('.piece').forEach(el=>el.remove())
 for(let [k,n,path,act] of [
 ['keyTower','Chiave','M11 14a5 5 0 1 1 3 3L6 25l-4-4 3-3 2 2 2-2-2-2Z',()=>talk('Chiave comunale. Nel mazzo manca quella per capire il sindaco.')],
 ['plate','Lastra 7B','M4 5H26V25H4ZM8 20L13 14 17 18 21 12 25 20',()=>state.room===3?goTo('Cannocchiale',lens):talk('Un negativo su vetro. Sul margine, «Per la veduta della Rancia».')],
 ['crank','Manovella','M5 6H14V21H25M5 4V9M24 18V24',()=>stairs()&&state.room===2&&Math.abs(q-7)<3?gears():talk('La manovella ha un innesto quadrato.')],
 ['plan','Schema','M5 3H25V27H5ZM9 9H21M9 15H21M9 21H21',blueprint]
 ]){
 if(k!=='keyTower'&&!state[k])continue
 let b=document.createElement('button');b.className='piece';b.ariaLabel=b.dataset.label=n
 b.innerHTML='<svg viewBox="0 0 30 30" width="82%" fill="none" stroke="#fdd182" stroke-width="2.4" stroke-linejoin="round"><path d="'+path+'"/></svg>'
 b.onclick=()=>{move(x);stop();act()};tray.append(b)
 }
}
function panel(title,body,buttons){
 closeTalk();bagOpen(false);stop();if(modal)modal.remove()
 let el=modal=document.createElement('dialog');el.id='finder';el.className='mechanism'
 el.innerHTML='<header><strong></strong><button aria-label="Chiudi">×</button></header><div class="drawing">'+body+'</div><footer></footer><p role=status></p>'
 el.querySelector('strong').textContent=title;el.querySelector('button').onclick=shut
 for(let [n,fn]of buttons){let b=document.createElement('button');b.textContent=n;b.onclick=fn;el.querySelector('footer').append(b)}
 el.oncancel=e=>{e.preventDefault();shut()};$('main').append(el);el.showModal()
}
function shut(){modal?.remove();modal=null}
function msg(str){$('#finder p').textContent=str}
function blueprint(){
 panel('Tavola IV  ·  Dal basso verso la campana','<div class="parchment">I. Due assi fissi, tre perni liberi. La ruota di mezzo deve toccare entrambe le altre.<br>II. Un peso sul braccio corto vale il doppio di uno sul lungo.<br>III. Ordine di facciata, dall’alto<br><b>Luna · Ore italiche · Ore e minuti · Calendario</b><br>IV. Un giro di chiave solo a trasmissione avviata.</div>',[['Riponi',shut]])
}
function file(){
 if(state.plate)return talk('Sul fondo è rimasta l’impronta della lastra. E la polvere, tutelata dai Beni Culturali.')
 let row=1,col=0
 function paint(){$('#drawer').textContent=row+'  '+ 'ABCD'[col]}
 panel('Cassettiera','<div class="parchment"><small>FILA　　 COLONNA</small><div id="drawer"></div></div>',[
 ['Fila −',()=>{row=(row+6)%8+1;paint()}],['Fila +',()=>{row=row%8+1;paint()}],['Colonna',()=>{col=(col+1)%4;paint()}],['Apri',()=>{
 if(row!==7||col!==1)return msg('Solo ricevute. Anche la polvere ha un numero di protocollo.')
 if(!state.book)return msg('C’è un fermo di sicurezza. Sulla targhetta è inciso «Prestiti».')
 shut();obtain('plate','Lastra 7B');chat([[ben,'Una lastra di vetro. Sul bordo c’è la grafia di Ada.'],[ben,'«Per la veduta della Rancia». E sotto la firma del nonno.'],[ben,'Mi aveva detto di non essere più tornato a Tolentino.']])
 }]])
 paint()
}
function ledger(){
 panel('Registro dei prestiti · 1994','<div class="parchment">7A　Veduta della Rancia<br>7B　Ada · Lastra per sovrapposizione<br>Ritirata da　A. Promessamesi<br>Restituita da　<span style="background:#4b3027">cancellato</span><br><br><i>Per liberare il cassetto premere il sigillo.</i></div>',[[state.book?'Sigillo già premuto':'Premi il sigillo',()=>{state.book=true;save();shut();talk('Un clic. Il primo documento che si sblocca senza fare la fila.')} ]])
}
function cog(cx,cy,r,angle){
 g.save();g.translate(cx,cy);g.rotate(angle)
 g.beginPath()
 for(let j=0;j<64;j++){let a=P*j/64,b=j%4<2?r:r*.85;g.lineTo(b*cos(a),b*sin(a))}
 g.fillStyle=grad(-r,-r,r,r,['#ffe3a2','#95512a','#ffc264','#54311f']);g.strokeStyle='#321e19';g.lineWidth=2;g.fill();g.stroke()
 for(let i=0;i<6;i++){g.rotate(P/6);g.beginPath();g.arc(.53*r,0,r*.194,0,P);g.fillStyle='#322129';g.fill();g.stroke()}
 g.beginPath();g.arc(0,0,r*.23,0,P);g.fillStyle='#ffcb6e';g.fill();g.stroke();g.restore()
}
function gears(){
 if(state.drive)return talk('Le ruote girano. E il Comune non ha neanche dovuto istituire una commissione.')
 if(!state.crank)return talk('Un foro quadrato, proprio in mezzo al mozzo. Il mio dito è del modello sbagliato.')
 function paint(){
 let ctx=g;g=$('#gears').getContext('2d');fill('#181820',0,0,500,174)
 for(let y of [42,88,133])fill('#f5deaa',245,y-5,10,10)
 cog(128,88,66,0);cog(372,88,66,0);cog(250,[42,88,133][state.gear],66,.2);g=ctx
 }
 panel('Trasmissione','<canvas id=gears width=500 height=174></canvas>',[['Sposta il perno',()=>{state.gear=(state.gear+1)%3;paint();save()}],['Gira la manovella',()=>{
 if(state.gear!==1)return msg('La ruota slitta. I denti sfiorano appena le altre due.')
 shut();obtain('drive','Trasmissione in moto');talk('Questo rumore mi piace. È il rumore di un problema che passa al piano di sopra.')
 }]])
 paint()
}
function balance(){
 if(state.balanced)return talk('In perfetto equilibrio. Non lo diciamo al sindaco.')
 let w=state.weights
 function paint(){
 let err=2*w[0]+w[1]-w[2]
 $('#lever').style.transform='rotate('+clamp(-err*4,-12,12)+'deg)'
 $('#loads').textContent='Corto × 2　 '+w[0]+' kg　 +　 Lungo　 '+w[1]+' kg'
 }
 panel('Contrappeso','<div class="parchment"><div id="lever">⚓ ━━━━━ ▲ ━━━━━ 5 kg</div><div id="loads"></div></div>',[['Corto',()=>{w[0]=w[0]%3+1;paint();save()}],['Lungo',()=>{w[1]=w[1]%2+1;paint();save()}],['Libera il freno',()=>{
 if(w[0]*2+w[1]!==5)return msg('Il bilanciere si inclina. Il freno torna in sede.')
 shut();obtain('balanced','Contrappeso in equilibrio')
 }]])
 w[2]=5;paint()
}
function dials(){
 if(state.sync)return talk('Se ora faccio tardi la colpa è ufficialmente mia.')
 let names=['Calendario','Luna','Ore e minuti','Ore italiche'],w=state.wheels
 function paint(){[...$('#finder footer').children].slice(0,4).forEach((b,i)=>b.textContent=(i+1)+' · '+names[w[i]])}
 panel('Rinvii della facciata','<div class="parchment">Selettori dal più alto al più basso</div>',[...[0,1,2,3].map(i=>['',()=>{w[i]=(w[i]+1)%4;paint();save()}]),['Innestare',()=>{
 if(w.join('')!=='1320')return msg('Gli assi non combaciano. La frizione si sgancia.')
 shut();obtain('sync','Quadranti sincronizzati')
 }],['Schema',blueprint]])
 paint()
}
function lens(){
 if(!state.plate)return talk('Sul tubo c’è una guida sottile. Sembra fatta per un vetrino.')
 if(state.seen)return talk('Nel riflesso del vetro un uomo tiene il cappello. Dietro di lui ci sono due ombre.')
 let slide=0
 function paint(){
 const b=$('#glass');b.style.backgroundPosition='97% 50%';$('#negative').style.transform='translateX('+slide*13+'px)'
 }
 panel('Cannocchiale  ·  Lastra 7B','<div id=glass><div id=negative></div></div>',[['‹',()=>{slide=max(-5,slide-1);paint()}],['Sovrapponi',()=>{
 if(slide!==-2)return msg('Il profilo dei tetti si sdoppia.')
 shut();state.seen=true;save()
 chat([[ben,'La veduta di Ada combacia. Ma nel vetro della corriera…'],[ben,'Nonno. Lo riconosco da come tiene il cappello.'],[ben,'Una persona sola. Due ombre.'],[ben,'Sul bordo ha inciso una campana. Con tredici tacche.']])
 }],['›',()=>{slide=min(5,slide+1);paint()}]])
 paint()
}
function strike(){
 if(!state.seen)return talk('Una campana in pieno centro. Forse prima di tirare è il caso di avere un’ottima ragione.')
 if(state.end)return talk('Tredici. Ho ricontato. E adesso lassù non c’è più nessuno.')
 rings=13;nextRing=t;stop();move(x);hideDiscovery()
}
function chime(){
 if(!soundOn||!ac)return
 for(let [hz,vol] of [[359,.09],[716,.04],[856,.023],[1453,.012]]){
 let a=ac.currentTime,o=ac.createOscillator(),v=ac.createGain()
 o.frequency.value=hz;v.gain.setValueAtTime(vol,a);v.gain.exponentialRampToValueAtTime(.0001,a+2.6);o.connect(v);v.connect(ac.destination);o.start();o.stop(a+2.65)
 }
}
function ending(){
 state.end=true;save()
 const voice={stop:0,u:644,y:375}
 chat([[voice,'Tredici.'],[ben,'Nonno?'],[voice,'Tuo nonno mi chiese di lasciarti fuori.'],[ben,'Fuori da cosa?'],[voice,'Dalla fotografia.'],[ben,'Il nastro è ripartito da solo. È Ada.'],[voice,'«Se senti anche il tredicesimo, cerca Fra Mario. San Nicola, al pozzo.»']],()=>choices([
 ['Riascolta il nastro',()=>chat([[ben,'C’è una voce sotto quella di Ada. Prima non c’era.'],[voice,'Una città perfetta non ha bisogno di testimoni.'],[ben,'Bene. Allora sono qui in qualità di turista.']],()=>note('Fine della torre · La seconda ombra'))],
 ['Torna in piazza',exit]]))
}
function goTo(n,fn){const item=items.find(i=>i.n===n);move(item.x,()=>faceItem(item,fn))}
// Same transform for the furniture, walk targets, lights and hit areas.
// Only the ceiling and the bare floor extend beyond the room's scale.
const archiveScale=.84, archiveTop=66, archiveBen=1.09, archiveFloor=611
function archiveItem(it){
 const shape=Luce.outline(it),k=archiveScale
 if(shape){
   it.outline=new Path2D()
   it.outline.addPath(shape,new DOMMatrix([k,0,0,k,0,archiveTop]))
 }
 const [a,b,w,h]=it.v
 it.v=[a*k,b*k+archiveTop,w*k,h*k]
 it.x*=k
 return it
}
function drawArchive(){
 const im=rooms[1],k=archiveScale
 const strip=(a,b,y,z)=>g.drawImage(im,0,a*im.height/724,im.width,(b-a)*im.height/724,0,y,catWidth,z-y)
 const top=archiveTop+56*k, bottom=archiveTop+588*k
 strip(0,56,0,top)
 strip(56,588,top,bottom)
 strip(588,724,bottom,724)
}
function outside(){
 const obj=(n,a,b,w,h,pos,act)=>({n,v:[a,b,w,h],x:pos/143,actions:act})
 const stair=(n,u,r,s)=>obj(n,u,430,92,137,u<500?232:1510,[use('Scendi',()=>enterRoom(r,s)),look(()=>talk('Le scale. Sempre lì quando hai bisogno di un ascensore.'))])
 if(state.room===1)return [
 stair('Scala inferiore',100,0,32),
 obj('Registro',623,409,110,58,495,[look(ledger),use('Leggi',ledger)]),
 obj('Cassettiera',956,316,147,171,800,[look(()=>talk('Otto file. Quattro colonne. O trentadue ottime ragioni per non perdere il cartellino.')),use('Apri',file)]),
 obj('Disegno tecnico',1300,230,146,101,1150,[look(()=>{obtain('plan','Schema nel taccuino');blueprint()}),use('Copia',()=>obtain('plan','Schema nel taccuino'))]),
 obj('Banco degli attrezzi',1320,427,157,60,1170,[look(()=>talk(state.crank?'L’impronta della manovella nella polvere.':'Una manovella con l’innesto quadrato.')),use('Prendi',()=>state.crank?talk('Ce l’ho già.'):obtain('crank','Manovella'))]),
 obj('Scala superiore',1630,406,90,182,1515,[look(()=>talk('Sento un tic. Il tac deve essere in pausa.')),use('Sali',()=>{
 if(!state.crank||!state.plan)return talk('Una targa sul cancello. «Portare la manovella e una copia della tavola IV».')
 enterRoom(2,0)
 })])].map(archiveItem)
 return [
 obj('Botola',309,501,76,51,435,[use('Scendi',()=>ladderStart(-1)),look(()=>talk('Dal basso sembrava meno alta.'))]),
 obj('Campana',580,269,138,154,504,[look(()=>talk('Il bronzo è consumato all’interno. A forza di battere persino le ore lasciano un segno.')),use('Suona',strike)]),
 obj('Corda',810,325,31,168,751,[use('Tira',strike),look(()=>talk('Un nodo da marinaio. Quassù qualcuno temeva l’alta marea.'))]),
 obj('Cannocchiale',949,498,61,44,883,[look(()=>talk('In fondo alle colline, la Rancia. Nonno la disegnava sempre troppo grande.')),use('Usa',lens)]),
 obj('Tetti di Tolentino',104,469,87,102,435,[look(()=>talk('Da qui le case sembrano tutte intere. Basta scendere per capire cosa manca.')),use('Ascolta',()=>talk('Uno scooter. Un cane. Qualcuno che gli dice di smettere. Non so a quale dei due.'))])]
}
function gate(){
 if(state.open)return enterRoom(3)
 if(!state.sync)return talk('Il chiavistello è ancora sotto tensione.')
 state.open=true;save();cue(280);note('Botola aperta');talk('La chiave gira. Ora anche la botola è dalla mia parte.')
}
function machine(i){
 if(!i)return state.room?enterRoom(1,0,true):exit()
 if(state.room===0)return enterRoom(1)
 if(i===2&&!state.drive||i===3&&!state.balanced)return talk('Non arriva movimento dall’asse di sotto.')
 ;[null,gears,balance,dials,gate][i]()
}
function stationName(i){
 return !i?(state.room?'Archivio':'Piazza'):state.room===0?'Archivio':['','Trasmissione','Contrappeso','Quadranti','Botola'][i]
}
function fixtures(pos){
 const list=state.room===0?[0,4]:[0,1,2,3,4]
 toolsAt=[]
 for(let i of list){
  let a=(stops[i]+.5-pos)*A
  if(Math.abs(a)>1.43)continue
  let u=640+248*sin(a),v=224-28*a/A
  g.save();g.translate(u,v);g.scale(cos(a),1);g.globalAlpha=clamp((1.43-Math.abs(a))*3)
  g.shadowColor='#220b0d';g.shadowBlur=10
  fill('#281822',-94,-62,188,128);g.shadowBlur=0
  g.strokeStyle='#dca15b';g.lineWidth=3;g.strokeRect(-91,-59,182,122)
  if(i===0||i===4){
   fill(grad(-85,0,85,0,['#442219','#97512d','#592c21']),-86,-54,172,112)
   for(let j=-80;j<85;j+=22)fill('#321a19',j,-54,2,112)
   g.font='bold 19px Georgia';g.textAlign='center';g.fillStyle='#ffdf95';g.fillText(stationName(i).toUpperCase(),0,-5)
   g.font='26px Georgia';g.fillText(i?'→':'←',0,33)
  }else if(i===2){
   for(let j of [-1,1]){let y=state.balanced?10:12*j;line('#deb673',3,[j*36,-58],[j*36,y]);fill('#b77540',j*36-16,y,32,34)}
  }else if(i===3){
   for(let j=0;j<4;j++)cog(-60+j*40,0,22,state.sync?t*(j%2?1:-1):0)
  }else{cog(-32,0,49,state.drive?t:0);cog(43,-8,34,state.drive?-1.5*t:0)}
  g.restore()
  if(Math.abs(a)<1.17)toolsAt.push({n:stationName(i),x:0,v:[u*vw/1280,v*724/720,90*cos(a),64],actions:[look(()=>talk(['La strada da cui sono arrivato.','Qui si trasmette il moto da una ruota all’altra.','Un bilanciere e un fermo.','Quattro assi, uno per quadrante.','Una serratura, finalmente qualcosa di familiare.'][i])),use(!i?'Scendi':i===4?(state.room===0||state.open?'Sali':'Apri'):'Usa',()=>{dest=stops[i];pending=i})]})
 }
}
let pending=-1
function travel(n){
 if(modal||rings||!$("#world").hidden)return
 move(x);pending=-1
 let up=state.room===0&&n>.1&&n<.9?n>head[0]/vw:n>.5
 if(state.room===0){
   if(q===0&&!up)return exit()
   dest=up?32:0;pending=up?4:0
   return
 }
 let route=state.room?stops:[0,32]
 dest=up?route.find(k=>k>q+.04)??32:[...route].reverse().find(k=>k<q-.04)??0
 if(dest===q&&(q===0||q===32))machine(q?4:0)
}
let ladder=0,ladderAt=0,rung=-1
function onLadder(){return ladder!==0}
function ladderStart(direction){
 ladder=direction;ladderAt=t;rung=-1;speed=0;turn=null;action=null
 closeTalk();bagOpen(false);hideDiscovery();setTargets(false)
 $('main').classList.add('ladder')
}
function ladderFrame(){
 const k=clamp((t-ladderAt)/2.05),f=ladder>0?k:1-k
 const climb=clamp(f/.64),stride=clamp((f-.64)/.36)
 const smooth=v=>v*v*(3-2*v)
 const step=climb*4,idx=floor(step)
 if(idx!==rung){if(rung!==-1)cue(134+idx*9);rung=idx}
 const lift=(idx+smooth(step-idx))/4
 const u=315+10*lift+110*smooth(stride)+3*sin(step*pi)
 const v=539+216*(1-lift)-12*stride-12*sin(pi*stride)
 if(stride>.38)shadow(u,527,40,5,clamp((stride-.38)*1.3)*.65)
 g.save()
 // Clip the body against the near rim until the boots clear the opening.
 g.beginPath();g.rect(0,0,vw,542);g.clip()
 g.translate(u,v);g.scale(.83,.83)
 if(stride>0)sprite(passi,Math.min(7,floor(stride*8)),0,0,ladder)
 else sprite(passi,idx%2?5:1,0,0,ladder)
 g.restore()
 if(k===1){
 const leave=ladder<0;ladder=0;$('main').classList.remove('ladder')
 if(leave)enterRoom(2,32)
 else{dir=1;arrived=t;note(titles[3])}
 }
}
function enterRoom(id,step=0,right=false){
 const emerge=id===3&&state.room===2
 stop();move(x);closeTalk();setTargets(false);turn=null;pending=-1
 if(id===0)step=step>=32?32:0;state.room=id;state.step=step;save();q=dest=step;scrollXbar=0;descending=false
 catWidth=id===3?vw:rooms[id]?rooms[id].width*724/rooms[id].height:vw
 if(id===1)catWidth*=archiveScale
 x=target=(id===3?435:id===1?(right?1500:336)*archiveScale:336)/143;dir=right?-1:1
 if(right)scrollXbar=catWidth-vw
 items=stairs()?[]:outside();labels.replaceChildren();lastLayout='';arrival=t
 canvas.ariaLabel=titles[id];document.title='Ben Detto · '+titles[id]
 if(emerge)ladderStart(1);else note(titles[id])
 $('#climb').hidden=!stairs()
 if(id===0&&step===32){dest=0;pending=0;descending=true}
 if(stairs()&&step===0)talk(id===0?'Nonno diceva «sono due passi». Contava solo i pianerottoli.':'Sento le ruote che provano a partire.')
}
function notebookTower(){
 stop();move(x)
 const hint=state.end?'La seconda ombra parlava con la voce del nonno.':state.room===0?'Clicca a destra per salire, a sinistra per scendere.':!state.book?'Leggi il registro sul tavolo e prova il sigillo.':!state.plate?'Il codice sul bordo della foto indica fila e colonna.':!state.crank?'Controlla il banco degli attrezzi.':!state.plan?'Copia il disegno sopra il banco.':!state.drive?'Alla trasmissione porta il perno centrale alla stessa altezza degli altri due.':!state.balanced?'Servono due chili sul corto e uno sul lungo.':!state.sync?'Leggi lo schema e imposta i quattro rinvii nello stesso ordine.':!state.open?'La chiave del sindaco apre anche la botola.':!state.seen?'Usa la lastra nel cannocchiale. Spostala finché i tetti combaciano.':'Tira la corda.'
 menu(ben,state.end?'Tredici rintocchi. E la voce di nonno.':state.plate?'Il nonno ha firmato la lastra.':'Cerco il negativo 7B di Ada.',[
 ...(state.plan?[['Rileggi lo schema',blueprint]]:[]),['Chiedi un indizio',()=>talk(hint)],['Torna in piazza',exit],bye])
}
let lastStep=-1
function frame(dt){
 if(modal||!wheel.hidden||showTargets)dt=0
 if(state.room===0){
   if(!$('#opts').hidden||!$('#deck').hidden)dt=0
   if(dt&&dest!==q){
     descending=dest<q
     const old=q
     vel=min(vel+dt*21,descending?4.15:4.48)
     q+=Math.sign(dest-q)*min(Math.abs(dest-q),vel*dt)
     if(floor(q/2)!==floor(old/2))cue(115)
   }
   head=flight(t,q/2,descending)
   items=rampObjects()
   g.save();g.setTransform(canvas.width/vw,0,0,canvas.height/724,0,0);Luce.scenery();g.restore()
   $('#climb span').textContent='Piazza  ·  Archivio'
   if(q===dest&&pending>=0){
     const n=pending;pending=-1;vel=0
     if(n===0){state.step=0;save()}
     machine(n);return
   }
 }else if(stairs()){
 let was=q,d=dest-q
 if(Math.abs(d)>.0001&&dt){
 descending=d<0;vel=min(vel+dt*13,3.8,Math.sqrt(Math.abs(d)*22));q+=Math.sign(d)*min(Math.abs(d),vel*dt)
 if(floor(q)!==lastStep){lastStep=floor(q);cue(115)}
 }
 if(Math.abs(dest-q)<.0001){
 q=dest;vel=0
 if(state.step!==q){state.step=q;save()}
 if(pending>=0){let a=pending;pending=-1;machine(a);if(!stairs())return}
 }
 render(q+.5,vel/3.8,t,descending)
 items=toolsAt
 g.save();g.setTransform(canvas.width/vw,0,0,canvas.height/724,0,0);Luce.scenery();g.restore()
 if(q!==was)lastLayout=''
 $('#climb span').textContent=state.room?'Scala II  ·  '+Math.round(q)+' / 32':'Scala I  ·  '+Math.round(q)+' / 32'
 }else{
 if(!onLadder())animate(dt);if(stairs())return
 const u=x*143
 scrollXbar+=(clamp(u-vw*.47,0,catWidth-vw)-scrollXbar)*(1-Math.exp(-dt*6))
 g.save();g.scale(canvas.width/vw,canvas.height/724);g.translate(-scrollXbar,0)
 if(state.room===1)drawArchive();else g.drawImage(rooms[state.room],0,0,catWidth,724)
 if($('#ambient').checked){
 for(let j=0;j<68;j++){g.fillStyle='rgba(255,244,198,'+(.35+.25*sin(j+t*2))+')';g.fillRect((j*71+11*t)%catWidth,145+j*61%481+9*sin(j+t),2,2)}
 if(state.room===1)for(let a of [211,516,1483])glow(a*archiveScale,archiveTop+archiveScale*(a===516?364:147),95+sin(t*12)*4,'#ffb63458')
 }
 if(rings&&t>=nextRing){
 chime();rings--;nextRing=t+(rings===1?2.1:.84)
 if(rings===1)say(ben,"Dodici.",1.8);if(!rings)ending()
 }
 Luce.scenery()
 const floorY=state.room===3?527:archiveFloor, size=state.room===1?archiveBen:.83
 if(onLadder())ladderFrame()
 else{
 shadow(u+25,floorY,85,7,.54);shadow(u,floorY,42,6,.72)
 g.save();g.translate(u,floorY);g.scale(size,size);drawBen(0,0);g.restore()
 }
 if(rings||state.room===3&&state.end){
 let dim=rings?(13-rings)*.042:.34
 fill('rgba(17,9,40,'+dim+')',0,0,catWidth,724)
 if(rings)glow(580,335,390,'rgba(255,180,73,'+clamp((nextRing-t-.45)*.55)+')')
 if(state.end&&!onLadder()){g.save();g.translate(223+(u-435)*.22,407-(u-435)*.18);g.transform(-.53,.39,0,.81,0,0);g.globalAlpha=.58;g.filter='brightness(0)';drawBen(0,0);g.restore()}
 }
 g.restore();streetSound()
 }
 tapeTick()
 if(t>talkUntil&&!$('#choices').childElementCount)$('#say').textContent=''
 else if(who&&state.room===0)place($("#say"),...streetPoint(...head))
 else if(who)place($('#say'),...streetPoint(stairs()?vw/2:who===ben?x*143:644,stairs()?314:who===ben?(state.room===3?296:archiveFloor-260*archiveBen-12):185))
 if(!wheel.hidden)positionWheel()
}
async function init(){
 avenue=true;entering=false;$('#closeup').hidden=true
 $('main').classList.add('viale')
 stage.style.backgroundImage='none';$('#tip').hidden=true
 const climb=document.createElement('div');climb.id='climb';climb.innerHTML='<button aria-label="Scendi">←</button><span></span><button aria-label="Sali">→</button>';$('main').append(climb)
 climb.firstChild.onclick=()=>travel(.1);climb.lastChild.onclick=()=>travel(.9)
 $('#noteBook').hidden=false;$('#noteBook').onclick=notebookTower
 $('#photo').onclick=()=>{move(x);talk('7B. Il segno è sul bordo della fotografia.')}
 $('#flyer').onclick=()=>{move(x);talk('La locandina della mostra. Una data, due fori e una quantità imbarazzante di domande.')}
 $('#tape').onclick=()=>{stop();menuTape()}
 inventory()
 await Promise.all([flightImage.decode(),stairReady,ready,rooms[1].decode(),rooms[3].decode()])
 canvas.width=1280;canvas.height=720
 if(atlasReady)paintMap()
 const floorChoice=freeMap?query.get('piano'):null
 if(floorChoice!==null&&/^[0-3]$/.test(floorChoice)){
  state.room=Number(floorChoice)
  enterRoom(state.room,0)
 }else enterRoom(state.room,state.step)
 requestAnimationFrame(tick)
}
init().catch(err=>{console.error(err);$('#tip').hidden=false;$('#tip').textContent='Ricarica la torre.';$('#tip').style.animation='none'})
return {frame,stairs,travel,stop,onLadder,blocked:()=>!!rings||onLadder()}
})():null
