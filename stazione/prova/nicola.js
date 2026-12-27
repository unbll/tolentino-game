'use strict'
const Chiostro=cloister?(()=>{
 const s=evidence.chiostro??={},fr={stop:0},art=img('nicola'),friar=img('frate')
 const speak=str=>say(ben,str,5),look=fn=>['see','Guarda',fn],use=(n,fn)=>['exit',n,fn]
 const obj=(n,v,pos,actions)=>({n,v,x:pos/143,get actions(){return actions()}})
 const mark=k=>{s[k]=true;saveStation();inventory()}
 const tell=(k,lines)=>chat(lines,()=>mark(k))
 let release=-10
 function inventory(){
  if(!s.bell||$('#sigillo'))return
  const b=document.createElement('button');b.id='sigillo';b.ariaLabel=b.dataset.label='Campanella'
  b.innerHTML='<svg viewBox="0 0 48 48"><path d="M21 19V6Q24 1 27 6V19Q36 21 36 31L42 38Q24 43 6 38L12 31Q12 21 21 19" fill="#dfa43b" stroke="#572a17" stroke-width="3"/><path d="M18 29L21 23M13 35H34" stroke="#fff1a7" stroke-width="3"/></svg>'
  b.onclick=()=>{move(x);inspect()};$('#tray').append(b)
 }
 function inspect(){
  if(s.stamp)return speak('Sul manico c’è il sigillo della biblioteca. Registro dei prestiti, volume II.')
  tell('back',[[ben,'Il manico finisce con una piastrina. Lettere in rilievo, tutte al contrario.'],[ben,'O è un timbro o è il primo caso di dislessia del bronzo.']])
 }
 function photoHere(){
  if(!s.met)return speak('Ada al Chinatown. Sul bordo si vede la mano di chi le sta porgendo qualcosa.')
  if(s.done)return say(fr,'Tieni tu la foto. Per anni l’ho vista solo dalla parte sbagliata.',5)
  if(!s.stamp)return tell('photo',[[fr,'La mano che spunta di lato è mia. Le stavo dando la campanella.'],[ben,'E come mai adesso ce l’ha il cane?'],[fr,'Ha un concetto molto ampio di «riporta».']])
  tell('done',[[ben,'Volume due. È quello che stava prestando ad Ada?'],[fr,'Guarda la vetrina del bar. Nel riflesso. Chi tiene la macchina fotografica?'],[ben,'Nonno. Quel cappello lo metteva persino in casa.'],[fr,'E quello seduto accanto ad Ada?'],[ben,'…Ha lo stesso cappello.'],[fr,'Il giorno dopo mi portarono due copie del registro. In una tuo nonno era partito.'],[ben,'E nell’altra?'],[fr,'Nell’altra mi firma ancora i prestiti. L’ultimo è di martedì.']])
 }
 function talk(){
  if(!s.met)return tell('met',[[ben,'Fra Mario? Ada mi ha detto di cercarla qui. In una cassetta di trent’anni fa.'],[fr,'E sei arrivato prima di quello che deve aggiustare il pozzo.'],[ben,'Sono Ben Detto.'],[fr,'Lo so. Tuo nonno mi mandava una foto ogni Natale. L’ultima avevi due denti.'],[ben,'Ci ho lavorato parecchio, da allora.']])
  const rows=[]
  if(s.stamp&&!s.done)rows.push(['Il sigillo dice «Biblioteca · II».',()=>chat([[fr,'È l’indice dei prestiti. Ada mi chiese la prova che tuo nonno fosse qui.'],[ben,'E lei gliel’ha data?'],[fr,'Al Chinatown. Qualcuno ci fece una foto.']])])
  if(!s.whistle)rows.push(['Come si chiama il cane?',()=>tell('whistle',[[fr,'Io lo chiamo «Via di lì». Tuo nonno faceva due fischi corti e uno lungo.'],[ben,'Con quello chiamava anche me!'],[fr,'Eri tu quello che arrivava secondo.']])])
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
  if(!s.whistle)return speak('«Qua, bello!» Ha guardato dietro di sé. Che modestia.')
  menu(ben,'Vediamo se ricordo…',[
   ['Un fischio lungo e due corti',()=>{whistle([.43,.12,.12]);speak('Ho ottenuto un orecchio. Siamo a metà strada.')}],
   ['Due fischi corti e uno lungo',()=>{
    whistle([.12,.12,.43])
    
    release=t;awake=t;mark('free');speak('Ha mollato la campanella. E adesso mi viene da correre verso casa.')
   }],bye])
 }
 function stamp(){
  if(s.stamp)return speak('Il sigillo è ancora leggibile. «Biblioteca di San Nicola. Prestiti. II».')
  if(!s.back)return speak('Terra fresca e umida. Qui almeno qualcuno ha ricevuto l’acqua.')
  cue(260);tell('stamp',[[ben,'Premo il manico nella terra, sollevo e…'],[ben,'«Biblioteca di San Nicola. Prestiti. II».'],[ben,'Ho appena inventato la stampa a caratteri compostabili.']])
 }
 function notebook(){
  move(x);speak(s.done?'Martedì qualcuno ha firmato col nome di nonno. Biblioteca, registro II.':s.stamp?'Sul timbro leggo «Biblioteca di San Nicola · Prestiti · II».':s.back?'La scritta sul manico è rovesciata e in rilievo.':s.whistle?'Nonno ci chiamava con due fischi corti e uno lungo.':s.met?'Fra Mario conosceva nonno. E la mia prima dentizione.':'Ada sul nastro «Cerca Fra Mario a San Nicola, al pozzo».')
 }
 function targets(){return [
 obj('Fra Mario',[1085,568,60,98],934,()=>[['speak','Parla',talk],look(()=>speak('Gli occhiali sono al collo. Mi ha già inquadrato benissimo.')), ...(s.met?[['picture','Mostra foto',photoHere]]:[])]),
 obj('Cane',[547,610,68,46],663,()=>[look(dog),['heart','Chiama',call]]),
 obj('Pozzo',[901,500,108,68],751,()=>[look(()=>speak('Sul bordo ci sono due iniziali. A e D. La D è girata al contrario.')),use('Ascolta',()=>chat([[ben,'C’è nessuno?'],[ben,'…Nessuno.'],[ben,'Una risposta più chiara di quella dell’ufficio tecnico.']]))]),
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
  const h=172+sin(t*3)*.65
  Luce.actor('Fra Mario',friar,i%3*512,i>2?512:0,512,512,-[282,256,225,295,270,240][i]*h/490,-h-4,512*h/490,512*h/490);g.restore()
  const da=t-awake
  shadow(548,640,58,6,.64)
  g.save();g.translate(548,643);g.scale(1.34,1.34);sprite(passi,8+(da<.18?1:da<.4?2:da<2.1?3:da<2.5?2:t%8>7?1:0),0,0);g.restore()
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
  else if(who)place($('#say'),...streetPoint(who===ben?u:1085,who===ben?441:465))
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
  if(!s.met)speak('Ada diceva «Al pozzo». E il cane è arrivato prima di me. Di nuovo.')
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
