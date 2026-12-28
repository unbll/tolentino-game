'use strict'
// Il diario appartiene alla partita. Memorizza l'ordine delle visite, non copie
// delle frasi: ogni pagina è ricostruita dalle prove realmente disponibili.
window.Diario=(()=>{
 const places={
  canada:['Montréal','interni70','Prima di partire'],
  stazione:['Stazione','../banchina','Binario uno'],
  viale:['Viale Benadduci','viale','Tre bar, una strada'],
  catervo:['San Catervo','catervo','Sulla piazzetta'],
  piazza:['Piazza della Libertà','piazza-1','Davanti al Comune'],
  torre:['Torre degli orologi','archivio54','Sopra la piazza'],
  nicola:['San Nicola','nicola','Il chiostro'],
  ponte:['Ponte del Diavolo','deck64','Sopra il Chienti'],
  riva:['Spiaggetta','shore64','In riva al Chienti'],
  maria:['Vicolo di Maria','vicolo65','La bottega'],
  lago:['Lago delle Grazie','lago67','Fuori città'],
  rancia:['Castello della Rancia','rancia55','Davanti al castello']
 }
 const current=()=>bridge?({2:'riva',3:'riva',4:'maria',5:'lago',6:'rancia'}[evidence.ponte?.room]||'ponte'):cloister?'nicola':tower?'torre':piazza?'piazza':cathedral?'catervo':avenue?'viale':'stazione'
 function exhibit(){
  if(typeof folio!=='undefined'&&folio)return folio
  try{return JSON.parse(localStorage.getItem(chapterKey))||{}}catch{return {}}
 }
 function entries(key){
  const e=evidence,f=exhibit(),s=e.chiostro||{},p=e.ponte||{},r=e.tower||{}
  const lines=[]
  function add(ok,text){if(ok)lines.push(text)}
  switch(key){
   case 'canada':
    add(true,'Ho aperto il carillon con una matita. Nonno sarebbe fiero. O mi chiederebbe dov’è finita la matita.')
    add(true,'Tre colpi sul nastro. Poi una voce ha detto «Babbo?».')
    add(true,'Martedì mamma ha riconosciuto sua sorella Ada. Il giorno dopo mi ha detto di essere figlia unica.')
    add(true,'In treno ho riascoltato la cassetta. La voce di mamma è sparita. È rimasto solo il mio «Ci vado io».')
    break
   case 'stazione':
    add(true,'Sono arrivato a Tolentino con il registratore di nonno e una foto di Ada. Dove sarà quella vetrina?')
    add(e.bar,'Il pensionato ha riconosciuto il Chinatown, in viale Benadduci. Dice che la porta si incastra ancora.')
    add(e.verso72,'Sul retro nonno ha scritto «Dove tutti parlano e nessuno ascolta».')
    add(e.vetro72,'L’insegna nella foto è al contrario. È un riflesso.')
    add(e.cartina,'Ho la cartina della città. Era fra i dépliant nella sala d’attesa.')
    break
   case 'viale':
    add(e.window,'Nel vetro si vede l’altro lato della strada.')
    add(e.glass,'Mariuccio staccava il frigo mentre Ada registrava.')
    add(e.archive,'Alla TV del Chinatown c’è l’archivio di Radio Libera Tolentino.')
    add(e.broadcast,'Ada incise lo spot delle corriere. Mariuccio dice che Gino se lo ricorda.')
    add(e.match,'Gino ha sentito lo spot dopo il fischio finale. Cesare ha segnato l’ora.')
    add(e.time,'Sul giornale di Cesare, 22.20, ora del Gaia. L’asterisco è di Ivo.')
    add(e.fast,'L’orologio del Gaia andava avanti di tre minuti.')
    add(e.tuned,'Ho trovato il passaggio delle 22.17.')
    add(e.heard,'Sul nastro di nonno manca «C’è la corriera fin sotto casa».')
    add(e.spot,'Ho registrato la pausa. Si sentono due colpi.')
    add(e.witness,'Quella sera serviva Ivo. Il giorno dopo ricomprò le tazzine.')
    add(e.cup,'Ivo ha riconosciuto i due colpi. Prima la tazzina, poi il manico.')
    add(e.leaf&&!e.poster,'Sul foglio di Ivo ho letto «Mostra della radio».')
    add(e.trade&&!e.poster,'Ho promesso a Ivo una copia della registrazione in cambio del foglio.')
    add(e.poster,'Ho ottenuto la locandina da Ivo.')
    add(e.sites,'Sul retro, catalogo a San Catervo e pianta in piazza.')
    add(e.aligned,'Ada impugna la macchina fotografica. L’obiettivo punta verso l’auto.')
    add(e.negative,'La foto l’ha scattata lei. Manca mezzo finestrino. Sul bordo c’è scritto 7B.')
    break
   case 'catervo':
    add(f.board,'Sulla bacheca, «ATARTNE». Elsa dice che dalla sua parte si legge benissimo.')
    add(f.catalog,'Elsa conserva il catalogo della mostra delle radio locali.')
    add(f.seenAda,'Elsa ha riconosciuto Ada nella foto di nonno.')
    add(f.done?.includes(2),'Ho raddrizzato la scritta. RLT, Radio Libera Tolentino. Pannello 24.')
    break
   case 'piazza':
    add(f.printSeen,'Gino non vede uscire sua moglie per colpa della fioriera. Dalla cartellina di Vera è spuntato un foglio.')
    add(f.bag?.includes('Scarto'),'Ho preso lo scarto di stampa di Vera. Due manifesti sullo stesso foglio.')
    add(f.done?.includes(3),'Sulla pianta il 24 corrisponde al Chinatown, secondo montante della vetrina.')
    add(f.bag?.includes('Panchina'),'Ho fotografato la panchina. Per Augusto bastano quattro centimetri.')
    add(e.keyTower,'Il sindaco mi ha dato la chiave della torre. Vuole sapere che nome c’è sotto quello di Ada.')
    break
   case 'torre':
    add(r.book,'Ho premuto il sigillo sul registro dei prestiti. Ho sentito scattare il fermo della cassettiera.')
    add(r.plate,'La lastra 7B è firmata da nonno. Settembre 2001. Quella settimana mi insegnò a fischiare.')
    add(r.crank,'Ho recuperato la manovella.')
    add(r.plan,'Ho copiato lo schema dell’orologiaio.')
    add(r.sync,'Ho rimesso in fase i quadranti.')
    add(r.seen,'Nonno ha il cappello in mano. Sulla lastra ci sono due ombre.')
    add(r.end,'Tredici rintocchi. Poi la voce di Ada. Devo cercare Fra Mario, al pozzo di San Nicola.')
    break
   case 'nicola':
    add(s.met,'Fra Mario si ricorda di me. Soprattutto dei miei primi due denti.')
    add(s.guard&&!s.bell,'Il cane della stazione tiene una campanella sotto la zampa.')
    add(s.whistle,'Il richiamo di nonno. Due fischi corti e uno lungo.')
    add(s.bell,'Sotto il bordo della campanella è incisa una A.')
    add(s.history,'Fra Mario ha riconosciuto la campanella. Era del cane di nonno.')
    add(s.done,'Nel secondo registro nonno firma ancora i prestiti. Ricasca perfino la stessa goccia d’inchiostro.')
    add(s.confession,'Nonno promise al Notaio di non tornare più a Tolentino in cambio della cancellazione del mio nome.')
    add(s.echoRule,'Al pozzo il fischio torna al contrario.')
    add(s.bridgeClue,'Una voce identica alla sua mi ha mandato al ponte. «Se ti vedi da solo, torna indietro.»')
    break
   case 'ponte':
    add(true,'Dal parapetto vedo il Chienti. In fondo al ponte c’è un sentiero.')
    add(p.legend,'Il Diavolo voleva l’anima del primo che passava. Gli hanno mandato un cane. E poi?')
    break
   case 'riva':
    add(p.saw,'Quando mi fermo, il mio riflesso ci mette un attimo a fare altrettanto.')
    add(p.pup,'Al mio fischio è comparso un cane. Nell’acqua segue il mio riflesso.')
    add(p.waiting&&!p.united,'Tornando indietro ho visto il cane fermarsi ad aspettarmi.')
    add(p.united,'Gli ho ridato la campanella. Le due tracce si incontrano sotto l’arcata centrale.')
    add(p.notary,'Ho incontrato il Notaio nel riflesso.')
    add(p.exile,'Secondo lui nonno ha scelto di partire.')
    add(p.politics,'Il sindaco voleva che nessuno fosse scontento. Il Notaio ha tolto alla gente le parole.')
    add(p.returned,'Il cane ha riportato qualcosa sulla ghiaia.')
    add(p.deposito,'«Maria de Pio IX. Merce in deposito.» Sul cartellino c’è la firma di nonno.')
    break
   case 'maria':
    add(p.metMaria,'Maria ha capito di chi sono nipote. Vuole la ricevuta.')
    add(p.slip,'L’acqua ha cancellato il numero, ma sulla carta sono rimasti i solchi.')
    add(p.pencil,'Ho trovato una matita tra i giornali.')
    add(p.rubbed,'Ho ricalcato il cartellino. Deposito 47, feltro.')
    add(p.receipt,'Ci sono due cappelli. Solo uno è di nonno.')
    add(p.detail,'Nella foto si vedono i due punti di filo rosso che nonna aveva cucito nel cappello.')
    add(p.signed,'Ho riconosciuto i due punti rossi e ho firmato per ritirare il cappello.')
    add(p.contract,'Nella fodera c’era la seconda copia. Appendice del 2001 al fascicolo del 1994. L’allegato B è alla Rancia.')
    break
   case 'lago':add(true,'Ho fatto una passeggiata fino al lago. Qui i rovi hanno preso molto sul serio il concetto di proprietà privata.');break
   case 'rancia':add(p.contract,'Sono arrivato al castello. Devo trovare la sala della fotografia e l’allegato B.');break
  }
  return lines
 }
 let here='',pages=[],pos=0,pending=null
 const trigger=$('#noteBook'),dialog=document.createElement('dialog')
 dialog.id='diario';dialog.setAttribute('aria-label','Il diario di Ben')
 dialog.innerHTML='<div class="binding"><div class="spread"></div></div><div class="ribbon"><button data-dir="-1">‹　Indietro</button><button id="suggerimento">Aiuto sul posto</button><button data-dir="1">Avanti　›</button></div><button id="chiudiDiario" aria-label="Chiudi diario">×</button>'
 $('main').append(dialog)
 const spread=dialog.querySelector('.spread'),hint=$('#suggerimento')
 const pad=i=>String(i+1).padStart(2,'0')
 function visit(){
  const key=current()
  if(here===key)return
  here=key
  if(!Array.isArray(evidence.diario)){
   const old=exhibit(),p=evidence.ponte||{}
   const seen={canada:evidence.arrived69,stazione:!freeMap||evidence.cartina||evidence.bar,viale:evidence.window||evidence.glass||evidence.archive||evidence.time||evidence.negative,catervo:old.seenAda||old.catalog||old.board||old.done?.includes(2),piazza:old.printSeen||old.done?.includes(3)||evidence.keyTower,torre:evidence.tower,nicola:evidence.chiostro,ponte:p.legend||p.pup||p.deposito,riva:p.saw||p.pup||p.notary||p.deposito,maria:p.metMaria||p.contract}
   evidence.diario=Object.keys(seen).filter(k=>seen[k])
  }
  if(!evidence.diario.includes(key))evidence.diario.push(key)
  saveStation()
 }
 function paint(){
  const key=pages[pos], [name,image,caption]=places[key],notes=entries(key)
  spread.innerHTML='<section class="leaf left"><div class="diary-name">Diario di Ben</div><figure><div></div><figcaption></figcaption></figure><nav aria-label="Luoghi visitati"></nav></section><section class="leaf right"><header><span>Appunti</span><small></small></header><h2 aria-live="polite"></h2><article tabindex="0"></article><div class="corner"></div></section>'
  const figure=spread.querySelector('figure div')
  figure.style.backgroundImage='url('+image+'.webp)'
  if(key==='canada'){figure.style.backgroundSize='200% 200%';figure.style.backgroundPosition='right top'}
  spread.querySelector('figcaption').textContent=caption
  spread.querySelector('h2').textContent=name
  spread.querySelector('small').textContent=pad(pos)+' / '+pad(pages.length-1)
  const article=spread.querySelector('article')
  if(!notes.length)notes.push('Per ora ho solo il nome del posto. Vediamo cosa riesco a scoprire.')
  for(const str of notes){
   const line=document.createElement('p')
   for(const part of str.split(/(7B|22\.17|22\.20|[Aa]llegato B|[Pp]annello 24|[Dd]eposito 47|2001|Chinatown|Fra Mario|tre minuti|[Dd]ue fischi corti e uno lungo)/g)){
    const el=document.createElement('span');el.textContent=part;line.append(el)
   }
   article.append(line)
  }
  article.onscroll=()=>article.parentElement.classList.toggle('more',article.scrollHeight-article.scrollTop>article.clientHeight+3)
  requestAnimationFrame(()=>{if(article.isConnected)article.onscroll()})
  for(const [i,id] of pages.entries()){
   const b=document.createElement('button')
   b.textContent=places[id][0];b.dataset.num=pad(i);b.onclick=()=>flip(i)
   if(i===pos)b.setAttribute('aria-current','page')
   spread.querySelector('nav').append(b)
  }
  dialog.querySelector('[data-dir="-1"]').disabled=!pos
  dialog.querySelector('[data-dir="1"]').disabled=pos===pages.length-1
  hint.hidden=key!==here||!trigger.onclick||key==='stazione'
  hint.textContent=key==='torre'?'Schema e aiuti':'Aiuto sul posto'
 }
 function flip(i){
  if(i<0||i>=pages.length||pos===i)return
  if(pending!==null){pending=i;return}
  const forward=i>pos,old=spread.querySelector(forward?'.right':'.left').cloneNode(true)
  old.querySelector('h2')?.removeAttribute('aria-live')
  const stationary=spread.querySelector(forward?'.left':'.right').cloneNode(true)
  pos=i;paint()
  if(!$('#ambient').checked||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  pending=pos
  const back=spread.querySelector(forward?'.left':'.right')
  back.style.visibility='hidden'
  old.classList.add('turn');old.inert=true
  stationary.inert=true;stationary.removeAttribute('aria-live')
  spread.append(stationary,old)
  old.animate([{transform:'rotateY(0)',filter:'brightness(1)'},{transform:'rotateY('+(forward?-83:83)+'deg)',filter:'brightness(.76)'}],{duration:170,easing:'ease-in',fill:'forwards'}).finished.then(()=>{
   old.remove();stationary.remove()
   const fresh=back;fresh.style.visibility=''
   if(dialog.open)return fresh.animate([{transform:'rotateY('+(forward?85:-85)+'deg)',filter:'brightness(.72)'},{transform:'rotateY(0)',filter:'brightness(1)'}],{duration:200,easing:'ease-out'}).finished
  }).finally(()=>{const next=pending;pending=null;if(dialog.open&&next!==pos)flip(next)})
 }
 function open(){
  if(window.opening69||!$('#deck').hidden||document.querySelector('section#finder:not([hidden])')||crossing||!$('#world').hidden||document.querySelector('dialog[open]')||tower&&Tower.blocked())return
  visit()
  pages=[...new Set(evidence.diario.filter(id=>Object.hasOwn(places,id)))]
  pos=pages.indexOf(here)
  bagOpen(false);dialog.showModal();paint();$('#chiudiDiario').focus()
 }
 trigger.hidden=false;trigger.textContent='';trigger.setAttribute('aria-label','Diario di Ben')
 trigger.dataset.label='Diario · D'
 trigger.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#f3d9a1" d="M5 4h22v25H5z"/><path fill="#aa5434" stroke="#ffd293" d="M4 5q0-3 4-3h19v23H8q-4 0-4 3z"/><path stroke="#562c29" stroke-width="2" d="M9 3v22"/><path stroke="#ffd293" d="M13 10h10m-10 4h7"/><path fill="#cd352a" d="M18 25h5v7l-2.5-2-2.5 2z"/></svg>'
 trigger.addEventListener('click',e=>{e.stopImmediatePropagation();open()},true)
 const quick=document.createElement('button')
 quick.className='round';quick.id='diaryKey';quick.innerHTML=trigger.innerHTML;quick.title='Diario di Ben (D)';quick.setAttribute('aria-label','Apri diario')
 $('#tools').append(quick);quick.onclick=open
 $('#chiudiDiario').onclick=()=>dialog.close()
 hint.onclick=()=>{dialog.close();trigger.onclick?.()}
 for(const b of dialog.querySelectorAll('[data-dir]'))b.onclick=()=>flip(pos+Number(b.dataset.dir))
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 let gesture=null
 dialog.addEventListener('touchstart',e=>{gesture=e.touches[0]},{passive:true})
 dialog.addEventListener('touchend',e=>{
  if(!gesture)return
  const touch=e.changedTouches[0],dx=touch.clientX-gesture.clientX,dy=touch.clientY-gesture.clientY
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.6)flip(pos-Math.sign(dx))
  gesture=null
 },{passive:true})
 window.addEventListener('keydown',e=>{
  if(window.opening69||e.ctrlKey||e.altKey||e.metaKey)return
  const key=e.key.toLowerCase()
  if(dialog.open){
   e.stopImmediatePropagation()
   if(key==='arrowleft'||key==='arrowright'){e.preventDefault();flip(pos+(key==='arrowleft'?-1:1))}
   if(key==='escape'||key==='d'){e.preventDefault();dialog.close()}
  }else if(key==='d'&&!e.repeat)open()
 },true)
 return {visit,dialog,open}
})()
