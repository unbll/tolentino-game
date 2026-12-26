const c=document.querySelector('canvas'),ctx=c.getContext('2d'),files={},panel=document.querySelector('#load'),stageEl=document.querySelector('main')
let mx=-1,my=-1,ac,frame,down,key
const error=e=>{panel.style.display='grid';panel.textContent='Errore di caricamento. Ricarica la pagina.';console.error(String(e),e)}
window.bridge={
 width:k=>files[k].width,height:k=>files[k].height,
 img(k,a,b,w,h,x,y,sx,sy,dx,dy){ctx.save();ctx.translate(x,y);ctx.scale(sx,sy);ctx.drawImage(files[k],a*files[k].naturalWidth/files[k].width,b*files[k].naturalHeight/files[k].height,w*files[k].naturalWidth/files[k].width,h*files[k].naturalHeight/files[k].height,-dx,-dy,w,h);ctx.restore()},
 color(r,g,b,a){ctx.strokeStyle=ctx.fillStyle='rgba('+[Math.round(r*255),Math.round(g*255),Math.round(b*255),a].join(',')+')'},
 rect:(...a)=>ctx.fillRect(...a),ellipse(x,y,w,h){ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,7);ctx.fill()},
 text(str,x,y,w,z,align){ctx.font=z+'px tol';ctx.textBaseline='top';ctx.textAlign=align;let line='';for(const word of str.split(' ')){let next=line?line+' '+word:word;if(line&&ctx.measureText(next).width>w){ctx.fillText(line,align==='center'?x+w/2:x,y);y+=z*1.15;line=word}else line=next}ctx.fillText(line,align==='center'?x+w/2:x,y)},
 save(z){try{if(!testing)localStorage.setItem('Tolentino083',z);return true}catch{return false}},read(){try{return localStorage.getItem('Tolentino083')||''}catch{return ''}},
 full(){if(document.fullscreenElement)document.exitFullscreen();else if(stageEl.requestFullscreen)stageEl.requestFullscreen().catch(()=>stageEl.classList.toggle('big'));else stageEl.classList.toggle('big')},
 tone(f){if(!ac)return;let o=ac.createOscillator(),v=ac.createGain();o.connect(v);v.connect(ac.destination);o.frequency.value=f;v.gain.value=.065;v.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+(f<100?.09:.84));o.start();o.stop(ac.currentTime+.85)},
 download(){bridge.full()}
}
function mouse(e){let r=c.getBoundingClientRect();mx=(e.clientX-r.left)*960/r.width;my=(e.clientY-r.top)*540/r.height}
c.onpointermove=mouse;c.oncontextmenu=e=>e.preventDefault()
c.onpointerdown=e=>{if(!down)return;e.preventDefault();mouse(e);if(!ac&&window.AudioContext)ac=new AudioContext();ac?.resume();down(mx,my,e.button===2?2:1)}
document.querySelector('#back').onclick=()=>down?.(0,0,2)
onkeydown=e=>{if(key&&['Escape',' ','F11','m','M'].includes(e.key)){e.preventDefault();if(e.key==='Escape'&&stageEl.classList.contains('big'))stageEl.classList.remove('big');else key(e.key===' '?'space':e.key.toLowerCase())}}
let testing=false,source
const sound={}
Object.assign(bridge,{
 reset(){location.reload()},
 stop(){if(source){source.stop();source=null}},
 play(k,t){if(!ac||!sound[k])return;this.stop();source=ac.createBufferSource();source.buffer=sound[k];let gain=ac.createGain();gain.gain.value=.66;source.connect(gain);gain.connect(ac.destination);source.start(0,t)},
 shape(name,...args){
 let p=ctx
 if(name=='push')return p.save()
 if(name=='pop')return p.restore()
 if(['translate','scale','rotate'].includes(name))return p[name](...args)
 if(name=='setLineWidth'){p.lineWidth=args[0];return}
 p.beginPath()
 let fill=args[0]=='fill'
 if(name!='line')args.shift()
 let [x,y,a,b]=args
 if(name=='rectangle')p.rect(x,y,a,b)
 if(name=='ellipse')p.ellipse(x,y,a,b,0,0,7)
 if(name=='circle')p.arc(x,y,a,0,7)
 if(name=='arc')p.arc(...args.slice(1))
 if(name=='line'||name=='polygon'){p.moveTo(x,y);for(let i=2;i<args.length;i+=2)p.lineTo(args[i],args[i+1])}
 fill?p.fill():p.stroke()
 }
})
document.querySelector('#wide').onclick=()=>bridge.full()
document.querySelector('#test').onclick=()=>{if(key){testing=true;key('test')}}
async function init(){
 const read=async n=>{let r=await fetch(n,{cache:'no-cache'});if(!r.ok)throw Error(n);return r.text()}
 const mods=['piano','prologo','saluti','voci','labbra']
 const [lua,game,debug,story,media,sizes,...libs]=await Promise.all(['browser.lua','main.lua','debug.lua','storia.txt','media.json','sizes.txt',...mods.map(m=>m+'.lua')].map(read))
 const dims=Object.fromEntries(sizes.trim().split('\n').map(l=>{let [k,w,h]=l.split(' ');return ['pg/'+k,[+w,+h]]}))
 const data='local STORY=[==['+story+']==]\n'+lua+'\n'+mods.map((k,i)=>'package.preload.'+k+'=function()\n'+libs[i]+'\nend\n').join('')+game.replaceAll("button('Esci',339","button('Schermo intero',339").replaceAll("button('Esci',737","button('Schermo intero',737")+'\n'+debug
 let paths=JSON.parse(media),count=0
 if(window.AudioContext)ac=new AudioContext()
 await Promise.all([document.fonts.load('20px tol'),...paths.map(async url=>{
 let k=url.slice(0,url.lastIndexOf('.'))
 if(url.endsWith('.mp3')){if(ac)try{sound[k]=await ac.decodeAudioData(await (await fetch(url)).arrayBuffer())}catch(e){console.warn(e)}}
 else{let im=files[k]=new Image();im.src=url;await im.decode();if(dims[k])[im.width,im.height]=dims[k]}
 document.querySelector('#status').textContent=Math.round(100*++count/paths.length)+'%'
 })])
 ctx.imageSmoothingEnabled=false
 fengari.load(data)()
 frame=fengari.load('local _,a,b,c=...; px=a;py=b;love.update(c);love.draw()')
 down=fengari.load('local _,a,b,c=...;love.mousepressed(a,b,c)')
 key=fengari.load('local _,k=...;love.keypressed(k)')
 let last=0
 function run(t){try{if(t-last>=30){frame(mx,my,Math.min(.1,(t-last)/1000));last=t}requestAnimationFrame(run)}catch(e){error(e)}}
 frame(-1,-1,0);panel.style.display='none';requestAnimationFrame(run)}
init().catch(error)
