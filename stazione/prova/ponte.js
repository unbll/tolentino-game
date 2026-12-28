'use strict'
const Ponte=bridge?(()=>{
 const preview=freeMap&&query.get('scena')==='notaio'
 const s=preview?{united:true,pup:true,waiting:true,saw:true,dogX:710}:evidence.ponte??={},devil={stop:0},dog=img('cane61'),props=img('props64'),kneel=img('ginocchio65')
 const scenes={0:img('deck64'),2:img('shore64'),3:img('water64'),4:img('vicolo65'),5:img('lago67'),6:img('rancia55')}
 const mask=document.createElement('canvas'),mc=mask.getContext('2d'),mirror=document.createElement('canvas'),m=mirror.getContext('2d')
 mask.width=mask.height=512;mirror.width=1440;mirror.height=810
 let delivered=true,lift=0,room=0,shadowX=280,step=0,change=-5,meeting=-10,fade=-10,ring=-10,bind=-20,extra=-5,oldSpeed=0,river,offset=0
 const line=str=>say(ben,str,5),see=fn=>['see','Guarda',fn]
 const obj=(n,v,at,actions)=>({n,v,get x(){return at?at/143:x},get actions(){return actions()}})
 const mark=k=>{s[k]=true;saveStation();refresh();inventory()}
 function sequence(rows,end){
  choices()
  function run(){let [p,str]=rows.shift();say(p,str,clamp(1.2+str.length*.05,2.4,6));nextLine=rows.length?run:end||null}
  run()
 }
 function travel(view){
  const dest={maria:4,lago:5,rancia:6}[view]||0
  if(dest!==room)visit(dest)
 }
 function visit(j,at=j===6?865:j===4?635:j===2?(s.united?680:310):314){
  searching=-10;near=false;closeTalk();bagOpen(false);Luce.clear();room=j;catWidth=1942*724/809
  x=target=at/143;turn=action=null;speed=oldSpeed=0;dir=at>1400?-1:1;change=t;offset=0;lift=j===2&&!s.pup?159:0
  scrollXbar=clamp(at-vw*.47,0,catWidth-vw)
  $('#photo').hidden=j===4?false:!evidence.spot&&!freeMap
  s.room=j;saveStation();refresh();inventory();if(atlasReady)paintMap()
  canvas.ariaLabel=document.title='Ben Detto · '+({0:'Ponte del Diavolo',2:'Spiaggetta del Chienti',4:'Il vicolo di Maria de Pio IX',5:'Lago delle Grazie',6:'Castello della Rancia'})[j]
  if(j===0&&!s.heard)line('«Se ti vedi da solo, torna indietro.» Nonno, io sono partito da solo.')
  if(j===2&&!s.saw)line('Da qui le cascate coprono perfino i miei pensieri. Tutti e due.')
  if(j===5)line('Sulla cartina è tutto verde. Almeno un dato aggiornato.')
  if(j===6)line('La Rancia. Devo trovare la sala della fotografia. Continua…')
  if(j===4&&!s.metMaria)line('La porta è aperta. È il negozio che è chiuso dall’interno.')
 }
 function tag(){
  move(x)
  sequence([[ben,'«Maria de Pio IX. Merce in deposito.»'],[ben,'Sul retro c’è la firma di nonno. Riconoscerei quella D anche al buio.'],[ben,'E infatti.']],()=>{if(!s.deposito){mark('deposito');if(freeMap)stationAlert('Luogo scoperto','Vicolo di Maria de Pio IX')}})
 }
 function inventory(){
  const tray=$('#tray')
  if(s.united||room>=4)$('#bronzo65')?.remove()
  else if(!$('#bronzo65')){
   const b=document.createElement('button');b.id='bronzo65';b.dataset.label=b.ariaLabel='Campanella'
   const im=bell61.cloneNode();im.style.cssText='position:static;width:95%;height:auto';b.append(im)
   b.onclick=()=>{move(x);give()};tray.append(b)
  }
  extraInventory()
  if((s.deposito||freeMap)&&!$('#tag65')){
   const b=document.createElement('button');b.id='tag65';b.dataset.label=b.ariaLabel='Cartellino di Maria';b.onclick=()=>room===4?move(972/143,present):line('La ricevuta di Maria de Pio IX.')
   b.innerHTML='<span style="display:inline-block;background:#e6c087;color:#57351d;transform:rotate(-12deg);padding:.25em;font:bold 1em Georgia">Pio IX</span>';tray.append(b)
  }
 }
 function call(){
  if(s.united)return line('Adesso aspetta che sia io a muovermi.')
  menu(ben,'Vediamo se si ricorda di me…',[
   ['Un lungo e due corti',()=>{whistle([.43,.12,.12]);line('Mi ha risposto un merlo. Lo tengo come piano B.')}],
   ['Due corti e uno lungo',()=>{whistle([.12,.12,.43]);if(!s.pup){s.dogX=clamp(x*143-175,200,810);mark('pup');ring=t}
    line('Vieni qua, bello. Possibilmente dalla parte asciutta.')}],
   ['Come faceva nonno?',()=>line('Due fischi brevi e uno lungo. Il cane arrivava primo. Io secondo.')]])
 }
 function give(){
  if(room!==2||!s.pup)return line('Un tintinnio mi risponde dal Chienti. Ma la campanella ce l’ho io.')
  if(!s.waiting)return line('Ogni volta che mi fermo, si ferma anche lui. E resta indietro.')
  if(abs(x*143-s.dogX)>145)return line('Da qui non ci arrivo. Mi guarda e aspetta.')
  move((s.dogX-62)/143,()=>{dir=1;bind=t;ring=t;clink();mark('united');line('Ecco. Stavolta non ti mando avanti.')})
 }
 function encounter(){
  meeting=t;mark('notary')
  sequence([[devil,'Tuo nonno ci mise molto meno.'],[ben,'Mio nonno non doveva giocare col mouse.'],[devil,'Avevo chiesto il primo che fosse passato.'],[ben,'Lo so. È una delle vostre recensioni peggiori.'],[devil,'Eppure il ponte è ancora in piedi.'],[ben,'Anche il cane, a quanto pare.'],[devil,'Grazie a tuo nonno.']],questions)
 }
 function questions(){
  const rows=[]
  if(!s.exile)rows.push(['Che cosa gli hai fatto?',()=>sequence([
   [devil,'Tuo nonno era un uomo di parola. Una qualità piuttosto rara da queste parti.'],
   [ben,'Per questo l’avete mandato via? Per incompatibilità ambientale?'],
   [devil,'Nessuno lo ha mandato via. Ha scelto.'],
   [ben,'Stai mentendo.'],
   [devil,'Non posso. È uno degli inconvenienti del mestiere.'],
   [ben,'Fra Mario dice che l’ha fatto per me.'],
   [devil,'Curioso. Ricordi le parole di tutti, tranne quelle che ha firmato tuo nonno.']
  ],()=>{mark('exile');questions()})])
  if(!s.politics)rows.push(['E Promessamesi?',()=>sequence([[devil,'Voleva che nessuno fosse scontento.'],[ben,'Quindi gli hai tolto le ragioni per lamentarsi?'],[devil,'Le parole. Costava meno.']],()=>{mark('politics');questions()})])
  if(s.exile)rows.push(['Che cosa c’è scritto nel contratto?',()=>sequence([
   [ben,'Dimmi esattamente cosa ha firmato.'],
   [devil,'Se te lo dicessi, ti fideresti di me?'],
   [ben,'Mi fido di quello che ha scritto lui.'],
   [devil,'Allora chiedilo a lui. O leggi la sua copia.'],
   [ben,'Quale copia?']
  ],()=>{fade=t;delivered=false;mark('returned');line('Aspetta…')})])
  rows.push(['Un momento.',()=>line('Respira, Ben. È solo il Diavolo.')]);menu(devil,'Hai una domanda, Ben?',rows)
 }
 const bell=['bell','Dai la campanella',give]
 function refresh(){
  if(!room)items=[
   obj('Porta del ponte',[159,340,104,197],310,()=>[see(()=>line('Da piccolo la disegnavo con i denti. Avevo capito male la parola merli.')),['listen','Ascolta',()=>line('Passi. I miei hanno smesso da un pezzo.')]]),
   obj('Parapetto',[672,500,130,54],602,()=>[['see','Affacciati',()=>line('Vedo il fiume. Per vedere me dovrei avere un collo piuttosto impegnativo.')]]),
   obj('Edicola',[1100,390,77,91],981,()=>[['read','Leggi',()=>sequence([[ben,'«Il Diavolo chiese l’anima del primo che avesse attraversato il ponte.»'],[ben,'«Per salvarsi, gli abitanti mandarono avanti un cane.»'],[ben,'E hanno chiamato il ponte come il cattivo sbagliato.']],()=>mark('legend'))],see(()=>line('Un cane inciso nella pietra. Dietro di lui c’è tutto il paese.'))]),
   obj('Sentiero lungo il Chienti',[1550,590,116,72],1580,()=>[['enter','Vai alla spiaggetta',()=>visit(2)],['listen','Ascolta',()=>line('Dopo la cascata sento un tintinnio.')]])]
  if(room===2){
   items=[obj('Ponte del Diavolo',[176,481,86,44],176,()=>[['exit','Torna al ponte',()=>visit(0,1490)]]),
    obj('Cascata',[629,319,165,39],620,()=>[['listen','Ascolta',()=>line(s.notary&&!s.returned?'Neanche una goccia.':'Due guaiti corti e uno lungo. Mi sta facendo il verso.')]]),
    obj('Arcata centrale',[782,176,101,114],782,()=>[see(()=>line('Sotto quell’arco le impronte di un uomo e di un cane diventano una sola traccia.'))]),
    obj('Il mio riflesso',[745,622,62,85],0,()=>[see(()=>line(s.united?'Siamo in due. Come le impronte sotto l’arco centrale.':'«Se ti vedi da solo, torna indietro.» Da piccolo a questo punto nonno fischiava.')),['volume','Fischia',call]])]
   if(s.pup&&!s.returned)items.push(obj('Cane nel riflesso',[s.dogX,585,62,47],0,()=>[see(()=>line(s.united?'Sotto l’arco centrale, insieme.':s.waiting?'Sta fermo. Posso tornare a prenderlo.':'Mi segue, ma resta sempre secondo.')),...(s.united?[]:[bell])]))
   if(s.notary&&!s.returned)items.push(obj('Il Notaio',[540,620,66,79],780,()=>[['speak','Parla',questions]]))
   if(s.returned&&delivered&&!s.deposito)items.push(obj('Cartellino',[905,504,49,32],839,()=>[['take','Prendi',tag],see(()=>line('Uno spago ancora bagnato. E una grafia da farmacista.'))]))
   if(s.returned&&delivered)items.push(obj('Cane',[979,472,47,37],1050,()=>[['heart','Accarezza',()=>line('Per una volta sei arrivato insieme a me.')]]))
  }
  if(room>=4)extraItems()
 }
 function note(){
  if(room>=4)return extraNote()
  line(s.deposito?'Nonno ha lasciato qualcosa da Maria de Pio IX. Sarà la sua copia?':s.returned?'Il cane ha portato qualcosa a riva.':s.notary?'Il Notaio mi aspetta nell’acqua.':s.united?'Due tracce si incontrano sotto l’arcata centrale.':s.waiting?'È fermo. Posso raggiungerlo e ridargli la campanella.':s.pup?'Nonno ha detto di tornare indietro.':room===2?'Quando ci perdeva di vista, nonno fischiava.':'Nonno mi ha detto di guardare il Chienti. Il sentiero è in fondo al ponte.')
 }
 function canine(cx,cy,j,scale,side,shade){
  const sx=j%3*512,sy=j>=3?512:0
  g.save();g.translate(cx,cy);g.scale(side*scale,shade?scale:-scale)
  if(shade){
   mc.clearRect(0,0,512,512);mc.drawImage(dog,sx,sy,512,512,0,0,512,512)
   mc.globalCompositeOperation='source-in';mc.fillStyle='#160f20';mc.fillRect(0,0,512,512);mc.globalCompositeOperation='source-over'
   g.transform(1,0,-.16,1,0,0);g.drawImage(mask,-256,-400)
  }else g.drawImage(dog,sx,sy,512,512,-256,-400,512,512)
  g.restore()
 }
 function upper(u,dt){
  const d=clamp(u-dir*111,300,1560)-shadowX,dx=clamp(d,-dt*280,dt*280)
  shadowX+=dx;step+=abs(dx)
  const light=Math.max(...[336,675,1104,1580].map(v=>clamp(1-abs(v-shadowX)/158)))
  g.save();g.globalAlpha=.74*light
  canine(shadowX,557,abs(d)>4?Math.floor(step/15)%4:4,.234,d< -4?-1:1,true)
  g.restore()
  if(!s.heard&&u>560&&speed&&!nextLine){
   s.heard=true;saveStation();cue(935)
   line('Quattro passi per ogni due dei miei. O siamo in tre o qualcuno ha il doppio delle gambe.')
  }
  if(oldSpeed&&!speed){cue(132);setTimeout(()=>cue(119),260)}
  if(!s.notary&&u<1330){
   g.save();g.globalAlpha=.67*clamp((1330-u)/270);g.filter='brightness(.18)'
   g.drawImage(props,65,20,395,993,1610,383,66,167);g.restore()
  }
  sign('Spiaggetta  ›',1540,586)
 }
 function sign(str,a,b){
  g.save();g.font='bold 20px Georgia';g.textAlign='center';g.shadowBlur=5;g.shadowColor='#080c11';g.lineWidth=4;g.strokeStyle='#211611';g.strokeText(str,a,b);g.fillStyle='#ffedbe';g.fillText(str,a,b);g.restore()
 }
 function sound(live){
  if(ac&&ac.state==='running'&&!river&&live){
   const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),a=b.getChannelData(0)
   let r=0;for(let i=0;i<a.length;i++){r=.9*r+.1*(Math.random()*2-1);a[i]=r}
   const src=ac.createBufferSource();river=ac.createGain();river.gain.value=0
   src.buffer=b;src.loop=true;src.connect(river).connect(ac.destination);src.start()
  }
  if(river)river.gain.setTargetAtTime(live&&soundOn&&!document.hidden?.115:0,ac.currentTime,.12)
 }
 function beach(u,dt,tm){
  const stillWater=s.notary&&!s.returned,clock=stillWater?0:tm
  if(clock)for(let i=1;i<180;i++){
   const f=(clock*1.6+i*.621)%1,a=435+i*53%620
   g.fillStyle='rgba(195,225,249,'+(.18*sin(pi*f))+')'
   g.fillRect(a-7*f,280+(a-435)*.05+50*f*f,1+i%2,3+f*4)
  }
  sign('‹  Ponte',180,481)
  if(!s.saw&&oldSpeed&&!speed&&!action&&!nextLine&&!turn){
   mark('saw');extra=t;line('Ah. Anche tu hai problemi con i comandi.')
  }
  offset=t-extra<.88?dir*33*sin((t-extra)*pi/.88):0
  if(s.pup&&!s.united&&!s.waiting){
   if(speed&&dir>0)s.dogX=clamp(u-165,s.dogX,1060)
   if(speed&&dir<0&&u>s.dogX+20){mark('waiting');line('Si è fermato. Mi sta aspettando.')}
  }
  if(s.united&&!s.notary&&abs(u-782)<34&&t-bind>1.6&&!nextLine){
   target=x;speed=0;action=null;encounter()
  }
  const pos=s.united?u+70:s.dogX,frameDog=s.united?speed:!s.waiting&&dir>0&&speed
  items[3].v[0]=u+offset
  if(s.pup&&!s.returned){items[4].v[0]=pos;items[4].v[1]=585+lift;items[3].v[1]=665+lift;items[3].v[3]=37}
  g.save();g.beginPath();g.moveTo(0,540)
  for(let i=0;i<catWidth+6;i+=4)g.lineTo(i,540+3*sin(i*.091)+4*cos(i*.03)+1.4*sin(i*1.43))
  g.lineTo(catWidth,730);g.lineTo(0,730);g.closePath();g.clip()
  g.drawImage(scenes[3],0,458,catWidth,440)
  g.globalAlpha=.29;g.fillStyle='#05192b';g.fillRect(0,530,catWidth,198)
  g.save();g.globalAlpha=.84;g.translate(u+offset,544);g.scale(.76,-.665)
  if(t-bind<1.6)g.drawImage(kneel,-72,-166,166,166)
  else drawBen(0,0)
  g.restore()
  if(s.pup&&(!s.returned||t-fade<1.2)){
   g.globalAlpha=clamp((t-ring)*2)*(s.returned?clamp(1-(t-fade)/1.2):1)
   canine(pos,558,frameDog?Math.floor(phase*8)%4:5,.245,1,false)
   if(s.united)g.drawImage(bell61,pos+5,590,19,14)
  }
  if(stillWater||t-fade<1.5){
   g.globalAlpha=stillWater?clamp((t-meeting)*2):clamp(1-(t-fade)/1.5)
   g.translate(540,546);g.scale(1,-1);g.drawImage(props,65,20,395,993,-36,-174,70,174);g.scale(1,-1);g.translate(-540,-546)
  }
  g.globalAlpha=1
  m.drawImage(canvas,0,0)
  for(let y=600;y<810;y+=3){
   const wave=stillWater?0:sin(y*.17+clock*2.7)*1.3+sin(y*.038-clock*2)*1.8
   g.drawImage(mirror,0,y,1440,3,scrollXbar+wave,y*724/810-lift,vw,3*724/810+.3)
  }
  g.restore()
  if(s.returned){
   const q=clamp((t-fade-1)*.92)
   const drop=clamp((t-fade-2.05)*3.3),cx=1100-125*q
   if(!delivered&&drop>=1){
    delivered=true;refresh()
    if(!nextLine)line('Bravo… Che cos’hai portato?')
   }
   g.save();g.globalAlpha=q;g.translate(cx,517+22*(1-q));g.scale(1,-1)
   canine(0,0,q<1?Math.floor(q*9)%4:5,.25,-1,false);g.restore()
   if(!s.deposito){
    g.save();g.globalAlpha=q;g.translate(cx-47-20*drop,469+40*drop*drop);g.rotate(-.27+1.6*(1-drop))
    g.lineWidth=2;g.strokeStyle='#ddba86';g.beginPath();g.ellipse(-23,0,12,5,0,0,pi*2);g.stroke()
    g.fillStyle='#f8d999';g.fillRect(-14,-10,40,20);g.fillStyle='#62351e';g.font='bold 10px Georgia';g.fillText('Pio IX',-9,3);g.restore()
   }
  }
  if(tm)for(let j=0;j<20;j++){
   g.fillStyle='rgba(246,236,132,'+(.4+.37*sin(tm+j*7))+')'
   g.fillRect(45+j*87+9*sin(tm+j),400+36*cos(j*22+tm*.5),2,2)
  }
 }
 function frame(dt){
  if(room===6)target=865/143
  if(room===5)target=min(target,lakeLimit/143)
  if(room===4)target=min(target,1030/143)
  animate(dt)
  if(room===2){
   lift+=((s.pup?0:159*clamp((565-x*143)/250))-lift)*(1-Math.exp(-dt*5))
   ;[481,319,176,622].forEach((v,i)=>items[i].v[1]=v+lift)
  }
  const u=x*143,tm=$('#ambient').checked?t:0,base=room===2?513:room===5?592:606
  scrollXbar+=(clamp(u-vw*.47,0,catWidth-vw)-scrollXbar)*(1-Math.exp(-dt*6))
  g.save();g.scale(canvas.width/vw,canvas.height/724);g.translate(-scrollXbar,lift)
  g.drawImage(scenes[room],0,room===2?-167:0,catWidth,724)
  if(room===2)beach(u,dt,tm)
  if(room===4)drawMaria(tm)
  if(!room)upper(u,dt)
  if(room!==6){
  shadow(u+15,base,73,7,.55);shadow(u,base,35,5,.65)
  g.save();g.translate(u,base)
  if(room===2&&t-bind<1.6)g.drawImage(kneel,-55,-126,126,126)
  else{g.scale(.76,.76);drawBen(0,0)}
  g.restore()}else sign('Castello della Rancia   ·   Anteprima',scrollXbar+vw/2,640)
  oldSpeed=speed
  if(room===5)drawLake(u,tm)
  if(tm&&t-change<.28){g.fillStyle='rgba(9,15,37,'+(1-(t-change)/.28)+')';g.fillRect(scrollXbar,0,vw,724)}
  g.translate(0,-lift);Luce.scenery(true);g.restore();streetSound();sound(room===2&&(!s.notary||s.returned))
  if(t>talkUntil&&!$('#choices').childElementCount)$('#say').textContent=''
  else if(who)place($('#say'),...streetPoint(who===maria?1120:who===devil?540:u,who===maria?392:who===devil?427:base-206+lift))
  if(!wheel.hidden)positionWheel()
 }
 const lady=img('maria67'),maria={stop:0},sheet=document.createElement('canvas'),lakeLimit=1360
 let searching=-10,near=false,nTrips=0
 function prepareLady(){
  sheet.width=1536;sheet.height=1024
  const c=sheet.getContext('2d');c.drawImage(lady,0,0,1536,1024)
  const im=c.getImageData(0,0,1536,1024),d=im.data
  for(let i=0;i<d.length;i+=4)d[i+3]*=clamp((225-min(d[i],d[i+1],d[i+2]))/32)
  c.putImageData(im,0,0)
 }
 function drawMaria(tm){
  if(!s.pencil){
   g.save();g.translate(1393,479);g.rotate(-.16)
   g.fillStyle='#452c20';g.fillRect(-28,-3,56,7);g.fillStyle='#ffb42c';g.fillRect(-27,-2,49,4)
   g.fillStyle='#db5640';g.fillRect(22,-2,5,4);g.restore()
  }
  const age=t-searching,out=age<3.6,returning=age>1.8
  const k=out?clamp((returning?3.6-age:age)/1.32):0
  const j=out?(age<.22||age>3.38?3:4+Math.floor(age*6)%2):age<6?2:who===maria&&maria.stop>t?1:0
  const u=1120+133*k,h=out?153:124
  g.save();g.globalAlpha=clamp((1-k)*4)
  shadow(u,597-24*k,56,6,.72);g.translate(u,597-24*k);g.scale(j===0||out&&!returning?-1:1,1)
  g.drawImage(sheet,j%3*512,j>=3?512:0,512,512,-h*(j===1||j===2?.565:.5),-h+2+sin(tm*3)*.65,h,h)
  g.restore()
 }
 function drawLake(u,tm){
  if(tm)for(let i=0;i<60;i++){
   g.fillStyle='rgba(255,215,145,'+(.18+.13*sin(tm*3+i))+')'
   g.fillRect(196+i*77%900+sin(tm+i)*5,288+i*37%83,12+i%14,1.3)
  }
  g.fillStyle='rgba(10,12,34,'+(.53*clamp((u-950)/410))+')';g.fillRect(0,0,catWidth,724)
  if(u<1190)near=false
  if(u>1310&&!near){
   near=true
   line(['Questo posto è inutile.','Confermo. Sempre inutile. I rovi, però, hanno fatto strada.','È inutile. Il sentiero è stato restituito alla cittadinanza. La cittadinanza dei ricci.','Inutile. E pensare che basterebbe un decespugliatore.'][nTrips++%4])
  }
 }
 function extraInventory(){
  function slot(id,label,icon,fn){
   if($('#'+id))return
   let b=document.createElement('button');b.id=id;b.dataset.label=b.ariaLabel=label;b.innerHTML=icon;b.onclick=fn;$('#tray').append(b)
  }
  if(s.pencil&&!s.rubbed)slot('pencil67','Matita da falegname','<span style="font-size:2em;color:#ffcd75">✎</span>',rub)
  if(s.rubbed)$('#pencil67')?.remove()
  if(s.contract)slot('copy67','Seconda copia',glyph('read'),readCopy)
 }
 function present(){
  if(s.contract)return line('Ho ritirato tutto. A parte la mia dignità, che non aveva il talloncino.')
  if(!s.metMaria)return talkMaria()
  if(s.rubbed)return talkMaria()
  if(s.slip)return rub()
  sequence([[ben,'Ho questo. Era di mio nonno.'],[maria,'Il numero è andato via. Dove l’hai tenuto?'],[ben,'Nel Chienti. Solo per un po’.'],[maria,'Tuo nonno mi faceva scrivere sulla carta doppia. Senti col dito.'],[ben,'Ci sono dei solchi. Come quando da piccolo ricalcavo le monete.'],[maria,'E con che le ricalcavi?']],()=>mark('slip'))
 }
 function talkMaria(){
  if(t-searching<3.6)return line('Ho sentito franare il reparto casalinghi.')
  if(!s.metMaria)return sequence([[ben,'Maria de Pio IX?'],[maria,'Maria basta. Quell’altro è morto.'],[ben,'Vorrei entrare.'],[maria,'Anch’io. Che te serve?'],[ben,'Cerco una cosa che ha lasciato mio nonno.'],[maria,'Sei il nipote di quello che s’è portato via la testa e ha lasciato qui il resto. Hai la ricevuta?']],()=>mark('metMaria'))
  if(s.contract)return sequence([[ben,'Se qualcuno mi cerca, non sono mai stato qui.'],[maria,'Allora potevi pure non firmare.']])
  const rows=[]
  if(!s.slip)rows.push(['Le mostro il cartellino.',present])
  if(s.slip&&!s.rubbed)rows.push(['Come faccio a leggere i solchi?',()=>say(maria,'Mi serve una matita morbida. Ne avevo una fra le parole crociate.',5)])
  if(s.rubbed&&!s.hat)rows.push(['Ritiro il deposito 47.',()=>{
   searching=t;mark('hat');say(maria,'Quarantasette? Aspetta. Sta dietro alle cose che tengo a portata di mano.',4)
  }])
  if(s.hat&&!s.receipt)rows.push(['Che cosa c’è nella busta?',()=>sequence([[maria,'Due cappelli di feltro. Uno è di tuo nonno. L’altro l’ha lasciato un signore elegantissimo.'],[ben,'Facciamo il primo che capita?'],[maria,'Il primo che capita? È quello che ha detto lui. Quale portava tuo nonno il giorno della foto?']],()=>mark('receipt'))])
  if(s.receipt&&!s.detail)rows.push(['Posso riguardare la foto?',()=>line('Ce l’ho nella tracolla. La foto del bar con Ada.')])
  if(s.detail&&!s.signed)rows.push(['So quale cappello cercare.',chooseHat])
  if(s.signed)rows.push(['Vorrei esaminare la fodera.',lining])
  rows.push(['Come fa a trovare le cose?',()=>sequence([[maria,'Le metto in ordine di quando me le chiedono.'],[ben,'E se non gliele chiedono mai?'],[maria,'Quelle stanno davanti.']])],['Torno tra poco.',()=>line('Meglio uscire prima che mi metta in ordine.')])
  menu(maria,'Dimmi, fijo.',rows)
 }
 function rub(){
  move(x)
  if(room!==4)return line('Meglio usarla da Maria.')
  if(!s.slip)return line('Una matita spuntata. Ottima per scrivere in grassetto.')
  if(!s.pencil)return line('Per far risaltare i solchi mi serve una matita.')
  if(s.rubbed)return line('Deposito 47.')
  const d=document.createElement('dialog');d.id='finder'
  d.innerHTML='<header>Ricevuta di deposito<button aria-label="Chiudi">×</button></header><canvas width="600" height="210" style="position:static;width:100%;height:auto;margin:1em 0;touch-action:none;cursor:crosshair"></canvas><footer>Passa la matita sul foglio.</footer>'
  $('main').append(d);const c=d.querySelector('canvas'),a=c.getContext('2d')
  d.onclose=()=>d.remove();d.querySelector('button').onclick=()=>d.close()
  a.fillStyle='#edcc94';a.fillRect(0,0,600,210);a.font='bold 30px Georgia';a.fillStyle='#775035';a.fillText('MARIA   •   Deposito n.',25,55)
  const seen=new Set()
  function scratch(e){
   if(e.type==='pointermove'&&!e.buttons)return
   const box=c.getBoundingClientRect(),u=(e.clientX-box.left)*600/box.width
   for(let j=0;j<12;j++)if(abs(j*50+25-u)<76){
    seen.add(j);a.save();a.beginPath();a.rect(j*50,77,50,113);a.clip()
    a.fillStyle='#534b43';a.fillRect(j*50,77,50,113)
    a.strokeStyle='#c8c0aa44'
    for(let i=-100;i<700;i+=4){a.beginPath();a.moveTo(i,77);a.lineTo(i+70,190);a.stroke()}
    a.fillStyle='#f9dfae';a.font='bold italic 66px Georgia';a.fillText('47    •    Feltro',88,157);a.restore()
   }
   if(seen.size>=10&&!s.rubbed){
    mark('rubbed');d.querySelector('footer').textContent='47   •   Feltro'
    d.querySelector('button').ariaLabel=d.querySelector('button').textContent='Fatto';line('Quarantasette. Nonno aveva depositato del feltro?')
   }
  }
  c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);scratch(e)};c.onpointermove=scratch;d.showModal()
 }
 function inspectPhoto(){
  move(x)
  if(!s.receipt)return line('Nella vetrina del bar nonno è in due posti insieme.')
  sequence([[ben,'Quello seduto accanto ad Ada ha il cappello in testa.'],[ben,'Quello che scatta la foto se l’è tolto per salutare. Fra Mario me l’aveva detto.'],[ben,'Sul bordo interno… due punti di filo rosso. Glieli cucì nonna dopo che se lo scambiarono a un funerale.']],()=>mark('detail'))
 }
 function chooseHat(){
  menu(maria,'Come lo riconosco?',[
   ['Ha la tesa larga.',()=>line('Come tutti e due. Ottimo, Ben.')],
   ['Due punti rossi all’interno.',()=>sequence([[maria,'Me li ricordo. Tua nonna cuciva col filo da pesca.'],[ben,'Posso prenderlo?'],[maria,'Prima la firma. Me lo lasciò per il nipote, mica per il primo che passa.']],signReceipt)],
   ['Lo porta ancora l’uomo al bar.',()=>line('Quello non si è tolto il cappello. Neanche per salutare.')]])
 }
 function signReceipt(){
  menu(maria,'Firma qui per il ritiro del cappello. Solo il cappello, eh.',[['Ben Detto, nipote del depositante.',()=>{mark('signed');cue(337);sequence([[ben,'Ma pesa.'],[maria,'E certo. Tuo nonno ci teneva dentro tutti i pensieri.'],[ben,'La fodera scricchiola.']],lining)}],['Aspetti un attimo.',()=>line('La penna scrive anche sul foglio sotto. Carta carbone.')]])
 }
 function lining(){
  menu(ben,'Dentro il cappello…',[['Tiro i due punti rossi.',()=>{mark('contract');readCopy()}],['Scuoto il cappello.',()=>line('Una lira. Adesso posso comprarmi il 1978.')],['Lo rimetto giù.',()=>line('La carta è cucita dentro.')]])
 }
 function readCopy(){
  move(x)
  sequence([[ben,'«Settembre 2001. Appendice al fascicolo del 1994. Seconda copia.»'],[ben,'«Il sottoscritto si obbliga a non fare ritorno a Tolentino…»'],[ben,'«In cambio, il nome di mio nipote verrà cancellato dal registro.»'],[ben,'Qui manca un pezzo. È rimasto solo il bordo del timbro.'],[ben,'«Allegato B. Castello della Rancia». Lo stesso posto della lastra della torre.'],[ben,'Un momento. Sotto la firma di nonno è comparsa la mia.'],[maria,'Leggi la riga, cocco.'],[ben,'«Ricevuta per un cappello». Mai stato così contento di leggere le scritte piccole.']])
 }
 function extraNote(){
  line(room===5?'Una gita al lago. Posso tornare in città dalla mappa.':room===6?'Qui devo cercare l’allegato B.':s.contract?'L’allegato B è alla Rancia.':s.signed?'La fodera del cappello scricchiola.':s.receipt?'Chi dei due si toglieva il cappello? Ho la foto nella borsa.':s.rubbed?'Maria conosce il numero del deposito.':s.slip?'La carta conserva il segno della scrittura.': 'Devo mostrare a Maria il cartellino trovato sulla ghiaia.')
 }
 function extraItems(){
  if(room===4)items=[
   obj('Maria de Pio IX',[1120,538,58,66],974,()=>[['speak','Parla',talkMaria],see(()=>line('Sta facendo la guardia all’unico metro quadro libero.')),['stamp','Mostra il cartellino',present]]),
   obj('Giornali',[1365,516,61,52],1020,()=>[see(()=>line('Un cruciverba del 1974. La matita è ancora a pagina due.')),...(s.pencil?[]:[['take','Prendi la matita',()=>{mark('pencil');line('La gomma è finita. Evidentemente era difficile.')} ]])]),
   obj('Orologi',[1274,354,100,77],998,()=>[['listen','Ascolta',()=>line(s.signed?'Si sono fermati tutti quando ho firmato.':'Nessuno va d’accordo con gli altri. Sembrano i tre bar del viale.')]]),
   obj('Porta della bottega',[1148,313,57,79],960,()=>[['enter','Entra',()=>line('Dietro la porta c’è un armadio. Dietro l’armadio, probabilmente, un’altra porta.')]]),
   obj('Gerani',[863,475,61,71],757,()=>[see(()=>line('Questi almeno sono fuori. Fra Mario approverebbe.'))])]
  if(room===5)items=[
   obj('Lago delle Grazie',[668,315,226,52],704,()=>[see(()=>line('Che bel posto. Peccato che per arrivarci serva essere un pesce.'))]),
   obj('Tavolo da picnic',[884,462,135,66],791,()=>[['seat','Siediti',()=>line('Il tavolo è prenotato. Da una famiglia di formiche. Dal 1998.')]]),
   obj('Bacheca',[1240,364,71,107],1152,()=>[['read','Leggi',()=>line('«Prossima riapertura». Il vento s’è portato via l’anno. O il secolo.')]]),
   obj('Rovi',[1510,424,146,153],lakeLimit,()=>[see(()=>line('Un posto inutile. Per me. Le more hanno fatto una scelta di vita.')),['enter','Prova a passare',()=>line('Inutile. Qui l’unica cosa che va avanti è la vegetazione.')]])]
  if(room===6)items=[obj('Castello della Rancia',[930,347,274,150],865,()=>[see(()=>line('La sala della foto dev’essere lassù. Fine dell’anteprima.'))])]
 }

 async function start(){
  avenue=true;entering=false;$('#closeup').hidden=true
  $('#noteBook').hidden=false;$('#noteBook').onclick=note
  $('#tape').onclick=()=>{move(x);line('La voce di nonno. «Se ti vedi da solo, torna indietro.»')}
  $('#photo').onclick=inspectPhoto
  $('#flyer').onclick=()=>{move(x);line('La carta non va d’accordo con l’acqua.')}
  $('main').classList.add('viale');$('#voices').parentElement.hidden=false
  await Promise.all([ready,...Object.values(scenes).map(im=>im.decode()),dog.decode(),props.decode(),kneel.decode(),lady.decode()])
  prepareLady();canvas.width=1440;canvas.height=810;stage.style.backgroundImage='none'
  const requested=query.get('vista')
  const j=requested==='lago'?5:requested==='rancia'&&(freeMap||s.contract)?6:requested==='maria'&&(s.deposito||freeMap)?4:requested==='ponte'?0:freeMap&&requested==='spiaggetta'||s.room===2||s.room===3?2:0
  if(preview){visit(2,782);encounter()}else visit(j)
  inventory();requestAnimationFrame(tick)
 }
 start().catch(e=>{console.error(e);$('#tip').hidden=false;$('#tip').textContent='Ricarica il ponte.'})
 return {frame,travel}
})():null
