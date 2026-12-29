const canvas=document.querySelector('canvas'),c=canvas.getContext('2d')
c.scale(2,2);c.lineJoin=c.lineCap='round'
const fresh=()=>({room:0,sun:false,mirrors:[1,0,0,0,1,1],feathers:[false,false,false,false],visited:[true,false,false,false],worm:false,gear:false,fixed:false,rot:[0,0,3,2,2,0,1,0,3],sung:false,water:[8,0,0],rings:[3,2,4],end:false,mute:false})
const browserSaveKey='astra-games/the-rainwright/save'
const browserPlay=location.protocol==='http:'||location.protocol==='https:'
let s=fresh()
try{
 if(browserPlay)s={...s,...JSON.parse(localStorage.getItem(browserSaveKey))}
 else if(window.savedRain)s={...s,...JSON.parse(atob(window.savedRain))}
}catch{}
s.visited[s.room]=true
if(s.sun)s.visited[3]=true
if(s.room==1||s.room==2){s.sun=true;s.visited[3]=true;s.visited[1]=true;if(!ray().done)s.mirrors=[0,0,1,1,0,0]}
if(s.room==2&&s.water[0]!=4)s.water=[4,4,0]
fluid=s.water.slice()
function save(){
 const json=JSON.stringify(s)
 const native=window.webkit?.messageHandlers?.save
 if(native)native.postMessage(btoa(json))
 else if(browserPlay){
  try{localStorage.setItem(browserSaveKey,json)}catch{}
 }
}
let t=0,last=0,x=665,dest=x,face=-1,act=null,panel='',mouse=[-1,-1],zones=[],msg='',until=0,fade=0,sel=-1,play=-20,answer=[],lit=-1,hit=-1,flash=0,help=false,turn=[0,0,0],lastStep=0
let opening=true,voyage=0,solving=0
let trailX=0,trailY=0,lastTap=-5
if(s.room!=0)x=dest=[665,248,610,365][s.room]
let ac,master,next=0,beat=0
function audio(){
 if(!ac){ac=new AudioContext();master=ac.createGain();master.connect(ac.destination)
 let buf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=buf.getChannelData(0)
 for(let i=0;i<d.length;i++)d[i]=Math.random()-.5
 let src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain()
 wind=filter;noiseLevel=gain;src.buffer=buf;src.loop=true;filter.frequency.value=560;gain.gain.value=.09
 src.connect(filter).connect(gain).connect(master);src.start()}
 master.gain.value=s.mute?0:.8;ac.resume()}
function chime(f,d=.5,g=.14,delay=0,w='sine'){
 if(!ac||s.mute)return
 let now=ac.currentTime+delay,o=ac.createOscillator(),v=ac.createGain()
 o.type=w;o.frequency.value=f;v.gain.setValueAtTime(0,now);v.gain.linearRampToValueAtTime(g,now+.017);v.gain.exponentialRampToValueAtTime(.0001,now+d)
 o.connect(v).connect(master);o.start(now);o.stop(now+d)}
