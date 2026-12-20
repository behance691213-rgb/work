document.querySelectorAll('article p,article h2,article h3,article h4,article figure,article .math,article details,article .case4').forEach((e,i)=>e.dataset.anchor='r'+i);
const get=k=>{try{return localStorage.getItem('s03-note-'+k)}catch{}},put=(k,v)=>{try{localStorage.setItem('s03-note-'+k,v)}catch{}}
let book,active,targets=[],oldY=0
const dialog=$('#chart-dialog'),phone=matchMedia('(max-width:1023px)')
$('#focusBtn').onclick=e=>e.currentTarget.setAttribute('aria-pressed',document.body.classList.toggle('focused'))
const link=(el,name)=>'<a href="#'+el.id+'">'+name+'</a>'
const panel=document.querySelector('.layout aside')
panel.className='portfolio-toc portfolio-toc-desktop'
panel.innerHTML='<div class="portfolio-toc-title">章节目录</div>'
const menu=document.createElement('nav')
menu.className='portfolio-toc'
menu.setAttribute('aria-label','章节目录')
panel.append(menu)
const mobile=document.createElement('button')
mobile.className='portfolio-toc portfolio-toc-mobile'
mobile.innerHTML='<b>章节目录</b><span class="portfolio-toc-mobile-current"></span><i class="portfolio-toc-icon"></i>'
panel.after(mobile)
const {launcher,drawer:sheet,connect:bindDrawer,update:checkLauncher}=createChapterDrawer()
const make=(tag,parent,cls='',value='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=value;parent.append(el);return el}
let counter=0
const rootList=make('ul',menu)
function entry(parent,id,name,num=''){
 const li=make('li',parent),row=make('div',li,'portfolio-toc-group')
 const a=make('a',row);a.href='#'+id
 if(num)make('span',a,'portfolio-toc-number',num)
 make('span',a,'portfolio-toc-label',name)
 return ()=>{
 const b=make('button',row,'portfolio-toc-toggle'),ul=make('ul',li,'portfolio-toc-sub')
 ul.id='toc-list-'+(++counter)
 b.type='button';b.setAttribute('aria-controls',ul.id);b.setAttribute('aria-label','展开或收起'+name)
 make('span',b,'portfolio-toc-icon')
 const toggle=open=>{ul.hidden=!open;b.setAttribute('aria-expanded',String(open))}
 toggle(false);b.onclick=()=>toggle(ul.hidden)
 li.expand=()=>toggle(true)
 return ul
 }
}
let branch=rootList,partNo=0
for(const sec of document.querySelectorAll('.book article section')){
 const h=sec.querySelector('h2,h3'),part=sec.querySelector('.part-label')
 if(!h)continue
 if(sec.matches('.parthead')||part){
  const target=part||sec
  if(!target.id)target.id='division-'+sec.id
  const label=part?part.textContent.split('·').pop().trim():h.textContent
  branch=entry(rootList,target.id,label,String(++partNo).padStart(2,'0'))()
  if(!part)continue
 }
 if(['summary','review','cases'].includes(sec.id))branch=rootList
 const title=h.textContent.split('｜')[0].trim(),number=sec.querySelector('.num')?.textContent||title.match(/^\d+\b/)?.[0]||''
 const label=title.replace(/^\d+\s+/,'')
 sec.dataset.label=(number+' '+label).trim()
 const kids=[...sec.querySelectorAll(':scope > h3,:scope > h4,:scope > .case4')].filter(t=>t!==h)
 const add=entry(branch,sec.id,label,number)
 if(!kids.length)continue
 const list=add()
 kids.forEach((t,i)=>{
 if(!t.id)t.id='sub-'+sec.id+'-'+i
 const str=(t.matches('.case4')?t.querySelector('small'):t).textContent.trim()
 const key=str.match(/^\d+\.\d+(?=\s)/)?.[0]||''
 entry(list,t.id,str.slice(key.length).trim(),key)
 })
}
const narrow=window.tocCompact
function showLaunch(){checkLauncher(mobile)}
function reveal(){
 const a=menu.querySelector('[aria-current]')
 if(!a)return
 for(let el=a.parentElement;el&&el!==menu;el=el.parentElement)el.expand?.()
 const box=sheet.open?menu:panel
 const r=a.getBoundingClientRect(),rect=box.getBoundingClientRect()
 if(r.top<rect.top+(box===panel?panel.querySelector('.portfolio-toc-title').offsetHeight:0)||r.bottom>rect.bottom)box.scrollTop+=r.top-rect.top-box.clientHeight*.35
}
function markChapter(cur){
 menu.querySelectorAll('.portfolio-toc-current').forEach(el=>el.classList.remove('portfolio-toc-current'))
 menu.querySelector('[aria-current]')?.removeAttribute('aria-current')
 const a=targetLinks.get(cur)
 a?.setAttribute('aria-current','location')
 for(let el=a?.parentElement;el&&el!==menu;el=el.parentElement)if(el.tagName==='LI')el.classList.add('portfolio-toc-current')
 const title=a?[...a.children].map(n=>n.textContent).join(' '):cur.closest('section')?.dataset.label||cur.textContent.trim().slice(0,50)
 mobile.querySelector('.portfolio-toc-mobile-current').textContent=title
 launcher.setAttribute('aria-label','章节目录，当前'+title)
 if(!narrow.matches)window.tocFollow(panel)
 reveal()
}
function closeSheet(){if(sheet.open)sheet.close()}
bindDrawer(mobile,reveal)
bindDrawer(launcher,reveal)
menu.addEventListener('click',e=>{if(e.target.closest('a'))closeSheet()})
function place(){closeSheet();(narrow.matches?sheet:panel).append(menu);showLaunch();reveal()}
narrow.addEventListener('change',place)
window.addEventListener('resize',showLaunch)
place()
const off=()=>Math.ceil(document.querySelector('header').getBoundingClientRect().height)+20
const targetLinks=new Map([...menu.querySelectorAll('a[href]')].map(a=>[document.getElementById(a.hash.slice(1)),a]))
const searchable='article h2,article h3,article h4,article .case4 summary,article p,article li,article .math,.figure-title,td,article .sim .readout'
const readingBook=document.querySelector('.book')
const nodes=[...readingBook.querySelectorAll('article *')]
const indexOfNode=new Map(nodes.map((n,i)=>[n,i]))
for(const el of readingBook.querySelectorAll(searchable)){
 if(!el.id&&indexOfNode.has(el))el.id='hit-'+readingBook.id+'-'+indexOfNode.get(el)
}
let pinnedY=null,chosen=null,frameId=0,pulse,landing
function selectTarget(t){
 if(!t)return
 active=t;markChapter(t)
}
function chapterFor(t){
 if(targetLinks.has(t))return t
 const sec=t.closest('section')
 let chapter=sec
 for(const candidate of targets){
  if(candidate===sec||!sec?.contains(candidate))continue
  if(candidate.contains(t)||candidate.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING)chapter=candidate
 }
 return chapter||targets[0]
}
function update(){
 if(!book)return
 showLaunch();$('#up').hidden=scrollY<550

 if(chosen&&(pinnedY===null||Math.abs(scrollY-pinnedY)<3))return
 chosen=null
 let cur=targets[0],line=off()+12
 for(const t of targets){
  const r=t.getBoundingClientRect()
  if(!r.height)continue
  if(r.top>line)break
  cur=t
 }
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)cur=targets.at(-1)
 if(cur!==active)selectTarget(cur)
}
function scheduleUpdate(){if(!frameId)frameId=requestAnimationFrame(()=>{frameId=0;update()})}
function release(){
 if(!chosen)return
 chosen=null;clearTimeout(landing);scheduleUpdate()
}
for(const event of ['touchstart','wheel','pointerdown'])window.addEventListener(event,e=>{
 if(!e.target.closest('nav,dialog,.reader-launch,.portfolio-toc,header,button'))release()
},{passive:true})
window.addEventListener('keydown',e=>{if(['PageDown','PageUp','Home','End','ArrowUp','ArrowDown',' '].includes(e.key)&&!e.target.closest('dialog,input,button,nav'))release()})
let themeAnchor
const keepReading=()=>{
 if(!themeAnchor||performance.now()>themeAnchor.until)return
 const delta=themeAnchor.el.getBoundingClientRect().top-themeAnchor.top
 if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:'instant'})
 scheduleUpdate()
}
document.querySelector('.detail-theme').addEventListener('click',()=>{
 const el=document.elementFromPoint(innerWidth/2,off()+36)?.closest('article p,article h2,article h3,article h4,article li,article figure,article section')||active
 if(el)themeAnchor={el,top:el.getBoundingClientRect().top,until:performance.now()+1200}
},true)
new MutationObserver(keepReading).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
for(const type of ['wheel','touchmove','keydown','pointerdown'])window.addEventListener(type,()=>{themeAnchor=null},{passive:true,capture:true})
let leavingBook=false
window.addEventListener('pageshow',()=>{leavingBook=false})
document.addEventListener('click',ev=>{
 if(ev.target.closest('.bookswitch a')&&!ev.metaKey&&!ev.ctrlKey&&!ev.shiftKey){
  save();leavingBook=true;setTimeout(()=>leavingBook=false,2500)
 }
},true)
function save(){
 if(leavingBook||document.querySelector('dialog[open]'))return
 if(!book||!active||scrollY<220)return
 const el=document.elementFromPoint(innerWidth*.42,off()+24)?.closest('article p,article h2,article h3,article h4,article figure,article .math,article details,article .case4')||active
 if(!book.contains(el))return
 const anchor=el.closest('.case4')||el
 const target=anchor.matches('.case4')?anchor:chapterFor(anchor)
 put(book.id,JSON.stringify([target.id,target.getBoundingClientRect().top,anchor.dataset.anchor,anchor.getBoundingClientRect().top,[...document.querySelectorAll('article details[open]')].map(x=>x.dataset.anchor)]))
}
function jump(t,interactive=false){
 const wrap=t.closest('.table-wrap')
 if(wrap?.hidden)wrap.parentNode.querySelector('.s3tools button')?.click()
 if(wrap&&t.closest('tr'))wrap.scrollTop=Math.max(0,t.closest('tr').offsetTop-wrap.querySelector('thead').offsetHeight)
 
 closeSheet()
 if(t.id.startsWith('study-')||t.id.startsWith('demo'))document.querySelectorAll('.studyindex').forEach(e=>e.open=false)
 for(let d=t;d;d=d.parentElement)if(d.matches('details'))d.open=true
 if(t.matches('input[type=range]'))t=t.closest('figure')||t
 pinnedY=null;chosen=chapterFor(t)
 selectTarget(chosen)
 const dest=t.matches('section')?t.querySelector('h2,h3')||t:t.matches('details')?t.querySelector('summary')||t:t
 if(interactive){
  if(!dest.hasAttribute('tabindex')&&!dest.matches('summary,button,input,a'))dest.tabIndex=-1
  dest.focus({preventScroll:true})
 }
 const smooth=interactive&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 const y=Math.min(document.documentElement.scrollHeight-innerHeight,Math.max(0,scrollY+t.getBoundingClientRect().top-off()-(wrap?56:0)))
 clearTimeout(landing);pulse?.cancel()
 window.scrollTo({top:y,behavior:smooth?'smooth':'instant'})
 function settled(){
  if(!chosen)return
  if(Math.abs(scrollY-y)>2&&performance.now()-started<1800){landing=setTimeout(settled,55);return}
  pinnedY=scrollY
  if(smooth&&Math.abs(scrollY-y)<=2)pulse=dest.animate([{backgroundColor:getComputedStyle(document.documentElement).getPropertyValue('--marker').trim()||'#eed77c'},{backgroundColor:'transparent'}],{duration:1300})
  update()
 }
 const started=performance.now()
 landing=setTimeout(settled,60)
 update()
}
function route(){
 save();let t=document.getElementById(location.hash.slice(1)||document.body.dataset.start),next=t?.closest('.book');if(!next)t=next=document.querySelector(".book")
 if(next&&book!==next){next.querySelectorAll('nav details').forEach(d=>d.open=false);next.querySelectorAll('.sublist').forEach(l=>{l.hidden=true;l.previousElementSibling.querySelector('button').setAttribute('aria-expanded',false)})}if(!book&&next)oldY=scrollY
 book=next;active=null;release()
 $$('.book').forEach(el=>el.classList.toggle('active',el===book));document.body.classList.toggle('inside',!!book)
 $('#back').textContent=book?'← 返回工具箱':'杨浩';$('#up').hidden=true
 document.title=(book?book.querySelector('h1').firstChild.textContent:'读书笔记')+' · 杨浩'
 if(!book){scrollTo(0,oldY);return}
 closeSheet()
 targets=[...book.querySelectorAll('article section,article section>h3,article section>h4,article .case4')].filter(t=>targetLinks.has(t))
 const r=book.querySelector('.resume'),[id,y,key,offset,opens]=JSON.parse(get(book.id)||'[]'),last=document.getElementById(id)
 r.hidden=!last
 if(last){r.textContent='继续阅读　'+(last.querySelector(':scope>summary>small')?.textContent||last.dataset.label||last.querySelector('h2')?.textContent||last.textContent).slice(0,28)+' →';r.onclick=()=>{release();const dest=book.querySelector('[data-anchor="'+key+'"]');(opens||[]).forEach(k=>{const d=book.querySelector('details[data-anchor="'+k+'"]');if(d)d.open=true});r.hidden=true
 const align=()=>{scrollTo({top:scrollY+(dest||last).getBoundingClientRect().top-(dest?offset:y),behavior:'instant'});scheduleUpdate()}
 align();requestAnimationFrame(align)}}
 if(t===book)scrollTo(0,0);else jump(t);update()
}
history.scrollRestoration='manual'
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(a&&!e.metaKey&&!e.ctrlKey){e.preventDefault();dialog.close();const dest=document.getElementById(a.hash.slice(1));if(!dest)return
 if(a.closest('.refs4')){
 document.querySelector('.return4')?.remove()
 const back=document.createElement('a');back.className='return4';back.href='#'+a.closest('.case4').id;back.textContent='← 返回'+a.closest('.case4').querySelector('small').textContent.slice(3)+'案例';
 const head=dest.matches('figure')?dest.querySelector('.figure-title'):dest;
 (head||dest).after(back)
 }
 if(a.matches('.return4'))a.remove()
 if(book&&dest.closest('.book')===book){if(location.hash!==a.hash)history.pushState(null,'',a.hash);jump(dest,true)}
 else{history.pushState(null,'',a.hash);route()}}
})
window.onpopstate=route;document.addEventListener('readframe',update);window.onresize=()=>{release();scheduleUpdate()};
window.addEventListener('load',()=>{if(location.hash&&chosen){const anchor=document.getElementById(location.hash.slice(1));if(anchor)jump(anchor)}})
new ResizeObserver(scheduleUpdate).observe(readingBook.querySelector('article'))
window.addEventListener('pageshow',scheduleUpdate)
window.onpagehide=save
$('#up').onclick=()=>{save();history.replaceState(null,'','#'+book.id);route()}
$('#chart-close').onclick=()=>dialog.close()
function modal(title,find){dialog.querySelector('.tools strong').textContent=title;dialog.showModal()}
