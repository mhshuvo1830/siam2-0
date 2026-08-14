(function(){
  const LL=window.LegacyLens=window.LegacyLens||{};
  const D=()=>window.LegacyLensData;
  LL.initSearch=function(){
    const input=document.getElementById('globalSearch'), results=document.getElementById('searchResults'); if(!input||!results)return;
    const render=()=>{const q=input.value.trim().toLowerCase();if(!q){results.classList.remove('visible');results.innerHTML='';return;}const matches=D().searchItems.filter(x=>x.name.toLowerCase().includes(q));results.innerHTML=matches.length?matches.map((x,i)=>`<button class="search-result-item" data-idx="${D().searchItems.indexOf(x)}"><span>${x.name}</span><small>${x.page}</small></button>`).join(''):'<div class="search-empty">No matching modules or services found.</div>';results.classList.add('visible');};
    input.addEventListener('input',render);input.addEventListener('focus',render);
    results.addEventListener('click',e=>{const btn=e.target.closest('.search-result-item');if(!btn)return;const item=D().searchItems[Number(btn.dataset.idx)];input.value='';results.classList.remove('visible');LL.navigateTo(item.page,{target:item.target});});
    document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap'))results.classList.remove('visible');});
  };
})();
