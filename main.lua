local g=love.graphics
local names={'Stazione','Piazza della Libertà','Viale Benadduci','Maria de Pio IX','San Nicola','San Catervo','Castello della Rancia','Ponte del Diavolo','Lago delle Grazie'}
local files={'Stazione','Piazza','Viale','Maria','Chiostro','San_Catervo','Rancia','Ponte','Lago','Torre','San_Nicola'}
local rows,done,imgs,fonts,btn={},{},{},{},{}
local s,x,to,dir,time,elapsed,pass,nextpass=1,130,130,1,0,0,-10,4.5
local mode,id,pending,msg,sc,ox,oy,visits,ending='intro',nil,nil,'',1,0,0,0,0
local ink={.06,.07,.15,.96} local gold={1,.79,.39} local white={1,.96,.89} local mint={.46,.92,.84}
local P=require('piano')
local people=require('voci')
local panels=require('prologo')
local shown,cut,clock,dist,seen,who,reply,sub,extra=false,1,0,0,{},1,nil,0,nil
local PX,stamp=0,0
local warning=''
local function notice(line) warning=line stamp=time+2.7 end
local function limit(xx) return math.max(P.bounds[s][1],math.min(P.bounds[s][2],xx)) end
local audio,muted,replay
local function voice()
 if audio then audio:stop() audio=nil end
 if not muted and panels[cut] and love.audio then
 audio=love.audio.newSource('voce/'..cut..'.wav','static')
 audio:setVolume(.66) audio:seek(clock) audio:play()
 end
end
local function start()

 replay=false done={} seen={} ending=0 cut=1 clock=0 mode='comic' pending=nil visits=0 voice()
end

local function save()
 local str=s..' '..ending..' '
 for i=1,#rows do if done[i] then str=str..i..' ' end end
 for n in pairs(seen) do str=str..(100+n)..' ' end love.filesystem.write('nastro',str)
end
local function ready(i)
 for n in rows[i][5]:gmatch('%d+') do if not done[tonumber(n)] then return false end end
 return true
end
local function enter(n)
 if audio then audio:stop() audio=nil end
 stamp=0 s=n x= P.bounds[n][3] to=x dir=1 elapsed=0 nextpass=4.5 pass=-10 pending=nil mode='play' save()
end
local function image(path)
 if not imgs[path] then imgs[path]=g.newImage(path) end
 return imgs[path]
end
local function sprite(n,X,Y,h,d)
 local im=image('pg/'..n..'.png') local k=h/im:getHeight()
 g.setColor(1,1,1) g.draw(im,X,Y,0,k*(d or 1),k,im:getWidth()/2,im:getHeight())
end
local function panel(X,Y,w,h,c)
 g.setColor(.08,.034,.09) g.rectangle('fill',X-3,Y-3,w+6,h+7) g.setColor(c or {.16,.079,.13,.98}) g.rectangle('fill',X,Y,w,h) g.setColor(1,.79,.43,.65) g.rectangle('fill',X+1,Y,w-2,2)
end
local function txt(st,X,Y,w,size,c,align)
 if not fonts[size] then fonts[size]=g.newFont('font.ttf',size) end
 g.setFont(fonts[size]) g.setColor(c or white) g.printf(st,X,Y,w,align or 'left')
