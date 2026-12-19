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
function cards(list){return '<div class="grid">'+list.map(p=>{
 const i=projects.indexOf(p)%4;
 return `<a class="card" href="#project/${p.id}"><div class="lead"><svg viewBox="0 0 24 24" style="color:var(--i${i})" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">${icons[i]}</svg><div><h3>${esc(p.title)}</h3><small>${esc(p.area)}</small></div></div><p>${esc(p.description)}</p><div class="status s${states.indexOf(p.status)}">${p.status}<b>↗</b></div></a>`
 }).join('')+'</div>'}
function home(){return `<div class="hero"><div><small>Systems / Software / Embedded</small><h1>From microcontrollers<br>to home servers</h1><p>I’m building a home lab and an ESP32 laundry monitor. Here I document the hardware I choose, the code I write and what I learn when a test fails.</p><a class="cta" href="#projects">Explore projects　→</a></div>
<aside><small>Current focus</small><h2>Homelab foundation</h2><p>Turning a repurposed desktop into a virtualization host, a private storage server and a place to test new services.</p><div class="tags"><span>Virtualization</span><span>Networking</span><span>Private storage</span></div><a href="#project/homelab">Explore the homelab →</a></aside></div>
<div class="stats">${states.map((s,i)=>`<div class="s${i}"><small>${['Milestones','Active builds','Planned'][i]}</small><strong>${String(projects.filter(p=>p.status===s).length).padStart(2,'0')}</strong>${['Foundation established','Work underway','Future projects'][i]}</div>`).join('')}</div>
<div class="row"><h2>Featured projects</h2><a href="#projects">All projects →</a></div>${cards(projects.filter(p=>p.featured).slice(0,3))}<div class="row"><h2>Latest updates</h2><a href="#journal">Full journal →</a></div>${updates()}`}

