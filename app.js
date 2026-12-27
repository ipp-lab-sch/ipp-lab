let lang='en';try{lang=localStorage.getItem('ipp-language')==='ko'?'ko':'en'}catch{};
const tr=(text)=>lang==='ko'?(koTranslations[text]||text):text;
const details={
modeling:["Process Modeling & Simulation","We develop rigorous process models to design and evaluate energy and chemical production systems, with particular focus on petrochemical processes, hydrogen production and resource recovery.",["Aspen HYSYS and Aspen Plus process simulation","gPROMS modeling and dynamic analysis","Process design and energy integration"]],
ai:["Artificial Intelligence & Digital Twins","We integrate AI techniques with process models for intelligent operation, control and industrial safety management.",["Machine learning and data-driven process modeling","Optimal operation and digital twins","AI-based hydrogen and ammonia safety management"]],
optimization:["Process Optimization","We seek sustainable and economically viable process configurations by evaluating engineering, energy and environmental trade-offs.",["GAMS mathematical optimization","Multi-objective process optimization","Techno-economic and environmental assessment (4E analysis)"]],
safety:["Computational Fluid Dynamics & Process Safety","We use numerical simulations and industrial engineering tools to analyze fluid behavior and address practical process safety challenges.",["ANSYS and CFD analysis","Hydrogen and ammonia flow and dispersion modeling","Pipeline safety and risk assessment"]]
};
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(isOpen))});
function route(scroll=true){let [page,topic]=location.hash.slice(1).split('/');if(!document.getElementById(page)||!document.getElementById(page).classList.contains('page'))page='home';document.querySelectorAll('.page').forEach(e=>e.hidden=e.id!==page);nav.querySelectorAll('a').forEach(e=>{let active=e.getAttribute('href')==='#'+page;e.classList.toggle('active',active);if(active)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current')});if(page==='research'){if(topic==='hydrogen')topic='modeling';if(topic==='carbon')topic='optimization';topic=details[topic]||topic==='projects'?topic:'modeling';const projects=topic==='projects';document.querySelector('#research-detail').hidden=projects;document.querySelector('#research-fields').hidden=projects;document.querySelector('#research-projects').classList.toggle('projects-only',projects);if(!projects){const [title,desc,items]=details[topic];document.querySelector('#research-detail').innerHTML='<div class="research-intro"><div><h2>'+tr(title)+'</h2><p>'+tr(desc)+'</p></div><ul>'+items.map(v=>'<li>'+tr(v)+'</li>').join('')+'</ul></div>'}document.querySelectorAll('.research-tabs a').forEach(a=>{const active=a.getAttribute('href')==='#research/'+topic;a.classList.toggle('active',active);active?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})};nav.classList.remove('open');menu.setAttribute('aria-expanded','false');document.title=(page==='home'?'IPP Lab.':document.getElementById(page).querySelector('h1').textContent+' | IPP Lab.')+' | '+tr('Soonchunhyang University');if(scroll)window.scrollTo({top:0,behavior:'instant'})}
window.addEventListener('hashchange',()=>route(true));
const degree=document.getElementById('degree'),apply=document.getElementById('email-apply');function mail(){const selected=degree.value==='phd';const degreeText=selected?'Ph.D.':"Master's";const koreanDegree=selected?'박사과정':'석사과정';const subject=lang==='ko'?('2027년 9월 '+koreanDegree+' 지원 – [지원자 이름]'):('Application for '+degreeText+' Position – September 2027 – [Applicant Name]');const body=lang==='ko'?('권휘웅 교수님께,\n\n안녕하세요. 2027년 9월 '+koreanDegree+' 입학을 희망하여 지원드립니다.\n\n감사합니다.\n[지원자 이름]'):('Dear Prof. Kwon,\n\nI am writing to apply for the '+degreeText+' position for the September 2027 intake.\n\nBest regards,\n[Applicant Name]');apply.href='mailto:khu3603@sch.ac.kr?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)}degree.addEventListener('change',mail);
let year='all';const search=document.querySelector('#pub-search'),yearBtns=document.querySelectorAll('.pub-years button');
function filterPubs(){let count=0;const query=search.value.trim().toLowerCase();document.querySelectorAll('#pub-list .pub').forEach(article=>{const match=(year==='all'||article.dataset.year===year)&&(article.textContent+' '+(article.dataset.bilingualSearch||'')).toLowerCase().includes(query);article.hidden=!match;if(match)count++});document.querySelector('#pub-count').textContent=lang==='ko'?(count===0?'검색 결과가 없습니다.':count+'편의 논문'):(count===0?'No matching articles':count+' article'+(count===1?'':'s'))}
yearBtns.forEach(btn=>btn.addEventListener('click',()=>{year=btn.dataset.year;yearBtns.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});filterPubs()}));search.addEventListener('input',filterPubs);

// Remember the exact English copy for reversible, in-place language switching.
const textEntries=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){
 const node=walker.currentNode, parent=node.parentElement, raw=node.nodeValue;
 if(!parent||parent.closest('script,style,#research-detail,#pub-count,.language-switch'))continue;
 if(parent.closest('#pub-list')&&!parent.closest('h3'))continue;
 const key=raw.trim();
 if(key&&Object.prototype.hasOwnProperty.call(koTranslations,key))textEntries.push([node,raw,key]);
}
const attrEntries=[];
document.querySelectorAll('[aria-label],[placeholder],[alt],meta[name="description"]').forEach(element=>{
 for(const attr of ['aria-label','placeholder','alt','content']){
  const val=element.getAttribute(attr);
  if(val&&Object.prototype.hasOwnProperty.call(koTranslations,val))attrEntries.push([element,attr,val]);
 }
});
document.querySelectorAll('#pub-list .pub').forEach(article=>{
 const title=article.querySelector('h3 a').textContent;
 const original=document.createElement('p');
 original.className='original-title';original.lang='en';original.textContent=title;original.hidden=true;
 article.querySelector('h3').after(original);
 article.dataset.bilingualSearch=title+' '+(koTranslations[title]||'');
});
function setLanguage(next,initial=false){
 lang=next==='ko'?'ko':'en';
 document.documentElement.lang=lang;
 try{localStorage.setItem('ipp-language',lang)}catch{}
 textEntries.forEach(([node,raw,key])=>node.nodeValue=lang==='ko'?raw.replace(key,koTranslations[key]):raw);
 attrEntries.forEach(([element,attr,val])=>element.setAttribute(attr,tr(val)));
 document.querySelectorAll('.original-title').forEach(e=>e.hidden=lang!=='ko');
 document.querySelectorAll('.language-switch button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.lang===lang)));
 route(initial);mail();filterPubs();
}
document.querySelectorAll('.language-switch button').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.lang)));
setLanguage(lang,true);