end
local function button(st,X,Y,w,h,fn,c)
 local a,b=love.mouse.getPosition() a=(a-ox)/sc b=(b-oy)/sc
 local hover=a>=X and a<X+w and b>=Y and b<Y+h
 panel(X,Y,w,h,hover and {.57,.22,.19,1} or ink)
 txt(st,X+4,Y+(h-18)/2,w-8,15,c or white,'center')
 btn[#btn+1]={X,Y,w,h,fn,st}
end
function love.load()
 g.setDefaultFilter('nearest','nearest')
 for i=1,8 do image(('pg/Tony_walk_%02d.png'):format(i)) end
 for l in love.filesystem.lines('storia.txt') do local r={} for p in l:gmatch('[^|]+') do r[#r+1]=p end rows[#rows+1]=r end
 if love.filesystem.getInfo('nastro') then local arr={} for v in love.filesystem.read('nastro'):gmatch('%d+') do arr[#arr+1]=tonumber(v) end s=arr[1] ending=arr[2] for i=3,#arr do if arr[i]>100 then seen[arr[i]-100]=true else done[arr[i]]=true end end end
end
local items={[6]={5,1,2},[9]={7,8,2},[11]={5,3,7}}
local picked={}
local function open(i)
 id=i msg='' picked={} mode=items[i] and 'bag' or 'ask'
 if i==0 then visits=visits+1 mode='lake'
 elseif i<0 then who=-i reply=nil mode='chat' sub=seen[who] and 1 or 0
 elseif i>100 then local right=to==P.bounds[s][2] enter(i-100) x=right and P.bounds[s][1] or P.bounds[s][2] to=x dir=right and 1 or -1 end
end
local function approach(i,X)
 pending=i
 if i==0 then to=P.bounds[9][2]
 elseif i>100 then to=limit(X)
 elseif i>0 then to=P.spots[i][3]
 else local sign=x<X and -1 or 1 if X+73*sign<P.bounds[s][1] or X+73*sign>P.bounds[s][2] then sign=-sign end to=limit(X+73*sign) end
end
local function choose(j)
 local r=rows[id]
 if tonumber(r[10])==j or r[10]=='0' then
 done[id]=true mode='result' msg=r[11]
 if id==15 then ending=j end save()
 else msg=r[14] end
end
local function finishPrologue()
 if audio then audio:stop() audio=nil end
 if replay then mode='intro' replay=false else enter(1) end
end
local function nextcut()
 clock=0 cut=cut+1
 if not panels[cut] then finishPrologue() else voice() end
end
function love.update(dt)
 time=time+dt
 if mode=='comic' then
 clock=clock+dt
 if clock>panels[cut][5] then nextcut() end
 return end
 if mode~='play' then return end
 elapsed=elapsed+dt
 if elapsed>=nextpass then pass=elapsed nextpass=elapsed+love.math.random(48,72) end
 if x~=to then
 dir=x<to and 1 or -1
 local delta=math.min(math.abs(to-x),dt*P.speed)
 dist=dist+delta
 if delta==math.abs(to-x) then x=to else x=x+dir*delta end
 end
 if x==to and pending then
 local i=pending pending=nil
 if i<100 then local target=i<0 and people[-i][3] or (i>0 and P.spots[i][1] or 520) dir=x<target and 1 or -1 end
 open(i)
 end
end

local function play() mode='play' end
local function bg(n)
 local im=image('luoghi/'..files[n]..'.jpg') g.setColor(1,1,1) g.draw(im,0,0,0,960/im:getWidth(),540/im:getHeight())
end
local function map()
 panel(60,40,840,460) txt('TOLENTINO   /   Scegli una tappa',90,62,685,22,gold)
 for i=1,9 do local n=i local X=90+(i-1)%3*263 local Y=108+math.floor((i-1)/3)*121
 local im=image('luoghi/'..files[i]..'.jpg') g.setColor(1,1,1) g.draw(im,X,Y,0,244/im:getWidth(),88/im:getHeight())
 local active=false for j,r in ipairs(rows) do if tonumber(r[1])==i and not done[j] and ready(j) then active=true end end
 button(names[i],X,Y+76,244,34,function() enter(n) end,active and gold or (i==s and mint or white))
 end
 button('Chiudi',767,55,104,38,play)
end
local function bag()
 local need=items[id]
 local count=0
 panel(52,147,856,343)
 txt(rows[id][4]..'   /   Borsa',79,172,615,23,gold)
 txt(({[6]='La scritta nella foto è al contrario. Scegli i due oggetti da accostare.',[9]='Mi servono qualcosa per isolare una pista e un suono riconoscibile su entrambe.',[11]='Devo rimandare un messaggio di luce alla torre. Che cosa riflette la luce?'})[id],79,218,785,17)
 for j,n in ipairs(need) do
 local v=n
 button((picked[v] and '• ' or '')..rows[v][12],70+274*(j-1),305,268,50,function()
 if v==need[3] or id==11 and v~=5 then msg='Tony   «Questo lo tengo per dopo».'
 else picked[v]=true msg='' if picked[need[1]] and (id==11 or picked[need[2]]) then mode='ask' end end
 end,picked[v] and mint or white)
 end
 txt(msg,80,386,786,17,gold) button('Esci',740,420,130,40,play)
end
local function talk()
 local r=rows[id]
 panel(44,163,872,359,{1,.933,.76}) txt(r[4],68,181,600,20,{.54,.1,.07})
 button('Esci',802,182,91,34,play)
 if mode=='result' then
 txt(msg,69,235,815,19,ink) txt('TACCUINO   /   '..r[12],69,373,815,17,{.12,.33,.31})
 button(id==15 and 'Epilogo' or 'Continua',630,448,250,48,function() mode=id==15 and 'end' or 'play' end)
 else
 txt(r[6],69,221,818,16,ink)
 txt(msg,69,307,795,15,{.57,.09,.08})
 for j=1,3 do local k=j button(r[6+j],65,353+48*(j-1),830,43,function() choose(k) end) end
 button('Indizio',682,182,109,34,function() msg=r[13] end,gold)
 end
end
local function drawpart(im,top,bot,y,endY)
 local w,h=im:getDimensions()
 local q=g.newQuad(0,h*top/540,w,h*(bot-top)/540,w,h)
 g.draw(im,q,0,y,0,960/w,(endY-y)*540/(h*(bot-top)))
end
local function anchor(n,X,Y,H)
 g.setColor(.08,.02,.08,.52) g.ellipse('fill',X,Y,28,5)
 sprite(n,X,Y,H)
end
local function scene()
 local im=image('luoghi/'..files[s]..'.jpg')
 g.setColor(1,1,1)
 -- Il viale ha il marciapiede a y=378: spostiamo la camera, non le mattonelle.
 if s==3 then
 drawpart(im,0,368,0,444)
 drawpart(im,368,540,444,616)
 anchor('Mariuccio',514,431,99)
 elseif s==2 then
 drawpart(im,0,483,0,414)
 drawpart(im,483,540,414,540)
 elseif s==7 or s==8 then
 -- Conserva una sola proiezione continua per il suolo, senza ripetizioni.
 local edge=s==7 and 446 or 457
 drawpart(im,0,edge,0,419)
 drawpart(im,edge,540,419,540)
 else bg(s) end
 if s==2 and not done[14] then anchor('Promessanesi_talk_14',337,446,147) end
 if s==8 then anchor('Lucifero_talk_10',290,445,153) anchor('Promessanesi_talk_15',686,445,143) end
 if s==1 then
 g.setColor(.12,.06,.12,.6) g.ellipse('fill',754,445,38,5)
 panel(723,407,62,36,{.51,.22,.11}) g.setColor(gold) g.rectangle('line',745,401,18,6)
 g.rectangle('fill',733,410,3,30) g.rectangle('fill',772,410,3,30) txt('N',746,415,22,14,gold)
 end
 local ix=math.floor(dist/P.stride*8)%8+1
 local X=math.floor(x+.5)
 g.setColor(.08,.02,.08,.48) g.ellipse('fill',X,P.y,29,5)
 local moving=x~=to
 local a=moving and ('Tony_walk_%02d'):format(ix) or 'Tony_talk_01'
 local k=P.h/image('pg/'..a..'.png'):getHeight()
 local pivot=moving and ({137,102,92,96,145,115,89,101})[ix] or 68
 g.setColor(1,1,1) g.draw(image('pg/'..a..'.png'),X,P.y,0,k*dir,k,pivot,image('pg/'..a..'.png'):getHeight())
 PX=-110+235*(elapsed-pass)
 if s==3 and elapsed-pass>=0 and elapsed-pass<5 then
 g.setColor(.04,0,.1,.56) g.ellipse('fill',PX,525,82,5)
 sprite('Pallorito',PX,526,160)
 end
 if s==9 then g.setColor(.04,.02,.13,math.max(0,(x-180)/575)) g.rectangle('fill',0,0,960,540) end
end
local function balloon(name,line)
 panel(46,45,868,136,{1,.933,.76})
 g.setColor(.11,.055,.12) g.polygon('fill',140,177,177,177,131,204)
 g.setColor(1,.933,.76) g.polygon('fill',147,173,174,173,136,197)
 txt(name,70,58,810,18,{.62,.12,.08})
 txt(line,70,86,810,17,{.12,.06,.11})
end
local function chat()
 local v=people[who]
 local greeting=require('saluti')[who]
 if who==13 and done[9] then greeting='Questa volta non tagliare il silenzio in fondo, Antò. È lì che cominciavi a rispondermi.' end
 balloon(v[1],reply or (sub==1 and v[9] or greeting))
 if who==1 and seen[7] then
 button('Ho trovato Silvio. Sta all’Angolo.',70,296,820,46,function()
 reply='Lo so. Se je levo la sedia poi come fa a capì che può tornà?' seen[20]=true save()
 end,gold)
 elseif who==7 and seen[20] then
 button('Gino lo sa. Ti tiene il posto lo stesso.',70,296,820,46,function()
 reply='Allora domani vado de là. Ma je dico che so’ passato per caso.' seen[21]=true save()
 end,gold)
 end
 if who==13 or who==14 then sprite(who==13 and 'Nello' or 'Nonna',480,344,154) end
 for i=1,2 do local n=3+2*i
 button(v[n],70,349+53*(i-1),820,46,function() reply=v[n+1] seen[who]=true save() end) end
 button('Ci vediamo!',622,467,268,42,play,gold)
end
local function cover()
 bg(8)
 g.setColor(0,0,.08,.42) g.rectangle('fill',0,0,960,540)
 for i=3,0,-1 do
 txt('TOLENTINO',i,101+i*2,960,73,i==0 and gold or ink,'center')
 txt('Diritto di replica',i,191+i*2,960,34,i==0 and white or ink,'center') end
 sprite('Tony_talk_02',165,483,220) sprite('Lucifero_talk_11',795,483,227)
 button('Nuova partita',339,292,282,50,start,gold)
 if done[1] then button('Continua',339,350,282,50,function() enter(s) if done[15] then mode='end' end end) end
 button('Rivedi intro',339,408,282,43,function() replay=true cut=1 clock=0 mode='comic' voice() end,gold)
 button('Esci',339,460,282,38,love.event.quit)
 txt('Una storia di fantasia  •  In ricordo di Pallorito',120,509,720,14,white,'center')
end
local lips=require('labbra')
local cast={PROMESSANESI={'Promessanesi',13},LUCIFERO={'Lucifero',9},TONY={'Tony',1}}
local function pose(role,kind,n)
 local v=cast[role]
 return ('%s_%s_%02d'):format(v[1],kind,v[2]+n-1)
end
local function actor(role,u,y,h,face,n)
 local a=pose(role,'talk',n)
 local im=image('pg/'..a..'.png')
 local pivot=({TONY={68,69,86,66},PROMESSANESI={103,103,110,111},LUCIFERO={62,97,163,66}})[role][n]
 local k=h/im:getHeight()
 g.setColor(.055,.014,.08,.56) g.ellipse('fill',u,y,h*.26,8)
 g.setColor(1,1,1) g.draw(im,u,y,0,k*face,k,pivot,im:getHeight())
end
local function record(x,y,r,T)
 g.setColor(.1,.05,.06) g.circle('fill',x,y,r+3)
 g.setColor(.85,.69,.52) g.circle('fill',x,y,r)
 for i=1,3 do local a=i*2.094+T*4
 g.setColor(.25,.105,.1) g.circle('fill',x+math.cos(a)*r*.57,y+math.sin(a)*r*.57,r*.26) end
end
local function comic()
 local r=panels[cut]
 local role=r[3] local mouth=1
 for _,b in ipairs(lips[cut]) do if clock>=b[1] and clock<b[2] then mouth=b[3] break end end
 local T=clock for i=1,cut-1 do T=T+panels[i][5] end
 local left=role=='PROMESSANESI' or role=='NELLO' or role=='TONY'
 local progress=clock/r[5]
 local gesture=progress<.07 and 1 or progress<.26 and 2 or progress<.55 and 3 or progress<.74 and 2 or progress<.93 and 4 or 1
 local function focus(name,xx,yy,height,sign)
 local p=role==name and mouth or 1
 if role==name and mouth==3 and (cut==3 or cut==7 or cut==15) then p=4 end
 sprite( pose(name,'faces',p),xx,yy,height,sign or 1)
 end
 if r[1]==0 then
 bg(8)
 for j=1,24 do g.setColor(1,.75,.32,.5+.36*math.sin(3*T+j)) g.rectangle('fill',(j*43+T*8)%950,60+(j*53)%312+8*math.sin(j+T),2,2) end
 actor('PROMESSANESI',282,452,235,1,left and gesture or (clock<.48 and 3 or 1))
 actor('LUCIFERO',680,452,252,1,not left and gesture or ((T%3)<.5 and 4 or 1))
 elseif r[1]==1 then
 bg(8)
 g.setColor(.07,.015,.1,.51) g.rectangle('fill',0,0,960,540)
 focus('PROMESSANESI',154,508,268,1)
 focus('LUCIFERO',794,509,276,1)
 panel(354,288,252,142,{.52,.23,.12})
 panel(368,301,224,45,{.96,.79,.51})
 txt('TOLENTINO   /   LATO A',371,315,218,14,ink,'center')
 record(408,388,27,math.min(T,15)) record(551,388,27,math.min(T,15))
 local snip=cut==5 and math.max(0,1-(clock-3.63)*2.5) or 0
 local gap=cut==5 and 0 or math.min(47,clock*180+((cut>6) and 47 or 0))
 g.setLineWidth(6) g.setColor(.098,.054,.04)
 g.line(408,362,396,270,480-gap,243+gap) g.line(551,362,563,270,480+gap,243+gap)
 if cut<=6 then
 g.push() g.translate(480,240-(cut==6 and clock*185 or 0))
 for _,sign in ipairs({1,-1}) do
 g.push() g.rotate(math.pi+sign*(.06+.45*snip)) g.setColor(.95,.87,.7) g.line(0,-29,0,50)
 g.setColor(.78,.15,.13) g.circle('line',0,-43,12) g.pop() end
 g.pop() end
 g.setLineWidth(1)
 elseif r[1]==2 then
 bg(2)
 g.setColor(.48,.16,.025,.26) g.rectangle('fill',0,0,960,540)
 local a=left and (mouth-1) or (clock<.5 and 3 or 0)
 local b=not left and (mouth+3) or (T%3<.2 and 7 or 4)
 sprite('Ricordo'..a,268,486,289)
 sprite('Ricordo'..b,689,486,285)
 panel(-6,474,980,75,{.38,.14,.054})
 g.setColor(.96,.62,.27) g.rectangle('fill',0,475,960,6)
 else
 bg(1)
 if cut==13 and clock<2.1 then
 local X=886-clock*137
 g.setColor(.04,0,.03,.5) g.ellipse('fill',X,458,34,6)
 sprite(('Tony_walk_%02d'):format(math.floor(clock*8)%8+1),X,458,120,-1)
 else actor('TONY',602,458,120,1,cut==13 and 4 or gesture) end
 if cut==13 then
 for i=0,2 do local t=(clock*1.6+i/3)%1
 g.setColor(1,.87,.39,1-t) g.setLineWidth(3)
 g.arc('line','open',713,249,21+60*t,1.05,2.1) end
 g.setLineWidth(1) end
 end
 local spoken=cast[role] and r[1]~=1
 local bx=spoken and left and 184 or 46
 local bw=spoken and 730 or 868
 panel(bx,40,bw,118,{1,.94,.77})
 local tail=left and bx+115 or bx+bw-115
 g.setColor(ink) g.polygon('fill',tail-22,158,tail+22,158,tail,184)
 g.setColor(1,.94,.77) g.polygon('fill',tail-19,155,tail+19,155,tail,179)
 txt(role,bx+19,52,bw-38,17,{.58,.08,.06})
 txt(r[4],bx+19,82,bw-38,19,ink)
 if spoken then
 local xx=left and 103 or 857
 panel(xx-67,29,134,139)
 focus(role,xx,166,131,1)
 end
 button('Salta intro',20,487,155,39,finishPrologue)
 button('Avanti',796,487,145,39,nextcut,gold)
 panel(183,487,604,39)
 txt(r[2],193,497,584,15,gold,'center')
 g.setColor(gold) g.rectangle('fill',183,523,604*(cut-1+progress)/#panels,3)
end

local function hot(i,X,Y,w,h,name)
 local a,b=love.mouse.getPosition() a=(a-ox)/sc b=(b-oy)/sc
 local hover=math.abs(a-X)<w/2 and b>=Y-10 and b<Y+h
 local L=math.min(800,math.max(10,X-77))
 local fn=function() approach(i,X) end
 btn[#btn+1]={X-w/2,Y-10,w,h+10,fn,name}
 if hover or shown then
 local W=math.max(120,#name*9+20)
 local bx=math.max(4,math.min(956-W,X-W/2))
 if shown and i<0 and s==3 and i~=-4 then bx=X-27 W=54 end
 panel(bx,Y-35,W,33)
 txt(name,bx,Y-28,W,W<60 and 11 or 14,gold,'center')
 btn[#btn+1]={bx,Y-35,W,33,fn,name}
 else
 g.setColor(ink) g.circle('fill',X,Y,11) g.setColor(i>0 and gold or mint) g.circle('fill',X,Y,6)
 end
end
local function hud()
 panel(14,12,271,39) txt(names[s],26,21,250,16,gold)
 button('?',624,12,48,40,function() shown=not shown end)
 button('Taccuino',684,12,135,40,function() mode='notes' end)
 if done[1] then button('Mappa',830,12,114,40,function() mode='map' end,gold) end
 if s==3 and PX>0 and PX<960 then
 table.insert(btn,1,{PX-84,367,168,158,function() pending=nil to=x open(-19) end,'Pallorito'})
 end
 for i,r in ipairs(rows) do if tonumber(r[1])==s and not done[i] and ready(i) then local p=P.spots[i] hot(i,p[1],p[2],86,73,r[4]) end end
 for j,v in ipairs(people) do
 if s==v[2] and j~=19 and not(j==10 and done[14]) and not(j==13 and not done[1]) then
 local ny=s==3 and 326 or v[4]
 if j==16 then ny=239 end
 if j==13 then ny=325 end
 hot(-j,v[3],ny,(s==3 and 51 or 67),84,v[1])
 end end
 if s==3 then button('Deviazione al lago',366,488,218,38,function() approach(109,960) end) end
 if s==9 then hot(0,510,232,115,157,'Oltre il cartello') end
 for _,d in ipairs(s==1 and {1} or {-1,1}) do local t=P.exit(s,d)
 if s==9 and d==1 then t=9 end
 local caption=t==s and 'Rovi' or names[t]
 local w=math.max(76,#caption*9+16)
 button(caption,d<0 and 11 or 949-w,488,w,38,function() if s==1 and not done[1] then approach(1,754) elseif t==9 and s==9 then approach(0,510) else approach(100+t,d*960) end end,gold)
 end
 if s==1 and time<stamp then panel(19,487,681,37) txt(warning,26,496,667,15,white,'center') elseif elapsed<3 and not done[1] then panel(190,487,580,35) txt('Oro per le piste, verde per parlare. Premi ? per i nomi.',191,495,578,14,white,'center') end
end

function love.draw()
 sc=math.min(g.getWidth()/960,g.getHeight()/540) ox=(g.getWidth()-960*sc)/2 oy=(g.getHeight()-540*sc)/2
 g.push() g.translate(ox,oy) g.scale(sc,sc) g.setScissor(ox,oy,960*sc,540*sc) btn={}
 if mode=='intro' then cover() elseif mode=='comic' then comic() elseif mode=='end' then
 bg(mode=='intro' and 8 or 3) panel(52,70,856,400)
 txt('TOLENTINO    /    UNA CITTÀ PERFETTA',84,104,755,16,mint)
 txt(mode=='intro' and 'Diritto di replica' or 'Lato B',83,139,785,38,gold)
 txt(mode=='intro' and 'PROMESSANESI   «Voglio vincere le elezioni. Voglio una città dove nessuno abbia più niente da ridire».\nLUCIFERO   «Per le buche senta la Provincia. Per le voci facciamo subito».\n\nTony torna dall’estero con una cassetta di nonno Nello. Il primo a dargli il benvenuto è il nonno. Dall’altoparlante della stazione.' or ({'Sul nastro una sedia gratta il marciapiede. Qualcuno fa posto a Tony.','«Lo prendi adesso o aspetti che diventa freddo?» In fondo si sente Nello ridere.','«Come si torna?» Sei persone cominciano a spiegargli sei strade diverse.'})[ending]..'\n\nDomenica si vota davvero. Il risultato, per una volta, non è ancora scritto.\n\nIn ricordo di Pallorito.',85,205,770,18)
 button('Nuova partita',80,402,235,43,start,gold)
 button('Titolo',330,402,195,43,function() mode='intro' end)
 button('Esci',737,402,136,43,love.event.quit)
 else
 scene()
 if mode=='play' then
 hud() elseif mode=='chat' then chat() elseif mode=='bag' then bag() elseif mode=='map' then map()
 elseif mode=='notes' then
 panel(51,46,858,449) txt('Il nastro di Tony',79,70,605,24,gold)
 local j=0 local tips={}
 for i,r in ipairs(rows) do if done[i] then txt('• '..r[12],80+(j%2)*404,123+math.floor(j/2)*32,398,16) j=j+1 elseif ready(i) then tips[#tips+1]=names[tonumber(r[1])]..' / '..r[4] end end
 if seen[21] then txt('Silvio torna al Gaia domani. Per caso.',80,354,789,15,gold) end
 txt('Da seguire    '..table.concat(tips,'     •     '),78,389,791,16,mint)
 button('Chiudi',758,64,122,40,play)
 elseif mode=='lake' then
 panel(100,343,760,148) txt(({'Che posto inutile. Anche il sentiero se n’è andato.','È inutile. I rovi però hanno ottenuto la residenza.','Posto inutile. E io che ci torno.'})[(visits-1)%3+1],119,366,720,19,gold)
 button('Torno indietro',570,429,264,44,function() play() to=160 end)
 else
 if id==10 then bg(10) local im=image('luoghi/Rancia.jpg') g.setColor(1,1,1) g.draw(im,55,19,0,227/im:getWidth(),137/im:getHeight()) end
 if id==8 and mode=='result' then bg(11) end
 local portrait=({[1]='Nello',[2]='Promessanesi_talk_14',[4]='Gaia',[5]='Mariuccio',[6]='Angolo',[7]='Maria',[8]='Fra_Mario',[9]='Nello',[11]='Lucifero_talk_10',[13]='Promessanesi_talk_15',[14]='Lucifero_talk_11',[15]='Nonna'})[id]
 if portrait then sprite(portrait,480,171,157) end
 talk()
 end end
 g.setScissor() g.pop()
end
function love.mousepressed(a,b,k)
 if not sc then return end
 if k==2 then love.keypressed('escape') return end
 a=(a-ox)/sc b=(b-oy)/sc
 for _,v in ipairs(btn) do if a>=v[1] and a<=v[1]+v[3] and b>=v[2] and b<=v[2]+v[4] then v[5]() return end end
 if mode=='play' and b>65 then pending=nil if s==1 and a<595 then
 to=595
 notice('Ho fatto seimila chilometri per arrivare. Mica riparto subito.')
 elseif s==1 and a>901 then
 if done[1] then approach(102,960) else approach(1,754) end
 elseif s==9 and a>=503 then approach(0,480) else to=limit(a) end end
end
function love.keypressed(k)
 if k=='m' and mode=='comic' then muted=not muted voice() end
 if k=='space' and mode=='comic' then nextcut() elseif k=='f11' then love.window.setFullscreen(not love.window.getFullscreen())
 elseif k=='escape' then if mode=='lake' then play() to=160 elseif mode=='comic' then finishPrologue() elseif mode=='play' or mode=='end' then mode='intro' elseif mode~='intro' then if done[15] then mode='end' else play() end end end
end
