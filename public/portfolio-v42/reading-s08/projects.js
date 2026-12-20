(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const btn=(txt,cls,fn)=>{let b=document.createElement('button');b.type='button';b.textContent=txt;b.className=cls;b.onclick=fn;return b}
const lims=!!q('#fq4-demo')
q('.top-actions').prepend(btn('目录','quick5',null))
if(lims)q('.hero .label').classList.add('book5')
const resume=btn('继续阅读','resume5',null);resume.hidden=true
if(lims)q('.hero .actions').after(resume)
else{
 const actions=document.createElement('div');actions.className='actions5'
 actions.innerHTML='<a href="#profit-calculator">渠道分润计算器 ↓</a><a href="#trade-risk-simulator">交易风控模拟器 ↓</a>'
 q('main>.lead').after(actions);actions.after(resume)
}
function reveal(el){
 const pane=el.closest('.pane,.viewpoint')
 const r=pane?document.querySelector('input[aria-controls="'+pane.id+'"]'):el.matches('input[type=radio]')?el:el.matches('label.switch-label')?el.control:null
 if(r&&!r.checked)r.click()
 for(let d=el;d;d=d.parentElement)if(d.matches('details'))d.open=true
}
window.go5=(el,hash=true)=>{
 reveal(el)
 if(hash&&el.id&&!el.id.startsWith('reader-match-')&&!el.id.startsWith('s5intro')&&location.hash!=='#'+el.id)history.pushState({},'','#'+el.id)
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
 const table=el.closest('.reader-table')
 const target=el.matches('input[type=radio]')?el.labels[0]:el
 if(table){const cell=el.closest('td,th');if(cell){const first=cell.parentElement.cells[0];table.scrollLeft=Math.max(0,cell.offsetLeft-first.offsetWidth);table.scrollTop+=cell.getBoundingClientRect().top-table.getBoundingClientRect().top-table.querySelector('thead').offsetHeight-4}}
 const anchor=table||target
 window.scrollBy({top:anchor.getBoundingClientRect().top-q('header').offsetHeight-20,behavior:'instant'})
 if(!target.hasAttribute('tabindex')&&!target.matches('input,select,summary,a,button'))target.tabIndex=-1
 target.focus({preventScroll:true})
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)target.animate([{backgroundColor:getComputedStyle(document.documentElement).getPropertyValue('--marker')||'#ffe65e'},{backgroundColor:'transparent'}],{duration:1300})
 }))
}
document.addEventListener('DOMContentLoaded',()=>{
const drawer=q('#reader-chapters'),launcher=q('.reader-launch')
let y=scrollY
const counters=all('.portfolio-toc-title,#chapter-title').map(el=>{const s=document.createElement('span');s.className='s5pct';el.append(s);return s})
function progress(){let p=Math.max(0,Math.min(100,Math.round(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))));counters.forEach(n=>n.textContent=p+'%')}
addEventListener('scroll',()=>{if(Math.abs(y-scrollY)>7){launcher.classList.toggle('up5',y>scrollY&&scrollY>240);y=scrollY}progress()},{passive:true})
new ResizeObserver(progress).observe(document.body)
for(const nav of all('#reader-chapters nav,.portfolio-toc-desktop nav'))nav.append(btn('↑ 返回顶部','home5',()=>{if(drawer.open)drawer.close();history.replaceState({},'',location.pathname);window.scrollTo({top:0,behavior:'instant'});launcher.classList.remove('up5')}))
function direct(){const el=document.getElementById(location.hash.slice(1));if(el&&(el.closest('.pane,.viewpoint,details.record')||el.matches('.choice,#client-view,#platform-view')))window.go5(el,false)}
addEventListener('hashchange',direct);direct()
})
})()
