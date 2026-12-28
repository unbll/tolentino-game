'use strict'
const viewHeight=724,viewTop=0,vw=1672*viewHeight/941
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
function streetPoint(u,v){return [(u-scrollXbar)/vw*canvas.clientWidth,(v-viewTop)/viewHeight*canvas.clientHeight]}
function streetX(px){return px/canvas.clientWidth*vw+scrollXbar}
function streetHit(px,py){
 let u=streetX(px),v=py/canvas.clientHeight*viewHeight+viewTop
 return items.find(({v:[a,b,w,h]})=>Math.abs(a-u)<w&&Math.abs(v-b)<h)||Luce.edgeHit(u,v)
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
 if(alt)k=i===4?(active?($('#say').textContent.includes('locandina')?6:5):recording?7:evidence.poster?4:6):i===5?3:i
 let [cx,foot,mouth,eye,ey]=(alt?extraPoses:poses)[k],sy=k<4?190:0
 let f=n.h/(i===3?164:alt?158:155),breath=sin(t*2.35+i*2)*.009
 let flip=i===3&&x*143<n.u?-1:1
 let lean=(active?.024*sin(age*6):.012*sin(t*1.52+i))
 g.save();g.translate(n.u,n.y);shadow(-10,-2,65,8,.64);shadow(0,-2,42,4,.72)
 g.scale(f*flip,f*(1+breath));g.rotate(lean)
 let start=k%4*190
 Luce.actor(n.name,alt?secondPlate:peoplePlate,start*1120/760,(190-sy)*1120/760,280,280,start-cx,190-sy-foot,190,190)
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
 Luce.scenery()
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
// An event becomes known only when its line is delivered. A click that
// cancels the conversation before that line leaves the topic available.
function tell(key,lines,after){
 chat(lines,()=>{if(!evidence[key])remember(key);after?.()})
}
function askGino(){
 const rows=[
 ['La sedia accanto è libera?',()=>chat([[gino,'È di mia moglie. Pure quando non c’è.'],[ben,'Le fanno anche le interviste, qui?'],[gino,'Vera m’ha chiesto «Adesso dalla panca se vede meglio?» Le ho detto «Sì, comme no. Me fai un buco nella fioriera, così vedo pure quando esce mi’ moglie?»'],[ben,'E come è venuta?'],[gino,'Corta.']])],
 ['Ci siamo già visti?',()=>chat([[gino,'No, ma ti ho visto arrivare.'],[ben,'Da qui si vede la stazione?'],[gino,'Da qui si vede quello che è andato a prendere il giornale in stazione.']])],
 ['Perché siete girati verso la strada?',()=>chat([[gino,'Prima c’era un tavolo.'],[ben,'E poi?'],[gino,'Ce semo persi due fidanzamenti e una retromarcia.']])]
 ]
 if(evidence.broadcast)rows.unshift([evidence.match?'Lo spot veniva dopo la partita?':'Ricorda la pubblicità delle corriere?',()=>tell('match',[
  [ben,'Quella con la voce di Ada. L’avrà sentita mille volte.'],
  [gino,'Una. Il giorno del rigore. Dovevo rientrare per cena e m’ero giocato pure l’ultimo autobus.'],
  [ben,'E si ricorda quando la passarono?'],
  [gino,'Fischio finale, due secondi di silenzio e poi la corriera. Cesare segnò l’ora sul giornale per farmi da alibi.']
 ])])
 menu(gino,evidence.match?'Alla fine m’è toccato tornà a piedi.':'Se cerchi un posto, quella sedia è presa. Da prima che nascessi.',[...rows,bye])
}
function newspaper(){
 if(!evidence.match)return tell('paper',[[ben,'È del ’94. Pensavo che il quotidiano uscisse tutti i giorni.'],[cesare,'Esce. Ma noi dobbiamo ancora finì questo.']])
 tell('time',[[ben,'Posso vedere il margine della pagina dello sport?'],[cesare,'Non ci appoggiare il gomito. È l’unica copia con la mia versione dei fatti.'],[ben,'«Fischio finale, 22.20». Che vuol dire la G accanto?'],[cesare,'Gaia. L’ora la presi dal muro. Ivo ci mise un asterisco e poi si portò via la penna.']])
}
function news(){
 const rows=[
 [evidence.match?'Ha ancora l’alibi di Gino?':'Che cosa legge?',newspaper],
 ['Ci sono notizie di oggi?',()=>chat([[cesare,'«Entro l’estate via i ponteggi.»'],[ben,'Quale estate?'],[cesare,'Oh. Uno che sa leggere un programma elettorale.']])]
 ]
 if(evidence.time)rows[0]=['Ricontrolliamo quell’appunto.',newspaper]
 menu(cesare,'Se vuoi l’oroscopo te lo dico subito. Non c’ha preso.',[...rows,bye])
}
function askIvo(){
 const rows=evidence.cup?[]:[['Non le ho ancora chiesto niente.',()=>chat([[ivo,'Bene. Su questo siamo d’accordo.'],[ben,'È disposto a metterlo a verbale?'],[ivo,'Se lo firmi tu.']])]]
 if(evidence.time)rows.unshift([evidence.fast?'Di quanto correva il Gaia?':'Perché l’asterisco sull’ora di Cesare?',()=>tell('fast',[
 [ivo,'Perché l’orologio del Gaia era avanti di tre minuti. Il padrone voleva chiudere prima.'],
 [ben,'Funzionava?'],[ivo,'Sì. Alle dieci e tre venivano tutti qua. Alle dieci precise.']])])
 if(evidence.spot&&evidence.witness&&!evidence.cup)rows.unshift(['Le faccio sentire un rumore.',()=>{clink();tell('cup',[
 [ben,'È nella registrazione delle corriere. Questi due colpi.'],
 [ivo,'Il primo è la tazzina. Il secondo è il manico che cade. Me tremava la mano.'],
 [ben,'C’era anche lei?'],[ivo,'Ada mi fece giurare che non l’avrei detto a nessuno. Poi lo mandò in onda.']])}])
 if(evidence.leaf&&!evidence.requested&&!evidence.poster)rows.unshift(['Che cos’è quel foglio?',leaflet])
 if(evidence.cup&&evidence.requested&&!evidence.poster)rows.unshift([evidence.trade?'Il nostro accordo…':'Mi lascerebbe il foglio?',trade])
 if(evidence.cup&&!evidence.leaf)rows.push(['Che ricordo ha di quella sera?',()=>{say(ivo,'A parte il conto delle tazzine? M’è rimasto giusto questo foglio della mostra.',5);remember('leaf')}])
 if(evidence.poster)rows.unshift(['Come mai le tremava la mano?',()=>say(ivo,'Nella vetrina avevo visto uno che non doveva essere lì.',6)])
 menu(ivo,evidence.poster?'La tengo io, la copia.':evidence.cup?'Era scheggiata già da prima. Ci tengo a dirlo.':'Io non c’ero.',[...rows,bye])
}
function leaflet(){
 if(evidence.poster)return say(ben,'Ivo ha le mani libere, finalmente.',4)
 tell('requested',[[ben,'Posso leggere quel foglio?'],[ivo,'La locandina della mostra sulla radio. Dietro ci sono le altre sedi.'],[ben,'Me la presta?'],[ivo,'È l’unico ricordo che ho di quando registravano qui.']],()=>{if(evidence.cup)choices([['Ho una proposta.',trade],bye])})
}
function trade(){
 if(!evidence.trade)return tell('trade',[[ben,'Una copia del pezzo con la tazzina, in cambio della locandina?'],[ivo,'Purché si sentano tutti e due i colpi. Sennò pare che l’ho fatto apposta.']],()=>choices([['Dagli una copia del nastro',deliverTape],bye]))
 menu(ivo,'Sentiamo un po’.', [['Dagli una copia del nastro',deliverTape],bye])
}
function deliverTape(){clink();tell('poster',[[ivo,'Eccolo. Quello è il mio disastro.'],[ben,'Conservato per i posteri.'],[ivo,'Tieni la locandina. E grazie.']],()=>choices([['Gira la locandina',readFlyer],['Mettila nello zaino',closeTalk]]))
}
function readFlyer(){
 if(!evidence.poster)return
 say(ben,'«Mostra della radio. Catalogo a San Catervo. Pianta degli espositori in Piazza della Libertà.»',8)
 if(!evidence.sites)remember('sites')
 choices([['Riponi',closeTalk]])
}
function askMario(){
 let rows=[['Quanto viene un caffè?',()=>chat([[mario,'Dipende. Lo paghi o lo segno?'],[ben,'C’è differenza?'],[mario,'A fine anno, parecchia.']])]]
 if(!evidence.glass)rows.unshift(['Riconosce questa foto?',showPhoto])
 else {
 rows.unshift(['Le devo ancora qualcosa per mio nonno?',()=>chat([[mario,'Centottantasei caffè in tutto. Diciassette solo la sera della diretta.'],[ben,'Non ho accettato l’eredità.'],[mario,'Allora sul conto tuo ce n’è uno. Cominci piano, come lui.']])])
 if(evidence.spot&&!evidence.witness)rows.unshift(['Sente anche lei questi due colpi?',()=>{clink();tell('witness',[
  [ben,'Sembrano due colpetti sul microfono.'],[mario,'Sul mio microfono? Per carità. Quello costava quanto una Panda.'],
  [mario,'Quella sera serviva Ivo. Il giorno dopo mi portò sei tazzine nuove. Non gli avevo chiesto niente.']
 ])}])
 if(evidence.archive)rows.unshift([evidence.broadcast?'Mi ripete che cosa registrò Ada?':'Cosa c’entra quella radio con Ada?',broadcast])
 else rows.unshift(['Perché veniva qui?',()=>say(mario,'Stava ore davanti alla vetrina. Una volta le ho fatto il conto del vetro.',5)])
 }
 menu(mario,evidence.glass?'Uguale a Vittorio. Anche lui tornava sempre a chiedere una cosa.':'Te lo faccio lungo? Hai la faccia di uno che aspetta spiegazioni.',[...rows,bye])
}
function showPhoto(){
 if(evidence.glass)return say(mario,'Sì, è Ada. E quello dietro è il mio bar. All’epoca avevo più capelli. Sulla carta.',6)
 tell('glass',[[ben,'Mi chiamo Ben. Questa è Ada, mia zia. La conosceva?'],[mario,'Ada! Tu allora sei il nipote di Vittorio.'],[ben,'Quella vetrina è la sua?'],[mario,'Certo. Ogni volta che registrava qualcosa mi faceva staccare la spina al frigo.']])
}
function broadcast(){
 tell('broadcast',[[ben,'Sulla TV ho visto l’archivio della radio. Era per loro che mia zia registrava qui?'],[mario,'Una volta sola. Una pubblicità per le autolinee.'],[ben,'E la facevano in un bar?'],[mario,'Provarono sulla corriera. A ogni fermata scendeva un tecnico. Gino ancora ride quando ne parla.']])
}
function reflectionBar(){
 if(evidence.negative)return reveal()
 if(chapterComplete())return evidence.aligned?deduce():finder()
 tell('window',[[ben,'Il vetro si comporta come uno specchio. Nella foto si vede anche il marciapiede di fronte.']])
}
function chapterComplete(){try{const done=JSON.parse(localStorage.getItem(chapterKey)).done;return done.includes(2)&&done.includes(3)}catch{return false}}
function screenMenu(){
 const rows=[['Ascolta la cronaca',()=>chat([[ben,'«Il portiere esce. Anche il pubblico.»'],[ben,'Per una volta il commento tecnico mi è chiarissimo.']])],
 ['Discorso del sindaco',()=>chat([[ben,'«Sarò breve.»'],[ben,'Sul contatore è appena cambiato il giorno.']])]]
 if(evidence.match)rows.unshift(['Cerca per orario',tune])
 if(evidence.tuned)rows.unshift(['Riascolta le autolinee',()=>startTape(false)])
 menu(ben,'«Radio Libera Tolentino • Archivio del 1994». La radio in televisione. Chissà cosa danno sul tostapane.',[...rows,['Spegni',closeTalk]])
 if(!evidence.archive)remember('archive')
}
function tune(){
 if(!evidence.time)return say(ben,'L’archivio è in ordine di trasmissione. Il fischio finale, purtroppo, non è un’unità di misura.',6)
 if(!evidence.fast)return menu(ben,'Ora del fischio secondo Cesare, 22.20 *',[
 ['Ascolta le 22.20',()=>say(ben,'«…e buon viaggio!» È già finita. Ecco a che serviva l’asterisco.',5)],['Chiudi',closeTalk]])
 const slot=(time,fn)=>[time,fn]
 menu(ben,'Archivio • Ora di trasmissione',[
 slot('22.17',()=>{remember('tuned');startTape(false)}),
 slot('22.20',()=>say(ben,'«…e buon viaggio!» È la coda di una pubblicità. L’appunto di Cesare è preciso al minuto sbagliato.',6)),
 slot('22.23',()=>say(ben,'Le previsioni del tempo. Per domani pioggia. Mi sento di escludere che mi riguardi.',5)),
 ['Chiudi',closeTalk]])
}
function cutTape(){
 remember('heard')
 menu(ben,'È la voce di Ada. L’ultima volta che l’ho sentita ero sulle ginocchia di nonno.',[
 ['Conserva «Non mi venire a cercare»',()=>say(ben,'Sul nastro del nonno finiva proprio così. Il resto perché l’ha tagliato?',6)],
 ['Conserva anche la pausa',()=>{remember('spot');say(ben,'Due colpi durante la pausa. Qualcuno era lì con lei.',6)}],
 ['Riascolta',()=>startTape(false)]])
}
function notes(){
 const e=evidence
 return [
 'Il pensionato ha riconosciuto il Chinatown nella foto.',
 e.window&&'Nel vetro si riflette l’altro lato della strada.',
 e.glass&&'Mariuccio staccava il frigo mentre Ada registrava.',
 e.archive&&'La TV in vetrina trasmette l’archivio di Radio Libera Tolentino.',
 e.broadcast&&'Ada incise una pubblicità delle autolinee. Mariuccio dice che Gino se la ricorda.',
 e.match&&'Per Gino lo spot seguì il fischio finale. Cesare annotò l’ora.',
 e.time&&'Cesare • 22.20 sul quadrante del Gaia. Asterisco di Ivo.',
 e.fast&&'Ivo • Il Gaia era avanti di tre minuti.',
 e.heard&&'Sul nastro del nonno mancava la seconda frase. «C’è la corriera fin sotto casa.»',
 e.spot&&'Ho una copia della pausa con i due colpi.',
 e.leaf&&'Sul foglio di Ivo si legge «Mostra della radio».',
 e.witness&&'La sera della registrazione Ivo serviva al bar. Il giorno dopo ricomprò le tazzine.',
 e.cup&&'Ivo ha riconosciuto il rumore della sua tazzina.',
 e.trade&&!e.poster&&'Ho promesso una copia a Ivo in cambio del foglio.',
 e.poster&&'La locandina è mia.',
 e.sites&&'Mostra • Catalogo a San Catervo, pianta in piazza.',
 e.negative&&'Sul bordo tagliato della foto c’è scritto 7B.'
 ].filter(Boolean)
}
function requestHint(){
 const e=evidence
 let msg=!e.glass?'Chi lavora dietro quella vetrina potrebbe riconoscere Ada.':!e.archive?'Che programma passa sul piccolo televisore?':!e.broadcast?'Mariuccio e il frigo. Ora hai qualcosa di nuovo da chiedergli.':!e.match?'Gino è seduto a sinistra davanti al Gaia.':!e.time?'Che cosa c’è sul margine del giornale di Cesare?':!e.fast?'L’asterisco è di Ivo, all’Angolo.':!e.heard?'Cerca per orario sulla TV. L’orologio del Gaia era avanti.':!e.spot?'Riascolta lo spot e confronta la pausa con il vecchio nastro.':!e.witness?'Mariuccio potrebbe riconoscere i rumori del suo bar.':!e.cup?'Che cosa ricorda Ivo di quella sera?':!e.leaf?'Osserva cosa tiene Ivo.':!e.requested?'Chiedi a Ivo che cos’è il foglio.':!e.trade?'Chiedi a Ivo se ti lascia il foglio.':!e.poster?'Consegna la copia a Ivo.':!e.sites?'Leggi il retro della locandina.':chapterComplete()?'Confronta il riflesso nel vetro del Chinatown.':'Sulla mappa trovi le due sedi della mostra.'
 if(e.negative)msg=e.keyTower?'La chiave apre la torre in piazza.':'Chiedi in piazza chi custodisce i documenti del Comune.'
 menu(ben,msg,[['Chiudi',closeTalk]])
}
function notebook(pos){
 move(x);closeTalk()
 const lines=notes(),i=pos??lines.length-1,rows=[]
 if(i)rows.push(['‹ Prima',()=>notebook(i-1)])
 if(i<lines.length-1)rows.push(['Dopo ›',()=>notebook(i+1)])
 menu(ben,(i+1)+' / '+lines.length+'   '+lines[i],[...rows,['Chiedi un indizio',requestHint],['Chiudi',closeTalk]])
}
const talks=[askGino,()=>menu(nello,'È occupata.',[
 ['Ma non c’è nessuno.',()=>chat([[nello,'È di mia moglie.'],[ben,'Quando arriva?'],[nello,'Appena dico qualcosa che non dovevo dire.']])],
 ['È tanto che sta qui?',()=>chat([[nello,'Vedi quella buca? Nel ’95 ce ne fecero una seconda accanto.'],[ben,'Le distingue ancora?'],[nello,'La piccola prende il sole solo al mattino.']])],bye]),
 news,askMario,askIvo,()=>menu(aldo,'Non credo a una parola di quello che dice Ivo.',[
 ...(evidence.fast?[['Nemmeno sull’orologio?',()=>chat([[aldo,'Quello sì. Una volta entravi al Gaia alle dieci e uscivi da qui alle dieci meno due.'],[ben,'E come facevate?'],[aldo,'Un caffè al volo.']])]]:[]),
 ['Stava qui anche nel ’94?',()=>say(aldo,'No. Stavo sulla sedia di sinistra. Poi c’è stato il ribaltone.',5)],bye])]
const looks=['Ha salutato tre persone. Sono passate due persone.','Il bastone si muove a ogni pettegolezzo. È un sismografo.','La pagina dello sport è piegata in quattro.','Gilet rosso, strofinaccio bianco. Un professionista.','Tiene un foglio piegato.','È seduto come uno che ha già letto i commenti.']
function actionsFor(i){
 const n=locals[i],rows=[['speak','Parla con '+n.name,talks[i]],['see','Osserva',i===4?()=>{if(!evidence.poster&&!evidence.leaf){say(ben,'Sul foglio di Ivo leggo «Mostra della radio».',5);remember('leaf')}else say(ben,evidence.poster?'Ha le mani libere.':'È la locandina della mostra.',4)}:()=>say(ben,looks[i],5)]]
 if(i===2)rows.push(['picture','Giornale',newspaper])
 else if(i===4&&evidence.trade&&evidence.spot&&!evidence.poster)rows.push(['record','Offri copia',trade])
 else if(i!==4)rows.push(['picture','Mostra foto',i===3?showPhoto:()=>say(n,['Quel vetro? Chinatown. Da qui si vede pure chi entra senza salutare.','La signora non la conosco. Lui invece sì. È il mio riflesso.','','','','Bella. Quella sedia alla finestra era mia.'][i],5)])
 return rows
}
function avenueItems(){
 let row=locals.map((n,i)=>({n:n.name,v:[n.u,n.y-n.h/2,i===3?52:58,n.h/2+6],x:[210,620,696,1040,1550,1990][i]/143,get actions(){return actionsFor(i)}}))
 const item=(n,u,v,w,h,pos,actions)=>row.push({n,v:[u,v,w,h],x:pos/143,get actions(){return typeof actions==='function'?actions():actions}})
 item('Televisore',1011,432,62,54,880,()=>[['volume','Programmi',screenMenu],['see','Guarda',()=>say(ben,'Un televisore a tubo catodico. C’è ancora il segno di dove gli davano le botte.',5)],...(evidence.match?[['record','Archivio',tune]]:[])])
 item('Vetrina',944,405,165,114,795,[['see','Riflesso',reflectionBar],['picture','Confronta foto',reflectionBar]])
 item('Bar Gaia',340,271,165,51,220,[['see','Leggi',()=>say(ben,'Una palma a Tolentino. Almeno siamo in due ad aver sbagliato clima.')],['speak','Gino',askGino]])
 item('Chinatown',900,284,174,47,1050,[['see','Leggi',()=>say(ben,'Da Montréal alla Cina cambiando a Fabriano.')],['speak','Mariuccio',askMario]])
 item('Bar dell’Angolo',1791,339,110,79,1860,[['see','Leggi',()=>say(ben,'Le indicazioni di nonno erano «gira all’Angolo». Ci ho messo vent’anni.')],['speak','Ivo',askIvo]])
 item('Vicolo',705,423,47,114,698,[['see','Guarda',()=>say(ben,'Ci passa una persona alla volta. Le voci, invece, in entrambi i sensi.')],['map','Mappa',()=>mapOpen(true)]])
 return row
}

async function loadStreet(){
 voices=img('voci');scene=img('viale');people=img('cast');bike=img('bravo')
 avenue=true;entering=false;x=target=190/143;items=avenueItems()
 $('#closeup').hidden=true;$('#noteBook').hidden=false
 $('#noteBook').onclick=()=>notebook()
 $('#photo').onclick=()=>{move(x);say(ben,'Ada davanti al Chinatown. Sul retro, la calligrafia di nonno. «Dove tutti parlano e nessuno ascolta.»',6)}
 $('#tape').onclick=()=>{move(x);if(evidence.spot)menuTape();else say(ben,'Nastro libero. Le pile hanno più energia di me.',4)}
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
 if(chapterComplete()){x=target=820/143;scrollXbar=200}
 else if(!evidence.glass&&!evidence.archive)say(ben,'Nonno diceva che per sapere tutto bastava fare due passi. Non aveva specificato quanto duravano.',6)
 requestAnimationFrame(tick)
}
function menuTape(){
 move(x)
 menu(ben,'La voce di Ada. E quei due colpi subito dopo.',[['Riascolta',()=>startTape(true)],['Riponi',closeTalk]])
}
if(new URLSearchParams(location.search).get('luogo')==='viale'&&canTravel())loadStreet().catch(err=>{console.error(err);$('#tip').hidden=false;$('#tip').textContent='Il viale non si è caricato. Ricarica la pagina.'})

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
  $('#finder p').textContent='Provino di Ada · Vetrina del Chinatown, secondo montante.'
 }
 quit.onclick=()=>box.hidden=true
 left.onclick=()=>{slide=max(-4,slide-1);refresh()}
 right.onclick=()=>{slide=min(4,slide+1);refresh()}
 shoot.onclick=()=>{
  if(slide){$('#finder p').textContent='Nella stampa di Ada il bordo della targa tocca il montante.';return}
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
  try{const k=chapterKey,s=JSON.parse(localStorage.getItem(k));for(const item of ['Confronto',s.bag.includes('Negativo 7B')?'Negativo 7B':'Riferimento 7B'])if(!s.bag.includes(item))s.bag.push(item);if(!s.done.includes(4))s.done.push(4);localStorage.setItem(k,JSON.stringify(s))}catch{}
  reveal()
 }]])
}
function reveal(){
 chat([[ben,'Pensavo di avere l’ultima foto di mia zia.'],[mario,'E invece?'],[ben,'È l’ultima che ha fatto lei. Manca mezzo finestrino. Sul bordo c’è scritto 7B.'],[mario,'Se cerchi chi c’era, chiedi a Gino, a Ivo e al vecchio conto del bar.'],[ben,'Il conto parla?'],[mario,'Quello de tuo nonno ancora piange.']],()=>menu(ben,'Negativo 7B. Trovare la stampa intera. E non far vedere a mamma il conto.',[['Appunti',()=>notebook()],['Resta sul viale',closeTalk]]))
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
