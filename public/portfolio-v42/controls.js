(()=>{
  const root=document.documentElement, key='yanghao-c02-theme';
  const media=matchMedia('(prefers-color-scheme: dark)');
  const names={system:'跟随系统',light:'浅色',paper:'纸色',dark:'深色'};
  let pending, pref='system';
  function read(){
    try {
      const v=localStorage.getItem(key);
      pref=Object.hasOwn(names,v)?v:'system';
    } catch {}
    root.dataset.theme=pref==='system'?(media.matches?'dark':'light'):pref;
  }
  read();
  document.addEventListener('DOMContentLoaded',()=>{
    const trigger=document.querySelector('#theme-toggle,.detail-theme');
    const order=['system','light','paper','dark'];
    const nextMode=()=>order[(order.indexOf(pending||pref)+1)%order.length];
    trigger.innerHTML=`<svg class="sky" width="20" height="20" viewBox="0 0 22 22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <g class="monitor"><path pathLength="1" d="M8 20h6m-3 0v-3M3.5 2.5h15a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2V4.5a2 2 0 0 1 2-2Z"/></g>
      <g class="orb"><circle cx="11" cy="11" r="4.5"/><path class="half" fill="currentColor" stroke="none" d="M11 6.5a4.5 4.5 0 0 1 0 9Z"/></g>
      <g class="sunbeams">${Array.from({length:8},(_,i)=>'<g transform="rotate('+i*45+' 11 11)"><path style="--ray:'+i+'" d="M11 1.5V4"/></g>').join('')}</g>
      <g class="page-icon"><path d="M13 2H5.5A2 2 0 0 0 3.5 4v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7.5Z M7.5 11.5h7M7.5 15h5"/><path class="fold" d="M13 2v4a1.5 1.5 0 0 0 1.5 1.5h4"/></g>
      <g class="sheen"><path d="M9 5 5 13M13 5l-4 8"/></g>
      <g class="night"><path d="M10 2.5a8.9 8.9 0 1 0 9.5 11.8A8.7 8.7 0 0 1 10 2.5Z"/><path class="spark" d="M16 1.5Q16 5 19.5 5Q16 5 16 8.5Q16 5 12.5 5Q16 5 16 1.5Z"/></g>
    </svg>`;
    const search=document.querySelector('#open-search,#show-search');
    if(search){
      const dialog=document.getElementById('search-dialog');
      const closeButton=dialog.querySelector('#search-close,.dialog-heading form button:not(#clear-query)');
      const glyph=`<svg class="lens" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="8.5" cy="8.5" r="6.5"/>
        <path class="handle" d="M13.1 13.1 18 18"/>
        <path class="cross" d="M4 4 16 16M16 4 4 16"/>
      </svg>`;
      search.innerHTML=glyph;
      dialog.querySelector('.glass')?.insertAdjacentHTML('beforebegin',glyph);
      dialog.querySelector('.glass')?.remove();
      closeButton.innerHTML=glyph;
      closeButton.classList.add('lens-close');
      closeButton.setAttribute('aria-label','关闭搜索');
      new MutationObserver(()=>search.setAttribute('aria-expanded',String(dialog.open)))
        .observe(dialog,{attributes:true,attributeFilter:['open']});
    }
    for(const button of [trigger,search,document.querySelector('.lens-close')].filter(Boolean)){
      button.classList.add('soft-touch');
      let cleanup;
      button.addEventListener('click',()=>{
        if(quiet.matches)return;
        button.classList.remove('pressed');
        void button.offsetWidth;
        button.classList.add('pressed');
        clearTimeout(cleanup);
        cleanup=setTimeout(()=>button.classList.remove('pressed'),620);
      },true);
    }
    function paint(){
      const mode=root.dataset.theme;
      trigger.dataset.mode=pref;
      trigger.removeAttribute('title');
      trigger.setAttribute('aria-label','当前'+names[pref]+(pref==='system'?'（'+names[mode]+'）':'')+'，切换到'+names[nextMode()]);

      document.dispatchEvent(new CustomEvent('themechange',{detail:{theme:mode,manual:pref!=='system'}}));
    }
    function choose(v){
      pending=null;
      pref=v;
      try{if(v==='system')localStorage.removeItem(key);else localStorage.setItem(key,v)}catch{}
      root.dataset.theme=v==='system'?(media.matches?'dark':'light'):v;
      paint();
    }
    const quiet=matchMedia('(prefers-reduced-motion: reduce)');
    let switches=[],cycle=0,transition,egg;
    function closeScene(){
      if(!egg)return;
      clearTimeout(egg.timer);
      egg.art.remove();
      egg=null;
    }
    function dismiss(){switches=[];closeScene()}
    function summit(){
      const art=document.createElement('div');
      art.className='summit-egg';
      art.setAttribute('aria-hidden','true');
      // The two feet alternate on the same ridge as the foreground path.
      const frames=[];
      for(let n=0;n<=96;n++){
        const u=n/12, step=Math.min(7,Math.floor(u)),p=u-step;
        const swing=p*p*(3-2*p), hop=Math.sin(p*Math.PI);
        const x=48+7*u, y=78-5*u-8.5-1.25*hop;
        const leg=side=>{
          const moves=step%2===side;
          const pos=Math.min(8.38,step+(moves?-.5+2*swing:.5));
          const dx=48+7*pos-x,dy=78-5*pos-y-(moves?3.8*hop:0);
          const knee=Math.sqrt(Math.max(0,6.2**2-(dx*dx+dy*dy)/4))/Math.hypot(dx,dy);
          return 'M0 0L'+(dx/2+dy*knee).toFixed(2)+' '+(dy/2-dx*knee).toFixed(2)+' '+dx.toFixed(2)+' '+dy.toFixed(2)+'l2 -.65';
        };
        frames.push({at:x+' '+y.toFixed(2),rear:leg(1),front:leg(0),hand:'M2 -6l'+(3+2.8*Math.cos(u*Math.PI)).toFixed(2)+' 3 4 -4'});
      }
      const sequence=key=>frames.map(frame=>frame[key]).join(';');
      const walk=key=>'<path d="'+frames[frames.length-1][key]+'"><animate attributeName="d" begin=".38s" dur="1.6s" fill="freeze" values="'+sequence(key)+'"/></path>';
      art.innerHTML=`<svg viewBox="0 0 216 98" width="216" height="98" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85" aria-hidden="true">
        <circle class="peak-sun" cx="61" cy="42" r="13" fill="#ffbf50" stroke="none"/>
        <g opacity=".36" stroke-width="1.4">
          <path d="M9 78L34 52 49 65 67 49 91 71M126 63L153 40 174 61 185 54 207 78"/>
          <path d="M24 63l10 1 3 -4 5 1M143 49l9 3 5 -5 8 5"/>
        </g>
        <path d="M16 86L39 72 48 78 104 38 116 36 135 52 146 49 194 86Z" fill="var(--peak-bg)" stroke="none"/>
        <path d="M16 86L39 72 48 78 104 38 116 36 135 52 146 49 194 86Z" fill="currentColor" opacity=".065" stroke="none"/>
        <path d="M104 38L116 36 135 52 146 49 194 86 116 86 103 63 114 56Z" fill="currentColor" opacity=".09" stroke="none"/>
        <path class="peak-ridge" pathLength="1" d="M16 86L39 72 48 78 104 38 116 36 135 52 146 49 194 86"/>
        <path opacity=".65" stroke-width="1.35" d="M78 57l11 1 7 -5 4 5 9 -8 8 5 4 -4 10 5M68 74l13 -9m35 1 10 11m16 -15 6 -1 9 7"/>
        <g class="peak-hiker">
          <g transform="translate(104 29.5)" stroke-width="2.45">
            <animateTransform attributeName="transform" type="translate" begin="0s" dur=".38s" values="48 69.5;48 69.5"/>
            <animateTransform attributeName="transform" type="translate" begin=".38s" dur="1.6s" fill="freeze" values="${sequence('at')}"/>
            <g opacity=".68">${walk('rear')}</g>${walk('front')}
            <g transform="rotate(2)">
              <animateTransform attributeName="transform" type="rotate" values="16;16;-4;2" keyTimes="0;0.85;0.96;1" dur="2.18s" fill="freeze"/>
              <path d="M0 -6L-4 -3 -4 0"><animate attributeName="d" begin="2s" dur=".32s" fill="freeze" values="M0 -6L-4 -3 -4 0;M0 -6L-5 -8 -8 -13"/></path>
              <rect x="-6" y="-10" width="5.8" height="10" rx="2" fill="#386777" stroke-width="1.2"/>
              <path d="M0 -1L.4 -7" stroke-width="6.4" stroke="#ef682c"/>
              <circle cx="1" cy="-12" r="3.15" stroke="none" fill="currentColor"/>
              <path d="M0 -13.5h5" stroke-width="1.7"/>
              <g stroke="#ef682c">${walk('hand')}</g>
            </g>
          </g>
        </g>
        <g class="peak-flag">
          <path d="M116 36V7"/>
          <path fill="#f45f36" stroke="none" d="M117 8Q123 5 130 8T144 8L140 14 144 20Q137 23 130 20T117 20Z">
            <animate attributeName="d" dur="1.04s" repeatCount="indefinite" values="M117 8Q123 5 130 8T144 8L140 14 144 20Q137 23 130 20T117 20Z;M117 8Q123 11 130 8T143 6L139 12 143 18Q137 16 130 20T117 20Z;M117 8Q123 5 130 8T144 8L140 14 144 20Q137 23 130 20T117 20Z"/>
          </path>
        </g>
        <g class="peak-spark" stroke="#ef9d29"><path d="M89 13v8m-4-4h8M153 23v7m-3.5-3.5h7M76 26v4m-2-2h4"/></g>
      </svg><span>人生苦短，<strong>干就完了！</strong></span>`;
      function place(){
        const r=trigger.getBoundingClientRect(),w=art.offsetWidth,h=art.offsetHeight;
        const y=r.bottom+h+18<=innerHeight?r.bottom+10:r.top-h-10;
        art.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';
        art.style.top=Math.max(8,Math.min(innerHeight-h-8,y))+'px';
      }
      document.body.append(art);
      place();
      egg={art,place,timer:setTimeout(closeScene,4600)};
    }
    window.addEventListener('click',event=>{
      if(!trigger.contains(event.target)&&!egg?.art.contains(event.target))dismiss();
    },true);
    let scrollY=window.scrollY;
    window.addEventListener('scroll',()=>{
      if(egg&&Math.abs(window.scrollY-scrollY)>6)closeScene();
      scrollY=window.scrollY;
    },{passive:true});
    window.addEventListener('resize',()=>egg?.place());
    for(const type of ['hashchange','popstate'])window.addEventListener(type,dismiss);
    window.addEventListener('keydown',event=>{if(event.key==='Escape')dismiss()});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)dismiss()});
    quiet.addEventListener('change',dismiss);
    function switchTheme(value,event){
      const rect=event.currentTarget.getBoundingClientRect();
      const x=event.detail?event.clientX:rect.left+rect.width/2;
      const y=event.detail?event.clientY:rect.top+rect.height/2;
      if(value===(pending||pref))return;
      pending=value;
      const token=++cycle;
      trigger.disabled=false;
      transition?.skipTransition();
      root.classList.remove("theme-reveal");
      closeScene();
      document.querySelector('.theme-wash')?.remove();
      const next=value==='system'?(media.matches?'dark':'light'):value;
      if(quiet.matches){
        choose(value);
        return;
      }
      const now=performance.now();
      switches=switches.filter(t=>now-t<=8000);
      if(event.currentTarget===trigger)switches.push(now);
      else switches=[];
      const reward=switches.length>=3;
      if(reward){
        switches=[];
        choose(value);
        summit();
        return;
      }
      const done=()=>{
        if(token!==cycle)return;
        trigger.disabled=false;
        if(document.activeElement===document.body)trigger.focus({preventScroll:true});
        transition=null;
        root.classList.remove('theme-reveal');
      };
      if(next===root.dataset.theme){choose(value);setTimeout(done,450);return}
      root.style.setProperty('--wave-origin',x+'px '+y+'px');
      root.style.setProperty('--wave-size',Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)))+'px');
      if(document.startViewTransition){
        root.classList.add('theme-reveal');
        try{
          transition=document.startViewTransition(()=>{if(token===cycle)choose(value)});
          transition.ready.catch(()=>{});
          transition.finished.then(done,done);
          return;
        }catch{}
      }
      choose(value);
      const wash=document.createElement('div');
      wash.className='theme-wash';
      document.body.append(wash);
      setTimeout(()=>{wash.remove();done()},460);
    }
    window.addEventListener('pagehide',()=>{
      transition?.skipTransition();trigger.disabled=false;closeScene();switches=[];
    });
    trigger.addEventListener('click',e=>switchTheme(nextMode(),e));
    document.querySelector('#reset-theme')?.addEventListener('click',e=>switchTheme('system',e));
    const sync=()=>{read();paint()};
    window.addEventListener('pageshow',sync);
    window.addEventListener('storage',e=>{if(!e.key||e.key===key)sync()});
    media.addEventListener('change',()=>{if(pref==='system')sync()});
    paint();

    const radios=[...document.querySelectorAll('main input[type=radio][id]')];
    function markRadio(r){
      for(const label of r.labels){
        label.classList.add('control-tab');
        label.classList.toggle('is-chosen',r.checked);
        label.classList.toggle('has-focus',r.matches(':focus-visible'));
      }
    }
    for(const r of radios){
      markRadio(r);
      r.addEventListener('change',()=>radios.filter(a=>a.name===r.name).forEach(markRadio));
      r.addEventListener('focus',()=>markRadio(r));
      r.addEventListener('blur',()=>markRadio(r));
    }
    window.addEventListener('pageshow',()=>radios.forEach(markRadio));
    document.addEventListener('reset',()=>requestAnimationFrame(()=>radios.forEach(markRadio)));
    const loops=[...document.querySelectorAll('[data-loop]')];
    function markLoop(active){loops.forEach(l=>l.setAttribute('aria-pressed',String(l===active)))}
    if(loops.length){
      markLoop(loops.find(l=>l.querySelector('rect')?.getAttribute('fill')==='var(--marker)'));
      for(const l of loops){
        l.addEventListener('click',()=>markLoop(l));
        l.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key))markLoop(l)});
      }
    }
    const query=document.querySelector('#query'), matches=document.querySelector('#matches');
    if(query && matches){
      const clear=document.createElement('button');
      clear.type='button';clear.id='clear-query';clear.textContent='清空';
      document.querySelector('.dialog-heading form').prepend(clear);
      clear.onclick=()=>{query.value='';query.dispatchEvent(new Event('input'));query.focus()};
      const refresh=()=>{clear.hidden=!query.value;matches.scrollTop=0};
      query.addEventListener('input',refresh);refresh();
      query.addEventListener('keydown',e=>{
        if(e.isComposing||e.keyCode===229||!matches.firstElementChild?.matches('a'))return;
        if(['ArrowDown','ArrowUp','Enter'].includes(e.key)){
          e.preventDefault();
          if(e.key==='Enter')matches.firstElementChild.click();
          else (e.key==='ArrowDown'?matches.firstElementChild:matches.lastElementChild).focus();
        }
      });
      matches.addEventListener('keydown',e=>{
        if(!['ArrowUp','ArrowDown'].includes(e.key))return;
        e.preventDefault();
        ((e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling)||query).focus();
      });
    }
  });
})();
