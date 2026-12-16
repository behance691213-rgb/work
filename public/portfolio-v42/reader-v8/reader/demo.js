document.addEventListener('DOMContentLoaded',()=>{(()=>{
 const $=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s));
 function status(el,where='after'){
   const s=document.createElement('div');
   s.setAttribute('role','status');s.className='demo-status';el[where](s);return s;
 }
 const timers=new WeakMap();
 function flash(el){
   if(!el)return;
   clearTimeout(timers.get(el));el.classList.add('demo-changed');
   timers.set(el,setTimeout(()=>el.classList.remove('demo-changed'),1000));
 }
 function invalid(el,message){
   let note=$(el.id+'-hint');
   if(!note){
     note=document.createElement('span');note.className='demo-error';note.id=el.id+'-hint';
     el.after(note);el.setAttribute('aria-describedby',((el.getAttribute('aria-describedby')||'')+' '+note.id).trim());
   }
   note.hidden=!message;note.textContent=message;
   el.setAttribute('aria-invalid',String(!!message));
 }
 function watch(node,fn){
   new MutationObserver(fn).observe(node,{childList:true,subtree:true});
 }
 if($('check-items')){
   const checks=all('#check-items input'),s=status($('check-items'),'before');
   function update(reset=false){
     const count=checks.filter(c=>c.checked).length;
     s.textContent=reset?'检查清单已重置':count===checks.length?'全部检查完成':'还剩 '+(checks.length-count)+' 项待检查';
     $('reset').disabled=!count;
   }
   $('check-items').addEventListener('change',()=>update());
   $('reset').addEventListener('click',()=>update(true));update();
   for(const id of ['prob','conditions']){
     const input=$(id),out=$(id+'-value');
     const sync=()=>{input.setAttribute('aria-valuetext',out.textContent);flash(out)};
     input.addEventListener('input',sync);
     input.setAttribute('aria-valuetext',out.textContent);
   }
   $('loop-info').setAttribute('aria-live','polite');
   watch($('loop-info'),()=>flash($('loop-info')));
 }
 if(document.querySelector('.workflow-tabs')){
   const panel=document.querySelector('.workflow-panel'),s=status(panel,'before');
   const buttons=['上一步','下一步'].map((name,i)=>{
     const b=document.createElement('button');b.textContent=name;b.type='button';
     b.onclick=()=>{
       const choices=all('.workflow-step'),current=choices.findIndex(b=>b.getAttribute('aria-expanded')==='true');
       const d=i?1:-1;
       if(choices[current+d])choices[current+d].click();
       else{
         const stages=all('.workflow-tabs button'),n=stages.findIndex(b=>b.getAttribute('aria-pressed')==='true');
         stages[n+d]?.click();all('.workflow-step').at(i?0:-1)?.click();
       }
     };return b;
   });
   const label=document.createElement('span');s.classList.add('demo-steps');s.append(buttons[0],label,buttons[1]);
   function sync(){
     const active=document.querySelector('.workflow-step[aria-expanded=true]');
     if(!active)return;
     const n=Number(active.textContent.trim().split(' ')[0]);
     label.textContent='第 '+n+' / 18 步';buttons[0].disabled=n===1;buttons[1].disabled=n===18;
     flash(document.querySelector('.step-panel-title'));
   }
   watch(panel,sync);sync();
 }
 if($('submitRisk')){
   const submit=$('submitRisk'),panel=$('approvalPanel'),s=status($('riskResult'));
   let sent=false;
   const budgets=['oldB','newB','limitB'].map($);
   function sync(reset=false){
     budgets.forEach(el=>invalid(el,el.valueAsNumber>0?'':'请输入大于 0 的预算金额'));
     const failed=all('#riskChecks .bad').map(x=>x.parentElement.firstElementChild.textContent);
     s.textContent=(reset?'预算参数已恢复。':sent?'参数已变更，原模拟审批已失效。':'')+(failed.length?'请检查'+failed.join('、'):'校验通过，可提交模拟审批');
     sent=false;
   }
   for(const el of [...budgets,$('authorized'),$('fresh')])el.addEventListener('input',()=>sync());
   submit.addEventListener('click',()=>{sent=true;submit.disabled=true;s.textContent='待审批，请选择模拟批准或拒绝';flash(panel)});
   panel.addEventListener('click',e=>{
     if(!['approveRisk','rejectRisk'].includes(e.target.id))return;
     s.textContent=e.target.id==='approveRisk'?'已模拟批准':'已拒绝本次模拟申请';
     submit.disabled=false;submit.focus({preventScroll:true});flash(panel);
   },true);
   $('resetRisk').addEventListener('click',()=>sync(true));sync();
   $('budgetChecks').setAttribute('aria-live','polite');
   $('resetBudget').addEventListener('click',()=>flash($('budgetMetrics')));
 }
 if($('summaryScore')){
   const result=$('summaryScore'),s=status($('dimensions')),read=()=>result.querySelector('.big').textContent;
   let last=read(),reason='当前评分';
   function sync(){
     const now=read(),change=reason==='当前案例'?0:Number(now)-Number(last);
     s.textContent=reason+' · '+now+' 分'+(change?'（'+(change>0?'+':'')+change.toFixed(2)+'）':'')+' · '+result.querySelector('.level').textContent;
     last=now;reason='试算结果';flash(result);
   }
   sync();watch(result,sync);
   $('dimensions').addEventListener('change',e=>flash($('p'+e.target.id.slice(1))));
   $('resetScore').addEventListener('click',()=>reason='已恢复案例评分',true);
   all('[name=score-case]').forEach(r=>r.addEventListener('change',()=>{reason='当前案例'},true));
   watch($('ticket'),()=>flash($('ticket')));
   $('ticket').setAttribute('aria-live','polite');
 }
 if($('scenarios')){
   const f=$('f'),g=$('g'),fees=all('[data-case]'),risks=all('#g button[onclick]'),a=status($('scenarios')),b=status($('nums'),'before');
   function select(arr,index,s){
     arr.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
     s.textContent=(index<0?'手动调整':'当前示例 · '+arr[index].textContent)+' · 实时计算';
   }
   function feeErrors(){
     for(const el of all('#f input'))invalid(el,!el.disabled&&el.getAttribute('aria-invalid')==='true'?(el.id==='amt'?'金额须大于 0，最多两位小数':'费率范围 0% 至 100%，最多四位小数'):'');
   }
   function riskErrors(){
     all('#nums input').forEach((el,i)=>{
       const n=el.valueAsNumber;
       invalid(el,i>=5?Number.isInteger(n)&&n>=0?'':'请输入非负整数':i===2?n>0?'':'申请金额须大于 0':n>=0?'':'请输入非负金额');
     });
   }
   fees.forEach((el,i)=>el.addEventListener('click',()=>{select(fees,i,a);feeErrors();flash($('out'))}));
   risks.forEach((el,i)=>el.addEventListener('click',()=>{select(risks,i,b);riskErrors();flash($('verdict'))}));
   f.addEventListener('input',()=>{select(fees,-1,a);feeErrors()});
   f.addEventListener('change',e=>{select(fees,e.target===$('t')&&e.target.value==='A'?0:-1,a);feeErrors()});
   f.addEventListener('submit',()=>{feeErrors();flash($('out'));f.querySelector('[aria-invalid=true]')?.focus()});
   f.addEventListener('reset',()=>{select(fees,0,a);feeErrors();flash($('out'))});
   g.addEventListener('input',()=>{select(risks,-1,b);riskErrors()});
   g.addEventListener('reset',()=>{select(risks,1,b);setTimeout(riskErrors)});
   select(fees,0,a);select(risks,1,b);
   $('auth').addEventListener('change',()=>select(risks,-1,b));
   f.querySelector('[type=reset]').setAttribute('aria-label','恢复分润示例');
   g.querySelector('[type=reset]').setAttribute('aria-label','恢复交易风控示例');
 }
 for(const group of all('fieldset.switcher')){
   const choices=Array.from(group.querySelectorAll('input.choice'));
   if(!choices.length)continue;
   const s=status(group,'before');
   function sync(el){
     const i=choices.indexOf(el)+1;
     s.textContent=(el.name==='round'?'采样轮次':'业务环节')+' · '+i+' / '+choices.length+'　'+el.labels[0].textContent;
     const panel=$(el.getAttribute('aria-controls'));
     flash(panel?.querySelector('h4'));
     const label=el.labels[0],parent=label.parentElement;
     if(parent.scrollWidth>parent.clientWidth+1)parent.scrollLeft=label.offsetLeft-parent.offsetLeft-(parent.clientWidth-label.offsetWidth)/2;
   }
   choices.forEach((el,i)=>{el.setAttribute('aria-controls',el.name+'-panel-'+(i+1));el.addEventListener('change',()=>sync(el))});
   sync(choices.find(el=>el.checked));
 }
})();

});