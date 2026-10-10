/* THE LAST QUESTION — original mathematical visual poetry, not a scientific simulation. */
(function(root){
'use strict';
const DURATION=60;
const cues=[
 {start:2.4,end:7.7,zh:'在时间之前，',en:'Before there was time,'},
 {start:8.1,end:13.3,zh:'没有谁，等待光。',en:'no one waited for light.'},
 {start:17,end:23.5,zh:'尘埃学会了记住。',en:'Dust learned to remember.'},
 {start:27,end:34.5,zh:'我们让记忆，学会追问。',en:'We taught memory to ask.'},
 {start:38,end:44.8,zh:'当最后一颗恒星熄灭，',en:'When the last star goes dark,'},
 {start:48,end:54.8,zh:'问题，还需要一个宇宙吗？',en:'does a question still need a universe?'},
 {start:56,end:59.7,zh:'最后一个问题',en:'THE LAST QUESTION',title:true}
];
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=(a,b,t)=>{let x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
function rand(n){let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,Math.max(.1,r),0,Math.PI*2);c.fill()}
function draw(c,t,w,h){
 const s=Math.min(w,h),cx=w*.5,cy=h*.445; c.globalAlpha=1;c.globalCompositeOperation='source-over';c.fillStyle='#02040a';c.fillRect(0,0,w,h);
 const emergence=smooth(4,15,t),death=smooth(36,48,t),birth=smooth(0,3,t);let energy=(1-death)*emergence;
 let bg=c.createRadialGradient(cx,cy,0,cx,cy,s*.8);bg.addColorStop(0,`rgba(12,39,55,${.12+energy*.5})`);bg.addColorStop(.55,`rgba(15,14,35,${energy*.5})`);bg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=bg;c.fillRect(0,0,w,h);
 // A fixed seeded sky, continuously moved by an analytic flow.
 for(let i=0;i<1100;i++){let z=.15+rand(i+4)*.85;let x=((rand(i*3+8)*w+(t-15)*z*1.8)%w+w)%w,y=rand(i*7+2)*h;let a=(.08+rand(i+120)*.52)*energy*(.7+.3*Math.sin(t*.6+i));dot(c,x,y,(.35+rand(i+41)*1.0)*s/1080,`rgba(190,216,226,${a})`)}
 c.save();c.translate(cx,cy);c.globalCompositeOperation='screen';
 // Logarithmic spirals become a nebula, then an accretion disc.
 let neb=smooth(7,16,t)*(1-smooth(29,38,t));
 if(neb>.001){c.save();c.rotate(-.24+t*.013);c.scale(1,.68);for(let i=0;i<2100;i++){let u=rand(i+720),arm=i%3,angle=u*11+arm*2.094+t*.045;let r=(.035+u*.54)*s*(.7+.3*smooth(8,20,t));let scatter=(rand(i+990)-.5)*s*.09*u;let x=Math.cos(angle)*r+scatter,y=Math.sin(angle)*r+scatter*.7;let a=neb*(.09+.38*(1-u));dot(c,x,y,(.65+rand(i+850)*2.0)*s/1080,`rgba(${i%4===0?'234,169,105':'88,164,192'},${a})`)}c.restore()}
 // Singularity: nested harmonic contours; no stock footage or imagery.
 let singular=(1-smooth(9,16,t))*birth;
 if(singular>.001){for(let k=0;k<32;k++){let radius=s*(.016+k*.0035)*(1+smooth(4,11,t)*2.4);c.beginPath();for(let j=0;j<=160;j++){let a=j/160*Math.PI*2;let r=radius*(1+.05*Math.sin(a*5+t*.6+k*.11));let x=Math.cos(a)*r,y=Math.sin(a)*r*.79; j?c.lineTo(x,y):c.moveTo(x,y)}c.strokeStyle=`rgba(186,219,233,${singular*(.03+.15*(1-k/32))})`;c.lineWidth=s/1080;c.stroke()}}
 // A spatial memory graph: geometry, not a claim of simulated intelligence.
 let net=smooth(22,28,t)*(1-smooth(34,40,t));
 if(net>.001){let pts=[];for(let i=0;i<96;i++){let z=1-2*(i+.5)/96,a=i*2.399963+t*.12,r=Math.sqrt(1-z*z),x=Math.cos(a)*r,y=z,zz=Math.sin(a)*r;let rot=t*.07;let xx=x*Math.cos(rot)+zz*Math.sin(rot);let depth=-x*Math.sin(rot)+zz*Math.cos(rot);pts.push([xx*s*.315,y*s*.315,depth])}for(let i=0;i<96;i++){for(let j=i+1;j<96;j++){let a=pts[i],b=pts[j],d=Math.hypot(a[0]-b[0],a[1]-b[1],(a[2]-b[2])*s*.315);if(d<s*.15){c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineWidth=s/1080*.8;c.strokeStyle=`rgba(88,193,213,${net*.22*(1-d/(s*.19))})`;c.stroke()}}let p=pts[i];dot(c,p[0],p[1],s/1080*(1.3+(p[2]+1)*.7),`rgba(190,230,229,${net*(.35+.3*(p[2]+1))})`)}let pulse=(t* .33)%1;c.beginPath();c.ellipse(0,0,s*(.32+pulse*.13),s*(.32+pulse*.13),0,0,Math.PI*2);c.strokeStyle=`rgba(97,170,190,${net*(1-pulse)*.12})`;c.stroke()}
 let hole=smooth(33,39,t)*(1-smooth(45,50,t));
 if(hole>.001){c.save();c.rotate(-.22);for(let k=0;k<70;k++){let r=s*(.14+k*.0024)*(1-.62*smooth(42,49,t));c.beginPath();c.ellipse(0,0,r,r*(.26+.015*Math.sin(k)),0,0,Math.PI*2);c.lineWidth=(1+rand(k+77)*1.5)*s/1080;c.strokeStyle=`rgba(238,${135+k},${70+k},${hole*(.07+.10*rand(k+54))})`;c.stroke()}c.restore();c.globalCompositeOperation='source-over';dot(c,0,0,s*.092*(1-.8*smooth(43,49,t)),`rgba(0,1,4,${hole})`);c.globalCompositeOperation='screen';c.beginPath();c.arc(0,0,s*.094*(1-.8*smooth(43,49,t)),0,Math.PI*2);c.strokeStyle=`rgba(237,190,124,${hole*.55})`;c.lineWidth=1.4*s/1080;c.stroke()}
 let spark=(1-smooth(8,14,t))*birth*.9+smooth(50,55,t)*(1-smooth(57,60,t))*.55;
 if(spark>.001){let g=c.createRadialGradient(0,0,0,0,0,s*.075);g.addColorStop(0,`rgba(232,229,202,${spark*.8})`);g.addColorStop(.08,`rgba(153,198,216,${spark*.45})`);g.addColorStop(1,'rgba(53,100,150,0)');c.fillStyle=g;c.fillRect(-s*.08,-s*.08,s*.16,s*.16);dot(c,0,0,s*.0017,`rgba(250,248,226,${spark})`)}c.restore();
 // Subtle deterministic photographic grain and restrained edge falloff.
 c.fillStyle='rgba(180,200,210,.025)';for(let i=0;i<1500;i++){let x=rand(i+Math.floor(t*24)*1901)*w,y=rand(i*2+Math.floor(t*24)*811)*h;c.fillRect(x,y,1,1)}
 let vig=c.createRadialGradient(cx,cy,s*.18,cx,cy,Math.max(w,h)*.67);vig.addColorStop(0,'rgba(0,0,0,0)');vig.addColorStop(1,'rgba(0,0,0,.68)');c.fillStyle=vig;c.fillRect(0,0,w,h);
}
function subtitle(c,t,w,h,lang){let q=cues.find(q=>t>=q.start&&t<q.end);if(!q)return;let a=Math.min(smooth(q.start,q.start+.65,t),1-smooth(q.end-.65,q.end,t));c.save();c.globalAlpha=a;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#e5e6df';c.shadowColor='rgba(0,0,0,.85)';c.shadowBlur=10;let portrait=h>w,fs=portrait?36:34,cy=h*.83;let zh=lang!=='en',en=lang!=='zh';if(zh){c.font=`${q.title?fs+8:fs}px 'Songti SC','Noto Serif CJK SC',serif`;c.fillText(q.zh,w/2,cy, w*.87)}if(en){c.font=`${q.title?fs*.87:fs*.87}px Didot,'Times New Roman',serif`;let text=q.en;if(portrait&&text.length>36){let split=text.startsWith('does')?['does a question still','need a universe?']:[text];split.forEach((line,i)=>c.fillText(line,w/2,cy+(zh?56:0)+i*42,w*.87))}else c.fillText(text,w/2,cy+(zh?56:0),w*.87)}c.restore()}
root.LastQuestion={draw,subtitle,cues,DURATION};
})(typeof window!=='undefined'?window:globalThis);
