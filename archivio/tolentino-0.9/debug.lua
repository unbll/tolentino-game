local original=love.draw
local debugMenu,ground=false,false
local function toggle() debugMenu=not debugMenu end
local function jump(i)
 done={} ending=0 seen={}
 for j=1,i-1 do done[j]=true end
 debugMenu=false enter(tonumber(rows[i][1]))
end
local function debugdraw()
 btn={}
 panel(38,42,884,468)
 txt('TOLENTINO   /   TEST 0.8.3',66,64,724,22,gold)
 txt('Le prove usano un salvataggio separato.',66,97,777,15)
 for i=1,9 do local n=i button(names[n],64+((n-1)%3)*278,136+math.floor((n-1)/3)*50,266,43,function() debugMenu=false enter(n) end) end
 for i,j in ipairs({1,2,4,7,10,12,15}) do local k=j button('Scena '..k,64+(i-1)*119,303,113,42,function()jump(k)end,gold) end
 button('Piano e punti',64,366,244,45,function() ground=not ground shown=ground debugMenu=false end)
 button('Inventario completo',320,366,269,45,function()for j=1,14 do done[j]=true end debugMenu=false enter(s) end)
 button('Salta enigma',602,366,280,45,function() for i,r in ipairs(rows) do if not done[i] and ready(i) and tonumber(r[1])==s then done[i]=true break end end debugMenu=false enter(s) end)
 button('Chiudi',746,448,135,41,toggle)
 button('Torna alla partita',64,448,269,41,function()b:reset()end)
end
local update=love.update
function love.update(dt)if not debugMenu then update(dt) end end
function love.draw()
 original()
 if ground and mode=='play' then g.setColor(mint) g.line(P.bounds[s][1],P.y,P.bounds[s][2],P.y) end
 if debugMenu then debugdraw() end
end
local press=love.mousepressed
function love.mousepressed(a,z,k)
 if debugMenu then for _,v in ipairs(btn) do if a>=v[1] and a<=v[1]+v[3] and z>=v[2] and z<=v[2]+v[4] then v[5]() return end end return end
 press(a,z,k)
end
local key=love.keypressed
function love.keypressed(k)
 if k=='test' then toggle() elseif debugMenu then debugMenu=false else key(k) end
end
love.load()
