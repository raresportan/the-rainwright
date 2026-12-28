let grab=-5,trade=-10,ringMotion=Array(9).fill(0),fluid=[],pour=null,mirrorSpin=Array(6).fill(0),endTime=-100,wing=0,sceneTime=0
const clamp=v=>Math.min(1,Math.max(0,v)),ease=v=>v*v*(3-2*v)
function halo(X,Y,a,k='#ffb846'){
 c.save();c.globalCompositeOperation='screen'
 for(let j=1;j<=7;j++)E(X,Y,a*j/7,a*j/7,k+'12',null)
 c.restore()}
function lamp(X,Y,R){
 halo(X,Y,R*(.95+.05*sin(6*t+X)))
 E(X,Y,4,9,'#fff8c0',null)
}
function rope(a,b,X,Y){
 let d='M'+a+' '+b+'Q'+(a*.55+X*.45)+' '+((b+Y)/2+18)+' '+X+' '+Y
 L(d,ink,6);L(d,'#d79854',3);c.setLineDash([2,6]);L(d,ink,3);c.setLineDash([])}
function ark(X,Y,z,v){
 at(X,Y,z,v,()=>{
 c.drawImage(plates[4],-335,-213,700,640)
 cog(141,334,47,(s.fixed?2.4:.12)*t,br)
 for(let j of [-88,-32,24])halo(j,291,50+3*sin(j+t*4))
 if(s.sun)halo(0,0,96)
 })}
