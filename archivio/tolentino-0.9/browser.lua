local b=require('js').global.bridge
local g={}
local function nop() end
love={graphics=g,math=math,mouse={getPosition=function()return px,py end},filesystem={getInfo=function()return #b:read()>0 end,write=function(_,z)return b:save(z)end,read=function()return b:read()end,lines=function()return STORY:gmatch('[^\r\n]+')end},window={getFullscreen=nop,setFullscreen=function()b:full()end},event={quit=function()b:full()end}}
love.audio={newSource=function(k)
 local pos=0
 return {stop=function() b:stop() end,setVolume=nop,seek=function(_,t)pos=t end,play=function()b:play(k,pos)end}
end}
g.getWidth=function()return 960 end g.getHeight=function()return 540 end
g.setScissor=nop g.setDefaultFilter=nop
for name in ('push pop scale rotate translate circle ellipse arc rectangle polygon line setLineWidth'):gmatch('%S+') do g[name]=function(...) b:shape(name,...) end end
g.newImage=function(k)
 local w,h=b:width(k),b:height(k)
 return {k=k,w=w,h=h,getDimensions=function()return w,h end,getWidth=function()return w end,getHeight=function()return h end}
end
g.newQuad=function(a,c,w,h)return {a,c,w,h}end
g.draw=function(img,q,x,y,r,sx,sy,dx,dy)
 if type(q)=='number' then b:img(img.k,0,0,img.w,img.h,q,x,r,sx,sy or 0,dx or 0)
 else b:img(img.k,q[1],q[2],q[3],q[4],x,y,sx,sy,dx or 0,dy or 0) end
end
g.setColor=function(r,g,t,a)if type(r)=='table' then r,g,t,a=table.unpack(r)end b:color(r,g,t,a or 1)end
local size
g.newFont=function(_,s)return s end
g.setFont=function(z)size=z end
g.printf=function(t,x,y,w,a)b:text(t,x,y,w,size,a or 'left')end
