const routes = ['home','projects','nirv','notes','about'];
function route(){const name=location.hash.slice(1);const current=routes.includes(name)?name:'home';for(const id of routes){document.getElementById(id).hidden=id!==current;const nav=document.querySelector(`[data-nav="${id}"]`);if(nav){if(id===current)nav.setAttribute('aria-current','page');else nav.removeAttribute('aria-current')}}document.title=current==='home'?'Abhishek — Research & Engineering':`${{projects:'Things I’ve made',nirv:'Project Nirv',notes:'Notes',about:'About me'}[current]} — Abhishek`;window.scrollTo(0,0)}
window.addEventListener('hashchange',route);route();
const list=document.getElementById('project-list');
for(const project of window.portfolioProjects || []){
  const entry=document.createElement('details'); entry.className='project-entry';
  const summary=document.createElement('summary');
  const name=document.createElement('strong'); name.textContent=project.title;
  const desc=document.createElement('span'); desc.textContent=project.summary;
  const status=document.createElement('span'); status.className='project-status'; status.textContent=project.status;
  summary.append(name,desc,status); entry.append(summary);
  const body=document.createElement('div'); body.className='project-detail'; const details=document.createElement('p'); details.textContent=project.details; body.append(details);
  if(project.github){try{const url=new URL(project.github);if(url.protocol==='https:'&&url.hostname==='github.com'){const link=document.createElement('a');link.href=url.href;link.textContent='View on GitHub';link.target='_blank';link.rel='noopener noreferrer';link.className='small-link';body.append(link)}}catch(e){}}
  entry.append(body);list.append(entry);
  if(project.featured)document.getElementById('featured-list').append(entry.cloneNode(true));
}
if(list.children.length)document.getElementById('project-empty').hidden=true;
if(document.getElementById('featured-list').children.length)document.getElementById('featured-empty').hidden=true;

