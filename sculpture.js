/* Three parametric surfaces. The view is projected in software so it works without WebGL. */
function drawField(canvas,control){
 const {sin,cos,PI,max,min,abs,hypot}=Math,TAU=2*PI
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const ctx=canvas.getContext('2d',{alpha:true})
 let seed=7443,random=()=> (seed=seed*48271%2147483647)/2147483647
 const count=55200,pts=new Float32Array(count*5),old=new Float32Array(count*5)
 let shape=0
 function geometry(k){
  old.set(pts)
  for(let i=0;i<count;i++){
   let j=i*5,a=i%920/920,b=(i/920|0)/60,t=TAU*a,v=TAU*b,x,y,z
   let s=random(),dust=s<.135,blur=dust?(random()**3)*1.18:.012*random()
   if(k===0){
    let a1=sin(t)+2*sin(2*t),a2=cos(t)-2*cos(2*t),a3=-sin(3*t)
    let dx=cos(t)+4*cos(2*t),dy=-sin(t)+4*sin(2*t),dz=-3*cos(3*t)
    let len=hypot(dx,dy,dz),l=hypot(dx,dy)
    let angle=v+1*t+.22*sin(3*t),r=.638+.14*cos(3*t+.5)+blur+.05*cos(6*angle+7*t)
    let m=r*cos(angle)/l,n=r*sin(angle)/len
    x=a1-dy*m-dx*dz/l*n;y=a2+dx*m-dy*dz/l*n;z=a3+l*n
    x*=1.115;y+=.18
   }else if(k===1){
    let u=Math.acos(2*b-1+.006),ang=t+u*2,r=2.94+.2*sin(8*ang+5*u)*sin(u)**2+.15*cos(11*u)+blur
    x=r*sin(u)*cos(ang);y=r*cos(u);z=r*sin(u)*sin(ang)
   }else{
    x=(a-.5)*8;z=(b-.5)*6.1
    y=.87*sin(x*1.46+z*.9)+.76*cos(z*1.24-x*.62)+.19*sin(x*2.8-z*1.45)+blur
   }
   pts[j]=x;pts[j+1]=y;pts[j+2]=z
   pts[j+3]=(.47+random()**3*.95)*(dust?.51:1)*(random()<.025?3:1)
   pts[j+4]=t+v*.7
  }
 }
 geometry(0)
 let W,H,pixels,data,dots,shade,light=false,yaw=0,pitch=0,ry=0,rx=0,targetY=0,targetX=0,dragging=false,x0,y0,phase=0,blend=1,play=!reduce.matches,seen=true,frame,prev=0
 function resize(){
  if(!canvas.clientWidth)return
  W=canvas.width=Math.round(min(1120,canvas.clientWidth*min(2,window.devicePixelRatio*1.4)))
  H=canvas.height=Math.floor(W*canvas.clientHeight/canvas.clientWidth)
  pixels=ctx.createImageData(W,H);data=pixels.data;shade=new Uint16Array(W*H)
  const r=max(1.02,W/490)
  dots=[]
  for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){
   const q=hypot(x,y)/r,b=q<.55?1-q*.44:q<1.11?(1.11-q)*.85:q<1.65?.042:0
   if(b>0)dots.push([y*W+x,b])
  }
  paint()
 }
 function paint(){
  if(!W||!H)return
  shade.fill(0);data.fill(0)
  let t=phase, ax=(shape===2?-.50:.17)+rx+pitch+sin(t*.34)*.12,ay=ry+yaw+.24*sin(.47*t+.3),az=shape===2?-.1:-.40+.085*cos(.29*t)
  const c=cos(ax),s=sin(ax),u=cos(ay),v=sin(ay),f=cos(az),g=sin(az),scale=min(W/8.5,H/7.95)
  const m=(1-cos(blend*PI))/2,q=1-m
  for(let i=0;i<pts.length;i+=5){
   const X=pts[i]*m+old[i]*q,Y=pts[i+1]*m+old[i+1]*q,Z=pts[i+2]*m+old[i+2]*q
   const a=pts[i+4], dr=.051*sin(4*X+2*Y+Z+t*.88)+.046*sin(4*Z-Y-t)
   const xx=X*u+Z*v,zz=Z*u-X*v,yy=Y*c-zz*s+dr,z=zz*c+Y*s,p=scale*14/(14.6-z)
   const x=Math.round(W*.504+(xx*f-yy*g)*p),y=Math.round(H*.50+(xx*g+yy*f)*p)
   if(x<=5||y<=5||x>=W-5||y>=H-5)continue
   const index=y*W+x,val=(1.24+.63*sin(5*a+t*1.22)+.29*sin(13*a+1.3*t))*(shape===0?1:.77)*(max(.065,.11+.94*(z+2)/4))*(pts[i+3]*m+old[i+3]*q)*175
   for(let k=0;k<dots.length;k++){
    const dot=dots[k];shade[index+dot[0]]+=val*dot[1]
   }
  }
  for(let j=0;j<shade.length;j++){
   let e=shade[j];if(!e)continue
   const i=j*4
   if(light){data[i]=6;data[i+1]=75+min(68,e*.3);data[i+2]=81+min(30,e*.27);data[i+3]=min(251,e*1.45)}
   else{
    data[i]=min(226,15+max(0,(e-88)*.72))
    data[i+1]=min(255,162+e*.59);data[i+2]=min(250,120+e*.44)
    data[i+3]=min(255,e*1.15)
   }
  }
  ctx.putImageData(pixels,0,0)
 }
 function tick(ms){
  if(ms-prev<33){frame=requestAnimationFrame(tick);return}
  let dt=min(.066,(ms-prev)/1000);prev=ms
  if(play)phase+=dt
  blend=min(1,blend+dt*1.1);ry+=(targetY-ry)*.14;rx+=(targetX-rx)*.14
  paint()
  if(play||blend<1||abs(targetY-ry)+abs(targetX-rx)>.002)frame=requestAnimationFrame(tick)
  else frame=0
 }
 function request(){if(seen&&!document.hidden&&!frame)frame=requestAnimationFrame(tick)}
 function activity(){if(!seen||document.hidden){cancelAnimationFrame(frame);frame=0}else request()}
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;activity()}).observe(canvas)
 new ResizeObserver(resize).observe(canvas)
 document.addEventListener('visibilitychange',activity)
 canvas.onpointerdown=e=>{if(e.pointerType==='mouse'&&e.button!==0)return;dragging=true;canvas.setPointerCapture(e.pointerId);x0=e.clientX;y0=e.clientY}
 canvas.onpointermove=e=>{
  if(dragging){yaw+=(e.clientX-x0)*.011;pitch-=(e.clientY-y0)*.009;x0=e.clientX;y0=e.clientY;request()}
  else if(play&&e.pointerType==='mouse'){targetY=(e.offsetX/canvas.clientWidth-.5)*.58;targetX=(e.offsetY/canvas.clientHeight-.5)*.42}
 }
 canvas.onpointerleave=()=>{targetX=targetY=0;request()}
 canvas.onpointerup=canvas.onpointercancel=()=>dragging=false
 const shapes=[...control.querySelectorAll('[data-shape]')]
 function change(n){
  if(n===shape)return
  shape=n;geometry(n);blend=reduce.matches?1:0;pitch=yaw=0
  shapes.forEach((e,i)=>e.setAttribute('aria-pressed',String(n===i)))
  request()
 }
 shapes.forEach((e,i)=>e.onclick=()=>change(i))
 canvas.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();yaw+=e.key==='ArrowLeft'?-.2:e.key==='ArrowRight'?.2:0;pitch+=e.key==='ArrowUp'?.2:e.key==='ArrowDown'?-.2:0;request()
  }
 }
 const motion=control.querySelector('[data-animation]')
 function update(){
  motion.setAttribute('aria-label',motion.title=(play?'Pause':'Play')+' animation')
  motion.querySelector('use').setAttribute('href',play?'#pause':'#play')
  request()
 }
 motion.onclick=()=>{play=!play;update()}
 reduce.addEventListener('change',()=>{play=!reduce.matches;update()})
 update()
 return day=>{light=day;request()}
}
