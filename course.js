{
const $=i=>document.getElementById(i), app=$('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ref=h=>String(h??'').replace(/\[\[(\d+)\]\]/g,'<a href="#sources">[$1]</a>');
const LEVELS=[['Beginner','Write one good line'],['Intermediate','Run a campaign'],['Advanced','Shape the product']];
const LIST=window.COURSE.sort((a,b)=>a.order-b.order), KEY='nimbu-course-1';
let S={L:{}}, cur=null, step=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}window.claude?.hot?.snapshot(()=>S)};
const LS=l=>S.L[l.id]??={step:0,b:{},seen:{}};
const BS=(l,i,j)=>LS(l).b[l.steps[i].id+j]??={};
const HYPE=/(?<!\b(?:no|not|avoid|without|never|say)\s*)(?<!["'“‘])\b(best|world[- ]class|amazing|luxur(?:y|ious)|ultimate|unforgettable|perfect|unmatched|finest|paradise|stunning|beautiful|breathtaking|hassle[- ]free|seamless)\b/i;
const pr=x=>`aria-pressed="${!!x}"`, fb=(ok,h)=>`<div class="fb hit ${ok?'good':''}" role="status"><p>${ref(h)}</p></div>`;
const dot=s=>/[.?!…]['"”]?(<\/[a-z]+>)*$/.test(s)?s:s+'.';
const len=s=>[...(s||'').trim()].length;

/* Each block: html(d,s) draws it, act(d,s,action,arg) handles a tap, done(d,s) says when it is finished. */
const B={
text:{html:d=>ref(d.html)},
big:{html:d=>`<p class="big">${ref(d.html)}</p>`},
compare:{html:d=>`<div class="two2">${['a','b'].map(k=>`<div class="ab ${d.win===k?'win':''}"><h3>${d[k].label}</h3><p>${ref(d[k].html)}</p></div>`).join('')}</div>${d.note?`<p class="note" style="margin-top:10px">${ref(d.note)}</p>`:''}`},
bars:{html:d=>{const m=Math.max(...d.rows.map(r=>r[1]));return `<h3 style="margin-bottom:12px">${d.title}</h3>${d.rows.map(r=>`<div class="bar"><span>${r[0]}</span><b>${r[2]??r[1]}</b><i style="width:${r[1]/m*100}%"></i></div>`).join('')}${d.note?`<p class="note">${ref(d.note)}</p>`:''}`}},
screen:{
 html(d,s){s.seen??={};s.on??={};const n=Object.keys(s.seen).length,N=d.lines.length;
  return `<div class="phone k-${d.kind}"><div class="screen">${d.scene&&window.SCENES[d.scene]?window.SCENES[d.scene]():''}<div class="top"><b>${d.title}</b><span>${d.sub||''}</span></div><div class="lines">${d.lines.map((l,i)=>`<button data-a="flip" data-x="${i}" ${pr(s.on[i])}>${l[2]?`<small>${l[2]}</small>`:''}${s.on[i]?l[1]:l[0]}</button>`).join('')}</div>${d.foot?`<div class="foot"><span>${d.foot[0]}</span>${d.foot[1]?`<i>${d.foot[1]}</i>`:''}</div>`:''}</div></div>${n>=N&&d.cue!==0?`<p class="cue" role="status">All ${N} opened. Scroll down.</p>`:`<p class="cue">${n} of ${N} opened</p>`}`},
 act(d,s,a,x){s.on[x]=!s.on[x];s.seen[x]=1},done:(d,s)=>Object.keys(s.seen||{}).length>=d.lines.length},
pick:{
 html(d,s){return `<h3>${ref(d.q)}</h3><div class="opts">${d.opts.map((o,i)=>`<button data-a="p" data-x="${i}" ${pr(s.p===i)} class="${s.p===i?(o.ok?'right':'wrong'):''}">${o.t}</button>`).join('')}</div>${s.p==null?'':fb(d.opts[s.p].ok,(d.opts[s.p].ok?'<strong>Yes.</strong> ':'')+d.opts[s.p].why+(d.opts[s.p].ok?'':' <strong>Try another.</strong>'))}`},
 act(d,s,a,x){s.p=+x},done:(d,s)=>!!d.opts[s.p]?.ok},
explore:{
 html(d,s){s.i??=0;s.seen??={};s.seen[s.i]=1;const o=d.options[s.i];
  return `${d.q?`<h3>${ref(d.q)}</h3>`:''}<div class="pick">${d.options.map((o,i)=>`<button data-a="e" data-x="${i}" ${pr(s.i===i)}>${o.name}</button>`).join('')}</div><ol class="ladder hit" aria-live="polite">${o.rows.map(r=>`<li><small>${r[0]}</small><b class="${r[2]?'hl':''}">${ref(r[1])}</b></li>`).join('')}</ol>${o.note?`<p style="margin-top:12px">${ref(o.note)}</p>`:''}`},
 act(d,s,a,x){s.i=+x},done:(d,s)=>Object.keys(s.seen||{}).length>=d.options.length},
ladder:{
 html(d,s){s.w??=0;s.r??={};const w=d.who[s.w],a=s.r[s.w],ok=a===s.w,q='<small>So what? What it lets this traveller do</small>';
  return `<div class="pick">${d.who.map((v,i)=>`<button data-a="w" data-x="${i}" ${pr(s.w===i)}>${v.name}</button>`).join('')}</div><ol class="ladder hit"><li><small>Feature</small><b>${d.feature}</b></li>`+(ok?`<li>${q}<b>${w.do}</b></li><li><small>So what? How that feels</small><b>${w.feel}</b></li><li><small>The line you could write</small><b class="hl">${w.line}</b></li>`:
  `<li>${q}<div class="opts">${d.who.map((v,i)=>`<button data-a="r" data-x="${i}" class="${a===i?'wrong':''}">${v.do}</button>`).join('')}</div>${a!=null?'<small>True, but another traveller would care about that more. Try again.</small>':''}</li>`)+'</ol>'},
 act(d,s,a,x){a==='w'?s.w=+x:s.r[s.w]=+x},done:(d,s)=>d.who.every((_,i)=>s.r?.[i]===i)},
build:{
 html(d,s){s.p??={};const all=d.parts.every((p,i)=>s.p[i]!=null),ok=d.parts.every((p,i)=>p.opts[s.p[i]]?.ok),line=d.parts.map((p,i)=>p.opts[s.p[i]]?.t).filter(Boolean).join(d.join??' ');
  return `<p>${ref(d.context)}</p><p class="built">${line||'Your line will appear here.'}</p>${d.parts.map((p,i)=>`<h3>${i+1}. ${p.label}</h3><div class="opts">${p.opts.map((o,j)=>`<button data-a="b${i}" data-x="${j}" ${pr(s.p[i]===j)}>${o.t}</button>`).join('')}</div>${s.p[i]==null?'':`<div class="fb ${p.opts[s.p[i]].ok?'good':''} ${s.last===i?'hit':''}"><p>${ref(p.opts[s.p[i]].why)}</p></div>`}`).join('')}${!all?'':ok?`<div class="hit" style="scroll-margin-bottom:16px"><p class="big">"${line}"</p><p style="margin-top:12px">${ref(d.end)}</p></div>`:'<p class="hit"><strong>At least one part is still weak. Swap it and see what changes.</strong></p>'}`},
 act(d,s,a,x){s.last=+a.slice(1);s.p[s.last]=+x},done:(d,s)=>d.parts.every((p,i)=>p.opts[s.p?.[i]]?.ok)},
judge:{
 html(d,s){s.i??=0;s.a??={};const c=d.cards[s.i],a=s.a[s.i],lab=[d.no||'Breaks its promise',d.yes||'Keeps its promise'];
  if(!c){const n=d.cards.filter((c,j)=>!!s.a[j]===!!c.ok).length;return `<div class="fb good topit"><p><strong>You judged ${n} of ${d.cards.length} correctly.</strong> ${ref(d.end)}</p></div><button class="btn ghost" data-a="again">Go through them again</button>`}
  return `<p class="note topit" style="margin:0 0 6px">${s.i+1} of ${d.cards.length}</p>${c.fact?`<div class="fact"><strong>${d.factLabel||'Fact sheet'}</strong><br>${ref(c.fact)}</div>`:''}<div class="promise ${c.fact?'':'lone'}">${c.line}</div><div class="two">${[1,0].map(v=>`<button data-a="v" data-x="${v}" ${pr(a===v)} ${a!=null?'disabled':''}>${lab[v]}</button>`).join('')}</div>${a==null?'':fb(a===+!!c.ok,`<strong>${a===+!!c.ok?'Correct.':'The answer is "'+lab[+!!c.ok]+'".'}</strong> ${c.why}`)+`<button class="btn" data-a="more">${s.i+1<d.cards.length?'Next one':'See how you did'}</button>`}`},
 act(d,s,a,x){if(a==='v')s.a[s.i]=+x;else if(a==='more'){s.i++;if(s.i>=d.cards.length)s.fin=1;return 'top'}else{s.i=0;s.a={};return 'top'}},done:(d,s)=>!!s.fin},
sort:{
 html(d,s){s.i??=0;s.a??={};const c=d.items[s.i],a=s.a[s.i];
  if(!c){const n=d.items.filter((c,j)=>s.a[j]===c.bin).length;return `<h3 class="topit">You sorted ${n} of ${d.items.length} correctly</h3><div class="two2" style="margin:14px 0">${d.bins.map((b,k)=>`<div class="ab"><h3>${b}</h3><p>${d.items.filter(c=>c.bin===k).map(c=>c.t).join('<br><br>')}</p></div>`).join('')}</div>${d.end?`<p>${ref(d.end)}</p>`:''}<button class="btn ghost" data-a="again">Sort them again</button>`}
  return `<h3 class="topit">${ref(d.q)}</h3><p class="note" style="margin:6px 0">${s.i+1} of ${d.items.length}</p><div class="promise lone">${c.t}</div>${a==null?`<div class="bins">${d.bins.map((b,k)=>`<button data-a="s" data-x="${k}">${b}</button>`).join('')}</div>`:fb(a===c.bin,`<strong>${a===c.bin?'Correct.':'The answer is "'+d.bins[c.bin]+'".'}</strong> ${c.why}`)+`<button class="btn" data-a="more">${s.i+1<d.items.length?'Next one':'See the result'}</button>`}`},
 act(d,s,a,x){if(a==='s')s.a[s.i]=+x;else if(a==='more'){s.i++;if(s.i>=d.items.length)s.fin=1;return 'top'}else{s.i=0;s.a={};return 'top'}},done:(d,s)=>!!s.fin},
order:{
 html(d,s){s.k??=0;const n=d.items.length,mix=d.items.map((_,i)=>i).sort((a,b)=>((a*7+3)%11)-((b*7+3)%11)||a-b);
  return `<h3>${ref(d.q)}</h3><ol class="order">${d.items.slice(0,s.k).map((t,i)=>`<li>${i+1}. ${t}</li>`).join('')}</ol>${s.k<n?`<p class="note">Tap what comes ${s.k?'next':'first'}.</p><div class="opts">${mix.filter(i=>i>=s.k).map(i=>`<button data-a="o" data-x="${i}" class="${s.bad===i?'wrong':''}">${d.items[i]}</button>`).join('')}</div>${s.bad!=null?fb(0,d.hint||'Not yet. What has to happen before that?'):''}`:fb(1,d.end)}`},
 act(d,s,a,x){if(+x===s.k){s.k++;s.bad=null}else s.bad=+x},done:(d,s)=>s.k>=d.items.length},
funnel:{/* sliders: stages with counts, prints the rate from each stage to the next */
 html(d,s){s.v??=d.stages.map(x=>x.value);const v=s.v,m=v[0]||1;
  return `<h3 style="margin-bottom:10px">${d.title}</h3>${d.stages.map((x,i)=>`<div class="bar"><label for="${d.key}f${i}">${x.name}</label><b data-n="${i}">${v[i].toLocaleString('en-IN')}</b><i data-w="${i}" style="width:${v[i]/m*100}%"></i></div>${i?`<p class="note" style="margin:-6px 0 0" data-r="${i}">${B.funnel.rate(d,v,i)}</p><input type="range" id="${d.key}f${i}" data-f="${i}" min="0" max="${v[i-1]}" step="${x.step||1}" value="${v[i]}">`:''}`).join('')}${d.note?`<p class="note">${ref(d.note)}</p>`:''}`},
 rate:(d,v,i)=>`${d.stages[i].rate||'Rate'}: <strong>${v[i-1]?(v[i]/v[i-1]*100).toFixed(1):'0.0'}%</strong>`,
 slide(d,s,i,x,el){s.v[i]=+x;for(let k=i+1;k<s.v.length;k++)s.v[k]=Math.min(s.v[k],s.v[k-1]);s.moved=1;
  s.v.forEach((n,k)=>{el.querySelector(`[data-n="${k}"]`).textContent=n.toLocaleString('en-IN');el.querySelector(`[data-w="${k}"]`).style.width=n/(s.v[0]||1)*100+'%';if(k){const f=el.querySelector(`[data-f="${k}"]`);f.max=s.v[k-1];f.value=n;el.querySelector(`[data-r="${k}"]`).innerHTML=B.funnel.rate(d,s.v,k)}})},
 done:(d,s)=>!!s.moved},
write:{
 html(d,s){s.t??={};s.m??={};s.c??={};return d.tasks.map((t,i)=>`<div class="task"><h3>${t.who}</h3><p style="margin:6px 0 10px">${t.label||'Fact sheet'}: <strong>${ref(t.fact)}</strong></p><label for="${d.key}t${i}">${t.ask||'Your line'}</label><textarea id="${d.key}t${i}" data-t="${i}" rows="${t.rows||2}" class="grow">${esc(s.t[i]||'')}</textarea><div class="meta"><span data-h="${i}" role="status"></span><span data-c="${i}"></span></div><button class="btn" data-a="m" data-x="${i}" ${s.m[i]?'hidden':''}></button>${s.m[i]?`<div class="${s.last==i?'hit':''}"><div class="fb"><p>Strong: <strong>${t.strong}</strong></p>${t.weak?`<p>Weak: <strong>${dot(t.weak)}</strong> ${t.why}</p>`:''}</div><p style="margin:0">Now read your own version again. Edit it until you can tick each one.</p><ul class="checks">${t.checks.map((c,j)=>`<li><label><input type="checkbox" id="${d.key}c${i}-${j}" data-k="${i}-${j}" ${s.c[i+'-'+j]?'checked':''}>${c}</label></li>`).join('')}</ul></div>`:''}</div>`).join('')+`<p><button class="btn ghost" data-a="copy">Copy my writing</button> <span class="note" data-copied role="status"></span></p>`},
 hint(d,s,i,el){const t=d.tasks[i],lim=t.limit||d.limit,v=s.t[i]||'',n=len(v),h=HYPE.exec(v),min=t.min||12,ok=n>=min&&n<=lim,b=el.querySelector(`[data-a=m][data-x="${i}"]`);
  el.querySelector(`[data-c="${i}"]`).textContent=`${n} of ${lim}`;
  el.querySelector(`[data-h="${i}"]`).textContent=[n>lim?`Cut ${n-lim} to fit.`:'',h?`Is "${h[0]}" an opinion here? What fact could replace it?`:''].join(' ').trim();
  b.disabled=!ok;b.textContent=ok?'Compare with a model answer':n>lim?`Fit it into ${lim} characters first`:'Write yours to see a model answer'},
 after(d,s,el){d.tasks.forEach((_,i)=>B.write.hint(d,s,i,el))},
 act(d,s,a,x,el){if(a==='m'){s.m[x]=1;s.last=x;return}
  const t=d.tasks.map((t,i)=>s.t[i]?`${t.who}\n${s.t[i].trim()}`:'').filter(Boolean).join('\n\n'),say=m=>el.querySelector('[data-copied]').textContent=m;
  if(!t)say('Write something first.');else Promise.resolve().then(()=>navigator.clipboard.writeText(t)).then(()=>say('Copied.')).catch(()=>say('Copying is blocked here. Select your text to copy it.'));return 'stay'},
 done:(d,s)=>d.tasks.every((_,i)=>s.m?.[i])},
quiz:{
 html(d,s){s.a??={};const N=d.qs.length,k=Object.keys(s.a).length,n=d.qs.filter((q,i)=>s.a[i]===q.ok).length;
  return `<div class="topit"></div>${d.qs.map((q,i)=>{const a=s.a[i],z=a!=null;return `<div class="q"><h3>${ref(q.q)}</h3><div class="opts">${q.opts.map((o,j)=>`<button data-a="q${i}" data-x="${j}" ${pr(a===j)} ${z?'disabled':''} class="${z?(j===q.ok?'right':a===j?'wrong':''):''}">${o}</button>`).join('')}</div>${z?`<div class="fb ${s.last===i?'hit':''}"><p><strong>${a===q.ok?'Correct.':`The answer is: ${dot(q.opts[q.ok])}`}</strong> ${ref(q.why)}</p></div>`:''}</div>`}).join('')}${k<N?'':`<p class="big">${n} of ${N} from memory. ${ref(d.end)}</p>${d.homework?`<p style="margin-top:16px"><strong>Before the next lesson:</strong> ${ref(d.homework)}</p>`:''}<p><button class="btn ghost" data-a="retake">Clear my answers and retake</button></p>`}`},
 act(d,s,a,x){if(a==='retake'){s.a={};return 'top'}s.last=+a.slice(1);s.a[s.last]=+x;if(Object.keys(s.a).length===d.qs.length)s.fin=1},done:(d,s)=>!!s.fin}
};

const stepDone=(l,i)=>{const act=l.steps[i].blocks.map((d,j)=>[d,j]).filter(([d])=>B[d.type].done);return act.length?act.every(([d,j])=>B[d.type].done(d,BS(l,i,j))):!!LS(l).seen[i]};
const count=l=>l.steps.filter((_,i)=>stepDone(l,i)).length;
const wants=l=>l.steps.map((_,i)=>i);

function drawBlock(el){
 const [i,j]=el.dataset.b.split('.').map(Number),d=cur.steps[i].blocks[j],s=BS(cur,i,j);d.key=`${cur.id}-${i}-${j}-`;
 el.innerHTML=B[d.type].html(d,s);B[d.type].after?.(d,s,el);
}
function bar(){
 $('bar').innerHTML=`<div class="wrap"><button class="map" data-go="home" aria-label="All lessons">Map</button>${cur.steps.map((s,i)=>`<button data-step="${i}" class="${stepDone(cur,i)?'done':''}" ${i===step?'aria-current="step"':''}>${s.tab}</button>`).join('')}</div>`;
}
const grow=t=>{t.style.height='auto';t.style.height=t.scrollHeight+4+'px'};
function lesson(l,i){
 cur=l;step=i;LS(l).step=i;LS(l).seen[i]=1;S.at=l.id;save();
 const s=l.steps[i],last=i===l.steps.length-1,nx=LIST[LIST.indexOf(l)+1],hold=(b,j)=>`<div class="block ${b.wide?'wide':''}" data-b="${i}.${j}"></div>`;
 document.documentElement.dataset.level=l.level;
 let main;
 if(i===0){const h=s.blocks.findIndex(b=>b.type==='screen');
  main=`<section class="hero"><div class="wrap"><div><p>${LEVELS[l.level-1][0]} level${l.n?`, lesson ${l.n}`:' project'}. About ${l.minutes} minutes.</p><h1 tabindex="-1">${l.title}</h1><div class="intro">${ref(s.intro)}</div>${l.goals?`<p>By the end you can:</p><ul>${l.goals.map(g=>`<li>${g}</li>`).join('')}</ul>`:''}</div>${h<0?'':`<div data-b="0.${h}"></div>`}</div></section><section class="wrap sec step">${s.blocks.map((b,j)=>j===h?'':hold(b,j)).join('')}</section>`;
 }else main=`<section class="wrap sec step"><h2 tabindex="-1">${ref(s.title)}</h2><div class="intro block">${ref(s.intro)}</div>${s.blocks.map(hold).join('')}</section>`;
 app.innerHTML=`<nav id="bar" aria-label="Lesson steps"></nav><main>${main}<div class="wrap nav">${i?'<button class="btn ghost" data-step="'+(i-1)+'">Back</button>':'<button class="btn ghost" data-go="home">All lessons</button>'}${last?(nx?`<button class="btn" data-go="${nx.id}">Next: ${nx.title}</button>`:'<button class="btn" data-go="home">Back to the map</button>'):`<button class="btn" data-step="${i+1}">Next: ${l.steps[i+1].tab}</button>`}</div></main><footer id="sources"><div class="wrap"><h3>Sources</h3><p style="margin:8px 0 0"><button class="btn ghost" data-up>Back to the lesson</button></p><ol>${(l.sources||[]).map(x=>`<li>${x}</li>`).join('')}</ol><p class="note">Nimbu Trips, its offers and its travellers are invented. Advice without a number is craft guidance, not a research finding. Rules can change, so check them with your legal team before you publish. Your progress is saved in this browser only.</p></div></footer>`;
 app.querySelectorAll('[data-b]').forEach(drawBlock);bar();app.querySelectorAll('.grow').forEach(grow);
}
function home(){
 cur=null;delete document.documentElement.dataset.level;
 const tot=LIST.length,full=LIST.filter(l=>count(l)===l.steps.length).length,at=LIST.find(l=>l.id===S.at),started=!!at,next=started&&count(at)<at.steps.length?at:LIST.find(l=>count(l)<l.steps.length)||LIST[0];
 app.innerHTML=`<header class="home"><div class="wrap"><div class="copy"><h1 tabindex="-1">Travel copywriting, from first line to full campaign</h1><p class="intro">You've just joined Nimbu Trips, an invented online travel agency in India. Learn the job one short lesson at a time, on your phone, by writing real lines.</p><p><button class="btn limeb" data-go="${next.id}">${started?'Continue':'Start'}: ${next.title}</button></p><p>${full} of ${tot} lessons and projects finished. Three lessons a week is a comfortable pace.</p></div>${window.SCENES.train().replace('0 0 350 130','60 24 290 106')}</div></header>`+
 LEVELS.map((L,k)=>`<section class="route" data-level="${k+1}"><div class="wrap"><h2>${L[0]}</h2><p>${L[1]}</p><ol class="stops">${LIST.filter(l=>l.level===k+1).map(l=>{const c=count(l),n=l.steps.length;return `<li class="${c===n?'full':''} ${l.n?'':'proj'}"><button data-go="${l.id}"><span class="dot">${l.n||'P'}</span><span><b>${l.title}</b><span class="s">${l.blurb}</span></span><span class="st">${c===n?'Done':c?`${c} of ${n}`:''}</span></button></li>`}).join('')}</ol></div></section>`).join('')+
 `<footer style="margin-top:32px"><div class="wrap"><p>Every research finding, rule and platform limit links to its source at the foot of its lesson. Examples use an invented brand. Progress is saved in this browser only.</p></div></footer>`;
}
function parse(){const h=location.hash.slice(1),m=/^([a-z0-9]+)(?:-(\d+))?$/.exec(h),l=m&&LIST.find(l=>l.id===m[1]);return l?[l,Math.min(l.steps.length-1,m[2]?m[2]-1:LS(l).step||0)]:h==='sources'?null:[]}
let back=0;
function show(move){let p=parse();if(!p){if($('bar'))return;const l=LIST.find(l=>l.id===S.at);p=l?[l,LS(l).step||0]:[]}if(p[0]&&p[0]===cur&&p[1]===step&&!move)return;if(!p[0]&&!cur&&app.querySelector('.home')&&!move)return;
 p[0]?lesson(...p):home();back=0;scrollTo(0,0);if(move!==0)app.querySelector('h1,h2')?.focus({preventScroll:true})}
const goto=h=>{if(location.hash.slice(1)===h)show(1);else location.hash=h};

document.addEventListener('click',e=>{
 if(e.target.closest('a[href="#sources"]'))back=scrollY;
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('up' in d)return scrollTo(0,back);
 if(d.go){const l=LIST.find(l=>l.id===d.go);return goto(l?`${l.id}-${(count(l)===l.steps.length?0:LS(l).step||0)+1}`:'home')}
 if(d.step!=null)return goto(`${cur.id}-${+d.step+1}`);
 if(!d.a)return;
 const el=b.closest('[data-b]'),[i,j]=el.dataset.b.split('.').map(Number),k=cur.steps[i].blocks[j],s=BS(cur,i,j),r=B[k.type].act(k,s,d.a,d.x,el);
 save();if(r==='stay')return;
 drawBlock(el);bar();el.querySelectorAll('.grow').forEach(grow);
 const same=el.querySelector(`[data-a="${d.a}"][data-x="${d.x}"]:not([disabled]):not([hidden])`)||el.querySelector('[data-a=more]')||el.querySelector('button:not([disabled]):not([hidden])');
 same?.focus({preventScroll:true});
 if(r==='top')el.querySelector('.topit')?.scrollIntoView();
 else if(k.type!=='screen'){const h=[...el.querySelectorAll('.hit')].pop();h?.scrollIntoView({block:'nearest'})}
});
document.addEventListener('input',e=>{const el=e.target.closest('[data-b]');if(!el)return;const [i,j]=el.dataset.b.split('.').map(Number),k=cur.steps[i].blocks[j],s=BS(cur,i,j),d=e.target.dataset;
 if(d.t!=null){s.t[d.t]=e.target.value;B.write.hint(k,s,+d.t,el);grow(e.target)}else if(d.k)s.c[d.k]=e.target.checked;else if(d.f){B.funnel.slide(k,s,+d.f,e.target.value,el);bar()}save()});
addEventListener('hashchange',()=>show());
function start(hot){let o=hot?.L?hot:null;if(!o)try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(o?.L)S=o;show(0)}
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start();
}
