;(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const btn=(label,cls,action)=>{let b=document.createElement('button');b.className=cls;b.type='button';b.textContent=label;b.onclick=action;return b}
let quick=btn('目录','quick',null);q('.top-actions').prepend(quick);bindDrawer(quick,reveal)
menu.append(btn('↑　返回顶部','toStart',()=>{closeSheet();history.replaceState(null,'',location.pathname);release();window.scrollTo(0,0);put(book.id,'[]');q('.resume').hidden=true;update()}))
let prev=scrollY,wait
const labels=all('#chapter-title,.portfolio-toc-title').map(el=>{let n=document.createElement('span');n.className='s3pct';el.append(n);return n})
function progress(){let pc=Math.round(Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))*100)+'%';labels.forEach(n=>n.textContent=pc)}
addEventListener('scroll',()=>{if(Math.abs(prev-scrollY)>6){launcher.classList.toggle('upward',scrollY<prev&&scrollY>250);prev=scrollY}progress();clearTimeout(wait);wait=setTimeout(()=>{if(!q('dialog[open]'))save()},250)},{passive:true})
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()})
progress()
all('article .table-wrap').forEach(w=>{
const t=w.querySelector('table');if(!t||!t.tHead||!t.tBodies.length)return
let cols=[...t.tHead.rows[0].cells].map(c=>c.textContent),rows=[...t.tBodies[0].rows];if(!rows.length)return
const group=document.createElement('div'),tool=document.createElement('div'),list=document.createElement('div')
list.hidden=true;list.className='s3rows';tool.className='s3tools';tool.textContent=rows.length+' 行 · '+cols.length+' 列'
rows.forEach(r=>{let dl=document.createElement('dl');[...r.cells].forEach((c,i)=>{let dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=cols[i]||'';dd.textContent=c.textContent;dl.append(dt,dd)});list.append(dl)})
const swap=btn('逐行阅读','',()=>{
const from=list.hidden?rows:[...list.children],y=tool.getBoundingClientRect().bottom,j=Math.max(0,from.findIndex(r=>r.getBoundingClientRect().bottom>Math.max(y,w.getBoundingClientRect().top+(t.tHead.offsetHeight||0))+1))
list.hidden=!list.hidden;w.hidden=!list.hidden;swap.textContent=w.hidden?'返回表格':'逐行阅读'
if(list.hidden)w.scrollTop=rows[j].offsetTop-t.tHead.offsetHeight
if(j||group.getBoundingClientRect().top<58)scrollBy(0,(list.hidden?w:list.children[j]).getBoundingClientRect().top-116)
});tool.append(swap);w.before(group);group.append(tool,w,list)
})
all('article figure:not(:has(.expand)):not(.sim):not(.experiment)').forEach(f=>{
const head=f.querySelector('.figure-title,h4');if(!head)return
const open=btn('放大图示','detailzoom',()=>{
const copy=f.cloneNode(true);copy.querySelectorAll('button,figcaption,[id]').forEach(x=>{if(x.tagName==='BUTTON'||x.tagName==='FIGCAPTION')x.remove();else x.removeAttribute('id')})
const box=q('#zoom .canvas');box.replaceChildren(copy);modal(head.innerText,false);box.scrollTo(0,0);reset()
});f.append(open)
})
const box=q('#zoom .canvas'),out=q('#zoom output')
let s=1
function set(z){s=Math.max(1,Math.min(z,4));let f=box.querySelector('figure');if(f){f.style.zoom=s;f.style.width='100%';out.textContent=Math.round(s*100)+'%'}}
function reset(){if(box.querySelector('figure'))set(1);else q('#minus').click();box.scrollTo(0,0)}
for(const [id,k] of [['plus',.5],['minus',-.5]])q('#'+id).addEventListener('click',e=>{if(box.querySelector('figure')){e.stopImmediatePropagation();set(s+k)}},true)
let points=new Map(),tap=0
function distance(){let [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)}
box.addEventListener('pointerdown',e=>points.set(e.pointerId,e),true)
box.addEventListener('pointermove',e=>{if(points.size===2&&points.has(e.pointerId)&&box.querySelector('figure')){let d=distance();points.set(e.pointerId,e);if(d)set(s*distance()/d);e.stopImmediatePropagation()}},true)
for(let evt of ['pointerup','pointercancel','lostpointercapture'])box.addEventListener(evt,e=>points.delete(e.pointerId))
function restoreSize(){if(!box.querySelector('figure'))for(let j=0;j<6;j++)q('#minus').click();reset()}
box.addEventListener('dblclick',restoreSize);out.onclick=restoreSize;out.title='还原图示'
const idx=q('#fin .index03')||q('#psy .caseindex')
if(idx)q('.reading-actions').append(btn(q('#fin')?'交互演示 ↘':'综合应用 ↘','fast',()=>{idx.open=true;jump(idx,true)}))
const focus=q('#focusBtn')
focus.addEventListener('click',()=>focus.textContent=document.body.classList.contains('focused')?'退出重点阅读':'重点阅读')

q('#chart-dialog').addEventListener('close',()=>points.clear())
})()
