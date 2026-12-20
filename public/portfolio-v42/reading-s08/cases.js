(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const btn=(txt,cls,fn)=>{let b=document.createElement('button');b.type='button';b.textContent=txt;b.className=cls;b.onclick=fn;return b}
const lims=!!q('#fq4-demo')
q('.top-actions').prepend(btn('目录','quick5',null))
function tab6(el){
 const panel=el.closest('.static-panel,.native-pane')
 if(!panel)return el.matches('input[type=radio]')?el:el.closest('label')?.control
 const parent=panel.closest('.native-switch,fieldset')
 const i=[...panel.parentElement.children].filter(n=>n.matches('.static-panel,.native-pane')).indexOf(panel)
 return parent?.querySelectorAll(':scope > input[type=radio]')[i]
}
window.name6=p=>tab6(p)?.labels?.[0]?.textContent||'项目演示'
function reveal(el){
 for(let d=el;d;d=d.parentElement)if(d.matches('details'))d.open=true
 const r=tab6(el)
 if(r?.type==='radio'&&!r.checked)r.click()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('.route6 a,.compare6 a,a.review6')
 if(a){e.preventDefault();window.go5(document.getElementById(a.hash.slice(1)))}
})
document.addEventListener('change',e=>{
 const hit=e.target
 if(!hit.matches('[name=score-case],[name=switch-caseSelector]')||!hit.checked)return
 const previous=document.getElementById(location.hash.slice(1))
 const panel=previous?.closest('#caseSelector .native-pane,#score-cases .static-panel')
 if(panel&&tab6(panel)!==hit){
   const id=hit.name==='score-case'?'score-panel-'+hit.value:'case-'+(1+Number(hit.id.split('-').pop()))
   history.replaceState(null,'','#'+id)
 }
})
window.go5=(el,hash=true)=>{
 reveal(el)
 if(hash&&el.id?.startsWith('reader-match-')){
 const context=el.closest('[id^=review-],.static-panel[id],.native-pane[id],details[id]:not([id^=reader-match-]),article[id]:not([id^=reader-match-]),.interactive[id],section[id]:not([id^=reader-match-])')
 if(context&&location.hash!=='#'+context.id)history.pushState({},'','#'+context.id)
 }
 if(hash&&el.id&&!el.id.startsWith('reader-match-')&&!el.id.startsWith('s5intro')&&location.hash!=='#'+el.id)history.pushState({},'','#'+el.id)
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
 const table=el.closest('.reader-table')
 const target=el.matches('input[type=radio]')?el.labels[0]:el
 if(table){const cell=el.closest('td,th');if(cell){const first=cell.parentElement.cells[0];table.scrollLeft=Math.max(0,cell.offsetLeft-first.offsetWidth);table.scrollTop+=cell.getBoundingClientRect().top-table.getBoundingClientRect().top-(table.querySelector('thead')?.offsetHeight||0)-4}}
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
function direct(){const el=document.getElementById(location.hash.slice(1));if(el&&(el.closest('.static-panel,.native-pane,details')||el.matches('input[type=radio]')))window.go5(el,false)}
addEventListener('hashchange',direct);direct()
})
})()
