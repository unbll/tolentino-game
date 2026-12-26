'use strict'
const vw=1672*724/941
let scrollXbar=0,rideAt=4.5,rideStart=-100,origin=0,drone
const locals=[
 {name:'Gino',u:342,h:149,f:4},{name:'Nello',u:457,h:148,f:5},{name:'Cesare',u:565,h:143,f:6},
 {name:'Mariuccio',u:1170,h:187,f:0},{name:'Ivo',u:1702,h:144,f:4},{name:'Aldo',u:1851,h:154,f:7}
].map((n,i)=>({...n,stop:0,y:i===3?540:554}))
const [gino,nello,cesare,mario,ivo,aldo]=locals
function img(src){let im=new Image;im.src=src+'.webp';return im}
let scene,people,bike,voices,secondPlate
let peoplePlate,ridePlate
function keyOut(im){
 const c=document.createElement('canvas');c.width=im.width;c.height=im.height
 const q=c.getContext('2d');q.drawImage(im,0,0)
 const data=q.getImageData(0,0,c.width,c.height),p=data.data
 for(let i=0;i<p.length;i+=4){
  const edge=p[i+1]-Math.max(p[i],p[i+2])
  if(edge>13){p[i+3]=255*clamp(1-(edge-13)/90);p[i+1]=Math.min(p[i+1],Math.max(p[i],p[i+2])+6)}
 }
 q.putImageData(data,0,0);return c
}
function streetPoint(u,v){return [(u-scrollXbar)/vw*canvas.clientWidth,v/724*canvas.clientHeight]}
function streetX(px){return px/canvas.clientWidth*vw+scrollXbar}
function streetHit(px,py){
 let u=streetX(px),v=py/canvas.clientHeight*724
 return items.find(({v:[a,b,w,h]})=>Math.abs(a-u)<w&&Math.abs(v-b)<h)
}
// Sprite registration in the 760-wide layout of the character sheet.
const poses=[[94,177,106,91,36],[284,177,112,280,36],[473,177,118,471,36],[666,177,104,660,36],
 [96,365,109,91,232],[281,365,112,282,231],[470,365,110,483,231],[657,365,112,681,231]]
const extraPoses=[[96,180,102,97,40],[282,180,287,278,39],[470,180,469,477,40],[663,180,669,673,43],
 [96,368,98,90,232],[286,368,286,279,232],[474,368,473,466,232],[665,368,676,668,232]]
