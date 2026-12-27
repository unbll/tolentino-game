'use strict'
// Geometry in each backdrop's own drawing coordinates. Hit padding stays generous for touch.
const Luce=(()=>{
 let mouse=null,focus='',all=false
 const masks=new WeakMap()
 const vector={
 'Cartello':[880,302,332,85,9],
 'Sala d’attesa':'M1310 304L1358 286V758L1311 739Z',
 'Torna ai binari':'M76 245L324 337V688L76 828Z',
 'Uscita':'M1347 334L1597 246V824L1347 687Z',
 'Convalidatrice':[814,475,48,85,9],
 'Info point':'M885 677L884 591L913 453L959 444L1022 453L1116 452L1115 443L1162 443L1162 451L1231 449L1274 592V677Z M945 370H1200V416H945Z',
 'Treni':[489,367,245,135,6],'Autobus':'M373 402L455 396L463 507L381 513Z',
 'Sedili':'M440 611L458 556Q460 549 470 549H746Q757 549 758 561L769 619H738V676H715V620H493V676H470V620H440Z',
 'Televisore':[978,401,69,60,8],'Vetrina':[794,345,167,173,2],
 'Bar Gaia':[268,241,140,68,10],'Chinatown':'M762 247L998 263V331L762 318Z',
 'Bar dell’Angolo':[1751,327,82,80,2],'Vicolo':'M687 274H726V445L755 541H652L687 446Z',
 'Torre degli orologi':'M1648 0V436H1903V0',
 'Cartello dei lavori':'M73 474L231 469L234 556L76 561Z',
 'Panchina':[832,515,130,67,6],'Bacheca':[1387,389,143,190,7],
 'Fontana':'M579 353H590L591 374H622Q618 388 592 393V445H643Q640 460 600 466L616 523H549L566 466Q526 457 524 445H575V393Q548 390 546 374H578Z',
 'San Catervo':'M500 172L865 18L1232 172V189H1199V487H536V189H500Z',
 'Pozzo':'M790 450H1007V469L998 470V558Q899 575 801 558V469H790Z',
 'Campanella':'M423 630L430 624L439 632Q447 628 458 637L439 655Q427 645 433 640Z',
 'Botola':'M199 425L272 376L297 461L386 461L367 548H243Z',
 'Campana':'M525 164Q511 277 445 344Q464 386 562 382Q559 414 580 414Q600 413 598 382Q697 385 718 344Q651 277 636 164Q580 134 525 164Z',
 'Corda':'M812 155Q808 305 799 449Q773 479 806 498Q842 489 811 449L827 155Z',
 'Cannocchiale':'M901 493L980 466L990 484L918 516Z',
 'Registro':'M557 391Q587 380 623 393Q655 380 683 391L699 438Q650 429 623 440Q599 429 542 438Z',
 'Disegno tecnico':[1150,144,297,186,5],'Cassettiera':[813,181,292,286,3],
 'Banco degli attrezzi':[1137,352,374,108,5],
 'Scala inferiore':'M20 582V236Q87 122 163 236V566Z',
 'Scala superiore':'M1563 563V253Q1563 187 1641 113Q1715 184 1715 247V570Z'
 }
 const painted=new Set(),actors=new Set()
 let selected=null
 function track(e){mouse=e.pointerType==='mouse'?[e.clientX,e.clientY]:null}
 function clear(){mouse=null;focus='';$('#hover').textContent='';canvas.style.cursor=''}
 function frame(){
  painted.clear();actors.clear();selected=null
  const blocked=crossing||nextLine||!wheel.hidden||!$('#deck').hidden||!$('#opts').hidden||$('#pouch').classList.contains('open')||$('main').classList.contains('sky')||tower&&Tower.blocked()||$('#rack')?.open||$('#finder')?.open
  all=showTargets&&!blocked
  focus=''
  const tag=$('#hover')
  if(mouse&&!blocked&&!all){
   const r=canvas.getBoundingClientRect(),px=mouse[0]-r.left,py=mouse[1]-r.top
   const it=hit(px,py)
   if(it){
    selected=it;focus=it.n
    const [u,v,,h]=it.v
    let [a,b]=avenue?streetPoint(u,v-h):screenPoint(u/1672,(v-h)/941)
    if(tag.textContent!==focus)tag.textContent=focus
    if(b<tag.offsetHeight+12||a<0||a>canvas.clientWidth){a=px;b=py>55?py:py+tag.offsetHeight+32}
    place(tag,a,b-9)
   }
  }
  if(!focus&&tag.textContent)tag.textContent=''
  canvas.style.cursor=focus?'pointer':''
 }
 function lit(n){return all||focus===n}
 // Cache a thin rim from each sprite's alpha, including transparent hair and clothing.
 function actor(n,im,sx,sy,sw,sh,x,y,w,h){
  g.drawImage(im,sx,sy,sw,sh,x,y,w,h)
  if(!lit(n)&&!(n==='Promessamesi'&&lit('Gino')))return
  actors.add(n)
  if(n==='Promessamesi'&&piazza)actors.add('Gino')
  let cache=masks.get(im)
  if(!cache){cache=new Map();masks.set(im,cache)}
  const key=[sx,sy,sw,sh].join('/')
  let c=cache.get(key)
  if(!c){
   c=document.createElement('canvas');c.width=256;c.height=256
   const a=c.getContext('2d')
   a.drawImage(im,sx,sy,sw,sh,16,16,224,224)
   a.globalCompositeOperation='source-in';a.fillStyle='#fff9f0';a.fillRect(0,0,256,256)
   const mask=document.createElement('canvas');mask.width=mask.height=256
   const b=mask.getContext('2d')
   // Diffused ivory rim. Cut the silhouette back out, leaving its colours intact.
   b.shadowColor='#fffaf1';b.shadowBlur=15;b.drawImage(c,0,0)
   b.shadowBlur=6;b.drawImage(c,0,0)
   b.shadowBlur=0;b.globalCompositeOperation='destination-out';b.globalAlpha=.92;b.drawImage(c,0,0)
   c=mask;cache.set(key,c)
  }
  g.save()
  if(!all&&piazza&&n==='Promessamesi'){
   g.beginPath();g.rect(focus==='Gino'?x+w*.5:x-10,y-10,w*.5+10,h+20);g.clip()
  }
  g.globalAlpha=all?.84:.88
  g.drawImage(c,x-w/14,y-h/14,w*256/224,h*256/224)
  g.restore()
 }
 const geometry=new Map(),probe=document.createElement('canvas').getContext('2d')
 function fits(p,it){
  const [u,v,w,h]=it.v
  return [[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5]].some(([a,b])=>probe.isPointInPath(p,u+a*w,v+b*h))
 }
 function outline(it){
  if(it.outline!==undefined)return it.outline
  const n=it.n
  const key=cloister&&n==='Panchina'?'Panca del chiostro':n
  if(geometry.has(key))return fits(geometry.get(key),it)?geometry.get(key):null
  const shape=key==='Panca del chiostro'?[395,466,144,56,4]:vector[n]
  if(!shape)return null
  const p=typeof shape==='string'?new Path2D(shape):new Path2D()
  if(Array.isArray(shape))p.roundRect(...shape)
  geometry.set(key,p)
  return fits(p,it)?p:null
 }
 function edgeHit(x,y){
  if(tower&&Tower.stairs())return
  return items.find(it=>{
   const p=outline(it)
   return p&&probe.isPointInPath(p,x,y)
  })
 }
 function scenery(finalPass=false){
  if(!all&&!focus)return
  g.save();g.lineJoin='round'
  for(const it of items){
   const {n,v:[u,v,w,h]}=it
   if(painted.has(it)||actors.has(n)||(!all&&it!==selected&&!(tower&&Tower.stairs()&&n===focus)))continue
   if(avenue&&(u+w<scrollXbar||u-w>scrollXbar+vw))continue
   const shape=outline(it)
   if(!finalPass&&!shape&&n!=='Orologio'&&!(tower&&Tower.stairs()))continue
   painted.add(it)
   const p=shape||new Path2D()
   if(!shape){
    if(hall&&n==='Orologio')p.arc(u,v,47,0,2*pi)
    else if(tower&&Tower.stairs())p.roundRect(u-w,v-h,w*2,h*2,4)
    else{
     g.save();g.translate(u,v);g.scale(max(1,w),max(1,h))
     const r=g.createRadialGradient(0,0,0,0,0,1.3)
     r.addColorStop(0,'#fffaf182');r.addColorStop(.58,'#fff7ef4c');r.addColorStop(1,'#fff5e900')
     g.fillStyle=r;g.fillRect(-1.4,-1.4,2.8,2.8);g.restore();continue
    }
   }
   g.save()
   g.fillStyle=all?'#fff9ee18':'#fff9ee21';g.fill(p)
   const px=avenue?1.8:2.35
   g.shadowColor='#fff9ee';g.shadowBlur=12
   g.lineWidth=px*4;g.strokeStyle='#fffbf52b';g.stroke(p)
   g.shadowBlur=6;g.lineWidth=px*2;g.strokeStyle='#fffcf648';g.stroke(p)
   g.restore()
  }
  g.restore()
 }
 // Every scene, including ones with no custom art pass, shares this fallback.
 function finish(){
  if(!all&&!focus)return
  g.save()
  if(avenue)g.setTransform(canvas.width/vw,0,0,canvas.height/viewHeight,-scrollXbar*canvas.width/vw,-viewTop*canvas.height/viewHeight)
  else g.setTransform(canvas.width/1672,0,0,canvas.height/941,0,0)
  scenery(true)
  g.restore()
 }
 return {track,clear,frame,finish,actor,scenery,edgeHit,outline}
})()
