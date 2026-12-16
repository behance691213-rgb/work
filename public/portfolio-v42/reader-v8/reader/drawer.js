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
 <button class="sheet-close" type="button" aria-label="关闭目录" autofocus><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" aria-hidden="true"><path d="m5 5 10 10M5 15 15 5"/></svg></button>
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
 function position(link,center){
  if(!drawer.open||!link)return
  const nav=tree(),r=link.getBoundingClientRect(),v=nav.getBoundingClientRect()
  if(center||r.bottom>v.bottom-10||r.top<v.top+4)
   nav.scrollTop+=r.top-v.top-(center?(v.height-r.height)*.36:12)
 }
 function reveal(){
  const link=active(),nav=tree()
  if(!nav)return
  for(const btn of nav.querySelectorAll('.portfolio-toc-toggle')){
   const ul=document.getElementById(btn.getAttribute('aria-controls'))
   setOpen(btn,!!link&&!!ul&&ul.closest('li').contains(link))
  }
  locate.hidden=!link
  if(!link)nav.scrollTop=0
  else position(link,true)
 }
 drawer.querySelector('.sheet-close').onclick=close
 locate.onclick=()=>{reveal();active()?.focus({preventScroll:true})}
 drawer.addEventListener('click',e=>{
  const btn=e.target.closest('.portfolio-toc-toggle')
  if(btn&&btn.getAttribute('aria-expanded')==='true'){
   const li=btn.closest('li'),nav=tree()
   const topBefore=btn.getBoundingClientRect().top
   for(const sib of li.parentElement.children)if(sib!==li)setOpen(sib.querySelector(':scope > .portfolio-toc-group > button'),false)
   nav.scrollTop+=btn.getBoundingClientRect().top-topBefore
   const r=btn.getBoundingClientRect(),v=nav.getBoundingClientRect()
   if(r.bottom>v.bottom-110||r.top<v.top)nav.scrollTop+=r.top-v.top-12
  }
  if(e.target===drawer){
   const r=drawer.getBoundingClientRect()
   if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)close()
  }
 })
 let drag=null
 top.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.target.closest('button')||e.button!==0)return
  drag={y:e.clientY,id:e.pointerId}
  top.setPointerCapture(e.pointerId)
  drawer.classList.add('dragging')
 })
 top.addEventListener('pointermove',e=>{
  if(drag?.id===e.pointerId)drawer.style.translate='0 '+Math.max(0,e.clientY-drag.y)+'px'
 })
 function end(e){
  if(drag?.id!==e.pointerId)return
  if(e.type==='pointerup'&&e.clientY-drag.y>68)close()
  drag=null;drawer.classList.remove('dragging');drawer.style.translate=''
 }
 for(const name of ['pointerup','pointercancel','lostpointercapture'])top.addEventListener(name,end)
 function connect(button,afterOpen){
  button.setAttribute('aria-controls',drawer.id)
  button.setAttribute('aria-haspopup','dialog')
  button.addEventListener('click',e=>{
   e.preventDefault()
   if(!drawer.open)drawer.showModal()
   afterOpen()
   reveal()
   if(e.detail===0)active()?.focus({preventScroll:true})
   else drawer.querySelector('.sheet-close').focus({preventScroll:true})
  })
 }
 function update(mobile){
  const small=mobile.getClientRects().length>0
  launcher.hidden=!small||mobile.getBoundingClientRect().bottom>document.querySelector('header').offsetHeight+8
  if(!small)close()
 }
 return {launcher,drawer,connect,update}
}