function dockLight(){
 const h=7*sin(t*1.04),a=.012*sin(t*.71)
 rope(868,605+h-207*a,818,717);rope(1206,626+h+131*a,1290,716)
 ark(1075,273+h,1,a)
 halo(176,297,104);halo(318,552,74)
 at(176,297,1,t*.29,()=>{L('M0 10V-50',red,2.4);bolt(0,0,5)})
 at(318,552,1,(s.fixed?2.64:.1)+.022*sin(t*6),()=>{L('M0 0L-34 11',red,5);bolt(0,0,7)})
 zone(176,297,169,170,'The sun clock',()=>enterClock(true),266)
 if(!s.sun)glint(225,252)
 if(s.gear&&t-trade<2.8){
 let f=ease(clamp((t-trade)/2.8))
 bird(164+171*f+185*sin(f*PI),618-600*f-78*sin(f*PI),t,true)
 }
}
function enterClock(on){
 s.room=on?3:0;s.visited[s.room]=true;fade=.66;x=dest=on?365:266;face=1;act=null;sceneTime=t
 chime(on?147:294,1);save()
 if(on)intro();else say(s.sun?'A pocketful of sunlight. Enough to guide us through the cloud banks.':'The clock will wait.')
}
const lenses=[[512,263],[512,493],[720,493],[720,263],[928,263],[928,493]]
function ray(){
 let i=-1,X=326,Y=263,dx=1,dy=0,path=[[X,Y]],seen=new Set()
 for(let n=0;n<16;n++){
 let best=Infinity; i=-1
 for(let j=0;j<6;j++){
 let [a,b]=lenses[j],h=(a-X)*dx+(b-Y)*dy
 if(h>0&&h<best&&(a-X)*dy==(b-Y)*dx){best=h;i=j}}
 if(i<0){path.push([dx?dx>0?1112:326:X,dy?dy>0?636:128:Y])
 return {path,seen,done:seen.size==6&&dx==1&&Y==493}}
 seen.add(i);[X,Y]=lenses[i];path.push([X,Y])
 let k=s.mirrors[i]?-1:1;[dx,dy]=[dy*k,dx*k]
 }
 return {path,seen,done:false}
}
function mirrorRoom(){
 B(0,0,1440,900,'#40234146',null)
 for(let j=0;j<2;j++){cog(172+1096*j,526,108,(j?1:-1)*t*.16,br)
 cog(200+1040*j,400,44,(j?-1:1)*t*.4,sea)}
 let {path,seen,done}=ray()
 for(let a of [512,720,928])pipe('M'+a+' -10V496',9)
 for(let i=0;i<6;i++){
 let [X,Y]=lenses[i];cog(X,Y,68,mirrorSpin[i]*PI/2,seen.has(i)?gold:br)
 E(X,Y,44,44,seen.has(i)?'#987234':dark,ink,4)
 if(!s.sun)zone(X,Y,137,137,'Turn mirror',()=>{
 s.mirrors[i]^=1;mirrorSpin[i]+=s.mirrors[i]?1:-1
 chime(275+i*53,.64);chime(96,.2,.16,0,'triangle')
 if(ray().done){s.sun=true;win();say('Light caught! Take the sun back to the pier.',7)}
 }) }
 for(let [X,Y] of [[326,263],[1112,493]]){
 let on=X==326||done
 E(X,Y,64,64,br,ink,4);E(X,Y,53,53,on?gold:dark,ink,4)
 for(let i=0;i<16;i++)at(X,Y,1,i*T/16,()=>L('M0 -46v7',iv,2))
 if(on)halo(X,Y,105)
 star(X,Y,3.2,on?'#fffbd1':sea)}
 let d='M'+path.map(a=>a.join(' ')).join('L')
 L(d,'#f961194d',25);L(d,'#ffa115',11);L(d,'#fff6b8',5)
 c.setLineDash([6,36]);c.lineDashOffset=-t*69;L(d,'#fff',6);c.setLineDash([])
 for(let i=0;i<6;i++){
 let [X,Y]=lenses[i]
 at(X,Y,1,PI/4+(-s.mirrors[i]+mirrorSpin[i])*PI/2,()=>{
 B(-49,-9,98,18,'#8bd9db',ink,3,7)
 L('M-42 -5H41',iv,3)
 for(let j of [-43,43])bolt(j,0,5)})
 if(seen.has(i))halo(X,Y,52)}
 for(let j=0;j<6;j++){E(614+j*42,379,11,11,seen.has(j)?gold:dark,ink,3);if(seen.has(j))star(614+j*42,379,.65)}
 tag('←   Return to pier',223,820);zone(223,820,237,62,'',()=>enterClock(false))
}
function butterfly(X,Y,z,k,f){
 at(X,Y,z,.26*sin(f),()=>{
 for(let j of [-1,1]){c.save();c.scale(j*(.58+.35*sin(f*8)),1)
 P('M0 0Q15 -30 25 -17Q28 -2 9 2Q24 6 13 14Q6 16 0 0',k,ink,1.7)
 E(17,-10,3,4,iv,null);L('M0 0l17 -14M1 1L12 9',ink,1);c.restore()}
 L('M0 -6V7',ink,3)})}
