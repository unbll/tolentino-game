'use strict'
// Inspection is read-only except for turning a document over. The scene
// owns the original use handlers, including the printing puzzle in Piazza.
window.Documenti=(()=>{
 const dlg=document.createElement('dialog')
 dlg.id='documenti';dlg.setAttribute('aria-label','Documenti di Ben')
 dlg.innerHTML=`<header><strong>Documenti di Ben</strong><button id="compare77" aria-pressed="false">Confronta</button><button id="exit77" aria-label="Riponi documenti">×</button></header>
 <section></section><footer role="status"></footer>`
 $('main').append(dlg)
 const desk=dlg.querySelector('section'),status=dlg.querySelector('footer')
 const compare=$('#compare77'),exit=$('#exit77')
 let first,active,paired=false
 const cards={}
 function available(id){
  return !$('#'+id).hidden&&(id==='photo'||!!evidence.poster)
 }
 function useLabel(id){
  if(id==='flyer')return piazza&&folio&&typeof scrap==='function'&&scrap()?'Confronta la stampa':'Leggi la locandina'
  if(bridge)return 'Esamina i dettagli'
  if(cloister)return 'Mostra a Fra Mario'
  if(cathedral&&folio?.catalog)return 'Mostra a Elsa'
  if($('main').classList.contains('street76'))return 'Mostra a Mariuccio'
  return !avenue&&!hall?'Mostra al pensionato':'Osserva la foto'
 }
 function use(id){
  dlg.close()
  bagOpen(false)
  if(id==='photo'&&$('main').classList.contains('street76')){
   const target=items.find(item=>item.n===mario.name)
   move(target.x,()=>faceItem(target,showPhoto))
  }else $('#'+id).onclick()
 }
 function describe(){
  const id=active,back=cards[id].back
  let text=id==='photo'?(back?'È la scrittura di nonno.':evidence.negative?'Manca mezzo finestrino. Sul bordo ho trovato la sigla 7B.':evidence.bar?'Il pensionato ha riconosciuto il Chinatown.':'Ada, 1994. Nonno è riuscito a tagliare persino l’insegna.'):(back?'Ho segnato le due sedi nel diario.':'Ivo l’ha tenuta piegata in quattro. E io che pensavo fosse il conto.')
  if(paired&&cards.photo.back&&cards.flyer.back)text='La foto di Ada, la mostra delle radio. Chi ha preparato il catalogo potrebbe riconoscerla.'
  if(paired&&cards.photo.back&&cards.flyer.back&&evidence.negative)text='La foto era di Ada. Adesso so che era anche lei dietro l’obiettivo.'
  status.textContent=text
 }
 function reverse(id,animate=true){
  const card=cards[id]
  card.back=!card.back
  card.sheet.classList.toggle('back77',card.back)
  card.sheet.firstElementChild.hidden=card.back
  card.sheet.lastElementChild.hidden=!card.back
  card.flip.setAttribute('aria-pressed',String(card.back))
  card.flip.textContent=card.back?'Vedi fronte':'Gira'
  if(animate&&$('#ambient').checked&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
   card.sheet.animate([{transform:'perspective(65em) rotateY(-84deg)'},{transform:'none'}],{duration:245,easing:'ease-out'})
  zoom(id,1)
  if(card.back){
   const key=id==='photo'?'verso72':'sites'
   if(!evidence[key]){evidence[key]=true;saveStation()}
  }
  describe()
 }
 function zoom(id,value){
  const card=cards[id],{view,sheet}=card
  const factor=clamp(value,1,3)
  const px=(view.scrollLeft+view.clientWidth/2)/(view.scrollWidth||1)
  const py=(view.scrollTop+view.clientHeight/2)/(view.scrollHeight||1)
  card.factor=factor
  sheet.style.width=100*factor+'%'
  view.scrollLeft=factor===1?0:px*view.scrollWidth-view.clientWidth/2
  view.scrollTop=factor===1?0:py*view.scrollHeight-view.clientHeight/2
  card.reset.textContent=Math.round(100*factor)+'%'
  card.less.disabled=factor===1
  card.more.disabled=factor===3
 }
 function build(id,title,front,back){
  const el=document.createElement('article')
  el.setAttribute('aria-label',title)
  el.innerHTML=`<h3>${title}</h3>
   <div class="view77" tabindex="0" aria-label="${title}, trascina per esplorare l’ingrandimento"><div class="sheet77"><div>${front}</div><div hidden>${back}</div></div></div>
   <nav><button class="flip77" aria-pressed="false">Gira</button><button aria-label="Riduci">−</button><button title="Dimensione originale">100%</button><button aria-label="Ingrandisci">+</button></nav>
   <button class="use77"></button>`
  desk.append(el)
  const [flip,less,reset,more,apply]=el.querySelectorAll('button')
  const view=el.querySelector('.view77'),sheet=view.firstElementChild
  const card=cards[id]={el,flip,less,reset,more,apply,view,sheet,back:false,factor:1}
  function select(){active=id;describe()}
  el.addEventListener('focusin',select)
  el.addEventListener('pointerdown',select)
  flip.onclick=()=>{active=id;reverse(id)}
  apply.onclick=()=>use(id)
  less.onclick=()=>zoom(id,card.factor-.5)
  more.onclick=()=>zoom(id,card.factor+.5)
  reset.onclick=()=>zoom(id,1)
  let drag
  view.onpointerdown=e=>{
   if(e.pointerType!=='mouse'||e.button!==0||card.factor===1)return
   view.setPointerCapture(e.pointerId)
   drag=[view.scrollLeft+e.clientX,view.scrollTop+e.clientY]
  }
  view.onpointermove=e=>{if(drag)view.scrollTo(drag[0]-e.clientX,drag[1]-e.clientY)}
  view.onlostpointercapture=()=>drag=null
  view.ondblclick=()=>zoom(id,card.factor===1?2:1)
  $('#'+id).addEventListener('click',e=>{e.stopImmediatePropagation();open(id)},true)
 }
 build('photo','Foto di Ada',
  '<div class="print77"><img src="ada77.webp" draggable="false" alt="Ada alla vetrina del bar"><span>Tolentino　·　1994</span></div>',
  '<div class="note77"><small>Tolentino · 1994</small><em>Dove tutti parlano<br>e nessuno ascolta.</em><b>dietro la stazione</b></div>')
 build('flyer','Locandina di Ivo',
  '<div class="poster77"><div></div><section><small>TOLENTINO</small><b>Mostra<br>della radio</b><span>Le emittenti locali</span></section></div>',
  '<div class="venues77"><small>MOSTRA DELLA RADIO</small><div>Catalogo<b>San Catervo</b></div><div>Pianta degli espositori<b>Piazza della Libertà</b></div></div>')
 function layout(){
  dlg.classList.toggle('paired77',paired)
  compare.setAttribute('aria-pressed',String(paired))
  compare.textContent=paired?'Separa':'Confronta'
  for(const [id,card] of Object.entries(cards)){
   card.el.hidden=id!==first&&!paired
   if(!card.el.hidden)zoom(id,1)
  }
  active=first;describe()
 }
 function open(id,back=false){
  if(!available(id)||dlg.open||window.opening69||document.querySelector('dialog[open]'))return
  first=active=id;paired=false
  compare.hidden=!(available('photo')&&available('flyer'))
  for(const [k,card] of Object.entries(cards)){
   card.apply.textContent=useLabel(k)
   if(card.back)reverse(k,false)
  }
  dlg.showModal();layout()
  if(back)reverse(id,false)
  cards[id].flip.focus()
 }
 compare.onclick=()=>{paired=!paired;layout()}
 exit.onclick=()=>dlg.close()
 window.addEventListener('keydown',e=>{
  if(!dlg.open)return
  e.stopImmediatePropagation()
  if(e.ctrlKey||e.altKey||e.metaKey)return
  const card=cards[active],k=e.key.toLowerCase()
  if(k==='g'&&!e.repeat)card.flip.click()
  if(k==='c'&&!e.repeat&&!compare.hidden)compare.click()
  if(k==='+'||k==='=')card.more.click()
  if(k==='-')card.less.click()
  if(k==='0')card.reset.click()
 },true)
 return {open,dlg}
})()