const dialog=document.querySelector('dialog');
const config=p=>window.TOPICS[p.id]||{};
const url=(p,category='')=>'#project/'+p.id+'/log'+(category?'/'+encodeURIComponent(category):'');
const related=p=>entries.filter(e=>[p.id,...(config(p).related||[])].includes(e.id));
const iconPaths=[
 icons[0],icons[1],'<path d="M12 2l9 4v5q0 7-9 11-9-4-9-11V6z M8 12l3 3 5-6"/>',
 '<path d="M9 3h6v6H9z M12 9v4 M5 16v-3h14v3 M2 16h6v5H2z M16 16h6v5h-6z"/>'
];
const icon=i=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${iconPaths[i%4]}</svg>`;
const tags=list=>`<div class="tags">${list.map(t=>'<span>'+esc(t)+'</span>').join('')}</div>`;
const date=e=>new Date(e.date+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
function updates(){
 return '<div class="updates">'+entries.slice(0,3).map(e=>
  `<a href="#journal/${entries.indexOf(e)}"><small>${date(e)}</small><b>${esc(e.title)}</b><span>${esc(find(e.id).title)}</span><i>↗</i></a>`
 ).join('')+'</div>';
}
function timeline(list,selected='',open=0){
 return '<div class="timeline">'+list.map((e,i)=>`<details ${i===open?'open':''}>
 <summary><small>${date(e)} · ${esc(find(e.id).title)}</small><b>${esc(e.title)}</b>
 <div class="tags">${e.tags.map(t=>`<span class="${t===selected?'chosen':''}">${esc(t)}</span>`).join('')}</div></summary>
 ${e.body.map(t=>'<p>'+esc(t)+'</p>').join('')}
 <a href="#project/${e.id}">${esc(find(e.id).title)} · ${e.status} ↗</a></details>`).join('')+'</div>';
}
function openTopic(p,i){
 const c=config(p).cards[i];
 dialog.innerHTML=`<div class="lead">${icon(i)}<div><small>${esc(p.title)}</small><h2 id="topic-title">${esc(c.title)}</h2></div>
 <button class="close" aria-label="Close">×</button></div>
 <p>${esc(c.summary)}</p><div class="facts">${Object.entries(c.facts).map(([k,v])=>`<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('')}</div>
 <h3>How it works</h3><p>${esc(c.detail)}</p><h3>Testing and next steps</h3><p>${esc(c.next)}</p>
 <div class="actions"><a class="cta" href="${url(p,c.title)}">View ${esc(c.title)} build log</a><button>Back to overview</button></div>`;
 dialog.querySelectorAll('button').forEach(b=>b.onclick=()=>dialog.close());
 dialog.showModal();
 dialog.scrollTop=0;
}
dialog.onclick=e=>{
 const r=dialog.getBoundingClientRect();
 if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
};
function overview(p){
 const c=config(p);
 return `<small>Project objective</small><p class="objective">${esc(c.objective||p.description)}</p>
 ${c.cards?`<div class="topics">${c.cards.map((item,i)=>`<button data-card="${i}">${icon(i)}<b>${esc(item.title)}</b><span>${esc(item.summary)}</span></button>`).join('')}</div>`:''}
 ${p.done.length?`<h2>Completed work</h2><ul>${p.done.map(t=>'<li>'+esc(t)+'</li>').join('')}</ul>`:''}
 <h2>Engineering topics</h2><p>${esc(p.learning)}</p>`;
}
function project(p,log,filter){
 const c=config(p), all=related(p);
 const categories=[...new Set([...(c.cards||[]).map(t=>t.title),...all.flatMap(e=>e.tags)])];
 const active=categories.find(t=>encodeURIComponent(t)===filter)||'';
 const list=active?all.filter(e=>e.tags.includes(active)):all;
 const specs=c.specs||{'Area':p.area,'Build notes':all.length};
 const menu=log&&categories.length?`<select aria-label="Build log category"><option value="">All categories</option>${categories.map(t=>`<option ${t===active?'selected':''}>${esc(t)}</option>`).join('')}</select>`:'';
 const history=`<div class="heading"><h2>Development timeline</h2><span>${list.length} of ${all.length} ${all.length===1?'entry':'entries'}</span></div>
 ${list.length?timeline(list,active):'<p>No build notes yet. The next step is listed below.</p>'}`;
 return `<div class="project"><a href="#projects">← All projects</a>
 <div class="split"><aside class="spec"><small>${c.specs?'Hardware':'Project details'}</small>
 ${Object.entries(specs).map(([key,value])=>`<div class="fact"><span>${esc(key)}</span><b>${esc(value)}</b></div>`).join('')}
 ${c.tools?'<small>Technology</small>'+tags(c.tools):''}</aside>
 <div class="content"><div class="state s${states.indexOf(p.status)}">${p.status}</div><h1>${esc(p.title)}</h1><p>${esc(p.area)}${c.specs?' · Personal infrastructure & virtualization':''}</p>
 <div class="tabs"><a class="${!log?'active':''}" href="#project/${p.id}">Overview</a><a class="${log?'active':''}" href="${url(p)}">Build Log</a>${menu}</div>
 ${log?history:overview(p)}<aside class="next"><small>Next step · ${esc(p.title)}</small><p>${esc(p.next)}</p></aside></div></div></div>`;
}
function render(){
 const [page,id,tab,filter]=location.hash.slice(1).split('/');
 const p=find(id);
 const fromDialog=dialog.open;
 if(fromDialog)dialog.close();
 let html;
 if(page==='journal')html=`<h1>Build journal</h1><p>Field notes from the lab. <a href="${repo}/edit/main/journal.md">Edit on GitHub ↗</a></p>${timeline(entries,'',Number(id)||0)}`;
 else if(page==='projects')html='<h1>Projects</h1>'+states.map(s=>`<h2>${s}</h2>${cards(projects.filter(p=>p.status===s))}`).join('');
 else if(page==='project'&&p)html=project(p,tab==='log',filter);
 else html=home();
 main.innerHTML=(warning?'<p role="alert">'+warning+'</p>':'')+html;
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(page==='project'?'projects':page||'overview')));
 document.title=main.querySelector('h1').innerText.split('\n')[0]+' · Secret Core';
 main.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>openTopic(p,Number(b.dataset.card)));
 const menu=main.querySelector('select');
 if(menu){
  menu.onchange=()=>location.hash=url(p,menu.value);
  if(filter||fromDialog)menu.focus({preventScroll:true});
 }
 const target=page==='journal'&&id?main.querySelector('details[open]'):tab==='log'&&innerHeight<740?main.querySelector('.tabs'):null;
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
 }catch{warning='Journal unavailable. Use the standalone preview or open the site through a web server.'}
 window.addEventListener('hashchange',render);
 render();
}
start();
