'use strict'
const Chiostro=cloister?(()=>{
 const s=evidence.chiostro??={},fr={stop:0},art=img('nicola'),friar=img('frate58')
 const speak=str=>say(ben,str,5),look=fn=>['see','Guarda',fn],use=(n,fn)=>['exit',n,fn]
 const obj=(n,v,pos,actions)=>({n,v,x:pos/143,get actions(){return actions()}})
 const mark=k=>{s[k]=true;saveStation();inventory()}
 const tell=(k,lines)=>chat(lines,()=>mark(k))
 let release=-10,dogHop=-10
 const waterVoice={stop:0}
 function inventory(){
  if(!$('#lastra7b')){
   const glass=document.createElement('button');glass.id='lastra7b';glass.ariaLabel=glass.dataset.label='Lastra 7B'
   glass.innerHTML='<img src="ombre55.webp" style="width:92%;border:1px solid #d2a86b;border-radius:3px" alt="">'
   glass.onclick=()=>move(934/143,()=>faceItem(items.find(z=>z.n==='Fra Mario'),plate))
   $('#tray').append(glass)
  }
  if(!s.bell||$('#sigillo'))return
  const b=document.createElement('button');b.id='sigillo';b.ariaLabel=b.dataset.label='Campanella'
  b.innerHTML='<svg viewBox="0 0 48 48"><path d="M21 19V6Q24 1 27 6V19Q36 21 36 31L42 38Q24 43 6 38L12 31Q12 21 21 19" fill="#dfa43b" stroke="#572a17" stroke-width="3"/><path d="M18 29L21 23M13 35H34" stroke="#fff1a7" stroke-width="3"/></svg>'
  b.onclick=()=>{move(x);inspect()};$('#tray').append(b)
 }
 function inspect(){
  if(s.stamp)return speak('Sul manico c’è il sigillo della biblioteca. Registro dei prestiti, volume II.')
  tell('back',[[ben,'Il manico finisce con una piastrina. Lettere in rilievo, tutte al contrario.'],[ben,'O è un timbro o è il primo caso di dislessia del bronzo.']])
 }
 function plate(){
  if(!s.met)return speak('Sulla lastra siamo in due a guardare nonno. Io e qualcosa che ha le corna.')
  if(s.confession)return say(fr,'Tuo nonno si tolse il cappello per salutare. L’ombra se lo tenne in testa.',6)
  tell('confession',[[ben,'Questa è la Rancia. Nonno è lì da solo. Di chi è la seconda ombra?'],[fr,'Ada la chiamava il Notaio. Ogni volta che qualcuno faceva una promessa, lui era presente.'],[ben,'Un diavolo che si occupa di contratti?'],[fr,'Il diavolo. Per i contratti aveva già il Comune.'],[ben,'Che cosa gli ha promesso nonno?'],[fr,'Di non tornare più a Tolentino. In cambio il tuo nome doveva sparire dal registro.']])
 }
 function listen(){
  if(!s.done)return chat([[ben,'C’è nessuno?'],[ben,'…Nessuno.'],[ben,'Una risposta più chiara di quella dell’ufficio tecnico.']])
  if(!s.confession)return speak('Due firme di nonno. E sulla lastra della torre, due ombre. Devo mostrarla a Fra Mario.')
  if(!s.echoRule)return tell('echoRule',[[ben,'Sento qualcuno fischiare, ma viene da sotto.'],[fr,'Tuo nonno si affacciava qui per chiamarti. Dal fondo il fischio tornava al contrario.'],[ben,'Mi diceva che se mi perdevo dovevo rispondergli con lo stesso richiamo.'],[fr,'E se stavolta si fosse perso lui?']])
  well()
 }
 function well(){
  closeTalk();bagOpen(false)
  const el=document.createElement('dialog')
  el.id='finder';el.className='well56'
  el.innerHTML='<header><strong>San Nicola · Il pozzo</strong><button aria-label="Chiudi">×</button></header><div class="water"><div class="ripples"></div><div class="soundmarks"></div></div><footer></footer><p role="status"></p>'
  $('main').append(el)
  const msg=el.querySelector('p'),marks=el.querySelector('.soundmarks'),footer=el.querySelector('footer')
  let notes=[],timers=[],busy=false
  const later=(fn,ms)=>timers.push(setTimeout(()=>{if(el.open)fn()},ms))
  function close(){timers.forEach(clearTimeout);el.close();el.remove()}
  el.querySelector('button').onclick=close
  el.oncancel=e=>{e.preventDefault();close()}
  function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(!busy)fn()};footer.append(b)}
  function show(a){
   marks.replaceChildren()
   for(let val of a){const bar=document.createElement('i');bar.className=val?'long':'';marks.append(bar)}
   marks.setAttribute('aria-label',a.map(v=>v?'lungo':'corto').join(', '))
  }
  function sound(v){
   whistle([v?.48:.14])
   if($('#ambient').checked)el.querySelector('.ripples').animate([{opacity:.95,transform:'scale(.16)'},{opacity:0,transform:'scale(1)'}],{duration:v?950:560})
  }
  function clear(){notes=[];show([]);msg.textContent='Ben si sporge. Il fondo del pozzo è liscio come uno specchio.'}
  function add(v){
   notes.push(v);sound(v);show(notes)
   msg.textContent='Ben  ·  '+marks.getAttribute('aria-label')
   if(notes.length<3)return
   const echo=notes.slice().reverse(),heard=[]
   busy=true;footer.inert=true
   let delay=970
   for(const e of echo){
    later(()=>{heard.push(e);show(heard);sound(e);msg.textContent='Eco  ·  '+marks.getAttribute('aria-label')},delay)
    delay+=e?680:360
   }
   later(()=>{
    footer.inert=false;busy=false;notes=[]
    if(echo.join('')!=='001'){msg.textContent='Eco  ·  '+marks.getAttribute('aria-label')+'. Il cane non si muove.';return}
    awake=t;mark('answered');answer()
   },delay+320)
  }
  function answer(){
   footer.replaceChildren();marks.textContent='BEN';marks.removeAttribute('aria-label');marks.classList.add('reflected')
   msg.textContent='Una voce dal fondo. «Ben? Sei tu?»'
   button('Rispondi',()=>{close();reply()})
  }
  function reply(){
   const voice=waterVoice
   chat([[ben,'Nonno?'],[voice,'Ti sei fatto alto.'],[ben,'Tu invece sei finito in un pozzo. Direi che ho vinto io.'],[voice,'Al ponte, guarda il fiume. E se ti vedi da solo, torna indietro.'],[ben,'Aspetta. Come faccio a sapere che sei tu?'],[voice,'Sei sempre arrivato secondo.'],[fr,'Ben… stavolta il cane non è partito.']],()=>{mark('bridgeClue');stationAlert('Appunto di Ben','Ponte del Diavolo · Il riflesso')})
  }
  el.showModal()
  if(s.answered)return answer()
  button('Corto',()=>add(0));button('Lungo',()=>add(1));button('Ricomincia',clear)
  clear()
 }
 function photoHere(){
  if(!s.met)return speak('Ada al Chinatown. Sul bordo si vede la mano di chi le sta porgendo qualcosa.')
  if(s.done)return say(fr,'Tieni tu la foto. Per anni l’ho vista solo dalla parte sbagliata.',5)
  if(!s.stamp&&s.photo)return say(fr,'La campanella ha sempre lasciato il segno. Specie sulla mia scrivania.',5)
  if(!s.stamp)return tell('photo',[[fr,'La mano che spunta di lato è mia. Le stavo dando la campanella.'],[ben,s.bell?'L’ho appena recuperata dal cane.':s.free?'Il cane l’ha appena mollata.':'E come mai adesso ce l’ha il cane?'],[fr,'Ha un concetto molto ampio di «riporta».']])
  tell('done',[[ben,'Volume due. È quello che stava prestando ad Ada?'],[fr,'Guarda la vetrina del bar. Nel riflesso. Chi tiene la macchina fotografica?'],[ben,'Nonno. Quel cappello lo metteva persino in casa.'],[fr,'E quello seduto accanto ad Ada?'],[ben,'…Ha lo stesso cappello.'],[fr,'Il giorno dopo mi portarono due copie del registro. In una tuo nonno era partito.'],[ben,'E nell’altra?'],[fr,'Nell’altra mi firma ancora i prestiti. L’ultimo è di martedì.']])
 }
 function talk(){
  if(!s.met)return tell('met',[[ben,'Fra Mario? Ada mi ha detto di cercarla qui. In una cassetta di trent’anni fa.'],[fr,'E sei arrivato prima di quello che deve aggiustare il pozzo.'],[ben,'Sono Ben Detto.'],[fr,'Lo so. Tuo nonno mi mandava una foto ogni Natale. L’ultima avevi due denti.'],[ben,'Ci ho lavorato parecchio, da allora.']])
  const rows=[]
  if(s.stamp&&!s.done)rows.push(['Il sigillo dice «Biblioteca · II».',()=>chat([[fr,'È l’indice dei prestiti. Ada mi chiese la prova che tuo nonno fosse qui.'],[ben,'E lei gliel’ha data?'],[fr,'Al Chinatown. Qualcuno ci fece una foto.']])])
  if(!s.confession)rows.push(['Le mostro la lastra della Rancia.',plate])
  if(s.done&&s.confession&&!s.answered)rows.push(['Come faccio a parlare con nonno?',()=>chat([[fr,'Se ero in ritardo, tuo nonno mi lasciava i messaggi al pozzo.'],[ben,'Quindi è una segreteria telefonica.'],[fr,'Con ottima ricezione. L’unico problema è quando piove.']])])
  if(s.guard&&!s.whistle)rows.push(['Come si chiama il cane?',()=>tell('whistle',[[fr,'Io lo chiamo «Via di lì». Tuo nonno faceva due fischi corti e uno lungo.'],[ben,'Con quello chiamava anche me!'],[fr,'Eri tu quello che arrivava secondo.']])])
  if(!s.promise)rows.push(['Alla torre ho sentito tredici rintocchi.',()=>tell('promise',[[fr,'Quando li sentii io ne scrissi tredici sul verbale. Me lo restituirono corretto.'],[ben,'Dodici?'],[fr,'«Dodici e un intervento migliorativo».']])])
  if(s.done)rows.push(['Che libro ha preso martedì?',()=>say(fr,'L’orario ferroviario del 1994. Lo rinnova da trent’anni.',6)])
  rows.push(['Come procede il restauro?',()=>chat([[fr,'Hanno inaugurato la fine dei lavori.'],[ben,'E il pozzo?'],[fr,'Non era invitato.']])],bye)
  menu(fr,'Dimmi, Ben.',rows)
 }
 function dog(){
  awake=t
  if(s.free)return speak('Ora dorme con la coscienza pulita. Il che fa uno di noi.')
  tell('guard',[[ben,'È il cane della stazione. Sotto la zampa ha una campanella.'],[ben,'Appena avvicino la mano, stringe. E io di mani ne ho appena due.']])
 }
 function call(){
  awake=t
  if(s.free)return speak('Ha già fatto la sua parte. È in pausa sindacale.')
  if(!s.guard)return dog()
  if(!s.whistle)return speak('«Qua, bello!» Ha guardato dietro di sé. Che modestia.')
  menu(ben,'Vediamo se ricordo…',[
   ['Un fischio lungo e due corti',()=>{whistle([.43,.12,.12]);speak('Ho ottenuto un orecchio. Siamo a metà strada.')}],
   ['Due fischi corti e uno lungo',()=>{
    whistle([.12,.12,.43])
    
    release=t+.62;dogHop=t+.62;awake=t;mark('free');speak('Ha mollato la campanella. E adesso mi viene da correre verso casa.')
   }],bye])
 }
 function stamp(){
  if(s.stamp)return speak('Il sigillo è ancora leggibile. «Biblioteca di San Nicola. Prestiti. II».')
  if(!s.back)return speak('Terra fresca e umida. Qui almeno qualcuno ha ricevuto l’acqua.')
  cue(260);tell('stamp',[[ben,'Premo il manico nella terra, sollevo e…'],[ben,'«Biblioteca di San Nicola. Prestiti. II».'],[ben,'Ho appena inventato la stampa a caratteri compostabili.']])
 }
 function notebook(){
  move(x);speak(s.bridgeClue?'Nonno mi ha detto di guardare il fiume dal Ponte del Diavolo. Se mi vedo da solo devo tornare indietro.':s.echoRule?'Al pozzo il fischio torna al contrario. Nonno ci chiamava con due corti e uno lungo.':s.done&&s.confession?'L’unica cosa che Ada mi ha detto sul nastro era di andare al pozzo.':s.done?'Martedì qualcuno ha firmato col nome di nonno. Biblioteca, registro II.':s.stamp?'Sul timbro leggo «Biblioteca di San Nicola · Prestiti · II».':s.back?'La scritta sul manico è rovesciata e in rilievo.':s.whistle?'Nonno ci chiamava con due fischi corti e uno lungo.':s.met?'Fra Mario conosceva nonno. E la mia prima dentizione.':'Ada sul nastro «Cerca Fra Mario a San Nicola, al pozzo».')
 }
 function targets(){return [
 obj('Fra Mario',[1085,568,60,98],934,()=>[['speak','Parla',talk],look(()=>speak('Gli occhiali sono al collo. Mi ha già inquadrato benissimo.')), ...(s.met?[['picture','Mostra foto',photoHere]]:[])]),
 obj('Cane',[547,610,68,46],663,()=>[look(dog),['heart','Chiama',call]]),
 obj('Pozzo',[901,500,108,68],751,()=>[look(()=>speak('Sul bordo ci sono due iniziali. A e D. La D è girata al contrario.')),use('Ascolta',listen),...(s.echoRule?[['volume','Fischia',well]]:[])]),
 obj('Gerani',[807,548,50,45],706,()=>[look(()=>speak('La terra è così morbida che si vede ancora l’impronta del pollice di Fra Mario.')),s.back?use('Premi il sigillo',stamp):use('Tocca',stamp)]),
 obj('Panchina',[440,488,90,35],341,()=>[look(()=>speak('Il legno è liscio solo alle estremità. Anche qui in mezzo si lascia posto a qualcuno.')),use('Riposa',()=>speak('Dopo quelle scale mi siedo e divento un bene immobile.'))]),
 obj('Affreschi',[1353,409,91,67],1320,()=>[look(()=>speak('Quello che indica il cielo ha la mia espressione quando cerco il binario.')),use('Osserva',()=>speak('C’è un cane anche qui. Stessa faccia. Probabilmente stesso contratto.'))]),
 obj('Oleandro',[1668,462,64,92],1522,()=>[look(()=>speak('Fiori rosa. Mia nonna li avrebbe definiti «quelli di là».')),use('Annusa',()=>speak('Sa di domeniche interminabili e sedili di Fiat al sole.'))])
 ]}
 function refresh(){
  items=targets()
  if(s.free&&!s.bell)items.unshift(obj('Campanella',[442,643,39,35],358,()=>[look(()=>speak('Una campanella di ottone con un manico stranamente largo.')),use('Prendi',()=>{mark('bell');cue(740);refresh();speak('Presa. Il cane ha appena perso il suo unico bene mobile.')})]))
  labels.replaceChildren();lastLayout=''
 }
 function frame(dt){
  animate(dt)
  const u=x*143
  scrollXbar+=(clamp(u-vw*.47,0,catWidth-vw)-scrollXbar)*(1-Math.exp(-dt*6))
  g.save();g.scale(canvas.width/vw,canvas.height/724);g.translate(-scrollXbar,0)
  g.drawImage(art,0,0,catWidth,724)
  if($('#ambient').checked)for(let j=0;j<52;j++){g.fillStyle='rgba(255,244,171,'+(.34+.25*sin(t*2+j))+')';g.fillRect((j*71+t*12)%catWidth,216+j*67%401+sin(t+j)*8,2,2)}
  Luce.scenery()
  const active=who===fr&&fr.stop>t,a=t-spoken
  const i=active?(a<.45?3:a<.93?2:a<1.6?(s.done?5:4):a%1<.48?2:0):t%4.8<.16?1:0
  shadow(1095,654,71,7,.54)
  g.save();g.translate(1085,654);if(u>1100)g.scale(-1,1)
  const h=172+sin(t*3)*.65,k=h/490,px=[254,757,1259,255,757,1262][i]
  Luce.actor('Fra Mario',friar,i%3*512,i>2?512:0,512,512,(i%3*512-px)*k,-502*k,512*k,512*k);g.restore()
  const da=t-awake
  shadow(548,640,58,6,.64)
  g.save();const jump=sin(pi*clamp((t-dogHop)*1.8));g.translate(548+9*jump,643-9*jump);g.scale(1.34,1.34);sprite(passi,8+(da<.18?1:da<.4?2:da<2.1?3:da<2.5?2:t%8>7?1:0),0,0);g.restore()
  if(!s.bell){
   const f=s.free?clamp((t-release-.24)*2):0
   if(f===1&&wheel.hidden&&items[0].n!=='Campanella')refresh()
   g.save();g.translate(516-74*f,639-19*sin(pi*f));shadow(1,8,18,4,.65);g.rotate(-.75+f*6.28)
   g.lineWidth=2;g.strokeStyle='#5b2c0f';g.fillStyle='#edac32';g.fill(new Path2D('M-3 -18H3V-8Q10 -7 10 2L15 7H-15L-10 2Q-10 -7 -3 -8Z'));g.stroke(new Path2D('M-3 -18H3V-8Q10 -7 10 2L15 7H-15L-10 2Q-10 -7 -3 -8Z'));g.fillStyle='#fff5a8';g.fillRect(-6,-4,3,7);g.restore()
  }
  shadow(u+20,668,72,8,.47);shadow(u,668,32,5,.65)
  g.save();g.translate(u,668);g.scale(.8,.8);drawBen(0,0);g.restore();g.restore()
  streetSound()
  if(t>talkUntil&&!$('#choices').childElementCount)$('#say').textContent=''
  else if(who)place($('#say'),...streetPoint(who===ben?u:who===waterVoice?901:1085,who===ben?441:who===waterVoice?416:465))
  if(!wheel.hidden)positionWheel()
 }
 async function start(){
  avenue=true;entering=false;x=target=287/143;scrollXbar=0;refresh();inventory()
  $('#closeup').hidden=true;$('#noteBook').hidden=false;$('#noteBook').onclick=notebook
  $('#photo').onclick=()=>{move(934/143,()=>faceItem(items.find(z=>z.n==='Fra Mario'),photoHere))}
  $('#tape').onclick=()=>{move(x);speak('Ada, dopo il tredicesimo rintocco. «Cerca Fra Mario. San Nicola, al pozzo.»')}
  $('#flyer').onclick=()=>{move(x);speak('La locandina della mostra. Ada ha lasciato due segni sul margine.')}
  $('main').classList.add('viale');$('#voices').parentElement.hidden=false
  canvas.ariaLabel=document.title='Ben Detto · Chiostro di San Nicola'
  await Promise.all([ready,art.decode(),friar.decode()])
  catWidth=art.width*724/art.height
  canvas.width=1440;canvas.height=810;stage.style.backgroundImage='none'
  if(atlasReady)paintMap()
  if(s.bridgeClue)speak('Il ponte. E io che per una volta speravo in un’indicazione tipo «seconda a destra».')
  else if(!s.met)speak('Ada diceva «Al pozzo». E il cane è arrivato prima di me. Di nuovo.')
  requestAnimationFrame(tick)
 }
 start().catch(e=>{console.error(e);$('#tip').hidden=false;$('#tip').textContent='Ricarica il chiostro.'})
 return {frame}
})():null
function whistle(lengths){
 if(!soundOn||!window.AudioContext)return
 ac??=new AudioContext();ac.resume()
 let at=ac.currentTime
 for(let length of lengths){
  let o=ac.createOscillator(),v=ac.createGain()
  o.frequency.setValueAtTime(1160,at);o.frequency.linearRampToValueAtTime(1320,at+.075);o.frequency.linearRampToValueAtTime(1250,at+length)
  v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(.034,at+.025);v.gain.linearRampToValueAtTime(.023,at+length-.035);v.gain.linearRampToValueAtTime(0,at+length)
  o.connect(v).connect(ac.destination);o.start(at);o.stop(at+length);at+=length+.105
 }
}
