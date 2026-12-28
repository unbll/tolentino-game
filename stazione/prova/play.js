'use strict'
const $=s=>document.querySelector(s),canvas=$('canvas'),stage=$('#stage'),g=canvas.getContext('2d')
const {sin,cos,abs,min,max,PI:pi}=Math,clamp=(v,l=0,h=1)=>max(l,min(v,h))
let seed=138,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const gesti=new Image,passi=new Image
gesti.src='../gesti.webp';passi.src='../passi.webp'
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
const ben={stop:0},man={stop:0},lo=6.98,hi=8.95
let x=7.16,target=x,dir=1,turn=null,action=null,t=0,last=0,phase=0,speed=0,entering=true,zoom=0,closer=false,greet=0,talkUntil=0,who,clickTime=-1,awake=-5,spoken=0,arrived=-1,scale=1,panX=0,panY=0
// Passage targets extend past the foreground jambs. Only door actions use them.
const threshold=1353,leftJamb=92,rightJamb=1584
let crossing=false, avenue=false
function cross(fn){
 if(crossing||tower&&Tower.blocked())return

 move(x)
 target=(!hall?threshold+85:leftJamb-125)/143
 crossing=true;clickTime=-1
 action=()=>{
  crossing=false

  fn()
 }
}
function animate(dt){
 let d=target-x,dist=abs(d),wanted=dist>.0001?Math.sign(d):action&&target===7.50?1:dir
 if(!turn&&wanted!==dir){turn={start:t,from:dir};speed=0}
 if(turn){
  if(t-turn.start>=.31){dir=-turn.from;turn=null;phase=0}
  return
 }
 if(dist>.0001){
  speed=min(speed+dt*10,hall?2.85:avenue?2.04:1.81,crossing?4:Math.sqrt(12*dist))
  let step=min(dist,speed*dt)
  phase+=step*143/(hall?366:avenue?250:236)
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
 if(i>=8)Luce.actor(sheet===gesti?'Pensionato':'Cane',sheet,l,top,r-l,b-top,(l-p)*k,(top-b)*k,(r-l)*k,(b-top)*k)
 else g.drawImage(sheet,l,top,r-l,b-top,(l-p)*k,(top-b)*k,(r-l)*k,(b-top)*k)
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
 g.clearRect(0,0,1672,941)
 let u=x*143,y=hall?785:785-23*clamp((u-1190)/150),age=t-spoken
 if(hall)departureBoards()
 Luce.scenery()
 if(!hall){
 shadow(1239,718,82,16,.68)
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
 shadow(1237,752,55,10,.64)
 shadow(1236,753,41,4,.86)
 sprite(passi,8+dogPose,1236,754+[0,1,1,2][dogPose])
 }
 if(!crossing&&t-clickTime<.55&&abs(target-x)>.12){
  g.strokeStyle='rgba(255,244,197,'+max(0,1-(t-clickTime)*2)+')';g.lineWidth=2;g.beginPath();g.ellipse(target*143,y,12+16*(t-clickTime),4,0,0,pi*2);g.stroke()
 }
 g.save()
 g.beginPath()
 if(hall)g.rect(leftJamb,0,rightJamb-leftJamb,941)
 else g.rect(0,0,threshold,941)
 g.clip()
 if(hall){g.translate(u,y);g.scale(1.55,1.55);g.translate(-u,-y)}
 shadow(u-62,y-6,99,8,.35,.056);shadow(u,y,56,6,.49)
 drawBen(u,y)
 g.restore()
}
function drawBen(u,y){
 let age=t-spoken,i=5,side=dir,sheet=gesti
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
let nextLine=null
function say(h,str,dur=4){
 if(showTargets)setTargets(false)
 spoken=t
 if(who)who.stop=t
 who=h
 h.stop=t+min(dur,.55+str.length*.065)
 talkUntil=t+dur
 const el=$('#say')
 el.textContent=str
 el.style.color=h===ben?'#ffdc7a':'#fff6dc'
 el.getAnimations().forEach(a=>a.cancel())
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  el.animate([{opacity:.25,translate:'0 .22em'},{opacity:1,translate:'0 0'}],{duration:140})
}
function choices(arr=[]){
 const box=$('#choices')
 box.replaceChildren()
 arr.forEach(([n,fn,action],i)=>{
  let b=document.createElement('button')
  b.dataset.key=i+1
  if(action)b.dataset.action=''
  b.textContent=n
  b.onclick=()=>{choices();nextLine=null;fn()}
  box.append(b)
 })
}
function advance(){
 const fn=nextLine
 nextLine=null
 if(fn)fn()
}
function answer(line,reply,again){
 say(ben,line,clamp(.65+line.length*.046,1.55,3.8))
 nextLine=()=>{say(man,reply,6);again?.()}
}
let got=false
function converse(){
 say(man,'Tu de chi si’ fio?',12)
 replies()
}
function replies(used=''){
 let a='Sono canadese.',b='Vittorio Detto era mio nonno.'
 choices([
  [a,()=>answer(a,'T’ho chiesto de chi si’ fio. Mica dove t’hanno parcheggiato.',()=>replies(a))],
  [b,()=>answer(b,'Vittorio! Mi deve ancora un caffè. Tu quanto ti fermi?',()=>replies(b))],
  ['Mostra la foto di Ada',photo,true]
 ].filter(([n])=>n!==used))
}
function photo(){
 awake=t;greet=t+4;got=true
 say(ben,'Mia zia Ada, nel ’94. Riconosce il posto?',3)
 nextLine=()=>{
  say(man,'Quello è il Chinatown, in viale Benadduci. La porta si incastra ancora.',7)
  const fresh=!evidence.bar
  evidence.bar=true;saveStation()
  if(fresh&&!evidence.cartina)stationAlert('Indirizzo scoperto','Viale Benadduci · Chinatown')
  choices([['Gira la foto',()=>{
   evidence.verso72=true;saveStation()
   greet=0
   say(ben,'«Dove tutti parlano e nessuno ascolta.» La scrittura di nonno.',5)
   choices([['Il Consiglio comunale?',()=>answer('Il Consiglio comunale?','No, lì ogni tanto uno prende appunti.',reflection)],['Osserva il vetro',inspect,true]])
  },true],['Riponi la foto',()=>{greet=0;talkUntil=0}]])
 }
}
function reflection(){choices([['Guarda il riflesso',inspect,true]])}
function inspect(){evidence.vetro72=true;saveStation();say(ben,'Un’insegna al contrario. Ecco perché nonno leggeva le foto allo specchio.',6)}
const platform=[
 {v:[1247,625,61,73],n:'Pensionato',x:7.50,fn:converse},
 {v:[1236,731,54,30],n:'Cane',x:8.03,fn:()=>{awake=t;say(ben,'Dormendo corre più di me da sveglio.')}},
 {v:[1046,344,172,49],n:'Cartello',x:7.29,fn:()=>say(ben,'Tolentino. Bene. Per ora coincide tutto col biglietto.')}
]
let hall=false
const passage=new Image
passage.src='attesa.webp'
const doorway={v:[1340,574,34,205],n:'Sala d’attesa',x:9.27,fn:()=>changeSide(true),direct:true}
platform.push(doorway)
const hallItems=[
 {v:[153,484,150,355],n:'Torna ai binari',x:.98,fn:()=>changeSide(false),direct:true},
 {v:[1519,484,150,355],n:'Uscita',x:8.95,fn:depart,exitHall:true},
 {v:[839,354,56,56],n:'Orologio',x:5,fn:()=>say(ben,'Le quattro e dieci. In Canada è ancora stamattina. Ho tempo per sbagliare due volte.')},
 {v:[839,519,48,57],n:'Convalidatrice',x:5.1,fn:()=>say(ben,'Il biglietto è valido. Per il cognome devo ancora chiedere in giro.')},
 {v:[1080,519,197,164],n:'Info point',x:5.54,fn:browseRack,actions:[['see','Osserva',()=>browseRack(true)],['picture','Sfoglia',browseRack]]},
 {v:[611,434,125,70],n:'Treni',x:5.48,fn:()=>say(ben,'Il treno ha cinque minuti di ritardo. Lo schermo è in perfetto orario.',5)},
 {v:[418,456,48,62],n:'Autobus',x:4.08,fn:()=>chat([[ben,'Ho chiesto a Google a che ora passa il pullman.'],[ben,'Mi ha dato le indicazioni per arrivare a questo foglietto.']])},
 ...[598].map(u=>({v:[u,613,180,69],n:'Sedili',x:u/143,fn:()=>say(ben,'Otto ore seduto. Se mi piego ancora, mi imbarcano come bagaglio a mano.')}))
]
function changeSide(on){
 hall=on;items=hall?hallItems:platform
 bagOpen(false);choices();talkUntil=0;nextLine=null;greet=0;entering=false
 action=null;turn=null;speed=phase=0;x=(on?leftJamb-115:threshold+75)/143;target=on?2.16:8.42;dir=on?1:-1;zoom=0;closer=false
 $('#closeup').hidden=on;$('#closeup').classList.remove('on');$('#closeup').setAttribute('aria-pressed','false');$('#closeup').title=$('#closeup').ariaLabel='Dettaglio'
 stage.style.backgroundImage=on?'url(attesa.webp)':''
 ctx.clearRect(0,0,1672,941);g.clearRect(0,0,1672,941)
 stage.animate([{opacity:.15},{opacity:1}],{duration:270})
 camera(0)

}
function depart(){
 if(!freeMap&&!evidence.cartina)return say(ben,evidence.bar?'Viale Benadduci. Perfetto. Se solo le strade avessero un indice.':'Mi serve una cartina. Ho già fatto ottomila chilometri a intuito.',5)
 mapOpen(true)
}
function enter(){cross(doorway.fn)}

let items=platform
let recording=null
const slot=new URLSearchParams(location.search).get('prova'),trial=['27','36','40','42'].includes(slot)
const query=new URLSearchParams(location.search)
const mode=['storia','test'].includes(query.get('modo'))?query.get('modo'):''
const freeMap=mode==='test'
const slotSuffix=mode?'.'+mode:trial?'.prova'+slot:'',carry=mode?'&modo='+mode:trial?'&prova='+slot:''
const landing='ben.banchina.22'+slotSuffix,chapterKey='ben.forestiero.12a'+slotSuffix
let evidence={}
try{evidence=JSON.parse(localStorage.getItem(landing))||{}}catch{}
// Preserve earned progress in pre-27 saves without generating new discoveries.
if(!evidence.revision){
 if(evidence.poster&&evidence.spot)evidence.sites=true
 if(evidence.spot||evidence.tuned)Object.assign(evidence,{time:true,fast:true})
 if(evidence.tuned||evidence.spot)Object.assign(evidence,{archive:true,glass:true,broadcast:true,match:true})
 else {delete evidence.time;delete evidence.fast}
 evidence.revision=27
}
// Migrate established journeys once. The pensionato alone supplies only an address.
if(evidence.cartina===undefined){
 evidence.cartina=!!(evidence.sites||evidence.negative||evidence.tower||evidence.bar&&['paper','glass','archive','leaf','spot','match','broadcast','tuned','time','poster'].some(k=>evidence[k]))
 if(evidence.cartina)evidence.bar=true
}
const canTravel=()=>freeMap||!!(evidence.cartina&&evidence.bar)
function saveStation(){
 $('#mapKey').hidden=!(freeMap||evidence.cartina)
 updateSites()
 try{localStorage.setItem(landing,JSON.stringify(evidence))}catch{}
 $('#flyer').hidden=!evidence.poster
 $('#tape').dataset.label=evidence.spot?'Spot delle autolinee':'Registratore'
 $('#tape').classList.toggle('saved',!!evidence.spot)
}
const rightWay=()=>freeMap||canTravel()&&evidence.sites&&evidence.poster&&evidence.spot
const cathedral=!!rightWay()&&new URLSearchParams(location.search).get('luogo')==='catervo'
const piazza=!!rightWay()&&new URLSearchParams(location.search).get('luogo')==='piazza'
const tower=!!((freeMap||evidence.negative&&evidence.keyTower&&rightWay())&&new URLSearchParams(location.search).get('luogo')==='torre')
const cloister=(freeMap||canTravel()&&!!evidence.tower?.end)&&new URLSearchParams(location.search).get('luogo')==='nicola'
const bridgeKnown=()=>freeMap||canTravel()&&!!evidence.chiostro?.bridgeClue
const bridge=bridgeKnown()&&query.get('luogo')==='ponte'
function pocketNote(){
 bagOpen(false)
 say(ben,'Mostra della radio. Catalogo a San Catervo e pianta in Piazza della Libertà.',6);evidence.sites=true;saveStation()
}
function clink(){
 if(!soundOn||!ac)return
 for(let delay of [0,.24])for(let f of [1920,3110,4470]){
  let osc=ac.createOscillator(),v=ac.createGain(),now=ac.currentTime+delay
  osc.frequency.value=f*(delay?1.08:1);v.gain.setValueAtTime(.034*(1920/f),now);v.gain.exponentialRampToValueAtTime(.0001,now+.36)
  osc.connect(v).connect(ac.destination);osc.start(now);osc.stop(now+.38)
 }
}
function startTape(replay){
 bagOpen(false);choices();talkUntil=0;nextLine=null;action=null;$('#say').textContent=''
 recording={at:t,heard:false,replay};$('#deck').hidden=false
 $('#deckHead').textContent=replay?'▶  COPIA DI BEN':'●  REC   /   AUTOLINEE'
 $('#wave').innerHTML=Array.from({length:63},(_,i)=>'<i style="height:'+(i===29||i===32?100:i>24&&i<38?5:12+Math.abs(sin(i*1.9))*46)+'%"></i>').join('')
 tapeTick()
}
function tapeTick(){
 if(!recording)return
 let elapsed=t-recording.at
 $('#needle').style.left=min(100,elapsed/6*100)+'%'
 $('#quote').textContent=elapsed<2.66?'«Non mi venire a cercare.»':elapsed<3.65?'[ due colpi di porcellana ]':'«C’è la corriera fin sotto casa.»'
 if(elapsed>=2.76&&!recording.heard){recording.heard=true;clink()}
 if(elapsed<6)return
 let replay=recording.replay;recording=null
 endTape();if(avenue&&!replay)cutTape()
}
function endTape(){recording=null;$('#deck').hidden=true;choices()}
// Test travel bypasses location gates only. Clues and inventory still belong to the player.
function testRoutes(i,n){
 const info=$('#info')
 info.hidden=false
 info.replaceChildren()
 const heading=document.createElement('b')
 heading.textContent=n
 info.append(heading)
 const jump=(title,dest)=>{
  const button=document.createElement('button')
  button.textContent=title
  button.onclick=()=>location.href='./?modo=test&luogo='+dest
  info.append(button)
 }
 if(i===0){jump('Banchina','binari');jump('Sala d’attesa','attesa')}
 if(i===3){
  jump('Piazza','piazza')
  ;['Prima scala','Archivio','Scala dei quadranti','Cella campanaria'].forEach((title,k)=>jump(title,'torre&piano='+k))
 }
}
function route(i,n,desc){
 if(i>=5&&visibleSite(i)){
  const view=['ponte','maria','lago','rancia'][i-5]
  if(bridge){mapOpen(false);Ponte.travel(view)}
  else location.href='./?v=67&luogo=ponte&vista='+view+carry
  return
 }
 if(freeMap&&(i===0||i===3)){testRoutes(i,n);return}
 if(!canTravel())return
 if(avenue&&i===0){location.href='./?v=69&luogo=stazione'+carry;return}
 if(!i||!tower&&!(piazza&&evidence.keyTower)&&avenue&&i===(bridge?(({4:6,5:7,6:8})[evidence.ponte?.room]||5):cloister?4:piazza?3:cathedral?2:1)){mapOpen(false);return}
 if(!visibleSite(i))return
 let info=$('#info');info.hidden=false
 info.innerHTML='<b>'+n+'</b><br>'+desc
 let go=document.createElement('button')
 go.textContent=i===5?'Vai al Ponte del Diavolo →':i===4?'Vai a San Nicola →':i===1?'Vai in viale Benadduci →':i===2?'Vai a San Catervo →':'Vai in Piazza della Libertà →'
 go.onclick=()=>{
  if(i===5){location.href='./?v=61&luogo=ponte'+carry;return}
  if(i===4){location.href='./?v=61&luogo=nicola'+carry;return}
  if(i===2){location.href='./?v=61&luogo=catervo'+carry;return}
  if(i===1){location.href='./?v=61&luogo=viale'+carry;return}
  if(i===3)location.href='./?v=61&luogo=piazza'+carry
 }
 info.append(go)
 if(i===3&&evidence.keyTower&&!tower){
  const climb=document.createElement('button');climb.textContent='Entra nella torre →'
  climb.onclick=()=>location.href='./?v=61&luogo=torre'+carry
  info.append(climb)
 }
}
$('#flyer').onclick=()=>{move(x,pocketNote)}
$('#stop').onclick=endTape

function hit(px,py){
 if(avenue)return streetHit(px,py)
 const U=(px/canvas.clientWidth-panX)/scale*1672,V=(py/canvas.clientHeight-panY)/scale*941
 if(!hall&&U>=1304&&U<=1408&&V>=312&&V<=792)return doorway
 if(hall&&V>=141&&V<=836){if(U<334)return hallItems[0];if(U>1340)return hallItems[1]}
 let best,score=1
 for(const it of items){
 let [u,v,w,h]=it.v,[a,b]=screenPoint(u/1672,v/941),unit=canvas.clientWidth*scale/1672
 let val=Math.hypot((px-a)/max(15,unit*w),(py-b)/max(14,unit*h))
 if(val<score){score=val;best=it}
 }return best||Luce.edgeHit(U,V)
}
function coords(e){let r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
canvas.onpointermove=Luce.track
canvas.onpointerleave=Luce.clear
window.addEventListener('blur',Luce.clear)
canvas.addEventListener('pointerdown',Luce.clear,true)
function move(q,fn){
 if(crossing)return
 if(piazza&&q>parkingLimit){q=parkingLimit;fn=blockedStreet}
 if(piazza&&q<siteLimit){q=siteLimit;fn=()=>say(ben,"Lavori in corso. Per passare devo aspettare il prossimo mandato.")}
 if(!$("#deck").hidden)endTape();nextLine=null;entering=false;target=tower&&evidence.tower.room===3?clamp(q,435/143,883/143):avenue?clamp(q,128/143,(tower||cathedral||piazza||cloister||bridge?catWidth-95:2080)/143):clamp(q,hall?.98:lo,hall?10.65:hi);action=fn;clickTime=t;bagOpen(false);$('#hover').textContent='';choices();talkUntil=0;greet=0;if(who)who.stop=0}
canvas.onpointerdown=e=>{
 if(crossing||tower&&Tower.blocked())return
 const [a,b]=coords(e),it=hit(a,b)
 if(!$('#deck').hidden){endTape();return}
 if(nextLine){advance();return}
 if(showTargets)setTargets(false)
 if(it){selectTarget(it);return}
 if(!wheel.hidden||!$('#opts').hidden||$('#pouch').classList.contains('open')){bagOpen(false);return}
 if(tower&&Tower.stairs()){Tower.travel(a/canvas.clientWidth);return}
 if(avenue){move(streetX(a)/143);return}
 const u=(a/canvas.clientWidth-panX)/scale
 if(!hall&&u*1672>hi*143){enter();return}
 move(u*1672/143)
 if(!hall&&u<.5&&x===lo) say(ben,'Ho appena fatto otto ore di volo. Fammi almeno uscire dalla stazione.',3)
}
$('#closeup').onclick=()=>{closer=!closer;$('#closeup').classList.toggle('on',closer);$('#closeup').setAttribute('aria-pressed',closer);$('#closeup').ariaLabel=$('#closeup').title=closer?'Campo largo':'Dettaglio';$('#tip').hidden=true}
$('#fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
let soundOn=true,ac
function cue(freq=610){
 if(!soundOn||!window.AudioContext)return
 ac??=new AudioContext()
 if(ac.state==='suspended')ac.resume()
 let s=ac.createOscillator(),v=ac.createGain(),now=ac.currentTime
 s.frequency.value=freq;s.frequency.exponentialRampToValueAtTime(freq*.72,now+.06)
 v.gain.setValueAtTime(.034,now);v.gain.exponentialRampToValueAtTime(.0001,now+.08)
 s.connect(v).connect(ac.destination);s.start();s.stop(now+.085)
}
// Shared by all radial menus. Keep the action callback and its routing independent of the drawing.
const verbIcons={
 Prendi:'take',Apri:'open',Entra:'enter',Esci:'exit',Uscita:'exit',Sali:'up',Scendi:'down',
 Guarda:'see',Osserva:'zoom',Leggi:'read','Leggi avviso':'read',Sfoglia:'read',Giornale:'read',
 Copia:'copy',Ascolta:'listen',Suona:'bell',Tira:'pull',Usa:'use',Tocca:'touch',
 Siediti:'seat',Riposa:'seat',Annusa:'smell','Fotografa la panchina':'camera',Solleva:'lift',
 'Premi il sigillo':'stamp',Commenta:'speak','Chiedi a Remo':'ask',Chiama:'volume'
}
const icons={
 take:'M9 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v6q0 8-7 8-4 0-7-4l-4-6q1-3 4 0l2 2Z',
 open:'M3 12h18v9H3zM3 12 1.8 8 18 2l1.5 4-16 6M10 15h4',
 enter:'M10 3h11v18H10M2 12h13l-5-5m5 5-5 5',
 up:'M2 21h7v-6h6V9h7M3 12l9-9M5 3h7v7',
 down:'M2 3h7v6h6v6h7M12 21l-9-9m0 9h9v-9',
 read:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
 copy:'M9 8h12v14H9zM15 5V2H3v14h3',
 listen:'M5 9a7 7 0 1 1 12 5q-2 2-2 4a4 4 0 0 1-8 0M9 9a3 3 0 1 1 5 2l-3 3',
 bell:'M3 17q3-3 3-8a6 6 0 0 1 12 0q0 5 3 8ZM10 21h4M12 1v2',
 pull:'M6 3v16m-4-4 4 5 4-5M17 2v12q-7 8 0 8t0-8',
 use:'M14 5a6 6 0 0 0-1 6L3 19l3 3 9-10a6 6 0 0 0 7-7l-4 4-3-3 4-4q-3-1-5 3Z',
 touch:'M9 13V5a2 2 0 0 1 4 0v5l7 2v5l-2 5h-8l-6-8q0-3 5 0M4 5l-2-2m16 2 2-2',
 seat:'M4 14V5h16v9M2 14h20v4H2ZM5 18v4m14-4v4M8 6v7m8-7v7',
 smell:'M4 19q5-2 1-6T6 4m5 16q5-2 1-7t1-10m5 16q5-2 1-6t1-9',
 camera:'M2 7h5l2-4h6l2 4h5v14H2ZM16 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 lift:'M12 17V3L5 10m7-7 7 7M3 21h18',
 stamp:'M4 17v-4h6L8 6a4 4 0 1 1 8 0l-2 7h6v4ZM4 21h16',
 ask:'M3 20V6q0-3 3-3h12q3 0 3 3v9q0 3-3 3H8l-5 3ZM10 8a2 2 0 1 1 3 2l-1 1m0 3h.1',

 exit:'M12 3H3v18h9M8 12h14l-5-5m5 5-5 5',record:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 speak:'M4 17 2 22l8-3h3a9 8 0 1 0-3-16 9 8 0 0 0-6 14ZM8 11h.2m3.7 0h.2m3.7 0h.2',
 see:'M1 12Q12 -3 23 12 12 27 1 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 picture:'M3 4h18v16H3ZM3 17l6-6 4 4 3-3 5 5M16 8h.4',
 volume:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3Zm13 0 6 6m-6 0 6-6',
 zoom:'M16 16l6 6M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M6 10h8m-4-4v8',
 fs:'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',
 options:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zm6 6h4v4h-4zm-4 6h4v4H9z',
 heart:'M12 21 3 12Q-2 2 8 3l4 4 4-4Q26 2 21 12Z',
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zm7-3v17m6-14v17'
}
const glyph=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>'
for(const [id,n] of Object.entries({closeup:'zoom',options:'options',fs:'fs'}))$('#'+id).innerHTML=glyph(n)
function soundIcon(){
 $('#sound').innerHTML=glyph(soundOn?'volume':'mute')
 $('#sound').title=$('#sound').ariaLabel=soundOn?'Disattiva suoni':'Attiva suoni'
}
soundIcon()
$('#sound').onclick=()=>{soundOn=!soundOn;if(avenue&&drone&&!soundOn)drone.disconnect();soundIcon()}
$('#options').onclick=()=>{if(showTargets)setTargets(false);$('#wheel').hidden=true;$('#opts').hidden=!$('#opts').hidden}
$('#large').onchange=e=>$('main').classList.toggle('larger',e.target.checked)
$('#ambient').onchange=()=>ctx.clearRect(0,0,1672,941)
document.addEventListener('click',e=>{if(crossing&&e.target.closest('button'))e.stopPropagation()},true)
document.addEventListener('click',e=>{if(e.target.closest('button'))cue()})
function bagOpen(on){
 if(showTargets)setTargets(false)
 if(on&&!$("#deck").hidden)endTape()
 $('#wheel').hidden=$('#opts').hidden=true
 $('#pouch').classList.toggle('open',on)
 $('#bag').setAttribute('aria-expanded',on)
 $('#choices').hidden=on
}
function mapOpen(on){
 if(on&&(!freeMap&&!evidence.cartina||crossing||$('#rack')?.open))return
 if(on&&!avenue){move(x);$('#say').textContent=''}
 if(on)hideDiscovery();if(tower&&on)Tower.stop()
 if(avenue&&on&&drone)drone.disconnect()
 bagOpen(false);$('#world').hidden=!on;$('#info').hidden=true
 $('main').classList.toggle('map',on);$('#mapKey').ariaLabel=$('#mapKey').title=on?'Chiudi mappa':'Mappa'
 $('#hover').textContent=''
 if(on&&!canTravel()){
  $('#info').hidden=false
  $('#info').innerHTML='<b>«Tutte queste case…»</b><br>Nonno conosceva perfino chi abitava al secondo piano. Io non riconosco neanche il posto della foto.'
 }
}
$('#mapKey').onclick=()=>mapOpen($('#world').hidden)
$('#world aside').onclick=()=>mapOpen(false)
$('#bag').onclick=()=>bagOpen(!$('#pouch').classList.contains('open'))
$('#photo').onclick=()=>hall?move(x,()=>say(ben,'Ada sotto una tenda. Nonno aveva il talento di tagliare tutte le insegne.')):move(7.5,photo)
$('#tape').onclick=()=>evidence.spot?startTape(true):move(x,()=>say(ben,'Per ora ho registrato il treno che riparte. Il mio primo addio in stereo.'))
const wheel=$('#wheel'),eye=$('#eye'),labels=$('#targets')
let showTargets=false,lastLayout=''
eye.innerHTML=glyph('see')
eye.onclick=()=>setTargets(!showTargets)
function setTargets(on){
 if(on&&(tower&&Tower.blocked()||!$('#world').hidden||crossing||!$('#deck').hidden||nextLine||($('#finder')&&!$('#finder').hidden)))return
 if(on){bagOpen(false);Luce.clear();hideDiscovery()}
 showTargets=on;$('main').classList.toggle('scanning',on)
 eye.setAttribute('aria-pressed',String(on))
 eye.ariaLabel=on?'Nascondi oggetti e personaggi':'Illumina oggetti e personaggi'
 eye.title=eye.ariaLabel+' (H)'
 $('#hover').textContent=''
 labels.hidden=!on
 lastLayout=''
 if(on)layoutTargets()
}
function selectTarget(item){
 if(item.onApproach){wheel.hidden=true;move(item.x,item.onApproach);return}
 if(item.exitHall){move(item.x,item.fn);return}
 if(item.direct)cross(item.fn)
 else openWheel(item)
}
function layoutTargets(){
 if(!showTargets)return
 const w=canvas.clientWidth,h=canvas.clientHeight
 const key=[w,h,avenue?Math.round(scrollXbar*2):scale.toFixed(3),hall,...items.map(it=>it.n+':'+it.v.join(','))].join('/')
 if(key===lastLayout)return
 lastLayout=key
 if(labels.childElementCount!==items.length||items.some((it,i)=>labels.children[i].textContent!==it.n)){
  labels.replaceChildren()
  for(const [targetIndex,item] of items.entries()){
   const b=document.createElement('button')
   b.textContent=item.n
   b.onclick=()=>{setTargets(false);selectTarget(items[targetIndex])}
   labels.append(b)
  }
 }
 const boxes=[]
 items.forEach((it,i)=>{
  let [u,v,rx,ry]=it.v
  // Anchor the shop window on the free pane, away from the screen and sign.
  if(avenue&&it.n==='Vetrina'){u=838;v=472;ry=34}
  if(avenue&&it.n==='Vicolo'){v=473;ry=42}
  if(it===doorway){u=1410;v=490;ry=40}
  if(it===platform[1]){u=1236;v=718;ry=14}
  if(hall&&(it.direct||it.exitHall))ry=190
  if(hall&&it.n==='Convalidatrice')ry=20
  const project=(x,y)=>avenue?streetPoint(x,y):screenPoint(x/1672,y/941)
  const [a,mid]=project(u,v),bottom=project(u,v+ry)[1]
  const tag=labels.children[i]
  tag.hidden=a<0||a>w||mid>h||bottom<0
  if(tag.hidden)return
  let half=tag.offsetWidth/2,ht=tag.offsetHeight
  let x=clamp(a,half+5,w-half-5),y=clamp(project(u,v-ry)[1]-7,ht+6,h-8)
  for(let tries=0;tries<8;tries++){
   const clash=boxes.find(r=>x-half<r.right+4&&x+half>r.left-4&&y>r.top-7&&y-ht<r.bottom+7)
   if(!clash)break
   y=clash.top-9>=ht+4?clash.top-9:clash.bottom+ht+10
  }
  boxes.push({left:x-half,right:x+half,top:y-ht,bottom:y})
  tag.style.left=x+'px';tag.style.top=y+'px'
  tag.style.setProperty('--pointer',clamp(half+a-x,7,half*2-7)+'px')
 })
}
function openWheel(item){
 if(avenue){target=x;speed=0;action=null;if(tower)Tower.stop()}
 choices();talkUntil=0;if(who)who.stop=t;
 let index=items.indexOf(item)
 if(!wheel.hidden&&wheel.dataset.index==index){wheel.hidden=true;return}
 bagOpen(false);$('#hover').textContent=''
 wheel.replaceChildren();wheel.dataset.index=index
 let list=item.actions??(hall?[['see',item.n,item.fn]]:[
 [['speak','Parla',converse],['see','Guarda',()=>say(ben,'Scommetto che sa già di chi sono figlio.')],['picture','Mostra foto',photo]],
 [['see','Guarda',item.fn],['heart','Saluta',()=>{awake=t;say(ben,'Ciao. Finalmente qualcuno che non mi chiede di chi sono figlio.')}]],
 [['see','Leggi',item.fn],...(evidence.cartina?[['map','Mappa',()=>mapOpen(true)]]:[['heart','Osserva',()=>say(ben,'Dice dove sono. Sul dove andare mantiene un certo riserbo.')]])]
 ][index])
 wheel.classList.toggle('three',list.length===3)
 wheel.setAttribute('aria-label',item.n)
 const title=document.createElement('strong')
 title.textContent=item.n
 wheel.append(title)
 wheel.hidden=false;positionWheel()
 list.forEach(([icon,name,fn],i)=>{
  let b=document.createElement('button'),a=list.length===3?[-90,155,25][i]:[180,0][i]
  b.style.left=(50+50*cos(a*pi/180))+'%';b.style.top=(50+50*sin(a*pi/180))+'%'
  b.ariaLabel=name;b.innerHTML=glyph(verbIcons[name]??icon)
  if($('#names').checked)b.dataset.label=icon==='speak'?'Parla':name
  b.onclick=()=>{wheel.hidden=true;if(icon==='map'||tower&&Tower.stairs())fn();else move(item.x,avenue?()=>faceItem(item,fn):fn)}
  wheel.append(b)
 })
 cue(470)
}
function positionWheel(){
 const j=+wheel.dataset.index,[u,v]=items[j].v,[a,b]=avenue?streetPoint(u,v):screenPoint(u/1672,v/941)
 const d=avenue?max(98,canvas.clientWidth*.137):max(74,canvas.clientWidth*(j===2?.174:j===0?.139:j===3?.24:.099)*scale)
 wheel.classList.toggle('nearRight',a>canvas.clientWidth*.68)
 wheel.style.setProperty('--d',d+'px')
 wheel.style.left=clamp(a,d/2+24,canvas.clientWidth-d/2-24)+'px'
 wheel.style.top=clamp(piazza&&items[j].n==='Torre degli orologi'?canvas.clientHeight*.365:b,d/2+max(58,canvas.clientWidth*.055),canvas.clientHeight-d/2-20)+'px'
}
window.onkeydown=e=>{
 if($("#rack")?.open)return
 if(tower&&Tower.onLadder())return
 if((tower||cathedral||piazza||cloister||bridge)&&$('#finder')?.open)return
 if(tower&&Tower.stairs()&&['ArrowLeft','ArrowRight'].includes(e.key)&&$('#world').hidden&&!nextLine&&$('#opts').hidden){Tower.travel(e.key==='ArrowRight'?.9:.1);return}
 if(avenue&&$('#finder')&&!$('#finder').hidden){if(e.key==='Escape')$('#finder').hidden=true;return}
 if(crossing||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
 if($('#world').hidden&&$('#opts').hidden&&!$('#choices').hidden){
  if(e.code==='Space'&&nextLine){e.preventDefault();advance();return}
  if(/^[1-9]$/.test(e.key))$('#choices').children[Number(e.key)-1]?.click()
 }
 if(e.key.toLowerCase()==='h'){eye.click();return}
 if(e.key==='Escape'){if(!$('#deck').hidden)endTape();mapOpen(false)}
 if(e.key.toLowerCase()==='m')$('#mapKey').click()
 if(e.key.toLowerCase()==='i'&&$('#world').hidden)$('#bag').click()
}
if(!document.fullscreenEnabled)$('#fs').hidden=true
const atlas=new Image;atlas.src='atlante.webp'
const sites=[
 [3542,-355,'Stazione',0,'La banchina dove sono sceso.',1],
 [3237,341,'Viale Benadduci',4,'Il Chinatown, il posto della foto.',1],
 [2924,905,'San Catervo',3,'La cattedrale a est del centro storico.',1],
 [2445,1118,'Piazza della Libertà',1,'La torre e i suoi quattro quadranti.',-1],
 [2677,1273,'San Nicola',2,'Sul nastro Ada dice «Cerca Fra Mario, al pozzo».',1],
 [2755,1960,'Ponte del Diavolo',12,'Il Chienti, sotto le cinque arcate.',1],
 [1880,1440,'Vicolo di Maria de Pio IX',4,'Merce in deposito.',-1],
 [790,1680,'Lago delle Grazie',13,'Fuori città, lungo il Chienti.',1],
 [4600,1360,'Castello della Rancia',14,'La fotografia del registro.',-1]
]
if(freeMap){
 $('#world').classList.add('freeMap')
 $('#world small').textContent='Test · Mappa libera'
 sites[4][4]='Il chiostro di San Nicola.'
}
const visibleSite=i=>i===7?bridgeKnown():i===8?freeMap||!!evidence.ponte?.contract:i===6?freeMap||!!evidence.ponte?.deposito:i===5?bridgeKnown():freeMap||canTravel()&&(i===0||i===1||i===4&&!!evidence.tower?.end||(i===2||i===3)&&!!rightWay())
let known=null,atlasReady=false,hideTimer
function hideDiscovery(){
 clearTimeout(hideTimer)
 $('#discovery').hidden=true
}
function updateSites(){
 const current=sites.map((_,i)=>visibleSite(i))
 const fresh=known?sites.filter((_,i)=>i>0&&current[i]&&!known[i]):[]
 known=current
 if(!fresh.length)return
 if(atlasReady)paintMap()
 if(!$('#world').hidden)return
 const note=$('#discovery')
 clearTimeout(hideTimer)
 $('#discoveryTitle').textContent=fresh.length===1?'Luogo sbloccato':'Luoghi sbloccati'
 $('#discoveryName').textContent=fresh.map(place=>place[2]).join(' · ')
 note.hidden=false
 hideTimer=setTimeout(hideDiscovery,fresh.length===1?4200:5500)
 cue(895)
}
$('#discovery').onclick=()=>{hideDiscovery();if(freeMap||evidence.cartina)mapOpen(true)}
function stationAlert(title,name){
 hideDiscovery()
 $('#discoveryTitle').textContent=title;$('#discoveryName').textContent=name
 $('#discovery').hidden=false;hideTimer=setTimeout(hideDiscovery,4100);cue(730)
}
saveStation()
window.addEventListener('pageshow',e=>{
 if(!e.persisted)return
 try{Object.assign(evidence,JSON.parse(localStorage.getItem(landing))||{})}catch{}
 if(avenue){rideAt=t+4.5;rideStart=-100;last=0}
 hideDiscovery();known=null;saveStation();if(atlasReady)paintMap()
})
const mapY=()=>bridgeKnown()?.14:.16875
const X=v=>(v-300)*.16875,Y=v=>(v+1120)*mapY()
function paintMap(){
 const c=$('#town').getContext('2d')
 let seed=341,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.floor(x),Math.floor(y),w,h)}
 function icon(i,x,y,w){
  if(i===13||i===14){
   c.save();c.translate(Math.round(x),Math.round(y))
   if(i===13){
    for(let j=0;j<5;j++)rect(-30+j%2*4,-17+j*4,56,4,['#376e81','#61b7bb','#a4dfcd','#61b7bb','#376e81'][j])
    for(const a of [-20,18]){rect(a,-29,4,19,'#664328');rect(a-7,-39,18,16,'#24573d');rect(a-4,-44,12,11,'#739b49')}
   }else{
    rect(-32,-26,64,26,'#924624')
    for(let a of [-32,14]){rect(a,-42,18,42,'#ce7639');rect(a+7,-35,4,8,'#462923');for(let j=0;j<3;j++)rect(a+j*7,-47,4,5,'#73361c')}
    rect(-6,-18,12,18,'#462923')
   }
   c.restore();return
  }
  if(i===12){
   c.save();c.translate(Math.round(x),Math.round(y))
   rect(-35,-8,70,7,'#427c91');rect(-33,-21,66,14,'#713c30');rect(-33,-19,66,12,'#da8b50')
   for(let j=-26;j<=26;j+=13){rect(j-5,-11,10,5,'#305269');rect(j-3,-14,6,6,'#305269')}
   rect(-33,-19,66,2,'#ffdea2');rect(-31,-39,18,19,'#713c30');rect(-29,-37,14,16,'#e99e58')
   for(let j=-31;j<-12;j+=7)rect(j,-43,5,5,'#9b5031')
   rect(-25,-30,6,10,'#4e302e');rect(-24,-32,4,4,'#4e302e');c.restore();return
  }
  let j=i%4,top=i<4?0:i<8?397:728
  c.drawImage(atlas,j*362,top,362,i<4?393:i<8?326:358,Math.round(x-w/2),Math.round(y-w),w,w)
 }
 rect(0,0,864,486,'#9fb570')
 for(let j=0;j<3200;j++){
  let a=rand()*864,b=rand()*486
  rect(a,b,3+~~(rand()*10),1+~~(rand()*4),rand()>.5?'#b4c778':'#90ad69')
 }
 let path=(id,fill,stroke,width,dash=[])=>{
  c.save();c.scale(.16875,mapY());c.translate(-300,1120)
  let p=new Path2D(streets[id]);c.lineJoin='round';c.lineCap='round'
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.setLineDash(dash);c.stroke(p)}
  c.restore()
 }
 path('park','#659660')
 path('water','#5fa8ad')
 path('house','#ddae76','#e4bc85',42)
 for(let k of ['main','road']){let w=k==='main'?52:31;path(k,null,'#ae805e',w+10);path(k,null,'#f9d99d',w)}
 if(bridgeKnown()){
  c.save();c.scale(.16875,mapY());c.translate(-300,1120)
  const river=new Path2D('M0 2370 Q1560 2260 2755 1960 T5600 1650')
  for(const [color,width] of [['#788e62',156],['#578998',111],['#71b9b8',86],['#a0d4c5',8]]){
   c.strokeStyle=color;c.lineWidth=width;c.stroke(river)
  }
  c.restore()
 }
 path('rail',null,'#624843',31)
 path('rail',null,'#d7c49c',16,[3,21])
 let dots=[]
 for(let part of streets.house.split('M').slice(1)){
  let pts=part.split(' ').map(v=>v.split(',').map(Number))
  let a=pts.map(p=>X(p[0])),b=pts.map(p=>Y(p[1]))
  let u=(min(...a)+max(...a))/2,v=(min(...b)+max(...b))/2
  if(u<0||u>865||v<0||v>495)continue
  let w=clamp(~~(max(...a)-min(...a)),5,24),h=clamp(~~(max(...b)-min(...b)),5,14)
  dots.push([u,v,w,h])
 }
 const pixels=c.getImageData(0,0,864,486).data
 for(let j=0;j<1400;j++){
  let u=~~(rand()*864),v=~~(rand()*486),a=(v*864+u)*4
  if(pixels[a]<pixels[a+1]&&pixels[a+1]>pixels[a+2])dots.push([u,v,rand()*13+6,0])
 }
 for(let [x,y,w,h] of dots.sort((a,b)=>a[1]-b[1])){
  if(h===0){icon(7,x,y,~~w);continue}
  let l=x-w/2
  rect(l+2,y-h+1,w+1,h+1,'#a16d56')
  rect(l,y-h,w,h,'#ffdea2')
  rect(l+w-3,y-h,3,h,'#c38b63')
  for(let i=1;i<w-3;i+=4)rect(l+i,y-3,1,2,'#674445')
  let roof=['#ce6040','#a94c37','#dc7541','#ba5536'][~~(rand()*4)]
  rect(l-1,y-h-1,w+2,h-2,'#783638')
  rect(l,y-h-1,w,h-3,roof)
  rect(l,y-h-1,w,1,'#ffb45c')
  for(let j=1;j<w;j+=3)rect(l+j,y-h,1,2,'#ed915b')
 }
 for(let [u,v,n,id] of sites.filter((_,i)=>visibleSite(i))){
  let x=X(u),y=Y(v),w=id===0?78:id===4?54:62
  rect(x-w*.44,y-6,~~(w*.9),8,'#eaca8d')
  icon(id,x,y,w)
 }
 let vignette=c.createRadialGradient(432,242,160,432,242,500)
 vignette.addColorStop(0,'#2e163300');vignette.addColorStop(1,'#11213ca6');c.fillStyle=vignette;c.fillRect(0,0,864,486)
 $('#places').replaceChildren()
 sites.forEach(([u,v,n,id,desc,s],i)=>{
  if(!visibleSite(i))return
  let b=document.createElement('button');b.className='pin '+(s===-1?'left':'')+(i===(bridge?(({4:6,5:7,6:8})[evidence.ponte?.room]||5):cloister?4:(tower||piazza)?3:cathedral?2:avenue?1:0)?' here':'')
  b.style.left=X(u)/8.64+'%';b.style.top=Y(v)/4.86+'%'
  b.innerHTML='<i></i><span>'+n+'</span>'
  b.onclick=()=>{route(i,n,desc)}
  $('#places').append(b)
 })
}
function drawIcon(el,id){
 let c=el.getContext('2d')
 c.drawImage(atlas,(id%4)*362,729,362,355,0,0,120,120)
}
atlas.decode().then(()=>{atlasReady=true;paintMap();document.querySelectorAll('[data-id]').forEach(el=>drawIcon(el,+el.dataset.id))})
// Painted stage: particles, airborne birds, light pools and drifting leaf shadows.
const airLayer=$('#air'),ctx=airLayer.getContext('2d')
let wind=Array.from({length:26},()=>({u:rnd(),v:rnd(),f:rnd(),phase:rnd()*6.28}))
let lastAir=-1
function air(time){
 if(time-lastAir<1/30)return
 lastAir=time
 let g=ctx
 g.clearRect(0,0,1672,941)
 if(hall)return
 g.fillStyle='rgba(125,255,255,'+(.085+.045*sin(t*12))+')';g.fillRect(1411,614,38,33)
 g.fillStyle='#beffff4b';g.fillRect(1411,614+(time*16)%33,38,1.3)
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
 if(window.opening69||window.Diario?.dialog.open){last=0;requestAnimationFrame(tick);return}
 window.Diario?.visit()
 let dt=last?min(avenue?.11:.065,(ms-last)/1000):0;last=ms;t+=dt
 if(!$("#world").hidden){t-=dt;requestAnimationFrame(tick);return}
 if(t>=talkUntil&&nextLine)advance()
 Luce.frame()
 if(avenue){
  if(bridge)Ponte.frame(dt)
  else if(cloister)Chiostro.frame(dt)
  else if(tower)Tower.frame(dt)
  else if(piazza)squareFrame(dt)
  else if(cathedral)catFrame(dt)
  else streetFrame(dt)
 }else stationFrame(dt)
 Luce.finish()
 layoutTargets()
 requestAnimationFrame(tick)
}
function stationFrame(dt){
 camera(dt);animate(dt);actors();tapeTick()
 if(t>talkUntil&&!$('#choices').childElementCount)$('#say').textContent=''
 else if(who){let [a,b]=who===ben?screenPoint(x*143/1672,(hall?368:514)/941):screenPoint(1248/1672,508/941);place($('#say'),a,b)}
 if(!wheel.hidden)positionWheel();if($("#ambient").checked)air(t)
}
const ready=Promise.all([gesti.decode(),passi.decode(),passage.decode()]).then(()=>{if(!bridge&&!cloister&&!tower&&!piazza&&!cathedral&&!(new URLSearchParams(location.search).get('luogo')==='viale'&&canTravel()))requestAnimationFrame(tick)}).catch(()=>{
 $('#tip').textContent='Immagini non caricate. Ricarica la stazione.';$('#tip').style.animation='none'
})

if(freeMap)ready.then(()=>{
 if(!query.has('luogo'))mapOpen(true)
 else if(query.get('luogo')==='attesa')changeSide(true)
})

