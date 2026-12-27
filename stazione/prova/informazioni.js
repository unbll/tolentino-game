'use strict'
function browseRack(observe=false){
 if(!hall||$('#rack')?.open)return
 hideDiscovery();closeTalk();bagOpen(false)
 const rack=document.createElement('dialog')
 rack.id='rack';rack.ariaLabel='Informazioni turistiche'
 rack.innerHTML=`<style>
 #rack{width:min(65cqw,114dvh);max-width:92vw;max-height:92dvh;background:linear-gradient(120deg,#1d504e,#103537 75%);box-shadow:0 12px 50px #170f0ed9,inset 0 0 0 3px #0f2929;border:2px solid #d59e58;border-radius:12px;padding:0;color:#ffedc5;overflow:hidden;font:600 clamp(12px,1.3cqw,24px)/1.2 Georgia}
 #rack::backdrop{background:#1b122197;backdrop-filter:blur(3px)}
 #rack header{display:flex;align-items:center;justify-content:space-between;padding:1% 3%;font-size:1.13em;letter-spacing:.025em}
 #rack header button{font:500 1.65em/1 system-ui;width:1.5em;height:1.5em}
 #rack section{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1.55%;padding:2% 2% 0;overflow:hidden;background:repeating-linear-gradient(3deg,#864729,#8a4c29 3px,#94572c 6px,#884623 9px);box-shadow:inset 0 3px 5px #341513}
 #rack section:after{content:'';position:absolute;inset:auto 0 0;height:19%;background:linear-gradient(#ffce89,#ba753d 8%,#864424 16%,#68341a 85%,#a05a2a 90%,#412010);box-shadow:0 -3px 6px #37170488;pointer-events:none}
 #rack article,#rack .night{position:relative;width:100%;aspect-ratio:3/4;min-width:0;background:linear-gradient(110deg,#301209aa 0%,transparent 55%),repeating-linear-gradient(1deg,#64381e,#6e3f24 5px,#58301c 8px,#694028 10px);box-shadow:inset 0 6px 12px #29120bbf,0 -1px 2px #32170e,1px 0 #e69b5f;border-radius:3px 3px 0 0}
 #rack .night{display:block}
 #rack .night:before{content:'';position:absolute;inset:70% 0 18%;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);background:linear-gradient(#35180d,#975a32 80%,#472411)}
 #rack .plaque{position:absolute;z-index:1;left:4%;bottom:3.3%;width:92%;height:13%;display:flex;align-items:center;justify-content:center;gap:4%;color:#392012;background:linear-gradient(130deg,#d9ab66,#ffe1a0 40%,#d1a063);border-radius:2px;box-shadow:0 1px 3px #241008,inset 0 0 0 1px #ffecad75;font:bold .9em/1 Georgia;white-space:nowrap;pointer-events:none}
 #rack .plaque:before,#rack .plaque:after{content:'';width:.22em;height:.22em;border-radius:50%;background:#835428;box-shadow:0 1px #ffe0ad}
 #rack .night svg{position:absolute;inset:0 auto auto 0;width:59%;height:auto;opacity:.64;transform-origin:top left;pointer-events:none}
 #rack .night:hover .plaque,#rack .night:focus-visible .plaque{background:#ffedbb}
 #rack article button{position:absolute;inset:10% 8% 11%;background:#ffeac4;color:#442325;display:flex;align-items:center;flex-direction:column;padding:7% 5%;box-shadow:0 2px 6px #260b0cbd,inset 0 0 0 1px #fff5d5;transform:rotate(var(--a));border-radius:1px;touch-action:none}
 #rack article button:hover,#rack article button:focus-visible{translate:0 -4%;outline:2px solid #ffe2a6}
 #rack article button:disabled{pointer-events:none;translate:var(--offset) -5%;filter:brightness(.85)}
 #rack article small{font:700 .62em system-ui;letter-spacing:.12em;text-transform:uppercase}
 #rack article strong{font:bold 1.13em/1.1 Georgia;margin:4% 0 6%}
 #rack article canvas{width:100%;height:50%;object-fit:cover;border:1px solid #ffe8ac}
 #rack article button strong{white-space:nowrap}
 #rack footer span{color:#ffe7b0;line-height:1.26}
 #rack footer span:before{content:'Ben';display:block;font:700 .75em system-ui;text-transform:uppercase;letter-spacing:.14em;color:#e5b16b;margin-bottom:.18em}

 #rack footer{display:grid;grid-template-columns:1fr auto;gap:3%;align-items:center;padding:1.8% 3%;min-height:4.1em}
 #rack footer button{font:600 .85em system-ui;border:1px solid #c89759;padding:.5em .8em;border-radius:2em}
 @media(max-height:460px){#rack{width:min(84cqw,134dvh);font-size:clamp(11px,3.2dvh,15px)}#rack article strong{font-size:.95em}}
 </style><header>Informazioni turistiche<button aria-label="Chiudi">×</button></header><section></section>
 <footer><span role="status"></span><button>Riordina</button></footer>`
 $('main').append(rack)
 const msg=rack.querySelector('span')
 const intro='I dépliant sono tutti mescolati. Chissà se sotto c’è qualcosa di utile…'
 const found='Un momento… Queste sembrano strade. Fammi vedere meglio.'
 let discarded=0
 const night=document.createElement('button')
 night.className='night'
 night.ariaLabel='Nightlife e divertimento'
 night.innerHTML='<svg aria-hidden="true" viewBox="0 0 60 60" fill="none" stroke="#fff1d2" stroke-width=".8"><path d="M0 0L42 18M0 0L19 44M0 0L31 31M0 12Q5 9 6 13Q9 9 11 11Q10 6 14 6Q10 4 12 0M0 26Q8 21 11 25Q15 17 20 20Q18 14 25 11Q20 7 28 0M0 44Q14 36 19 44Q21 30 31 31Q30 20 42 18Q35 11 48 0"/></svg><b class="plaque">Nightlife</b>'
 const jokes=[
  'A Tolentino l’unico che fa le tre in piazza è l’orologio.',
  'Su Facebook, invece, la movida c’è. Sono le due e stanno ancora litigando per il rumore che farebbe.',
  'Ah, ecco. Il programma del sabato sera è sul retro degli orari per Civitanova.'
 ]
 let joke=0
 night.onclick=()=>{
  msg.textContent=jokes[joke++%jokes.length]
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   night.querySelector('svg').animate([{rotate:'0deg'},{rotate:'7deg'},{rotate:'-3deg'},{rotate:'0deg'}],{duration:540})
 }
 const piles=[
  [['A tavola','Le sagre',925,526,'Questo no. Ho già mangiato.'],['Specialità','Vincisgrassi',970,534,'Questo neanche. Però adesso ho fame.']],
  [['In viaggio','Autolinee',1169,451,'Questo no. È un abbonamento scaduto.'],['Comune','Deviazioni',1027,532,'Questo neanche… Aspetta, sotto c’è un foglio piegato.'],['Centro storico','Tolentino',0,0,'']],
  [['Weekend','Due notti',1084,532,'Questo è per gli over 80. Mi mancano due coincidenze e ci sono.'],['In collina','Agriturismi',964,454,'«A un passo dalla stazione». C’è la foto di un cavallo.']]
 ]
 const front=evidence.piles??=[0,0,0]
 function take(){
  rack.close()
  if(evidence.cartina)return say(ben,'Ne ho già una. Con due rischio di perdermi in stereofonia.',5)
  evidence.cartina=true;saveStation()
  if(!evidence.bar)stationAlert('Oggetto raccolto','Cartina di Tolentino')
  chat([[ben,'Oh, questa sì che mi serve! Una cartina di Tolentino.'],[ben,evidence.bar?'Eccolo, viale Benadduci. Chissà se nella legenda c’è il simbolo per «porta che s’incastra».':'Nonno mi ha raccontato cosa succedeva in ogni vicolo. Si è scordato di dirmi come si chiamavano.']])
 }
 function render(){
  const tray=rack.querySelector('section');tray.replaceChildren()
  piles.forEach((stack,i)=>{
   const pocket=document.createElement('article');tray.append(pocket)
   const titlePlate=document.createElement('b');titlePlate.className='plaque';titlePlate.textContent=['Sapori','Trasporti','Soggiorni'][i];pocket.append(titlePlate)
   for(let j=stack.length-1;j>=front[i];j--){
    const [label,title,u,v,comment]=stack[j],map=!u
    const b=document.createElement('button');b.disabled=j!==front[i]
    b.ariaLabel='Sfoglia '+title
    b.style.setProperty('--a',[-4,2,-2,3][(j+i)%4]+'deg')
    b.style.setProperty('--offset',j%2?'7%':'-5%')
    b.style.background=['#f9d38c','#f9efcc','#e9c4a4','#b9daca'][(j+i)%4]
    b.innerHTML='<small>'+label+'</small><strong>'+title+'</strong><canvas width="252" height="160"></canvas>'
    const c=b.querySelector('canvas').getContext('2d')
    if(map){
     c.drawImage($('#town'),130,90,600,380,0,0,252,160)
     const fold=c.createLinearGradient(0,0,252,0)
     fold.addColorStop(0,'#fff5cf11');fold.addColorStop(.33,'#fff9e558');fold.addColorStop(.34,'#48230855');fold.addColorStop(.66,'#fff6d831');fold.addColorStop(.67,'#4c1e0848');fold.addColorStop(1,'#fff6df22')
     c.fillStyle=fold;c.fillRect(0,0,252,160)
    }
    else c.drawImage(passage,u*passage.width/1672,v*passage.height/941,45*passage.width/1672,47*passage.height/941,0,0,252,160)
    pocket.append(b)
    if(b.disabled)continue
    let moving=false,first
    b.onpointerdown=e=>{first=e.clientY;b.setPointerCapture(e.pointerId)}
    b.onpointerup=e=>{if(first-e.clientY>16)b.click()}
    b.onclick=()=>{
     if(moving)return
     moving=true;cue(360)
     if(map){
      const lift=b.animate([{translate:'0 0'},{translate:'0 -55%',opacity:0}],{duration:220,fill:'forwards'})
      lift.finished.then(()=>{if(rack.open)take()})
      return
     }
     discarded++
     msg.textContent=!evidence.cartina&&discarded%4===0&&i!==1&&front[1]!==2?'Niente. Magari hanno infilato qualcosa dietro gli orari…':comment
     front[i]=(j+1)%stack.length;saveStation()
     b.animate([{translate:'0 -5%'},{translate:'0 -48%',opacity:0}],{duration:210,fill:'forwards'}).finished.then(()=>{if(rack.open){render();tray.children[i].querySelector('button:enabled').focus({preventScroll:true})}})
    }
   }
  })
  tray.append(night)
 }
 function reset(){front.fill(0);discarded=0;saveStation();render();msg.textContent=evidence.cartina?'Ecco. Adesso è tutto in disordine come prima.':intro}
 rack.querySelector('header button').onclick=()=>rack.close()
 rack.querySelector('footer button').onclick=reset
 rack.onclose=()=>rack.remove()
 msg.textContent=evidence.cartina?'La cartina ce l’ho già. Vediamo se nel frattempo è arrivata la vita notturna.':front[1]===2?found:intro
 render();rack.showModal()
}

