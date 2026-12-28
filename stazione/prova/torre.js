const Tower=tower?(()=>{

let C=canvas,g=C.getContext('2d'),{cos,sin,PI,asin,sqrt,floor,min,max}=Math,P=PI*2,A=P/36,R=250,D=28,base=560
function make(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function grad(a,b,c,d,colors){let l=g.createLinearGradient(a,b,c,d);colors.forEach((v,i)=>l.addColorStop(i/(colors.length-1),v));return l}
function fill(color,...r){g.fillStyle=color;g.fillRect(...r)}
function poly(col,...p){g.beginPath();for(let [x,y] of p)g.lineTo(x,y);g.closePath();g.fillStyle=col;g.fill()}
function glow(x,y,r,c){let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,c);l.addColorStop(1,'#ffb34100');fill(l,x-r,y-r,2*r,2*r)}
function line(c,w,...pts){g.beginPath();for(let [x,y]of pts)g.lineTo(x,y);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
const flightImage=img('scala54'),upper=img('ore54'),sheetBen=passi
let head=[0,0]
function rampObjects(){
 const z=q/2,pan=122.88*ease(z/14),rise=(state.room===2?18:69.12)*(1-ease(z/12))
 function ease(a){a=clamp(a);return a*a*(3-2*a)}
 const obj=(n,u,v,w,h,actions)=>({n,x:0,v:[(u*1.37-pan)*vw/1280,(v*1.37-rise)*724/720,w*1.37,h*1.37],actions})
 if(state.room===2){
   const i=memory.level
   return [obj(faces[i],243,195,132,132,[look(()=>talk(clues[i])),use('Usa',()=>adjust(i))]),
    obj(i===3?'Botola':faces[i+1],890,219,67,44,[use('Sali',()=>travel(1))]),
    obj(i===1?'Archivio':faces[i-1],110,475,55,22,[use('Scendi',()=>travel(0))])]
 }
 return [
 obj('Lanterna',157,188,62,90,[look(()=>talk('Una lampada a olio. L’ultima cosa in Comune che va avanti con le sue risorse.'))]),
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
g.setTransform(1.37,0,0,1.37,-122.88*ease(q/14),-(state.room===2?18:69.12)*(1-ease(q/12)))
g.drawImage(state.room===2?upper:wall,0,0,1024,576)
if(state.room===2)dialArt(g,memory.level,243,195,118)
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
return [(1.37*X-122.88*ease(q/14))/1280*vw,max(125,1.37*(Y-222*S)-(state.room===2?18:69.12)*(1-ease(q/12)))]
}
return scene
})(flightImage)
const state=evidence.tower??={room:0,step:0}
const titles=['Scala della torre','Archivio dell’orologiaio','Scala dei quadranti','Cella campanaria']
const rooms=[null,img('archivio54'),null,img('bifora')]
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
 ['crank','Manovella','M5 6H14V21H25M5 4V9M24 18V24',()=>state.room===2?adjust(memory.level):state.room===1?goTo('Calendario',()=>adjust(0)):talk('La manovella ha un innesto quadrato.')],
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
const faces=['Calendario','Ore e minuti','Ore italiche','Fasi lunari']
const options=[
 ['Gio 15','Ven 16','Sab 17','Dom 18','Lun 19','Mar 20'],
 ['22.11','22.14','22.17','22.20','22.23','22.26'],
 ['VI','I','II','III','IV','V'],
 ['Nuova','Primo quarto','Gibbosa crescente','Piena','Gibbosa calante','Ultimo quarto']
]
const answers=[2,2,3,2],clues=[
 'Registro, settembre 1994. «Venerdì 16, prova microfoni. Domani sera diretta dalla radio. Segnale orario dalla torre.»',
 'Dal giornale di Cesare. «Fischio alle 22.20, ora del Gaia». Ivo ha aggiunto a matita «Va avanti di tre minuti».',
 'Nota del nonno. «Il VI torna ogni sei ore. Quando ho segnato VI sul disco di prova erano le 19.17».',
 'Ada, sul bordo della lastra. «Fra due notti sarà piena. Stasera le manca appena una falce».'
]
const hints=['Cerca il sabato dopo la prova microfoni.','Togli tre minuti all’ora segnata al bar.','Conta le ore dalle 19.17 al fischio. Dopo VI si riparte da I.','La luna è quasi piena e sta ancora crescendo.']
const solvedLines=['La data è quella della diretta. Sul registro qualcuno l’ha spostata a domenica.','Le 22.17. È il fischio sul nastro. Ma chi mi dice che giocassero proprio allora?','Tre ore esatte. Due orologi diversi, e per una volta a Tolentino sono tutti d’accordo.','Dietro il disco c’è una frase di Ada. «Se dalla piazza vedi la luna piena, hanno cambiato anche il cielo».']
const memory=state.night??={level:1,done:state.sync||state.open?4:0,values:[0,3,0,3]}
function dialArt(c,i,cx,cy,r){
 const v=memory.values[i],gold='#f3cb80',ink='#132531'
 c.save();c.translate(cx,cy);c.scale(r/120,r/120)
 function disc(x,y,s,color){c.beginPath();c.arc(x,y,s,0,P);c.fillStyle=color;c.fill()}
 function tick(angle,start,end,width,color){c.save();c.rotate(angle);c.beginPath();c.strokeStyle=color;c.lineWidth=width;c.moveTo(0,-start);c.lineTo(0,-end);c.stroke();c.restore()}
 function text(s,x,y,size,color=gold){c.font='bold '+size+'px Georgia';c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)}
 const rim=c.createLinearGradient(-90,-100,90,100)
 ;['#6a371c','#ffdc90','#925120','#f7bc60','#4a2316'].forEach((a,j)=>rim.addColorStop(j/4,a))
 disc(0,0,120,rim);disc(0,0,114,ink);disc(0,0,110,gold);const patina=c.createRadialGradient(-30,-42,5,0,0,115)
 patina.addColorStop(0,'#487071');patina.addColorStop(.7,'#23393c');patina.addColorStop(1,'#101d22')
 disc(0,0,108,patina)
 for(let j=1;j<5;j++){c.beginPath();c.arc(0,0,88+j,0,P);c.strokeStyle='#ddaa6538';c.lineWidth=.4;c.stroke()}
 const count=[31,60,30,28][i]
 for(let j=0;j<count;j++)tick(P*j/count,j%5?99:94,105,1.8,gold)
 if(i===1||i===2){
 const n=i===1?12:6
 for(let j=1;j<=n;j++)text(i===1?j:['I','II','III','IV','V','VI'][j-1],79*sin(j*P/n),-79*cos(j*P/n),19)
 if(i===1){const m=11+3*v;tick((10+m/60)*P/12,-9,48,7,gold);tick(m*P/60,-13,70,4,'#fff2ce')}
 else tick(v*P/6,-12,62,7,gold)
 disc(0,0,8,rim)
 }else if(!i){
 text('SETTEMBRE',0,-57,16);text(15+v,0,0,73,'#ffe9b2');text(options[0][v].slice(0,3).toUpperCase(),0,56,22)
 }else{
 for(let j=0;j<20;j++)disc(80*sin(j*4),80*cos(j*4),j%3?1:2,gold)
 disc(0,0,61,'#101d2d')
 if(v){c.save();if(v>3)c.scale(-1,1);c.beginPath();c.arc(0,0,61,-PI/2,PI/2);c.ellipse(0,0,[0,0,41,61,41,0][v],61,0,PI/2,1.5*PI);c.fillStyle='#ffedba';c.fill();c.restore()}
 }
 if(memory.done>i)disc(0,115,5,'#85ffb9')
 c.restore()
}
function adjust(i){
 if(memory.done>i)return talk(solvedLines[i])
 if(!state.crank)return talk('Sul perno c’è un foro quadrato. Mi pare di aver visto il suo gemello sul banco.')
 if(!state.plate)return talk('Sulla ghiera c’è scritto «Prova 7B». È lo stesso numero della fotografia.')
 if(!state.plan)return talk('Ci sono quattro tacche, come sul disegno appeso sopra il banco.')
 if(memory.done<i)return talk('La leva è bloccata dal disco inferiore.')
 let v=memory.values
 function paint(){
 const c=$('#timepiece').getContext('2d');c.clearRect(0,0,300,300);dialArt(c,i,150,150,144)
 $('#reading').textContent=options[i][v[i]]
 }
 function change(step){v[i]=(v[i]+step+6)%6;save();cue(380);paint();msg('')}
 panel('Prova 7B  ·  '+faces[i],'<div class="night"><canvas id="timepiece" width="300" height="300"></canvas><div><div id="reading"></div>'+clues[i]+'</div></div>',[
 ['‹ Indietro',()=>change(-1)],['Avanti ›',()=>change(1)],['Gira la manovella',()=>{
 if(v[i]!==answers[i]){cue(127);return msg(['Il fermo gratta sul giorno sbagliato.','Il fischio e lo scatto sono fuori tempo.','I due orologi stanno indicando momenti diversi.','Il bordo della luna non coincide con la lastra.'][i])}
 memory.done=i+1;if(i===3)state.sync=true
 shut();save();cue(680);talk(solvedLines[i])
 }]])
 paint()
}
function blueprint(){
 panel('Tavola IV  ·  Prova 7B','<div class="parchment">«Ada, se cambiano il registro, rimetti sui dischi di prova la sera della diretta. Parti dal calendario e sali. La manovella muove solo le copie interne.»<br><br>IV　Fasi lunari<br>III　Ore italiche · quattro giri di sei ore<br>II　Ore e minuti<br>I　Giorno della settimana e del mese</div>',[['Riponi',shut]])
}
function file(){
 if(state.plate)return talk('Sul fondo è rimasta l’impronta della lastra. E la polvere, tutelata dai Beni Culturali.')
 let row=1,col=0
 function paint(){$('#drawer').textContent=row+'  '+ 'ABCD'[col]}
 panel('Cassettiera','<div class="parchment"><small>FILA　　 COLONNA</small><div id="drawer"></div></div>',[
 ['Fila −',()=>{row=(row+6)%8+1;paint()}],['Fila +',()=>{row=row%8+1;paint()}],['Colonna',()=>{col=(col+1)%4;paint()}],['Apri',()=>{
 if(row!==7||col!==1)return msg('Solo ricevute. Anche la polvere ha un numero di protocollo.')
 if(!state.book)return msg('C’è un fermo di sicurezza. Sulla targhetta è inciso «Prestiti».')
 shut();obtain('plate','Lastra 7B');chat([[ben,'Una lastra di vetro. Sul bordo c’è la grafia di Ada.'],[ben,'«Per la veduta della Rancia». E sotto la firma del nonno.'],[ben,'La firma è accanto a una data. Settembre 2001. Quella settimana mi ha insegnato a fischiare.']])
 }]])
 paint()
}
function ledger(){
 panel('Registro dei prestiti · 1994','<div class="parchment"><small>Venerdì 16 settembre · Prova microfoni. Domani la torre dà il segnale alla radio.</small><br>7A　Veduta della Rancia<br>7B　Ada · Lastra per sovrapposizione<br>Stessa segnatura per il negativo della vetrina, conservato in Galleria Europa.<br>Nota sul verso · settembre 2001<br>Ritirata da　A. Promessamesi<br>Restituita da　<span style="background:#4b3027">cancellato</span><br><br><i>Per liberare il cassetto premere il sigillo.</i></div>',[[state.book?'Sigillo già premuto':'Premi il sigillo',()=>{state.book=true;save();shut();talk('Un clic. Il primo documento che si sblocca senza fare la fila.')} ]])
}
function lens(){
 if(!state.plate)return talk('Sul tubo c’è una guida sottile. Sembra fatta per un vetrino.')
 if(state.seen)return revealPlate()
 let dx=12,dy=-8,drag=null
 function paint(){
   film.style.transform='translate('+dx+'%,'+dy+'%)'
   frame.classList.toggle('sharp',!dx&&!dy)
 }
 function shift(x,y){
   dx=clamp(x,-16,16);dy=clamp(y,-16,16)
   paint();msg('')
 }
 function check(){
   if(dx||dy)return msg(dx&&dy?'Vedo due castelli. Il secondo dev’essere abusivo.':dx?'Le torri sono alla stessa altezza. Il ponte però si sdoppia.':'Il ponte è in asse. I merli sono su due file.')
   state.seen=true;save();cue(590);revealPlate()
 }
 panel('Cannocchiale  ·  Lastra 7B','<div id="view55" aria-label="Allinea la lastra trascinandola sul castello"><div id="film55"></div></div>',[
 ['←',()=>shift(dx-4,dy)],['→',()=>shift(dx+4,dy)],['↑',()=>shift(dx,dy-4)],['↓',()=>shift(dx,dy+4)],['Sovrapponi',check]])
 const frame=$('#view55'),film=$('#film55')
 const keys=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown']
 modal.querySelectorAll('footer button').forEach((b,i)=>{if(i<4)b.ariaLabel=['Sinistra','Destra','Su','Giù'][i]})
 modal.onkeydown=e=>{let i=keys.indexOf(e.key);if(i>=0){e.preventDefault();modal.querySelectorAll('footer button')[i].click()}}
 frame.onpointerdown=e=>{frame.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,dx,dy]}
 frame.onpointermove=e=>{if(!drag)return
  const [x,y,a,b]=drag
  shift(a+4*Math.round(25*(e.clientX-x)/frame.clientWidth),b+4*Math.round(25*(e.clientY-y)/frame.clientHeight))
 }
 frame.onlostpointercapture=()=>drag=null
 paint();msg('Trascina il vetro oppure usa le frecce.')
}
function revealPlate(){
 panel('7B  ·  Il rovescio della lastra','<img id="proof55" src="ombre55.webp" alt="Il nonno col cappello in mano. Dai suoi piedi partono due ombre."><div id="marks55" aria-label="Una campana e tredici incisioni">'+glyph('bell')+'<i></i>'.repeat(13)+'</div>',[
 ['Guarda le ombre',()=>msg('Una è sua. L’altra ha le corna.')],
 ['Riponi la lastra',()=>{shut();chat([[ben,'Nonno si toglieva il cappello solo in chiesa. E quando parlava con nonna.'],[ben,'Qui a chi lo sta togliendo?'],[ben,'Sul bordo, una campana. Dodici tacche vicine e una più in là.']])}]
 ])
 msg('È nonno. Riconoscerei quel cappello anche al buio.')
}
function strike(){
 if(!state.seen)return talk('Una campana in pieno centro. Forse prima di tirare è il caso di avere un’ottima ragione.')
 if(state.echo)return ending()
 if(state.end)return talk('Tredici. Ho ricontato. E adesso lassù non c’è più nessuno.')
 if(Math.abs(x*143-751)>12)return goTo('Corda',strike)
 rings=13;nextRing=t+.45;stop();move(x);hideDiscovery()
}
function swingClapper(){
 const im=rooms[3],w=catWidth
 const age=t-nextRing+(rings===1?2.1:.84)
 const angle=.29*sin(age*PI/.84)*Math.exp(-max(0,age-1))
 g.save()
 g.beginPath();g.rect(551,382,58,39);g.clip()
 g.drawImage(im,0,-38,w,724)
 fill(grad(0,382,0,421,['#190904cc','#36110b08']),551,382,58,39)
 g.restore()
 g.save();g.beginPath();g.rect(492,382,176,62);g.clip()
 g.translate(580,272);g.rotate(angle);g.translate(-580,-272)
 g.clip(new Path2D('M565 376H595L598 396Q598 408 588 412L586 419H574L572 412Q562 408 562 396Z'))
 g.drawImage(im,0,0,w,724)
 g.restore()
}
function chime(){
 if(!soundOn||!ac)return
 for(let [hz,vol] of [[359,.09],[716,.04],[856,.023],[1453,.012]]){
 let a=ac.currentTime,o=ac.createOscillator(),v=ac.createGain()
 o.frequency.value=hz;v.gain.setValueAtTime(vol,a);v.gain.exponentialRampToValueAtTime(.0001,a+2.6);o.connect(v);v.connect(ac.destination);o.start();o.stop(a+2.65)
 }
}
function ending(){
 const voice={stop:0,u:644,y:375}
 state.echo=true;save()
 function finish(){
   state.end=true;state.echo=false;save()
   if(freeMap)stationAlert('Indizio sul nastro','San Nicola · Il pozzo')
   choices([
    ['Riascolta il nastro',()=>chat([[ben,'Sotto la voce di Ada ce n’è un’altra.'],[voice,'Una città perfetta non ha bisogno di testimoni.'],[ben,'Bene. Allora sono qui in qualità di turista.']],()=>choices([['Apri la mappa',()=>mapOpen(true)],['Resta qui',closeTalk]]))],
    ['Apri la mappa',()=>mapOpen(true)],['Resta sulla torre',closeTalk]])
 }
 chat([[voice,'Tredici.'],[ben,'Nonno?'],[voice,'Tuo nonno mi chiese di lasciarti fuori.'],[ben,'Fuori da cosa?'],[voice,'Dalla fotografia.'],[ben,'Il registratore… Non ho premuto niente.'],[voice,'«Ben, sono Ada. Se senti anche il tredicesimo, cerca Fra Mario. San Nicola, al pozzo.»']],finish)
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
 obj('Calendario',609,238,126,126,455,[look(()=>talk('Un calendario di ottone. Il sabato è consumato. Anche nonno aspettava il fine settimana.')),use('Usa',()=>adjust(0))]),
 obj('Registro',623,409,110,58,495,[look(ledger),use('Leggi',ledger)]),
 obj('Cassettiera',956,316,147,171,800,[look(()=>talk('Otto file. Quattro colonne. O trentadue ottime ragioni per non perdere il cartellino.')),use('Apri',file)]),
 obj('Disegno tecnico',1300,230,146,101,1150,[look(()=>{obtain('plan','Schema nel taccuino');blueprint()}),use('Copia',()=>obtain('plan','Schema nel taccuino'))]),
 obj('Banco degli attrezzi',1320,427,157,60,1170,[look(()=>talk(state.crank?'L’impronta della manovella nella polvere.':'Una manovella con l’innesto quadrato.')),use('Prendi',()=>state.crank?talk('Ce l’ho già.'):obtain('crank','Manovella'))]),
 obj('Scala superiore',1630,406,90,182,1515,[look(()=>talk('Sento un tic. Il tac deve essere in pausa.')),use('Sali',()=>{
 if(!memory.done)return talk('Una sbarra. Il tirante finisce dietro il calendario, sopra il registro.')
 memory.level=1
 enterRoom(2,0)
 })])].map(archiveItem)
 return [
 obj('Botola',309,501,76,51,435,[use('Scendi',()=>ladderStart(-1)),look(()=>talk('Dal basso sembrava meno alta.'))]),
 obj('Campana',580,269,138,154,504,[look(()=>talk('Il bronzo è consumato all’interno. A forza di battere persino le ore lasciano un segno.')),use('Suona',strike)]),
 obj('Corda',810,325,31,168,751,[use('Tira',strike),look(()=>talk('Un nodo da marinaio. Quassù qualcuno temeva l’alta marea.'))]),
 obj('Cannocchiale',949,498,61,44,883,[look(()=>talk('In fondo alle colline, la Rancia. Nonno la disegnava sempre troppo grande.')),use('Usa',lens)]),
 obj('Tetti di Tolentino',104,469,87,102,435,[look(()=>talk('Da qui le case sembrano tutte intere. Basta scendere per capire cosa manca.')),use('Ascolta',()=>talk('Uno scooter. Un cane. Qualcuno che gli dice di smettere. Non so a quale dei due.'))])]
}
let pending=-1
function machine(n){
 if(!state.room)return n?enterRoom(1):exit()
 if(!n){
   if(memory.level===1)return enterRoom(1,0,true)
   memory.level--;enterRoom(2,32);return
 }
 if(memory.level<3){memory.level++;enterRoom(2);return}
 state.open=true;save();enterRoom(3)
}
function travel(n){
 if(modal||rings||!$("#world").hidden)return
 move(x);pending=-1
 const up=n>.1&&n<.9?n>head[0]/vw:n>.5
 if(state.room===2&&up&&memory.done<=memory.level)return talk('La scala è bloccata. Sul fermo è inciso «'+faces[memory.level]+'».')
 if(q===0&&!up)return machine(0)
 dest=up?32:0;pending=up?4:0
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
 if(id===2&&state.room===3)memory.level=3; if(id===2)titles[2]=faces[memory.level]+" · "+(memory.level+1)+" / 4";if(id===0||id===2)step=step>=32?32:0;state.room=id;state.step=step;save();q=dest=step;scrollXbar=0;descending=false
 catWidth=id===3?vw:rooms[id]?rooms[id].width*724/rooms[id].height:vw
 if(id===1)catWidth*=archiveScale
 x=target=(id===3?435:id===1?(right?1500:336)*archiveScale:336)/143;dir=right?-1:1
 if(right)scrollXbar=catWidth-vw
 items=stairs()?[]:outside();labels.replaceChildren();lastLayout='';arrival=t
 canvas.ariaLabel=titles[id];document.title='Ben Detto · '+titles[id]
 if(emerge)ladderStart(1);else if(id===2)hideDiscovery();else note(titles[id])
 $('#climb').hidden=!stairs()
 if(stairs()&&step===32){dest=0;pending=0;descending=true}
 if(stairs()&&step===0)talk(id===0?'Nonno diceva «sono due passi». Contava solo i pianerottoli.':['','Una lancetta per le ore, una per i minuti. Mi sento quasi a casa.','Sei ore per giro. Nonno diceva sempre che qui le giornate erano troppo corte.','La luna. Da bambino ero convinto che fosse nonno a girarla.'][memory.level])
}
function notebookTower(){
 stop();move(x)
 const hint=state.end?'La seconda ombra parlava con la voce del nonno.':state.room===0?'Clicca a destra per salire, a sinistra per scendere.':!state.book?'Leggi il registro sul tavolo e prova il sigillo.':!state.plate?'Il codice sul bordo della foto indica fila e colonna.':!state.crank?'Controlla il banco degli attrezzi.':!state.plan?'Copia il disegno sopra il banco.':!state.sync?hints[memory.done]:!state.seen?'Usa la lastra nel cannocchiale. Spostala finché i tetti combaciano.':'Tira la corda.'
 menu(ben,state.end?'Tredici rintocchi. E la voce di nonno.':state.plate?'Il nonno ha firmato la lastra.':'Cerco la lastra abbinata al negativo 7B di Ada.',[
 ...(state.plan?[['Rileggi lo schema',blueprint]]:[]),['Chiedi un indizio',()=>talk(hint)],['Torna in piazza',exit],bye])
}
let lastStep=-1
function frame(dt){
 if(modal||!wheel.hidden||showTargets)dt=0
 if(stairs()){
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
   $('#climb span').textContent=state.room===2?faces[memory.level]+'  ·  '+(memory.level+1)+'/4':'Piazza  ·  Archivio'
   if(q===dest&&pending>=0){
     const n=pending;pending=-1;vel=0
     if(n===0){state.step=0;save()}
     machine(n);return
   }
 }else{
 if(!onLadder())animate(dt);if(stairs())return
 const u=x*143
 scrollXbar+=(clamp(u-vw*.47,0,catWidth-vw)-scrollXbar)*(1-Math.exp(-dt*6))
 g.save();g.scale(canvas.width/vw,canvas.height/724);g.translate(-scrollXbar,0)
 if(state.room===1){drawArchive();dialArt(g,0,609*archiveScale,archiveTop+238*archiveScale,89)}else g.drawImage(rooms[state.room],0,0,catWidth,724)
 if($('#ambient').checked){
 for(let j=0;j<68;j++){g.fillStyle='rgba(255,244,198,'+(.35+.25*sin(j+t*2))+')';g.fillRect((j*71+11*t)%catWidth,145+j*61%481+9*sin(j+t),2,2)}
 if(state.room===1)for(let a of [211,516,1483])glow(a*archiveScale,archiveTop+archiveScale*(a===516?364:147),95+sin(t*12)*4,'#ffb63458')
 }
 if(rings&&$('#ambient').checked)swingClapper()
 if(rings&&t>=nextRing){
 chime();rings--;nextRing=t+(rings===1?2.1:.84)
 if(rings===1)say(ben,"Dodici. Ho lasciato la corda.",1.95);if(!rings)ending()
 }
 Luce.scenery()
 const floorY=state.room===3?527:archiveFloor, size=state.room===1?archiveBen:.83
 if(onLadder())ladderFrame()
 else{
 shadow(u+25,floorY,85,7,.54);shadow(u,floorY,42,6,.72)
 g.save();g.translate(u,floorY);g.scale(size,size);drawBen(0,0);g.restore()
 }
 if(rings||state.room===3&&(state.end||state.echo)){
 let dim=rings?(13-rings)*.042:.34
 fill('rgba(17,9,40,'+dim+')',0,0,catWidth,724)
 if(rings)glow(580,335,390,'rgba(255,180,73,'+clamp((nextRing-t-.45)*.55)+')')
 if((state.end||state.echo||rings===1)&&!onLadder()){
  g.save();g.translate(u,527);g.transform(-.59,0,.72,.24,0,0);g.globalAlpha=.52;g.filter='brightness(0)';drawBen(0,0);g.restore()
 }
 }
 g.restore();streetSound()
 }
 tapeTick()
 if(t>talkUntil&&!$('#choices').childElementCount)$('#say').textContent=''
 else if(who&&stairs())place($("#say"),...streetPoint(...head))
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
 $('#tape').onclick=()=>{if(rings)return;stop();if(state.room===3&&state.echo)ending();else menuTape()}
 inventory()
 await Promise.all([flightImage.decode(),upper.decode(),ready,rooms[1].decode(),rooms[3].decode()])
 canvas.width=1280;canvas.height=720
 if(atlasReady)paintMap()
 const floorChoice=freeMap?query.get('piano'):null
 if(floorChoice!==null&&/^[0-3]$/.test(floorChoice)){
  state.room=Number(floorChoice)
  if(state.room===3){Object.assign(state,{plate:true,plan:true,crank:true,book:true,sync:true,open:true});memory.done=4;memory.level=3;memory.values=answers.slice();inventory()}
  if(state.room===2){if(!memory.done)memory.values[0]=2;Object.assign(state,{plan:true,plate:true,book:true,crank:true});memory.done=max(1,memory.done);memory.level=1;inventory()}
  enterRoom(state.room,0)
 }else enterRoom(state.room,state.step)
 requestAnimationFrame(tick)
}
init().catch(err=>{console.error(err);$('#tip').hidden=false;$('#tip').textContent='Ricarica la torre.';$('#tip').style.animation='none'})
return {frame,stairs,travel,stop,onLadder,blocked:()=>!!rings||onLadder()}
})():null
