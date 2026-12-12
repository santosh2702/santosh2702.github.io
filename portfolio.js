const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const elIcon=k=>'<svg aria-hidden="true"><use href="#'+k+'"/></svg>'
const theme=$('#theme'),root=document.documentElement,menu=$('#menu')
let light=root.classList.contains('day'),paint=()=>{}
function themeLabel(){
 theme.title=light?'Dark theme':'Light theme'
 theme.setAttribute('aria-label',theme.title)
 theme.innerHTML=elIcon(light?'moon':'sun')
 document.querySelector('meta[name=theme-color]').content=light?'#f8fbfa':'#090b0e'
}
themeLabel()
theme.onclick=()=>{
 light=!light;root.classList.toggle('day',light);themeLabel();paint(light)
 try{localStorage.setItem('portfolio-theme',light?'light':'dark')}catch{}
}
function nav(open){
 $('#bar').classList.toggle('open',open)
 menu.setAttribute('aria-label',open?'Close menu':'Open menu')
 menu.innerHTML=elIcon(open?'close':'hamburger')
 menu.setAttribute('aria-expanded',String(open))
}
menu.onclick=e=>{e.stopPropagation();nav(menu.getAttribute('aria-expanded')!=='true')}
document.addEventListener('click',()=>{if($('#bar').classList.contains('open'))nav(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#bar').classList.contains('open')){nav(false);menu.focus()}})
const links=all('nav a'),targets=links.map(a=>$(a.hash))
function highlight(){
 let i=targets.findLastIndex(el=>el.getBoundingClientRect().top<=innerHeight*.33)
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)i=targets.length-1
 links.forEach((a,k)=>{if(i===k)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
addEventListener('scroll',highlight,{passive:true});highlight()
const gh='https://github.com/santosh2702/'
const examples=[
 ['How is a PDF split up?','Each passage has up to 150 words. The final 30 words appear again in the next passage so a sentence at the boundary still has context.','Chunk size · 150 words<br>Overlap · 30 words'],
 ['What happened with a larger PDF?','The 5,216-word test file produced 44 searchable passages. A smaller 137-word test file produced two.','Ingestion test · 5,216 words / 44 chunks'],
 ['What does Hit@3 measure?','A retrieval counts as a hit when any of the first three results contains a relevant passage. This measures retrieval, separate from the quality of a generated answer.','Initial test · 14 hits / 15 questions']
]
const faq='<div class="examples"><h3>How I tested it</h3>'+examples.map(([q,a,f],i)=>'<details '+(i===0?'open':'')+'><summary>'+q+elIcon('plus')+'</summary><p>'+a+'</p><blockquote>'+f+'</blockquote></details>').join('')+'</div>'
const cases=[
 {title:'Document Q&A',style:'violet',url:gh+'production-ai-assistant',text:'<p>I built a FastAPI service that searches an uploaded PDF for passages relevant to a question. I wanted to check whether the right evidence was reaching the model.</p><h3>From upload to answer</h3><p><code>POST /documents/upload</code> extracts the text and splits it into overlapping passages. I encode each passage as a vector and store it in FAISS.</p><p><code>POST /ask-document</code> runs the same encoder on the question and retrieves three passages for the model to use as context.</p><div class="fact"><strong>14 / 15</strong><p>Questions with a relevant passage in the first three results on my initial offline test.</p></div>'+faq},
 {title:'AgentVerse',style:'blue',url:'https://agentverse-indol.vercel.app/',text:'<p>When I looked for an agent framework, I wanted to start with what the tool could do. I built a searchable map of frameworks and agents with profiles for each one.</p><h3>Explore by capability</h3><p>Search for a capability such as tool calling or code execution. Filter the results by category, drag the map to explore the matching nodes or switch to a list to scan their names.</p><h3>Inspect a tool</h3><p>Select a node to see its capabilities, supported models and project links. The profile opens alongside the explorer so you can keep the other options in view.</p>'},
 {title:'Multi-agent recruitment',style:'orange',text:'<p>I used LangGraph to split a recruiting workflow into stages. The agents share state so each stage can work with the evidence collected so far.</p><h3>Inside the workflow</h3><div class="examples">'+[
 ['Sourcing','The first stage organises candidate profiles against the role requirements.'],
 ['Screening','The screening step gathers relevant experience and skills for review.'],
 ['Ranking and review','A ranking step produces a proposed shortlist. The recruiter can inspect the reasoning and make changes before continuing.'],
 ['Interview simulation','The next stage uses the role and reviewed profile to prepare a practice interview.']
 ].map(([q,a],i)=>'<details '+(i?'':'open')+'><summary>'+q+elIcon('plus')+'</summary><p>'+a+'</p></details>').join('')+'</div><h3>Why a checkpoint?</h3><p>A reviewer can catch a missed qualification or challenge a ranking before it affects the next step.</p>'},
 {title:'RecruitNest',url:'https://recruitnestcs.com/',text:'<img src="images/recruitnest.webp" alt="RecruitNest Consulting homepage"><h3>Making service pages shareable</h3><p>I built a React site for candidates and employers, designed the database and managed the IT setup.</p><p>Recruiters needed to send people directly to individual service pages. I replaced hash URLs with ordinary page paths and configured deployment rewrites so a link opened in a new tab loads the right page.</p>'}
]
const projects=[
 ['RecruitNest','A recruiting website and database for candidates and employers.','Web',null,3],
 ['TubeChat','Ask a question about a YouTube video and jump to the timestamp supporting the answer. ChromaDB keeps follow-up questions scoped to that video.','AI & ML',gh+'youtube-qa-app'],
 ['Computer-use AI agent','A vision model reads each page and selects an action. Playwright runs it, and the agent can revise its approach if a step fails.','AI & ML'],
 ['AI workflow automation engine','A Python service plans tasks, chooses tools and carries structured results from step to step.','Backend'],
 ['Mini semantic search service','I indexed 384-dimensional embeddings with FAISS and checked how often the relevant passage ranked first or within the top three.','Backend'],
 ['FAQ chatbot','LangChain and LlamaIndex retrieve relevant FAQ entries, with a fallback for questions that the source material doesn’t cover.','AI & ML'],
 ['Customer churn prediction','I trained models on bank records to estimate churn, then investigated feature importance in a separate notebook.','AI & ML',gh+'Churnn'],
 ['HiveMind','Share a dream and explore its emotional themes.','Web','https://hivemind22.netlify.app/'],
 ['Khet AI · Fasal Ka Doctor','A crop-health demo that takes plant photos as input.','AI & ML','https://kisanfasal.netlify.app/'],
 ['ConsciousApp','A space for tracking moods and recording dreams.','Web',gh+'ConsciousApp'],
 ['ConnectSphere','A platform for matching people who want to share skills.','Web',gh+'ConnectSphere'],
 ['Reality Glitch Detector','An experiment in detecting visual anomalies.','AI & ML',gh+'Reality-glitch-detect/tree/main'],
 ['EarthSim','A population simulation project.','Backend',gh+'Population-simulation'],
 ['Movie & Series Website','A web interface for discovering films and TV series.','Web']
]
const study=$('#study'),modal=$('#case')
function external(url,label,classes='inline'){
 const repo=url.startsWith(gh)
 return '<a class="'+classes+'" href="'+url+'" rel="noopener" target="_blank">'+elIcon(repo?'github':'sphere')+(label||(repo?'Source code':'Live site'))+'</a>'
}
function showCase(i){
 const p=cases[i]
 study.innerHTML='<h2 id="casename">'+p.title+'</h2>'+(p.style?'<div class="picture '+p.style+'"></div>':'')+p.text+'<div class="caseactions">'+
 (p.url?external(p.url,p.url.startsWith(gh)?'View on GitHub':i===1?'Explore AgentVerse':'Visit RecruitNest','button primary'):'<a class="button primary" href="mailto:singh.santosh2702@gmail.com?subject=Recruitment%20agents">'+elIcon('mail')+'Discuss this project</a>')+'</div>'
 modal.showModal();modal.scrollTop=0
}
$('#dismiss').onclick=()=>modal.close()
modal.addEventListener('click',e=>{const r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right))modal.close()})
document.addEventListener('click',e=>{const b=e.target.closest('[data-case]');if(b)showCase(Number(b.dataset.case))})
const filters=['All','AI & ML','Backend','Web']
$('#filters').innerHTML=filters.map((k,i)=>'<button aria-pressed="'+(i===0)+'">'+k+'</button>').join('')
function renderArchive(k){
 $('#rows').innerHTML=projects.filter(p=>k==='All'||p[2]===k).map(([name,copy,kind,url,page])=>'<article class="entry"><div><h4>'+name+'</h4><p>'+copy+'</p></div>'+(url?external(url):page?'<button class="inline" data-case="'+page+'" aria-haspopup="dialog" aria-controls="case">Case study</button>':'')+'</article>').join('')
 all('#filters button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.textContent===k)))
}
all('#filters button').forEach(b=>b.onclick=()=>renderArchive(b.textContent))
renderArchive('All')
function showArchive(open){
 $('#archive').hidden=!open
 ;[$('#all'),$('#more')].forEach(b=>b.setAttribute('aria-expanded',String(open)))
 $('#all span').textContent=open?'Featured only':'All projects'
 $('#more').innerHTML=(open?'Hide archive':'More projects')+elIcon('chev')
 if(open){renderArchive('All');$('#archive').scrollIntoView({block:'start'});$('#filters button').focus({preventScroll:true})}
 else $('#works').scrollIntoView({block:'start'})
}
$('#all').onclick=$('#more').onclick=()=>showArchive($('#archive').hidden)
let message
$('#copy').onclick=async()=>{
 const feedback=$('#status')
 try{await navigator.clipboard.writeText($('.email a').textContent);feedback.textContent='Copied'}
 catch{const range=document.createRange();range.selectNodeContents($('.email a'));const sel=getSelection();sel.removeAllRanges();sel.addRange(range);feedback.textContent='Selected for copying'}
 clearTimeout(message);message=setTimeout(()=>feedback.textContent='',2600)
}
try{paint=drawField($('#field'),$('.fieldbar'));paint(light)}catch{
 $('.studio').innerHTML='<img src="images/art.webp" alt="Green particle knot">'
}