function drawLocal(n,i){
 let active=who===n&&n.stop>t,age=t-spoken
 let k=i===3?(active?(age%3<1.6?1:2):t%11>7?3:0):n.f
 const alt=i===4||i!==3&&(active&&age>.12||!active&&(t+i*3)%14<2.1)
 if(alt)k=i===4?(active?($('#say').textContent.includes('locandina')?6:5):recording?7:evidence.poster?4:t%10<4?6:4):i===5?3:i
 let [cx,foot,mouth,eye,ey]=(alt?extraPoses:poses)[k],sy=k<4?190:0
 let f=n.h/(i===3?164:alt?158:155),breath=sin(t*2.35+i*2)*.009
 let flip=i===3&&x*143<n.u?-1:1
 let lean=(active?.024*sin(age*6):.012*sin(t*1.52+i))
 g.save();g.translate(n.u,n.y);shadow(-10,-2,65,8,.64);shadow(0,-2,42,4,.72)
 g.scale(f*flip,f*(1+breath));g.rotate(lean)
 let start=k%4*190
 g.drawImage(alt?secondPlate:peoplePlate,start*1120/760,(190-sy)*1120/760,280,280,start-cx,190-sy-foot,190,190)
 if(active){
  const mx=alt?[102,287,469,668,98,287,473,677]:[102,291,481,672,102,286,469,675]
  const my=alt?[55,53,56,60,245,245,245,246]:[43,44,43,43,247,246,247,244]
  lip(mx[k]-cx,my[k]-foot,1,age,.86)
 }
 if((t+i*.69)%4.24<.12){g.fillStyle='#b87350';g.fillRect(eye-cx-2,ey-foot-1,8,2.7)}
 g.restore()
}
function motor(){
 if(!soundOn||!ac)return
 let gain=ac.createGain(),o=ac.createOscillator(),now=ac.currentTime
 o.type='triangle';o.frequency.setValueAtTime(82,now);o.frequency.linearRampToValueAtTime(63,now+4)
 gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(.043,now+1.6);gain.gain.linearRampToValueAtTime(0,now+4)
 o.connect(gain);gain.connect(ac.destination);o.start();o.stop(now+4);drone=gain
}
function ride(){
 if(t>=rideAt){rideStart=t;origin=scrollXbar-390;rideAt=t+51+Math.random()*18;motor()}
 let age=t-rideStart;if(age>7)return
 let u=origin+age*452
 g.save();g.translate(u,707);shadow(217,-1,178,7,.6)
 const z=.558
 g.scale(z,z);g.translate(0,-489)
 // Flexible scarf tail, rider and suspension, fixed tire contacts.
 const bob=sin(age*22)*1.8+sin(age*9)*1.1
 function piece(a,b,c,d,dy){g.drawImage(ridePlate,a*650/760,b*ridePlate.height/507,c*650/760,d*ridePlate.height/507,a,b+dy,c,d+.4)}
 for(let j=0;j<240;j+=4)piece(j,0,4,238,bob+8*(1-j/240)*sin(age*11+j*.027))
 piece(240,0,520,238,bob);g.drawImage(ridePlate,0,238*ridePlate.height/507,650,269*ridePlate.height/507,0,238+bob,760,269-bob)
 for(let center of [237,554]){
  g.save();g.translate(center,409);g.rotate(age*10.15);g.strokeStyle='#ffedcdad';g.lineWidth=1.6
  for(let j=0;j<12;j++){g.rotate(pi/6);g.beginPath();g.moveTo(20,0);g.lineTo(57,0);g.stroke()}
  g.restore()
 }
 g.restore()
}
function streetFrame(dt){
 animate(dt)
 const aim=clamp(x*143-vw*.47,0,2172-vw)
 scrollXbar+=(aim-scrollXbar)*(1-Math.exp(-dt*6))
 g.save();g.scale(1672/vw,941/724);g.translate(-scrollXbar,0)
 g.drawImage(scene,0,0,2172,724)
 if($('#ambient').checked){
  g.fillStyle='rgba(190,235,255,'+(.10+.08*sin(17*t))+')';g.fillRect(986,414,46,33)
  for(let j=0;j<32;j++){g.fillStyle='rgba(255,235,151,.55)';g.fillRect((j*301+t*9)%2172,245+(j*53)%331+sin(t+j)*8,2,2)}
  for(let j=0;j<60;j++){g.fillStyle='#442a4811';g.beginPath();g.ellipse((j*171)%2172+6*sin(t+j),569+j*41%145,23,5,.3*cos(j+t),0,pi*2);g.fill()}
 }
 locals.forEach(drawLocal)
 let u=x*143
 if(t-clickTime<.45&&speed){g.strokeStyle='#ffd98d';g.lineWidth=2;g.beginPath();g.ellipse(target*143,585,12,4,0,0,pi*2);g.stroke()}
 shadow(u-29,583,88,7,.55);shadow(u,585,43,5,.68)
 g.save();g.translate(u,585);g.scale(.86,.86);drawBen(0,0);g.restore()
 // Tree trunk and lamp remain on the near side of the footpath.
 for(let [a,w,b] of [[74,27,564],[1350,43,560]])g.drawImage(scene,a,273,w,b-273,a,273,w,b-273)
 ride();g.restore();tapeTick();streetSound()
 if(t>talkUntil&&!$('#choices').childElementCount)$('#say').textContent=''
 else if(who){let [a,b]=who===ben?streetPoint(u,348):streetPoint(who.u,who.y-who.h-13);place($('#say'),a,b)}
 if(!wheel.hidden)positionWheel()
}
function remember(key){evidence[key]=true;saveStation()}
function chat(lines,done){
 choices()
 function line(){
  let [person,words]=lines.shift()
  say(person,words,clamp(1.05+words.length*.049,2.35,6.6))
  if(lines.length)nextLine=line
  else if(done)done()
 }
 line()
}
function menu(n,text,rows){say(n,text,8);choices(rows)}
function closeTalk(){choices();talkUntil=0;nextLine=null;if(who)who.stop=t}
const bye=['Ci vediamo.',closeTalk]
function askGino(){
 menu(gino,evidence.time?'T’hai segnato l’ora o devo rifà tutta la partita?':'È quello che viene dal Canada. Ancora non lo sa nessuno.',[
 ['Come sa che vengo dal Canada?',()=>chat([[ben,'Ho ancora l’etichetta del bagaglio?'],[gino,'No. T’ha visto scende uno che s’è fatto gli affari suoi.'],[ben,'E come lo sa?'],[gino,'Ce l’ha scritto nel gruppo.']])],
 ['Conosceva Ada?',()=>chat([[gino,'La ragazza della radio? Finita la partita, partiva la sua réclame.'],[ben,'E a che ora finiva?'],[gino,'Cesare ha il giornale di quel giorno. Siamo ancora in attesa della rettifica.']],()=>choices([['Chiedi il giornale a Cesare',()=>approach(cesare,news),true],bye]))],
 ['Perché siete girati verso la strada?',()=>chat([[gino,'Prima c’era un tavolo.'],[ben,'E poi?'],[gino,'Ce semo persi due fidanzamenti e una retromarcia.']])],bye])
}
function news(){
 menu(cesare,'Corriere del ’94. Vuoi lo sport o le promesse per l’anno prossimo?',[
 ['Lo sport. Cerco il fischio finale.',()=>{remember('time');chat([[cesare,'«Ore 22.20, triplice fischio». Me lo sono scritto sul margine.'],[ben,'Preciso al minuto?'],[cesare,'Guardavo l’orologio del bar. Se vuoi l’ora esatta chiedi a Ivo, all’Angolo.']],()=>choices([['Annota le 22.20 e vai da Ivo',()=>approach(ivo,askIvo),true],bye]))}],
 ['Le promesse.',()=>chat([[cesare,'«Entro l’estate via i ponteggi.»'],[ben,'Quale estate?'],[cesare,'Oh. Uno che sa leggere un programma elettorale.']])],bye])
}
function askIvo(){
 menu(ivo,'Io non c’ero.',[
 ['Non le ho ancora chiesto niente.',()=>chat([[ivo,'Bene. Su questo siamo d’accordo.'],[ben,'È disposto a metterlo a verbale?'],[ivo,'Se lo firmi tu.']])],
 ['L’orologio del Gaia era preciso?',()=>{remember('fast');chat([[ivo,'Stava avanti di tre minuti. Così alle dieci e tre potevi dire a casa che eri uscito alle dieci.'],[ben,'Ma così era peggio.'],[ivo,'Difatti io dormivo da mia sorella.']],()=>choices([['Vai alla TV del Chinatown',tvWalk,true],bye]))}],
 ['Cerco la locandina della mostra.',givePaper],bye])
}
function givePaper(){
 if(evidence.poster)return readFlyer()
 if(!evidence.spot)return chat([[ivo,'Ne ho una sola. Mi serve per ritrovare la voce di Ada.'],[ben,'Se le porto la registrazione?'],[ivo,'Senti se dopo la prima frase se sente pure la tazzina. Quella l’ho rotta io.']],()=>choices([['Vai alla TV',tvWalk,true],bye]))
 menu(ivo,'L’hai registrata tutta?',[['Fai ascoltare il nastro',()=>{clink();remember('poster');chat([[ivo,'Eccola. Due colpi. Il secondo era il manico che cadeva.'],[ivo,'Tieni la locandina. Dietro c’è scritto dove hanno portato le foto.'],[ben,'San Catervo e Piazza della Libertà. Due piste e un delitto irrisolto in porcellana.']],()=>choices([['Apri la mappa',()=>mapOpen(true),true],['Leggi il retro',readFlyer]]))},true],bye])
}
function readFlyer(){menu(ben,'«Radio Libera Tolentino • 1994». San Catervo conserva la bacheca, in piazza c’è la pianta della mostra.',[['Apri la mappa',()=>mapOpen(true),true],['Riponi',closeTalk]])}
function askMario(){
 menu(mario,evidence.spot?'Il caffè era buono anche in cuffia?':'Te lo faccio lungo? Hai la faccia di uno che aspetta spiegazioni.',[
 ['Le mostro la foto di Ada.',showPhoto],['Vorrei sentire la voce di mia zia.',()=>chat([[mario,'Ada registrò lo spot delle corriere qui. Mandavano la sua voce subito dopo il fischio finale.'],[ben,'E dove trovo una radio di trent’anni fa?'],[mario,'In televisione. Se vuoi te lo scrivo.']],()=>choices([['Guarda il televisore',tvWalk,true],['Come trovo l’ora?',()=>say(mario,'Al Gaia c’è Cesare col giornale. Quello che lo tiene aperto da trent’anni.',6)],bye]))],
 ['Quanto le devo?',()=>chat([[mario,'Col conto di tuo nonno, centottantasei caffè.'],[ben,'Non ho accettato l’eredità.'],[mario,'Allora centottantasette. Questo l’hai preso tu.']])],bye])
}
function showPhoto(){
 remember('glass')
 chat([[mario,'Quella è la mia vetrina. Vedi il graffio? C’è ancora.'],[ben,'Finalmente un punto fermo.'],[mario,'L’ho fatto ieri. Quello vecchio era un dito più in là.'],[ben,'Aspetti. Ada ha una macchina fotografica in mano. Chi sta fotografando?']],()=>choices([['Osserva il riflesso',reflectionBar,true],['Chiedi della radio',askMario]]))
}
function reflectionBar(){
 if(evidence.negative)return reveal()
 if(chapterComplete())return evidence.aligned?deduce():finder()
 say(ben,rightWay()?'Mi servono la sigla di San Catervo e la pianta in piazza per capire dove si era messa Ada.':'Sul vetro si legge una sigla al contrario. Forse nello spot di Ada c’è un indizio.',6)
 choices([rightWay()?['Apri la mappa',()=>mapOpen(true),true]:['Guarda la TV',tvWalk,true],['Riponi la foto',closeTalk]])
}
function chapterComplete(){try{const done=JSON.parse(localStorage.getItem('ben.forestiero.12a')).done;return done.includes(2)&&done.includes(3)}catch{return false}}

