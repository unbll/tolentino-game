// Prologo v75. Coordinate di scena 640×360. Fotogrammi con ancoraggi
// anatomici indipendenti dai bordi delle celle trasparenti.
function montaPrologo({c,box,img,label,shade,ink}){
 const sets=img('scene74.webp'),wood=img('registro74.webp')
 const actions=img('ben71.webp')
 const frames={
  sindaco74:[[32,15,313,301],[416,15,314,301],[801,15,313,301],[1185,15,313,301],[31,360,310,289],[416,352,316,297],[794,365,323,291],[1178,377,331,279],[25,712,334,280],[409,708,337,284],[800,703,331,289],[1178,688,336,299]],
  cast74:[[78,59,121,359],[263,60,219,358],[524,61,215,357],[846,64,144,354],[1094,58,137,360],[1337,65,159,353],[38,474,164,482],[282,502,214,454],[498,474,225,482],[750,474,234,483],[1053,475,215,481],[1325,472,163,484]],
  oggetti74:[[40,18,687,450],[975,22,428,451],[104,539,558,468],[836,539,629,461]],
  mani74:[[52,13,676,485],[826,50,675,449],[98,548,630,459],[804,520,697,487]],
 }
 const sheets=Object.fromEntries(Object.keys(frames).map(k=>[k,img(k+'.webp')]))
 const ready=Promise.all([sets,wood,actions,gesti,passi,...Object.values(sheets)].map(i=>i.decode())).then(()=>{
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
 const castFeet=[54,136,135,67,61,79,97,128,144,139,92,98]
 function pose(key,i,x,y,s,foot){
  const h=frames[key][i][3]
  shade(x,y,29)
  paint(key,i,x,y,s,foot,h)
 }
 // Unica tavola di Ben per le azioni. Ancoraggi in pixel originali della v71.
 const feet=[[194,478],[174,478],[128,474],[126,476],[138,486],[124,486],[170,486],[144,486]]
 function townBen(i,x=226,y=290,walking=false){
  const [l,t,r,b,p,k]=(walking?steps:still)[i],f=k*2.15*640/1672
  shade(x,y,28)
  c.drawImage(walking?passi:gesti,l,t,r-l,b-t,x+(l-p)*f,y-(b-t)*f,(r-l)*f,(b-t)*f)
 }
 function pivot(x,y,angle,fn){
  local(x,y,angle,()=>{c.translate(-x,-y);fn()})
 }
 function cel(i,angle=0,forearm=0,listen=false){
  const sx=i%4*384,sy=i>3?512:0
  const part=(x,y,w,h)=>c.drawImage(actions,sx+x,sy+y,w,h,x,y,w,h)
  const split=(x,y,w,h,px,py,a)=>{
   part(0,0,384,y);part(0,y,x,h);part(0,y+h,384,512-y-h)
   pivot(px,py,a,()=>part(x-2,y,w+2,h))
  }
  if(i===1)split(202,92,182,132,205,202,angle)
  else if(i===2)split(233,152,151,82,236,207,angle)
  else if(i===3){
   part(0,0,384,204);part(0,204,234,308)
   pivot(234,219,angle,()=>{
    part(231,205,58,39)
    pivot(286,233,forearm,()=>part(285,216,54,102))
   })
  }else if(i===4)split(277,222,107,149,280,265,angle)
  else if(i===5)split(206,139,178,116,209,211,angle)
  else if(i===7)split(222,85,162,100,225,164,angle)
  else if(i===6){
   // La testa ruota sul collo, mani e busto restano ancorati.
   const contour=()=>{
    c.moveTo(100,0);c.lineTo(260,0);c.lineTo(260,107);c.lineTo(207,112)
    c.lineTo(205,136);c.lineTo(184,137);c.lineTo(157,111);c.lineTo(100,107);c.closePath()
   }
   c.save();c.beginPath();c.rect(0,0,384,512);contour();c.clip('evenodd')
   part(0,0,384,512);c.restore()
   pivot(168,111,angle,()=>{
    c.save();c.beginPath();contour();c.clip();part(100,0,160,139)
    if(!quiet){
     const dt=(clock+1.12)%3.68
     const shut=Math.sin(Math.PI*clamp(dt/.155))
     if(shut>0){
      c.fillStyle='#edaf7d';c.beginPath();c.ellipse(202,77+6*shut,6.1,8.2*shut,.28,0,Math.PI*2);c.fill()
      stroke([[196,78+6*shut],[201,80+7*shut],[208,80+5*shut]],'#6b3627',1.8)
     }
    }
    c.restore()
   })
   if(listen){
    local(218,110,.31,()=>recorder(0,0,.137,true))
    // Le dita rimangono davanti al registratore.
    c.save();c.beginPath()
    for(const [x,y] of [[169,192],[200,160],[219,157],[233,163],[226,186],[245,188],[250,161],[264,162],[266,184],[242,208],[201,206]])c.lineTo(x,y)
    c.closePath();c.clip();part(160,150,115,66);c.restore()
   }
  }else part(0,0,384,512)
 }
 function action(i,x=226,y=290,lean=0,arm=0,wrist=0){
  shade(x,y,29)
  local(x,y,lean,()=>{
   c.scale(.45,.45);c.translate(-feet[i][0],-feet[i][1]);cel(i,arm,wrist)
  })
 }
 function readPhoto(u){
  const lift=ramp(u,.05,.52)
  action(6,226,290,.017*(1-lift),.095*(1-lift)-.10*ramp(u,.76,1.35)+breath())
 }
 const breath=()=>quiet?0:.012*Math.sin(clock*2.8)
 function pencil(u){
  if(u<.28)return action(0,226,290,.027*Math.sin(u*11))
  if(u<.84)return action(1,226,290,0,.38*(1-ramp(u,.28,.66))+breath())
  if(u<1.17)return action(2,226,290,-.048*(1-ramp(u,.84,1.15)),-.36+.63*ramp(u,.84,1.17))
  const lower=ramp(u,1.17,1.64),twist=ramp(u,1.64,2.1)
  action(3,226,290,0,-.96+.9*lower+.07*twist,.72*(1-lower)-.15*twist)
 }
 function mum(i,x=352){pose('cast74',i,x,290,.518,castFeet[i])}
 function walk(x0,x1,u,d){
  if(u>=d)return townBen(5,x1)
  const a=clamp(u/d),q=a<.15?a*a/.255:a>.85?1-(1-a)**2/.255:(a-.075)/.85
  const dx=(x1-x0)*q,j=Math.floor(dx/20)%8
  townBen(j,x0+dx,290,true)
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
  // La foto compare su un solo sprite alla volta.
  const offer=ramp(u,.31,.89),release=ramp(u,.94,1.32)
  if(u<.32)readPhoto(u)
  else if(u<.94)action(7,226+2*offer,290,.024*offer,-.28+.72*offer)
  else townBen(u<1.38?7:5,228-2*release)
  const i=phase(u,[.49,1],[.94,2],[1.28,3],[1.9,4],[2.23,surprise?5:3])
  mum(i,360-4*(offer-release))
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
   else{
    recorder(320,186,.07,true)
    if(n===12&&u<.64)prop(3,289,203,.04,-.1)
   }
  }
  switch(n){
   case 3:walk(-46,126,u,1.52);break
   case 4:walk(126,226,u,1.02);break
   case 5:
    if(u<.37)townBen(5)
    else action(0,226,290,.025*Math.sin(u*10)*Math.exp(.37-u)+breath())
    break
   case 6:pencil(u);break
   case 10:townBen(u<.52?5:4);break
   case 12:
    if(u<.23)townBen(4)
    else if(u<.64)action(4,226,290,-.04*(1-ramp(u,.23,.55)),-.37*ramp(u,.42,.64))
    else if(u<1.01)action(5,226,290,.066*(1-ramp(u,.64,1)),.53*(1-ramp(u,.64,1)))
    else readPhoto(u-1)
    mum(0,361);break
   case 13:exchange(u,false);break
   case 14:townBen(5);mum(u<.55?3:5,358);break
  }
 }
 function kitchen(n,u){
  if(n===17){walk(22,226,u,1.78);mum(0,361)}
  if(n===18){if(u<.36)townBen(5);else readPhoto(u-.36);mum(0,361)}
  if(n===19)exchange(u,true)
  if(n===20){if(u<.32)townBen(5);else if(u<1)action(0,226,290,.025*Math.sin(u*7));else readPhoto(u-1);mum(5,358)}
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
  // Primo piano sul regionale. La stessa posa di lettura regge il registratore.
  const listen=ramp(u,.24,1.18),look=ramp(u,1.82,2.92)
  local(140,193+(quiet?0:.48*Math.sin(clock*8)),.035*listen-.08*look,()=>{
   c.scale(.83,.83);c.translate(-166,-150)
   cel(6,.038*listen-.151*look+breath(),0,true)
  })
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
