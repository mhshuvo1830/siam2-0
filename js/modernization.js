(function(){
  const LL=window.LegacyLens=window.LegacyLens||{};
  const D=()=>window.LegacyLensData;
  let modernCy=null;
  LL.renderServices=function(){
    const host=document.getElementById('serviceGrid'); if(!host) return;
    host.innerHTML=D().microservices.map(s=>`<article class="service-card ${s.badge?'featured':''}" data-service-name="${s.name}">${s.badge?`<span class="service-badge">${s.badge}</span>`:''}<span class="eyebrow">SERVICE CANDIDATE</span><h3>${s.name}</h3><div class="service-list">${s.contains.map(x=>`<span>• ${x}</span>`).join('')}</div><div class="service-meta"><span>Readiness <b>${s.readiness}%</b></span><span class="status-badge ${s.risk==='Low'?'success':s.risk==='Medium'?'warning':'danger'}">${s.risk}</span></div><div class="progress service-readiness"><span style="width:${s.readiness}%"></span></div></article>`).join('');
  };
  LL.highlightService=function(name){const card=[...document.querySelectorAll('.service-card')].find(c=>c.dataset.serviceName===name);if(card){card.scrollIntoView({behavior:'smooth',block:'center'});card.classList.add('highlight-row');setTimeout(()=>card.classList.remove('highlight-row'),1500);}};
  LL.ensureModernArchitecture=function(){
    if(modernCy){modernCy.resize();modernCy.fit(undefined,35);return modernCy;}
    const el=document.getElementById('modernArchitectureGraph');if(!el)return;if(!window.cytoscape){el.innerHTML='<div class="graph-unavailable"><div><i class="fa-solid fa-triangle-exclamation"></i>Graph library could not be loaded. Check your internet connection.</div></div>';return;}
    const m=D().modernArchitecture;
    const nodes=m.nodes.map(n=>({data:{id:n.id,label:n.label,type:n.type}}));
    const edges=m.edges.map((e,i)=>({data:{id:`m${i}`,source:e[0],target:e[1]}}));
    modernCy=cytoscape({container:el,elements:[...nodes,...edges],style:[
      {selector:'node',style:{'label':'data(label)','color':'#dce9f4','font-size':9,'text-valign':'bottom','text-margin-y':8,'width':40,'height':40,'background-color':ele=>ele.data('type')==='gateway'?'#38bdf8':ele.data('type')==='event'?'#8b5cf6':'#22c55e','border-color':'#0b0f17','border-width':2}},
      {selector:'edge',style:{'curve-style':'bezier','line-color':'#38506a','target-arrow-color':'#516985','target-arrow-shape':'triangle','width':1.6,'arrow-scale':.7}}
    ],layout:{name:'breadthfirst',directed:true,spacingFactor:1.35,padding:45}});
    return modernCy;
  };
  LL.initModernization=function(){
    document.getElementById('modernFit')?.addEventListener('click',()=>modernCy?.fit(undefined,35));
    document.getElementById('addMigrationPlan')?.addEventListener('click',()=>{LL.showToast?.('Notification Service added to migration plan.','success');LL.addNotificationMigrationTask?.();});
  };
})();
