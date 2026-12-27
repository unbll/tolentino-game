'use strict'
const Ponte=bridge?(()=>{
 const s=evidence.ponte??={},scenes=['deck64','bank64','shore64','water64'].map(img),dog=img('cane61'),props=img('props64')
 const devil={stop:0},mask=document.createElement('canvas'),mc=mask.getContext('2d'),mirror=document.createElement('canvas'),m=mirror.getContext('2d')
 mask.width=mask.height=512;mirror.width=1440;mirror.height=810
 let room=0,shadowX=280,step=0,change=-5,meeting=-10,fade=-10,ring=-10
 const line=str=>say(ben,str,5),see=fn=>['see','Guarda',fn],bell=['bell','Suona la campanella',summon]
 const obj=(n,v,at,actions)=>({n,v,get x(){return at?at/143:x},get actions(){return actions()}})
 function mark(key){s[key]=true;saveStation();refresh();inventory()}
 function unlock(key,name){
  if(s[key])return
  s[key]=true;saveStation()
  if(!freeMap)stationAlert('Ponte del Diavolo · Nuova vista',name)
 }
 function visit(j,at=[348,220,305,745][j]){
  closeTalk();bagOpen(false);Luce.clear();room=j;catWidth=j===3?vw:1942*724/809
  x=target=at/143;turn=action=null;speed=0;dir=1;change=t
  scrollXbar=clamp(at-vw*.47,0,catWidth-vw)
  s.room=j;saveStation();refresh()
  canvas.ariaLabel=document.title='Ben Detto · '+['Ponte del Diavolo','Parco fluviale','Spiaggetta del Chienti','Il riflesso'][j]
  if(j===3&&!s.riverDog)line('Mi vedo da solo. Nonno ha detto di tornare indietro.')
 }
 function photo(){
  move(x)
  const el=document.createElement('dialog');el.id='finder'
  el.innerHTML='<header><strong>La fotografia votiva</strong><button aria-label="Chiudi">×</button></header><canvas width="912" height="744" style="position:static;display:block;width:auto;height:min(46vh,37cqw);margin:.6em auto"></canvas><footer><button>Gira la foto</button></footer>'
  $('main').append(el)
  const c=el.querySelector('canvas'),a=c.getContext('2d')
  let back=false
  function draw(){
   a.clearRect(0,0,912,744)
   if(!back)return a.drawImage(props,580,153,912,744,0,0,912,744)
   a.fillStyle='#edd6a8';a.fillRect(8,10,894,720);a.strokeStyle='#976d40';a.strokeRect(29,31,852,677)
   a.fillStyle='#4b3329';a.textAlign='center';a.font='italic 49px Georgia'
   ;['Per grazia ricevuta.','Per essere tornati in due.','','Sul ponte voleva il primo.','Al ritorno gli abbiamo dato','due passi, un solo rumore.'].forEach((l,i)=>a.fillText(l,456,126+i*80))
   a.font='bold 34px Georgia';a.fillText('Tolentino, 1894',456,653);mark('dedication')
  }
  c.onclick=el.querySelector('footer button').onclick=()=>{back=!back;draw();cue(390)}
  el.querySelector('header button').onclick=()=>el.close()
  el.onclose=()=>{el.remove();line(s.dedication?'1894. Nonno non era ancora nato. Il cane invece è venuto benissimo.':'Quel cane lo conosco. L’uomo col berretto, no.')}
  draw();el.showModal()
 }
 function slot(id,name,art,fn){
  if($('#'+id))return
  const b=document.createElement('button');b.id=id;b.dataset.label=b.ariaLabel=name;b.append(art)
  art.style.cssText='position:static;width:95%;height:auto';b.onclick=fn;$('#tray').append(b)
 }
 function inventory(){
  slot('bronzo64','Campanella',bell61.cloneNode(),()=>{move(x);summon()})
  if(s.wire&&!s.print){
   const c=document.createElement('canvas');c.width=c.height=64
   const a=c.getContext('2d');a.strokeStyle='#ffdc8d';a.lineWidth=5;a.lineCap='round';a.stroke(new Path2D('M8 57L44 13Q58 0 57 19L51 25'))
   slot('wire64','Filo di ferro',c,()=>{move(x);if(room===0)move(981/143,hook);else line('Lungo, sottile e già piegato a uncino. Un furto con scasso in formato tascabile.')})
  }
  if(s.print){
   $('#wire64')?.remove()
   const c=document.createElement('canvas');c.width=228;c.height=186;c.getContext('2d').drawImage(props,580,153,912,744,0,0,228,186)
   slot('voto64','Foto votiva',c,photo)
  }
 }
 function summon(){
  ring=t;cue(1130)
  if(room===1||room===2)return line('Il suono torna dall’acqua. Il cane, per ora, si tiene all’asciutto.')
  if(room===3){
   if(!s.riverDog){mark('riverDog');return chat([[ben,'Eccoti.'],[ben,'Se tu sei lì sotto… chi ho lasciato a dormire al chiostro?']])}
   return together()
  }
  if(!s.trail){mark('trail');return chat([[ben,'Ehi. Quella è la tua ombra.'],[ben,'Per il resto del cane devo fare domanda in Comune?']])}
  line('Si siede sempre sotto l’edicola. Stavolta vuole che guardi.')
 }
 function parapet(){
  unlock('park','Parco fluviale')
  line('Da quassù vedo solo schiuma. Dal parco si arriva alla spiaggetta, oltre la cascata.')
 }
 function shrine(){
  if(s.print)return photo()
  if(!s.trail)return line('Qualcosa tintinna dietro la grata. La campanella è qui nella mia borsa. Come fa a rispondermi?')
  mark('grille');unlock('park','Parco fluviale')
  chat([[ben,'Una foto nella fessura. Il muso del cane indica l’angolo piegato.'],[ben,'Le dita non passano. Ci vorrebbe qualcosa di lungo e sottile, piegato in punta.'],[ben,'Praticamente io, senza le spalle.']])
 }
 function hook(){
  if(!s.grille)return shrine()
  if(!s.wire)return line('Se allungo ancora il braccio, devo lasciare qui una spalla.')
  mark('print');cue(570)
  chat([[ben,'Aggancio la piega… piano…'],[ben,'È venuta via. Con buona pace della soprintendenza.']],photo)
 }
 function board(){
  chat([[ben,'«Il costruttore pretese l’anima del primo che avesse attraversato il ponte.»'],[ben,'«Gli abitanti mandarono avanti un cane.»'],[ben,'«Il popolo, con grande astuzia, fu salvo.»'],[ben,'La didascalia l’ha scritta uno di quelli che è passato per secondo.']],()=>mark('legend'))
 }
 function together(){
  if(s.pact)return line('Due passi, un solo rumore. Adesso lui cammina al mio fianco.')
  if(!s.legend)return line('Guarda il cartello nel parco. Vorrei avere la sua vista. O i suoi occhiali.')
  if(!s.print)return line('Guarda in alto, verso l’edicola. Ha lasciato qualcosa lassù.')
  if(!s.dedication)return line('L’uomo nella foto e il cane sono affiancati. Chissà se dietro c’è una data.')
  menu(ben,'Chi passa per primo?',[
   ['Lo chiamo e lo mando avanti.',()=>line('Si pianta. Giusto. Questa l’ha già sentita.')],
   ['Passo io. Lui aspetta.',()=>line('Mi afferra i pantaloni. La scorsa volta qualcuno dev’essere passato al posto suo.')],
   ['Gli porgo la mano. Insieme.',()=>{mark('pact');meeting=t;clink();chat([[ben,'Un passo io. Un passo tu.'],[ben,'Un solo rumore.'],[devil,'Hai gli occhi di tuo nonno.'],[ben,'E lei ha un modo veramente discutibile di attaccare bottone.'],[devil,'Anche il suo umorismo.'],[ben,'Era la parte meno costosa dell’eredità.']],questions)}],bye])
 }
 function questions(){
  const rows=[]
  if(!s.grand)rows.push(['Dov’è mio nonno?',()=>chat([[devil,'È tornato a prendere il cane. Si è offerto di passare per primo.'],[ben,'Ma lei aveva già il cane.'],[devil,'Io avevo un cane. Lui aveva un amico. Una differenza su cui ho campato per secoli.']],()=>mark('grand'))])
  if(!s.mayor)rows.push(['Che cosa ha promesso al sindaco?',()=>chat([[devil,'Una città senza una sola voce contraria.'],[ben,'Gli bastava disattivare i commenti.'],[devil,'Lui voleva che nessuno fosse scontento. Il resto è una mia interpretazione.']],()=>mark('mayor'))])
  if(s.grand)rows.push(['E cosa ha lasciato a lei?',()=>chat([[devil,'Qualcosa di molto più prezioso.'],[ben,'Cosa?'],[devil,'Te.']],()=>{mark('ending');fade=t})])
  rows.push(bye);menu(devil,'Hai una domanda, Ben?',rows)
 }
 function note(){
  move(x)
  line(s.ending?'Nonno è tornato per il cane. Il Notaio aspettava me.':s.pact?'Il Notaio è ancora nel fiume.':s.print&&!s.dedication?'Ho una vecchia foto. Sul davanti nessuna data.':s.grille&&!s.print?s.wire?'Il filo ha la forma giusta per passare tra le sbarre.':'Dalla grata spunta appena un angolo della foto.':!s.trail?'Sento dei passi tra i punti luce.':'L’ombra del cane, il parco e il riflesso. Che cosa mi manca?')
 }
 function refresh(){
  if(room===0)items=[
   obj('Porta del ponte',[159,340,104,197],310,()=>[see(()=>line('Da piccolo la disegnavo con i denti. Avevo capito male la parola merli.')),['listen','Ascolta',()=>line('Passi. I miei hanno smesso da un pezzo.')]]),
   obj('Parapetto',[672,500,130,54],602,()=>[['see','Affacciati',parapet],bell]),
   obj('Edicola',[1100,390,77,91],981,()=>[see(shrine),...(!s.trail?[bell]:!s.print?[['take',s.wire&&s.grille?'Usa il filo':'Prendi',hook]]:[])]),
   obj('Luce sul muro',[1575,518,60,45],1450,()=>[see(()=>line('Una lampada per ogni ombra. Ne avanza una.')),bell])]
  if(room===1)items=[
   obj('La leggenda',[395,413,97,81],512,()=>[['read','Leggi',board],see(()=>line('La targhetta del restauro è più grande di quella del monumento.'))]),
   obj('Panchina del parco',[717,522,95,48],831,()=>[see(()=>line(s.wire||s.print?'La panchina ha smesso di pungere.':'Un filo di ferro sporge tra due assi. Ecco perché è sempre libera.')),['seat','Riposa',()=>line(s.wire||s.print?'Se mi siedo ora devo aspettare la primavera per rialzarmi.':'Ahia! Qualcuno ha legato le assi col fil di ferro.')]]),
   obj('Sentiero per la spiaggetta',[1350,493,137,63],1352,()=>[['enter','Vai alla spiaggetta',()=>{unlock('beach','Spiaggetta');visit(2)}],['listen','Ascolta',()=>line('Dopo la cascata, il silenzio. Poi un tintinnio.')]])]
  if(room===2)items=[
   obj('Sentiero del parco',[181,664,78,40],225,()=>[['exit','Torna al parco',()=>visit(1,1352)]]),
   obj('Ramo incagliato',[615,460,125,39],577,()=>[see(()=>line('Un bastone perfetto per giocare a riporta. Se ne sta lì da anni, in attesa di un volontario.')),['volume','Fischia',()=>{whistle([.12,.12,.43]);line('Lo sento abbaiare. Ma la riva è deserta.')}]]),
   obj('Ciottoli',[820,580,59,39],860,()=>[see(()=>line('Una fila di impronte. Finisce dove comincia l’acqua.')),['touch','Lancia un sasso',()=>{cue(255);ring=t;line('Tre rimbalzi. Nonno ne faceva quattro anche col portafogli.')}]]),
   obj('Acqua calma',[1190,573,131,39],1205,()=>[['zoom','Affacciati',()=>{unlock('water','Il riflesso');visit(3)}],['listen','Ascolta',()=>line('Sento un respiro. Provo a trattenere il mio… Continua.')]])]
  if(room===3)items=[
   obj('Spiaggetta',[236,659,140,48],0,()=>[['exit','Torna sulla ghiaia',()=>visit(2,1205)]]),
   obj('Il mio riflesso',[745,380,67,125],745,()=>[see(()=>line('Ho le occhiaie anche nell’acqua. Speravo che almeno lui dormisse.')),bell])]
  if(room===0&&s.trail)items.push(obj('Ombra del cane',[shadowX,522,50,37],965,()=>[see(()=>line('Il muso indica la grata.')),bell]))
  if(room===1&&!s.wire&&!s.print)items.unshift(obj('Filo di ferro',[646,504,30,26],574,()=>[['take','Prendi',()=>{mark('wire');line('Un’estremità è già a uncino. L’altra è già nel mio dito.')}],see(()=>line('È attorcigliato a un chiodo.'))]))
  if(room===3&&s.riverDog)items.push(obj('Cane nel riflesso',[555,344,77,68],745,()=>[['heart','Chiama',together],see(()=>line('Muove le zampe solo quando muovo i piedi.'))]))
  if(room===3&&s.pact&&!s.ending)items.push(obj('Il Notaio',[355,402,75,151],745,()=>[['speak','Parla',questions]]))
  labels.replaceChildren();lastLayout=''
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
  if(!s.print){
   g.save();g.translate(1084,454);g.rotate(-.16)
   g.drawImage(props,580,153,912,744,-16,-13,32,26)
   g.fillStyle='#452314';g.fillRect(-6,-18,3,33);g.fillRect(9,-18,3,33);g.restore()
  }
  const goal=s.trail?1063:clamp(u-dir*111,320,1560)
  const d=goal-shadowX,dx=clamp(d,-dt*280,dt*280)
  shadowX+=dx;step+=abs(dx)
  const light=Math.max(...[336,675,1104,1580].map(v=>clamp(1-abs(v-shadowX)/158)))
  const seated=s.trail&&abs(d)<5
  g.save();g.globalAlpha=s.trail?.78:.7*light
  canine(shadowX,557,seated?5:abs(d)>4?Math.floor(step/15)%4:4,.234,d< -4?-1:1,true)
  g.restore()
  if(s.trail)items[4].v[0]=shadowX
  if(!s.heard&&u>560&&speed&&!nextLine){
   s.heard=true;saveStation();cue(935)
   line('Quattro passi per ogni due dei miei. O siamo in tre o qualcuno ha il doppio delle gambe.')
  }
 }
 function lower(tm){
  if(room===1&&!s.wire&&!s.print){
   g.save();g.lineWidth=2;g.strokeStyle='#ffdc8d'
   g.stroke(new Path2D('M632 492Q641 482 642 494L654 520Q668 524 664 513'))
   g.fillStyle='#fff9d8';g.globalAlpha=.5+.46*sin(tm*3);g.fillRect(638,488,4,4);g.restore()
  }
  if(!tm)return
  for(let i=1;i<188;i++){
   const f=(tm*1.6+i*.621)%1,beach=room===2
   const a=beach?435+i*53%620:530+i*53%1090
   g.fillStyle='rgba(195,225,249,'+(.18*sin(pi*f))+')'
   g.fillRect(a-7*f,(beach?446+(a-435)*.05:407)+(beach?50:34)*f*f,1+i%2,3+f*4)
   g.fillStyle='rgba(249,194,90,'+(.16+.13*sin(tm*2+i))+')'
   g.fillRect(500+i*47%920,(beach?556:459)+i*23%(beach?47:48),6+i%16,1)
  }
  if(room===2&&t-ring<1.6){
   const f=(t-ring)/1.6;g.strokeStyle='rgba(255,235,180,'+(1-f)+')'
   g.beginPath();g.ellipse(1110,574,104*f,21*f,0,0,pi*2);g.stroke()
  }
 }
 function reflected(u,tm){
  g.drawImage(scenes[3],0,0,vw,724)
  const v=u,dogPos=v-181
  items[1].v[0]=v
  g.save();g.globalAlpha=.88;g.translate(v,259);g.scale(.97,-.97);drawBen(0,0);g.restore()
  if(s.riverDog){
   items[2].v[0]=dogPos
   g.save();g.globalAlpha=.93
   canine(dogPos,264,speed?Math.floor(phase*8)%4:5,.39,1,false);g.restore()
  }
  const active=s.pact&&!s.ending
  if(active||t-fade<1.6){
   g.save();g.globalAlpha=active?clamp((t-meeting)*1.6):clamp(1-(t-fade)/1.6)
   g.translate(351,239);g.scale(1,-1)
   g.drawImage(props,65,20,395,993,-64,-314+sin(tm*2)*2,125,314);g.restore()
  }
  m.drawImage(canvas,0,0)
  for(let y=0;y<780;y+=4){
   const ripple=sin(y*.17+tm*2.7)*1.6+sin(y*.038-tm*2)*2.1
   const fx=clamp(1-(t-fade)/1.6)*sin(y*.12+tm*8)*26
   g.drawImage(mirror,0,y,1440,4,ripple+fx,y*724/810,vw,4*724/810+.24)
  }
  if(tm)for(let i=0;i<3;i++){
   const f=(tm*.32+i/3)%1
   g.strokeStyle='rgba(255,214,139,'+(.33*(1-f))+')'
   g.beginPath();g.ellipse(s.riverDog?dogPos:v,296,145*f,36*f,0,0,2*pi);g.stroke()
  }
  g.save();g.fillStyle='#ffe2a2';g.font='bold 19px Georgia';g.shadowColor='#030718';g.shadowBlur=5
  g.fillText('‹  Spiaggetta',192,671);g.restore()
 }
 function frame(dt){
  if(room===3)target=clamp(target,(s.pact?690:352)/143,1025/143)
  animate(dt)
  const u=x*143,tm=$('#ambient').checked?t:0,base=room===2?676:606
  scrollXbar+=(clamp(u-vw*.47,0,catWidth-vw)-scrollXbar)*(1-Math.exp(-dt*6))
  g.save();g.scale(canvas.width/vw,canvas.height/724);g.translate(-scrollXbar,0)
  if(room===3)reflected(u,tm)
  else{
   g.drawImage(scenes[room],0,0,catWidth,724)
   if(room)lower(tm);else upper(u,dt)
   shadow(u+15,base,73,7,.55);shadow(u,base,35,5,.65)
   g.save();g.translate(u,base);g.scale(.76,.76);drawBen(0,0);g.restore()
   if(room===0&&t-ring<1){
    const f=t-ring;g.strokeStyle='rgba(255,226,137,'+(1-f)+')'
    g.beginPath();g.arc(u+24,base-97,14+39*f,-1,1);g.stroke()
   }
   if(room===2){g.font='bold 18px Georgia';g.shadowColor='#100c19';g.shadowBlur=4;g.fillStyle='#fff3c9';g.fillText('‹  Parco',149,671)}
  }
  if(tm&&t-change<.28){g.fillStyle='rgba(9,15,37,'+(1-(t-change)/.28)+')';g.fillRect(scrollXbar,0,vw,724)}
  Luce.scenery();g.restore();streetSound()
  if(t>talkUntil&&!$('#choices').childElementCount)$('#say').textContent=''
  else if(who)place($('#say'),...streetPoint(who===devil?351:u,room===3?218:base-206))
  if(!wheel.hidden)positionWheel()
 }
 async function start(){
  avenue=true;entering=false;$('#closeup').hidden=true
  $('#noteBook').hidden=false;$('#noteBook').onclick=note
  $('#tape').onclick=()=>{move(x);line('La voce di nonno. «Se ti vedi da solo, torna indietro.»')}
  $('#photo').onclick=()=>{move(x);line('Nella vetrina del bar nonno è in due posti insieme. E io che mi perdo anche in uno solo.')}
  $('#flyer').onclick=()=>{move(x);line('La carta non va d’accordo con l’acqua.')}
  $('main').classList.add('viale');$('#voices').parentElement.hidden=false
  await Promise.all([ready,...scenes.map(im=>im.decode()),dog.decode(),props.decode()])
  canvas.width=1440;canvas.height=810;stage.style.backgroundImage='none'
  if(s.called||s.found)Object.assign(s,{park:true,trail:true})
  if(s.found)Object.assign(s,{beach:true,water:true,riverDog:true})
  const request=['ponte','parco','spiaggetta','riva'].indexOf(query.get('vista'))
  const j=request<0?s.room||0:request
  if(s.trail)shadowX=1063
  visit((freeMap||[true,s.park,s.beach,s.water][j])?j:0);inventory()
  if(!s.heard&&!room)line('Nonno diceva di passare prima del buio. Io e le indicazioni stradali abbiamo un rapporto creativo.')
  if(atlasReady)paintMap()
  requestAnimationFrame(tick)
 }
 start().catch(e=>{console.error(e);$('#tip').hidden=false;$('#tip').textContent='Ricarica il ponte.'})
 return {frame,visit}
})():null
