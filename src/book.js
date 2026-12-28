let page=0,openTime=0,mothAt=-15,mothStart=[0,0]
const titles=['The dry docks','The glass orchard','The sky mill','The sun clock']
const points=[[688,251],[126,311],[403,189],[1199,212]]
function memento(){
 if(!s.feathers[s.room]){
 let [a,b]=points[s.room];a+=24*sin(t*.71);b+=15*sin(1.38*t)
 halo(a,b,54,'#fff380');butterfly(a,b,1.08,'#fff793',t)
 zone(a,b,85,80,'A paper moth',()=>{
 s.feathers[s.room]=true;mothAt=t;mothStart=[a,b];chime(830,1);chime(1245,.7,.08,.2)
 say('A paper moth settles in my notebook.   '+s.feathers.filter(Boolean).length+' of 4')
 })}
 if(t-mothAt<1.6){
 let f=ease(clamp((t-mothAt)/1.6))
 butterfly(mothStart[0]*(1-f)+1214*f+96*sin(2*PI*f),mothStart[1]*(1-f)+820*f,.95,iv,t)}
}
function drawBook(){
 zones=[]
 B(0,0,1440,900,'#101624ad',null)
 at(720,456,.93+.07*ease(clamp((t-openTime)*4)),.012,()=>{
 B(-515,-326,1030,660,'#713828',ink,8,31)
 B(-500,-312,1000,632,'#422a2b',br,3,18)
 for(let j of [-1,1])at(0,0,1,0,()=>{
 c.scale(j,1)
 for(let k=3;k>=0;k--)at(k*3,k*6,1,0,()=>P('M0 -268Q142 -325 482 -287L482 288Q234 255 0 299Z',k?'#c19866':'#ddcba7','#80502c',1.6))
 for(let i=0;i<7;i++)L('M'+(3+i*3)+' -267v557','#85553629',3)
 for(let i=0;i<12;i++)L('M46 '+(-162+i*34)+'q118 -8 390 -2','#99592d33',1.2)
 })
 P('M363 -307L411 -303L412 -202L390 -221L363 -201Z',red)
 type('The Rainwright',-249,-218,43,ink,'Baskerville, Georgia')
 type('FIELD  NOTES    /    '+(page==3?'I b':['I','II','III'][page]),-247,-169,16,'#7d462e')
 if(page==0){ark(-225,-46,.48,-.1);bird(-359,125,t,false)}
 if(page==1){for(let j=0;j<3;j++){L('M'+(-378+130*j)+' 130q-74 -96 0 -162',sea,6)
 blossom(-378+j*130,-18-58*(j%2),j,false,t)}}
 if(page==2){for(let i=1;i<=3;i++)E(-239,15,i*54,i*54,null,br,2)
 for(let j=0;j<3;j++)at(-239,15,1,s.rings[j]*PI/3,()=>E(0,-54*(j+1),14,14,[red,sea,br][j]))
 star(-239,15,3.8,red)}
 if(page==3){cog(-252,14,147,-.06*t,br);E(-252,14,81,81,iv);star(-252,14,5,br)}
 for(let j=0;j<4;j++){let i=[0,3,1,2][j]
 if(s.feathers[i])butterfly(-363+j*78,213,.83,br,1)
 else E(-363+j*78,213,10,10,null,br,1.6)}
 type('paper moths',-245,250,19,ink)
 type(titles[page],233,-204,35,ink,'Baskerville, Georgia')
 let words=[
 ['Grandma left me her raincoat','and a boat tied to a dry pier.','“When the wells run empty,','go up,” she wrote.','I always thought she meant','the hill behind our house.'],
 ['All these pipes and not a tap.','The flowers answer the bird,','each with its own little voice.','One cup for the roofs,','one for the roots, one for us,','and one for the road home.'],
 ['Grandma drew three circles','on the back of her map.','Every planet has a place','on the stroke of midnight.','I can see the hill from here.','It fits under my thumb.'],
 ['The watchmaker kept a scrap','of noon behind the hands.','Six mirrors, each with a little','sun stamped on its rim.','Light them all and the ship','can find its way through fog.']][page]
 words.forEach((v,j)=>type(v,241,-129+j*34,24,'#553c31','Baskerville, Georgia'))
 let lines=[
 [[s.gear,'Trade for the brass wheel'],[s.fixed,'Repair the pump'],[s.sun,'Catch sunlight in the clock']],
 [[s.sung,'Echo the six notes'],[s.water[0]==4,'Measure four drops']],
 [[solved(),'Align the planets'],[s.end,'Open the rain gate']],
 [[s.sun,'Light all six mirrors']]][page]
 lines.forEach(([ok,m],j)=>{type((ok?'✓  ':'○  ')+m,238,116+j*35,21,ok?'#327064':'#943725')})
 if(s.visited.filter(Boolean).length>1)type('‹     Turn page     ›',238,235,22,ink)
 if(page!=s.room||s.end){tag('Travel here',-240,156,18);zone(480,610,232,54,'',travelPage)}
 })
 zone(955,693,248,81,'',()=>{let a=[0,3,1,2].filter(j=>s.visited[j]);page=a[(a.indexOf(page)+(mouse[0]<950?-1:1)+a.length)%a.length];chime(296,.16)})
 if(s.end){tag('Replay homecoming',720,831);zone(720,831,268,56,'',()=>{panel='';endTime=t;intro()})}
 closeAt(1175,197)
}
function closeAt(a,b){
 E(a,b,24,24,red,ink,3);E(a,b,18,18,null,br,1.5)
 at(a,b,1,0,()=>L('M-8 -8l16 16M8 -8l-16 16',iv,3))
 zone(a,b,72,72,'Close',()=>{panel='';sel=-1;chime(230,.14)})}
