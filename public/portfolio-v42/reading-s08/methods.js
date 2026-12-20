;(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const button=(text,cls,fn)=>{let b=document.createElement('button');b.type='button';b.textContent=text;b.className=cls;b.onclick=fn;return b}
const ai=!!q('#part-1'),folds=all(ai?'details.part':'details.model'),index=document.createElement('dialog'),bar=document.createElement('div')
q('.top-actions').prepend(button('目录','quick4',null))
const label=ai?'12 个知识体系':'9 个思维模型'
index.className='index4';index.setAttribute('aria-label',label)
index.innerHTML='<div class="itop"><strong>'+label+'</strong><button type="button" aria-label="关闭索引">×</button></div>'
index.querySelector('button').onclick=()=>index.close()
index.onclick=e=>{if(e.target===index){let r=index.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)index.close()}}
const topics=ai?Array.from({length:12},(_,i)=>q('#topic-'+String(i+1).padStart(2,'0'))):folds
topics.forEach((el,j)=>{
let a=document.createElement('a');a.href='#'+el.id
a.innerHTML='<small>'+String(j+1).padStart(2,'0')+'</small><span></span>'
a.lastChild.textContent=ai?el.textContent.replace(/^\d+\.\s*/,''):el.querySelector('.model-title').textContent
a.onclick=e=>{e.preventDefault();index.close();let parent=el.closest('details');if(parent)parent.open=true
history.replaceState({...history.state,readingY:scrollY},'');history.pushState({},'',a.hash)
requestAnimationFrame(()=>{let dest=ai?el:el.querySelector('summary');dest.tabIndex=-1;dest.focus({preventScroll:true});window.scrollBy({top:el.getBoundingClientRect().top-q('header').offsetHeight-18,behavior:'instant'});dest.animate([{backgroundColor:getComputedStyle(document.documentElement).getPropertyValue('--marker')},{backgroundColor:'transparent'}],{duration:1100})})}
index.append(a)
})
document.body.append(index)
if(ai){const intro=q('.hero-main p');intro.style.textWrap='balance'}


bar.className='mode4';const group=document.createElement('div')
group.append(button('连续阅读','',()=>window.mode04('all')),button('知识查阅','',()=>window.mode04('lookup')))
bar.append(group,button(label+' ↗','lookup4',()=>index.showModal()))
q('.portfolio-reading-body').prepend(bar)
function state(mode){document.documentElement.dataset.mode=mode;[...group.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===(mode==='all'?0:1))))}
window.mode04=(mode,apply=true)=>{state(mode);if(apply)folds.forEach((d,i)=>d.open=mode==='all'||(ai&&i===0))}
state(folds.every(d=>d.open)?'all':'lookup')
folds.forEach(d=>d.addEventListener('toggle',()=>state(folds.every(x=>x.open)?'all':'lookup')))
if(ai){const link=q('.hero-actions a');link.textContent='阅读全文 ↓';link.addEventListener('click',()=>window.mode04('all'))}
else{const a=q('.hero .back');a.className='back4';a.textContent='阅读正文 ↓';q('.byline').after(a)}
q('.resume4').closest('.hero').querySelector(ai?'.hero-actions':'.back4').after(q('.resume4'))
document.addEventListener('DOMContentLoaded',()=>{
const drawer=q('#reader-chapters'),launcher=q('.reader-launch')
let y=scrollY
const counters=all('.portfolio-toc-title,#chapter-title').map(el=>{const s=document.createElement('span');s.className='s4pct';el.append(s);return s})
function report(){let p=Math.max(0,Math.min(100,Math.round(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))));counters.forEach(n=>n.textContent=p+'%')}
addEventListener('scroll',()=>{if(Math.abs(y-scrollY)>7){launcher.classList.toggle('up4',y>scrollY&&scrollY>240);y=scrollY}report()},{passive:true})
new ResizeObserver(report).observe(document.body)
for(const nav of all('#reader-chapters nav,.portfolio-toc-desktop nav'))nav.append(button('↑ 返回顶部','home4',()=>{if(drawer.open)drawer.close();history.replaceState({},'',location.pathname);window.scrollTo({top:0,behavior:'instant'});launcher.classList.remove('up4')}))
})
})()
