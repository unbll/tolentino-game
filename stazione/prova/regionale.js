// Orthographic car art projected onto the station's receding track.
// Canvas units are half the physical buffer resolution.
function regionale71(c,img){
 const atlas=img('regionale71.webp')
 const body=document.createElement('canvas'),g=body.getContext('2d')
 body.width=1672;body.height=405
 let last=-1
 function paint(open){
  const gap=Math.round(48*open)
  if(gap===last)return
  last=gap
  g.clearRect(0,0,1672,405)
  g.drawImage(atlas,0,0,1672,405,0,0,1672,405)
  if(!gap)return
  g.save();g.beginPath();g.rect(295,113,96,196);g.clip()
  const interior=g.createLinearGradient(295,0,391,0)
  ;['#100f18','#534438','#9e734a','#473d39','#0f1019'].forEach((col,i)=>interior.addColorStop(i/4,col))
  g.fillStyle=interior;g.fillRect(295,113,96,196)
  g.fillStyle='#ffdea2';g.fillRect(313,122,60,6)
  g.fillStyle='#28242e';g.fillRect(317,146,50,91)
  g.drawImage(atlas,454,134,59,80,321,150,42,81)
  for(const x of [302,379]){
   g.fillStyle='#241f22';g.fillRect(x-2,138,9,147)
   g.fillStyle='#c89135';g.fillRect(x,138,5,147)
   g.fillStyle='#ffe1a0';g.fillRect(x+1,138,2,147)
  }
  for(let i=0;i<3;i++){
   g.fillStyle='#2d2b2e';g.fillRect(295,273+i*13,96,13)
   g.fillStyle='#9f9e96';g.fillRect(295,273+i*13,96,4)
  }
  g.drawImage(atlas,295,113,48,196,295-gap,113,48,196)
  g.drawImage(atlas,343,113,48,196,343+gap,113,48,196)
  g.restore()
 }
 const vx=375,vy=225,offset=109,span=2.16,start=1-(343-33)*span/1610
 const screen=z=>z>0?vx-offset/z:-Infinity
 function wagon(z){
  const left=Math.max(0,Math.floor(screen(z)*2))
  const right=Math.ceil(screen(z+span)*2)
  if(right<=left)return
  // Inverse mapping in screen columns keeps the frame filled all the way
  // to x=0, including when the front has already passed behind the camera.
  for(let i=left;i<right;i++){
   const x=i*.5,k=(vx-x-.25)/offset
   const longitudinal=33+(1/k-z)*1610/span
   const source=longitudinal<237?56+(longitudinal-33)*236/204:longitudinal<449?292+(longitudinal-237)*102/212:394+(longitudinal-449)*1249/1194
   const dw=805/(span*offset*k*k)
   c.drawImage(body,Math.max(0,source-dw/2),0,Math.max(1,dw),405,x,vy-87*k,.5,198.45*k)
  }
 }
 function render(head,open){
  paint(open)
  const z=start+head
  if(screen(z+2*span)<=0)return
  c.save()
  c.beginPath();c.moveTo(0,0);c.lineTo(vx,0);c.lineTo(vx,225);c.lineTo(246,360);c.lineTo(0,360);c.closePath();c.clip()
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low'
  const far=screen(z+2*span)
  c.fillStyle='#120e1bd9'
  const near=Math.max(-260,screen(z))
  c.beginPath();c.moveTo(near-195,vy+(vx-near)*1.02);c.lineTo(far,vy+(vx-far)*.82);c.lineTo(far,vy+(vx-far)*.57);c.lineTo(near-195,vy+(vx-near)*.55);c.fill()
  wagon(z+span)
  wagon(z)
  if(screen(z)>-10){
   const k=1/z,edge=screen(z)
   c.fillStyle='#242737'
   c.fillRect(edge-23*k,vy-51*k,30*k,121*k)
   c.drawImage(atlas,619,411,434,519,edge-165*k,vy-84*k,184*k,196*k)
  }
  c.restore()
 }
 return {ready:atlas.decode(),render}
}
