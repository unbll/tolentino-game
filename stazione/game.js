'use strict'
const $=s=>document.querySelector(s),canvas=$('canvas'),stage=$('#stage'),g=canvas.getContext('2d')
const {sin,cos,abs,min,max,PI:pi}=Math,clamp=(v,l=0,h=1)=>max(l,min(v,h))
let seed=138,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const gesti=new Image,passi=new Image
gesti.src='gesti.webp';passi.src='passi.webp'
canvas.width=2508;canvas.height=1412
g.setTransform(1.5,0,0,1412/941,0,0)
g.imageSmoothingQuality='high'
// Source bounds, registration point on the pavement and drawing scale.
const still=[
 [80,0,340,359,206,.708],[476,0,646,357,539,.707],[772,10,1042,358,850,.71],[1150,0,1393,358,1216,.704],
 [151,361,263,724,201,.7],[477,361,605,724,539,.7],[829,361,954,724,896,.7],[1147,361,1358,724,1214,.7],
 [84,737,299,1078,238,.474],[420,737,642,1078,576,.474],[789,737,1004,1078,937,.474],[1122,737,1350,1078,1285,.474]
]
const steps=[
 [85,0,334,380,199,.67],[439,0,642,380,538,.65],[815,0,959,380,882,.676],[1134,0,1361,380,1248,.671],
 [73,387,349,769,207,.667],[450,387,645,769,540,.651],[816,387,957,769,888,.679],[1133,387,1366,769,1244,.67],
 [31,815,331,1015,184,.293],[403,815,699,1015,554,.293],[760,810,1053,1015,907,.293],[1132,805,1412,1015,1272,.293]
]
const ben={stop:0},man={stop:0},lo=6.98,hi=11.02
let x=7.16,target=x,dir=1,turn=null,action=null,t=0,last=0,phase=0,speed=0,entering=true,zoom=0,closer=false,greet=0,talkUntil=0,who,clickTime=-1,awake=-5,spoken=0,arrived=-1,scale=1,panX=0,panY=0
function animate(dt){
 let d=target-x,dist=abs(d),wanted=dist>.0001?Math.sign(d):action&&target===7.50?1:dir
 if(!turn&&wanted!==dir){turn={start:t,from:dir};speed=0}
 if(turn){
  if(t-turn.start>=.31){dir=-turn.from;turn=null;phase=0}
  return
 }
 if(dist>.0001){
  speed=min(speed+dt*9,1.81,Math.sqrt(12*dist))
  let step=min(dist,speed*dt)
  phase+=step*143/236
  x+=step*dir
  if(step>=dist){x=target;arrived=t}
 }else{
  speed=0
  if(action){let fn=action;action=null;fn()}
 }
}
function sprite(sheet,i,u,v,side=1){
 let [l,top,r,b,p,k]=(sheet===gesti?still:steps)[i]
 g.save();g.translate(u,v);g.scale(side,1)
 g.drawImage(sheet,l,top,r-l,b-top,(l-p)*k,(top-b)*k,(r-l)*k,(b-top)*k)
 g.restore()
}
function shadow(u,v,w,h,opacity,angle=0){
 g.save();g.translate(u,v);g.rotate(angle);g.scale(w,h)
 let fog=g.createRadialGradient(0,0,0,0,0,1)
 fog.addColorStop(0,'rgba(39,18,37,'+opacity+')');fog.addColorStop(.58,'rgba(44,23,48,'+opacity*.68+')');fog.addColorStop(1,'rgba(53,26,43,0)')
 g.fillStyle=fog;g.fillRect(-1,-1,2,2);g.restore()
}
function lip(x,y,side,age,k=1){
 const a=abs(sin(age*10.1))*abs(cos(age*4.2))
 if(a<.29)return
 g.save();g.translate(x,y);g.scale(k*side,k);g.fillStyle="#511e23";g.beginPath();g.ellipse(0,0,3.8,1+2.1*a,.18,0,pi*2);g.fill();g.restore()
}
function actors(){
 g.clearRect(700,465,972,476)
 let u=x*143,y=785,age=t-spoken
 shadow(1239,718,82,16,.68);shadow(1267,731,54,10,.64)
 shadow(1265,668,46,9,.54)
 let reaction=0
 if(who===man&&man.stop>t){
  if($('#say').textContent.startsWith('Ho chiesto')||$('#say').textContent.includes('navigatore'))reaction=age<.67?1:2
  else if(got&&!$("#say").textContent.startsWith("Tu de"))reaction=age<.37?2:3
  else reaction=age<.13?0:2
 }
 sprite(gesti,8+reaction,1250,723)
 if(reaction===2||reaction===3)lip(reaction===2?1232:1230,600,-1,age,.68)
 let da=t-awake
 let dogPose=da<.18?1:da<.4?2:da<2.1?3:da<2.5?2:da<3.2||t%10>9?1:0
 sprite(passi,8+dogPose,1264,734)
 if(t-clickTime<.55&&abs(target-x)>.12){
  g.strokeStyle='rgba(255,244,197,'+max(0,1-(t-clickTime)*2)+')';g.lineWidth=2;g.beginPath();g.ellipse(target*143,y,12+16*(t-clickTime),4,0,0,pi*2);g.stroke()
 }
 shadow(u-62,y-6,99,8,.35,.056);shadow(u,y,56,6,.49)
 let i=5,side=dir,sheet=gesti
 if(turn){
  const progress=(t-turn.start)/.31
  i=progress<.15||progress>.85?4:progress<.36||progress>.64?5:6
  side=progress<.5?turn.from:-turn.from
 }else if(speed>0){
  sheet=passi;i=Math.floor(phase*8)%8
  if(i===7&&phase%1<.915)i=6
 }else if(entering)i=t<.8?0:t%8<6?1:5
 else if(greet>t)i=4-(greet-t)<.40?1:greet-t>2.65?2:3
 else if(who===ben&&ben.stop>t)i=age<.19||age%1.42>1.17?5:7
 else if(t-arrived<.14||t%6>4.95)i=4
 sprite(sheet,i,u,y,side)
 if(sheet===gesti&&i===7&&ben.stop>t)lip(u+side*22.4,y-210,side,age)
}
function camera(dt){
 zoom+=((closer?1:0)-zoom)*(1-Math.exp(-dt*5))
 scale=1+.68*zoom
 // Optional detail is a common crop of every layer. No orbit or change of lens.
 panX=(1-scale)*.79;panY=(1-scale)*.86
 stage.style.transform='translate('+100*panX+'%,'+100*panY+'%) scale('+scale+')'
}
function screenPoint(u,v){return [(panX+u*scale)*canvas.clientWidth,(panY+v*scale)*canvas.clientHeight]}
function place(el,a,b){let w=el.offsetWidth/2+6;el.style.left=clamp(a,w,canvas.clientWidth-w)+'px';el.style.top=max(el.offsetHeight+6,b)+'px'}
function say(h,str,dur=4){spoken=t;if(who&&who!==h)who.stop=t;who=h;h.stop=t+min(dur,.55+str.length*.065);talkUntil=t+dur;$('#say').textContent=str;$('#say').style.color=h===ben?'#ffdc90':'#fff9e2'}
function choices(arr=[]){$('#choices').replaceChildren();for(let [n,fn] of arr){let b=document.createElement('button');b.textContent=n;b.onclick=()=>{choices();fn()};$('#choices').append(b)}}
let got=false
function converse(){
 say(man,'Tu de chi si’ fio?',12)
 choices([['Sono canadese.',()=>say(man,'Ho chiesto de chi si’ fio. Mica dove t’hanno parcheggiato.')],['Vittorio Detto era mio nonno.',()=>say(man,'E allora perché parli come il navigatore?')],['Mostra la foto',photo]])
}
function photo(){awake=t;greet=t+4;got=true;say(man,'Quella è la vetrina del Chinatown. Guarda dietro.',6);choices([['Gira la foto',()=>{greet=0;say(ben,'«Dove tutti parlano e nessuno ascolta.»',5);choices([['Guarda il riflesso',()=>say(man,'Dietro a lei, dentro la foto. Per carità, famme guidà a me.')]])}]])}
const items=[
 {v:[1247,625,61,73],n:'Parla con il pensionato',x:7.50,fn:converse},
 {v:[1262,715,51,25],n:'Osserva il cane',x:8.03,fn:()=>{awake=t;say(ben,'Dormendo corre più di me da sveglio.')}},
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
function move(q,fn){entering=false;target=clamp(q,lo,hi);action=fn;clickTime=t;bagOpen(false);$('#hover').textContent='';choices();talkUntil=0;greet=0;if(who)who.stop=0}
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
$('#photo').onclick=()=>move(7.50,photo)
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

function tick(ms){
 let dt=last?min(.065,(ms-last)/1000):0;last=ms;t+=dt
 camera(dt);animate(dt);actors()
 if(t>talkUntil)$('#say').textContent=''
 else if(who){let [a,b]=who===ben?screenPoint(x*143/1672,514/941):screenPoint(1248/1672,546/941);place($('#say'),a,b)}
 air(t);requestAnimationFrame(tick)
}
const ready=Promise.all([gesti.decode(),passi.decode()]).then(()=>requestAnimationFrame(tick)).catch(()=>{
 $('#tip').textContent='Immagini non caricate. Ricarica la stazione.';$('#tip').style.animation='none'
})
