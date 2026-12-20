(()=>{
let peak=0,low=0,shown=false,timer,idle,last=-1,lastY=-1;
document.addEventListener('readframe',({detail:{y,value}})=>{
 const btn=document.querySelector('.reader-launch'),p=Math.round(100*value);
 if(last!==p){document.querySelectorAll('.s4pct,.s5pct,.s3pct').forEach(n=>n.textContent=p+'%');last=p}
 if(y===lastY)return;
 lastY=y;clearTimeout(idle);idle=setTimeout(()=>document.dispatchEvent(new Event('readsettled')),210);
 if(!btn||document.querySelector('dialog[open]'))return;
 if(btn.hidden||y<=240){peak=low=y;shown=false}
 else if(shown){low=Math.min(low,y);if(y-low>=12){shown=false;peak=y}}
 else{peak=Math.max(peak,y);if(peak-y>=48){low=y;shown=true}}
 const flag=document.querySelector('.s3pct')?'upward':document.querySelector('.s5pct')?'up5':'up4';
 btn.classList.toggle(flag,shown);btn.classList.remove('at-rest');
 clearTimeout(timer);if(shown)timer=setTimeout(()=>btn.classList.add('at-rest'),2500);
});
window.addEventListener('load',()=>{last=-1;window.dispatchEvent(new Event('resize'))});
// Delay changes until a tap or a horizontal drag is established.
let drag;
window.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='touch'||!e.target.matches('input[type=range]')||e.target.disabled)return;
 const input=e.target;
 drag={input,id:e.pointerId,x:e.clientX,y:e.clientY,old:input.value,axis:''};
 input.setPointerCapture(e.pointerId);
},true);
function setValue(x){
 const {input}=drag,r=input.getBoundingClientRect(),min=Number(input.min||0),max=Number(input.max||100);
 const q=Math.min(1,Math.max(0,(x-r.left-8)/Math.max(1,r.width-16)));
 const before=input.value;
 input.value=min+(max-min)*q;
 if(input.value!==before)input.dispatchEvent(new Event('input',{bubbles:true}));
}
for(const type of ['input','change'])window.addEventListener(type,e=>{
 if(drag&&e.target===drag.input&&drag.axis!=='x'){e.stopImmediatePropagation();drag.input.value=drag.old}
},true);
window.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const dx=Math.abs(e.clientX-drag.x),dy=Math.abs(e.clientY-drag.y);
 if(!drag.axis&&Math.max(dx,dy)>=7)drag.axis=dx>1.35*dy?'x':'y';
 if(drag.axis==='x')setValue(e.clientX);
},true);
function finish(e){
 if(!drag||e.pointerId!==drag.id)return;
 const {input,axis,old}=drag;
 if(e.type==='pointercancel'||axis==='y'||(!axis&&Math.abs(e.clientY-drag.y)>7)){
  const changed=input.value!==old;input.value=old;drag=null;
  if(changed)input.dispatchEvent(new Event('input',{bubbles:true}));
 }else{
  drag.axis='x';setValue(e.clientX);drag=null;
  if(input.value!==old)input.dispatchEvent(new Event('change',{bubbles:true}));
 }
}
window.addEventListener('pointercancel',finish,true);window.addEventListener('pointerup',finish,true);
window.detailGroups=()=>{
 for(const sheet of document.querySelectorAll('.score-rule-group>.sheet')){
  const table=sheet.querySelector('table'),groups=new Map();
  for(const row of table.tBodies[0].rows){
   if(!row.dataset.scene)continue;
   if(!groups.has(row.dataset.scene))groups.set(row.dataset.scene,[]);
   groups.get(row.dataset.scene).push(row);
  }
  if(groups.size<2||[...groups.values()].flat().length!==table.tBodies[0].rows.length)continue;
  for(const rows of groups.values()){
   const d=document.createElement('details'),title=document.createElement('summary'),box=sheet.cloneNode(false),t=table.cloneNode(false);
   title.textContent=rows[0].cells[0].querySelector('a')?.textContent||rows[0].cells[0].innerText;
   d.className='scene-group';t.append(table.tHead.cloneNode(true));t.createTBody().append(...rows);box.append(t);d.append(title,box);sheet.before(d);
  }
  sheet.remove();
 }
 const arch=document.querySelector('#m2 .arch');
 if(arch){
  const panel=document.createElement('div');panel.className='role-note';panel.setAttribute('aria-live','polite');
  arch.querySelectorAll('.arch-agent-label').forEach(label=>label.addEventListener('click',e=>{
   e.preventDefault();const radio=document.getElementById(label.htmlFor);radio.click();
   const pane=document.querySelector('#agents [data-pane="'+label.htmlFor.split('-').pop()+'"]');
   const link=document.createElement('a');link.href='#agents';link.textContent='查看详细设计 ↗';
   const oldTop=label.getBoundingClientRect().top;
   panel.replaceChildren(pane.querySelector('h4').textContent+' · '+pane.querySelector('.field p').textContent,document.createElement('br'),link);
   (label.closest('.agent-layer')||label).after(panel);
   const delta=label.getBoundingClientRect().top-oldTop;if(Math.abs(delta)>1)scrollBy({top:delta,behavior:'instant'});
  }));
 }
};
})();