function journal(){
 if(panel=='book')panel=''
 else if(!panel){dest=x;act=null;panel='book';page=s.room;openTime=t;until=0;chime(340,.27)}
}
function button(X,action,name){
 E(X,824,33,33,ink,ink,3);E(X,820,32,32,br,ink,3);E(X,820,27,27,dark,ink,2)
 at(X,820,1,0,()=>{
 if(name=='Notebook'){P('M-17 -12Q-8 -15 0 -9Q8 -15 17 -12V12Q10 10 0 16Q-7 11 -17 12Z',iv);L('M0 -10V13M4 -5l9 -2M4 0l9 -2M-4 -5l-9 -2M-4 0l-9 -2',ink,1.4)}
 else if(name=='Hint'){E(0,-4,10,11,null,iv,2);L('M-6 7h12M-4 12h8M0 5v-8',iv,2.4)
 for(let j=-2;j<3;j++)at(0,-4,1,j*.85,()=>L('M0 -14v-3',gold,2))}
 else{L('M-5 8v-18l15 -4V4',iv,3);E(-10,9,6,4,iv,null);E(5,5,6,4,iv,null)
 if(s.mute)L('M-15 13l30 -26',red,4)}})
 zone(X,820,65,66,name,action)}
function framePanel(title,sub){
 zones=[];B(0,0,1440,900,'#101722a8',null)
 for(let X of [342,1098]){pipe('M'+X+' 192v524',33)
 for(let i=0;i<7;i++)B(X-26,233+i*73,52,15,br,ink,3,6)}
 B(338,114,764,679,'#4e302d',ink,6,12)
 B(341,97,758,679,sea,ink,4,10)
 B(356,111,728,650,dark,br,2,7)
 for(let X of [379,1061])for(let Y of [142,730])bolt(X,Y,9)
 for(let j=0;j<14;j++){bolt(414+47*j,120,4);bolt(414+47*j,754,4)}
 L('M474 198h492M482 202h476',br,1)
 type(title,720,170,36,iv,'Baskerville, Georgia')
 type(sub,720,232,22)
 closeAt(1042,170)
}
function glass(i,X){
 let h=38*caps[i],y=619-h,H=38*fluid[i]
 B(X-74,y,148,h,'#57787c',ink,5,21)
 B(X-62,y,124,h,'#294950',null,0,15)
 if(H>7){
 B(X-66,619-H,132,H-4,'#65948c',null,0,11)
 E(X,619-H+4,65,9,'#b4c6b1','#245e65',2)
 for(let j=0;j<10;j++){let p=(j*.11+t*.4)%1
 E(X+53*sin(j*77+t),610-p*(H-16),1+j%4,1+j%4,null,'#cfffea99',1.4)}}
 B(X-55,y+12,9,h-22,'#fff6b342',null,0,5)
 B(X+47,y+12,3,h-24,'#fff6b396',null,0,2)
 for(let j=1;j<caps[i];j++)L('M'+(X-72)+' '+(619-38*j)+'h22',iv,3)
 for(let j of [y,619]){
 B(X-82,j-10,164,22,sel==i?gold:br,ink,3,8)
 L('M'+(X-75)+' '+(j-5)+'h150',iv,2)
 for(let k of [-65,65])bolt(X+k,j,5)}
 if(!i){L('M423 467h124',gold,2);P('M421 467L399 457V477Z',gold)}
 E(X,559,37,37,dark,br,4);E(X,559,31,31,null,iv,1)
 type(s.water[i]+'',X,561,34);type(caps[i]+' max',X,657,22)
 if(sel==i)star(X,y-36,1.24,gold)
}
function stream(){
 if(!pour||t-pour.time>.58)return
 for(let j=0;j<19;j++){let a=(t-pour.time)*2-j*.013;if(a<0||a>1)continue
 let X=514+205*(pour.from+(pour.to-pour.from)*a),Y=596-38*(caps[pour.from]*(1-a)+caps[pour.to]*a)-46*sin(a*PI)
 E(X,Y,5,6,'#a9ffe1',null)}
}
function travelPage(){
 if(page==s.room&&!s.end)return
 s.end=false;endTime=-100
 s.room=page;panel='';act=null;x=dest=page==3?365:page==1?248:665
 fade=.83;face=1;sel=-1;lit=hit=-1;answer=[];play=-20
 save();intro()
}
function cover(){
 zones=[]
 c.drawImage(plates[5],-30+20*sin(.12*t),-20,1500,954)
 ark(1058,277+13*sin(t*.96),1.01,.026*sin(.88*t))
 bird(676+18*sin(t),489+13*sin(3*t),t,true)
 for(let j=0;j<2;j++)at(j*1440,0,1,0,()=>{
 c.scale(j?-1:1,1)
 for(let i=0;i<4;i++){let h=67+i*25
 L('M-34 '+(26+i*7)+'Q198 '+(h+58)+' 404 -11',ink,i==1?4:2)}
 L('M98 0V201',ink,4)
 at(98,201,1,.065*sin(t*1.4),()=>{
 B(-24,0,48,68,gold,ink,4,9);P('M-42 2L0 -29L42 2Z',sea,ink,4)
 L('M-12 0l6 65M12 0l-6 65M-28 62h56',ink,5);lamp(0,36,93)})})
 type('T  H  E',390,246,19,ink)
 c.font='82px Baskerville, Georgia';c.fillStyle=ink;c.fillText('RAINWRIGHT',390,323,615)
 L('M100 385h580M100 390h580',ink,1)
 type('D R Y   D O C K S     /     V I I',390,422,15,ink)
 for(let j=0;j<25;j++)at(j*61,783+8*sin(j*.39),1,.018*sin(j),()=>{
 B(-32,0,65,136,'#333332',ink,4)
 B(-32,0,65,25,'#635548',ink,3);bolt(0,11,5)
 L('M-25 34v91m8 -76v53m32 -74v50','#7c705e',2)})
 keeper(729,787,1.43,t,false,-1)
 for(let j of [43,159,1300,1397])cog(j,877,j%2?109:68,t*.054,sea)
 at(390,630,1,0,()=>{
 B(-114,-26,228,52,dark,ink,2,2);B(-110,-22,220,44,null,br,1)
 type(s.visited.some((v,i)=>v&&i)||s.worm||s.gear||s.feathers.some(Boolean)?'Continue   ›':'Begin   ›',0,1,29,iv,'Baskerville, Georgia')})
 zone(720,450,1440,900,'',()=>{opening=false;fade=.74;intro();chime(330,1.5);chime(494,1.7,.16,.22);chime(660,1.8,.12,.43)})
}