let wind,noiseLevel
function music(){
 if(!ac)return
 let squall=s.end||voyage>0
 wind.frequency.setTargetAtTime(s.end?4100:voyage?1160:370+sin(t*.72)*105,ac.currentTime,.43)
 noiseLevel.gain.setTargetAtTime(s.end?.14:voyage?.2:.068,ac.currentTime,.31)
 if(next>t)return
 let f=[[146.83,110,130.81,98],[196,164.81,130.81,146.83],[110,87.31,130.81,98],[130.81,164.81,110,98]][s.room][(beat>>3)%4]
 if(s.end)f=[146.83,196,220,146.83][(beat>>3)%4]
 next=t+(squall?.43:[.58,.65,.78,.5][s.room])
 let k=[2,3,4,0,4.5,0,3,0,2,3,4,5,0,4,0,3,4,0,3,4,2,0,0,1.5,3,0,4,0,4.5,3,0,0][beat%32]
 if(!(beat%8)){chime(f,4.8,.072);chime(f*1.5,3.8,.047,.09);chime(f/2,4,.038)}
 if(k&&(s.room!=1||s.sung||play==-20)){
 chime(k*f,2.4,.046,0,'triangle')
 chime(k*f*2.002,1.15,.016,.024)
 chime(k*f*1.002,2.7,.014,.24)
 if(squall)chime(k*f*1.5,1.4,.035,.2)}
 if(s.room==3){chime(beat%2?480:360,.052,.082,0,'triangle');chime(113,.07,.07,.011)}
 if(!s.room&&beat%16==3){chime(1220,.18,.028);chime(1560,.26,.026,.13);chime(1280,.21,.03,.24)}
 beat++
}
function win(){for(let i=0;i<5;i++)chime([294,440,587,740,880][i],1.6,.18,i*.13);flash=t+1.6;save()}
function say(m,d=4){msg=m;until=t+d}
function intro(){say(s.end?'The last drop became the first of a million.':[
'I   ·   The dry docks     —     The last rainship needs air.',
'II   ·   The glass orchard     —     Wake the flowers to gather dew.',
'III   ·   The sky mill     —     Bring the wandering stars home.','The sun clock     —     Light all six mirrors and reach the star on the right.'][s.room],6)}
function go(n){voyage=n?4.5:0;s.visited[n]=true;s.room=n;sceneTime=t;panel='';fade=1;x=dest=n==1?248:610;face=1;sel=-1;win();intro();until+=voyage}
function zone(a,b,w,h,label,fn,stand){
 zones.push({a,b,w,h,label,fn,stand})}
function under(){return zones.slice().reverse().find(z=>abs(mouse[0]-z.a)<=z.w/2&&abs(mouse[1]-z.b)<=z.h/2)}
function tag(m,a,b,size=22){
 let w=m.length*size*.53+44;c.font=size+'px Georgia';w=c.measureText(m).width+44
 a=Math.max(15+w/2,Math.min(1425-w/2,a))
 B(a-w/2,b-22,w,44,'#1b201ff2',br,1,2);type(m,a,b+1,size)}
