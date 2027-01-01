/* New Year 2027 fireworks. 1-7 Jan 2027 (Singapore time) only, then turns itself off.
   Plays once a day when the app opens; tap anywhere to skip. The round button on the home page replays it:
   each tap shows golden "AL1", "2027" or fireworks only, at random. Add ?fw=replay to the address to autoplay every time (for testing).
   Safe to delete this whole block later. */
(function () {
const today=()=>new Date(Date.now()+8*3600e3).toISOString().slice(0,10);
const inSeason=()=>{const d=today();return d>='2027-01-01'&&d<='2027-01-07'};
const appEl=document.getElementById('app-screen'),home=document.getElementById('panel-practice');
if(!inSeason()||!appEl||!home)return;
const style=document.createElement('style');
style.textContent=`#ny-sky{position:fixed;left:0;top:0;width:100%;height:100%;z-index:9400;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .4s,visibility .4s}
#ny-sky.on{opacity:1;visibility:visible}#ny-sky canvas{display:block;width:100%;height:100%}
#ny-btn{position:fixed;right:16px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:9401;width:56px;height:56px;border-radius:50%;border:0;padding:0;background:transparent;cursor:pointer;touch-action:manipulation;display:none;filter:drop-shadow(0 3px 8px rgba(0,0,0,.3))}
#ny-btn svg{display:block;width:100%;height:100%}
#panel-practice{padding-bottom:88px}
body:has(.oc) #ny-sky,body:has(.oc) #ny-btn{display:none!important}
@media print{#ny-sky,#ny-btn{display:none!important}}`;
document.head.appendChild(style);
const sky=document.createElement('div');sky.id='ny-sky';
const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');sky.appendChild(cv);
const btn=document.createElement('button');btn.id='ny-btn';btn.type='button';btn.setAttribute('aria-label','Play fireworks');
document.body.append(sky,btn);
const c=cv.getContext('2d');
let last=0;
let W,H,U,P=[],R=[],L=[],F=[],M=[],timers=[],raf=0,n=0,busy=0;const S={};
const rnd=(a,b)=>a+Math.random()*(b-a),TAU=6.2832;
const pal=[['#e3122e','#e3122e'],['#ffb000','#ffb000'],['#e3122e','#e3122e'],['#ffb000','#ffb000'],['#e3122e','#e3122e'],['#ffb000','#ffb000'],['#e3122e','#e3122e']];
function star(x,y,r,o){let p=[];for(let i=0;i<10;i++){const a=(i*36-90+o)*Math.PI/180,d=i%2?r*.45:r;p.push((x+Math.cos(a)*d).toFixed(1)+','+(y+Math.sin(a)*d).toFixed(1))}return `<polygon points="${p.join(' ')}" fill="#fff"/>`}
function ray(x0,y0,cx,cy,x1,y1,w){const dx=x1-cx,dy=y1-cy,l=Math.hypot(dx,dy),nx=-dy/l*w/2,ny=dx/l*w/2;return `<path d="M${x0} ${y0}Q${cx+nx*.6} ${cy+ny*.6} ${x1+nx} ${y1+ny}A${w/2} ${w/2} 0 0 0 ${x1-nx} ${y1-ny}Q${cx-nx*.6} ${cy-ny*.6} ${x0} ${y0}Z" fill="#fff"/>`}
btn.innerHTML='<svg width="58" height="58" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#3d4043"/>'+ray(48,80,46,58,38,44,6)+ray(51,80,51,56,56,38,6.5)+ray(54,80,58,60,68,50,5.5)+ray(45,80,42,68,32,64,4.5)+ray(57,80,61,71,70,67,4)+star(32,31,11,-14)+star(59,23,10,10)+star(76,42,7.5,18)+star(23,59,6,-20)+star(78,63,5,12)+'</svg>';
function spr(col){if(!S[col]){const o=document.createElement('canvas');o.width=o.height=32;const g=o.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,col);r.addColorStop(.3,col);r.addColorStop(.45,col+'55');r.addColorStop(1,col+'00');g.fillStyle=r;g.fillRect(0,0,32,32);S[col]=o}return S[col]}
function dot(x,y,s,col,a){c.globalAlpha=Math.max(0,Math.min(1,a));c.drawImage(spr(col),x-s/2,y-s/2,s,s)}
function line(h,from,col,w,a){from=Math.max(0,from);if(h.length-from<2)return;c.globalAlpha=Math.max(0,Math.min(1,a));c.strokeStyle=col;c.lineWidth=w*1.8;c.beginPath();c.moveTo(h[from][0],h[from][1]);for(let i=from+1;i<h.length;i++)c.lineTo(h[i][0],h[i][1]);c.stroke()}
function disc(x,y,s,col,a){c.globalAlpha=Math.max(0,Math.min(1,a));c.fillStyle=col;c.beginPath();c.arc(x,y,s,0,TAU);c.fill();if(col==='#ffffff'){c.strokeStyle='#eda100';c.lineWidth=.9;c.stroke()}}
function size(){W=window.innerWidth;H=window.innerHeight;U=Math.min(W,H*.62);const d=Math.min(2,window.devicePixelRatio||1);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);c.lineCap='round';c.lineJoin='round'}
function shape(ch,fs){const o=document.createElement('canvas');o.width=o.height=Math.ceil(fs*1.4);const g=o.getContext('2d');g.font='900 '+fs+'px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(ch,o.width/2,o.height/2);const d=g.getImageData(0,0,o.width,o.height).data,a=[],st=Math.max(4,Math.round(fs/17));for(let y=0;y<o.height;y+=st)for(let x=0;x<o.width;x+=st)if(d[(y*o.width+x)*4+3]>128)a.push([x-o.width/2+rnd(-1,1),y-o.height/2+rnd(-1,1)]);return a}
function spark(x,y,a,v,col,hi,life,w,len,g,drag,dash){const m=Math.random();col=m<.55?col:m<.75?(col==='#e3122e'?'#ffb000':'#e3122e'):'#ffffff';hi=col;P.push({z:Math.pow(Math.random(),1.7)*3.4+.9,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,col,hi,life,w,len,g,drag,dash,t:0,h:[[x,y]]})}
function smoke(x,y,col){for(let i=0;i<4;i++)M.push({x:x+rnd(-55,55),y:y+rnd(-40,45),r:rnd(28,62),vx:rnd(-.25,.35),vy:rnd(-.35,-.05),t:0,life:rnd(140,220),col})}
function burst(x,y,ci,dash,sc){const V=U*.028*sc,[col,hi]=pal[ci],[col2,hi2]=pal[(ci+3)%7];
smoke(x,y,'#8a93a8');smoke(x,y,col);

for(let i=0;i<90;i++){const a=i*2.39996+rnd(-.14,.14),r=Math.sqrt(1-Math.pow(1-2*(i+.5)/90,2)),inner=r<.55;spark(x,y,a,V*(.35+.65*r)*rnd(.85,1.15),inner?col2:col,inner?hi2:hi,rnd(55,85),dash?1.5:1.3,rnd(dash?18:24,dash?26:34)|0,.045,.945,dash)}
const off=rnd(0,TAU);
if(dash)for(let i=0;i<14;i++)spark(x,y,off+i/14*TAU+rnd(-.1,.1),V*rnd(.7,1.05),'#eda100','#c98200',rnd(55,80),2.8,6,.045,.945);
else for(let i=0;i<6;i++)spark(x,y,off+i/6*TAU+rnd(-.2,.2),V*rnd(.75,1.1),hi,col,rnd(42,58),2,18,.05,.94);
for(let i=0;i<30;i++)spark(x,y,rnd(0,TAU),rnd(1,V*.5),hi,col,rnd(20,45),.9,6,.03,.94)}
function letter(ch,x,y,fs,hold,an){const co=Math.cos(an),si=Math.sin(an);shape(ch,fs).forEach(p=>L.push({cx:x,cy:y,tx:x+p[0]*co-p[1]*si,ty:y+p[0]*si+p[1]*co,t:-Math.random()*6|0,hold:hold+rnd(-20,30),ph:rnd(0,TAU),vx:rnd(-.3,.3),vy:0,x,y}));for(let i=0;i<16;i++)spark(x,y,rnd(0,TAU),rnd(2.5,5.5),'#e89400','#b97000',rnd(28,45),1.2,9,.04,.93)}
function rocket(x,y,ci,dash,sc,fn){const sx=x+rnd(-110,110);R.push({sx,x:sx,y:H,tx:x,ty:y,t:0,ci,dash,sc,fn,h:[]})}
function loop(now){
if(now-last<15){raf=requestAnimationFrame(loop);return}last=now;
c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);
M=M.filter(m=>{m.t++;m.x+=m.vx;m.y+=m.vy;m.r+=.18;const g=c.createRadialGradient(m.x,m.y,0,m.x,m.y,m.r);g.addColorStop(0,m.col);g.addColorStop(1,m.col+'00');c.globalAlpha=Math.max(0,.16*Math.sin(Math.PI*Math.min(1,m.t/m.life)));c.fillStyle=g;c.fillRect(m.x-m.r,m.y-m.r,m.r*2,m.r*2);return m.t<m.life});
c.globalCompositeOperation='source-over';
F=F.filter(f=>{dot(f.x,f.y,f.s,f.col,f.a*.35);f.a-=f.d;return f.a>0});
R=R.filter(r=>{r.t++;const u=r.t/32,e=1-(1-u)*(1-u);r.x=r.sx+(r.tx-r.sx)*u;r.y=H+(r.ty-H)*e;r.h.push([r.x,r.y]);if(r.h.length>12)r.h.shift();r.h.forEach((q2,k)=>disc(q2[0],q2[1],.6+k*.18,'#e8900c',k/14));dot(r.x,r.y,9,'#e8900c',1);if(u>=1){r.fn?r.fn(r.tx,r.ty):burst(r.tx,r.ty,r.ci,r.dash,r.sc);return false}return true});
P=P.filter(p=>{p.t++;p.vx*=p.drag;p.vy=p.vy*p.drag+p.g;p.x+=p.vx;p.y+=p.vy;p.h.push([p.x,p.y]);if(p.h.length>p.len)p.h.shift();const q=p.t/p.life;if(q>=1)return false;let a=1-q*q;if(q>.65&&Math.random()<.25)a*=.2;for(let k=0;k<4;k++){const q2=p.h[p.h.length-1-k*5];if(!q2)break;disc(q2[0],q2[1],p.z*(1-k*.2),k?p.col:(p.z>2.6?p.hi:p.col),a*(1-k*.22))}return true});
L=L.filter(p=>{p.t++;if(p.t<0)return true;let a=1,s=11;if(p.t<p.hold){const u=Math.min(1,p.t/30),e=1-Math.pow(1-u,3);p.x=p.cx+(p.tx-p.cx)*e;p.y=p.cy+(p.ty-p.cy)*e+Math.max(0,p.t-30)*.035;if(p.t>30){a=.65+.35*Math.sin(p.t*.45+p.ph);if(Math.random()<.035){s=17;a=1}}}else{const k=p.t-p.hold;p.vy=p.vy*.97+.05;p.x+=p.vx;p.y+=p.vy;a=(1-k/55)*(Math.random()<.4?.15:1);s=6;if(k>=55)return false}dot(p.x,p.y,s,s>12?'#f5a300':'#c98200',a);return true});
if(P.length||R.length||L.length||F.length||M.length||timers.length)raf=requestAnimationFrame(loop);else{raf=0;hideSky()}}
function start(){sky.classList.add('on');if(!raf)raf=requestAnimationFrame(loop)}
function later(ms,f){const t=setTimeout(()=>{timers=timers.filter(x=>x!==t);f();start()},ms);timers.push(t)}
const show=(ci,dash,x,y,sc)=>rocket(x,y,ci,dash,sc);
function word(txt,y,fs,gap,hold,cx){const an=(Math.random()<.5?-1:1)*rnd(.12,.38);const ch=[...txt];ch.forEach((k,i)=>{const off=(i-(ch.length-1)/2)*gap,x=cx+off*Math.cos(an),ly=y+off*Math.sin(an);later(i*230,()=>rocket(x,ly,0,false,1,(a,b)=>letter(k,a,b,fs,hold+(ch.length-1-i)*14,an)))})}
function intro(){size();start();later(4600,()=>place('AL1',120));show(0,true,W*.55,H*.3,1.05);later(300,()=>show(3,true,W*.18,H*.16,.55));later(550,()=>show(1,false,W*.4,H*.55,.9));later(1500,()=>place('2027',150));
[[3100,5,false,.25,.68,.9],[3600,4,true,.75,.65,1],[4400,2,false,.5,.18,.9],[5000,0,true,.45,.3,1.1],[5300,3,false,.8,.28,.85],[5600,6,true,.2,.2,.6]].forEach(a=>later(a[0],()=>show(a[1],a[2],W*a[3],H*a[4],a[5])))}
function place(txt,hold){const g=home.querySelector('.module-grid'),r=g&&g.getBoundingClientRect(),m=r&&r.width?Math.min(r.left,W-r.right):0;
if(m>=200){const gap=Math.min(110,(m-24)/txt.length);word(txt,H*.45,gap*1.3,gap,hold,txt==='2027'?m/2:W-m/2)}
else word(txt,H*.46,U*(txt==='2027'?.26:.3),U*(txt==='2027'?.21:.25),hold,W/2)}
function click(){size();start();const k=n++,d=k%2===0;
show(k%7,d,W*rnd(.35,.65),H*rnd(.34,.46),1.05);later(260,()=>show((k+2)%7,!d,W*rnd(.18,.35),H*rnd(.52,.66),.75));later(520,()=>show((k+4)%7,false,W*rnd(.65,.82),H*rnd(.45,.6),.75));
const word3=['AL1','2027',''][Math.random()*3|0];if(word3&&Date.now()>busy){busy=Date.now()+3800;later(900,()=>place(word3,130))}}
function stop(){timers.forEach(clearTimeout);timers=[];P=[];R=[];L=[];F=[];M=[];busy=0;if(raf)cancelAnimationFrame(raf);raf=0;hideSky()}
function hideSky(){sky.classList.remove('on')}
document.addEventListener('pointerdown',e=>{if(raf&&!btn.contains(e.target))stop()});
btn.addEventListener('click',click);
const still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const replay=/[?&]fw=replay/.test(location.search);
let open=false;
function sync(){
  const shown=appEl.classList.contains('active');
  btn.style.display=shown&&home.style.display!=='none'?'block':'none';
  if(shown&&!open){
    let seen=false;try{seen=localStorage.getItem('al1_cloze_ny2027')===today()}catch(e){}
    if(!still&&(replay||!seen)){try{localStorage.setItem('al1_cloze_ny2027',today())}catch(e){}intro()}
  }
  if(!shown&&open)stop();
  open=shown;
}
const watch=new MutationObserver(sync);
watch.observe(appEl,{attributes:true,attributeFilter:['class']});
watch.observe(home,{attributes:true,attributeFilter:['style']});
sync();
const timer=setInterval(()=>{if(inSeason())return;clearInterval(timer);watch.disconnect();stop();sky.remove();btn.remove();style.remove()},60000);
})();
