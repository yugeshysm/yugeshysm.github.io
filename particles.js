const canvas=$('canvas'),ctx=canvas.getContext('2d'),tau=2*Math.PI,{sin,cos}=Math
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,mode=0,turn=0,tilt=.44,aim=.44,last=0
function resize(){canvas.width=canvas.clientWidth*Math.min(devicePixelRatio,2);canvas.height=canvas.clientHeight*Math.min(devicePixelRatio,2);paint()}
function paint(){let w=canvas.width,h=canvas.height,k=Math.min(w,h)*.186
ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter'
for(let j=0;j<50;j++){
ctx.fillStyle='hsl('+(74+j*1.48)+',96%,69%)'
for(let i=0;i<210;i++){
let a=(i+j*.17)*tau/210,b=j*tau/50+2*a,r=1.22+.42*cos(a*3)+.35*cos(b),x=r*cos(2*a),y=r*sin(2*a),z=.62*sin(3*a)+.35*sin(b)
if(mode===1){x=1.8*cos(a)*sin(b);y=1.8*sin(a)*sin(b);z=1.8*cos(b)+.14*sin(7*a+turn*4)}
if(mode===2){r=1.42+.44*cos(b);x=r*cos(a);y=r*sin(a);z=.75*sin(3*a)+.44*sin(b)}
let u=x*cos(turn)-y*sin(turn),v=y*cos(turn)+x*sin(turn),q=v*sin(tilt)+z*cos(tilt),scale=6/(6-q),size=(.005+.009*(q+2)/4)*k*scale
ctx.globalAlpha=Math.max(.1,.54+q*.23);ctx.fillRect(w/2+k*u*scale,h/2+k*(v*cos(tilt)-z*sin(tilt))*scale,size,size)
}}}
function frame(t){if(paused)return;if(t-last>32){turn+=.006;tilt+=(aim-tilt)*.06;paint();last=t}requestAnimationFrame(frame)}
canvas.onpointermove=e=>{aim=e.offsetY/canvas.clientHeight*1.6-.4}
canvas.onpointerleave=()=>aim=.44
el('shape').onclick=()=>{mode=(mode+1)%3;paint()}
function label(){el('pause').textContent=paused?'Play':'Pause'}
el('pause').onclick=()=>{paused=!paused;label();if(!paused)requestAnimationFrame(frame)}
window.addEventListener('resize',resize);resize();label();requestAnimationFrame(frame)
