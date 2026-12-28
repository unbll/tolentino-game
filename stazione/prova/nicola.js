'use strict'
 const bell61=new Image()
 bell61.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="128" viewBox="-20 -16 45 32">
 <defs>
 <linearGradient id="brass" x2="0" y2="1"><stop stop-color="#b35821"/><stop offset=".15" stop-color="#ffd578"/><stop offset=".27" stop-color="#fff3b3"/><stop offset=".42" stop-color="#de8a32"/><stop offset=".62" stop-color="#ad5217"/><stop offset=".86" stop-color="#6c2c14"/><stop offset="1" stop-color="#f8a94b"/></linearGradient>
 <radialGradient id="mouth"><stop stop-color="#260e12"/><stop offset=".72" stop-color="#58201a"/><stop offset="1" stop-color="#a44c22"/></radialGradient></defs>
 <g stroke="#532417" stroke-linejoin="round" stroke-width="1.5" fill="url(#brass)">
 <path d="M3 -3L19 -2.5V3H3Z"/><rect x="17" y="-4" width="5" height="9" rx="1.4"/>
 <path d="M-12 -12C-6 -6 4 -11 6 -3V3C3 11 -5 6 -12 12Z"/>
 <path d="M-6 -9Q0 0 -6 9M-4 -8Q1 0 -4 8" stroke-width=".8" fill="none"/>
 <ellipse cx="-12" rx="5.6" ry="13"/><ellipse cx="-12" rx="4" ry="10.6" fill="url(#mouth)" stroke-width="1"/>
 <path d="M-9 0L-15 2" stroke="#b77332" stroke-width="2"/><circle cx="-16" cy="2" r="2.7" stroke-width=".8"/>
 <path d="M-16 -7Q-13 -15 -10 -10M-2 -5L2 -4" fill="none" stroke="#fff1b1" stroke-linecap="round"/></g></svg>`)
const Chiostro=cloister?(()=>{
 const s=evidence.chiostro??={},fr={stop:0},art=img('nicola'),friar=img('frate59')
 const speak=str=>say(ben,str,5),look=fn=>['see','Guarda',fn],use=(n,fn)=>['exit',n,fn]
 const obj=(n,v,pos,actions)=>({n,v,x:pos/143,get actions(){return actions()}})
 const mark=k=>{s[k]=true;saveStation();inventory()}
 const tell=(k,lines)=>chat(lines,()=>mark(k))
 let release=-10
 // Bell in profile. The mouth is at the left, the seal slips under the paw.
 const bellArt=bell61
 const rollTime=.76
 let ringing=false,respondAt=-1,earUntil=-1
 function companion(){
  const elapsed=t-release,rolling=s.free&&elapsed>=0&&elapsed<rollTime
  const p=s.free?clamp(elapsed/rollTime):0
  const push=s.free?sin(pi*clamp((elapsed+.22)/.43)):0
  const age=t-awake
  // Keep the weight on the back legs. The forepaws reach forward as the last whistle ends.
  shadow(551,641,84,10,.56);shadow(552,639,57,5,.76)
  if(!s.bell){
   const travel=1-(1-p)**2
   const bx=493-54*travel,by=633+8*travel
   const rock=sin(5*pi*p)*(1-p)*.28
   shadow(bx+4,by+10,26,4,.46)
   shadow(bx-11,by+9,9,2.4,.74)
   shadow(bx+18,by+9,7,2,.56)
   g.save();g.translate(bx,by-abs(rock)*11);g.rotate(.26+rock)
   g.drawImage(bellArt,-20,-16,45,32)
   g.restore()
   if(!s.free||elapsed<0)shadow(505,638,9,3,.65)
   if(rolling&&!ringing){ringing=true;cue(1130)}
   if(respondAt>=0&&t>=respondAt){
    if(spoken<release-.8&&clickTime<release-.8&&!nextLine&&wheel.hidden&&!$('#choices').childElementCount)
     speak('Ha mollato la campanella. E adesso mi viene da correre verso casa.')
    respondAt=-1
   }
   if(p===1&&wheel.hidden&&items[0].n!=='Campanella')refresh()
  }
  // Match the toes and rump across the four hand-drawn poses.
  const alert=age<.13?1:age<.28?2:age<1.78?3:age<2.04?2:age<2.34?1:0
  const pose=t<earUntil?1:alert||(t%8>7.38?1:0)
  const breath=sin(t*2.7)*.009
  g.save()
  g.translate(605,640)
  g.scale(1+push*.105,1+breath-.044*push)
  g.translate(-57+[0,0,1,5][pose],[3,3,5,7][pose])
  g.scale(1.34,1.34)
  sprite(passi,8+pose,0,0)
  g.restore()
 }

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
  const icon=bellArt.cloneNode();icon.alt='';icon.style.cssText='width:100%;transform:rotate(-63deg)';b.append(icon)
  b.onclick=()=>{move(x);inspect()};$('#tray').append(b)
 }
 function inspect(){
  cue(1130)
  speak(s.history?'Prima due fischi corti e uno lungo. Poi toccava al cane.':'Sotto il bordo c’è una A incisa. Come sulla foto di Ada. Chissà se Fra Mario la riconosce.')
 }
 function history(){
  tell('history',[[fr,'Ancora ce l’ha…'],[ben,'La riconosce?'],[fr,'Era al collo del cane di tuo nonno. Lui fischiava nel pozzo. Quando il richiamo tornava indietro, il cane scuoteva la testa.'],[ben,'E rispondeva con la campanella. Quanti anni avrebbe questo cane?'],[fr,'Troppi.'],[fr,'Ada la volle il giorno che ci fotografarono al bar. Ce l’hai ancora quella foto?']])
 }
 function plate(){
  if(!s.met)return speak('Sulla lastra siamo in due a guardare nonno. Io e qualcosa che ha le corna.')
  if(s.confession)return say(fr,'Tuo nonno si tolse il cappello per salutare. L’ombra se lo tenne in testa.',6)
  tell('confession',[[ben,'Questa è la Rancia. Nonno è lì da solo. Di chi è la seconda ombra?'],[fr,'Ada la chiamava il Notaio. Ogni volta che qualcuno faceva una promessa, lui era presente.'],[ben,'Un diavolo che si occupa di contratti?'],[fr,'Il diavolo. Per i contratti aveva già il Comune.'],[ben,'Che cosa gli ha promesso nonno?'],[fr,'Di non tornare più a Tolentino. In cambio il tuo nome doveva sparire dal registro.']])
 }
 function listen(){
  if(s.bell&&!s.history&&!s.done)return speak('Il suono rimbalza fino a Fra Mario. Ha alzato la testa appena ha sentito la campanella.')
  if(s.history&&!s.done)return speak('Ada aveva la campanella al bar. Cosa avrà visto Fra Mario in quella foto?')
  if(!s.done)return chat([[ben,'C’è nessuno?'],[ben,'…Nessuno.'],[ben,'Una risposta più chiara di quella dell’ufficio tecnico.']])
  if(!s.confession)return speak('Due firme di nonno. E sulla lastra della torre, due ombre. Devo mostrarla a Fra Mario.')
  if(!s.echoRule)return tell('echoRule',[[ben,'Sento qualcuno fischiare, ma viene da sotto.'],[fr,'Nel duemilauno tuo nonno si affacciava qui per chiamarti. Dal fondo il fischio tornava al contrario.'],[ben,'Mi diceva che se mi perdevo dovevo rispondergli con lo stesso richiamo.'],[fr,'E se stavolta si fosse perso lui?']])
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
    awake=t;mark('echoHeard');respondWithBell()
   },delay+320)
  }
  function respondWithBell(){
   footer.replaceChildren();cue(1130)
   msg.textContent='Dal fondo, dopo il fischio, arriva un tintinnio. Il cane è immobile.'
   button('Fischia ancora',()=>{whistle([.12,.12,.43]);msg.textContent='Ben · Io ho fatto la parte di nonno. Ora toccherebbe al cane.'})
   button('Suona la campanella',()=>{clink();mark('answered');answer()})
  }
  function answer(){
   footer.replaceChildren();marks.textContent='BEN';marks.removeAttribute('aria-label');marks.classList.add('reflected')
   msg.textContent='Una voce dal fondo. «Ben? Sei tu?»'
   button('Rispondi',()=>{close();reply()})
  }
  function reply(){
   const voice=waterVoice
   chat([[ben,'Nonno?'],[voice,'Ti sei fatto alto.'],[ben,'Tu invece sei finito in un pozzo. Direi che ho vinto io.'],[voice,'Al ponte, guarda il fiume. E se ti vedi da solo, torna indietro.'],[ben,'Aspetta. Come faccio a sapere che sei tu?'],[voice,'Sei sempre arrivato secondo.'],[fr,'Ben… stavolta il cane non è partito.']],()=>{mark('bridgeClue');if(freeMap)stationAlert('Appunto di Ben','Ponte del Diavolo · Il riflesso')})
  }
  el.showModal()
  if(s.answered)return answer()
  if(s.echoHeard)return respondWithBell()
  button('Corto',()=>add(0));button('Lungo',()=>add(1));button('Ricomincia',clear)
  clear()
 }
 function photoHere(){
  if(!s.met)return speak('Ada al Chinatown. Sul bordo si vede la mano di chi le sta porgendo qualcosa.')
  if(s.done)return say(fr,'Tieni tu la foto. Per anni l’ho vista solo dalla parte sbagliata.',5)
  if(!s.history&&!s.stamp)return say(fr,s.bell?'Aspetta. Quella che hai nello zaino… fammela vedere.':'Quella mano è mia. Ad Ada stavo passando una campanella.',6)
  tell('done',[[ben,'Perché Ada voleva la campanella?'],[fr,'Per riconoscere il cane di tuo nonno anche a occhi chiusi. Alla radio gli ascoltatori li vedi poco.'],[ben,'Al bar è lei che scatta. Sulla lastra della Rancia invece c’è nonno. Settembre del 2001.'],[fr,'Quella volta al pozzo hai fischiato finché ci avete fatto venire sete a tutti.'],[ben,'Avevo sei anni. Era il mio primo concerto.'],[fr,'Il giorno dopo la partenza di Vittorio mi portarono due copie del registro. In una aveva restituito la lastra.'],[ben,'E nell’altra?'],[fr,'Nell’altra mi firma ancora i prestiti. L’ultimo è di martedì.'],[ben,'Nonno è morto sei mesi fa.'],[fr,'Lo so. E ogni volta gli cade la stessa goccia d’inchiostro sulla D.']])
 }
 function talk(){
  if(!s.met)return tell('met',[[ben,'Fra Mario? Ada mi ha detto di cercarla qui. Ho sentito la sua voce dopo il tredicesimo rintocco.'],[fr,'E sei arrivato prima di quello che deve aggiustare il pozzo.'],[ben,'Sono Ben Detto.'],[fr,'Lo so. Tuo nonno mi mandava una foto ogni Natale. Nella prima avevi due denti.'],[ben,'Ci ho lavorato parecchio, da allora.']])
  const rows=[]
  if(s.bell&&!s.history)rows.push(['Le mostro la campanella.',history])
  if(s.history&&!s.done)rows.push(['Ecco la foto del bar.',photoHere])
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
   ['Un fischio lungo e due corti',()=>{earUntil=t+.95;awake=-5;whistle([.43,.12,.12]);speak('Ho ottenuto un orecchio. Siamo a metà strada.')}],
   ['Due fischi corti e uno lungo',()=>{
    whistle([.12,.12,.43])
    
    release=t+.81;respondAt=release+.46;awake=t;talkUntil=0;mark('free')
   }],bye])
 }
 function notebook(){
  move(x);speak(s.bridgeClue?'Una voce uguale a quella di nonno mi ha detto di guardare il fiume dal Ponte del Diavolo. Se mi vedo da solo devo tornare indietro.':s.echoRule?'Al pozzo il fischio torna al contrario. Nonno ci chiamava con due corti e uno lungo.':s.done&&s.confession?'L’unica cosa che Ada mi ha detto sul nastro era di andare al pozzo.':s.done?'Martedì qualcuno ha firmato col nome di nonno. Biblioteca, registro II.':s.history?'Fra Mario ha chiesto della foto al Chinatown.':s.bell?'La campanella ha una A incisa sotto il bordo.':s.whistle?'Nonno ci chiamava con due fischi corti e uno lungo.':s.met?'Fra Mario conosceva nonno. E la mia prima dentizione.':'Ada sul nastro «Cerca Fra Mario a San Nicola, al pozzo».')
 }
 function targets(){return [
 obj('Fra Mario',[1085,568,60,98],934,()=>[['speak','Parla',talk],look(()=>speak('Gli occhiali sono al collo. Mi ha già inquadrato benissimo.')), ...(s.met?[['picture','Mostra foto',photoHere]]:[])]),
 obj('Cane',s.free?[547,610,68,46]:[539,613,79,49],663,()=>[look(dog),['heart','Chiama',call]]),
 obj('Pozzo',[901,500,108,68],751,()=>[look(()=>speak('Sul bordo ci sono due iniziali. A e D. La D è girata al contrario.')),use('Ascolta',listen),...(s.echoRule?[['volume','Fischia',well]]:[])]),
 obj('Gerani',[807,548,50,45],706,()=>[look(()=>speak('I gerani di Fra Mario. Questi almeno hanno messo radici.')),use('Annusa',()=>speak('Sa di casa di nonna. Per un secondo ho perfino avuto paura di sporcare.'))]),
 obj('Panchina',[440,488,90,35],341,()=>[look(()=>speak('Il legno è liscio solo alle estremità. Anche qui in mezzo si lascia posto a qualcuno.')),use('Riposa',()=>speak('Dopo quelle scale mi siedo e divento un bene immobile.'))]),
 obj('Affreschi',[1353,409,91,67],1320,()=>[look(()=>speak('Quello che indica il cielo ha la mia espressione quando cerco il binario.')),use('Osserva',()=>speak('C’è un cane anche qui. Stessa faccia. Probabilmente stesso contratto.'))]),
 obj('Oleandro',[1668,462,64,92],1522,()=>[look(()=>speak('Fiori rosa. Mia nonna li avrebbe definiti «quelli di là».')),use('Annusa',()=>speak('Sa di domeniche interminabili e sedili di Fiat al sole.'))])
 ]}
 function refresh(){
  items=targets()
  if(s.free&&!s.bell&&t-release>=rollTime)items.unshift(obj('Campanella',[441,641,39,35],358,()=>[look(()=>speak('Una campanella di ottone con un manico stranamente largo.')),use('Prendi',()=>{mark('bell');cue(740);refresh();speak('Presa. Il cane ha appena perso il suo unico bene mobile.')})]))
  if(items[0]?.n==='Campanella')items[0].outline=new Path2D('M430 625Q437 631 446 639L462 642L460 652L444 646Q437 646 426 651Q417 646 430 625Z')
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
  companion()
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
  await Promise.all([ready,art.decode(),friar.decode(),bellArt.decode()])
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
