const projects=window.PORTFOLIO.projects, states=['Milestone complete','In progress','Planned'];
const main=document.querySelector('main');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const repo='https://github.com/secretcoreserver/secretcoreserver.github.io';
const find=id=>projects.find(p=>p.id===id);
const icons=['<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6h2M6 17h2"/>','<ellipse cx="12" cy="5" rx="9" ry="4"/><path d="M3 5v14c0 5 18 5 18 0V5M3 12c0 5 18 5 18 0"/>','<rect x="2" y="3" width="20" height="15" rx="2"/><path d="M12 18v4M7 22h10"/>','<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>'];
let entries=[],warning='';
function load(text){
 const blocks=text.replaceAll('\r','').split(/^## /m).slice(1);
 for(const block of blocks){
  const [head,...lines]=block.trim().split('\n');
  const [date,id,status,title]=head.split('|').map(s=>s.trim());
  const body=lines.join('\n').trim().split(/\n\s*\n/);
  if(!find(id)||!states.includes(status)||!title||!/^\d{4}-\d\d-\d\d$/.test(date)||!body[0]){warning='Check the journal entry format. A note was skipped.';continue}
  entries.push({date,id,status,title:esc(title),body:body.map(esc)});
 }
 entries.sort((a,b)=>b.date.localeCompare(a.date));
 for(const p of projects){
  const latest=entries.find(e=>e.id===p.id);
  if(latest){p.status=latest.status;p.next=latest.body.find(t=>t.startsWith('Next: '))?.slice(6)||p.next}
 }
}
function cards(list){return '<div class="grid">'+list.map(p=>{
 const i=projects.indexOf(p)%4;
 return `<a class="card" href="#project/${p.id}"><div class="lead"><svg viewBox="0 0 24 24" style="color:var(--i${i})" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">${icons[i]}</svg><div><h3>${p.title}</h3><small>${p.area}</small></div></div><p>${p.description}</p><div class="status s${states.indexOf(p.status)}">${p.status}<b>↗</b></div></a>`
 }).join('')+'</div>'}
function notes(list){return list.map(e=>`<article><small>${e.date} · <a href="#project/${e.id}">${find(e.id).title}</a> · ${e.status}</small><h3>${e.title}</h3>${e.body.map(t=>'<p>'+t+'</p>').join('')}</article>`).join('')||'<p>No build notes yet.</p>'}
function home(){return `<div class="hero"><div><small>Systems / Software / Embedded</small><h1>Building systems.<br>Learning how they work.</h1><p>I'm documenting my home server, embedded devices and the software that connects them. These are the experiments, mistakes and fixes behind each build.</p><a class="cta" href="#projects">Explore projects　→</a></div>
<aside><small>Current focus</small><h2>Homelab foundation</h2><p>Turning a repurposed desktop into a virtualization host, a private storage server and a place to test new services.</p><div class="tags"><span>Virtualization</span><span>Networking</span><span>Private storage</span></div><a href="#project/homelab">Read project notes →</a></aside></div>
<div class="stats">${states.map((s,i)=>`<div class="s${i}"><small>${['Milestones','Active builds','Planned'][i]}</small><strong>${String(projects.filter(p=>p.status===s).length).padStart(2,'0')}</strong>${['Foundation established','Work underway','Future projects'][i]}</div>`).join('')}</div>
<div class="row"><h2>Featured projects</h2><a href="#projects">All projects →</a></div>${cards(projects.slice(0,3))}<div class="row"><h2>Latest updates</h2><a href="#journal">Full journal →</a></div>${notes(entries.slice(0,3))}`}
function render(){
 const [page,id]=location.hash.slice(1).split('/');
 const p=find(id);
 let html;
 if(page==='journal')html=`<h1>Build journal</h1><p>Field notes from the lab. <a href="${repo}/edit/main/journal.md">Edit on GitHub ↗</a></p>${notes(entries)}`;
 else if(page==='projects')html='<h1>Projects</h1>'+states.map(s=>`<h2>${s}</h2>${cards(projects.filter(p=>p.status===s))}`).join('');
 else if(page==='project'&&p)html=`<div class="detail"><a href="#projects">← All projects</a><h1>${p.title}</h1><small>${p.area} · ${p.status}</small><p>${p.description}</p>${p.done.length?'<h2>Completed work</h2>'+p.done.map(t=>'<p>✓ '+t+'</p>').join(''):''}<h2>Engineering topics</h2><p>${p.learning}</p><aside><small>Next step</small><p>${p.next}</p></aside><h2>Build journal</h2>${notes(entries.filter(e=>e.id===id))}</div>`;
 else html=home();
 main.innerHTML=(warning?'<p role="alert">'+warning+'</p>':'')+html;
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(page==='project'?'projects':page||'overview')));
 document.title=main.querySelector('h1').innerText.split('\n')[0]+' · Secret Core';window.scrollTo(0,0)
}
async function start(){
 try{const r=await fetch('journal.md',{cache:'no-cache'});if(!r.ok)throw Error();load(await r.text())}
 catch{warning='Journal unavailable. Open the published site or use a local web server to load updates.'}
 window.addEventListener('hashchange',render);render()
}
start()
