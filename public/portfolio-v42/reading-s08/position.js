
;(()=>{
const root=document.documentElement,key='s07-reading:'+location.pathname,find=s=>document.querySelector(s),many=s=>Array.from(document.querySelectorAll(s))
const point=()=>location.pathname+location.hash
const reload=performance.getEntriesByType('navigation')[0]?.type==='reload'
let old
try{if(reload)old=JSON.parse(sessionStorage.getItem(key))}catch{}
const folds=()=>many('main details:not(.portfolio-toc),article details').filter(x=>!x.closest('nav,.portfolio-toc'))
let pending,ready=false
function store(){
 if(!ready||find('dialog[open]'))return
 const data={page:point(),y:scrollY,w:innerWidth,active:folds().flatMap((x,i)=>x.open?[i]:[]),tabs:many('main input[type=radio]:checked').map(x=>x.id).filter(Boolean)}
 try{sessionStorage.setItem(key,JSON.stringify(data))}catch{}
}
addEventListener('scroll',()=>{clearTimeout(pending);pending=setTimeout(store,165)},{passive:true})
addEventListener('pagehide',store)
document.addEventListener('visibilitychange',()=>{if(document.hidden)store()})
addEventListener('pageshow',e=>{
 if(e.persisted){ready=true;return}
 const from=point(),resume=old&&old.page===from&&old.w===innerWidth
 let cancelled=false
 function stop(){cancelled=true}
 const events=['pointerdown','touchstart','wheel','keydown']
 events.forEach(k=>addEventListener(k,stop,{passive:true}))
 const settle=()=>{
 if(cancelled||from!==point())return
 if(resume){
   for(let id of old.tabs){let t=document.getElementById(id);if(t&&!t.checked)t.click()}
   folds().forEach((x,i)=>{if(x.open!==old.active.includes(i))x.open=old.active.includes(i)})
   if(typeof release==='function'&&document.body.dataset.start)release()
   window.scrollTo({top:old.y,behavior:'instant'})
 }else if(location.hash){
   const el=document.getElementById(location.hash.slice(1))
   if(el&&el.offsetHeight&&el.closest('main,article')&&!el.matches('input,body,main')){
    const gap=el.getBoundingClientRect().top-find('header').getBoundingClientRect().bottom
    if(gap<6||gap>30)window.scrollBy({top:gap-20,behavior:'instant'})
   }
 }
 }
 requestAnimationFrame(()=>requestAnimationFrame(settle))
 setTimeout(()=>{settle();ready=true;events.forEach(k=>removeEventListener(k,stop))},245)
})
})()
