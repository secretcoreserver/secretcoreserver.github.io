const projects=window.PORTFOLIO.projects, states=['Milestone complete','In progress','Planned'];
const main=document.querySelector('main');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('\u0022','&quot;');
const repo='https://github.com/secretcoreserver/secretcoreserver.github.io';
const find=id=>projects.find(p=>p.id===id);
const icons=['<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6h2M6 17h2"/>','<ellipse cx="12" cy="5" rx="9" ry="4"/><path d="M3 5v14c0 5 18 5 18 0V5M3 12c0 5 18 5 18 0"/>','<rect x="2" y="3" width="20" height="15" rx="2"/><path d="M12 18v4M7 22h10"/>','<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>'];
let entries=[],warning='';
function load(text){
 const blocks=text.replaceAll('\r','').split(/^## /m).slice(1);
 for(const block of blocks){
  const [head,...lines]=block.trim().split('\n');
  const [date,id,status,title,tags='']=head.split('|').map(s=>s.trim());
  const body=lines.join('\n').trim().split(/\n\s*\n/);
  if(!find(id)||!states.includes(status)||!title||!/^\d{4}-\d\d-\d\d$/.test(date)||!body[0]){warning='Check the journal entry format. A note was skipped.';continue}
  entries.push({tags:tags.split(',').map(t=>t.trim()).filter(Boolean),date,id,status,title,body});
 }
 entries.sort((a,b)=>b.date.localeCompare(a.date));
 for(const p of projects){
  const latest=entries.find(e=>e.id===p.id);
  if(latest){p.status=latest.status;p.next=latest.body.find(t=>t.startsWith('Next: '))?.slice(6)||p.next}
 }
}
const config=p=>window.TOPICS[p.id]||{};
const url=(p,category='')=>'#project/'+p.id+'/log'+(category?'/'+encodeURIComponent(category):'');
const tags=list=>`<div class="tags">${list.map(t=>'<span>'+esc(t)+'</span>').join('')}</div>`;
const date=e=>new Date(e.date+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
function timeline(list,selected='',open=0){
 return '<div class="timeline">'+list.map((e,i)=>`<details ${i===open?'open':''}>
 <summary><small>${date(e)} · ${esc(find(e.id).title)}</small><b>${esc(e.title)}</b>
 <div class="tags">${e.tags.map(t=>`<span class="${t===selected?'chosen':''}">${esc(t)}</span>`).join('')}</div></summary>
 ${e.body.map(t=>'<p>'+esc(t)+'</p>').join('')}
 <a href="#project/${e.id}">${esc(find(e.id).title)} · ${e.status} ↗</a></details>`).join('')+'</div>';
}
function project(p,log,filter){
 const c=config(p), all=entries.filter(e=>e.id===p.id);
 const categories=[...new Set([...all.flatMap(e=>e.tags)])];
 const active=categories.find(t=>encodeURIComponent(t)===filter)||'';
 const list=active?all.filter(e=>e.tags.includes(active)):all;
 const specs=c.specs||{'Area':p.area,'Build notes':all.length};
 const menu=log&&categories.length?`<select aria-label="Build log category"><option value="">All categories</option>${categories.map(t=>`<option ${t===active?'selected':''}>${esc(t)}</option>`).join('')}</select>`:'';
 const history=`<div class="heading"><h2>Development timeline</h2><span>${list.length} of ${all.length} ${all.length===1?'entry':'entries'}</span></div>
 ${list.length?timeline(list,active):'<p>No build notes yet. The next step is listed below.</p>'}`;
 return `<div class="project"><a href="#projects">← All projects</a>
 <div class="split"><aside class="spec"><small>${c.label||'Project details'}</small>
 ${Object.entries(specs).map(([key,value])=>`<div class="fact"><span>${esc(key)}</span><b>${esc(value)}</b></div>`).join('')}
 ${c.tools?'<small>Technology</small>'+tags(c.tools):''}</aside>
 <div class="content"><div class="state s${states.indexOf(p.status)}">${p.status}</div><h1>${esc(p.title)}</h1><p>${esc(p.area)}${p.id==='homelab'?' · Personal infrastructure & virtualization':''}</p>
 <div class="tabs"><a class="${!log?'active':''}" href="#project/${p.id}">Overview</a><a class="${log?'active':''}" href="${url(p)}">Build Log</a>${menu}</div>
 ${log?history:overview(p)}<div class="next"><small>Next step · ${esc(p.title)}</small><p>${esc(p.next)}</p></div></div></div></div>`;
}
const steps=goal.map(t=>t[0]),done=goal.map(t=>t[1]);
const ul=document.getElementById('steps');
const pctOf=()=>Math.round(done.filter(Boolean).length/steps.length*100);
function drawGoal(){
  ul.innerHTML=steps.map((s,i)=>`<li class="${done[i]?'d':''}"><i aria-hidden="true"></i><span>${s}</span></li>`).join('');
  const n=done.filter(Boolean).length,p=pctOf();
  document.getElementById('arc').style.strokeDashoffset=351.86*(1-p/100);
  document.getElementById('pct').textContent=p+'%';
  document.getElementById('cnt').textContent=`${n} of ${steps.length} steps done`;
  const nx=steps.find((s,i)=>!done[i]);
  document.getElementById('next').innerHTML=nx?`Next up: <b>${nx}</b>`:'<b>Goal reached.</b>';
}

function milestones(){
const ms=projects.filter(p=>p.status===states[0]).map(p=>[p.title,entries.find(e=>e.id===p.id)?.date||p.area,1,p.id]);
const nDone=ms.filter(m=>m[2]===1).length;
document.getElementById('ms-n').textContent=`${nDone}`;
document.getElementById('ms').innerHTML=ms.map(([t,d,s,id])=>{
  const ic=s===1?`<span class="ic" style="background:#c49bff31;color:var(--mauve)">✓</span>`:s===2?`<span class="ic" style="background:#f5d97a29;color:var(--yellow)">…</span>`:`<span class="ic" style="border:2px dashed var(--s1);color:var(--ov)"></span>`;
  return `<li>${ic}<a href="#project/${id}">${esc(t)}<em>${esc(d)}</em></a></li>`}).join('');

}
const P={
  stack:'<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>',
  rss:'<path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1.5"/>',
  shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
  music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  cube:'<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/>',
  chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'
};
const ico=(k,n)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]}</svg>`;
const sC={active:['var(--yellow)','#f5d97a29'],done:['var(--green)','#94e08a29'],planned:['var(--ov)','#8b8fa829']};

const el=id=>document.getElementById(id);
const statusOf=p=>['done','active','planned'][states.indexOf(p.status)];
const glyph={homelab:'stack',nas:'cube',core:'stack',portfolio:'globe',vpn:'shield',mobile:'bell',jellyfin:'music',minecraft:'cube',archive:'stack',polarcentre:'globe',backend:'stack',pc:'chip',ha:'globe'};
const symbol=p=>glyph[p.id]||(p.area==='Embedded'?'chip':'globe');
const color=p=>'var(--'+['mauve','teal','blue','peach','pink','sky','green','yellow'][projects.indexOf(p)%8]+')';
function overview(p){
 return `<div class="summary"><h2>Project objective</h2><p>${esc(config(p).objective||p.description)}</p>
 ${p.done.length?'<h2>Completed work</h2><ul>'+p.done.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':''}
 <h2>Engineering topics</h2><p>${esc(p.learning)}</p></div>`;
}
function card(p){
 const s=statusOf(p),n=entries.filter(e=>e.id===p.id).length;
 return `<a class="card proj" href="#project/${p.id}" style="--c:${color(p)}">
 <div class="top"><div class="tt"><span class="glyph">${ico(symbol(p),22)}</span><h3>${esc(p.title)}</h3></div>
 <span class="pill" style="color:${sC[s][0]};background:${sC[s][1]}">${s==='done'?'milestone':s}</span></div>
 <p>${esc(p.description)}</p><div class="chips"><span>${esc(p.area)}</span><span>${n} build ${n===1?'note':'notes'}</span><b>↗</b></div></a>`;
}
function drawList(filter){
 const list=projects.filter(p=>filter==='all'||statusOf(p)===filter);
 el('plist').innerHTML=list.map(card).join('');
 document.querySelectorAll('#filters button').forEach(b=>{
  b.setAttribute('aria-pressed',b.dataset.f===filter);
  b.onclick=()=>drawList(b.dataset.f);
 });
}
function route(){
 let [v,id,tab,filter]=location.hash.slice(1).split('/');
 const p=find(id);
 if(!['projects','home','journal','project'].includes(v)||(v==='project'&&!p))v='home';
 document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id===v));
 document.querySelectorAll('[data-v]').forEach(a=>a.dataset.v===(v==='project'?'projects':v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.title=(v==='project'?p.title:v==='home'?'Engineering portfolio':v[0].toUpperCase()+v.slice(1))+' · Secret Core';
 if(v==='journal')el('entries').innerHTML=timeline(entries,'',Number(id)||0)||'No build notes yet.';
 if(v==='project'){
   el('detail').innerHTML=project(p,tab==='log',filter);
   const menu=el('detail').querySelector('select');
   if(menu)menu.onchange=()=>location.hash=url(p,menu.value);
 }
 const target=v==='journal'&&id?document.querySelector('#entries details[open]'):v==='project'&&tab==='log'&&innerWidth<800?document.querySelector('.tabs'):null;
 if(target)target.scrollIntoView();else window.scrollTo(0,0);
}
async function start(){
 try{
  if(window.JOURNAL_TEXT)load(window.JOURNAL_TEXT);
  else{
   const r=await fetch('journal.md',{cache:'no-cache'});
   if(!r.ok)throw Error();
   load(await r.text());
  }
 }catch{warning='Journal unavailable. Use the standalone preview or open the site through a local web server.'}
 el('warning').textContent=warning;
 drawGoal();
 milestones();
 el('feat').innerHTML=projects.filter(p=>p.featured).slice(0,3).map(card).join('');
 drawList('all');
 el('tl').innerHTML=entries.slice(0,4).map((e,i)=>{
  const p=find(e.id);
  return `<li style="--c:${color(p)}"><span class="dot"></span><a class="row" href="#journal/${i}"><span class="date">${date(e)}</span><span class="rt">${esc(e.title)}${i?'':'<span class="new">new</span>'}</span><span class="tag">${ico(symbol(p),18)}${esc(p.title)}</span></a></li>`;
 }).join('');
 el('toggle').onclick=()=>{
  el('tl').hidden=!el('tl').hidden;
  el('toggle').setAttribute('aria-expanded',!el('tl').hidden);
 };
 addEventListener('hashchange',route);
 route();
}
start();
