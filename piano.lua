-- Scala 960x540. Stessa quota e altezza per tutti i livelli.
local P={y=458,h=120, speed=169, stride=141}
-- confini, ingresso
P.bounds={{595,904,602},{52,908,113},{50,909,288},{91,863,129},{118,840,146},{55,900,138},{57,907,188},{54,907,140},{109,503,181}}
-- posizione bersaglio, quota icona, punto di arresto
P.spots={{754,351,673},{337,283,437},{649,134,606},{101,240,54},{514,240,443},{680,240,597},{717,274,630},{487,232,392},{490,257,413},{477,105,542},{463,299,380},{480,233,413},{686,279,597},{290,279,384},{490,323,406}}
-- uscite laterali reciproche lungo il percorso
P.order={1,2,6,4,5,3,7,8}
function P.exit(s,d)
 if s==1 and d<0 then return nil end
 if s==9 then return d<0 and 3 or 9 end
 for i,n in ipairs(P.order) do if n==s then return P.order[(i-1+d)%#P.order+1] end end
end
return P
