(() => {
 const dialog=document.createElement('dialog')
 dialog.id='search-dialog'
 dialog.setAttribute('aria-labelledby','search-heading')
 dialog.innerHTML='<div class="dialog-heading"><h2 id="search-heading">搜索全文</h2><form method="dialog"><button id="search-close" aria-label="关闭搜索">关闭</button></form></div><div class="search-controls"><input id="query" type="search" inputmode="search" enterkeyhint="search" autocapitalize="off" aria-label="搜索本篇" autocomplete="off" placeholder="输入关键词"><div id="search-status" role="status"></div></div><div id="matches"></div>'
 document.body.append(dialog)
 const get=id=>document.getElementById(id)
 const field=get('query'),results=get('matches'),status=get('search-status')
 const viewport=window.visualViewport
 const small=matchMedia('(max-width: 900px), (pointer: coarse), (max-height: 540px)')
 let startHeight=0,layoutFrame=0,session=0,composing=false
 function fit(){
  layoutFrame=0
  if(!dialog.open)return
  const h=viewport?.height||innerHeight
  const top=viewport?.offsetTop||0
  dialog.classList.toggle('compact-search',small.matches||h<560)
  dialog.style.setProperty('--visible-height',Math.floor(h)+'px')
  dialog.style.setProperty('--visible-top',Math.round(top)+'px')
  dialog.classList.toggle('short-search',h<320)
 }
 function resize(){if(dialog.open&&!layoutFrame)layoutFrame=requestAnimationFrame(fit)}
 viewport?.addEventListener('resize',resize)
 viewport?.addEventListener('scroll',resize)
 window.addEventListener('resize',resize)
 field.addEventListener('compositionstart',()=>composing=true)
 field.addEventListener('compositionend',()=>{composing=false;render()})
 field.addEventListener('keydown',e=>{if(composing||e.isComposing||e.keyCode===229)e.stopImmediatePropagation()},true)
 field.addEventListener('blur',()=>{composing=false})
 function waitForKeyboard(link){
  const key=session,then=performance.now()
  field.blur()
  dialog.close()
  function ready(){
   if(key!==session||dialog.open)return
   if((viewport?.height||innerHeight)<startHeight-55&&performance.now()-then<540){
    requestAnimationFrame(ready);return
   }
   link.click()
  }
  requestAnimationFrame(ready)
 }
 const compact=text=>text.replace(/\s+/g,' ').trim()
 function entries(){
  if(window.readerSource)return window.readerSource().filter(x=>x.text&&x.node.isConnected)
  const root=document.querySelector('.portfolio-reading-body')
  const list=Array.from(document.querySelectorAll('h1, .hero .intro, main>.lead, main>.subline, .hero .label'),(node,i)=>{if(!node.id)node.id='s5intro'+i;return {node,text:node.textContent.trim()}}),seen=new Set(),walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
  for(let n=walk.nextNode();n;n=walk.nextNode()){
   const el=n.parentElement
   if(!n.data.trim()||el.closest('script,style,nav,aside,dialog,svg,button,.portfolio-toc,.return4,[aria-hidden=true]'))continue
   const node=el.closest('label,.review6,h1,h2,h3,h4,h5,summary,p,li,td,th,blockquote,figcaption,.figure-title,.math,.model-title,dt,dd,div')||el
   if(seen.has(node)||!root.contains(node)||node.matches('#detail,.layout,.shell,article,main,.portfolio-reading-body'))continue
   if(node.matches('div')&&node.querySelector('p,li,h2,h3,h4,table,details,section'))continue
   seen.add(node)
   const text=compact(node.textContent)
   if(!text)continue
   if(!node.id)node.id='reader-match-'+list.length
   list.push({node,text})
  }
  return list
 }
 function context(node){
  const part=node.closest('.part'),topic=node.closest('.topic'),sec=node.closest('section'),model=node.closest('.model')
  const pane=node.closest('.pane,.viewpoint')
  const topic6=node.closest('.native-pane,.static-panel');if(topic6)return window.name6(topic6);if(pane)return pane.querySelector('h4')?.textContent||'项目演示'
  const names=part?[part.querySelector('h2')?.textContent,topic?.querySelector('h3')?.textContent]:[sec?.dataset.label||sec?.querySelector('h2,h3')?.textContent,model?.querySelector('.model-title')?.textContent]
  return names.filter(Boolean).map(compact).join(' / ')||document.querySelector('h1').firstChild.textContent
 }
 let index=[]
 function render(){
  const term=compact(field.value).toLowerCase()
  results.replaceChildren()
  const hits=term?index.filter(item=>item.key.includes(term)):[]
  const rank=item=>item.key===term?0:item.node.matches('h1,h2,h3,h4,h5,.model-title,summary')?1:2
  hits.sort((a,b)=>rank(a)-rank(b))
  status.textContent=!term?'可搜索章节标题、正文和表格':hits.length?'找到 '+hits.length+' 处匹配':'没有找到相关内容'
  const fragment=document.createDocumentFragment()
  for(const {node,text,key} of hits){
   const a=document.createElement('a'),small=document.createElement('small'),snippet=document.createElement('span'),mark=document.createElement('mark')
   const pos=key.indexOf(term),start=Math.max(pos-25,0),end=pos+term.length
   small.textContent=context(node)
   mark.textContent=text.slice(pos,end)
   snippet.append((start?'…':'')+text.slice(start,pos),mark,text.slice(end,end+70)+(end+70<text.length?'…':''))
   a.href='#'+node.id
   a.append(small,snippet)
   a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
    if(dialog.open&&dialog.classList.contains('compact-search')){
     e.preventDefault()
     e.stopPropagation()
     waitForKeyboard(a)
     return
    }
    dialog.close()
    e.preventDefault();e.stopPropagation();window.go5(node);return
    e.preventDefault()
    for(let p=node;p;p=p.parentElement)if(p.matches('details'))p.open=true
    requestAnimationFrame(()=>{
     const header=document.querySelector('body > header')
     const y=node.getBoundingClientRect().top-header.getBoundingClientRect().bottom-20
     if(!node.closest('.table-wrap.is-long'))window.scrollBy({top:y,behavior:'instant'})
     if(!matchMedia('(prefers-reduced-motion:reduce)').matches)node.animate([{backgroundColor:'var(--marker)'},{backgroundColor:'transparent'}],{duration:1500})
    })
   }
   fragment.append(a)
  }
  results.append(fragment)
  results.scrollTop=0
 }
 field.addEventListener('input',e=>{if(!composing&&!e.isComposing)render()})
 get('show-search').addEventListener('click',()=>{
  session++
  startHeight=viewport?.height||innerHeight
  dialog.classList.toggle('compact-search',small.matches||startHeight<560)
  dialog.style.setProperty('--visible-height',Math.floor(startHeight)+'px')
  dialog.style.setProperty('--visible-top',Math.round(viewport?.offsetTop||0)+'px')
  index=entries().map(({node,text})=>({node,text:compact(text),key:compact(text).toLowerCase()}))
  render()
  field.autofocus=true
  dialog.showModal()
  fit()
  field.focus({preventScroll:true})
  field.select()
  resize()
 })
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
 })
})()