function star(a,b,z,k=iv){at(a,b,z,0,()=>P('M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Q-1 -1 0 -12',k,null))}
function glint(a,b){star(a,b,.8+.45*sin(t*4+a),'#fff9c6')}
function air(){
 for(let i=0;i<95;i++){
 let X=(i*231.72+t*(9+i%13))%1440,Y=(i*113.7+sin(t+i)*12+t*3)%850
 E(X,Y,i%3+1,1.5,'#fff5b493',null,1,sin(t+i))}
 for(let i=0;i<6;i++)at((1600+171*i+t*28)%1800-150,155+23*sin(i*2)+11*sin(t+i),.6+i*.08,0,()=>{
 let h=8*sin(t*4+i);L('M-15 '+h+'Q-6 -4 0 2Q7 -4 15 '+h,'#282835b2',2)})
 if(!s.room)for(let i=0;i<22;i++){
 let f=(i/22+t*.23)%1
 E(344+f*124+11*sin(f*12),51-86*f,7+f*30,8+14*f,'rgba(255,244,215,'+(.17*(1-f))+')',null)}
}
function worm(a,b){at(a,b,1,.09*sin(t*4),()=>{
 for(let j=0;j<14;j++){let Y=5*sin(j*.51+t*2)-j*.8
 E(-28+j*4,Y,4,6,j%2?'#ce8662':'#bc6d42',ink,1)}
})}
function docks(){
 dockLight()
 if(!s.worm&&!s.gear){worm(1372,586);glint(1340,555);zone(1362,586,144,124,'A wriggling leaf',()=>{s.worm=true;say('A plum worm! Someone on this pier looks hungry.');chime(680)},1244)}
 if(!s.gear){
 cog(171,659,33,0,gold);bird(164,618,t,false);glint(215,624)
 zone(170,629,159,153,s.worm?'Offer the worm':'A stubborn magpie',()=>{
 if(!s.worm)return say('She guards a brass wheel. What could I feed her?')
 trade=t;s.gear=true;s.worm=false;win();say('A fair trade. The wheel still smells of feathers.')},288)
 }else if(t-trade>=2.8)bird(335,18,t,false)
 if((s.gear&&panel=='pipes')||s.fixed)cog(522,637,46,s.fixed?t:0,gold)
 if(!s.fixed){glint(562,574);zone(522,628,166,178,'Air pump',()=>{
 if(!s.gear)return say('The pump is missing a small brass wheel.')
 panel='pipes';until=0},644)}
 if(s.fixed){for(let i=0;i<15;i++){let f=(i/15+t*.53)%1;E(1160+f*70,480-f*100,6+f*18,7+f*17,'#fff6d336',null)}glint(1044,574)}
 zone(1050,559,431,243,'The rainship',()=>s.fixed?s.sun?go(1):say('We need a light to cross the fog. Try the clock above the awning.'):say('No pressure. The little pump beside the workshop is silent.'),894)
}
const song=[1,0,2,2,0,1],caps=[8,5,3],notes=[392,494,587]
function listen(){play=t+.25;answer=[];lit=-1;say('Listen, then echo the six notes.',4)}
function ready(){return t-play>song.length*.68}
function garden(){
 orchard()
 let i=Math.floor((t-play)/.68)
 if(i>=0&&i<6&&i!=lit){lit=i;hit=song[i];chime(notes[hit],.7)}
 if(i>=6&&lit==5){lit=-1;say('Your turn. Touch the flowers in the same order.')}
 for(let j=0;j<3;j++){
 let a=370+j*185,on=(hit==j&&(lit>=0?(t-play)% .68<.48:t<blink))
 blossom(a+69,335,j,on,t)
 if(!s.sung)zone(a+69,338,159,172,'Petal '+['I','II','III'][j],()=>{
 if(!ready())return
 if(play==-20)return say('The bird on the cistern remembers their song.')
 hit=j;blink=t+.32;chime(notes[j])
 if(song[answer.length]!=j){answer=[];chime(124,.7,.14,.12);say('A sour note. Try again, or ask the bird to sing.');return}
 answer.push(j);until=0
 if(answer.length==6){s.sung=true;win();say('The cistern is full of dew. Measure out four drops.')}
 })
 if(s.sung)for(let k=0;k<4;k++)E(a+67+sin(k*8)*10,400+((t*103+k*51)%174),3,6,'#adf1eb',ink,1)
 }
 bird(1053,400,t,false)
 if(!s.sung){
 glint(1098,370);zone(1055,480,214,287,'Hear the song',listen,913)
 if(play!=-20)for(let j=0;j<6;j++){let v=answer[j]??(j==lit?song[j]:-1)
 E(527+j*52,193,21,21,v>=0?gold:dark,br,3);if(v>=0)type(['I','II','III'][v],527+j*52,194,20,ink)}
 }else{glint(1055,500);zone(1055,536,233,285,s.water[0]==4?'To the sky mill':'Measure the dew',()=>{if(s.water[0]==4)return go(2);panel='water';until=0},925)}
}
let blink=0
const solved=()=>s.rings.every(a=>a==0)
function orrery(){
 cosmos()
 for(let i=0;i<3;i++){
 let a=96+59*i,k=['#bd7149','#8da99e','#efdbac'][i]
 E(890,360,a,a,null,k,2)
 for(let j=0;j<6;j++)at(890,360,1,j*PI/3,()=>E(0,-a,5,5,br))
 E(890,360-a,21,21,null,iv,2)
 at(890,360,1,(s.rings[i]-turn[i])*PI/3,()=>{halo(0,-a,33,k);E(0,-a,18,18,k);E(-4,-a-3,13,13,null,iv,1.3);star(0,-a,1,iv)})
 let X=779+111*i
 E(X,654,38,38,ink,br,4);E(X,654,28,28,k);type(['I','II','III'][i],X,656,24,ink)
 if(!solved())zone(X,654,89,85,['Inner + middle','Middle + outer','Outer'][i],()=>{
 for(let j=i;j<=Math.min(i+1,2);j++){s.rings[j]=(s.rings[j]+1)%6;turn[j]++}
 chime(notes[i],.8);if(solved()){win();say('The sky is listening. Open the rain gate.')}},696)}
 E(890,360,56,56,br);E(890,360,45,45,gold);halo(890,360,104);star(890,360,3)
 let y=s.end?697:563;pipe('M420 646L396 '+y,14)
 E(396,y,24,24,red,ink,4);E(389,y-7,7,5,iv,null)
 if(!s.end){if(solved())glint(429,534);zone(420,613,156,202,'Rain gate',()=>{
 if(!solved())return say('Set all three planets in the empty circles at the top.')
 s.end=true;endTime=t;win();intro()},537)}
}
const goal=[10,10,12,6,10,9,3,10,10]
function mask(i){let a=s.rot[i];return ((goal[i]<<a)|(goal[i]>>(4-a)))&15}
function flow(){
 let wet=new Set(),q=mask(0)&8?[0]:[]
 while(q.length){let i=q.pop();if(wet.has(i))continue;wet.add(i)
 for(let j=0;j<4;j++){let v=i+[-3,1,3,-1][j]
 if(v<0||v>8||j==1&&i%3==2||j==3&&i%3==0)continue
 if((mask(i)&(1<<j))&&(mask(v)&(1<<((j+2)%4))))q.push(v)}}
 return wet}
