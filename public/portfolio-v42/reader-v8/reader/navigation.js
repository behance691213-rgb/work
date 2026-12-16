(()=>{
 const header=document.currentScript.parentElement
 header.insertAdjacentHTML('beforeend',`<div class="top-actions"><button type="button" class="detail-theme" aria-label="切换主题"></button><button id="show-search" type="button" aria-label="搜索全文" aria-haspopup="dialog" aria-expanded="false" aria-controls="search-dialog"></button></div>`)
})()
