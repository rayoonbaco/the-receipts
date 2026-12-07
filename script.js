'use strict';
const audiences={
 consulting:{eyebrow:'DISCOVERY + PROTOTYPE CAPACITY',title:'A tangible starting point for your client conversation.',text:'I could help investigate a workflow, shape a demo and document its boundaries—giving your specialists something concrete to evaluate and take forward.',link:'readiness',label:'Explore the readiness example'},
 small:{eyebrow:'PRACTICAL AI ADOPTION',title:'Begin with one task you already understand.',text:'We could organize a recurring spreadsheet or paperwork task, build a small review tool and practice using it. A first pilot would measure usefulness before making claims about savings.',link:'main-street',label:'Explore the fictional business demonstration'},
 larger:{eyebrow:'BUSINESS ANALYSIS + DECISION SUPPORT',title:'Make a departmental question easier to answer.',text:'I could work with your analysts and subject experts to map reports, expose missing information and prototype a focused briefing or review workflow alongside your existing systems.',link:'scout',label:'Explore the executive briefing example'},
 university:{eyebrow:'APPLIED AI LEARNING',title:'Give learners something to build, question and improve.',text:'I could help create practical demonstrations, explain technical ideas in plain language and shape exercises that make source checking and human judgment part of learning.',link:'technobabble',label:'Explore the language-learning prototype'},
 research:{eyebrow:'RESEARCH INTERFACES + EXPERIMENTS',title:'Make the question and its evidence inspectable.',text:'I could help organize scattered sources, build an experimental interface and compare candidate approaches. Domain experts would retain responsibility for scientific interpretation and validation.',link:'site-insight',label:'Explore the terrain research'}
};
document.querySelectorAll('[data-audience]').forEach(button=>button.addEventListener('click',()=>{
 const a=audiences[button.dataset.audience];
 document.querySelectorAll('[data-audience]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 const panel=document.getElementById('audience-content');
 panel.innerHTML=`<p class="eyebrow">${a.eyebrow}</p><h3>${a.title}</h3><p>${a.text}</p><a href="portfolio.html#${a.link}">${a.label}</a>`;
}));
const records=[...document.querySelectorAll('.project-record')];
const search=document.getElementById('search');
let selected='all';
function filter(){
 const q=(search?.value||'').toLowerCase().trim();let n=0;
 records.forEach(r=>{const match=(selected==='all'||r.dataset.tags.split(' ').includes(selected))&&(!q||r.textContent.toLowerCase().includes(q)||r.dataset.tags.includes(q));r.hidden=!match;if(match)n++;});
 const count=document.getElementById('result-count');if(count)count.textContent=`${n} of ${records.length} project records shown. Open a row for the evidence and limitations.`;
 const empty=document.getElementById('no-results');if(empty)empty.hidden=n!==0;
}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{selected=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));filter();}));
search?.addEventListener('input',filter);
document.getElementById('reset-search')?.addEventListener('click',()=>{search.value='';selected='all';document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter==='all')));filter();search.focus();});
function openHash(){
 if(!records.length)return;
 let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
 const aliases={'clause-field':'housing','monahinga-site-insight':'site-insight','lenovo-cra':'cra','bill-xray-next':'bill-xray'};
 const target=document.getElementById(aliases[id]||id);
 if(target?.classList.contains('project-record')){
  selected='all';if(search)search.value='';document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter==='all')));filter();target.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
 }
}
if(records.length){filter();openHash();window.addEventListener('hashchange',openHash);}
