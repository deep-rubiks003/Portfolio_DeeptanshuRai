(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const site=$('#home'),casePage=$('#case-view'),nav=$('.nav nav'),menu=$('.menu');
const titles={home:'Home','home-work':'Projects',journey:'Journey',work:'Work',about:'About',contact:'Contact','about-journey':'Process',beyond:'Beyond product',experience:'Experience',leadership:'Leadership',achievements:'Achievements',credentials:'Credentials'};
const about=['about','about-journey','beyond','experience','leadership','achievements','credentials'];
let current='',activeStep=0;
const getRoute=()=>{try{return decodeURIComponent(location.hash.slice(1)||'home')}catch{return 'home'}};
function valid(id){return Object.hasOwn(titles,id)||id.startsWith('case/')&&projects.some(p=>p.id===id.slice(5))}
function setPage(id,scroll=true){
 if(!valid(id))id='work';
 const isCase=id.startsWith('case/');const landingAnchor=id==='home-work'?'home-work':id==='journey'?'experience':null;const isLanding=id==='home'||!!landingAnchor;current=id;
 // Reveal actual case before any hash/history operations or motion.
 if(isCase){const p=projects.find(p=>p.id===id.slice(5));site.hidden=true;casePage.hidden=false;p.pending?renderPending(p):renderCase(p)}
 else{
  casePage.hidden=true;site.hidden=false;
  $$('#home > section').forEach(x=>x.hidden=!(isLanding?x.dataset.page==='home':id==='about'?about.includes(x.id):x.id===id||x.dataset.page===id));
  document.title=id==='home'?'Deeptanshu Rai - Product Portfolio':titles[id]+' | Deeptanshu Rai';
 }
 const active=isCase?'work':id==='home-work'?'home':about.includes(id)?'about':id;
 $$('.nav nav a').forEach(a=>{let yes=a.getAttribute('href')==='#'+active;a.classList.toggle('active',yes);yes?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 nav.classList.remove('open');menu.setAttribute('aria-expanded','false');
 if(landingAnchor){document.getElementById(landingAnchor)?.scrollIntoView({behavior:window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches?"auto":"smooth",block:"start"})}else if(scroll)window.scrollTo(0,0);
 const page=isCase?casePage:site;
 page.classList.remove('route-enter');void page.offsetWidth;page.classList.add('route-enter');
 updateProgress();
 observeContent();
}
let observer=null;
function observeContent(){
 if(!('IntersectionObserver' in window))return;
 if(observer)observer.disconnect();
 observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('arrived');observer.unobserve(entry.target)}}),{threshold:.08});
 const view=casePage.hidden?site:casePage;
 view.querySelectorAll('.large-project,.bento-card,.exp-row,.lead-card,.award,.credential,.beyond-card,.case-block,.case-art,.case-metrics,.journey-panel,.portrait-placeholder').forEach(node=>{if(!node.closest('[hidden]')){node.classList.remove('arrived');observer.observe(node)}});
}
function go(id){if(!valid(id))return;setPage(id);if(getRoute()!==id){try{history.pushState(null,'','#'+id)}catch{try{location.hash='#'+id}catch{}}}}
document.addEventListener('click',ev=>{const a=ev.target.closest('a[href^="#"]');if(!a||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;const id=a.getAttribute('href').slice(1);if(!valid(id))return;ev.preventDefault();go(id)});
window.addEventListener('popstate',()=>{if(getRoute()!==current)setPage(getRoute())});
window.addEventListener('hashchange',()=>{if(getRoute()!==current)setPage(getRoute())});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
function updateProgress(){const full=document.documentElement.scrollHeight-window.innerHeight;$('.reading-progress').style.width=(full>0?Math.min(100,window.scrollY/full*100):0)+'%'}
window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress);
$('#home-projects').innerHTML=['coox','retention','kpi','porter','payflow','makhana'].map(id=>bentoCard(projects.find(x=>x.id===id))).join('');
const stages=[
 ['Frame','What problem would actually matter?','Start with the user, the business outcome and the constraint. Separate the symptom from the problem.','Problem statement · Success criteria'],
 ['Discover','What is the evidence?','Listen to users, inspect existing flows and compare alternatives. Look for patterns instead of isolated opinions.','Interviews · Journey maps · Competitor research'],
 ['Diagnose','Where is the friction?','Use data to locate drop-offs, segments and unusual behavior. Decide what can and cannot be inferred from the evidence.','SQL · Funnel analysis · Cohorts'],
 ['Decide','What should we solve first?','Compare options, define trade-offs and prioritize the smallest intervention that addresses the problem.','Prioritization · PRD · Business model'],
 ['Build','How can we test it?','Turn the decision into a workflow, prototype or system design. Consider data, integrations and edge cases.','Prototype · System design · Instrumentation'],
 ['Learn','Did the decision work?','Measure outcomes against the baseline, check guardrails and use the findings to decide whether to iterate or stop.','Metrics · Pilot design · Learning']
];
function journey(i){activeStep=i;$('#journey-steps').innerHTML=stages.map((x,j)=>'<button type="button" data-step="'+j+'" aria-pressed="'+(i===j)+'" class="'+(i===j?'selected':'')+'"><span>'+String(j+1).padStart(2,'0')+'</span>'+x[0]+'</button>').join('');let x=stages[i];$('#journey-panel').innerHTML='<div><h3>'+x[1]+'</h3><p>'+x[2]+'</p></div><p class="journey-artifacts">'+x[3]+'</p>'}
$('#journey-steps').addEventListener('click',ev=>{let b=ev.target.closest('button[data-step]');if(b){journey(Number(b.dataset.step));$('#journey-steps').querySelector('.selected')?.focus()}});
journey(0);
$('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('d_rai@ee.iitr.ac.in');$('#copy-email').textContent='Copied!';setTimeout(()=>$('#copy-email').textContent='Copy',1800)}catch{const range=document.createRange();range.selectNodeContents($('.contact-email strong'));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);$('#copy-email').textContent='Select & copy'}});
$('#note-form').addEventListener('submit',ev=>{ev.preventDefault();const subject=$('#note-topic').value+' - '+$('#note-name').value;const body=$('#note-text').value+'\n\nFrom: '+$('#note-name').value+'\nEmail: '+$('#note-email').value;location.href='mailto:d_rai@ee.iitr.ac.in?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)});
setPage(getRoute(),false);
})();
