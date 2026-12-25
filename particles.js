(()=>{
const sky=document.querySelector('#sky'),ctx=sky.getContext('2d',{alpha:true}),motion=document.querySelector('#motion'),root=document.documentElement;
const tau=Math.PI*2,{sin,cos,min,max,abs,pow}=Math,reduce=matchMedia('(prefers-reduced-motion: reduce)');
let w,h,cols,rows,N,particles=[],phase=0,paused=reduce.matches,raf,last=0,need=true,sections,stops,pal,drift=0,gradient,angle=0;
const pointer={x:-500,y:-500,tx:-500,ty:-500,strength:0,goal:0};
let seed=861;function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
function paint(){
const dark=root.classList.contains('dark');
pal=dark?['#53e4ff','#5198ff','#8184ff','#be86ff','#fd92f4']:['#0096fa','#125fff','#394aff','#7041fa','#ad54f7'];
gradient=ctx.createLinearGradient(0,0,w,0);pal.forEach((c,i)=>gradient.addColorStop(i/4,c));need=true}
function measure(){sections=[...document.querySelectorAll('main>section')];stops=sections.map(s=>s.offsetTop);stops[4]=Math.max(stops[3]+1,document.documentElement.scrollHeight-h)}
function resize(){
w=innerWidth;h=innerHeight;const d=min(devicePixelRatio||1,1.8);sky.width=w*d;sky.height=h*d;ctx.setTransform(d,0,0,d,0,0);cols=min(222,Math.ceil(w/6.6));rows=w<700?38:54;N=cols*rows;seed=61;
particles=Array.from({length:N},(_,i)=>{const u=i%cols/(cols-1),v=Math.floor(i/cols)/(rows-1),z=1-2*(i+.5)/N;return {u,v,rx:rand(),ry:rand(),r:rand(),phi:i*2.39996323,z,lat:Math.sqrt(1-z*z),dx:0,dy:0}});
paint();measure();drift=scrollY;need=true}
function getShape(y){let i=0;while(i<4&&y>=stops[i+1])i++;let percent=i===4?0:(y-stops[i])/Math.max(1,stops[i+1]-stops[i]);let m=min(1,max(0,(percent-.15)/(i===2?.82:.76)));return [i,m*m*(3-2*m)]}
const X=new Float32Array(5),Y=new Float32Array(5);
function draw(t){
ctx.clearRect(0,0,w,h);
const [index,m]=getShape(drift),next=min(4,index+1),mobile=w<700,side=mobile?.67:.50;
const rad=min(w*.29,h*.38),a=t*.19+drift/h*1.14+angle,ca=cos(a),sa=sin(a),ct=cos(t*.43),st=sin(t*.43),travel=t*.5;
const mx=pointer.x,my=pointer.y,reach=mobile?110:185,reach2=reach*reach;
const veil=[1,.65,.62,.69,.9],alpha=veil[index]*(1-m)+veil[next]*m;
ctx.fillStyle=gradient;
for(let j=0;j<N;j++){
const p=particles[j],{u,v,rx,ry,r,lat,z,phi}=p;
let x,y,fade=1,size=.6+r*.82;
if(j%23===0){
x=(rx*w+sin(t*.38+phi)*18+w)%w;y=((ry*h+cos(t*.33+phi)*18-drift*.055)%h+h)%h;size=.55+r*1.48;fade=.14+.39*r;
}else{
const U=(u-.5)*1.12,V=v-.5;
for(let k=index;k<=next;k++){
if(k===0){
const s=U*U*4;
X[0]=w*(.5+U+.027*sin(5*V+5*U+travel));
Y[0]=h*((mobile?.875:.858)-s*(mobile?.19:.25)+V*(.27+.09*sin(7*U+travel))+.077*sin(8*U+travel+V*4)+.039*cos(12*U-travel+V*5)+.026*sin(21*U+travel*1.4+V*3))+(ry-.5)*3;
}else if(k===1){
const lon=phi+a,xx=lat*cos(lon),yy=z*.94-lat*sin(lon)*.342;
X[1]=w*side+rad*(xx*.95+yy*.31);Y[1]=h*.51+rad*(yy*.95-xx*.31);
}else if(k===2){
const band=j%2?1:-1,theta=U*8+travel+band*1.57+V*.85;X[2]=(.5+U)*w;Y[2]=h*(.51+.31*sin(theta)+.12*V+.044*cos(theta*2+V*6))
}else if(k===3){
const q=tau*u+travel*.3,rr=rad*(.84+.25*cos(v*tau)+.12*sin(3*q+travel));let xx=rr*cos(q),yy=rr*sin(q)*.65+rad*.28*sin(tau*v);
X[3]=w*(mobile?.47:.24)+xx*ca-yy*sa;Y[3]=h*.51+xx*sa+yy*ca;
}else{
X[4]=w*(.5+U+.016*cos(10*V+travel));Y[4]=h*(.875-.25*U*U*4+.28*V+.083*cos(U*10+V*4+travel)+.035*sin(U*14-travel));
}}
x=X[index]+m*(X[next]-X[index]);y=Y[index]+m*(Y[next]-Y[index]);
fade=alpha*(.32+.55*r)*(.18+.82*pow(sin(Math.PI*v),.55));size*=.7+.6*v;
if(index===0){const f=min(1,max(0,(y/h-.66)*8+abs(U)*2.1));fade*=.13+.87*f}
}
if(!paused){let vx=x-mx,vy=y-my,d2=vx*vx+vy*vy,bx=0,by=0;
if(d2<reach2&&pointer.strength>.005){const d=Math.sqrt(d2)+.01,force=pointer.strength*(1-d/reach)**2*74/d;bx=(vx-vy*.42)*force;by=(vy+vx*.42)*force;size+=min(1,force*.65);fade=min(1,fade+.18)}
p.dx+=(bx-p.dx)*.15;p.dy+=(by-p.dy)*.15;x+=p.dx;y+=p.dy}
if(mobile&&index>0&&index<4)fade*=.58; if(x<0||y<0||x>w||y>h)continue;
ctx.globalAlpha=fade;ctx.beginPath();ctx.arc(x,y,size,0,tau);ctx.fill()
}
ctx.globalAlpha=1}
function loop(ms){raf=0;if(document.hidden)return;const dt=min(50,ms-last);if(!paused&&dt<30){raf=requestAnimationFrame(loop);return}last=ms;if(!paused){phase+=dt*.001;drift+=(scrollY-drift)*.26;pointer.x+=(pointer.tx-pointer.x)*.27;pointer.y+=(pointer.ty-pointer.y)*.27;pointer.strength+=(pointer.goal-pointer.strength)*.18;angle+=(((pointer.x/w-.5)*.7*pointer.strength)-angle)*.07}else drift=scrollY;
if(!paused||need)draw(phase);need=false;if(!paused)raf=requestAnimationFrame(loop)}
function request(){need=true;if(!raf)raf=requestAnimationFrame(loop)}
function state(){root.classList.toggle('paused',paused);motion.innerHTML=icon(paused?'play':'pause');motion.setAttribute('aria-label',paused?'Play animation':'Pause animation');motion.title=motion.getAttribute('aria-label');request()}
motion.onclick=()=>{paused=!paused;state()};reduce.onchange=e=>{paused=e.matches;state()};
addEventListener('pointermove',e=>{if(!pointer.goal){pointer.x=e.clientX;pointer.y=e.clientY}pointer.tx=e.clientX;pointer.ty=e.clientY;pointer.goal=1},{passive:true});
document.addEventListener('pointerleave',()=>pointer.goal=0);addEventListener('pointerup',e=>{if(e.pointerType==='touch')pointer.goal=0});
addEventListener('scroll',request,{passive:true});addEventListener('resize',()=>{resize();request()});addEventListener('palette',()=>{paint();request()});document.addEventListener('visibilitychange',request);
new ResizeObserver(()=>{measure();request()}).observe(document.querySelector('main'));resize();state()
})();
