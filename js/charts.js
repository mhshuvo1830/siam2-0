(function(){
  const LL = window.LegacyLens = window.LegacyLens || {};
  let radar,doughnut;
  const D=()=>window.LegacyLensData;
  function graphFallback(canvas,message){const host=canvas?.parentElement;if(!host)return;host.innerHTML=`<div class="graph-unavailable"><div><i class="fa-solid fa-triangle-exclamation"></i>${message}</div></div>`;}
  LL.ensureCharts=function(){
    const radarCanvas=document.getElementById('healthRadar'),debtCanvas=document.getElementById('debtDoughnut');
    if(!window.Chart){graphFallback(radarCanvas,'Chart library could not be loaded. Check your internet connection.');graphFallback(debtCanvas,'Chart library could not be loaded. Check your internet connection.');return;}
    Chart.defaults.color='#94a3b8';Chart.defaults.borderColor='#263244';
    if(radarCanvas&&!radar){const m=D().codeHealthMetrics;radar=new Chart(radarCanvas,{type:'radar',data:{labels:['Maintainability','Modularity','Testing','Dependency Health','Documentation','Code Quality'],datasets:[{label:'Health Score',data:[m.maintainability,m.modularity,m.testing,m.dependencyHealth,m.documentation,m.codeQuality],borderColor:'#38bdf8',backgroundColor:'rgba(56,189,248,.12)',pointBackgroundColor:'#38bdf8',pointRadius:3,borderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,scales:{r:{beginAtZero:true,max:100,ticks:{display:false},grid:{color:'#263244'},angleLines:{color:'#263244'},pointLabels:{color:'#aebdcb',font:{size:10}}}},plugins:{legend:{display:false}}}});}
    if(debtCanvas&&!doughnut){const ds=D().debtSeverity;doughnut=new Chart(debtCanvas,{type:'doughnut',data:{labels:['High Severity','Medium Severity','Low Severity'],datasets:[{data:[ds.high,ds.medium,ds.low],backgroundColor:['#ef4444','#eab308','#22c55e'],borderColor:'#151c2b',borderWidth:4}]},options:{responsive:true,maintainAspectRatio:false,cutout:'68%',plugins:{legend:{position:'bottom',labels:{boxWidth:8,boxHeight:8,usePointStyle:true,font:{size:9}}}}}});}
  };
  LL.renderDebtCategories=function(){const host=document.getElementById('debtCategoryList');if(!host)return;host.innerHTML=D().debtCategories.map(([name,val])=>`<div class="debt-category"><div><span>${name}</span><b>${val}%</b></div><div class="progress"><span style="width:${val}%"></span></div></div>`).join('');};
})();
