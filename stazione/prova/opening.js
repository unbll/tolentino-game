// M1 • independent title surface, sharing the game sprites and station camera.
;(()=>{
 if(freeMap||trial)return
 const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
 const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
 const home='./?v=69'+carry, prefs='ben.options69', progress=landing+'.opening', archive=landing+'.previous', checkpoint=landing+'.last'
 const options=read(prefs)||{}
 function settings(){
  soundOn=options.sound!==false;soundIcon()
  $('#ambient').checked=options.motion!==false
  $('#large').checked=!!options.big
  $('main').classList.toggle('larger',!!options.big)
 }
 settings()
 for(const k of ['sound','ambient','large'])$('#'+k).addEventListener(k==='sound'?'click':'change',()=>{
  Object.assign(options,{sound:soundOn,motion:$('#ambient').checked,big:$('#large').checked});put(prefs,options)
 })
 const locations={stazione:'Stazione',viale:'Viale Benadduci',catervo:'San Catervo',piazza:'Piazza della Libertà',torre:'Torre',nicola:'San Nicola',ponte:'Ponte del Diavolo',maria:'Vicolo di Maria',lago:'Lago delle Grazie',rancia:'Castello della Rancia'}
 const place=query.get('luogo'),view=query.get('vista')
 function mark(){
  const loc=Object.hasOwn(locations,place)?place:'stazione'
  const extra=loc==='ponte'&&['lago','maria','rancia'].includes(view)?view:''
  put(checkpoint,{loc,extra,at:Date.now()})
 }
 const homeBtn=document.createElement('button')
 homeBtn.id='opHome';homeBtn.textContent='Menu principale'
 homeBtn.onclick=()=>location.assign(home+'&menu=1')
 $('#opts').append(homeBtn)
 if(!window.opening69){
  mark()
  // The river, lakeside and castle share a document. Save the last actual view.
  if(bridge)window.addEventListener('pagehide',()=>{
   const extra=({4:'maria',5:'lago',6:'rancia'})[evidence.ponte?.room]||''
   put(checkpoint,{loc:'ponte',extra,at:Date.now()})
  })
  return
 }
 const main=$('main'),root=document.createElement('section')
 root.id='op69';root.setAttribute('aria-label','Ben Detto')
 document.body.append(root);main.inert=true
 const plane=document.createElement('canvas'),c=plane.getContext('2d')
 plane.width=640;plane.height=360;c.imageSmoothingEnabled=false
 const img=path=>{const im=new Image();im.src=path;return im}
 const river=img('shore64.webp'),story=img('prologo69.webp'),platform=img('../banchina.webp')
 const loaded=im=>im.complete&&im.naturalWidth
 let page='',age=0,prev=0,step=0,sequence='',taps=0,replay=false,waiting=false,selected=0
 const stillMode=()=>options.motion===false||matchMedia('(prefers-reduced-motion: reduce)').matches
 const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 const gold='#ffc363',paper='#fff0c1',ink='#071125'
 function label(str,x,y,size,color=paper){
  c.font='bold '+size+'px monospace';c.textAlign='center';c.fillStyle=color;c.fillText(str,x,y)
 }
 const letters={
 B:[126,99,99,126,99,99,99,126],E:[127,96,96,124,96,96,96,127],N:[99,115,123,123,111,103,103,99],
 D:[124,102,99,99,99,99,102,124],T:[255,255,24,24,24,24,24,24],O:[60,102,195,195,195,195,102,60],
 U:[195,195,195,195,195,195,102,60]
 }
 function word(str,x,y,k){
  for(const [dx,dy,col] of [[2,5,'#050920'],[1,3,'#893a2b'],[0,2,'#d47b34'],[0,0,null]]){
   let u=x
   for(const a of str){
    if(a===' '){u+=k*4;continue}
    const wide='TOU'.includes(a)
    letters[a].forEach((bits,j)=>{for(let i=0;i<8;i++)if(bits&(128>>i))box(u+(i-(wide?0:1))*k+dx,y+j*k+dy,k,k,col||(j<4?paper:'#ffce73'))})
    u+=(wide?9:8)*k
   }
  }
 }
 function reel(x,y,r,angle){
  c.save();c.translate(x,y)
  for(const [k,col] of [[1,'#d68c4e'],[.94,paper],[.79,'#a04c3a'],[.7,ink],[.28,gold],[.12,ink]]){
   c.fillStyle=col;c.beginPath();c.arc(0,0,r*k,0,Math.PI*2);c.fill()
  }
  for(let i=0;i<6;i++)box(Math.cos(angle+i*Math.PI/3)*r*.49-2,Math.sin(angle+i*Math.PI/3)*r*.49-2,4,4,paper)
  c.restore()
 }
 function splash(){
  box(0,0,640,360,'#080e20')
  let u=stillMode()?3:age
  c.save();c.globalAlpha=clamp(u*2)*clamp((5.4-u)*2)
  const d=42*clamp(1-u/2)
  for(const [x,a] of [[295-d,1],[345+d,-1]])reel(x,132,22,u*a)
  box(295-d,153,50+2*d,2,gold)
  if(u>1.3){
   c.globalAlpha*=clamp((u-1.3)*2)
   word('UNBE',256,177,4)
   label('P I C T U R E S',320,237,11)
   if(u>2.25)for(let i=0;i<2;i++){
    let x=i?345:295;box(x-1,119,2,14,paper);box(x,131,10,2,paper);if(i===0&&u>3.1){box(x-1,119,2,12,ink);box(x-1,132,2,10,paper)}
   }
  }
  c.restore()
  if(age>5.38)menu()
 }
 function moon(){
  box(0,0,640,360,ink)
  const u=stillMode()?0:age
  if(loaded(river)){
   c.save();c.translate(745,0);c.scale(-1,1);c.drawImage(river,0,0,864,360)
   for(let j=272;j<339;j+=2)c.drawImage(river,0,j*river.height/360,river.width,4,Math.round(1.7*Math.sin(u*2+j)),j,864,2)
   c.restore()
  }
  const shade=c.createLinearGradient(0,0,525,0)
  shade.addColorStop(0,'#050d21fa');shade.addColorStop(.43,'#071329ed');shade.addColorStop(.78,'#06162b66');shade.addColorStop(1,'#09142b00')
  box(0,0,640,360,shade)
  for(let i=0;i<22;i++){
   c.globalAlpha=.4+.36*Math.sin(i+u*1.35)
   box(330+(i*79)%310+5*Math.sin(i+u),205+i*43%131+6*Math.cos(u*.75+i),1+(i%3===0),1,gold)
  }
  c.globalAlpha=1
  c.globalAlpha=.7+.2*Math.sin(u*3)
  for(let i=0;i<4;i++)box(511+Math.sin(u*2+i)*3,279+i*4,7-i,1,gold)
  c.globalAlpha=1
  if(page==='menu'){
   label('U N B E   P I C T U R E S',180,49,8,'#eec78f')
   word('BEN DETTO',56,69,3.55)
   box(63,126,18,1,gold);box(284,126,18,1,gold)
   label('IL DIAVOLO NEI DETTAGLI',182,130,13,paper)
  }
 }
 function el(tag,cls,str,parent=root){
  const n=document.createElement(tag);n.className=cls;n.textContent=str;parent.append(n);return n
 }
 function button(str,fn,cls='',parent=root){
  const b=el('button',cls,str,parent);b.type='button'
  b.onclick=()=>{if(!waiting){cue(470);fn()}}
  return b
 }
 function show(name){
  page=name;age=0;root.className=name+(options.big?' big':'')
  root.replaceChildren(plane);root.dataset.page=name;document.title=name==='menu'?'Ben Detto · Il Diavolo nei dettagli':name==='story'?'Ben Detto · La cassetta':'Ben Detto · Unbe Pictures'
 }
 function audioButton(){
  const title=()=>soundOn?'Suono  •  Sì':'Suono  •  No'
  const b=button(title(),()=>{options.sound=!soundOn;put(prefs,options);settings();b.textContent=title();if(soundOn)cue()},'audio')
 }
 const saved=()=>read(checkpoint)||evidence.arrived69||evidence.bar||evidence.cartina||evidence.spot||evidence.tower||evidence.ponte||read(chapterKey)?.done?.length
 function menu(){
  show('menu');replay=false;selected=0;audioButton()
  const list=el('nav','list',''),resume=read(progress)
  const entries=[]
  if(saved()||resume)entries.push(['Continua',continueGame])
  entries.push(['Nuova partita',()=>saved()||resume?confirmNew():startNew()])
  if(saved()||read(archive))entries.push(['Carica partita',loads])
  entries.push(['Opzioni',config],['Crediti',credits])
  if(saved())entries.push(['Rivedi il prologo',()=>{replay=true;scene(0)}])
  const buttons=entries.map(([name,fn],i)=>{
   const b=button(name,fn,'',list)
   b.onpointerenter=b.onfocus=()=>{selected=i;buttons.forEach((v,j)=>v.classList.toggle('sel',i===j))}
   return b
  })
  buttons[0].className='sel';if(saved()||resume)el('div','lastSave',resume?'Prologo   ·   '+lines[Math.min(resume.step,lines.length-1)][1]:describe(read(checkpoint)))
  el('div','brand','TOLENTINO   /   2026     ·     V.69')
 }
 function panel(title,body,items){
  show('panelOpen');const p=el('div','panel','')
  el('h2','',title,p);if(body)el('p','',body,p)
  for(let [name,fn] of items)button(name,fn,'',p)
  button('‹   Indietro',menu,'',p)
 }
 function credits(){
  panel('Unbe Pictures','Ben Detto  ·  Il Diavolo nei dettagli',[
   ['Dietro le quinte',()=>panel('Tolentino, Marche','Un’avventura di Andrea Marsili. Dedicata a chi, dopo la leggenda, chiede che fine abbia fatto il cane.',[])],
   ['Rivedi la sigla',intro]
  ])
 }
 function config(){
  const toggle=(k,on)=>()=>{options[k]=!on;put(prefs,options);settings();config()}
  panel('Opzioni','',[
   ['Suoni   ·   '+(soundOn?'Sì':'No'),toggle('sound',soundOn)],
   ['Testi grandi   ·   '+(options.big?'Sì':'No'),toggle('big',!!options.big)],
   ['Animazioni ambientali   ·   '+(options.motion===false?'No':'Sì'),toggle('motion',options.motion!==false)]
  ])
 }
 const fields=[landing,chapterKey,checkpoint,progress]
 const snapshot=()=>fields.map(read)
 const write=a=>fields.every((k,i)=>put(k,a[i]))
 const describe=q=>q?(locations[q.extra||q.loc]||'Stazione')+' · '+new Date(q.at).toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'}):'Stazione di Tolentino'
 function loads(){
  const prev=read(archive),rows=[]
  if(saved()||read(progress))rows.push([read(progress)?'Prologo in corso':describe(read(checkpoint)),continueGame])
  if(prev)rows.push(['Precedente · '+(prev[3]?'Prologo':describe(prev[2])),()=>{
   const cur=snapshot()
   if(put(archive,cur)&&write(prev))location.replace(home+'&menu=1')
   else{write(cur);put(archive,prev);problem()}
  }])
  panel('Carica partita','I progressi sono salvati su questo dispositivo.',rows)
 }
 function problem(){panel('Memoria locale','Salvataggio non riuscito. Controlla lo spazio e i permessi del browser.',[])}
 function confirmNew(){
  panel('Nuova partita','La partita attuale diventerà la copia precedente, sostituendo quella già archiviata.',[
   ['Archivia e ricomincia',()=>{
    const a=snapshot()
    if(!put(archive,a))return problem()
    if(!write([{revision:27,cartina:false},null,null,{step:0}])){write(a);return problem()}
    location.replace(home+'&inizio=1')
   }]
  ])
 }
 function startNew(){scene(0)}
 function continueGame(){
  const p=read(progress),q=read(checkpoint)
  if(p)return scene(p.step)
  if(q&&q.loc!=='stazione'&&Object.hasOwn(locations,q.loc))return location.replace(home+'&luogo='+q.loc+(q.extra?'&vista='+encodeURIComponent(q.extra):''))
  finish(false)
 }
 function intro(){
  show('intro');audioButton();button('Salta  ›',menu,'skip')
 }
 // Each beat stores a restartable point. Replay never writes to the player's slot.
 const lines=[
 [0,'Lunedì notte   /   Comune di Tolentino','Augusto Promessamesi','Se la porta della radio si apre così, la signora in carrozzina resta fuori. Domani inauguriamo. Chi glielo dice?','Ascolta il consulente'],
 [0,'Tolentino   /   Ufficio del sindaco','Lucio Ferretti','Domani entrerà per prima. Mi dica, sindaco… che cosa vorrebbe davvero per questa città?','Guarda il registro'],
 [0,'Tolentino   /   Ufficio del sindaco','Augusto','Che là dentro nessuna famiglia debba più aspettare qualcuno che non torna. Dove firmo?','Segui la penna'],
 [1,'Martedì   /   Montréal','Sei mesi dopo la morte di Vittorio','Venerdì metteranno in vendita la casa. Ben ha promesso a sua madre che terrà una cosa sola del nonno.','Cerca fra gli scatoloni'],
 [1,'Montréal   /   La soffitta','Ben','Tre scatole con scritto «cavi buoni». Finalmente un uomo che sapeva distinguere il bene dal male.','Sposta i cavi'],
 [1,'Montréal   /   La soffitta','Il carillon','Manca il perno. Sul coperchio, nella mia grafia da bambino, «Quando busso io, mi apri».','Prendi la matita'],
 [1,'Montréal   /   La soffitta','Ben','La matita entra a pennello. Nonno diceva sempre che la musica si poteva scrivere anche senza sapere le note.','Usala come perno'],
 [1,'Montréal   /   La soffitta','Il carillon','Sul cilindro ci sono tre gruppi di tacche. Premi i tasti nell’ordine inciso.'],
 [1,'Montréal   /   La soffitta','Ben','Una foto, una busta rispedita due volte e una cassetta. Il nastro è fuori dalla bobina. Matita, sei ancora in servizio.','Riavvolgi la cassetta'],
 [1,'Montréal   /   Lato B','Vittorio  ·  sul nastro','E il cane je corre dietro. Il Diavolo s’è dovuto accontentà del primo che passava. Capito la fregatura?','Ascolta ancora'],
 [1,'Montréal   /   Lato B','Ben, da bambino','E poi? Del cane, dico.','Alza il volume'],
 [1,'Montréal   /   Lato B','Un guaito. Poi tre colpi.','Qualcuno bussa dall’altra parte del nastro.'],
 [1,'Montréal   /   Lato B','Una voce lontana','«Babbo?»','Mostra a mamma la foto delle due ragazze'],
 [1,'Montréal   /   La soffitta','Mamma','Quella con gli occhi chiusi sono io. L’altra è Ada, mia sorella. Faceva la radio a Tolentino.','Gira la cassetta'],
 [1,'Montréal   /   Il messaggio','Vittorio  ·  sul nastro','Quella sera ho fatto una scelta. La sta pagando ancora lei. Ho lasciato metà della storia a Tolentino.','Lascia scorrere il nastro'],
 [1,'Montréal   /   Il messaggio','Vittorio  ·  sul nastro','Se vuoi custodire quello che ho registrato, dimmelo qui. Ti lascio un po’ di posto.','●   REC    «Ci vado io.»'],
 [0,'Martedì sera   /   Tolentino','La riapertura della radio','La signora entra per prima. Fra gli applausi Ferretti apre il registro delle famiglie in attesa. Una riga di Montréal sbiadisce.','La mattina dopo'],
 [2,'Mercoledì   /   Montréal','Ben','Ho preso il biglietto. Se trovo Ada, che le dico da parte tua?','Aspetta la risposta'],
 [2,'Mercoledì   /   Montréal','Mamma','Ada chi?','Mostrale la foto di ieri'],
 [2,'Mercoledì   /   Montréal','Mamma','Ben, io sono figlia unica.','Metti in borsa il registratore'],
 [2,'Mercoledì   /   Montréal','Ben','Nella custodia c’è un’altra foto. Una vetrina. Sul bordo nonno ha scritto «dietro la stazione».','Prendi il volo per l’Italia'],
 [3,'Giovedì   /   Marche','Il regionale delle 16.10','Tra le colline spunta una torre. Ben preme PLAY. Stavolta la voce di sua madre non c’è. Ha registrato solo il proprio «Ci vado io».','Guarda fuori dal finestrino']
 ]
 function scene(n){
  if(n>=lines.length)return travel()
  show('story');step=n;sequence='';taps=0
  if(!replay)put(progress,{step})
  const [,where,who,text,next]=lines[n]
  el('div','slug',where)
  button(replay?'Esci  ×':'Salta prologo  ›',replay?menu:travel,'skip')
  const d=el('div','dialog','');d.setAttribute('aria-live','polite')
  el('div','label',who,d);const msg=el('p','',text,d)
  const actions=el('div','actions','',d)
  const go=()=>scene(n+1)
  if(n===11&&soundOn){
   for(const delay of [100,440,780])setTimeout(()=>{if(page==='story'&&step===11&&window.opening69)cue(124)},delay)
  }
  if(n===7){
   for(const v of ['I','II','III'])button(v,()=>{
    sequence+=v.length;cue(125)
    if(sequence==='213')return go()
    if(!'213'.startsWith(sequence)){sequence='';msg.textContent='La linguetta scatta indietro. Prima due tacche, poi una, poi tre.'}
    else msg.textContent='La scatola vibra. Manca'+(sequence.length===1?'no due tasti.':' un solo tasto.')
   },'',actions)
  }else if(n===11){
   const b=button('Batti sul tavolo   ○ ○ ○',()=>{cue(106);if(++taps===3)return go();b.textContent='Batti sul tavolo   '+'● '.repeat(taps)+'○ '.repeat(3-taps)},'',actions)
  }else{
   button(next,go,'',actions)
   if(n===5)button('Forza il coperchio',()=>{msg.textContent='Per aprirla ci metto un secondo. Poi passo l’eternità a sentire nonno che mi spiega come si apriva.'},'',actions)
   if(n===8)button('Osserva la busta',()=>{msg.textContent='Stesso indirizzo, due cognomi diversi. Uno è quello di mamma. L’altro… meglio portarla con me.'},'',actions)
   if(n===15)button('Riascolta',()=>scene(14),'',actions)
  }
 }
 function frameStory(){
  const j=lines[step][0],u=stillMode()?0:age
  box(0,0,640,360,ink)
  if(loaded(story)){
   const w=story.width/2,h=story.height/2,z=1+.035*Math.min(1,u/10)
   c.drawImage(story,j%2*w+3,Math.floor(j/2)*h+3,w-6,h-6,-320*(z-1),-136*(z-1),640*z,360*z)
  }
  if(j===1)for(let i=0;i<38;i++){
   c.globalAlpha=.22+.16*Math.cos(u+i);box((i*103+u*3)%640,40+(i*61)%215+Math.sin(i+u*.44)*7,1,1,paper)
  }
  c.globalAlpha=1
  if(j===3){
   c.save();c.beginPath();c.rect(230,32,355,190);c.clip()
   for(let i=0;i<4;i++)box(640-((u*335+i*276)%1104),0,6,300,'#16132142')
   c.restore()
  }
  
  if(step>=5&&step<=15&&step!==13){
   c.save();c.translate(143,146)
   box(-88,-56,176,112,'#09101bd9');box(-84,-52,168,104,'#b07545');box(-82,-50,164,100,'#492838')
   if(step<=7){
    box(-77,-45,154,90,'#783f32');box(-72,-40,144,31,'#edbb6b')
    label(step===7?'II    I    III':'V. DETTO',0,-19,14,ink)
    for(let i=0;i<3;i++){
     let x=i*47-65
     box(x,0,37,35,'#382333');box(x,0,37,30,sequence.includes(String(i+1))?gold:paper)
     label('I'.repeat(i+1),x+18,20,13,ink)
    }
   }else{
    box(-78,-46,156,92,'#142234');box(-71,-39,142,24,paper)
    label('B   /   TOLENTINO',0,-22,11,ink)
    for(let i=0;i<3;i++)box(-71,-12+i*4,142,3,['#bf4745','#e68b39',gold][i])
    reel(-41,12,16,u*2);reel(41,12,16,u*2)
    if(step===11)for(let i=0;i<3;i++)box(-13+i*11,12,6,6,i<taps?gold:'#768595')
    if(step===15)box(-5,12,9,9,'#ff553b')
   }
   c.restore()
  }
 }
 // Track-space projection. The vanishing point matches banchina.webp.
 function rail(z,h,l=0){return [Math.round(375-(99+l)/z),Math.round(224+(77-h)/z)]}
 function poly(points,col){
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y)
  c.closePath();c.fillStyle=col;c.fill()
 }
 function train(head,open){
  const front=.49+head,end=front+5.9
  if(end<.31)return
  function side(a,b,y,h,col,l=0){
   if(b<=.30)return
   a=Math.max(.30,a)
   poly([rail(a,y,l),rail(b,y,l),rail(b,y+h,l),rail(a,y+h,l)],col)
  }
  for(let m=1;m>=0;m--){
   let z=front+m*2.97
   if(z+2.93<.30)continue
   side(z,z+2.97,-10,178,'#151c2d')
   side(z,z+2.93,0,164,'#6a7280')
   side(z,z+2.93,6,150,'#d0d5ce')
   side(z,z+2.93,10,19,'#1c6892')
   side(z,z+2.93,27,5,'#4abac3')
   side(z,z+2.93,33,3,'#fef5d0')
   side(z,z+2.93,67,69,'#1c3647')
   side(z,z+2.93,134,5,'#2ea0b3')
   side(z,z+2.93,146,7,'#fff2c6')
   for(let j=0;j<10;j++){
    const a=z+.045+j*.285,b=a+.257
    if(j===1||j===2)continue
    side(a,b,72,59,'#0e2436');side(a+.01,b-.01,75,53,j%2?'#376277':'#385772')
    side(a+.01,b-.01,121,5,'#8ba4b5')
    side(a+.02,b-.01,91,3,'#568196')
    if(a>.34){
     const r=rail(a+.02,75),s=rail(b-.02,120)
     c.save()
     poly([r,rail(b-.02,75),s,rail(a+.02,120)],'#7896a333');c.clip()
     c.globalAlpha=.4
     c.drawImage(platform,50+j*36,224,220,350,r[0],Math.min(r[1],s[1])-17,Math.max(1,s[0]-r[0]),Math.abs(s[1]-r[1])+34)
     c.restore()
    }
    side(a+.12,a+.13,75,53,'#192f44')
    side(a,b,71,2,'#8599a0')
    side(a+.01,b-.01,65,2,'#ababaa')
    side(a+.012,b-.012,41,2,'#e1e4d8')
    for(let i=0;i<6;i++)side(a+.026,b-.026,150+i*1.6,.68,'#718191')
    if(j===3||j===7){
     side(a+.03,b-.028,46,15,'#152637')
     side(a+.04,b-.046,51,3,'#ec9330')
    }
    side(a,a+.006,38,26,'#9bafb4')
   }
   const mid=z+.51, gap=m===0?open*.20:0
   side(mid-.218,mid+.218,7,130,'#122333')
   side(mid-.198,mid+.198,13,116,'#5b5147')
   side(mid-.19,mid+.19,120,5,'#ffdea2')
   side(mid-.19,mid+.19,20,7,'#271e29')
   side(mid-.16,mid+.15,66,46,'#162736')
   side(mid-.14,mid+.13,69,39,'#304655')
   for(const v of [-.17,.16])side(mid+v,mid+v+.012,27,90,'#f1bb59')
   for(let j=0;j<3;j++)side(mid-.19,mid+.19,12+j*4,2,'#c7c6bb')
   side(mid-.19,mid+.19,6,6,'#ffd57c')
   for(const a of [-1,1]){
    let left=mid+(a===1?gap:-.205),right=mid+(a===1?.205:-gap)
    side(left,right,9,125,'#d87533')
    side(left,right,9,5,'#f7be55')
    side(left+.005,right,62,55,'#163040')
    if(right-left>.04)side(left+.018,right-.018,67,46,'#467084')
    side(left,left+.004,10,122,'#6c3727')
   }
   if(!m&&open>.25)side(mid-.18,mid+.18,1,5,'#dfba63',-5)
  }
  if(front>.32){
   const [x,y]=rail(front,0),k=1/front
   const panel=(a,b,w,h,col)=>box(x-a*k,y-b*k,w*k,h*k,col)
   panel(134,157,134,159,'#14283a');panel(126,165,118,10,'#52657a')
   panel(131,156,129,130,'#267499')
   panel(131,148,129,80,'#152939')
   panel(121,138,111,12,'#080e18')
   label('R   TOLENTINO',x-66*k,y-129*k,Math.max(3,Math.round(9*k)),'#ffbd55')
   for(const i of [0,57]){
    panel(121-i,120,51,43,'#41647b')
    panel(121-i,120,51,7,'#91a6b0')
    c.save();c.globalAlpha=.36
    c.drawImage(platform,200+i*4,140,336,390,x-(121-i)*k,y-120*k,51*k,43*k);c.restore()
    panel(121-i,92,51,3,'#678390')
    poly([[x-(117-i)*k,y-79*k],[x-(81-i)*k,y-102*k],[x-(84-i)*k,y-103*k],[x-(119-i)*k,y-80*k]],'#102131')
   }
   panel(131,68,129,6,'#74ded1');panel(131,61,129,21,'#e1e3cc')
   for(const i of [0,94])panel(121-i,56,15,8,'#fff2ae')
   panel(83,27,32,14,'#090f1a');panel(77,23,20,5,'#747476')
  }
 }
 function actor(sheet,i,x,y,s=1){
  const [l,top,r,b,p,k]=(sheet===gesti?still:steps)[i],f=k*s*640/1672
  c.drawImage(sheet,l,top,r-l,b-top,Math.round(x+(l-p)*f),Math.round(y+(top-b)*f),Math.round((r-l)*f),Math.round((b-top)*f))
 }
 function shade(x,y,r){
  c.fillStyle='#27163155';c.beginPath();c.ellipse(x,y,r,3,0,0,Math.PI*2);c.fill()
 }
 function railSound(duration,fall){
  if(!soundOn||!ac)return
  const n=ac.sampleRate*duration,buffer=ac.createBuffer(1,n,ac.sampleRate),data=buffer.getChannelData(0)
  let v=0
  for(let i=0;i<n;i++){
   let f=i/n,p=fall?1-f:f
   v=.935*v+.065*(2*Math.random()-1)
   data[i]=v*Math.sin(f*Math.PI)*(.25+.21*Math.pow(Math.sin(17*p*p),14))
  }
  const src=ac.createBufferSource(),gain=ac.createGain()
  src.buffer=buffer;src.connect(gain);gain.connect(ac.destination);src.start()
  stopSound=()=>{gain.gain.setTargetAtTime(0,ac.currentTime,.025)}
 }
 let stopSound=()=>{},sub,beat=-1
 function travel(){
  if(waiting)return
  if(!replay)put(progress,{step:lines.length})
  show('train');waiting=true;sub=el('div','sub','Prossima fermata  ·  Tolentino')
  Promise.all([platform.decode(),gesti.decode(),passi.decode(),passage.decode()]).then(()=>{
   waiting=false;age=0;beat=-1
   button(replay?'Esci  ×':'Salta  ›',()=>finish(true),'skip')
  }).catch(()=>{waiting=false;panel('Stazione','Immagini non disponibili.',[['Riprova',()=>location.reload()]])})
 }
 function arrival(){
  if(waiting)return
  let u=age
  c.drawImage(platform,0,0,640,360)
  const a=clamp((u-4.8)/.95),b=clamp((u-9.15)/.95),p=clamp((u-5.85)/2.95)
  const head=u<4.4?13*Math.pow(1-u/4.4,2.4):-1*Math.max(0,u-10.65)**2*.254
  train(head,a-b)
  shade(477,275,29);actor(gesti,u>10&&u<15?1+8:8,478,277)
  shade(473,288,19);actor(passi,u>4&&u<10?10:8,473,289)
  if(u>5.68){
   const f=clamp(p*6),q=clamp((p-.16)/.84),px=275+21*f+96*q
   const foot=289+12*f-1.6*Math.abs(Math.sin(p*4*Math.PI))
   shade(px,foot,19)
   if(p>0&&p<1)actor(passi,Math.floor(p*11)%8,px,foot)
   else actor(gesti,u>16?1:5,px,301)
  }
  let k=u<4.4?0:u<5.7?1:u<9.1?2:u<10.65?3:u<16?4:5
  if(k!==beat){
   beat=k;sub.textContent=['Prossima fermata  ·  Tolentino','[ Si aprono le porte ]','','[ Chiusura porte ]','', 'Giovedì    ·    Tolentino, binario uno'][k]
   if(k===0)railSound(4.4,true)
   if(k===1||k===3)cue(k===1?320:882)
   if(k===4)railSound(5.3,false)
  }
  if(u>=18.3)finish(true)
 }
 function finish(first){
  stopSound()
  if(replay)return menu()
  if(first){evidence.arrived69=true;saveStation();put(progress,null)}
  mark();window.opening69=false;main.inert=false;document.title='Ben Detto · Binario uno'
  entering=true;t=1;last=0
  if(first)say(ben,'Nonno ha scritto «dietro la stazione». Spero intendesse la foto.',5)
  camera(0);actors();root.remove()
 }
 function frame(now){
  if(!window.opening69)return
  let dt=prev?Math.min(.1,(now-prev)/1000):0;prev=now
  if(!document.hidden)age+=dt
  if(page==='intro')splash()
  else if(page==='story')frameStory()
  else if(page==='train')arrival()
  else moon()
  if(window.opening69)requestAnimationFrame(frame)
 }
 window.addEventListener('keydown',e=>{
  if(!window.opening69)return
  e.stopImmediatePropagation()
  if(e.key==='Escape'){e.preventDefault();if(!waiting){if(page==='panelOpen')menu();else root.querySelector('.skip')?.click()}}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   let btns=[...root.querySelectorAll('.list button,.panel button,.actions button')]
   if(btns.length){e.preventDefault();let i=btns.indexOf(document.activeElement);btns[((i<0?selected:i)+(e.key==='ArrowUp'?-1:1)+btns.length)%btns.length].focus()}
  }
  if((e.key==='Enter'||e.code==='Space')&&!root.contains(document.activeElement)&&!e.repeat){
   e.preventDefault();root.querySelector('.sel,.actions button,.skip')?.click()
  }
 },true)
 const fresh=query.has('inizio'),toMenu=query.has('menu')
 if(fresh||toMenu||query.has('sigla'))history.replaceState(null,'',home)
 if(query.has('sigla'))intro()
 else if(fresh&&!saved())startNew()
 else if(toMenu||saved()||read(progress))menu()
 else intro()
 requestAnimationFrame(frame)
})()