function tvWalk(){move(880/143,()=>faceItem(items[6],screenMenu))}
function screenMenu(){
 menu(ben,'Archivio di Radio Libera Tolentino. Una giornata del 1994, minuto per minuto.',[
 ['Ascolta la cronaca',()=>chat([[ben,'«Il portiere esce. Anche il pubblico.»'],[ben,'C’è più pathos qui che nella telefonata con cui ho lasciato il lavoro.']],screenMenu)],
 ['Cerca lo spot delle corriere',tune,true],['Discorso del sindaco',()=>chat([[ben,'«Sarò breve.»'],[ben,'Sul contatore è appena cambiato il giorno.']],screenMenu)],['Spegni',closeTalk]])
}
function tune(){
 if(evidence.tuned)return startTape(false)
 if(!evidence.time||!evidence.fast){
  let n=evidence.time?ivo:cesare
  return menu(ben,evidence.time?'Cesare ha segnato le 22.20, ma si fidava dell’orologio del Gaia. Meglio chiedere a Ivo.':'Lo spot partiva al fischio finale. Il signore col giornale al Gaia potrebbe ricordare l’ora.',[
   [evidence.time?'Vai da Ivo all’Angolo':'Vai da Cesare al Gaia',()=>approach(n,evidence.time?askIvo:news),true],['Torna ai programmi',screenMenu]])
 }
 menu(ben,'Cesare ha scritto 22.20. L’orologio del Gaia andava avanti di tre minuti.',[
 ['22.17  ·  Registra',()=>{remember('tuned');startTape(false)}],
 ['22.20  ·  Registra',()=>chat([[ben,'«…e buon viaggio!» Ho registrato il saluto. Ora mi manca soltanto tutto il resto.']],tune)],
 ['22.23  ·  Registra',()=>chat([[ben,'Le previsioni del tempo. Mi sono portato avanti. Due volte.']],tune)],['Chiudi',closeTalk]])
}
function cutTape(){
 menu(ben,'«Non mi venire a cercare.» È la voce che nonno riavvolgeva sempre. Dove fermo il nastro?',[
 ['Subito dopo «cercare»',()=>chat([[ben,'Detta così sembra un addio. Ma sotto la voce si sente qualcos’altro.']],cutTape)],
 ['Conserva anche la doppia tacca',()=>{remember('spot');chat([[ben,'«C’è la corriera fin sotto casa.» Era una pubblicità. Nonno, perché mi facevi sentire solo la prima metà?'],[ben,'Due colpi di porcellana. Ivo, all’Angolo, forse sa dirmi dove l’hanno registrata.']],()=>choices([['Porta il nastro a Ivo',()=>approach(ivo,givePaper),true],['Riascolta',()=>startTape(true)],['Riponi',closeTalk]]))}],
 ['Riascolta da capo',()=>startTape(false)]])
}
function notebook(){
 move(x);closeTalk()
 if(evidence.negative)return menu(ben,'Negativo 7B · Ada inquadrava l’auto. Tre testimoni, tre orari. Ritrovare la stampa intera.',[['Rivedi la scena',reveal],['Riponi',closeTalk]])
 if(chapterComplete())return menu(ben,'Targa RLT, secondo montante. Ora posso ricostruire il punto di scatto di Ada.',[['Torna alla vetrina',()=>move(820/143,reflectionBar),true],['Riponi',closeTalk]])
 const ok=rightWay()
 let task=ok?'San Catervo e Piazza della Libertà. Poi di nuovo alla vetrina.':evidence.spot?'Ivo voleva sentire la tazzina. In cambio ha la locandina.':!evidence.time?'Al Gaia, Cesare conserva il giornale del 1994.':!evidence.fast?'Fischio finale alle 22.20, secondo il Gaia. Chiedere a Ivo.':'22.20 sul quadrante del Gaia. Tre minuti avanti. Cercare lo spot alla TV.'
 menu(ben,task,[[ok?'Apri la mappa':'Segui la pista',()=>ok?mapOpen(true):evidence.spot?approach(ivo,givePaper):!evidence.time?approach(cesare,news):!evidence.fast?approach(ivo,askIvo):tvWalk(),true],['Chiudi',closeTalk]])
}
function approach(n,fn){const item=items[locals.indexOf(n)];move(item.x,()=>faceItem(item,fn))}
const talks=[askGino,()=>menu(nello,'La foto la riconosco. È il 1994.',[
 ['Dai vestiti?',()=>chat([[nello,'Dalla buca. Nel ’95 ce ne fecero una seconda accanto.'],[ben,'Come fate a distinguerle?'],[nello,'La piccola prende il sole solo al mattino.']])],
 ['Chi conosceva Ada?',()=>say(nello,'Mariuccio. Quello col gilet rosso. Se dice di no, mostragli la foto.',5)],bye]),
 news,askMario,askIvo,()=>menu(aldo,'Non credo a una parola di quello che dice Ivo.',[
 ['Nemmeno sull’orologio?',()=>chat([[aldo,'Quello sì. Il Gaia guadagnava un minuto ogni dieci giorni. Lo regolavano il primo del mese.'],[ben,'E il trenta?'],[aldo,'Tre minuti avanti. Come dice Ivo. Non je lo dì.']])],
 ['Stava qui anche nel ’94?',()=>say(aldo,'No. Stavo sulla sedia di sinistra. Poi c’è stato il ribaltone.',5)],bye])]
