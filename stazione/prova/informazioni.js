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
 #rack article button.pick canvas{height:34%}
 #rack .pick em{display:block;color:white;background:#154843;border-radius:4px;padding:.26em .4em;margin-top:3%;font:700 .82em system-ui}

 #rack footer{display:grid;grid-template-columns:1fr auto;gap:3%;align-items:center;padding:1.8% 3%;min-height:4.1em}
 #rack footer button{font:600 .85em system-ui;border:1px solid #c89759;padding:.5em .8em;border-radius:2em}
 @media(max-height:460px){#rack{width:min(84cqw,134dvh);font-size:clamp(11px,3.2dvh,15px)}#rack article strong{font-size:.95em}}
 </style><header>Informazioni turistiche<button aria-label="Chiudi">×</button></header><section></section>
 <footer><span role="status"></span><button>Riordina</button></footer>`
 $('main').append(rack)
 const msg=rack.querySelector('span')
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
  [['A tavola','Le sagre',925,526,'La sagra della lenticchia è stata rinviata. Mancava il secondo.'],['Specialità','Vincisgrassi',970,534,'«Digeribilità garantita». L’asterisco rimanda a un altro opuscolo.']],
  [['In viaggio','Autolinee',1169,451,'«Orario provvisorio». È in vigore da quando è nato mio padre.'],['Comune','Deviazioni',1027,532,'Per raggiungere il centro seguire le indicazioni per il centro.'],['Centro storico','Tolentino',0,0,'']],
  [['Weekend','Due notti',1084,532,'La seconda notte è gratis. La prima, a giudicare dal prezzo, comprende l’acquisto del palazzo.'],['In collina','Agriturismi',964,454,'«A un passo dalla stazione». In basso c’è la foto di un cavallo.']]
 ]
 const front=evidence.piles??=[0,0,0]
 function take(){
  rack.close()
  if(evidence.cartina)return say(ben,'Ne ho già una. Con due rischio di perdermi in stereofonia.',5)
  evidence.cartina=true;saveStation()
  if(!evidence.bar)stationAlert('Oggetto raccolto','Cartina di Tolentino')
  say(ben,evidence.bar?'Eccolo. Viale Benadduci. Il primo posto di Tolentino dove conosco già una porta difettosa.':'Sulla carta è tutto qui. Possibile che non riconosca neanche un posto?',6)
 }
 function render(){
  const tray=rack.querySelector('section');tray.replaceChildren()
  piles.forEach((stack,i)=>{
   const pocket=document.createElement('article');tray.append(pocket)
   const titlePlate=document.createElement('b');titlePlate.className='plaque';titlePlate.textContent=['Sapori','Trasporti','Soggiorni'][i];pocket.append(titlePlate)
   for(let j=stack.length-1;j>=front[i];j--){
    const [label,title,u,v,comment]=stack[j],map=!u
    const b=document.createElement('button');b.disabled=j!==front[i]
    b.ariaLabel=map?(evidence.cartina?'Cartina di Tolentino':'Prendi la cartina'):'Sfoglia '+title
    b.style.setProperty('--a',[-4,2,-2,3][(j+i)%4]+'deg')
    b.style.setProperty('--offset',j%2?'7%':'-5%')
    b.style.background=['#f9d38c','#f9efcc','#e9c4a4','#b9daca'][(j+i)%4]
    b.innerHTML='<small>'+label+'</small><strong>'+title+'</strong><canvas width="252" height="160"></canvas>'
    if(map&&!b.disabled){
     b.classList.add('pick')
     b.insertAdjacentHTML('beforeend','<em>'+(evidence.cartina?'Già presa':'Prendi')+'</em>')
    }
    const c=b.querySelector('canvas').getContext('2d')
    if(map)c.drawImage($('#town'),130,90,600,380,0,0,252,160)
    else c.drawImage(passage,u*passage.width/1672,v*passage.height/941,45*passage.width/1672,47*passage.height/941,0,0,252,160)
    pocket.append(b)
    if(b.disabled)continue
    let moving=false,first
    b.onpointerdown=e=>{first=e.clientY;b.setPointerCapture(e.pointerId)}
    b.onpointerup=e=>{if(first-e.clientY>16&&!map)b.click()}
    b.onclick=()=>{
     if(moving)return
     if(map){take();return}
     moving=true;cue(360);msg.textContent=comment
     front[i]=(j+1)%stack.length;saveStation()
     b.animate([{translate:'0 -5%'},{translate:'0 -48%',opacity:0}],{duration:210,fill:'forwards'}).finished.then(()=>{if(rack.open){render();tray.children[i].querySelector('button:enabled').focus({preventScroll:true})}})
    }
   }
  })
  tray.append(night)
 }
 function reset(){front.fill(0);saveStation();render();msg.textContent='Tocca un dépliant o sfilalo verso l’alto.'}
 rack.querySelector('header button').onclick=()=>rack.close()
 rack.querySelector('footer button').onclick=reset
 rack.onclose=()=>rack.remove()
 msg.textContent=observe===true?'«I dépliant sono gratuiti. Anche la polvere, a quanto pare.»':'Sfoglia i dépliant o tocca uno scomparto.'
 render();rack.showModal()
}