function popup(){
 if(panel=='book')return drawBook()
 framePanel(panel=='pipes'?'The breath engine':'The dew scales',panel=='pipes'?'Turn the tiles to carry air from left to right.':'Leave four drops in the largest jar.')
 if(panel=='pipes'){
 let wet=flow()
 pipe('M409 338H528',26,gold);pipe('M900 610H1028',26)
 cog(425,338,47,t,gold);cog(1015,610,47,0,br)
 E(425,338,24,24,dark);E(1015,610,24,24,dark)
 type('IN',425,339,17);type('OUT',1015,611,15)
 for(let j=0;j<9;j++){E(560+j*40,717,10,10,j<wet.size?gold:ink,br,2)}
 for(let j=0;j<10;j++){let v=(t*.83+j*.11)%1;E(424+sin(j*3+t)*28,295-54*v,6*v+1,6*v+1,null,iv,1.3)}
 for(let i=0;i<9;i++){
 let X=584+136*(i%3),Y=338+136*~~(i/3)
 B(X-68,Y-68,136,136,'#90654b',ink,4,11)
 B(X-61,Y-61,122,122,wet.has(i)?'#b5753a':'#5a4741',ink,2,9)
 for(let a of [-51,51])for(let b of [-51,51])bolt(X+a,Y+b,5)
 at(X,Y,1,(s.rot[i]-ringMotion[i])*PI/2,()=>pipe(goal[i]==10?'M-67 0H67':({12:'M-67 0Q0 0 0 67',6:'M67 0Q0 0 0 67',9:'M-67 0Q0 0 0 -67',3:'M67 0Q0 0 0 -67'})[goal[i]],27,wet.has(i)?gold:sea))
 if(wet.has(i))halo(X,Y,45)
 zone(X,Y,134,134,'',()=>{ringMotion[i]++;s.rot[i]=(s.rot[i]+1)%4;chime(200+i*15,.15,.13,0,'triangle')
 if(flow().has(8)&&mask(8)&2){s.fixed=true;solving=t+.67;win();say(s.sun?'Pressure rising! All aboard the rainship.':'Air in the tanks. Now we need sunlight from the clock.')}})}
 }else{
 for(let i=0;i<3;i++){
 let X=514+i*205
 glass(i,X)
 zone(X,476,178,405,'',()=>{
 if(sel<0){if(s.water[i])sel=i;return}
 let n=Math.min(s.water[sel],caps[i]-s.water[i])
 if(i!=sel&&n){pour={time:t,from:sel,to:i};s.water[sel]-=n;s.water[i]+=n;chime(280+n*50);chime(420+n*40,.4,.1,.09)}
 sel=-1
 if(s.water[0]==4){solving=t+.75;chime(780,.85);say('Four drops. Enough to wake the sky.',.75)}})}
 stream();type(sel<0?'Pick a jar, then choose where to pour.':'Pour until empty or full.',720,721,21)
 zone(1009,719,95,54,'',()=>{sel=-1;s.water=[8,0,0]});type('Reset',1009,720,22,gold)}
}
function restart(){
 s={...fresh(),mute:s.mute};play=-20;answer=[];turn.fill(0);lit=hit=-1;trade=mothAt=-10;sel=-1;act=null
 endTime=-100;go(0);x=dest=665;face=-1
}
function hint(){
 if(voyage||s.end||panel=="book")return
 help=true
 say(panel=='pipes'?'Follow the rows like a snake. Start across the top.':panel=='water'?pourHint():
 s.room==3?s.sun?'Return to the pier with the sunlight.':'Send light down, right, up, right, down and right again.':
 !s.room?s.fixed?!s.sun?'Enter the clock above the awning.':'Board the airship on the right.':s.gear?'Fit the wheel into the teal pump.':s.worm?'Feed the magpie under the striped awning.':'Check the leaves at the far right of the pier.':
 s.room==1?s.sung?'Use the round cistern on the right.':'Touch the bird. Repeat II, I, III, III, I, II.':
 solved()?'Pull the red lever.':'Align the inner planet first, then the middle, then the outer.',6)}
