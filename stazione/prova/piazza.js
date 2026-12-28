'use strict'
const lino={u:338,y:360},remo={u:434,y:360}
const parkingLimit=3380/143,siteLimit=556/143
let parkingComplaints=0
function blockedStreet(){
 const lines=[
  'Scusate, dovrei passare a piedi. Dove si mette il disco orario?',
  '«Torno subito». Pure nonno diceva così. Avevo sei anni. Sto ancora aspettando il «subito».',
  'Piazza della Libertà. La mia finisce qui, all’altezza del paraurti.',
  'Ci passerei di profilo. Peccato che sia già di profilo.'
 ]
 say(ben,lines[parkingComplaints++%lines.length],5.4)
}
let squareTiles,loggia,paving,cars,props,scaffold,roof=false,skyQuip=''
function portico(speaker){
 const routine=()=>chat([
  [ben,'Scusate, ma che c’è da vedere?'],
  [lino,'Boh. Remo, che semo venuti a fa’?'],
  [remo,'Io so’ venuto perché c’eri tu.'],
  [lino,'E io so’ arrivato prima, sennò me fregavi il posto.'],
  [ben,'E se vi spostate sotto l’altro portico?'],
  [remo,'Lì ce sta altra gente.'],
  [ben,'E allora?'],
  [lino,'Quelli li conosciamo solo di vista. Da sessant’anni.']
 ],()=>keepCat({regulars:true}))
 const home=()=>chat([[remo,'Sotto il Comune, quando pioveva, ce stringevamo tutti.'],
  [lino,'Ce stava pure uno che passava col cane. Come se chiamava?'],
  [remo,'Pippo.'],[lino,'No, il padrone.'],
  [remo,'Ah, quello mica lo so.'],
  [ben,'E da quando hanno chiuso il portico?'],
  [lino,'Quando piove ce stringemo uguale.']])
 menu(speaker,speaker===lino?'Se aspetti che se libera il posto, mettiti comodo.':'Lino, scòstate un po’. È arrivato un altro.',[
  [folio.regulars?'Ancora qui?':'Che state guardando?',folio.regulars?()=>chat([[remo,'Oggi c’è una novità.'],[ben,'Hanno ripreso i lavori?'],[lino,'Sei ripassato tu.']]):routine],
  ['Vi sedevate qui anche prima dei lavori?',home],
  ['Quando riaprono il portico?',()=>chat([[lino,'A primavera.'],[remo,'Lino, quella era la data che c’avevano dato per la panchina.'],[lino,'E difatti è arrivata.'],[remo,'A novembre.']])],bye])
}
function parking(){
 chat([[ben,'Nonno mi diceva che qui, la domenica, ci stava tutta Tolentino.'],
 [ben,'Aveva ragione. Riconosco pure la sua Panda.']])
}
// Perspective lines converge into the right edge of the municipal portico.
function buildScaffold(){
 const c=document.createElement('canvas');c.width=1350;c.height=2120
 const a=c.getContext('2d');a.scale(2,2);a.translate(0,480)
 const pt=(i,j)=>[-12+658*i*16/(9*(7+i)),430+(105-171*j)*14/(14+i)]
 function line([x,y],[u,v],w,color){
  a.beginPath();a.moveTo(x,y);a.lineTo(u,v);a.strokeStyle=color;a.lineWidth=w;a.stroke()
 }
 function tube(p,q,w){
  line(p,q,w+1,'#362f29');line(p,q,w,'#817568')
  line([p[0]-w*.23,p[1]-1],[q[0]-w*.23,q[1]-1],w*.25,'#f8deb4')
 }
 for(let i=0;i<9;i++){
  const w=5/(5+i)
  for(let j=0;j<6;j++){
   const p=pt(i,j),q=pt(i+1,j),r=pt(i+1,j+1),s=pt(i,j+1)
   a.beginPath();for(const b of [p,q,r,s])a.lineTo(...b)
   a.closePath();a.fillStyle=j?'#38546053':'#554b42ed';a.fill()
   if(!j)for(let k=1;k<24;k++)line(pt(i+k/24,j),pt(i+k/24,j+1),w*2,k%2?'#ffffff24':'#1f1b1b66')
   
   tube(p,r,3*w);if(i%2===0)tube(q,s,3*w)
   tube(pt(i,j+.44),pt(i+1,j+.44),3*w)
   line(s,r,13*w,'#442e21');line(s,r,9*w,'#b08357')
   tube(s,r,4*w)
   if(!j){
    line(p,q,11*w,'#513830');line(p,q,7*w,'#be4932')
    for(let k=0;k<8;k+=2)line(pt(i+k/8,0),pt(i+(k+1)/8,0),7*w,'#fff0c9')
   }
  }
 }
 for(let i=0;i<=9;i++){
  const w=5/(5+i)
  tube(pt(i,0),pt(i,6),7*w)
  for(let j=0;j<=6;j++){
   const [u,v]=pt(i,j)
   a.fillStyle='#402d28';a.fillRect(u-6*w,v-6*w,12*w,12*w)
   a.fillStyle='#dca36d';a.fillRect(u-5*w,v-5*w,9*w,5*w)
  }
 }
 return c
}
function squareProps(){
 if(scrollXbar<1000){
  shadow(465,482,487,15,.34,-.085)
  g.save();g.translate(0,20);g.scale(1.53,.91)
  g.drawImage(scaffold,0,-480,675,1060);g.restore()
  shadow(382,548,145,13,.68,-.04)
  for(const a of [300,350,410,460])shadow(a,551-(a-300)*.04,23,5,.75)
  Luce.actor('Lino e Remo',props,0,0,props.width,props.height,218,376,326,184)
 }
 if(scrollXbar+vw>3350){
  for(const a of [3509,3743,3986,4226])shadow(a,571,150,18,.84)
  Luce.actor('Auto in sosta',cars,0,0,1024,239,3384,364,960,218)
  for(const a of [3690,4160])shadow(a,639,260,22,.86)
  for(const a of [3498,3596,3801,3945,4050,4301])shadow(a,631,52,14,.91)
  Luce.actor('Doppia fila',cars,0,266,1024,246,3382,392,1060,258)
 }
}
const mayor={u:2465,y:364},seated={u:2544,y:364},vera={u:2785,y:340}
// The HD plate covers the approved central frame. Fade only its perimeter
// into the original panorama, keeping a continuous camera through the tilt.
function preparePaving(pic){
 const c=document.createElement('canvas')
 c.width=pic.width;c.height=pic.height
 const a=c.getContext('2d')
 a.drawImage(pic,0,0)
 const fade=a.createLinearGradient(0,c.height*.635,0,c.height*.743)
 fade.addColorStop(0,'transparent');fade.addColorStop(1,'black')
 a.globalCompositeOperation='destination-in';a.fillStyle=fade;a.fillRect(0,0,c.width,c.height)
 return c
}
function drawSquareGround(){
 // Carry the central paving across the two ends with matching edge pixels.
 for(let i=-2;i<=2;i++){
  if(!lift&&(centerLeft+(i+1)*vw<scrollXbar||centerLeft+i*vw>scrollXbar+vw))continue
  g.save();g.translate(centerLeft+(i+Math.abs(i%2))*vw,0)
  if(i%2)g.scale(-1,1)
  g.drawImage(paving,0,0,vw+.25,724);g.restore()
 }
 // Continue the recessed thresholds up to the flowerpot beside the works.
 for(const [a,b] of [[497,537],[561,606],[632,675]]){
  g.drawImage(loggia,136,538,135,33,a*2.24,414,(b-a)*2.24,24)
 }
}
function prepareLoggia(pic){
 const c=document.createElement('canvas')
 c.width=pic.width;c.height=pic.height
 const a=c.getContext('2d')
 a.drawImage(pic,0,0)
 a.globalCompositeOperation='destination-in'
 for(const [x,y,edge] of [[c.width,0,.045],[0,c.height,.075]]){
  const mask=a.createLinearGradient(0,0,x,y)
  mask.addColorStop(0,'transparent');mask.addColorStop(edge,'black')
  mask.addColorStop(1-edge,'black');mask.addColorStop(1,'transparent')
  a.fillStyle=mask;a.fillRect(0,0,c.width,c.height)
 }
 return c
}
const scrap=()=>folio.bag.includes('Scarto'),plan=()=>folio.done.includes(3)
function collectSquare(k){
 if(!folio.bag.includes(k))folio.bag.push(k)
 keepCat();squareInventory();cue()
}
function mayorTalk(){
 const response=(q,a)=>()=>chat([[ben,q],[mayor,a],[seated,'Sarà pure dritta. Da qui vedo solo li gerani.'],[mayor,'Quattro centimetri. Basta alzare la seduta di quattro centimetri.'],[mayor,'Vera, questa non la mettere. Prima vediamo se funziona.']],()=>keepCat({inspected:true}))
 menu(mayor,'Se è un reclamo, me lo dica ora che c’è la telecamera. Dopo dovrei farla richiamare.',[
 ...(evidence.negative?[['Chi ha ritirato le foto della mostra?',towerKey]]:[]),
 ['Se mi siedo facciamo un comizio?',response('Se mi siedo facciamo un comizio?','No. Sotto le quattro persone è un sopralluogo.')],
 ['Chi ha deciso che la panca stava storta?',response('Chi ha deciso che la panca stava storta?','Io. Prima pendeva a sinistra. A destra ce stavo io, per compensà.')],
 ['Mia zia ha inciso uno spot per la radio.',()=>chat([[mayor,'Ha provato il nuovo archivio? Ci trova perfino chi non si ricorda di esserci stato.'],[ben,'Speravo di trovare qualcuno che si ricordasse di lei.']])],bye])
}
function towerKey(){
 if(evidence.keyTower)return say(mayor,'La chiave ce l’hai tu. Ho già fatto cambiare due volte la serratura, tienila stretta.')
 chat([[ben,'Cerco una fotografia. Sul bordo c’è scritto 7B.'],[mayor,'Sette B? L’orologiaio usava quelle buste per le lastre di vetro.'],[ben,'La signora della mostra si chiama Ada.'],[mayor,'Lo so come si chiama.'],[ben,'Ho detto «si chiama». Lei è il primo che non mi corregge.'],[mayor,'Rimane il suo registro, nella torre. Il Comune voleva buttarlo.'],[ben,'E lei?'],[mayor,'Io sono il Comune. Ho votato contro.']],()=>choices([
 ['Posso consultarlo?',()=>chat([[mayor,'Prendi la chiave. Se trovi il nome di Ada, leggimi anche quello sotto.'],[ben,'Perché?'],[mayor,'Perché ieri c’era il mio.']],()=>{
 remember('keyTower');collectSquare('Chiave della torre')
 $('#discoveryTitle').textContent='Accesso sbloccato · Piazza';$('#discoveryName').textContent='Torre degli orologi';$('#discovery').hidden=false
 clearTimeout(hideTimer);hideTimer=setTimeout(hideDiscovery,4400)
 })],bye]))
}
function ginoSquare(){
 if(folio.printSeen)return chat([[ben,'Gino, ma lei non stava al Gaia?'],[seated,'C’ho il cambio alle cinque.'],[ben,'Chi la sostituisce?'],[seated,'Una sedia vuota. Fino a oggi, manco un reclamo.']])
 chat([[mayor,'Adesso è in piano. Se vede meglio?'],[seated,'Sì, comme no.']],()=>choices([
 ['Aspetta ancora un momento',()=>chat([[seated,'Me fai un buco nella fioriera, così vedo pure quando esce mi’ moglie?'],[ben,'Il muro è disponibile per una dichiarazione?'],[vera,'È l’unico che rispetta la scaletta.'],[ben,'Le vola via un foglio!']],()=>keepCat({printSeen:true}))],
 ['Mi pare soddisfatto.',()=>chat([[mayor,'Anche a me.'],[seated,'E allora sentimoce meno spesso.']])]]))
}
function talkVera(){
 const rows=[['Siamo in diretta?',()=>chat([[vera,'In differita.'],[ben,'Di quanto?'],[vera,'Dipende da come vanno le elezioni.']])]]
 if(folio.printSeen&&!scrap())rows.unshift(['Che foglio spunta dalla cartellina?',()=>chat([[vera,'La tipografia ha stampato il manifesto nuovo sopra la pianta della mostra.'],[vera,'Per fortuna hanno sbagliato il registro.'],[ben,'Lo dite spesso, in Comune?'],[vera,'Se mi ridai la molletta puoi tenerti il foglio.']],()=>choices([
 ['Stacca la molletta e restituiscila',()=>{collectSquare('Scarto');say(ben,'Due fori sul margine. Per una volta non sono di bilancio.',5)}],['Lascia stare',closeTalk]]))])
 if(scrap())rows.unshift(['Di chi era la pianta?',()=>chat([[vera,'Mio padre ci ha messo due settimane a disegnarla. Il sindaco c’è finito sopra in mezza mattinata.']])])
 menu(vera,folio.printSeen?'Ora posso parlare.':'Sto girando. Se puoi, respira in dialetto.',[...rows,bye])
}
function squareNotes(i=0){
 move(x)
 const hints=!folio.printSeen?['Gino ha finito di parlare o ha solo preso fiato?']:!scrap()?['Chiedi a Vera del foglio.']:['Riapri la locandina nello zaino.','Le due coppie di fori servono per allineare la stampa.','Centra gli anelli chiari sui due fori scuri, poi leggi il margine.']
 const facts=[plan()?'Pianta · 24 · Chinatown, secondo montante.':scrap()?'Ho la prova di stampa di Vera.':folio.printSeen?'È spuntato un foglio dalla cartellina di Vera.':'La locandina cita l’allestimento in piazza.']
 if(folio.bag.includes('Panchina'))facts.push('Panca +4 cm, appunto di Augusto.')
 menu(ben,i?hints[i-1]:facts.join(' '),[...(!plan()&&i<hints.length?[[i?'Altro aiuto':'Chiedi un indizio',()=>squareNotes(i+1)]]:[]),['Chiudi',closeTalk]])
}
function seePlan(){
 menu(ben,'24  ·  VIALE BENADDUCI  /  CHINATOWN  /  II MONTANTE',[['Riponi la pianta',closeTalk]])
}
function comparePrints(){
 move(x)
 if(plan())return seePlan()
 if(!scrap())return pocketNote()
 const d=document.createElement('dialog')
 d.id='finder';d.className='print'
 d.innerHTML=`<header>Locandina　/　Prova di stampa<button aria-label="Chiudi confronto">×</button></header>
 <svg id="proof" viewBox="0 0 480 206" aria-label="Prova di stampa mobile sopra la locandina">
 <rect width="480" height="206" fill="#f3ddb0" rx="4"/>
 <g stroke="#85634c" stroke-width="1" opacity=".55" fill="none"><path d="M22 18H460V186H22Z M22 29H460 M22 169H460 M130 29V169 M350 29V169 M32 56H450 M32 140H450"/></g>
 <g fill="#382316" font-family="Georgia" text-anchor="middle"><text x="240" y="46" font-size="12">MOSTRA DELLA RADIO</text>
 <text id="marginLine" x="240" y="184" font-size="14"></text></g>
 <g id="overlay"><rect x="53" y="33" width="374" height="139" fill="#aa3826" fill-opacity=".85" rx="3"/>
 <path d="M62 43H417V160H62Z" stroke="#f8d296" fill="none"/>
 <g text-anchor="middle" fill="#fff0cb"><text x="240" y="74" font-size="12" letter-spacing="3">PROMESSAMESI</text>
 <text x="240" y="106" font-size="18" font-family="Georgia">TUTTO AL SUO POSTO</text>
 <text x="240" y="138" font-size="12">ANCHE TU.</text></g>
 <g stroke="#fff9db" fill="none" stroke-width="3"><circle cx="100" cy="84" r="13"/><circle cx="380" cy="122" r="16"/></g></g>
 <g fill="#162735"><circle cx="100" cy="84" r="8"/><circle cx="380" cy="122" r="11"/></g></svg>
 <p role=status>Trascina il foglio o usa le frecce.</p>
 <footer><button aria-label="Sinistra">←</button><button aria-label="Su">↑</button><button aria-label="Giù">↓</button><button aria-label="Destra">→</button><button>Leggi il margine</button></footer>`
 $('main').append(d)
 const sheet=$('#proof'),msg=d.querySelector('p')
 const shifts={ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0]}
 function paint(a,b){
  keepCat({x:clamp(a,-3,3),y:clamp(b,-2,2)})
  $('#overlay').setAttribute('transform','translate('+folio.x*14+' '+folio.y*14+')')
  $('#marginLine').textContent=folio.x||folio.y?'2▰　·　VIA▰　B▰N　▰▰　/　CH▰':'24　·　VIALE BENADDUCI　/　CHINATOWN'
 }
 const controls=d.querySelectorAll('button')
 controls[0].onclick=()=>d.close()
 Object.values(shifts).forEach(([a,b],i)=>controls[i+1].onclick=()=>paint(folio.x+a,folio.y+b))
 d.onkeydown=e=>{if(shifts[e.key]){e.preventDefault();const [a,b]=shifts[e.key];paint(folio.x+a,folio.y+b)}}
 let start
 sheet.onpointerdown=e=>{sheet.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,folio.x,folio.y]}
 sheet.onpointermove=e=>{
  if(!start||!sheet.hasPointerCapture(e.pointerId))return
  const k=sheet.getScreenCTM().a*14
  paint(start[2]+Math.round((e.clientX-start[0])/k),start[3]+Math.round((e.clientY-start[1])/k))
 }
 controls[5].onclick=()=>{
  if(folio.x||folio.y){msg.textContent='«Via B…» Il resto è un candidato al consiglio comunale.';return}
  folio.done.push(3);collectSquare('Pianta');d.close();seePlan()
 }
 d.onclose=()=>d.remove();paint(folio.x,folio.y);d.showModal()
}
function squareItems(){
 const look=f=>['see','Guarda',f]
 const talk=f=>['speak','Parla',f]
 return [
 {n:'Promessamesi',x:2305/143,v:[2465,463,42,82],get actions(){return [talk(mayorTalk),look(()=>say(ben,'Sopra, l’impero austroungarico. Sotto, un metro da falegname.')), ...(folio.inspected?[['picture','Fotografa la panchina',()=>{collectSquare('Panchina');say(ben,'Un sindaco che per un attimo si è scordato della foto. Questa la tengo.',5)}]]:[])]}},
 {n:'Gino',x:2655/143,v:[2546,463,38,82],actions:[talk(ginoSquare),look(()=>say(ben,'È quello del Gaia. Lo riconoscerei seduto fra mille.'))]},
 {n:'Vera',x:2655/143,v:[2785,464,61,103],get actions(){return [talk(talkVera),look(()=>say(ben,folio.printSeen?'Una griglia sul retro del foglio.':'Riprende il sindaco. Ogni tanto controlla che ci sia ancora.')), ...(scrap()?[['picture',plan()?'Pianta':'Confronta',comparePrints]]:[])]}},
 {n:'Torre degli orologi',x:1610/143,v:[1775,230,110,197],get actions(){return [...(freeMap||evidence.keyTower?[['exit','Entra',()=>location.href='./?v=47&luogo=torre'+carry]]:[]),['see','Guarda in su',()=>tilt(true)],['heart','Commenta',()=>say(ben,'Quattro quadranti e nonno riusciva a essere in ritardo su tutti e quattro.',6)]]}},
 {n:'Lino e Remo',x:558/143,v:[381,468,133,85],actions:[talk(()=>portico(lino)),look(()=>say(ben,'Le sedie del bar hanno le gambe. Questi hanno le radici.')),['heart','Chiedi a Remo',()=>portico(remo)]]},
 {n:'Doppia fila',x:parkingLimit,v:[3890,551,452,104],onApproach:blockedStreet},
 {n:'Auto in sosta',x:parkingLimit,v:[3860,458,468,98],actions:[look(parking),['heart','Commenta',()=>chat([[ben,'Piazza della Libertà.'],[ben,'I pedoni sono pregati di proseguire a bordo di un’altra macchina.']])]]},
 {n:'Ponteggio',x:664/143,v:[493,216,490,216],outline:new Path2D('M0 0H990V458L0 510Z'),actions:[look(()=>say(ben,'Il portico del Comune. Nonno ci veniva a ripararsi dalla pioggia.')),['heart','Ascolta',()=>say(ben,'Riesco a sentire un piccione che cammina. E sono le dieci di lunedì.')]]},
 {n:'Cartello dei lavori',x:560/143,v:[153,518,84,54],actions:[look(()=>chat([[ben,'«Fine lavori prevista entro la rimozione del presente cartello.»'],[ben,'Per ora sono in perfetto orario.']])),['heart','Solleva',()=>say(ben,'Se lo tolgo inauguro qualcosa. Preferisco avere un avvocato presente.',5)]]}
 ]
}
function squareInventory(){
 if(!scrap())return
 let b=$('#scrap')
 if(!b){
  b=document.createElement('button');b.id='scrap'
  b.innerHTML='<svg viewBox="0 0 42 46"><g transform="rotate(7 21 23)"><path fill="#f3d9a1" d="M5 3H37V43H5Z"/><path fill="#963827" d="M8 7H34V34H8Z"/><path stroke="#ffe6aa" stroke-width="2" d="M12 14H31M12 19H31M12 24H24"/></g></svg>'
  b.onclick=comparePrints;$('#tray').append(b)
 }
 b.ariaLabel=b.dataset.label=plan()?'Pianta':'Prova di stampa'
}
// Coordinates in the centre tile, normalized to a 1560px-wide drawing.
function drawFacadeDials(left,width){
 g.save();g.translate(left,-rise);g.scale(width/1560,squareHeight/(1788*1560/1430))
 const circle=(r,color,x=0,y=0)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=color;g.fill()}
 const hand=(angle,r,w)=>{g.save();g.rotate(angle);g.strokeStyle='#342632';g.lineWidth=w;g.beginPath();g.moveTo(0,9);g.lineTo(0,-r);g.stroke();g.restore()}
 for(let i of [0,1,3]){
  g.save();g.translate([409,410,410,411][i],[601,718,836,957][i])
  if(i===3){g.beginPath();g.rect(-60,-58,120,90);g.clip()}
  const paper=g.createRadialGradient(-13,-16,3,0,0,49)
  paper.addColorStop(0,'#fff6dc');paper.addColorStop(.83,'#f5dfbd');paper.addColorStop(1,'#c59869')
  circle(50,paper)
  if(i===0){
   circle(35,'#59422e');circle(33,'#293040');circle(26,'#edc775');circle(25,'#293040',-12,-4)
  }else{
   const count=i===1?6:31
   g.textAlign='center';g.textBaseline='middle'
   for(let j=0;j<count;j++){
    const a=2*Math.PI*j/count
    g.fillStyle='#37272a';g.font=i===1?'bold 17px Georgia':'bold 8px Georgia'
    g.fillText(i===1?['VI','I','II','III','IV','V'][j]:j+1,39*Math.sin(a),-39*Math.cos(a))
   }
   if(i===3){
    for(let j=0;j<7;j++){const a=j*Math.PI*2/7;g.fillText('DLMMGVS'[j],23*Math.sin(a),-23*Math.cos(a))}
    hand(1.75,37,2);hand(-1,23,3)
   }else hand(2.56,35,3)
   circle(4,'#352623')
  }
  g.restore()
 }
 g.restore()
}

