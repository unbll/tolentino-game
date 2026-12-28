// Prologue stage. All positions are in the same 640×360 virtual camera as the arrival.
function montaPrologo({c,box,actor,reel,img,label,shade,ink,paper,gold}){
 const sets=img('interni70.webp'),mother=img('mamma70.webp')
 const pair=img('troupe.webp'),notary=img('props64.webp')
 const benActions=img('ben71.webp')
 const ready=Promise.all([benActions,sets,mother,pair,notary,gesti,passi].map(im=>im.decode()))
 let cast=null
 ready.then(()=>cast=keyOut(pair)).catch(()=>{})
 const ease=v=>{v=clamp(v);return v*v*(3-2*v)}
 const mix=(a,b,v)=>a+(b-a)*clamp(v)
 let clock=0,prior=null,mark=0,beat=0,contact=-10
 function local(x,y,scale,fn){
  c.save();c.translate(x,y);c.scale(scale,scale);fn();c.restore()
 }
 function clip(x,y,w,h,fn){
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();fn();c.restore()
 }
 function line(x1,y1,x2,y2,w,col){
  c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()
 }
 function set(room){
  c.drawImage(sets,room%2*836+2,(room>>1)*470+2,832,466,0,0,640,360)
 }
 function move(x1,x2,u,duration,y,size=1.62,dir=1,pose=5){
  const a=clamp(u/duration),q=a<.15?a*a/.255:a>.85?1-(1-a)**2/.255:(a-.075)/.85,x=mix(x1,x2,q),walking=q<1&&x1!==x2
  const i=Math.floor(Math.abs(x-x1)/(10.8*size))%8
  shade(x,y,18*size)
  local(x,y,1,()=>{
   c.scale(dir,1)
   actor(walking?passi:gesti,walking?i:pose,0,walking?0:.65*Math.sin(clock*3),size)
   if(!walking&&pose===7&&Math.sin(clock*20)>.12)box(7*size,-81*size,2.4*size,1.3*size,'#772e29')
  })
  return x
 }
 function windup(x,y,u,size,pressed,seq){
  local(x,y,size,()=>{
   box(-34,-20,68,25,'#281932');box(-32,-18,64,21,'#86412e')
   box(-34,-22,68,4,'#e5a450')
   box(-29,-16,58,8,'#e6b866')
   label('II   I   III',0,-9,6,ink)
   for(let j=1;j<=3;j++){
    const down=pressed===j&&u<.21
    box(-23+(j-1)*17,-6+(down?2:0),12,down?4:6,seq.includes(String(j))?gold:paper)
   }
  })
 }
 function cassette(x,y,u,size,on,record=false){
  local(x,y,size,()=>{
   box(-27,-17,54,32,'#140f21');box(-26,-16,52,29,'#374055')
   box(-24,-14,48,20,'#ede1bc');box(-24,-14,48,5,'#c76038')
   box(-20,-8,40,13,ink)
   for(const a of [-12,12])reel(a,-1,6,on?u*3:0)
   for(let i=0;i<5;i++)box(-19+8*i,9,6,3,i===0&&record?'#ff3e1a':'#aaab9e')
  })
 }
 function photo(x,y,a=0){
  local(x,y,1,()=>{c.rotate(a);box(-12,-9,24,18,paper);box(-10,-7,20,12,'#654638')
   for(const v of [-5,3]){box(v-2,-5,5,5,'#cd9572');box(v-3,0,7,5,'#b67e50')}
  })
 }
 // Original paired poses from piazza.js. Clip the seated neighbour and redraw
 // the desk in front of the mayor so his hands meet the edge of the paper.
 function mayor(u,speaking,sign){
  const gesture=speaking&&u>.22&&u<2.32
  local(291,210,.43,()=>{
   c.translate(0,Math.sin(clock*2)*2)
   c.rotate(sign*.043)
   const sx=gesture?510:0
   c.beginPath()
   for(const [x,y] of [[48,16],[227,16],[253,114],[289,132],[294,160],[267,190],[265,264],[59,264],[62,146]])c.lineTo(x-171,y-225)
   c.closePath();c.clip()
   c.drawImage(cast,sx,554,300,270,-171,-225,300,270)
   if(gesture){
    const talk=Math.sin(clock*18)
    if(talk<0)box(21,-116,13,5,'#f1bc8a')
   }else if(clock%3.8<.12){
    box(-13,-148,10,4,'#efaf78');box(12,-148,10,4,'#efaf78')
   }
  })
 }
 function office(n,u){
  const signing=n===2?ease((u-.38)/1.4):0
  mayor(u,n===0||n===2&&u<.65,signing)
  clip(188,210,265,87,()=>set(0))

  const nx=493
  shade(nx,275,37)
  local(nx,275,1,()=>{
   c.scale(-1,1);c.rotate(n===1?.035*Math.sin(Math.min(1,u/2.5)*Math.PI):0)
   // Preserve the silhouette from the bridge. The light only catches the cane.
   c.filter='brightness(36%)';c.drawImage(notary,65,20,395,993,-32,-178+Math.sin(clock*2)*.8,71,178)
   c.filter='none'
  })
  const f=c.createRadialGradient(nx-4,106,3,nx-4,106,56)
  f.addColorStop(0,'#090f23f7');f.addColorStop(1,'#080e2000');box(nx-64,45,128,128,f)
  const px=308
  box(px-34,213,67,6,'#683a24');box(px-34,210,67,7,'#ffecb3')
  for(let i=0;i<3;i++)box(px-29,211+i*2,16,1,'#ba8157')
  if(n===2){
   const z=ease((u-.36)/.5),stroke=ease((u-.86)/1.2)
   const x=292+z*13+stroke*22,y=204+z*10+Math.sin(stroke*24)*1.5
   for(let i=0;i<stroke*22;i++)box(305+i,214+Math.sin(i*1.1),1,1,'#392c38')
   line(309,199,x-6,y-7,8,'#192944');line(309,199,x-6,y-7,5,'#395380')
   line(x-6,y-10,x-5,y-6,7,'#f6b079');line(x-13,y-17,x,y,2,ink);line(x-13,y-17,x-10,y-13,1,gold)
  }
  if(n===16){
   local(348,236,1.15,()=>{
    box(-80,-38,160,79,'#452235');box(-76,-35,152,70,paper)
    box(-2,-35,4,70,'#c4894d')
    for(let i=-25;i<33;i+=7)for(let k of [-69,7])box(k,i,62,1,'#bd946a')
    c.globalAlpha=1-ease((u-.5)/1.9);label('Montréal',38,2,10,ink);c.globalAlpha=1
   })
  }
 }
 function mum(x,y,pose,talk=false){
  const [left,right,anchor]=[[142,275,205],[472,664,566],[866,1028,941],[1254,1409,1325]][pose]
  const s=.466
  shade(x,y,25)
  local(x,y,1,()=>{
   c.rotate(Math.sin(clock*2)*.008)
   c.drawImage(mother,left,0,right-left,338,(left-anchor)*s,-332*s+.7*Math.sin(clock*2),s*(right-left),338*s)
   if(talk&&Math.sin(clock*18)>.15){
    const [dx,dy]=[[-10,-124],[-13,-122],[10,-112],[12,-127]][pose]
    box(dx,dy,3,1.5,'#7f372e')
   }
  })
 }
 // Registration follows the planted boot in each cel. The hand changes
 // height independently of the camera and of the pickup on the worktop.
 const anchors=[[97,239],[279,239],[448,237],[639,238],[69,499],[254,499],[469,499],[648,499]]
 function actionPose(i,x,y,tilt=0,dy=0,press=0){
  const [ax,ay]=anchors[i],left=i%4*192,top=i>3?256:0
  shade(x,y,30)
  local(x,y,.685,()=>{
   c.rotate(tilt)
   if(i!==3){
    c.drawImage(benActions,left*2,top*2,384,512,left-ax,top-ay+dy,192,256)
    return
   }
   // The cuff, wrist and pencil share a pivot with the cel's upper arm.
   local(left-ax,top-ay,.5,()=>{
    const cut=(sx,sy,w,h)=>c.drawImage(benActions,1152+sx,sy,w,h,sx,sy,w,h)
    cut(0,0,384,204);cut(0,204,234,308)
    c.translate(234,219)
    const bend=-1.10+press*.12
    c.rotate(bend);c.translate(-234,-219)
    cut(231,205,58,39)
    c.translate(286,233);c.rotate(-bend*.78)
    c.drawImage(benActions,1437,222,45,87,-1,-11,45,87)
   })
  })
 }
 function inset(t,stamp,draw){
  const k=ease(t/.32)
  if(k===0)return
  local(465,194+7*(1-k),k,()=>{
   box(-75,-61,150,122,'#0c0b1bc9');box(-74,-60,148,116,'#e1a354')
   box(-73,-59,146,114,'#142131')
   label(stamp,0,-41,8,gold);draw()
  })
 }
 function attic(n,u,seq,taps){
  const kick=Math.exp(-9*(clock-contact)),breathe=Math.sin(clock*2.7)*.003
  if(n<8)windup(301,201,clock-contact,.87,beat,seq)
  else cassette(302,191,clock,.94,n>8,n===15)
  if(n>=8&&n<12)photo(322,196,-.08)
  if(n===3)move(18,147,u,1.5,283)
  if(n===4)move(147,232,u,1,283)
  if(n===5)actionPose(0,231,283,breathe+.022*Math.sin(u*6)*Math.exp(-u))
  if(n===6){
   let j=u<.3?0:u<1.02?1:u<1.32?2:3
   actionPose(j,231,283,breathe+(j===3?.036*Math.sin(u*7)*Math.exp(1.32-u):0))
  }
  if(n===7||n===9)actionPose(3,231,283,breathe,0,n===7?kick:.45*Math.sin(10*u)*Math.exp(-u*.76))
  if(n===8)actionPose(u<.28?3:u<.62?2:1,231,283,breathe)
  if(n===10||n===11)move(231,231,0,1,283,1.62,1,n===10?5:4)
  if(n===11){
   inset(u,'L A T O   B',()=>{
    cassette(0,-1,clock,2.1,true)
    for(let i=0;i<3;i++)box(-22+i*17,37,10,5,i<taps?gold:'#67758a')
   })
  }
  if(n===7){
   inset(u,'I L   C A R I L L O N',()=>windup(0,13,clock-contact,1.88,beat,seq))
  }
  if(n>=12){
   
   // First sight of the mother in the doorway. Cut in close for the
   // exchange rather than moving a still body across the room.
   if(n===12){
    mum(553,270,1)
    if(u<.46)actionPose(4,231,283,.014*Math.sin(u*7))
    else if(u<.91)actionPose(5,231,283)
    else actionPose(6,231,283,breathe)
   }else{
    const received=n>13||u>=1.32
    mum(324,281,received?2:0,n===13&&received)
    if(!received)actionPose(u<.43?6:7,231+8*ease((u-.4)/.6),283,breathe)
    else move(231,231,0,1,283,1.62,1,n===15?7:5)
   }
  }
 }
 function kitchen(n,u){
  
  if(n===17)move(39,233,u,1.68,284,1.64,1,u>1.91&&u<3.12?7:5)
  if(n===18)actionPose(6,233,284,.003*Math.sin(clock*3))
  if(n===19){
   if(u<1.3)actionPose(u<.36?6:7,233,284,.004*Math.cos(u*4))
   else move(233,233,0,1,284,1.64,1,4)
  }
  if(n===20){
   if(u<.42)move(233,233,0,1,284,1.64,1,4)
   else if(u<1.1)actionPose(0,233,284)
   else actionPose(u<1.43?5:6,233,284)
  }
  mum(323,282,n===19?u<1.3?0:u<2.64?2:3:n===20?3:0,n===18)
  const glow=c.createLinearGradient(0,0,298,180)
  glow.addColorStop(0,'#ffd09233');glow.addColorStop(1,'#ffa54000')
  box(0,0,300,310,glow)
 }
 function cabin(u){
  clip(181,74,287,100,()=>{
   // Tile the landscape as a mirrored panorama, retaining a fixed window frame.
   for(const [top,h,speed] of [[74,100,18],[162,12,75]]){
    const offset=clock*speed%574
    for(let n=-2;n<=1;n++){
     c.save();c.translate(181+n*287+offset+(n%2?287:0),top);c.scale(n%2?-1:1,1)
     c.drawImage(sets,1075,472+top*1.29,360,h*1.29,0,0,287,h);c.restore()
    }
   }
   const pole=500-clock*190%580
   box(pole,74,5,100,'#2c2432');box(pole-11,93,26,4,'#48363a')
  })
  move(109,297,u,2.4,303,1.88,1,1)
  
 }
 return {ready,draw(n,room,u,seq,taps,dt,quiet){
  if(!cast)return
  clock+=dt
  if(prior!==n){prior=n;mark=0;contact=-10}
  if((seq.length+taps)!==mark){mark=seq.length+taps;beat=Number(seq.at(-1));contact=clock}
  c.save()
  const push=quiet?0:ease(u/3)
  // Blocking and shot size are keyed to the subject of each line.
  const shots=[
   [1.12,322,181],[1.41,397,181],[1.85,303,183],
   [1,320,180],[1,320,180],[1.35,262,183],[1.35,262,183],
   [1.24,335,185],[1.43,280,185],[1.43,280,185],[1.41,280,185],[1.23,329,185],
   [1,320,180],[1.46,289,179],[1.46,289,179],[1.48,290,181],[1.59,352,206],
   [1,320,180],[1.52,294,184],[1.58+.17*push,303+14*push,178],[1.37,290,179],[1,320,180]
  ]
  const [zoom,cx,cy]=shots[n]
  c.translate(320,180);c.scale(zoom,zoom);c.translate(-cx,-cy)
  set(room)
  if(room===0)office(n,u)
  if(room===1)attic(n,u,seq,taps)
  if(room===2)kitchen(n,u)
  if(room===3)cabin(u)
  if(!quiet&&room===1)for(let i=0;i<32;i++){
   c.globalAlpha=.23+.17*Math.sin(clock+i);box(90+(i*83+clock*4)%350,54+(i*37)%201+6*Math.sin(i+clock*.45),1,1,paper)
  }
  c.globalAlpha=1
  c.restore()
  if([0,3,16,17,21].includes(n)&&u<.36&&!quiet){
   c.globalAlpha=1-ease(u/.36);box(0,0,640,360,ink);c.globalAlpha=1
  }
 }}
}
