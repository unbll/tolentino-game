// Prologo v74. Coordinate di scena 640×360. Fotogrammi con ancoraggi
// anatomici indipendenti dai bordi delle celle trasparenti.
function montaPrologo({c,box,img,label,shade,ink}){
 const sets=img('scene74.webp'),wood=img('registro74.webp')
 const frames={
  passaggio74:[[112,14,301,309],[615,13,310,310],[1118,14,319,309],[93,353,321,311],[606,354,320,310],[1118,354,320,310],[96,696,319,310],[607,696,320,310],[1119,696,317,310]],
  ben74:[[76,14,120,298],[328,14,142,296],[563,17,175,292],[826,19,153,291],[1090,21,128,290],[1327,19,181,293],[69,355,121,299],[321,363,130,291],[579,369,126,285],[833,358,126,296],[1082,353,169,301],[1320,413,194,241],[43,758,183,242],[298,745,169,256],[559,709,153,292],[827,699,122,303],[1080,688,118,314],[1325,684,188,318]],
  viaggio74:[[39,14,211,295],[334,14,142,295],[625,15,132,295],[911,16,141,294],[1228,15,212,294],[38,354,213,302],[356,355,150,297],[659,356,118,297],[943,355,143,298],[1229,354,211,301],[59,697,196,313],[364,697,190,313],[662,696,191,314],[963,697,192,313],[1266,693,194,317]],
  sindaco74:[[32,15,313,301],[416,15,314,301],[801,15,313,301],[1185,15,313,301],[31,360,310,289],[416,352,316,297],[794,365,323,291],[1178,377,331,279],[25,712,334,280],[409,708,337,284],[800,703,331,289],[1178,688,336,299]],
  cast74:[[78,59,121,359],[263,60,219,358],[524,61,215,357],[846,64,144,354],[1094,58,137,360],[1337,65,159,353],[38,474,164,482],[282,502,214,454],[498,474,225,482],[750,474,234,483],[1053,475,215,481],[1325,472,163,484]],
  oggetti74:[[40,18,687,450],[975,22,428,451],[104,539,558,468],[836,539,629,461]],
  mani74:[[52,13,676,485],[826,50,675,449],[98,548,630,459],[804,520,697,487]],
 }
 const sheets=Object.fromEntries(Object.keys(frames).map(k=>[k,img(k+'.webp')]))
 const ready=Promise.all([sets,wood,...Object.values(sheets)].map(i=>i.decode())).then(()=>{
  // Light only the silhouette. No dark halo on the room or windows.
  const layer=document.createElement('canvas'),p=layer.getContext('2d')
  layer.width=1536;layer.height=1024
  p.drawImage(sheets.cast74,0,0)
  p.globalCompositeOperation='source-atop'
  const dusk=p.createLinearGradient(0,472,0,956)
  dusk.addColorStop(0,'#080e23f2');dusk.addColorStop(.24,'#0e1225d1')
  dusk.addColorStop(.55,'#1b132859');dusk.addColorStop(1,'#29172938')
  p.fillStyle=dusk;p.fillRect(0,450,1536,574);sheets.cast74=layer
 })
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)}
 const ramp=(t,a,b)=>smooth((t-a)/(b-a))
 const phase=(u,...keys)=>keys.reduce((i,[t,v])=>u>=t?v:i,0)
 let clock=0,last=-1,press=-5,quiet=false,previousKey=2,key=2
 function strike(next){
  previousKey=key;key=next;press=clock
 }
 function local(x,y,r,fn){
  c.save();c.translate(x,y);if(r)c.rotate(r);fn();c.restore()
 }
 function paint(k,i,x,y,s,ax=0,ay=0){
  const [a,b,w,h]=frames[k][i]
  c.drawImage(sheets[k],a,b,w,h,x-ax*s,y-ay*s,w*s,h*s)
 }
 function glow(x,y,r,col){
  const l=c.createRadialGradient(x,y,0,x,y,r)
  l.addColorStop(0,col);l.addColorStop(1,'#ffb63800')
  c.fillStyle=l;c.fillRect(x-r,y-r,2*r,2*r)
 }
 function stroke(pts,color,w){
  c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.beginPath()
  for(const [x,y] of pts)c.lineTo(x,y)
  c.stroke()
 }
 function prop(i,x,y,s,r=0){
  local(x,y,r,()=>paint('oggetti74',i,0,0,s))
 }
 function hand(i,x,y,s,r=0){
  local(x,y,r,()=>paint('mani74',i,0,0,s,0,[300,263,18,0][i]))
 }
 const benFeet=[55,56,52,65,58,77,59,64,60,54,55,61,62,64,65,52,53,56]
 const castFeet=[54,136,135,67,61,79,97,128,144,139,92,98]
 function pose(key,i,x,y,s,foot){
  const h=frames[key][i][3]
  shade(x,y,29)
  paint(key,i,x,y,s,foot,h)
 }
 function ben(i,x=226,y=290){pose('ben74',i,x,y,.68,benFeet[i])}
 function mum(i,x=352){pose('cast74',i,x,290,.518,castFeet[i])}
 function walk(x0,x1,u,d){
  if(u>=d)return ben(0,x1)
  const a=clamp(u/d),q=a<.15?a*a/.255:a>.85?1-(1-a)**2/.255:(a-.075)/.85
  const dx=(x1-x0)*q,j=Math.floor(dx/18)%8,i=[0,1,2,3,5,6,7,8][j]
  pose('viaggio74',i,x0+dx,290-2*Math.sin(dx/72*Math.PI)**2,.68,[104,61,56,55,104,104,59,58,60][i])
 }
 function lightDesk(){
  prop(0,100,140,.44)
  glow(160,166,63,'#ffab3d47')
 }
 function office(n,u){
  const nod=quiet?0:Math.sin(clock*2.7)*.45
  const j=n===1?phase(u,[0,6],[.24,7],[.68,6],[.95,8],[1.64,9],[2.25,8],[3.3,6]):6
  pose('cast74',j,466,291,.47,castFeet[j])
  lightDesk()
  c.fillStyle='#3d151c64';c.beginPath();c.ellipse(249,199,66,5,0,0,7);c.fill()
  const talking=(n===0||n===2)&&u<3.8&&Math.sin(u*19+.65*Math.sin(u*8))>-.08&&u%1.21<.97
  let i=talking?2:0
  if(n===1&&u>1.3||n===16)i=4
  if(n===2)i=phase(u,[0,i],[.42,4],[.65,6])
  const s=.394, [,,w,h]=frames.sindaco74[i]
  paint('sindaco74',i,249,199+nod,s,w/2,h)
  if(i===0&&!quiet&&clock%3.73<.098){
   // Eyelids only, preserving the rims of his glasses.
   for(const [x,y] of [[250,109],[264,107]]){
    c.fillStyle='#edac75';c.beginPath();c.ellipse(x,y+nod,3.8,3,0,0,7);c.fill()
    stroke([[x-3,y+nod],[x,y+1+nod],[x+3,y+nod]],'#502929',.9)
   }
  }

 }
 function book(){
  c.drawImage(wood,0,0,wood.width,wood.height/2-2,0,0,640,360)
 }
 function signature(u){
  book()
  const down=ramp(u,.8,1.08),progress=ramp(u,1.07,2.38)
  const points=[]
  for(let i=0;i<=Math.floor(progress*158);i++){
   const h=i<21?18:i<86?8:3
   points.push([144+i*.94+6*Math.sin(i*.32),172+h*Math.sin(i*.41)-i*.074])
  }
  stroke(points,'#45213a',2)
  const [x,y]=points.at(-1),lift=1-down+ramp(u,2.42,2.85)
  hand(0,x+lift*65,y-lift*56,1.08,.03*Math.sin(progress*22)-lift*.06)
 }
 function ledger(u){
  book()
  for(let i=0;i<5;i++){
   for(const x of [147,355])stroke([[x,116+i*25],[x+143,116+i*25]],'#76361e66',1)
  }
  label('TOLENTINO',201,94,15,'#80301f')
  label('FAMIGLIE',422,94,15,'#80301f')
  const k=ramp(u,.48,2.3)
  c.save();c.globalAlpha=1-k;label('Montréal',425,165,21,'#422137');c.restore()
  if(!quiet)for(let i=0;i<55;i++){
   c.globalAlpha=4*k*(1-k);box(370+i*2+Math.sin(i)*k*22,157+Math.sin(i*12)*6-k*(i%13)*5,1.5,2,'#733231')
  }
  c.globalAlpha=1
 }
 function worktop(){
  c.drawImage(wood,0,wood.height/2+2,wood.width,wood.height/2-2,0,0,640,360)
  box(0,0,640,360,'#25142260')
 }
 function recorder(x,y,s,on,rec=false){
  local(x,y,0,()=>{
   c.scale(s,s);prop(2,0,0,1)
   for(const cx of [197,363])local(cx,204,on?clock*3:0,()=>{
    for(let i=0;i<6;i++){c.rotate(Math.PI/3);box(12,-2,7,4,'#ffe2ac')}
   })
   if(rec){glow(132,354,56,'#ff3500dd');glow(132,354,16,'#ffef9288')}
  })
 }
 function detail(n,u,seq,taps){
  worktop()
  const elapsed=clock-press
  if(n===7){
   prop(1,159,18,.62)
   box(222,132,95,20,'#44241a');box(223,133,93,18,'#ffda79');box(224,134,91,16,'#552416')
   for(const [j,glyph] of ['II','I','III'].entries())label(glyph,241+28*j,147,14,'#ffdd8e')
   for(let i=1;i<=3;i++){
    const x=232+36*(i-1)
    if(seq.includes(String(i)))glow(x,193,23,'#ffb333ed')
    if(i===key&&elapsed<.35){
     const down=ramp(elapsed,.07,.155)-ramp(elapsed,.19,.35)
     box(x-14,172,28,40,'#341d23')
     c.drawImage(sheets.oggetti74,1066+58*(i-1),269,49,74,x-14,172+4*down,28,43-4*down)
    }
   }
   const x=232+36*(previousKey-1+(key-previousKey)*ramp(elapsed,0,.12))
   const hit=ramp(elapsed,.03,.146)-ramp(elapsed,.18,.37)
   hand(2,x,229-33*hit,.69,.06-.05*hit)
  }else if(n===8){
   prop(3,105,66,.31,-.13);recorder(345,85,.39,false)
   hand(3,218,252-176*ramp(u,0,.79),.68,.04*Math.sin(u*2)*Math.exp(-u))
  }else{
   const on=n!==9||u>1
   recorder(149,29,.61,on,n===15&&u>.66)
   if(n===9){
    const t=ramp(u,0,.38),r=ramp(u,1,1.6)
    hand(1,269+90*(1-t+r),153-49*(1-t+r),.75,.11*Math.sin(16*u)*t*(1-r))
   }
   if(n===11){
    for(let i=0;i<3;i++)glow(245+19*i,84,8,i<taps?'#ffc147ff':'#8c8d9300')
    const hit=ramp(elapsed,0,.09)-ramp(elapsed,.09,.26)
    hand(2,497,192+17*hit,.61,.12+.065*hit)
   }
   if(n===15){
    const f=ramp(u,.12,.66)-ramp(u,.93,1.42)
    hand(2,230+112*(1-f),245+60*(1-f),.73,-.13)
   }
  }
 }
 function exchange(u,surprise){
  // One shared frame at contact: the card never changes hands off camera.
  const i=phase(u,[.22,1],[.39,2],[.5,3],[.61,4],[.8,5],[.98,6],[1.35,7],[1.87,6],[2.24,surprise?8:7])
  shade(226,290,27);shade(360,290,23)
  paint('passaggio74',i,226,290,.66,[55,58,62,68,67,67,66,66,66][i],frames.passaggio74[i][3])
 }
 function attic(n,u,seq,taps){
  if([7,8,9,11,15].includes(n))return detail(n,u,seq,taps)
  if(n<=12){
   // A narrow attic workbench. Keep the hands and the box on its top.
   for(const x of [295,434]){
    box(x,217,10,78,'#301826');box(x+1,220,4,73,'#80402a')
   }
   c.drawImage(wood,10,wood.height*.76,wood.width-20,wood.height*.23,284,213,171,15)
   box(284,227,171,3,'#2d161b');box(284,214,171,1,'#f3a05e')
   if(n<7)prop(1,289,166,.112)
   else recorder(307,186,.07,true)
  }
  switch(n){
   case 3:walk(-46,126,u,1.52);break
   case 4:walk(126,226,u,1.02);break
   case 5:ben(phase(u,[.19,6],[.76,7],[1.03,8]));break
   case 6:ben(phase(u,[0,8],[.31,7],[.49,9],[.95,10],[1.23,11]));break
   case 10:ben(phase(u,[0,6],[.58,0],[1.83,6]));break
   case 12:
    ben(phase(u,[0,6],[.25,12],[.48,13],[.72,14],[1.02,15],[1.48,16]))
    mum(0,361);break
   case 13:exchange(u,false);break
   case 14:ben(6);mum(u<.55?3:5,358);break
  }
 }
 function kitchen(n,u){
  if(n===17){walk(22,226,u,1.78);mum(0,361)}
  if(n===18){ben(u<.57?6:15);mum(0,361)}
  if(n===19)exchange(u,true)
  if(n===20){ben(phase(u,[0,6],[.34,7],[.56,8],[1,14],[1.31,15]));mum(5,358)}
  if(!quiet)for(let i=0;i<16;i++){
   const k=(i/16+clock*.45)%1
   glow(519+Math.sin(k*7+clock*2)*4,123-k*45,2+5*k,'#ffefe114')
  }
 }
 function cabin(u){
  c.save()
  c.beginPath();c.roundRect(168,62,303,118,12);c.clip()
  for(const [top,h,speed] of [[62,118,14],[154,26,52]]){
   const dx=quiet?0:clock*speed%606
   for(let j=-2;j<2;j++)local(168+dx+303*j+(j%2?303:0),top,0,()=>{
    if(j%2)c.scale(-1,1)
    c.drawImage(sets,1058,552+(top-62)*1.29,392,h*1.29,0,0,304,h)
   })
  }
  if(!quiet){
   const pole=130+clock*260%517
   box(pole,62,5,120,'#43292b');box(pole-10,81,24,4,'#43292b')
  }
  c.restore()
  const i=phase(u,[0,10],[.55,11],[.82,12],[1.46,13],[2.37,12],[2.65,11],[2.93,14])
  paint('viaggio74',i,92,244+(quiet?0:.65*Math.sin(clock*8)),.78,54,220)
  if(!quiet)glow(216,86,170,'#ffba453d')
 }
 // Lens moves are in world coordinates. Repeated shots share their framing.
 function shot(n,u){
  const t=quiet?0:ramp(u,0,3.8)
  if(n===0)return [1.04+t*.09,320,174]
  if(n===1)return [1.32,375,164]
  if(n===2&&u<=.78)return [1.56,258,166]
  if([3,4,17].includes(n))return [1,320,180]
  if([13,19].includes(n))return [1.46+t*.11,295,173]
  if([5,6,10,12,14,18,20].includes(n))return [1.31+t*.09,297,172]
  if(n===21)return [1.14+.15*t,284-22*t,181]
  return [1,320,180]
 }
 return {ready,strike,draw(n,room,u,seq,taps,dt,still){
  quiet=still;clock+=dt
  if(n!==last){last=n;previousKey=key=2;press=-5}
  const [zoom,x,y]=shot(n,u)
  c.save();c.imageSmoothingEnabled=true
  c.translate(320,180);c.scale(zoom,zoom);c.translate(-x,-y)
  c.drawImage(sets,room%2*836+2,(room>>1)*470+2,832,466,0,0,640,360)
  if(n===16)ledger(u)
  else if(n===2&&u>.78)signature(u)
  else if(room===0)office(n,u)
  if(room===1)attic(n,u,seq,taps)
  if(room===2)kitchen(n,u)
  if(room===3)cabin(u)
  if(!quiet&&[3,4,5,6,10,12,13,14].includes(n))for(let i=0;i<48;i++){
   c.globalAlpha=.27+.18*Math.sin(clock+i)
   box(106+(i*83+clock*5)%315,54+(i*37)%201+6*Math.sin(i+clock*.45),1,1,'#ffefc1')
  }
  c.restore()
  if(!quiet&&[0,3,16,17,21].includes(n)&&u<.32){
   c.save();c.globalAlpha=1-ramp(u,0,.32);box(0,0,640,360,ink);c.restore()
  }
 }}
}
