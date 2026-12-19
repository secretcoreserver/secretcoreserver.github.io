{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.getElementById('cga')?.remove();
// ---- flying capybara mascot (original pixel art)
const art=[
'............dd......',
'...........dbbbb....',
'..dllllllllbbbbbbb..',
'.dbbbbbbbbbbbbkbbbb.',
'.dbbbbbbbbbbbbbbbbbd',
'.dbbbbbbbbbbbbbbbbnd',
'.dbbbbbbbbbbbbbbbbbd',
'..dbbbbbbbbbbbbbbdd.',
'...dd..dd....dd..dd.',
'.ssssssssssssssssss.',
'.spspspssssssssgsss.',
'.ssssssssssssssssss.',
'..hh............hh..'
];
const pal={d:'#6e4a2e',b:'#a8764a',l:'#c4925f',k:'#11111b',n:'#3b2618',s:'#45475a',p:'#c49bff',g:'#94e08a',h:'#7aa8fa'};
const W=art[0].length,H=art.length;
let rects='';
art.forEach((r,y)=>[...r].forEach((c,x)=>{if(pal[c])rects+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${pal[c]}"/>`}));
const capy=document.getElementById('capy');
capy.innerHTML=`<svg viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges">${rects}</svg>`;
const still=matchMedia('(prefers-reduced-motion: reduce)');
const pet=document.querySelector('#pet');
pet.innerHTML=capy.innerHTML;
let enabled=!still.matches;
try{enabled=localStorage.getItem('secret-pet')==='off'?false:enabled}catch{}
function updatePet(){
 pet.setAttribute('aria-pressed',enabled);
 pet.title=enabled?'Hide capybara':'Show capybara';
 capy.hidden=!enabled;
 document.getElementById('trail').hidden=!enabled;
}
updatePet();
{
  const trail=document.getElementById('trail');
  const cols=['var(--mauve)','var(--teal)','var(--blue)'];
  const pool=Array.from({length:18},()=>{const e=document.createElement('i');e.className='pk';e.style.opacity=0;trail.appendChild(e);return e});
  let pi=0,ci=0,last=0,t0=0;
  const cw=92,ch=92*H/W;
  let x=Math.random()*(innerWidth-cw),y=innerHeight*.3,vx=90,vy=0,tx=x,ty=y;
  const pick=()=>{tx=Math.random()*Math.max(1,innerWidth-cw);ty=80+Math.random()*Math.max(1,innerHeight-ch-120)};
  pick();
  pet.onclick=()=>{
    enabled=!enabled;
    try{localStorage.setItem('secret-pet',enabled?'on':'off')}catch{}
    updatePet();
    if(enabled){t0=0;requestAnimationFrame(tick)}
  };
  function tick(t){
    if(!enabled)return;
    const dt=Math.min(.05,(t-(t0||t))/1000);t0=t;
    const dx=tx-x,dy=ty-y,dist=Math.hypot(dx,dy);
    if(dist<40)pick();
    const sp=150;
    vx+=(dx/(dist||1)*sp-vx)*dt*1.6;
    vy+=(dy/(dist||1)*sp-vy)*dt*1.6;
    x+=vx*dt;y+=vy*dt;
    const bob=Math.sin(t/260)*4;
    capy.style.transform=`translate(${x}px,${y+bob}px) rotate(${Math.max(-12,Math.min(12,vy/14))*(vx<0?-1:1)}deg)`;
    capy.classList.toggle('l',vx<0);
    if(t-last>85){
      last=t;
      const e=pool[pi++%pool.length];
      const px=vx<0?x+cw-6:x-2,py=y+bob+ch*.45+(Math.random()*10-5);
      e.style.background=cols[ci++%cols.length];
      e.animate([{opacity:.95,transform:`translate(${px}px,${py}px) scale(1)`},{opacity:0,transform:`translate(${px-vx*.5}px,${py-vy*.5+6}px) scale(.3)`}],{duration:900,easing:'ease-out',fill:'forwards'});
    }
    requestAnimationFrame(tick);
  }
  addEventListener('resize',()=>{x=Math.min(x,innerWidth-cw);y=Math.min(y,innerHeight-ch);pick()});
  requestAnimationFrame(tick);
}
}