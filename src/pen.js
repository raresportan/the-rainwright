let ink="#211f1b",iv="#ecd9ae",br="#976440",sea="#475958",dark="#232929",gold="#e2a04b",red="#803b28",seed=43
function r(a=1,b){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return b===undefined?a*seed/4294967296:a+r0()*(b-a)}
function r0(){return seed/4294967296}
const {sin,cos,PI,abs}=Math,T=PI*2
function paint(p,f,s,w){if(f){c.fillStyle=f;c.fill(p)}if(s&&w){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}}
function P(d,f,s=ink,w=2){paint(new Path2D(d),f,s,w)}
function L(d,s=ink,w=2){P(d,null,s,w)}
function E(x,y,a,b,f,s=ink,w=2,t=0){let p=new Path2D();p.ellipse(x,y,a,b,t,0,T);paint(p,f,s,w)}
function B(x,y,a,b,f,s=ink,w=2,q=0){let p=new Path2D();p.roundRect(x,y,a,b,q);paint(p,f,s,w)}
function at(x,y,z,t,fn){c.save();c.translate(x,y);c.rotate(t);c.scale(z,z);fn();c.restore()}
function alpha(a,fn){c.save();c.globalAlpha*=a;fn();c.restore()}
function bolt(x,y,a=4){E(x,y,a,a,br,ink,1);E(x-1,y-1,a*.45,a*.4,iv,null)}
function pipe(d,w=18,k=br){L(d,ink,w+5);L(d,'#693e33',w);L(d,k,w*.72);L(d,'#efbd7988',w*.23)}
function cog(x,y,a,t=0,k=br){at(x,y,a/50,t,()=>{
let metal=k==br?'#74604b':k
for(let i=0;i<24;i++)at(0,0,1,i*T/24,()=>{
 B(-3.3,-50,6.6,10,metal,ink,1,.6)
 L('M-3 -49h6','#d6bd9088',.8)})
E(0,0,44,44,metal,ink,1.3);E(0,0,41,41,null,iv,.55);E(0,0,35,35,dark,ink,1.5)
for(let i=0;i<8;i++)at(0,0,1,i*T/8,()=>{
 P('M-3 -36L-5 -9H5L3 -36Z',metal,ink,1)
 L('M-2 -34l-1 20',iv,.7);bolt(0,-38,1.6)})
E(0,0,14,14,metal,ink,1.5);E(0,0,11,11,null,ink,1);E(0,0,6,6,ink);L('M-5 4Q0 9 5 4',iv,1)})}
function type(s,x,y,size,color=iv,font='Georgia'){c.fillStyle=color;c.font=size+'px '+font;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)}
