'use strict'
const mayor={u:1687,y:454},seated={u:1727,y:454},vera={u:1986,y:453}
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
 {n:'Promessamesi',x:1555/143,v:[1686,514,26,55],get actions(){return [talk(mayorTalk),look(()=>say(ben,'Sopra, l’impero austroungarico. Sotto, un metro da falegname.')), ...(folio.inspected?[['picture','Fotografa la panchina',()=>{collectSquare('Panchina');say(ben,'Un sindaco che per un attimo si è scordato della foto. Questa la tengo.',5)}]]:[])]}},
 {n:'Gino',x:1830/143,v:[1730,514,23,55],actions:[talk(ginoSquare),look(()=>say(ben,'È quello del Gaia. Lo riconoscerei seduto fra mille.'))]},
 {n:'Vera',x:1864/143,v:[1986,536,42,73],get actions(){return [talk(talkVera),look(()=>say(ben,folio.printSeen?'Una griglia sul retro del foglio.':'Riprende il sindaco. Ogni tanto controlla che ci sia ancora.')), ...(scrap()?[['picture',plan()?'Pianta':'Confronta',comparePrints]]:[])]}},
 {n:'Torre degli orologi',x:1100/143,v:[1209,101,83,60],get actions(){return [...(freeMap||evidence.keyTower?[['exit','Entra',()=>location.href='./?v=43&luogo=torre'+carry]]:[]),['see','Guarda in su',()=>tilt(true)],['heart','Commenta',()=>say(ben,'Quattro quadranti e nonno riusciva a essere in ritardo su tutti e quattro.',6)]]}},
 {n:'Cartello dei lavori',x:651/143,v:[518,538,62,54],actions:[look(()=>chat([[ben,'«Fine lavori prevista entro la rimozione del presente cartello.»'],[ben,'Per ora sono in perfetto orario.']])),['heart','Solleva',()=>say(ben,'Se lo tolgo inauguro qualcosa. Preferisco avere un avvocato presente.',5)]]}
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
const squareHeight=1194, rise=squareHeight-724, clockX=1209
let lift=0,looking=false,upButton,downButton
function tilt(on){
 if(on&&(!$('#world').hidden||nextLine||!$('#deck').hidden||$('#finder')?.open))return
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
  b.onclick=()=>tilt(on);$('main').append(b);return b
 }
 upButton=control('liftView','Guarda in su',true)
 downButton=control('dropView','Torna in piazza',false)
 window.addEventListener('keydown',e=>{
  if(looking||lift>0){
   if(['Escape','ArrowDown','Enter',' '].includes(e.key))tilt(false)
   e.preventDefault();e.stopImmediatePropagation()
  }else if(e.key==='ArrowUp'&&!upButton.hidden){e.preventDefault();tilt(true)}
 },true)
 canvas.addEventListener('pointerdown',e=>{
  if(looking||lift>0){e.stopImmediatePropagation();tilt(false)}
 },true)
 canvas.addEventListener('wheel',e=>{
  if(e.deltaY<-8&&!upButton.hidden)tilt(true)
  else if(e.deltaY>8&&looking)tilt(false)
 },{passive:true})
}
function squareFrame(dt){
 if(!looking&&!lift)animate(dt)
 const u=x*143
 lift=clamp(lift+(looking?1:-1)*dt*(matchMedia('(prefers-reduced-motion: reduce)').matches?80:1.04))
 const eased=lift*lift*(3-2*lift)
 if(!looking&&!lift)$('main').classList.remove('sky')
 const lateral=clamp(u-vw*.47,0,catWidth-vw)
 scrollXbar+=(lateral-scrollXbar)*(1-Math.exp(-dt*6))
 const cam=scrollXbar+(clockX-vw/2-scrollXbar)*eased
 const rel=(clockX-scrollXbar)/vw
 upButton.hidden=!!(looking||lift||rel<.09||rel>.89||nextLine||showTargets||!wheel.hidden||!$('#world').hidden||!$('#choices').hidden&&$('#choices').childElementCount||!$('#deck').hidden||$('#pouch').classList.contains('open')||!$('#discovery').hidden||!$('#opts').hidden)
 upButton.style.left=(rel+(rel<.26?.16:-.16))*100+'%'
 downButton.hidden=!looking
 g.save();g.scale(1672/vw,941/724);g.translate(-cam,eased*rise)
 g.drawImage(catBackdrop,0,-rise,catWidth,squareHeight)
 if($('#ambient').checked){
  for(let i=0;i<42;i++){
   g.fillStyle='rgba(255,239,181,'+(.35+.25*sin(i+t*2))+')'
   g.fillRect((i*71+11*t)%catWidth,235+i*61%361+9*sin(i+t),2,2)
  }
  for(let j=0;j<3;j++){
   const a=620+(t*51+j*43)%1090,b=-322+j*22+14*sin(t+j),w=5*sin(9*t+j)
   g.strokeStyle='#483c39';g.lineWidth=1.6;g.beginPath();g.moveTo(a-9,b+w);g.quadraticCurveTo(a-4,b-4,a,b);g.quadraticCurveTo(a+4,b-4,a+9,b+w);g.stroke()
  }
 }
 shadow(525,586,62,5,.44)
 g.save();g.translate(518,525);g.scale(.74,.74);g.rotate(-.035)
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
 shadow(1730,567,81,8,.38,.07);shadow(1711,563,58,5,.69)
 Luce.actor('Promessamesi',volunteer,m*250*k,270*k,250*k,230*k,1655,470,104,96)
 shadow(2023,604,53,5,.33,.11);shadow(1986,601,23,4,.62)
 Luce.actor('Vera',volunteer,v*250*k,0,250*k,266*k,1924,472+sin(t*3)*.5,124,132)
 shadow(u+19,654,61,6,.42);shadow(u,655,26,4,.67)
 g.save();g.translate(u,655);g.scale(.6,.6);drawBen(0,0);g.restore();g.restore()
 tapeTick();streetSound()
 if(t>talkUntil&&!$('#choices').childElementCount)$('#say').textContent=''
 else if(who)place($('#say'),...streetPoint(who===ben?u:who.u,who===ben?485:who.y))
 if(!wheel.hidden)positionWheel()
}
async function loadSquare(){
 restoreExhibit(2)
 avenue=true;entering=false;x=target=1410/143;scrollXbar=805;items=squareItems()
 $('#closeup').hidden=true;$('#noteBook').hidden=false
 $('#noteBook').onclick=()=>squareNotes()
 $('#photo').onclick=()=>{move(x);say(ben,'Ada davanti al Chinatown. Nonno sul retro ha scritto «Dove tutti parlano e nessuno ascolta».',6)}
 $('#flyer').onclick=comparePrints;$('#tape').onclick=menuTape
 squareInventory()
 canvas.ariaLabel='Piazza della Libertà';stage.style.backgroundImage='url(piazza.webp)'
 $('main').classList.add('viale')
 document.title='Ben Detto • Piazza della Libertà'
 catBackdrop=img('piazza');const sheet=img('troupe')
 await Promise.all([ready,catBackdrop.decode(),sheet.decode()])
 catWidth=catBackdrop.width*squareHeight/catBackdrop.height
 volunteer=keyOut(sheet)
 if(atlasReady)paintMap()
 canvas.width=1440;canvas.height=810;g.setTransform(1440/1672,0,0,810/941,0,0)
 $('#voices').parentElement.hidden=false
 stage.style.backgroundImage='none'
 squareControls();requestAnimationFrame(tick)
}
if(piazza)loadSquare().catch(err=>{console.error(err);$('#tip').hidden=false;$('#tip').textContent='Ricarica la piazza.'})