// Fictional departures. Only the monitor changes, with the station clock and furniture fixed.
const departureBoards=(()=>{
 const frames=[]
 function paint(late){
  const c=document.createElement('canvas');c.width=810;c.height=380
  const p=c.getContext('2d');p.scale(2,2);p.translate(-350,-345)
  function rect(x,y,w,h,color){p.fillStyle=color;p.fillRect(x,y,w,h)}
  function write(txt,x,y,color,size=12,font='monospace'){
   p.font='bold '+size+'px '+font;p.fillStyle=color;p.fillText(txt,x,y)
  }
  p.shadowColor='#492310ab';p.shadowBlur=14;p.shadowOffsetY=7
  p.fillStyle='#25232a';p.beginPath();p.roundRect(489,367,245,135,6);p.fill()
  p.shadowColor='transparent'
  rect(492,370,239,128,'#44434a');rect(495,373,233,121,'#080e1a')
  rect(498,376,227,23,'#20426d')
  write('PARTENZE',504,392,'#fff6df',15,'sans-serif')
  write('16:10',680,392,'#fff6df',13)
  write('ORA   DESTINAZIONE    RIT. BIN',504,413,'#a5c1e1',11)
  let i=0
  for(const [h,where,delay,track] of [['16:14','MACERATA','+5','1'],['16:32','FABRIANO','','2'],['17:09','CIVITANOVA','','1']]){
   const y=434+i++*24
   rect(499,y-16,225,1,'#353342')
   write(h,504,y,'#ffe395',13);write(where,550,y,'#ffc34a',13)
   write(delay,654,y,late?'#ff925c':'#d48248',13);write(track,705,y,'#ffdf84',13)
  }
  for(let y=400;y<494;y+=3)rect(497,y,228,1,'#0e111638')
  const glass=p.createLinearGradient(501,380,580,495)
  glass.addColorStop(0,'#ffeed123');glass.addColorStop(1,'#75667700')
  rect(495,373,233,121,glass)
  p.save();p.translate(373,402);p.rotate(-.07)
  p.shadowColor='#542e23a0';p.shadowBlur=7;p.shadowOffsetY=5
  p.fillStyle='#fff3d4';p.beginPath();p.moveTo(0,0);p.lineTo(82,0);p.lineTo(82,101);p.lineTo(71,111);p.lineTo(0,111);p.fill()
  p.shadowColor='transparent'
  write('AUTOBUS',6,20,'#a23b22',14,'sans-serif')
  rect(6,24,70,2,'#ac5934')
  write('FERIALI',6,35,'#433634',7)
  for(let j=0;j<9;j++){
   rect(6,40+6*j,19,2,'#65554e');rect(30,40+6*j,29+j%4*4,1.4,'#886e57')
  }
  rect(3,62,76,1,'#d7c6a9')
  p.fillStyle='#d5bc8a';p.beginPath();p.moveTo(71,111);p.lineTo(71,100);p.lineTo(82,101);p.fill()
  p.translate(19,-6);p.rotate(.05);rect(0,0,41,12,'#e1c77cbf');rect(3,1,37,2,'#fff5ce80')
  p.restore()
  return c
 }
 return ()=>{
  const i=+($('#ambient').checked&&t%2<1)
  g.drawImage(frames[i]??=paint(i),350,345,405,190)
 }
})()
