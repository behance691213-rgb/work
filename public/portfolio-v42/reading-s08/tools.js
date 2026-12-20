document.addEventListener('DOMContentLoaded',()=>{(()=>{
  'use strict';
  const $=(s,el=document)=>el.querySelector(s);
  const all=(s,el=document)=>Array.from(el.querySelectorAll(s));
  function make(tag,cls,text){
    const n=document.createElement(tag);
    n.className=cls;
    if(text)n.textContent=text;
    return n;
  }
  function button(text,action){
    const b=make('button','reader-action',text);
    b.type='button';b.onclick=action;
    return b;
  }
  function modal(name,cls){
    const box=make('dialog','reader-modal '+cls);
    box.setAttribute('aria-label',name);
    const bar=make('div','reader-bar');
    bar.append(make('strong','',name),button('关闭',()=>box.close()));
    box.append(bar);
    document.body.append(box);
    box.addEventListener('click',e=>{
      const r=box.getBoundingClientRect();
      if(e.target===box&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))box.close();
    });
    return box;
  }
  const rowDialog=modal('逐行阅读','reader-rows');
  const fields=make('dl','reader-fields'),nav=make('div','reader-bar reader-pages');
  const progress=make('span','reader-count');
  progress.setAttribute('role','status');
  const prev=button('上一条',()=>show(index-1)),next=button('下一条',()=>show(index+1));
  nav.append(prev,progress,next);
  rowDialog.append(fields,nav);
  let index=0,records=[],labels=[],source,trigger;
  const recent=new WeakMap();
  function show(n){
    if(n<0||n>=records.length)return;
    index=n;recent.set(source,records[n]);
    const cells=Array.from(records[n].cells);
    fields.replaceChildren();
    cells.forEach((cell,i)=>{
      const value=make('dd','');
      const copy=cell.cloneNode(true);
      for(const br of all('br',copy))br.replaceWith('\n');
      value.textContent=copy.textContent.trim()||'—';
      fields.append(make('dt','',labels[i]||cell.dataset.label||'第 '+(i+1)+' 列'),value);
    });
    fields.scrollTop=0;
    prev.disabled=n===0;next.disabled=n===records.length-1;
    progress.textContent=(n+1)+' / '+records.length;
    if(document.activeElement===prev&&prev.disabled)next.focus();
    if(document.activeElement===next&&next.disabled)prev.focus();
  }
  rowDialog.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1));
    }
  });
  rowDialog.onclose=()=>{
    const row=records[index];
    if(!row?.isConnected)return;
    trigger.focus({preventScroll:true});
    const x=source.scrollLeft;
    row.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
    source.scrollLeft=x;
    row.classList.add('reader-current');
    setTimeout(()=>row.classList.remove('reader-current'),1600);
  };
  const metrics=new Map();
  const size=new ResizeObserver(entries=>entries.forEach(({target})=>metrics.get(target)?.()));
  for(const table of all('main table')){
    if(!table.tHead||!table.tBodies.length)continue;
    if(table.parentElement.matches('details')){
      const wrap=make('div','reader-wrap');
      table.before(wrap);wrap.append(table);
    }
    const wrap=table.parentElement;
    if(table.tHead.rows[0].cells[0].textContent.trim()==='编号')wrap.classList.add('number4')
    const rows=()=>Array.from(table.tBodies).flatMap(t=>Array.from(t.rows)).filter(r=>!r.hidden&&r.getClientRects().length);
    const strip=make('div','reader-strip');
    const hint=make('span','reader-hint','可横向滑动');
    const read=button('逐行阅读',()=>{
      records=rows();
      if(!records.length)return;
      source=wrap;trigger=read;
      labels=Array.from(table.tHead.rows[0].cells,c=>c.textContent.trim());
      const last=recent.get(wrap);
      let i=records.indexOf(last);
      if(i<0||last.getBoundingClientRect().bottom<0||last.getBoundingClientRect().top>innerHeight){
        const start=Math.max(64,wrap.getBoundingClientRect().top)+table.tHead.offsetHeight;
        i=records.findIndex(r=>r.getBoundingClientRect().bottom>start);
      }
      rowDialog.showModal();show(Math.max(i,0));
    });
    read.setAttribute('aria-haspopup','dialog');
    strip.append(hint,read);
    wrap.before(strip);
    wrap.classList.add('reader-table');
    if(table.rows.length>=13)wrap.classList.add('reader-long');
    function measure(){
      if(!wrap.clientWidth)return;
      if(wrap.classList.contains('number4'))wrap.style.setProperty('--num-width',table.tHead.rows[0].cells[0].getBoundingClientRect().width+'px')
      const wide=wrap.scrollWidth>wrap.clientWidth+2;
      hint.textContent=wrap.classList.contains('number4')?'横滑查看 · 编号和名称固定':'横滑查看 · 首列固定';hint.hidden=!wide; wrap.classList.toggle('pan4',wide);wrap.classList.toggle('pair4',table.tHead.rows[0].cells.length===2);
      const count=table.rows.length-1;
      strip.hidden=!wide&&table.tHead.rows[0].cells.length<3&&count<6;
      if(wide||wrap.scrollHeight>wrap.clientHeight+2)wrap.tabIndex=0;
    }
    metrics.set(wrap,measure);metrics.set(table,measure);
    size.observe(wrap);size.observe(table);measure();
  }

  const viewer=modal('查看图示','reader-viewer');
  const viewport=make('div','reader-viewport'),stage=make('div','reader-stage');
  viewport.tabIndex=0;viewport.append(stage);
  const tools=make('div','reader-bar reader-zoom');
  const percent=make('output','reader-count');
  const minus=button('−',()=>zoom(scale/1.3)),plus=button('+',()=>zoom(scale*1.3));
  minus.setAttribute('aria-label','缩小');plus.setAttribute('aria-label','放大');
  tools.append(minus,percent,plus,button('适应屏幕',()=>zoom(1)));
  viewer.append(viewport,tools);
  let scale=1,base=1,height=1,content,opener;
  function zoom(factor,x,y){
    const rect=viewport.getBoundingClientRect();
    x=x===undefined?rect.width/2:x-rect.left;
    y=y===undefined?rect.height/2:y-rect.top;
    const old=stage.getBoundingClientRect();
    const rx=(x+rect.left-old.left)/Math.max(1,old.width),ry=(y+rect.top-old.top)/Math.max(1,old.height);
    scale=Math.max(1,Math.min(6,factor));
    const ratio=Math.min((viewport.clientWidth-24)/base,(viewport.clientHeight-24)/height)*scale;
    const w=base*ratio,h=height*ratio;
    stage.style.width=w+'px';stage.style.height=h+'px';
    stage.style.margin=Math.max(0,(viewport.clientHeight-h)/2)+'px auto';
    content.style.transform='scale('+ratio+')';
    viewport.scrollLeft=rx*w-x;viewport.scrollTop=ry*h-y;
    percent.textContent=Math.round(scale*100)+'%';
    minus.disabled=scale<=1;plus.disabled=scale>=6;
  }
  function openGraph(el,b){
    opener=b;
    const r=el.getBoundingClientRect();
    base=r.width;height=r.height;
    if(!base||!height||viewer.open)return;
    content=el.cloneNode(true);
    // Freeze the visible graph only. Keep interactive nodes in the original.
    const originals=[el,...all('*',el)],copies=[content,...all('*',content)];
    copies.forEach((copy,i)=>{
      const cs=getComputedStyle(originals[i]);
      for(const k of cs)if(!k.startsWith('--'))copy.style.setProperty(k,cs.getPropertyValue(k));
      for(const k of ['id','for','tabindex','onclick','autofocus','name','data-loop','aria-controls'])copy.removeAttribute(k);
      copy.style.pointerEvents='none';
    });
    if(el.tagName==='CANVAS')content.getContext('2d').drawImage(el,0,0);
    Object.assign(content.style,{position:'absolute',top:'0',left:'0',width:base+'px',height:height+'px',maxWidth:'none',maxHeight:'none',margin:'0',transformOrigin:'0 0',transition:'none'});
    stage.replaceChildren(content);
    viewer.showModal();zoom(1);
  }
  const pointers=new Map();
  const distance=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)};
  viewport.onpointerdown=e=>{
    viewport.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  };
  viewport.onpointermove=e=>{
    const p=pointers.get(e.pointerId);
    if(!p)return;
    const d=pointers.size===2?distance():0;
    const dx=p.x-e.clientX,dy=p.y-e.clientY;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(d){
      const [a,b]=pointers.values();
      zoom(scale*distance()/d,(a.x+b.x)/2,(a.y+b.y)/2);
    }else{viewport.scrollLeft+=dx;viewport.scrollTop+=dy}
  };
  viewport.onlostpointercapture=e=>pointers.delete(e.pointerId);
  viewport.ondblclick=e=>zoom(scale>1?1:2.5,e.clientX,e.clientY);
  viewer.onkeydown=e=>{
    if(['+','=','-','0'].includes(e.key)){e.preventDefault();zoom(e.key==='0'?1:e.key==='-'?scale/1.3:scale*1.3)}
  };
  window.addEventListener('resize',()=>{if(viewer.open)zoom(scale)});
  viewer.onclose=()=>{stage.replaceChildren();pointers.clear();opener.focus({preventScroll:true})};
  const charts='main .diagram svg[role=img],main svg.business-graph,main .curve-figure canvas,main .arch,main .bar-chart,main .flow,main .relationship,.hero-flow';
  for(const el of all(charts)){
    const b=button('放大图示',()=>openGraph(el,b));
    b.classList.add('reader-enlarge');
    b.setAttribute('aria-haspopup','dialog');
    if(el.getAttribute('aria-label'))b.setAttribute('aria-label','放大图示，'+el.getAttribute('aria-label'));
    const parent=el.parentElement;
    const target=el.matches('svg,canvas')?parent:el;
    const small=el.matches('svg')&&el.viewBox.baseVal.width<150;
    if(small){b.textContent='放大';el.before(b)}
    else if(el.matches('.hero-flow')){
      const group=make('div','reader-hero');el.before(group);group.append(el,b);
    }else target.before(b);
    if(!el.querySelector('button,label,input,a,[role=button]')){
      el.classList.add('reader-graphic');
      el.addEventListener('click',()=>openGraph(el,b));
    }
  }

  // Each history entry remembers its own scroll and disclosure state.
  const folds=all('main details:not(.portfolio-toc)');
  const blocks=all('main h2,main h3,main h4,main summary,main .reader-table').filter(e=>!e.closest('.portfolio-toc'));
  const tabs=all('main input[type=radio][id]').filter(el=>!el.closest('form')&&el.name!=='score-case');
  const tables=all('main .reader-table');
  const vars=all('main input[type=range],main input[type=checkbox],main input[type=number]');
  
  if ('scrollRestoration' in history) history.scrollRestoration='manual';
  let pending,restoring=false;
   const storeKey='s04-'+location.pathname;
   let stored;try{stored=JSON.parse(localStorage.getItem(storeKey))}catch{}
   const resume=document.querySelector('.resume4');
   if(stored&&stored.y>240&&!location.hash&&!history.state?.reader){
     resume.hidden=false;resume.textContent='继续阅读 · '+stored.label+' →';
     resume.onclick=()=>{resume.hidden=true;restore({...stored,hash:location.hash})}
   }
   
  function save(){
    if(restoring||document.querySelector('dialog[open]'))return;
    const line=blocks.reduce((best,el,i)=>{
      const r=el.getBoundingClientRect();
      return r.height&&r.top<=100&&r.top>best.top?{i,top:r.top}:best;
    },{i:-1,top:-Infinity});
    const filters=['delivery-query','delivery-system'].map(id=>document.getElementById(id)?.value);
    const state={filters,y:scrollY,hash:location.hash,i:line.i,top:line.top,
      open:folds.flatMap((d,i)=>d.open?[i]:[]),
      tabs:tabs.filter(e=>e.checked).map(e=>e.id),
      tables:tables.flatMap((t,i)=>t.scrollTop||t.scrollLeft?[[i,t.scrollTop,t.scrollLeft]]:[])};
    history.replaceState({...history.state,readingY:scrollY,reader:state},'');
    if(state.y>240){
    state.label=document.querySelector('.portfolio-toc-desktop a[aria-current] .portfolio-toc-label')?.textContent?.trim()||'上次位置';
    state.phase=Array.from(document.querySelectorAll('.workflow-tabs button')).findIndex(x=>x.getAttribute('aria-pressed')==='true');state.step=document.querySelector('.workflow-step[aria-expanded=true]')?.textContent;
    state.mode=document.documentElement.dataset.mode;
    state.v4=vars.map(n=>n.type==='checkbox'?n.checked:n.value);
    try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{}
    }
  }
  function schedule(){
    clearTimeout(pending);
    pending=setTimeout(save,50);
  }
  function restore(state){
    if(!state||state.hash!==location.hash)return;
    restoring=true;
    if(state.v4)vars.forEach((el,i)=>{if(state.v4[i]==null)return;if(el.type==='checkbox')el.checked=state.v4[i];else el.value=state.v4[i];el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))});
    if(state.mode)window.mode04?.(state.mode,false);
    if(state.phase>=0){document.querySelectorAll('.workflow-tabs button')[state.phase]?.click();Array.from(document.querySelectorAll('.workflow-step')).find(x=>x.textContent===state.step)?.click()}
    clearTimeout(pending);
    tabs.forEach(r=>{if(state.tabs.includes(r.id)&&!r.checked)r.click()});
    ['delivery-query','delivery-system'].forEach((id,i)=>{
      const f=document.getElementById(id);
      if(f && state.filters?.[i]!=null){f.value=state.filters[i];f.dispatchEvent(new Event(i?'change':'input'))}
    });
    folds.forEach((fold,i)=>fold.open=state.open.includes(i));
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      const el=blocks[state.i];
      const top=el?.getClientRects().length?scrollY+el.getBoundingClientRect().top-state.top:state.y;
      window.scrollTo({top,behavior:'instant'});
      for(const [i,y,x] of state.tables)tables[i]?.scrollTo({top:y,left:x,behavior:'instant'});
      restoring=false;
    }));
  }
  document.addEventListener('reader:save',()=>{
    // Preserve the settled reading position before link focus scrolls the page.
    clearTimeout(pending);
    if(history.state?.reader?.hash!==location.hash)save();
  });
  document.addEventListener('readsettled',schedule);document.addEventListener('scroll',e=>{if(e.target!==document&&e.target.matches?.('.reader-table'))schedule()},{passive:true,capture:true});
  document.addEventListener('toggle',schedule,true);
  document.addEventListener('change',schedule);
  document.addEventListener('click',e=>{
    if(e.target.closest('a[href]')&&!e.target.closest('dialog,.portfolio-toc'))save();
  },true);
  window.addEventListener('pagehide',save);
  window.addEventListener('pageshow',()=>restore(history.state?.reader));
  window.addEventListener('popstate',e=>{
    clearTimeout(pending);
    restore(e.state?.reader);
  });
  if(history.state?.reader)restore(history.state.reader);
})();

});