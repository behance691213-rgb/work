(()=>{
 const d=document.querySelector('#viewer'),op=document.querySelector('#profile .portrait'),x=d.querySelector('button'),img=d.querySelector('img');
 let start=null,closing=false,pointer=false;
 function mode(value){pointer=value;op.classList.toggle('pointer-focus',value)}
 op.addEventListener('pointerdown',()=>mode(true));
 document.addEventListener('keydown',e=>{if(e.key==='Tab'||e.key==='Escape'||e.target===op)mode(false)},true);
 op.addEventListener('click',e=>{
  if(d.open)return;
  mode(e.detail>0||pointer);img.src=op.querySelector('img').src;
  d.showModal();d.getBoundingClientRect();d.classList.add('active');
 });
 function reset(){start=null;d.classList.remove('dragging');d.style.removeProperty('--drag');d.style.removeProperty('--dim')}
 function close(){
  if(closing||!d.open)return;
  closing=true;d.classList.remove('dragging','active');start=null;
  setTimeout(()=>{d.close();reset();closing=false;
   if(pointer){if(document.activeElement===op)op.blur();if(document.activeElement===document.getElementById('profile'))document.activeElement.blur()}
   else op.focus({preventScroll:true});
  },matchMedia('(prefers-reduced-motion:reduce)').matches?0:220)
 }
 d.addEventListener('cancel',e=>{e.preventDefault();mode(false);close()});
 d.addEventListener('click',e=>{if(e.target===d||x.contains(e.target)){if(e.detail)mode(true);close()}});
 d.addEventListener('pointerdown',e=>{
  if(!e.isPrimary){reset();return}
  if(closing||x.contains(e.target)||e.pointerType==='mouse')return;
  mode(true);start={y:e.clientY,id:e.pointerId,time:performance.now()};
 });
 d.addEventListener('pointermove',e=>{
  if(!start||e.pointerId!==start.id)return;
  const y=Math.max(0,e.clientY-start.y);if(y<6&&!d.classList.contains('dragging'))return;
  d.classList.add('dragging');d.style.setProperty('--drag',y+'px');d.style.setProperty('--dim',Math.max(.32,1-y/innerHeight*1.6));
 });
 d.addEventListener('pointerup',e=>{
  if(!start||e.pointerId!==start.id)return;
  const y=e.clientY-start.y;
  if(y>Math.min(90,innerHeight*.12)||(y>35&&performance.now()-start.time<240))close();else reset();
 });
 d.addEventListener('pointercancel',reset);
 window.addEventListener('hashchange',()=>{if(d.open){mode(true);close()}});
})();
