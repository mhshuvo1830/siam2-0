(function(){
  document.addEventListener('DOMContentLoaded',()=>{
    const LL=window.LegacyLens;
    LL.initNavigation?.();
    LL.initDashboard?.();
    LL.initSearch?.();
    LL.initCopilot?.();
    LL.renderDebtCategories?.();
    LL.renderHotspots?.();
    LL.renderServices?.();
    LL.renderMigration?.();
    LL.initDependencyInteractions?.();
    LL.initModernization?.();
    LL.initOverviewArchitecture?.();
    setTimeout(()=>LL.getOverviewCy?.()?.fit(undefined,30),120);
  });
})();