function paintWorld(){
 c.drawImage(plates[s.room],0,0,1440,900);zones=[];air()
 if(s.room==0){lamp(56,206,64);lamp(1380,147,73)}
 if(s.room==2){halo(56,467,114);halo(1410,467,114)}
 ;[docks,garden,orrery,mirrorRoom][s.room]()
 if(!s.end&&!(s.room==1&&!ready()))memento()
 keeper(x,723,1.18,t,abs(x-dest)>1,face)
 if(s.room==2)bird(x-face*77,528+sin(t*3)*11,t,true)
 if(t<flash)for(let i=0;i<42;i++){let f=(flash-t)/1.6;star(x+150*sin(i*52)*(1-f),615-210*(1-f)+100*cos(i*24),f,gold)}
 if(s.end){
 if(t-endTime<6)rain()
 homecoming()
 if(t-endTime>11){tag('Begin again',720,820);zone(720,820,188,58,'',()=>{restart()})}
 }
 if(panel)popup()
 if(!panel&&s.sun&&!s.room){E(181,810,36,36,dark,br,4);halo(181,810,48);star(181,810,2.1,gold)}
 if(!panel&&(s.worm||s.gear&&!s.fixed)){E(95,810,43,43,dark,br,4);if(s.worm)worm(95,810);else cog(95,810,33,0,gold)}
 if(!panel)button(1215,journal,'Notebook')
 if(!s.end&&panel!='book')button(1355,hint,'Hint')
 button(1285,()=>{s.mute=!s.mute;audio()},s.mute?'Sound on':'Mute')
 if(t<until&&(!s.end||t-endTime<5)&&panel!="book")tag(msg,720,62,23);else help=false
 if(help)for(let z of zones)if(z.label&&z.b<800)glint(z.a,z.b)
 let z=under();canvas.style.cursor=z?'pointer':'default'
 if(z&&z.b<780&&z.label&&!panel&&!s.end){
 let q=1+.09*sin(t*5)
 at(mouse[0],mouse[1],q,0,()=>{
 for(let j=0;j<4;j++)at(0,0,1,j*PI/2,()=>{L('M-16 -9q2 -6 8 -8',ink,4);L('M-16 -9q2 -6 8 -8',iv,2)})})
 }
 if(t-lastTap<.48&&!panel&&!s.end){let q=(t-lastTap)/.48;alpha(1-q,()=>{E(trailX,trailY,9+25*q,4+12*q,null,iv,2);star(trailX,trailY,1-q,gold)})}
 if(z?.label)tag(z.label,mouse[0],Math.max(108,mouse[1]-56),19)
 if(voyage>0)voyageArt()
 if(fade>0)alpha(fade,()=>B(0,0,1440,900,ink,null))
}
function draw(){
 if(opening){cover();canvas.style.cursor='pointer'}
 else paintWorld()
 if(plates[7]){
 if(!paper)paper=c.createPattern(plates[7],'repeat')
 c.fillStyle=paper;c.fillRect(0,0,1440,900)
 }
}
function move(e){let b=canvas.getBoundingClientRect();mouse=[(e.clientX-b.left)*1440/b.width,(e.clientY-b.top)*900/b.height]}
canvas.onpointermove=move;canvas.onpointerleave=()=>mouse=[-1,-1]
function interact(){
 if(voyage>0||solving)return
 const z=under()
 if(opening){if(z)z.fn();return}
 if(z&&z.b>=800){z.fn();save();return}
 if((panel||s.end)&&!z)return
 if(!panel){lastTap=t;trailX=z?mouse[0]:Math.min(1326,Math.max(112,mouse[0]));trailY=z?mouse[1]:718}
 if(!panel&&s.room==1&&!ready()&&!s.sung)return
 if(z&&z.stand==null){act=null;dest=x;z.fn();save();return}
 dest=z?.stand??Math.max(112,Math.min(1326,mouse[0]));act=z||null
 if(abs(dest-x)>1)face=Math.sign(dest-x)}
