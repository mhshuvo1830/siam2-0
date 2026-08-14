(function(){
  const LL=window.LegacyLens=window.LegacyLens||{};
  const D=()=>window.LegacyLensData;
  let depCy=null;
  const riskColor={Low:'#22c55e',Medium:'#eab308',High:'#f97316',Critical:'#ef4444'};

  function buildElements(){
    const nodes=D().modules.map(m=>({data:{id:m.id,label:m.name,risk:m.risk,category:m.category}}));
    const edges=D().architectureEdges.map((e,i)=>({data:{id:`d${i}`,source:e[0],target:e[1]}}));
    return [...nodes,...edges];
  }

  function style(){return [
    {selector:'node',style:{'background-color':ele=>ele.data('category')==='Shared Dependency'?'#8b5cf6':riskColor[ele.data('risk')],'border-color':'#0b0f17','border-width':2,'label':'data(label)','color':'#d8e2ef','font-size':9,'text-wrap':'wrap','text-max-width':90,'text-valign':'bottom','text-margin-y':7,'width':34,'height':34}},
    {selector:'edge',style:{'curve-style':'bezier','line-color':'#40516a','target-arrow-color':'#50627a','target-arrow-shape':'triangle','width':1.7,'arrow-scale':.72,'opacity':.78}},
    {selector:'.critical-edge',style:{'line-color':'#ef4444','target-arrow-color':'#ef4444','width':2.7,'opacity':1}}
  ];}

  function setTitle(filter){
    const title=document.getElementById('dependencyGraphTitle');if(!title)return;
    title.textContent={All:'Dependency Graph',Critical:'Critical-Risk Neighborhood',Circular:'Circular Dependency Loop',Shared:'Shared Dependency Neighborhood'}[filter]||'Dependency Graph';
  }

  function visibleFor(filter){
    if(!depCy)return depCy?.collection();
    if(filter==='All') return depCy.elements();
    if(filter==='Circular'){
      const ids=['order','inventory','pricing'];
      return depCy.nodes().filter(n=>ids.includes(n.id())).union(depCy.edges().filter(e=>ids.includes(e.source().id())&&ids.includes(e.target().id())));
    }
    if(filter==='Shared'){
      const seeds=depCy.nodes().filter(n=>n.data('category')==='Shared Dependency');
      return seeds.union(seeds.neighborhood());
    }
    if(filter==='Critical'){
      const seeds=depCy.nodes().filter(n=>n.data('risk')==='Critical');
      return seeds.union(seeds.neighborhood());
    }
    return depCy.elements();
  }

  LL.filterDependencyGraph=function(filter='All'){
    if(!depCy)return;
    depCy.elements().show().removeClass('critical-edge');
    const visible=visibleFor(filter);
    depCy.elements().difference(visible).hide();
    if(filter==='Circular') visible.edges().addClass('critical-edge');
    setTitle(filter);
    const layout=filter==='Circular'?{name:'circle',padding:70}:{name:'cose',animate:false,fit:true,padding:45,nodeRepulsion:8000,idealEdgeLength:100,gravity:.7};
    depCy.layout(layout).run();
    setTimeout(()=>depCy?.fit(visible,45),30);
  };

  LL.ensureDependencyGraph=function(){
    if(depCy){depCy.resize();const active=document.querySelector('#dependencyFilters button.active')?.dataset.filter||'All';LL.filterDependencyGraph(active);return depCy;}
    const el=document.getElementById('dependencyGraph');if(!el)return null;
    if(!window.cytoscape){el.innerHTML='<div class="graph-unavailable"><div><i class="fa-solid fa-triangle-exclamation"></i>Graph library could not be loaded. Check your internet connection.</div></div>';return null;}
    depCy=cytoscape({container:el,elements:buildElements(),style:style(),layout:{name:'cose',animate:false,fit:true,padding:45,nodeRepulsion:8000,idealEdgeLength:100,gravity:.7}});
    depCy.on('tap','node',evt=>LL.showNodeDetails?.(evt.target.id()));
    const active=document.querySelector('#dependencyFilters button.active')?.dataset.filter||'All';LL.filterDependencyGraph(active);
    return depCy;
  };

  LL.initDependencyInteractions=function(){
    document.querySelectorAll('#dependencyFilters button').forEach(btn=>btn.addEventListener('click',()=>{
      document.querySelectorAll('#dependencyFilters button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
      LL.ensureDependencyGraph?.();LL.filterDependencyGraph(btn.dataset.filter);
    }));
    document.getElementById('inspectDependencies')?.addEventListener('click',()=>document.getElementById('circularInspector')?.scrollIntoView({behavior:'smooth',block:'center'}));
    document.getElementById('previewRefactor')?.addEventListener('click',()=>LL.openModal?.('refactorModal'));
  };
})();
