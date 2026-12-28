'use strict'
// The inventory keeps its original nodes and actions. Street dialogue is
// deliberately scoped to this location until the other chapters are tested.
window.Scena76=(()=>{
 const main=$('main'),street=query.get('luogo')==='viale'&&canTravel()
 const deck=$('#deck'),choicesBox=$('#choices'),speech=$('#say')
 const panel=document.createElement('section'),history=document.createElement('dialog')
 const log=[],visited=new Set(),portrait=document.createElement('canvas')
 portrait.width=portrait.height=100;portrait.setAttribute('aria-hidden','true')
 let speaker='',current='',lastLine=0
 if(street){
  main.classList.add('street76')
  panel.id='speech76'
  panel.innerHTML='<header><strong></strong><button title="Rileggi le ultime battute">Dialoghi · L</button></header>'
  panel.prepend(portrait);panel.append(speech,choicesBox);main.append(panel)
  history.id='lines76';history.setAttribute('aria-label','Dialoghi del Viale')
  history.innerHTML='<header>Viale Benadduci · Dialoghi<button aria-label="Chiudi dialoghi">×</button></header><article tabindex="0"></article>'
  main.append(history)
  history.querySelector('button').onclick=()=>history.close()
  panel.querySelector('button').onclick=()=>{
   const page=history.querySelector('article');page.replaceChildren()
   for(const [name,text] of log){
    const row=document.createElement('p'),label=document.createElement('b')
    label.textContent=name;row.append(label,document.createTextNode(text));page.append(row)
   }
   history.showModal();page.focus();page.scrollTop=page.scrollHeight
  }
  new MutationObserver(()=>{if(!speech.textContent)panel.classList.remove('live')}).observe(speech,{childList:true})
 }
 function line(person,text){
  if(!street)return
  panel.scrollTop=0
  const p=portrait.getContext('2d')
  p.clearRect(0,0,100,100)
  if(person===ben)p.drawImage(gesti,482,362,128,128,0,0,100,100)
  else if(peoplePlate&&locals.includes(person)){
   const i=locals.indexOf(person),alt=i===4
   const [, , ,cx,cy]=(alt?extraPoses:poses)[alt?5:person.f],s=1120/760
   p.drawImage(alt?secondPlate:peoplePlate,(cx-42)*s,(cy-36)*s,84*s,84*s,0,0,100,100)
  }
  speaker=person===ben?'Ben':person.name||'Viale Benadduci'
  current=speaker+'|'+text
  log.push([speaker,text]);if(log.length>60)log.shift()
  panel.querySelector('strong').textContent=speaker
  panel.classList.add('live')
  lastLine=performance.now()
 }
 function option(b,fn){
  if(!street)return fn
  const key=current+'|'+b.textContent
  if(visited.has(key)){b.classList.add('asked');b.title='Già scelto in questa visita'}
  return e=>{
   if(e.detail>1&&performance.now()-lastLine<280)return
   if(b.textContent!=='Ci vediamo.')visited.add(key)
   fn()
  }
 }
 const tracks=[...deck.querySelectorAll('.track76')]
 const status=$('#quote'),pause=$('#pause76'),done=$('#keep76')
 const trackNames=['Nastro di nonno','Archivio RLT']
 for(const [k,btn] of tracks.entries()){
  const wave=btn.querySelector('.bars76')
  for(let i=0;i<90;i++){
   const bar=document.createElement('i'),gap=i>=40&&i<55,hit=i===41||i===46
   const missing=!k&&i>=40
   bar.style.height=(missing?3:gap?hit?98:5:13+Math.abs(Math.sin(i*1.93)*Math.cos(i*.17))*68)+'%'
   if(!missing&&hit)bar.className='hit'
   wave.append(bar)
  }
  btn.onclick=()=>restart(k)
 }
 function restart(k){
  if(!recording)return
  Object.assign(recording,{track:k,at:t,paused:false,heard:false})
  tracks.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)))
  update()
 }
 function start(replay){
  bagOpen(false);choices();talkUntil=0;nextLine=null;action=null;speech.textContent=''
  recording={replay,completed:replay||!!evidence.heard}
  deck.hidden=false;deck.showModal()
  tracks[1].querySelector('b').textContent=replay?'Copia di Ben':trackNames[1]
  $('#deckHead').textContent=replay?'Ascolto · Copia':'Archivio RLT · 22.17'
  done.textContent=replay?'Riponi':'Scegli cosa conservare'
  restart(1);pause.focus()
 }
 function update(){
  const r=recording
  if(!r)return
  const sec=Math.min(6,r.paused?r.position:t-r.at)
  const original=r.track===0
  if(!original&&sec>=2.76&&!r.heard){r.heard=true;clink()}
  if(sec>=6&&!original&&!r.completed){
   r.completed=true
   if(!r.replay){evidence.heard=true;saveStation()}
  }
  const msg=sec<2.66?'«Non mi venire a cercare.»':original?'[ Fine del nastro ]':sec<3.65?'[ Due colpi di porcellana ]':'«C’è la corriera fin sotto casa.»'
  if(status.textContent!==msg)status.textContent=msg
  deck.style.setProperty('--pos',sec/6*100+'%')
  const stamp='0:0'+Math.floor(sec)+' / 0:06'
  if($('#elapsed76').textContent!==stamp)$('#elapsed76').textContent=stamp
  const label=sec>=6?'↺ Riascolta':r.paused?'▶ Riprendi':'Ⅱ Pausa'
  if(pause.textContent!==label)pause.textContent=label
  done.disabled=!r.completed
  const state=sec>=6?'Fine':r.paused?'In pausa':original||r.replay?'Ascolto':'● REC'
  if($('#deck76state').textContent!==state)$('#deck76state').textContent=state
  deck.classList.toggle('rec',!r.paused&&!original&&!r.replay&&sec<6)
 }
 pause.onclick=()=>{
  const r=recording
  if(r.paused){r.at=t-r.position;r.paused=false}
  else if(t-r.at>=6)return restart(r.track)
  else{r.position=t-r.at;r.paused=true}
  update()
 }
 done.onclick=()=>{
  const save=!recording.replay
  endTape()
  if(save)cutTape()
 }
 deck.oncancel=e=>{e.preventDefault();endTape()}
 window.addEventListener('keydown',e=>{
  if(deck.open||history.open){
   e.stopImmediatePropagation()
   if(deck.open&&!e.repeat){
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault();const i=Number(e.key==='ArrowRight');tracks[i].focus();restart(i)
    }else if(e.code==='Space'&&document.activeElement===pause){e.preventDefault();pause.click()}
   }
   return
  }
  if(!street||window.opening69||document.querySelector('dialog[open]')||!$('#world').hidden||!$('#opts').hidden||choicesBox.hidden)return
  if(e.key.toLowerCase()==='l'&&log.length&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat){
   e.stopImmediatePropagation();panel.querySelector('button').click();return
  }
  if(!choicesBox.childElementCount)return
  if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key)){
   const list=[...choicesBox.children],i=list.indexOf(document.activeElement)
   e.preventDefault();e.stopImmediatePropagation()
   list[i<0?0:(i+(['ArrowUp','ArrowLeft'].includes(e.key)?-1:1)+list.length)%list.length].focus()
  }
 },true)
 return {line,option,start,update,history}
})()