canvas.onpointerdown=e=>{audio();move(e);interact()}
window.onkeydown=e=>{audio();if(e.repeat||solving)return
 if(opening){if(e.key=='Enter'||e.code=='Space')zones[0]?.fn();return}
 if(e.key=='Escape'){if(!panel&&s.room==3)enterClock(false);panel='';sel=-1}
 if(e.key=='j'&&!voyage)journal()
 if(e.key=='?'||e.key=='h')hint();if(e.key=='m'){s.mute=!s.mute;audio();save()}}
function tick(dt){
 t+=dt;voyage=Math.max(0,voyage-dt);fade=Math.max(0,fade-dt*1.6);music()
 if(panel=="book"&&play!=-20)play+=dt
 ringMotion=ringMotion.map(v=>v*Math.exp(-dt*17))
 mirrorSpin=mirrorSpin.map(v=>v*Math.exp(-dt*16))
 fluid=fluid.map((v,i)=>s.water[i]+(v-s.water[i])*Math.exp(-dt*8))
 turn=turn.map(a=>a*Math.exp(-dt*12))
 if(solving&&t>=solving){
 solving=0
 if(panel=='water')go(2)
 else panel=''
 }
 let dx=dest-x
 let speed=dt*Math.min(313,110+abs(dx)*4)
 if(abs(dx)>speed){x+=Math.sign(dx)*speed;if(t-lastStep>.25){lastStep=t;chime(109,.09,.08,0,'triangle')}}
 else{x=dest;if(act){let z=act;act=null;grab=t;face=Math.sign(z.a-x)||1;z.fn();save()}}
 draw()}
function frame(now){tick(Math.min(.06,(now-last)/1000));last=now;requestAnimationFrame(frame)}
let paper
const plates=[0,1,2,3,'ark','sky1','sky2','paper'].map(n=>{let im=new Image();im.src=n=='ark'||n=='paper'?n+'.png':'plate'+n+'.jpg';return im})
const rainwrightReady=Promise.all(plates.map(im=>im.decode())).then(()=>{intro();frame(0);window.stats='Ready'})
rainwrightReady.catch(e=>window.report=String(e))
