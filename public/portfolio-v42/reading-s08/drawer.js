window.tocCompact=matchMedia(((navigator.maxTouchPoints>1) && /Mac|iPad/.test(navigator.platform) || /iPad/.test(navigator.userAgent)) ? 'all' : '(width < 1001px), (any-pointer: coarse) and (max-width: 1380px)')
window.createChapterDrawer=function(){
 const launcher=document.createElement('button')
 launcher.className='reader-launch'
 launcher.type='button'
 launcher.innerHTML='<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M2 5h1m4 0h11M2 10h1m4 0h11M2 15h1m4 0h11"/></svg>目录'
 launcher.hidden=true
 const drawer=document.createElement('dialog')
 drawer.className='reader-modal reader-drawer'
 drawer.id='reader-chapters'
 drawer.setAttribute('aria-labelledby','chapter-title')
 drawer.innerHTML=`<div class="sheet-top"><div class="grip" aria-hidden="true"></div>
 <div class="sheet-row"><strong id="chapter-title">章节目录</strong>
 <button class="sheet-close" type="button" aria-label="关闭目录" autofocus><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" aria-hidden="true"><path d="m5 5 10 10M5 15 15 5"/></svg></button>
 <button class="sheet-locate" type="button"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="M10 1v4m0 10v4M1 10h4m10 0h4"/><circle cx="10" cy="10" r="1" fill="currentColor"/></svg>定位当前</button>
 </div></div>`
 document.body.append(launcher,drawer)
 const close=()=>{if(drawer.open)drawer.close()}
 const top=drawer.querySelector('.sheet-top')
 const locate=drawer.querySelector('.sheet-locate')
 const tree=()=>drawer.querySelector('nav')
 const active=()=>drawer.querySelector('a[aria-current]')
 function setOpen(btn,expanded){
  if(!btn)return
  const list=document.getElementById(btn.getAttribute('aria-controls'))
  if(!list)return
  btn.setAttribute('aria-expanded',String(expanded))
  list.hidden=!expanded
 }
 const compact=window.tocCompact, slim=matchMedia('(max-width:1023px)'), reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const panel=document.querySelector('.portfolio-toc-desktop')
 const head=document.querySelector('header')
 const measureHead=()=>document.documentElement.style.setProperty('--toc-top',head.offsetHeight+'px')
 measureHead()
 new ResizeObserver(measureHead).observe(head)
 const controls='.portfolio-toc-toggle'
 const buttonOf=li=>li.querySelector(':scope > .portfolio-toc-group > button')
 function follow(root){
   const link=root.querySelector('a[aria-current]'),short=!slim.matches&&root.querySelectorAll('a[href]').length<=12
   for(const btn of root.querySelectorAll(controls))setOpen(btn,short||!!(link&&btn.closest('li').contains(link)))
 }
 window.tocFollow=follow
 function position(nav,link){
   if(!link){nav.scrollTop=0;return}
   nav.scrollTop+=link.getBoundingClientRect().top-nav.getBoundingClientRect().top-(nav.clientHeight-link.offsetHeight)*.33
 }
 function reveal(){
   const nav=tree()
   if(!nav)return
   follow(nav)
   locate.hidden=!active()
   position(nav,active())
 }
 const go=document.createElement('button')
 go.type='button';go.className='locate-desktop';go.innerHTML=locate.innerHTML
 panel.querySelector('.portfolio-toc-title').append(go)
 go.onclick=()=>{follow(panel);position(panel,panel.querySelector('a[aria-current]'))}
 function hide(){
   if(!drawer.open||drawer.classList.contains('leaving'))return
   if(reduce.matches)return close()
   drawer.classList.add('leaving')
   const anim=drawer.animate([{translate:getComputedStyle(drawer).translate},{translate:'0 100%'}],{duration:210,easing:'ease-in'})
   anim.onfinish=()=>{if(drawer.classList.contains('leaving'))close()}
 }
 drawer.addEventListener('cancel',e=>{e.preventDefault();hide()})
 drawer.addEventListener('close',()=>{
   drawer.classList.remove('leaving','dragging')
   drawer.style.translate=''
   if(drawer.open)return
   for(const el of triggers)el.setAttribute('aria-expanded','false')
 })
 const x=drawer.querySelector('.sheet-close')
 x.onclick=hide
 locate.onclick=()=>{reveal();active()?.focus({preventScroll:true})}
 drawer.addEventListener('click',e=>{
   if(e.target!==drawer)return
   const r=drawer.getBoundingClientRect()
   if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom)hide()
 })
 function onTree(e){
   const a=e.target.closest('a[aria-current]')
   if(a&&drawer.open&&!e.ctrlKey&&!e.metaKey){e.preventDefault();e.stopPropagation();hide();return}
   const btn=e.target.closest(controls)
   if(!btn)return
   e.preventDefault();e.stopPropagation()
   const li=btn.closest('li'),nav=drawer.open?tree():panel
   const open=btn.getAttribute('aria-expanded')!=='true',y=btn.getBoundingClientRect().top
   if(open&&nav.querySelectorAll('a[href]').length>12){
     for(const sibling of li.parentElement.children)if(sibling!==li){
       setOpen(buttonOf(sibling),false)
       sibling.querySelectorAll(controls).forEach(b=>setOpen(b,false))
     }
   }
   setOpen(btn,open)
   nav.scrollTop+=btn.getBoundingClientRect().top-y
   const r=btn.getBoundingClientRect(),v=nav.getBoundingClientRect()
   if(open&&(r.bottom>v.bottom-95||r.top<v.top+4))nav.scrollTop+=r.top-v.top-(drawer.open?10:55)
   if(open&&!reduce.matches)document.getElementById(btn.getAttribute('aria-controls')).animate([{opacity:.4,transform:'translateY(-4px)'},{opacity:1,transform:'none'}],{duration:190})
 }
 for(const root of [panel,drawer])root.addEventListener('click',onTree,true)
 let drag
 function begin(x,y,area){drag={x,y,area,dist:0}}
 function move(x,y){
   if(!drag)return
   const dx=x-drag.x,d=y-drag.y
   if(!drag.dist&&Math.max(Math.abs(dx),Math.abs(d))<7)return
   if(!drag.dist&&(d<0||Math.abs(dx)>d)){drag=null;return}
   drawer.classList.add('dragging');drag.dist=Math.max(0,d)
   drawer.style.translate='0 '+drag.dist+'px'
 }
 function end(cancel){
   if(!drag)return
   if(!cancel&&drag.dist>68)hide()
   else drawer.style.translate=''
   drawer.classList.remove('dragging');drag=null
 }
 top.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||e.target.closest('button'))return
   top.setPointerCapture(e.pointerId);begin(e.clientX,e.clientY,'top')
 })
 top.onpointermove=e=>{if(drag?.area==='top')move(e.clientX,e.clientY)}
 top.onpointerup=()=>end(false);top.onpointercancel=()=>end(true)
 drawer.addEventListener('touchstart',e=>{
   if(e.touches.length!==1){end(true);return}
   if(e.target.closest('nav')&&(tree().scrollTop<=0))begin(e.touches[0].clientX,e.touches[0].clientY,'list')
 },{passive:true})
 drawer.addEventListener('touchmove',e=>{
   if(drag?.area!=='list')return
   move(e.touches[0].clientX,e.touches[0].clientY)
   if(drag?.dist&&e.cancelable)e.preventDefault()
 },{passive:false})
 drawer.ontouchend=()=>{if(drag?.area==='list')end(false)}
 drawer.ontouchcancel=()=>{if(drag?.area==='list')end(true)}
 const triggers=[]
 function connect(button,afterOpen){
   triggers.push(button)
   button.setAttribute('aria-controls',drawer.id)
   button.setAttribute('aria-haspopup','dialog')
   button.setAttribute('aria-expanded','false')
   button.addEventListener('click',e=>{
     e.preventDefault()
     if(drawer.open||!compact.matches)return
     drawer.classList.remove('leaving','dragging');drawer.style.translate=''
     drawer.showModal()
     triggers.forEach(t=>t.setAttribute('aria-expanded','true'))
     afterOpen();reveal()
     if(e.detail===0&&active())active().focus({preventScroll:true})
     else x.focus({preventScroll:true})
   })
 }
 let bar,tid
 const watchSearch=()=>{
   const search=document.getElementById("search-dialog")
   if(search)new MutationObserver(()=>{if(bar&&!search.open)update(bar)}).observe(search,{attributes:true,attributeFilter:["open"]})
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",watchSearch,{once:true})
 else watchSearch()
 function layout(){
   document.documentElement.classList.toggle('toc-wide',!compact.matches)
   close()
   if(bar)update(bar)
   if(!compact.matches)requestAnimationFrame(()=>{follow(panel);position(panel,panel.querySelector('a[aria-current]'))})
 }
 compact.addEventListener('change',layout)
 slim.addEventListener('change',()=>{if(!compact.matches)requestAnimationFrame(()=>follow(panel))})
 layout()
 window.addEventListener('scroll',()=>{
   if(bar&&compact.matches&&launcher.hidden&&!drawer.open)update(bar)
   if(launcher.hidden||drawer.open)return
   launcher.classList.add('quiet');clearTimeout(tid)
   tid=setTimeout(()=>launcher.classList.remove('quiet'),360)
 },{passive:true})
 function update(mobile){
   if(!bar&&window.IntersectionObserver){
     const observer=new IntersectionObserver(()=>update(mobile),{rootMargin:"-64px 0px 0px 0px"})
     observer.observe(mobile)
   }
   bar=mobile
   launcher.hidden=!compact.matches||!mobile.getClientRects().length||mobile.getBoundingClientRect().bottom>document.querySelector('header').offsetHeight+8
 }
 return {launcher,drawer,connect,update}
}
