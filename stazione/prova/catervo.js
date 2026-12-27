'use strict'
let catWidth,catBackdrop,volunteer,folio
const elsa={stop:0}
function keepCat(changes={}){
 Object.assign(folio,changes)
 try{localStorage.setItem(chapterKey,JSON.stringify(folio))}catch{}
}
function hasCard(){return folio.done.includes(2)}
function readCard(){
 chat([[elsa,'Radio Libera Tolentino. Pannello ventiquattro.'],[ben,'Finalmente capisco perché nonno si pettinava prima di andare in onda.'],[elsa,'Ada curò le fotografie. Di quella mostra ho recuperato tutto, anche le puntine.'],[ben,'E le fotografie?'],[elsa,'Quelle no.']])
}
function catalog(){
 if(hasCard())return readCard()
 closeTalk();bagOpen(false)
 let box=$('#finder')
 if(!box){
  box=document.createElement('dialog');box.id='finder'
  box.innerHTML=`<header>Foto di Ada　 /　Retro<button aria-label="Chiudi foto">×</button></header>
   <div style="background:#efdbb3;color:#412719;box-shadow:0 3px 8px #0005;text-align:center;padding:1.2em;margin:1em auto;width:80%;transform:rotate(-2deg)">
   <div id="paper" style="font:italic 1.15em Georgia">Dove tutti parlano<br>e nessuno ascolta.　 n. 24</div>
   <div id="film" style="display:inline-block;background:#213336;border-block:.22em dashed #caa875;color:#ffdf9a;font:bold 1.55em monospace;margin-top:.6em;padding:.2em 1.6em">R L T</div></div>
   <p role=status>Elsa aspetta con il catalogo aperto.</p>
   <footer><button>Gira la carta</button><button>Gira il provino</button><button>Verifica</button></footer>`
  $('main').append(box)
 }
 const [exit,paper,film,verify]=box.querySelectorAll('button')
 function paint(){
  $('#paper').style.transform='scaleX('+(folio.frame?-1:1)+')'
  $('#film').style.transform='scaleX('+(folio.strip?1:-1)+')'
 }
 exit.onclick=()=>box.close()
 paper.onclick=()=>{keepCat({frame:!folio.frame});paint()}
 film.onclick=()=>{keepCat({strip:!folio.strip});paint()}
 verify.onclick=()=>{
  if(!folio.strip||folio.frame){box.querySelector('p').textContent='Elsa sfoglia il volume. «Con questa sigla e questo numero non ho niente.»';return}
  folio.done.push(2);folio.bag.push('RLT · 24');keepCat();box.close();cue();readCard()
 }
 paint();box.querySelector('p').textContent='Elsa aspetta con il catalogo aperto.'
 box.onclose=()=>box.remove();box.showModal()
}
function handPhoto(){
 if(!folio.catalog)return chat([[ben,'Conosce questa donna?'],[elsa,'Senza occhiali riconosco solo mio marito. E ultimamente ho dei dubbi.']])
 if(folio.seenAda)return catalog()
 chat([[elsa,'Ma questa è Ada!'],[ben,'È mia zia. La foto era nella custodia di una cassetta di nonno.'],[elsa,'Posso vedere il retro?']],()=>{
  keepCat({seenAda:true});choices([['Porgile la foto',catalog],['Un momento.',closeTalk]])
 })
}
function elsaMenu(){
 const rows=[]
 if(!folio.catalog)rows.push(['Che cosa esponete?',()=>chat([[ben,'Che cosa esponete?'],[elsa,'Esponevamo. Le radio locali. Poi qualcuno ha pensato di far posto al futuro.'],[ben,'E il futuro?'],[elsa,'Ha disdetto. Mi è rimasto il catalogo, in ordine di emittente.']],()=>keepCat({catalog:true}))])
 else rows.push([hasCard()?'Rileggi la scheda':'Mostra la foto',handPhoto])
 if(folio.board&&!folio.elsa)rows.push(['Da che parte si entra?',()=>chat([[elsa,'Da dove c’è scritto ENTRATA.'],[ben,'Allora devo già essere dentro.'],[elsa,'Ah. Tienimi il vetro, va’.']],()=>keepCat({elsa:true}))])
 if(folio.seenAda)rows.push(['Quando ha visto Ada per l’ultima volta?',()=>chat([[elsa,'L’ultima sera. Mi prestò un rotolo di scotch.'],[ben,'E poi?'],[elsa,'Mi disse di tenerlo fino a domani.'],[elsa,'Ce l’ho ancora.']])])
 rows.push(['È lei che si occupa della mostra?',()=>chat([[elsa,'Sono la volontaria.'],[ben,'L’unica?'],[elsa,'No, siamo in tre. Io, quella che apre e quella che chiude.']])],bye)
 menu(elsa,folio.catalog?'Dimmi pure.':'Sei qui per dare una mano?',rows)
}
function catNotes(step=0){
 move(x)
 let note=hasCard()?'Radio Libera Tolentino · pannello 24.':folio.seenAda?'Elsa ha riconosciuto Ada.':folio.catalog?'Elsa conserva il catalogo della mostra.':'San Catervo · La mostra delle radio locali.'
 let tips=!folio.catalog?['Chiedi a Elsa della mostra.']:!folio.seenAda?['Mostra la foto a Elsa.']:['Osserva il verso delle lettere e delle cifre.','Carta e pellicola si possono girare separatamente.','Lascia leggibile il numero e gira il provino per leggere RLT.']
 menu(ben,step?tips[step-1]:note,[...(!hasCard()&&step<tips.length?[[step?'Altro aiuto':'Chiedi un indizio',()=>catNotes(step+1)]]:[]),['Chiudi',closeTalk]])
}
function catItems(){
 const look=(fn)=>['see','Guarda',fn]
 return [
 {n:'Elsa',x:1100/143,v:[1270,518,59,101],get actions(){return [['speak','Parla',elsaMenu],look(()=>say(ben,'Un cartellino con scritto «Elsa». Sotto, a penna, «Anche oggi».')), ...(folio.catalog?[['picture','Mostra foto',handPhoto]]:[])]}},
 {n:'Bacheca',x:1555/143,v:[1458,461,78,78],actions:[look(()=>{
  if(folio.elsa)return say(ben,'ENTRATA. Mi sento già più benvenuto.')
  keepCat({board:true});chat([[ben,'ATARTNE.'],[elsa,'Da qui è perfetta.'],[ben,'Si vede che arrivo dall’estero.']])
 }),['picture','Leggi avviso',()=>say(ben,'«Mostra della radio. Per informazioni rivolgersi al personale». Personale è al singolare.',6)]]},
 {n:'Fontana',x:450/143,v:[584,443,65,99],actions:[look(()=>say(ben,'Da piccolo ci buttavo le monetine per tornare. Alla fine è costato meno il treno.',6)),['heart','Esprimi un desiderio',()=>say(ben,'Vorrei risentire nonno. Anche solo quando mi diceva di non buttare i soldi.',6)]]},
 {n:'San Catervo',x:719/143,v:[872,321,135,156],actions:[look(()=>say(ben,'Nonno la disegnava sul retro delle bollette. Ogni volta una colonna in più.',6)),['map','Mappa',()=>mapOpen(true)]]},
 {n:'Panchina',x:812/143,v:[899,548,70,37],actions:[look(()=>say(ben,'Libera. O al viale hanno dichiarato sciopero o qui non passa nessuno.',5)),['heart','Siediti',()=>say(ben,'Ho appena passato otto ore seduto. Ho ancora la forma del sedile.',5)]]}
 ]
}
function catFrame(dt){
 animate(dt)
 const u=x*143
 scrollXbar+=(clamp(u-vw*.47,0,catWidth-vw)-scrollXbar)*(1-Math.exp(-dt*6))
 g.save();g.scale(1672/vw,941/724);g.translate(-scrollXbar,0)
 g.drawImage(catBackdrop,0,0,catWidth,724)
 g.save();g.translate(1458,442);g.scale(folio.elsa?1:-1,1)
 g.fillStyle='#ffedbd';g.fillRect(-53,-12,106,24)
 g.font='bold 17px Georgia';g.textAlign='center';g.fillStyle='#772f19';g.fillText('ENTRATA',0,6);g.restore()
 if($('#ambient').checked){
  for(let i=0;i<32;i++){
   g.fillStyle='rgba(255,244,198,'+(.32+.27*sin(i+t*2))+')'
   g.fillRect((i*73+9*t)%catWidth,194+i*71%425+8*sin(i+t),2,2)
   g.fillStyle='rgba(240,250,255,'+(.23+.2*sin(i+t*10))+')'
   g.fillRect(584+(i%2?1:-1)*(i%4<2?27:48), (i%4<2?386:455)+(t*86+17*i)%48,1.3,4)
  }
 }
 Luce.scenery();drawElsa()
 shadow(u+25,643,85,7,.45);shadow(u,644,40,5,.65)
 g.save();g.translate(u,644);g.scale(.83,.83);drawBen(0,0);g.restore();g.restore()
 tapeTick();streetSound()
 if(t>talkUntil&&!$('#choices').childElementCount)$('#say').textContent=''
 else if(who)place($('#say'),...streetPoint(who===ben?u:1270,who===ben?415:402))
 if(!wheel.hidden)positionWheel()
}
function restoreExhibit(place){
 folio={x:-2,y:1,pos:-2,strip:false,frame:false,bag:[],done:[],hint:0}
 try{Object.assign(folio,JSON.parse(localStorage.getItem(chapterKey)))}catch{}
 for(const k of ['Foto','Registratore','Locandina','Spot'])if(!folio.bag.includes(k))folio.bag.push(k)
 if(!folio.done.includes(1))folio.done.push(1)
 keepCat({bar:true,l:place,page:'home'})
}
async function loadCat(){
 restoreExhibit(1)
 avenue=true;entering=false;x=target=745/143;scrollXbar=140;items=catItems()
 $('#closeup').hidden=true;$('#noteBook').hidden=false
 $('#noteBook').onclick=()=>catNotes()
 $('#photo').onclick=()=>{if(!folio.catalog){move(x);say(ben,'Ada davanti al Chinatown. Sul retro, la calligrafia di nonno.');return}move(items[0].x,()=>faceItem(items[0],handPhoto))}
 $('#tape').onclick=menuTape
 canvas.ariaLabel='San Catervo';stage.style.backgroundImage='url(catervo.webp)'
 $('main').classList.add('viale')
 document.title='Ben Detto • San Catervo'
 catBackdrop=img('catervo');let sheet=img('elsa')
 await Promise.all([ready,catBackdrop.decode(),sheet.decode()])
 catWidth=catBackdrop.width*724/catBackdrop.height
 volunteer=keyOut(sheet)
 if(atlasReady)paintMap()
 canvas.width=1440;canvas.height=810;g.setTransform(1440/1672,0,0,810/941,0,0)
 $('#voices').parentElement.hidden=false
 stage.style.backgroundImage='none'
 requestAnimationFrame(tick)
}
if(cathedral)loadCat().catch(err=>{console.error(err);$('#tip').hidden=false;$('#tip').textContent='Ricarica San Catervo.'})
function drawElsa(){
 const pose=elsa.stop>t?1+Math.floor((t-spoken)*1.3)%2:t%8>5?3:0
 const anchor=[82,257,426,589][pose]
 const left=[0,170,338,515,700]
 const scale=volunteer.width/700
 shadow(1290,619,60,6,.45);shadow(1270,620,28,5,.65)
 const h=206+1.3*sin(3*t)
 Luce.actor('Elsa',volunteer,left[pose]*scale,0,(left[pose+1]-left[pose])*scale,volunteer.height,1270+(left[pose]-anchor)*h/350,620-339*h/350,(left[pose+1]-left[pose])*h/350,h)
}
