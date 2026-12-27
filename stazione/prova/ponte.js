'use strict'
const Ponte=bridge?(()=>{
 const s=evidence.ponte??={},art=img('ponte62'),dog=img('cane61')
 const voice={stop:0},water=document.createElement('canvas'),w=water.getContext('2d')
 water.width=1440;water.height=222
 const floor=338,surface=585
 let dogX=320,step=0,ring=-10,face=1
 const sayBen=line=>say(ben,line,5)
 const obj=(n,v,pos,actions)=>({n,v,get x(){return (pos||x*143)/143},get actions(){return actions()}})
 function save(k){s[k]=true;saveStation();refresh()}
 function look(){
  if(!s.seen)return chat([[ben,'Nonno ha detto di tornare indietro se mi vedevo da solo.'],[ben,'Conto un Ben. Che è già il massimo che mia madre abbia mai tollerato.'],[ben,'Al pozzo, dopo il richiamo, qualcuno mi ha risposto.']],()=>save('seen'))
  sayBen(s.called?'Io, il cane e neanche una zampa asciutta sul ponte.':'Il Chienti si è preso la faccia di mio padre. Io ho ereditato le orecchie.')
 }
 function summon(){
  ring=t;cue(1130)
  if(!s.called){
   save('called')
   return chat([[ben,'Eccoti!'],[ben,'Aspetta. Se tu sei laggiù… chi ho lasciato a dormire al chiostro?']])
  }
  if(s.found)return sayBen('Adesso aspetta che passi io. Stavolta non ti frego, bello.')
  sayBen('Si ferma sempre sotto la stessa arcata.')
 }
 function follow(){
  if(s.found)return sayBen('Nonno è entrato nel riflesso per riportarlo indietro.')
  if(abs(dogX-698)>30)return sayBen('Tiene il passo. Ma ogni due metri si gira a guardare l’arco di mezzo.')
  if(abs(x*143-780)>85)return sayBen('Mi aspetta. Là dove l’acqua è più scura.')
  chat([[ben,'Sotto il collare c’è una mano. Con la fede spaccata in due.'],[ben,'Nonno la ruppe con le pinze. Non riusciva più a toglierla.'],[voice,'Il primo che attraversava il ponte era suo. Gli mandarono un cane.'],[ben,'Nonno?'],[voice,'Io sono tornato a prenderlo.']],()=>{save('found');stationAlert('Appunto di Ben','La fede spezzata')})
 }
 function refresh(){
  items=[
   obj('Porta del ponte',[251,230,92,102],363,()=>[['see','Guarda',()=>sayBen('Da piccolo la disegnavo con i denti. Avevo capito male la parola merli.')],['volume','Ascolta',()=>sayBen('Il rumore dell’acqua. E un collare. Ma solo quando mi muovo io.')]]),
   obj('Arco centrale',[780,440,117,62],780,()=>[['see','Guarda',()=>sayBen(s.called?'Lui si ferma qui. Io mi fermo con lui.':'Cinque archi. Il terzo ha un’ombra in più.')],['volume','Fischia',()=>{whistle([.12,.12,.43]);sayBen('Manca il tintinnio che veniva dopo.')}]]),
   obj('Il mio riflesso',[x*143,646,51,68],0,()=>[['see','Guarda',look],['volume','Suona la campanella',summon]])
  ]
  items.push(obj('Edicola',[1113,291,39,49],1014,()=>[['see','Guarda',()=>sayBen('Da piccolo ci lasciavo un soldo per passare il ponte. Nonno mi dava sempre anche quello per tornare.')],['volume','Ascolta',()=>sayBen('Da qui la cascata copre perfino il rumore dei miei pensieri. Che sollievo.')]]))
  if(s.called)items.push(obj('Cane nel riflesso',[dogX,625,44,32],0,()=>[['see','Guarda',follow],['heart','Chiama',summon]]))
  labels.replaceChildren();lastLayout=''
 }
 function frame(dt){
  animate(dt)
  const u=x*143
  scrollXbar+=(clamp(u-vw*.5,0,catWidth-vw)-scrollXbar)*(1-Math.exp(-dt*6))
  g.save();g.scale(canvas.width/vw,canvas.height/724);g.translate(-scrollXbar,0)
  g.drawImage(art,0,-190,1536,1024)
  shadow(u+14,floor,56,5,.65)
  g.save();g.translate(u,floor);g.scale(.53,.53);drawBen(0,0);g.restore()
  // Paint only the actors upside down, then ripple the complete river surface.
  const scale=canvas.width/vw
  g.save();g.globalAlpha=.78;g.translate(u,surface+6);g.scale(.53,-.425);drawBen(0,0);g.restore()
  if(s.called){
   const goal=abs(u-780)<146?698:clamp(u-dir*102,65,1470)
   const d=goal-dogX,advance=clamp(d,-dt*255,dt*255)
   dogX+=advance;step+=abs(advance)
   const seated=abs(dogX-698)<4
   if(abs(d)>3)face=Math.sign(d)
   else face=u>=dogX?1:-1
   const j=seated?5:abs(d)>3?Math.floor(step/14)%4:4
   g.save();g.globalAlpha=.91;g.translate(dogX,surface+6);g.scale(face*.22,-.19)
   g.drawImage(dog,j%3*512,j>=3?512:0,512,512,-256,-400,512,512)
   g.restore()
   items[4].v[0]=dogX
  }
  w.drawImage(canvas,0,surface*scale,1440,154,0,0,1440,154)
  items[2].v[0]=u
  const tm=$('#ambient').checked?t:0
  g.save();g.globalAlpha=1
  for(let y=0;y<153;y+=3){
   const dx=sin(y*.35+tm*3)*1.5+sin(y*.12-tm*2)*2
   g.drawImage(water,0,y,1440,3,scrollXbar+dx,surface+y/scale,vw,3/scale+.25)
  }
  g.restore()
  if(tm)for(let i=1;i<=88;i++){
   g.fillStyle='rgba(255,230,167,'+(.18+.16*sin(i+tm*2))+')'
   g.fillRect((i*379+tm*9)%1536,590+i*59%134,5+i%21,1)
  }
  const age=t-ring
  if(age<1.6){
   g.beginPath();g.ellipse(u,surface+30,age*87,age*18,0,0,2*pi)
   g.strokeStyle='rgba(255,235,180,'+(.85-age*.52)+')';g.stroke()
  }
  Luce.scenery();g.restore()
  if(t>talkUntil)$('#say').textContent=''
  else if(who)place($('#say'),...streetPoint(who===voice?780:u,who===voice?495:189))
  if(!wheel.hidden)positionWheel()
 }
 async function start(){
  avenue=true;entering=false;catWidth=1536;scrollXbar=0;x=target=433/143;dir=1
  refresh();$('#closeup').hidden=true
  $('#noteBook').hidden=false
  $('#noteBook').onclick=()=>sayBen(s.found?'Nonno è tornato per il cane.':s.called?'Dove si ferma il cane?':'«Se ti vedi da solo, torna indietro.»')
  $('#tape').onclick=()=>sayBen('Sul nastro sento il Chienti. Qui sento il nastro.')
  $('#photo').onclick=()=>sayBen('Due nonni in foto. Per ora lo stipendio della pensione è uno solo.')
  $('#flyer').onclick=()=>sayBen('La carta non va d’accordo con l’acqua.')
  const b=document.createElement('button');b.ariaLabel=b.dataset.label='Campanella'
  b.innerHTML='<img alt="" style="width:92%;transform:rotate(-63deg)">'
  b.firstChild.src=bell61.src;b.onclick=()=>{move(x);summon()};$('#tray').append(b)
  $('main').classList.add('viale');canvas.ariaLabel=document.title='Ben Detto · Ponte del Diavolo'
  await Promise.all([ready,art.decode(),dog.decode()])
  canvas.width=1440;canvas.height=810;stage.style.backgroundImage='none'
  if(atlasReady)paintMap()
  if(!s.called)sayBen('«Se ti vedi da solo, torna indietro.» E se mi vedo in due, chi torna?')
  requestAnimationFrame(tick)
 }
 start().catch(e=>{console.error(e);$('#tip').hidden=false;$('#tip').textContent='Ricarica il ponte.'})
 return {frame}
})():null
