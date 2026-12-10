// V3.0: deterministic XOR model and scoped Canvas lifecycle.
export function createNetwork(){
  const sizes=[2,5,4,1], dataset=[[[0,0],0],[[0,1],1],[[1,0],1],[[1,1],0]];
  let W,B,epoch,history;
  const sigmoid=x=>1/(1+Math.exp(-x));
  function forward(x){const a=[x];W.forEach((m,l)=>a.push(m.map((r,j)=>{const z=r.reduce((s,v,i)=>s+v*a[l][i],B[l][j]);return l===W.length-1?sigmoid(z):Math.tanh(z)})));return a}
  function gradient(a,y){const d=Array(W.length);d[2]=[a[3][0]-y];for(let l=1;l>=0;l--)d[l]=a[l+1].map((v,i)=>(1-v*v)*W[l+1].reduce((s,r,j)=>s+r[i]*d[l+1][j],0));return {w:W.map((m,l)=>m.map((r,j)=>r.map((_,i)=>d[l][j]*a[l][i]))),b:d}}
  function loss(){return dataset.reduce((s,[x,y])=>{const p=Math.max(1e-8,Math.min(1-1e-8,forward(x)[3][0]));return s-y*Math.log(p)-(1-y)*Math.log(1-p)},0)/dataset.length}
  function train(n){for(let k=0;k<n;k++){const gs=dataset.map(([x,y])=>gradient(forward(x),y));W.forEach((m,l)=>m.forEach((r,j)=>{r.forEach((v,i)=>r[i]-=.55*gs.reduce((s,g)=>s+g.w[l][j][i],0)/4);B[l][j]-=.55*gs.reduce((s,g)=>s+g.b[l][j],0)/4}));epoch++}history.push([epoch,loss()])}
  function reset(){let seed=1127;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);W=sizes.slice(1).map((n,l)=>Array.from({length:n},()=>Array.from({length:sizes[l]},()=> (rand()-.5)*2.4)));B=sizes.slice(1).map(n=>Array.from({length:n},()=> (rand()-.5)*.4));epoch=0;history=[[0,loss()]]}
  reset();
  return {sizes,dataset,forward,gradient,loss,train,reset,get weights(){return W},get epoch(){return epoch},get history(){return history}};
}
export function mountNeuralNetwork(root){
  const $=s=>root.querySelector(s),canvas=$('[data-nn="scene"]'),ctx=canvas.getContext('2d');
  if(!ctx)return ()=>{};
  const net=createNetwork(),sizes=net.sizes,dataset=net.dataset,dur=[1000,2200,1100,2200,900],desc=['输入：将两个二进制特征送入网络。','前向传播：加权求和并应用激活函数。','损失计算：比较预测结果与目标值。','反向传播：由输出层向前计算参数梯度。','参数更新：梯度下降调整权重与偏置。'];
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)'), phaseButtons=Array.from(root.querySelectorAll('[data-phase]'));
  let phase=0,elapsed=0,sampleIndex=1,A,G,avgLoss=0,playing=!motion.matches,last=0,clock=0,angle=.30,tilt=.16,visible=false,drag=null,cw=0,ch=0,frame=0,lastPaint=0,disposed=false;
  const ref=name=>$('[data-nn="'+name+'"]');
  const listeners=[];
  function on(target,event,handler){target.addEventListener(event,handler);listeners.push(()=>target.removeEventListener(event,handler))}
  function refresh(){const [x,y]=dataset[sampleIndex];A=net.forward(x);G=net.gradient(A,y);avgLoss=net.loss();ref('sample').textContent=x.join('⊕')+'='+y;ref('pred').textContent=A[3][0].toFixed(3);ref('loss').textContent=avgLoss.toFixed(3);ref('epoch').textContent=String(net.epoch);const max=Math.max(1,...net.history.map(p=>p[1])),end=Math.max(400,net.epoch),pts=net.history.map(([x,y])=>[3+x/end*294,63-y/max*60]),p=pts[pts.length-1];ref('lossline').setAttribute('d',pts.map((q,i)=>(i?'L':'M')+q.join(',')).join(' '));ref('lossdot').setAttribute('cx',String(p[0]));ref('lossdot').setAttribute('cy',String(p[1]));ref('chart-caption').textContent='初始 '+net.history[0][1].toFixed(3)+' → 当前 '+avgLoss.toFixed(3)+' · '+net.epoch+' 轮';ref('desc').textContent=desc[phase];phaseButtons.forEach((b,i)=>{b.classList.toggle('current',phase===i);b.setAttribute('aria-current',phase===i?'step':'false')})}
  function reset(){net.reset();phase=0;elapsed=0;clock=0;sampleIndex=1;refresh();draw()}
  function next(){if(phase===4){sampleIndex=(sampleIndex+1)%4;phase=0;if(net.epoch>=1200){reset();return}}else{phase++;if(phase===4)net.train(40)}elapsed=0;refresh();draw()}
  function resize(){const r=canvas.getBoundingClientRect();cw=r.width;ch=r.height;if(!cw||!ch)return;const dpr=Math.min(cw<480?1.5:2,window.devicePixelRatio||1);canvas.width=Math.round(cw*dpr);canvas.height=Math.round(ch*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);if(A)draw()}
  function draw(){
    if(!cw||!ch||!A||disposed)return;
    ctx.clearRect(0,0,cw,ch);
    const sc=Math.min(cw/600,ch/350),ox=(cw-600*sc)/2,oy=(ch-350*sc)/2;
    ctx.save();ctx.translate(ox,oy);ctx.scale(sc,sc);
    const frac=Math.min(1,elapsed/dur[phase]),time=clock/1000;
    const project=(x,y,z)=>({x:300+(x-300)*Math.cos(angle)+z*Math.sin(angle),y:170+(y-170)+z*.48+(x-300)*tilt*.18});
    const nodes=sizes.map((n,l)=>Array.from({length:n},(_,i)=>{const x=80+l*147,y=n===1?163:163+(i-(n-1)/2)*48,z=(i%2===0?1:-1)*(l===0||l===3?12:32);return {...project(x,y,z),l,i,z}}));
    for(let k=0;k<(cw<400?5:8);k++){ctx.beginPath();for(let x=5;x<=595;x+=(cw<400?9:6)){const y=178+(k-3.5)*12+23*Math.sin(x*.014+time*.55+k*.28)+10*Math.cos(x*.024-time*.38);if(x===5)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.strokeStyle='rgba(70,132,222,'+(.055+k*.006)+')';ctx.lineWidth=.9;ctx.stroke()}
    for(let i=0;i<(cw<400?24:56);i++){const p=(i*.071+time*.07)%1,x=8+p*584,k=i%(cw<400?5:8),y=178+(k-3.5)*12+23*Math.sin(x*.014+time*.55+k*.28)+10*Math.cos(x*.024-time*.38);ctx.beginPath();ctx.arc(x,y,i%5===0?1.8:.9,0,Math.PI*2);ctx.fillStyle=i%5===0?'#78b6ff':'#b1cdef';ctx.fill()}
    for(let l=3;l>=0;l--){const x=80+l*147,pts=[project(x,42,-52),project(x,42,52),project(x,282,52),project(x,282,-52)];ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();const g=ctx.createLinearGradient(pts[0].x,pts[0].y,pts[2].x,pts[2].y);g.addColorStop(0,'rgba(255,255,255,.68)');g.addColorStop(1,'rgba(155,194,247,.13)');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(100,150,220,.28)';ctx.lineWidth=1;ctx.stroke();for(let j=1;j<6;j++){const a=project(x,42+j*40,-52),b=project(x,42+j*40,52);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle='rgba(100,150,220,.10)';ctx.stroke()}}
    function curve(a,b,t){const u=1-t,m=(a.x+b.x)/2;return {x:u*u*u*a.x+3*u*u*t*m+3*u*t*t*m+t*t*t*b.x,y:u*u*u*a.y+3*u*u*t*a.y+3*u*t*t*b.y+t*t*t*b.y}}
    const forward=phase===1,back=phase===3,band=forward?frac*3:back?(1-frac)*3:-5;
    for(let l=0;l<3;l++){for(let j=0;j<nodes[l+1].length;j++){for(let i=0;i<nodes[l].length;i++){const a=nodes[l][i],b=nodes[l+1][j],v=net.weights[l][j][i],gr=G.w[l][j][i],m=(a.x+b.x)/2,active=(forward||back)&&Math.abs(band-l-.5)<.72;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.bezierCurveTo(m,a.y,m,b.y,b.x,b.y);ctx.strokeStyle=active?(back?'rgba(115,82,203,.46)':'rgba(35,93,229,.45)'):(v<0?'rgba(128,111,189,.24)':'rgba(63,113,191,.22)');ctx.lineWidth=.55+Math.min(2.2,Math.abs(v)*.57)+(active?.45:0);ctx.stroke();if(active&&((i+j+l)%2===0||cw>460)){let t=(time*.55+i*.17+j*.11)%1;if(back)t=1-t;const p=curve(a,b,t);ctx.beginPath();ctx.arc(p.x,p.y,back?1.8+Math.min(2,Math.abs(gr)*3):2.4,0,Math.PI*2);ctx.fillStyle=back?'#8b64da':'#235de5';ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=cw<400?0:5;ctx.fill();ctx.shadowBlur=0}}}}
    for(let l=0;l<4;l++){const center=project(80+l*147,0,0);ctx.textAlign='center';ctx.font='700 13px -apple-system,BlinkMacSystemFont,sans-serif';ctx.fillStyle='#315680';ctx.fillText(['输入层','隐藏层 01','隐藏层 02','输出层'][l],center.x,20);ctx.font='10px ui-monospace,monospace';ctx.fillStyle='#6587b0';ctx.fillText(['INPUT · 2','TANH · 5','TANH · 4','SIGMOID · 1'][l],center.x,35);for(const n of nodes[l]){const v=A[l][n.i],r=l===3?12:9.5,active=(phase===0&&l===0)||(forward&&Math.abs(band-l)<.8)||(phase===2&&l===3)||(back&&Math.abs(band-l)<.8)||phase===4;ctx.beginPath();ctx.arc(n.x,n.y,r+7,0,Math.PI*2);ctx.fillStyle=active?'rgba(35,93,229,.13)':'rgba(100,150,220,.055)';ctx.fill();const g=ctx.createRadialGradient(n.x-r*.28,n.y-r*.38,1,n.x,n.y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.35,active?'#d3e7ff':'#f1f7ff');g.addColorStop(1,v<0?'#9b8bc8':active?'#235de5':'#8ab0e4');ctx.fillStyle=g;ctx.beginPath();ctx.arc(n.x,n.y,r,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.1;ctx.stroke();if(l===0||l===3){ctx.font='700 12px ui-monospace,monospace';ctx.fillStyle='#254f87';ctx.fillText(v.toFixed(l===3?2:0),n.x,n.y+r+15)}}}
    ctx.font='700 11px ui-monospace,monospace';ctx.textAlign='left';ctx.fillStyle=forward?'#235de5':'#7191b9';ctx.fillText('FORWARD  →',43,324);ctx.textAlign='right';ctx.fillStyle=back?'#805ac9':'#7191b9';ctx.fillText('←  BACKPROP',557,324);ctx.textAlign='center';ctx.fillStyle='#3b6397';ctx.fillText('L = '+avgLoss.toFixed(4),300,324);ctx.restore();
  }
  function syncLoop(){if(disposed)return;if(playing&&visible&&!document.hidden){if(!frame){last=0;lastPaint=0;frame=requestAnimationFrame(tick)}}else if(frame){cancelAnimationFrame(frame);frame=0;last=0;lastPaint=0}}
  function tick(now){frame=0;if(disposed||!playing||!visible||document.hidden){last=0;return}const dt=last?Math.min(65,now-last):0;last=now;elapsed+=dt;clock+=dt;const interval=cw<480?1000/30:1000/45;if(elapsed>=dur[phase]){next();lastPaint=now}else if(!lastPaint||now-lastPaint>=interval){draw();lastPaint=now}frame=requestAnimationFrame(tick)}
  function setPlaying(p){playing=p;ref('play').textContent=p?'暂停':'播放';ref('play').setAttribute('aria-pressed',String(!p));ref('status').textContent=p?'实时训练 · XOR':'已暂停 · XOR';draw();syncLoop()}
  on(ref('play'),'click',()=>setPlaying(!playing));on(ref('step'),'click',()=>{setPlaying(false);next()});on(ref('reset'),'click',reset);
  phaseButtons.forEach(b=>on(b,'click',()=>{setPlaying(false);const target=Number(b.dataset.phase);let limit=5;while(phase!==target&&limit-->0)next()}));
  on(canvas,'pointerdown',e=>{drag={x:e.clientX,y:e.clientY,a:angle,t:tilt};if(e.pointerType==='mouse')canvas.setPointerCapture(e.pointerId)});
  on(canvas,'pointermove',e=>{if(!drag)return;angle=Math.max(-.85,Math.min(.85,drag.a+(e.clientX-drag.x)*.007));tilt=Math.max(-.65,Math.min(.65,drag.t+(e.clientY-drag.y)*.004));draw()});
  ['pointerup','pointercancel','pointerleave','lostpointercapture'].forEach(s=>on(canvas,s,()=>drag=null));
  on(canvas,'keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();angle=Math.max(-.85,Math.min(.85,angle+(e.key==='ArrowLeft'?-.08:.08)));draw()}});
  const ro=typeof ResizeObserver==='undefined'?null:new ResizeObserver(resize);if(ro)ro.observe(canvas);else on(window,'resize',resize);
  const io=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(es=>{visible=es[0].isIntersecting;syncLoop()},{threshold:.01});if(io)io.observe(canvas);else visible=true;
  on(document,'visibilitychange',syncLoop);if(motion.addEventListener)on(motion,'change',e=>{if(e.matches)setPlaying(false)});
  reset();resize();setPlaying(playing);
  return ()=>{disposed=true;if(frame)cancelAnimationFrame(frame);ro?.disconnect();io?.disconnect();listeners.forEach(remove=>remove())};
}
