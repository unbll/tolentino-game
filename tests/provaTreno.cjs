// Run from the repository root with the same server and browser as apertura.cjs.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const base=process.env.GAME_URL||'http://127.0.0.1:8000/stazione/prova/'
;(async()=>{
 const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})
 try{
  const p=await b.newPage({viewport:{width:960,height:540}})
  await p.goto(base+'?modo=storia&prologo=1')
  const rows=await p.evaluate(async()=>{
   const canvas=document.createElement('canvas')
   canvas.width=1280;canvas.height=720
   const c=canvas.getContext('2d');c.scale(2,2)
   const train=regionale71(c,path=>{const im=new Image;im.src=path;return im})
   await train.ready
   // While the cab is small, no shadow should extend onto the opposite platform.
   for(const t of [.1,1,1.8,2.4,2.8]){
    const head=13*Math.pow(1-t/4.4,2.4)
    c.clearRect(0,0,640,360)
    train.render(head,0)
    const z=1-310*2.16/1610+head
    const limit=Math.floor(2*(375-280/z))
    const strip=c.getImageData(0,0,limit,720).data
    for(let i=3;i<strip.length;i+=4)if(strip[i]>10)throw Error('Shadow ahead of train at '+t)
    if(c.getImageData(Math.floor(2*(375-190/z)),450,1,1).data[3]<=200)throw Error('Missing cab')
   }
   return [4,11.9,12.4,13.4,14,14.7,15.2,15.8,15.88,15.91,16.05].map(t=>{
    c.clearRect(0,0,640,360)
    train.render(-.166*Math.max(0,t-10.65)**2,0)
    const data=c.getImageData(0,400,1280,1).data
    let l=-1,r=-1
    for(let i=0;i<1280;i++)if(data[i*4+3]>100){if(l<0)l=i;r=i}
    return [t,l,r]
   })
  })
  console.log(rows)
  assert(rows.slice(1,-1).every(([,l])=>l===0),'Visible gap at left')
  assert(rows.at(-2)[2]<rows.at(-3)[2]&&rows.at(-3)[2]<rows.at(-4)[2])
  assert.equal(rows.at(-1)[2],-1)
 }finally{await b.close()}
})()
