
(()=>{
const h=document.querySelector('body>header,#surface .site-head');
function size(){document.documentElement.style.setProperty('--bar',h.offsetHeight+'px')}
new ResizeObserver(size).observe(h);size();
const key='nav-review-pos';
if(document.getElementById('surface')){
 document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');if(!a||!/^\/(projects|about)\//.test(a.pathname))return;
 try{sessionStorage.setItem(key,JSON.stringify([location.hash,scrollY]))}catch{}
 },true);
 window.addEventListener('pageshow',e=>{
 try{const [hash,y]=JSON.parse(sessionStorage.getItem(key)||'[]');sessionStorage.removeItem(key);
 if(hash===location.hash&&!e.persisted)requestAnimationFrame(()=>scrollTo({top:y,behavior:'instant'}))}catch{}
 });
}
})();
