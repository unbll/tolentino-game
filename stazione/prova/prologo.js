// Prologue stage. All positions are in the same 640×360 virtual camera as the arrival.
function montaPrologo({c,box,actor,reel,img,label,shade,ink,paper,gold}){
 const sets=img('interni70.webp'),mother=img('mamma70.webp')
 const pair=img('troupe.webp'),notary=img('props64.webp')
 const ready=Promise.all([sets,mother,pair,notary,gesti,passi].map(im=>im.decode()))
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
  const q=clamp(u/duration),x=mix(x1,x2,q),walking=q<1&&x1!==x2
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
  const d=n===1?ease((u-.18)/.83):n>1?1:0
  const nx=n===0?526:n===1?526-d*35:491
  shade(nx,275,37)
  local(nx,275,1,()=>{
   c.scale(-1,1)
   // Preserve the silhouette from the bridge. The light only catches the cane.
   c.filter='brightness(26%)';c.drawImage(notary,65,20,395,993,-32,-178+Math.sin(clock*2)*.8,71,178)
   c.filter='none'
  })
  const f=c.createRadialGradient(nx-4,106,3,nx-4,106,56)
  f.addColorStop(0,'#090f23f7');f.addColorStop(1,'#080e2000');box(nx-64,45,128,128,f)
  const px=381-73*d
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
   local(348,242,.85,()=>{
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
   if(pose===1){
    const stride=Math.cos(clock*11)
    c.drawImage(mother,left,0,right-left,270,(left-anchor)*s,-332*s,s*(right-left),270*s)
    for(const dir of [-1,1]){
     const w=dir===1?98:94,offset=dir===1?94:0
     local((dir*22)*s,-62*s,s,()=>{
      c.rotate(dir*(.4-.4*stride))
      c.drawImage(mother,left+offset,270,w,68,left+offset-anchor-dir*22,0,w,68)
     })
    }
   }else c.drawImage(mother,left,0,right-left,338,(left-anchor)*s,-332*s+.7*Math.sin(clock*2),s*(right-left),338*s)
   if(talk&&Math.sin(clock*18)>.15){
    const [dx,dy]=[[-10,-124],[-13,-122],[10,-112],[12,-127]][pose]
    box(dx,dy,3,1.5,'#7f372e')
   }
  })
 }
 // Pose 7 from gesti.webp. Separate at the rolled cuff so the original
 // painted forearm can swing down to the player without adding another hand.
 function reach(x,y,angle,pencil){
  shade(x,y,29)
  local(x,y,.435,()=>{
   c.translate(-68,-363)
   c.drawImage(gesti,1146,361,118,363,0,0,118,363)
   c.translate(117,135);c.rotate(angle)
   c.drawImage(gesti,1262,441,90,73,-1,-55,90,73)
   if(pencil){
    line(48,-45,60,1,6,'#5b3324')
    line(48,-45,60,1,4,'#e7aa3d')
    line(60,0,62,7,3,'#301b20')
   }
  })
 }
 function attic(n,u,seq,taps){
  const using=[6,7,8,9,11,15].includes(n)
  if(n===3)move(18,147,u,1.5,283)
  else if(n===4)move(147,232,u,1,283)
  else if(!using)move(232,232,0,1,283,1.62,1,n===13?7:n===12&&u>1?1:4)
  if(n<8)windup(297,201,clock-contact,.87,beat,seq)
  else cassette(308,191,clock,1.04,n>8,n===15)
  if(n<=5)line(252,199,271,197,2,gold)
  if(using){
   const push=n===7||n===11?Math.exp(-10*(clock-contact)):Math.sin(Math.min(1,u)*Math.PI)
   const angle=n===6?.9-.74*ease(u/.85):n===9?.2+.3*Math.cos(9*u)*Math.exp(-u):.2+.33*push
   reach(232,283,angle,n===6||n===7||n===9)
  }
  if(n>=8&&n<12)photo(348,196,-.08)
  if(n===12||n===13||n===14||n===15){
   const q=n===12?clamp(u/1.76):1
   const x=553-161*q
   mum(x,276+(q<1?Math.sin(q*24)*1.5:0),q<1?1:n===13&&u>.68||n>=14?2:0,n===13)
   if(n===13&&u<.68)photo(mix(282,408,ease(u/.68)),157+6*Math.sin(u*4),-.14)
  }
  if(n===7||n===11||n===15){
   local(97,192,1,()=>{
    box(-69,-48,138,88,'#0c1729f5');box(-69,-48,138,2,gold)
    if(n===7)windup(0,14,clock-contact,1.81,beat,seq)
    else {cassette(0,-5,clock,1.9,true,n===15)
     if(n===11)for(let i=0;i<3;i++)box(-18+i*14,28,8,5,i<taps?gold:'#67758a')
    }
   })
  }
 }
 function kitchen(n,u){
  const q=ease((u-.28)/.85)
  move(n===17?60:205,205,u,1.65,284,1.64,1,n===19?u<.86?3:5:n===20?1:n===17&&u>1.8?7:5)
  mum(397,283,n===19?q<.65?0:u<2.25?2:3:n===20?3:0,n===18||n===19&&u>2.25)
  if(n===19&&q<.65)photo(257+205*q,151+8*q,-.08)
  if(n===20&&u<1.3){const f=ease(u/1.3);cassette(299-110*f,173+47*f,0,.52*(1-f),false)}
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
  if(u>=2.4)cassette(328,170+.65*Math.sin(clock*3),clock,.67,true)
 }
 return {ready,draw(n,room,u,seq,taps,dt,quiet){
  if(!cast)return
  clock+=dt
  if(prior!==n){prior=n;mark=0;contact=-10}
  if((seq.length+taps)!==mark){mark=seq.length+taps;beat=Number(seq.at(-1));contact=clock}
  set(room)
  if(room===0)office(n,u)
  if(room===1)attic(n,u,seq,taps)
  if(room===2)kitchen(n,u)
  if(room===3)cabin(u)
  if(!quiet&&room===1)for(let i=0;i<32;i++){
   c.globalAlpha=.23+.17*Math.sin(clock+i);box(90+(i*83+clock*4)%350,54+(i*37)%201+6*Math.sin(i+clock*.45),1,1,paper)
  }
  c.globalAlpha=1
 }}
}