function orchard(){
 for(let j=0;j<5;j++)butterfly(241+j*208+86*cos(t*.63+j),412+57*sin(t*.94+j*4),.52+.19*sin(j),j%2?gold:iv,t*.76+j)
 if(s.sung)halo(1055,552,113,'#68fff8')
}
function cosmos(){
 for(let i=0;i<30;i++)star(890+sin(i*66)*(93+i*4),360+cos(i*66)*(93+i*4),.35+.24*sin(t*2.7+i))
 for(let i=0;i<3;i++){
 let a=(t*.092+i*.34)%1
 if(a<.14){let X=1220-a*2600,Y=57+a*970
 L('M'+X+' '+Y+'l75 -28','#ffebc680',1.7);star(X,Y,.72)}}
 halo(385,194,163,'#7cbaff')
 for(let j of [241,1270]){cog(j,601,110,.12*t,br);cog(j-95,512,44,-.3*t,sea)}
 for(let i=0;i<24;i++)at(890,360,1,i*PI/12+t*.041,()=>P('M-9 -43L0 '+(i%2?-72:-88)+'L9 -43Z',i%2?br:gold,ink,1))
}
function rain(){
 let f=clamp((t-endTime)*.44)
 alpha(f,()=>{
 for(let i=0;i<476;i++){
 let X=(i*173.6+1800-t*70%1440)%1440,Y=(i*319.3+t*(580+120*(i%4)))%900
 L('M'+X+' '+Y+'l-2 23','#e0ffff77',1.5)}
 for(let j=0;j<40;j++){let v=(t*2+j*.197)%1
 E(j*37,717+sin(j*3)*12,13*v,3*v,null,'rgba(189,240,255,'+(1-v)+')',1.7)}
 })
}
function voyageArt(){
 zones=[]
 let f=1-voyage/4.5
 alpha(clamp(voyage*1.55),()=>{
 c.drawImage(plates[4+s.room],-90*f,0,1530,940)
 for(let i=0;i<48;i++)star((i*361.3+1800-f*270)%1520,((i*79.52)%875),.1+i%6*.09)
 at(1750-2050*f,353-89*sin(f*3),1,-.04,()=>{
 ark(0,0,.68,.03*sin(5*t))
 bird(-250,-46+11*sin(t*4),1.1*t,true)
 })
 for(let i=0;i<79;i++){let u=(i*839+f*(730+80*(i%4)))%2100-300
 E(u,704+106*sin(i*7)+12*sin(t+i),112+i,21+(i%6)*14,s.room==2?'#b8b2c542':'#ffebc151',null)}
 tag(s.room==1?'Beyond the chimneys, a garden kept the last dew.':'With four drops aboard, the little ship climbed past the moon.',720,777,25)
 })
}
function homecoming(){
 let q=t-endTime-5
 if(q<0)return
 alpha(clamp(q),()=>{
 c.drawImage(plates[0],0,0,1440,900)
 B(0,0,1440,900,'#24436571',null)
 ark(1075,270+6*sin(t),1,.01*sin(t))
 for(let a of [[176,297],[318,552],[56,205],[1378,152]])halo(...a,134)
 cog(522,637,46,t,gold)
 let f=ease(clamp(q/3))
 let u=895-f*257
 bird(u+92,532+10*sin(t*3),t,true)
 keeper(u,723,1.18,t,q<3,-1)
 keeper(491,725,1.08,t,false,1,true)
 at(544,724,1,0,()=>{
 pipe('M-34 -99L-12 -221',4)
 at(-13,-212,1,.053,()=>{
 P('M-152 0Q-121 -57 0 -62Q111 -63 173 0Q78 -19 -152 0','#433b32',ink,2)
 L('M-81 -6Q-66 -49 0 -62Q71 -43 98 -9M0 -62V-10','#ac956e',1)
 bolt(0,-64,4)})})
 for(let i=0;i<47;i++){
 let h=clamp((q-.07*(i%20))/2)*(42+66*(1+sin(i*19)))
 if(h>2)at(i*32,905,h/120,.32*sin(i*7)+.09*sin(t+i),()=>{
 L('M0 0Q-16 -57 0 -115','#6c7253',2)
 for(let j=0;j<7;j++)at(-6,-19-j*12,1,(-1)**j*.89,()=>P('M0 0Q-10 -23 0 -52Q9 -21 0 0','#455947',ink,1))
 E(0,-111,2,14,'#b19e67',ink,1,.2)})}
 if(s.feathers.every(Boolean))for(let i=0;i<14;i++)butterfly(590+340*sin(t*.4+i*17),321+107*cos(i*61+t*.75),.7,iv,t+i)
 rain()
 if(q>1)tag(q<6?'“I told you to go up,” she said.':'And all night, the roofs sang.',720,83,29)
 })
}
function pourHint(){
 let todo=[[s.water,[]]],visited=new Set()
 while(todo.length){
 let [v,steps]=todo.shift(),key=v.join()
 if(visited.has(key))continue
 visited.add(key)
 if(v[0]==4&&steps.length){
 let [a,b]=steps[0];return 'Pour from the '+caps[a]+'-drop jar into the '+caps[b]+'-drop jar.'}
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 let n=Math.min(v[i],caps[j]-v[j]);if(i==j||n<=0)continue
 let w=v.slice();w[i]-=n;w[j]+=n;todo.push([w,[...steps,[i,j]]])}
 }
 return 'Reset the jars and start with the largest.'}