const looks=['Ha salutato tre persone. Sono passate due persone.','Il bastone si muove a ogni pettegolezzo. È un sismografo.','La pagina dello sport è piegata sul risultato.','Gilet rosso, strofinaccio bianco. Gli manca solo il verde. Eccolo, il mio conto.','Gira e rigira una locandina della mostra.','È seduto come uno che ha già letto i commenti.']
function avenueItems(){
 let row=locals.map((n,i)=>({n:n.name,v:[n.u,n.y-n.h/2,i===3?52:58,n.h/2+6],x:[210,620,696,1040,1550,1990][i]/143,actions:[
 ['speak','Parla con '+n.name,talks[i]],['see','Osserva',()=>say(ben,looks[i],5)],
 i===4?['record',evidence.spot?'Dai il nastro':'Locandina',givePaper]:i===2?['picture','Giornale',news]:['picture','Mostra foto',i===3?showPhoto:()=>say(n,['Quella è Ada. Faceva la pubblicità delle corriere.','Va’ da Mariuccio, ti dice pure chi ha pulito il vetro.','','','','Bella. Quella sedia alla finestra era mia.'][i],5)]
 ]}))
 const item=(n,u,v,w,h,pos,actions)=>row.push({n,v:[u,v,w,h],x:pos/143,actions})
 item('Televisore',1011,432,62,54,880,[['volume','Programmi',screenMenu],['record','Registra',tune],['see','Vetrina',reflectionBar]])
 item('Vetrina',944,405,165,114,795,[['see','Riflesso',reflectionBar],['picture','Foto di Ada',showPhoto]])
 item('Bar Gaia',340,271,165,51,220,[['see','Leggi',()=>say(ben,'Una palma a Tolentino. Almeno siamo in due ad aver sbagliato clima.')],['speak','Chiedi a Gino',askGino]])
 item('Chinatown',900,284,174,47,1050,[['see','Leggi',()=>say(ben,'Da Montréal alla Cina cambiando a Fabriano.')],['speak','Mariuccio',askMario]])
 item('Bar dell’Angolo',1791,339,110,79,1860,[['see','Leggi',()=>say(ben,'Le indicazioni di nonno erano «gira all’Angolo». Ci ho messo vent’anni.')],['speak','Ivo',askIvo]])
 item('Vicolo',705,423,47,114,698,[['see','Guarda',()=>say(ben,'Ci passa una persona alla volta. Le voci, invece, in entrambi i sensi.')],['map','Mappa',()=>mapOpen(true)]])
 return row
}
async function loadStreet(){
 voices=img('voci');scene=img('viale');people=img('cast');bike=img('bravo')
 avenue=true;entering=false;x=target=190/143;items=avenueItems()
 $('#closeup').hidden=true;$('#noteBook').hidden=false
 $('#noteBook').onclick=notebook
 $('#photo').onclick=()=>approach(mario,showPhoto)
 $('#tape').onclick=()=>evidence.spot?menuTape():move(880/143,tune)
 $('#flyer').onclick=()=>{move(x);readFlyer()}
 canvas.ariaLabel='Viale Benadduci';stage.style.backgroundImage='url(viale.webp)'
 $('main').classList.add('viale')
 document.title='Ben Detto • Viale Benadduci'
 await Promise.all([ready,voices.decode(),scene.decode(),people.decode(),bike.decode()])
 secondPlate=keyOut(voices);peoplePlate=keyOut(people);ridePlate=keyOut(bike)
 if(atlasReady)paintMap()
 canvas.width=1440;canvas.height=810;g.setTransform(1440/1672,0,0,810/941,0,0)
 $('#voices').parentElement.hidden=false
 stage.style.backgroundImage='none'
 if(chapterComplete()){x=target=820/143;scrollXbar=200;say(ben,'La targa RLT e il secondo montante. Vediamo cosa inquadrava Ada nella vetrina.',6)}
 else if(!rightWay())say(ben,'Nonno diceva che per sapere tutto bastava fare due passi. Non aveva specificato quanto duravano.',6)
 requestAnimationFrame(tick)
}
function menuTape(){
 move(x)
 menu(ben,'La voce di Ada. E quei due colpi subito dopo.',[['Riascolta',()=>startTape(true)],['Fai ascoltare a Ivo',()=>approach(ivo,givePaper),true],['Riponi',closeTalk]])
}
if(new URLSearchParams(location.search).get('luogo')==='viale'&&evidence.bar)loadStreet().catch(err=>{console.error(err);$('#tip').hidden=false;$('#tip').textContent='Il viale non si è caricato. Ricarica la pagina.'})

