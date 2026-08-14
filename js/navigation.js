(function(){
  const LL = window.LegacyLens = window.LegacyLens || {};
  const labels = {overview:'Overview',architecture:'Architecture Map',health:'Code Health',dependencies:'Dependencies',modernization:'Modernization',migration:'Migration Plan',compare:'Compare Architecture'};

  function activeProjectName(){
    const select=document.getElementById('projectSelect');
    return select?.selectedOptions?.[0]?.textContent?.trim() || 'Atlas ERP Legacy';
  }

  LL.updateBreadcrumb = function(page){
    const activePage=page || document.querySelector('.page-section.active')?.dataset.page || 'overview';
    const crumb=document.getElementById('breadcrumb');
    if(crumb) crumb.textContent=`Projects / ${activeProjectName()} / ${labels[activePage] || activePage}`;
  };

  LL.navigateTo = function(page, options={}){
    if(!labels[page]) page='overview';
    document.querySelectorAll('.page-section').forEach(s=>s.classList.toggle('active', s.dataset.page===page));
    document.querySelectorAll('.nav-item[data-page]').forEach(b=>{
      const active=b.dataset.page===page;
      b.classList.toggle('active',active);
      if(active) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current');
    });
    LL.updateBreadcrumb(page);
    const sidebar=document.getElementById('sidebar');
    sidebar?.classList.remove('mobile-open');
    document.getElementById('sidebarOverlay')?.classList.remove('open');
    document.getElementById('mobileMenuBtn')?.setAttribute('aria-expanded','false');
    window.scrollTo({top:0,behavior:'smooth'});
    if(page==='architecture') setTimeout(()=>LL.ensureArchitectureGraph?.(),80);
    if(page==='health') setTimeout(()=>LL.ensureCharts?.(),80);
    if(page==='dependencies') setTimeout(()=>LL.ensureDependencyGraph?.(),80);
    if(page==='modernization') setTimeout(()=>LL.ensureModernArchitecture?.(),80);
    if(options.target && page==='health') setTimeout(()=>LL.highlightHotspot?.(options.target),150);
    if(options.target && page==='modernization') setTimeout(()=>LL.highlightService?.(options.target),150);
  };

  LL.initNavigation = function(){
    document.querySelectorAll('.nav-item[data-page]').forEach(btn=>btn.addEventListener('click',()=>LL.navigateTo(btn.dataset.page)));
    document.querySelectorAll('[data-page-link]').forEach(btn=>btn.addEventListener('click',()=>LL.navigateTo(btn.dataset.pageLink)));
    const sidebar = document.getElementById('sidebar');
    document.getElementById('sidebarCollapse')?.addEventListener('click',()=>{
      sidebar?.classList.toggle('collapsed');
      const icon = document.querySelector('#sidebarCollapse i');
      if(icon) icon.className = sidebar?.classList.contains('collapsed') ? 'fa-solid fa-angles-right' : 'fa-solid fa-angles-left';
    });
    document.getElementById('mobileMenuBtn')?.addEventListener('click',e=>{
      sidebar?.classList.add('mobile-open');
      document.getElementById('sidebarOverlay')?.classList.add('open');
      e.currentTarget.setAttribute('aria-expanded','true');
    });
    document.getElementById('sidebarOverlay')?.addEventListener('click',()=>{
      sidebar?.classList.remove('mobile-open');
      document.getElementById('sidebarOverlay')?.classList.remove('open');
      document.getElementById('mobileMenuBtn')?.setAttribute('aria-expanded','false');
    });
    LL.updateBreadcrumb('overview');
  };
})();