const squareHeight=809*2.24, rise=643*2.24-438, clockX=1838, centerLeft=653*2.24
let lift=0,looking=false,upButton,downButton,enterClock
function tilt(on,other=false){
 if(on&&(!$('#world').hidden||nextLine||!$('#deck').hidden||$('#finder')?.open))return
 if(on){roof=other;skyQuip=other?(folio.roofSeen?'Il piccione è ancora lì. Io, al posto suo, avrei già spostato la macchina.':'Sei macchine appena lavate. Capisco perché i piccioni si siano messi in fila.'):''}
 looking=on
 if(on){
  move(x);action=null;turn=null;speed=0;setTargets(false);hideDiscovery()
  $('#hover').textContent='';$('#say').textContent=''
  $('main').classList.add('sky')
 }
}
function squareControls(){
 canvas.addEventListener("touchstart",e=>e.preventDefault(),{passive:false})
 const style=document.createElement('style')
 style.textContent=`
 .sky :is(#tools,#wheel,#pouch,#mapKey,#targets,#hover,#say,#choices){visibility:hidden}
 #liftView,#dropView{position:absolute;z-index:4;transform:translateX(-50%);color:#fff3ce;background:#221c2ce6;border:1px solid #ffd587bd;box-shadow:0 2px 6px #32170e54;font:bold clamp(12px,1.14cqw,20px) Georgia;display:flex;align-items:center;gap:.45em;padding:.5em .9em;border-radius:2em;min-height:32px}
 #liftView{top:3%}#dropView{bottom:4%;left:50%}
 #liftView:hover,#dropView:hover{background:#ffdf95;color:#2d2030}
 #liftView svg,#dropView svg{width:1em;height:1em}
 #dropView svg{transform:rotate(180deg)}
 `
 document.head.append(style)
 function control(id,name,on){
  let b=document.createElement('button');b.id=id;b.hidden=true
  b.innerHTML='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12L8 6L14 12M4 6L8 2L12 6"/></svg>'+name
  b.onclick=()=>tilt(on,scrollXbar+vw*.5>2970);$('main').append(b);return b
 }
 upButton=control('liftView','Guarda in su',true)
 downButton=control('dropView','Torna in piazza',false)
 enterClock=control('enterClock','Entra nella torre',false)
 enterClock.style.cssText='bottom:18%;left:76%;position:absolute;z-index:4;transform:translateX(-50%);border:1px solid #ffd587bd;background:#221c2ce6;color:#fff3ce;padding:.55em .9em;border-radius:2em;font:bold clamp(12px,1.14cqw,20px) Georgia'
 enterClock.textContent='Entra nella torre'
 enterClock.onclick=()=>location.href='./?v=47&luogo=torre'+carry
 window.addEventListener('keydown',e=>{
  if(looking||lift>0){
   if(['Escape','ArrowDown','Enter',' '].includes(e.key))tilt(false)
   e.preventDefault();e.stopImmediatePropagation()
  }else if(e.key==='ArrowUp'&&!upButton.hidden){e.preventDefault();tilt(true,scrollXbar+vw*.5>2970)}
 },true)
 canvas.addEventListener('pointerdown',e=>{
  if(looking||lift>0){e.stopImmediatePropagation();tilt(false)}
 },true)
 canvas.addEventListener('wheel',e=>{
  if(e.deltaY<-8&&!upButton.hidden)tilt(true,scrollXbar+vw*.5>2970)
  else if(e.deltaY>8&&looking)tilt(false)
 },{passive:true})
}
function squareFrame(dt){
 if(!looking&&!lift){
  if(Math.abs(x-target)<.0001)x=target
  animate(dt)
 }
 const u=x*143
 lift=clamp(lift+(looking?1:-1)*dt*(matchMedia('(prefers-reduced-motion: reduce)').matches?80:1.04))
 const eased=lift*lift*(3-2*lift)
 if(!looking&&!lift)$('main').classList.remove('sky')
 const lateral=clamp(u-vw*.47+360*Math.max(0,1-Math.abs(u-centerLeft-374)/1130),0,catWidth-vw)
 scrollXbar+=(lateral-scrollXbar)*(1-Math.exp(-dt*6))
 const wide=viewHeight+245*eased, span=wide*1672/941
 const cam=scrollXbar+((roof?catWidth-span:clockX-span/2)-scrollXbar)*eased
 const right=scrollXbar+vw*.5>2970
 const rel=(clockX-scrollXbar)/vw
 if(looking&&lift===1&&skyQuip){
  say(ben,skyQuip,6);skyQuip=''
  $('#say').style.visibility='visible'
  keepCat({roofSeen:true})
 }
 if(!looking&&$('#say').style.visibility){$('#say').style.visibility='';closeTalk();$('#say').textContent=''}
 upButton.hidden=!!(looking||lift||nextLine||showTargets||!wheel.hidden||!$('#world').hidden||!$('#choices').hidden&&$('#choices').childElementCount||!$('#deck').hidden||$('#pouch').classList.contains('open')||!$('#discovery').hidden||!$('#opts').hidden)
 upButton.style.left=right?'50%':clamp(rel+(rel<.44?.21:-.21),.22,.72)*100+'%'
 enterClock.hidden=!(looking&&!roof&&lift===1&&(freeMap||evidence.keyTower))
 downButton.hidden=!looking;downButton.style.left=roof?'50%':'76%'
 g.save();g.scale(1672/span,941/wide);g.translate(-cam,eased*rise-viewTop*(1-eased))
 // Register all three HD strips against one source panorama in world coordinates.
 let edge=0
 for(const tile of squareTiles){
  const w=tile.width*catWidth/4292
  if(edge<cam+span&&edge+w>cam)g.drawImage(tile,edge,-rise,w+.5,squareHeight)
  if(tile===squareTiles[1]&&lift>0)drawFacadeDials(edge,w+.5)
  edge+=w
 }
 drawSquareGround()
 g.drawImage(loggia,centerLeft,0,vw,724)
 if($('#ambient').checked){
  for(let i=0;i<42;i++){
   g.fillStyle='rgba(255,239,181,'+(.35+.25*sin(i+t*2))+')'
   g.fillRect((i*71+11*t)%catWidth,235+i*61%361+9*sin(i+t),2,2)
  }
  for(let j=0;j<3;j++){
   const a=(roof?2840:1380)+(t*51+j*43)%1020,b=-750+j*22+14*sin(t+j),w=5*sin(9*t+j)
   g.strokeStyle='#483c39';g.lineWidth=1.6;g.beginPath();g.moveTo(a-9,b+w);g.quadraticCurveTo(a-4,b-4,a,b);g.quadraticCurveTo(a+4,b-4,a+9,b+w);g.stroke()
  }
 }
 squareProps()
 shadow(153,597,90,8,.52)
 g.save();g.translate(153,513);g.scale(1.04,1.04);g.rotate(-.035)
 for(const j of [-55,55]){g.fillStyle='#452e26';g.fillRect(j,-39,8,121);g.fillStyle='#bf8661';g.fillRect(j,-39,4,119)}
 g.fillStyle='#412c23';g.fillRect(-75,-41,150,84);g.fillStyle='#f6d79d';g.fillRect(-72,-38,144,76)
 g.textAlign='center';g.fillStyle='#982e19';g.font='bold 17px Georgia';g.fillText('LAVORI',0,-14)
 g.fillStyle='#312634';g.font='bold 10px sans-serif';g.fillText('PIAZZA DELLA LIBERTÀ',0,3)
 for(let j=0;j<3;j++)g.fillRect(-51,12+j*6,101-j*9,2)
 g.restore()
 if(!lift)Luce.scenery()
 const m=who===mayor&&mayor.stop>t?1:who===seated&&seated.stop>t?2:0
 const v=who===vera&&vera.stop>t&&folio.printSeen&&!scrap()?2:folio.printSeen||m===2?1:0
 const k=volunteer.width/750
 // Scene depth follows foot contact. The bench is behind the camera operator.
 shadow(2475,542,119,10,.4);shadow(2505,542,97,6,.81)
 Luce.actor('Promessamesi',volunteer,m*250*k,270*k,250*k,230*k,2409,378,191,176)
 shadow(2753,560,88,7,.4);shadow(2785,560,33,5,.81)
 Luce.actor('Vera',volunteer,v*250*k,0,250*k,266*k,2689,364+sin(t*3)*.5,192,204)
 shadow(u-29,583,88,7,.55);shadow(u,585,43,5,.68)
 g.save();g.translate(u,585);g.scale(.86,.86);drawBen(0,0);g.restore();g.restore()
 tapeTick();streetSound()
 if(t>talkUntil&&!$('#choices').childElementCount)$('#say').textContent=''
 else if(looking&&roof)place($('#say'),canvas.clientWidth*.5,canvas.clientHeight*.78)
 else if(who)place($('#say'),...streetPoint(who===ben?u:who.u,who===ben?348:who.y))
 if(!wheel.hidden)positionWheel()
}
async function loadSquare(){
 restoreExhibit(2)
 avenue=true;entering=false;x=target=(centerLeft+374)/143;scrollXbar=centerLeft+130;items=squareItems()
 $('#closeup').hidden=true;$('#noteBook').hidden=false
 $('#noteBook').onclick=()=>squareNotes()
 $('#photo').onclick=()=>{move(x);say(ben,'Ada davanti al Chinatown. Nonno sul retro ha scritto «Dove tutti parlano e nessuno ascolta».',6)}
 $('#flyer').onclick=comparePrints;$('#tape').onclick=menuTape
 squareInventory()
 canvas.ariaLabel='Piazza della Libertà';stage.style.backgroundImage='url(piazza.webp)'
 $('main').classList.add('viale')
 document.title='Ben Detto • Piazza della Libertà'
 squareTiles=[0,1,2].map(n=>img('piazza-'+n));const sheet=img('troupe'),detail=img('loggiato')
 cars=img('auto');props=img('pensionati');scaffold=buildScaffold()
 await Promise.all([ready,...squareTiles.map(tile=>tile.decode()),sheet.decode(),props.decode(),cars.decode(),detail.decode()])
 paving=preparePaving(detail)
 loggia=prepareLoggia(detail)
 catWidth=1942*2.24
 volunteer=keyOut(sheet)
 if(atlasReady)paintMap()
 const resolution=canvas.clientWidth*devicePixelRatio>1440?1920:1440
 canvas.width=resolution;canvas.height=resolution*9/16
 g.setTransform(canvas.width/1672,0,0,canvas.height/941,0,0)
 $('#voices').parentElement.hidden=false
 stage.style.backgroundImage='none'
 squareControls();requestAnimationFrame(tick)
}
if(piazza)loadSquare().catch(err=>{console.error(err);$('#tip').hidden=false;$('#tip').textContent='Ricarica la piazza.'})
