(function(){
  const LL = window.LegacyLens = window.LegacyLens || {};
  const D=()=>window.LegacyLensData;
  let overviewCy=null, architectureCy=null;
  const riskColor={Low:'#22c55e',Medium:'#eab308',High:'#f97316',Critical:'#ef4444'};

  function elements(){
    const nodes=D().modules.map(m=>({data:{id:m.id,label:m.name,risk:m.risk,category:m.category}}));
    const edges=D().architectureEdges.map((e,i)=>({data:{id:`e${i}`,source:e[0],target:e[1]}}));
    return [...nodes,...edges];
  }
  function style(){return [
    {selector:'node',style:{'background-color':ele=>ele.data('category')==='Shared Dependency'?'#8b5cf6':riskColor[ele.data('risk')],'label':'data(label)','color':'#d8e2ef','font-size':9,'font-family':'Inter','text-wrap':'wrap','text-max-width':90,'text-valign':'bottom','text-margin-y':7,'width':32,'height':32,'border-width':2,'border-color':'#0b0f17'}},
    {selector:'edge',style:{'curve-style':'bezier','target-arrow-shape':'triangle','target-arrow-color':'#50627a','line-color':'#3a4a60','width':1.5,'arrow-scale':.7,'opacity':.75}},
    {selector:'.faded',style:{'opacity':.12}},
    {selector:'.highlighted',style:{'border-width':4,'border-color':'#e2f5ff','overlay-color':'#38bdf8','overlay-opacity':.08}},
    {selector:'edge.highlighted',style:{'line-color':'#38bdf8','target-arrow-color':'#38bdf8','width':2.5,'opacity':1}}
  ];}
  function makeCy(container,openDrawer=true){
    const cy=cytoscape({container,elements:elements(),style:style(),layout:{name:'cose',animate:false,fit:true,padding:32,nodeRepulsion:8500,idealEdgeLength:105,gravity:.6}});
    cy.on('tap','node',evt=>{
      const node=evt.target;
      cy.elements().addClass('faded').removeClass('highlighted');
      node.closedNeighborhood().removeClass('faded').addClass('highlighted');
      LL.showNodeDetails?.(node.id(),{openDrawer});
    });
    cy.on('tap',evt=>{if(evt.target===cy){cy.elements().removeClass('faded highlighted');}});
    return cy;
  }
  LL.initOverviewArchitecture=function(){const el=document.getElementById('overviewArchitectureGraph');if(el && !overviewCy){if(window.cytoscape) overviewCy=makeCy(el,true);else el.innerHTML='<div class="graph-unavailable"><div><i class="fa-solid fa-triangle-exclamation"></i>Graph library could not be loaded. Check your internet connection.</div></div>';}return overviewCy;};
  LL.ensureArchitectureGraph=function(){const el=document.getElementById('architectureGraph');if(el && !architectureCy){if(window.cytoscape) architectureCy=makeCy(el,false);else el.innerHTML='<div class="graph-unavailable"><div><i class="fa-solid fa-triangle-exclamation"></i>Graph library could not be loaded. Check your internet connection.</div></div>';}architectureCy?.resize();architectureCy?.fit(undefined,35);return architectureCy;};
  LL.getOverviewCy=()=>overviewCy;
  LL.getArchitectureCy=()=>architectureCy;
})();