// Compare the print to the live shopfront. The near mullion and the reflected
// sign move at different speeds, as they do through an actual viewfinder.
let slide=-2
function finder(){
 closeTalk();bagOpen(false)
 let box=$('#finder')
 if(!box){
  box=document.createElement('section');box.id='finder'
  box.innerHTML='<header>RLT　·　Provino 24 <button aria-label="Chiudi confronto">×</button></header><div class="lens"><i>R L T</i><b></b></div><p></p><footer><button>← Passo</button><button>Scatta</button><button>Passo →</button></footer>'
  $('main').append(box)
 }
 box.hidden=false
 const [quit,left,shoot,right]=box.querySelectorAll('button')
 const refresh=()=>{
  $('#finder i').style.right=(50-slide*2)+'%'
  $('#finder b').style.left=(50+slide*8)+'%'
  $('#finder p').textContent='Secondo montante. Fai combaciare la riga bianca col bordo dorato della targa.'
 }
 quit.onclick=()=>box.hidden=true
 left.onclick=()=>{slide=max(-4,slide-1);refresh()}
 right.onclick=()=>{slide=min(4,slide+1);refresh()}
 shoot.onclick=()=>{
  if(slide){$('#finder p').textContent=slide<0?'Il montante è troppo a sinistra. Prova verso destra.':'Il montante è troppo a destra. Torna indietro.';return}
  box.hidden=true;remember('aligned')
  chat([[ben,'Eccola, riflessa nel vetro. Ada tiene la macchina all’altezza del petto.'],[mario,'La targa sta più in alto. E a destra c’era una macchina col finestrino abbassato.']],deduce)
 }
 refresh()
}
function deduce(){
 menu(ben,'L’obiettivo punta a destra, poco sopra il bordo della portiera. Che cosa stava fotografando Ada?',[
 ['La targa di Radio Libera Tolentino',()=>chat([[ben,'Avrebbe dovuto alzare la macchina. E tagliare il cielo, che quel giorno era venuto benissimo.']],deduce)],
 ['Il proprio riflesso',()=>chat([[ben,'Se voleva farsi un autoritratto, perché puntare di lato?']],deduce)],
 ['Chi si avvicinava al finestrino',()=>{
  remember('negative')
  try{const k='ben.forestiero.12a',s=JSON.parse(localStorage.getItem(k));for(const item of ['Confronto','Negativo 7B'])if(!s.bag.includes(item))s.bag.push(item);if(!s.done.includes(4))s.done.push(4);localStorage.setItem(k,JSON.stringify(s))}catch{}
  reveal()
 }]])
}
function reveal(){
 chat([[ben,'Pensavo di avere l’ultima foto di mia zia.'],[mario,'E invece?'],[ben,'È l’ultima che ha fatto lei. Manca mezzo finestrino. Sul bordo c’è scritto 7B.'],[mario,'Se cerchi chi c’era, chiedi a Gino, a Ivo e al vecchio conto del bar.'],[ben,'Il conto parla?'],[mario,'Quello de tuo nonno ancora piange.']],()=>menu(ben,'Negativo 7B. Trovare la stampa intera. E non far vedere a mamma il conto.',[['Fine del capitolo · Rileggi gli indizi',notebook],['Resta sul viale',closeTalk]]))
}
let voiceDue=0,shoe=-1
function streetSound(){
 if(!ac||!soundOn||ac.state!=='running')return
 function pulse(hz,duration,amp,type){
  let a=ac.currentTime,s=ac.createOscillator(),v=ac.createGain()
  s.type=type;s.frequency.value=hz;s.frequency.exponentialRampToValueAtTime(hz*.65,a+duration)
  v.gain.setValueAtTime(.00001,a);v.gain.linearRampToValueAtTime(amp,a+.014);v.gain.exponentialRampToValueAtTime(.0001,a+duration)
  s.connect(v);v.connect(ac.destination);s.start();s.stop(a+duration)
 }
 if(speed&&Math.floor(phase*2)!==shoe){shoe=Math.floor(phase*2);pulse(138+shoe%2*20,.09,.032,'sine')}
 if($('#voices').checked&&who&&who.stop>t&&voiceDue<t&&t-spoken<1.6){
  pulse(who===ben?222:who===mario?176:138+locals.indexOf(who)*8,.14,.017,'triangle');voiceDue=t+.34+Math.random()*.1
 }
}
function faceItem(item,fn){
 let want=item.v[0]>x*143?1:-1
 if(want!==dir){turn={start:t,from:dir};action=fn}
 else fn()
}
