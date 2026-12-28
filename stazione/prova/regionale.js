// Orthographic car art projected onto the station's receding track.
// Canvas units are half the physical buffer resolution.
function regionale71(c,img){
 const atlas=img('regionale71.webp')
 const body=document.createElement('canvas'),g=body.getContext('2d')
 body.width=1672;body.height=405
 // Keep all light passes inside the original silhouettes.
 const nose=document.createElement('canvas')
 nose.width=434;nose.height=519
 function tint(ctx,x,y,w,h,gradient,stops){
  for(const [p,color] of stops)gradient.addColorStop(p,color)
  ctx.fillStyle=gradient;ctx.fillRect(x,y,w,h)
 }
 function cab(){
  const n=nose.getContext('2d')
  n.drawImage(atlas,619,411,434,519,0,0,434,519)
  n.globalCompositeOperation='source-atop'
  // Warm frontal sun, narrow rounded shoulder turning into cool shade.
  tint(n,0,0,434,519,n.createLinearGradient(0,0,434,0),[
   [0,'#592d1838'],[.11,'#ffcb6740'],[.28,'#ffe2a820'],[.67,'#fff0c20b'],
   [.87,'#58383420'],[.94,'#26314369'],[.982,'#111f35b0'],[1,'#ffdb9750']])
  tint(n,0,0,434,519,n.createLinearGradient(0,0,0,519),[
   [0,'#a5cdff10'],[.135,'#fff1c132'],[.194,'#26374a47'],[.20,'#fff9c64d'],
   [.215,'#5130232a'],[.45,'#42211c00'],[.51,'#fff4bf25'],[.72,'#381f1910'],[1,'#10132396']])
 }
 let last=-1
 function paint(open){
  const gap=Math.round(48*open)
  if(gap===last)return
  last=gap
  g.clearRect(0,0,1672,405)
  g.drawImage(atlas,0,0,1672,405,0,0,1672,405)
  g.save();g.globalCompositeOperation='source-atop'
  tint(g,0,0,1672,405,g.createLinearGradient(0,0,0,405),[
   [0,'#14223432'],[.125,'#c4ddff24'],[.159,'#fff5ce60'],[.245,'#1c2a4370'],
   [.258,'#ffebb333'],[.27,'#0e1c32a4'],[.33,'#19325556'],[.52,'#1c335145'],
   [.59,'#51617c28'],[.63,'#182d4455'],[.756,'#0c193275'],[.782,'#12162d93'],[1,'#16142344']])
  g.restore()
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
  // Light falls off sharply beyond the door jamb and under the lintel.
  tint(g,295,113,96,196,g.createLinearGradient(295,0,391,0),[
   [0,'#15132624'],[.5-open*.48,'#150f1a94'],[.5,'#ffae4410'],[.5+open*.48,'#1e172670'],[1,'#10183228']])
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
  // The footprint narrows with distance, just like the axle width.
  // Stop at the near axle, never ahead of the cab.
  const near=1/Math.max(.7,z),far=1/(z+2*span)
  c.beginPath()
  for(const [k,d,h] of [[near,267,104],[far,267,104],[far,112,97],[near,112,97]])
   c.lineTo(vx-d*k,vy+h*k)
  c.closePath()
  c.fillStyle='#32243b61';c.fill()
  wagon(z+span)
  wagon(z)
  if(screen(z)>-10){
   const k=1/z,edge=screen(z)
   c.fillStyle='#242737'
   c.fillRect(edge-23*k,vy-51*k,30*k,121*k)
   c.drawImage(nose,edge-165*k,vy-84*k,184*k,196*k)
   // Lamp bloom follows the optical centres, not the camera.
   c.save();c.translate(edge-165*k,vy-84*k);c.scale(k,k)
   c.globalCompositeOperation='screen'
   for(const x of [38.5,145.5]){
    tint(c,x-21,94,42,42,c.createRadialGradient(x,115,1,x,115,21),
     [[0,'#ffefab90'],[.37,'#ffb74550'],[1,'#ff982100']])
   }
   // A narrow sky reflection crosses the two recessed panes in perspective.
   c.beginPath()
   for(const x of [22,99])c.roundRect(x,45,63,41,3)
   c.clip()
   const glint=44+83*Math.min(k,1.7)
   tint(c,20,45,145,41,c.createLinearGradient(glint,45,glint+31,65),
    [[0,'#def4ff00'],[.32,'#dfedff26'],[.34,'#c7e4ff09'],[.45,'#c7e4ff09'],[.46,'#fffae621'],[1,'#fffae600']])
   c.restore()
  }
  c.restore()
 }
 return {ready:atlas.decode().then(cab),render}
}
