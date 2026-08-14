(function(){
  const LL=window.LegacyLens=window.LegacyLens||{};
  const D=()=>window.LegacyLensData;
  let analysisTimer=null;
  const analysisSteps=['Scanning project structure...','Mapping modules...','Analyzing dependencies...','Detecting circular dependencies...','Calculating code complexity...','Identifying service boundaries...','Generating modernization plan...'];

  LL.showToast=function(message,type='info'){
    const host=document.getElementById('toastContainer');if(!host)return;
    const div=document.createElement('div');div.className=`toast ${type}`;
    const icon={success:'fa-circle-check',warning:'fa-triangle-exclamation',error:'fa-circle-xmark',info:'fa-circle-info'}[type]||'fa-circle-info';
    div.innerHTML=`<i class="fa-solid ${icon}"></i><p></p>`;
    div.querySelector('p').textContent=message;host.appendChild(div);
    setTimeout(()=>{div.style.opacity='0';div.style.transform='translateX(12px)';setTimeout(()=>div.remove(),220);},3300);
  };
  LL.openModal=function(id){document.getElementById(id)?.classList.add('open');};
  LL.closeModal=function(modal){
    const el=typeof modal==='string'?document.getElementById(modal):modal;
    if(el?.id==='analysisModal' && analysisTimer){clearInterval(analysisTimer);analysisTimer=null;}
    el?.classList.remove('open');
  };

  function riskClass(r){return r==='Low'?'success':r==='Medium'?'warning':'danger';}
  function moduleById(id){return D().modules.find(m=>m.id===id);}
  function depNames(id){return D().architectureEdges.filter(e=>e[0]===id).map(e=>moduleById(e[1])?.name).filter(Boolean);}
  function nodeMarkup(m){return `<span class="status-badge ${riskClass(m.risk)}">${m.risk} Risk</span><div class="node-detail-metrics"><div class="detail-metric"><span>Files</span><strong>${m.files}</strong></div><div class="detail-metric"><span>Lines of Code</span><strong>${m.loc?`${(m.loc/1000).toFixed(1)}K`:'—'}</strong></div><div class="detail-metric"><span>Complexity</span><strong>${m.complexity} / 100</strong></div><div class="detail-metric"><span>Dependencies</span><strong>${m.dependencies}</strong></div><div class="detail-metric"><span>Dependents</span><strong>${m.dependents}</strong></div><div class="detail-metric"><span>Test Coverage</span><strong>${m.coverage}%</strong></div></div><div class="drawer-section"><h3>Category</h3><div class="dependency-tags"><span>${m.category}</span></div></div><div class="drawer-section"><h3>Dependencies</h3><div class="dependency-tags">${depNames(m.id).length?depNames(m.id).map(x=>`<span>${x}</span>`).join(''):'<span>None</span>'}</div></div><div class="recommendation"><i class="fa-solid fa-lightbulb"></i><p>${m.recommendation}</p></div><button class="primary-btn" style="width:100%;margin-top:14px" data-modern-path>View Modernization Path</button>`;}

  LL.showNodeDetails=function(id,options={}){
    const m=moduleById(id);if(!m)return;
    const openDrawer=options.openDrawer!==false;
    const inline=document.getElementById('inlineNodeDetails');
    if(inline){inline.innerHTML=`<span class="eyebrow">MODULE DETAILS</span><h2 style="margin:4px 0 10px">${m.name}</h2>${nodeMarkup(m)}`;inline.querySelector('[data-modern-path]')?.addEventListener('click',()=>LL.navigateTo('modernization'));}
    if(!openDrawer)return;
    const drawer=document.getElementById('nodeDrawer'),title=document.getElementById('drawerTitle'),content=document.getElementById('drawerContent'),overlay=document.getElementById('drawerOverlay');
    if(!drawer||!title||!content||!overlay)return;
    title.textContent=m.name;content.innerHTML=nodeMarkup(m);content.querySelector('[data-modern-path]')?.addEventListener('click',()=>{LL.closeDrawer();LL.navigateTo('modernization');});drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');overlay.classList.add('open');
  };
  LL.closeDrawer=function(){document.getElementById('nodeDrawer')?.classList.remove('open');document.getElementById('drawerOverlay')?.classList.remove('open');document.getElementById('nodeDrawer')?.setAttribute('aria-hidden','true');};

  LL.renderHotspots=function(){
    const q=(document.getElementById('hotspotSearch')?.value||'').toLowerCase(),risk=document.getElementById('riskFilter')?.value||'All',sort=document.getElementById('hotspotSort')?.value||'complexity-desc';
    let rows=D().hotspots.filter(x=>x.module.toLowerCase().includes(q)&&(risk==='All'||x.risk===risk));
    rows.sort((a,b)=>sort==='complexity-asc'?a.complexity-b.complexity:sort==='coverage-asc'?a.coverage-b.coverage:b.complexity-a.complexity);
    const body=document.getElementById('hotspotTableBody'),empty=document.getElementById('hotspotEmpty');if(!body)return;
    body.innerHTML=rows.map(x=>`<tr data-module="${x.module}"><td><strong>${x.module}</strong></td><td>${x.complexity}</td><td>${x.coupling}</td><td>${x.coverage}%</td><td><span class="status-badge ${riskClass(x.risk)}">${x.risk}</span></td><td>${x.recommendation}</td></tr>`).join('');
    empty?.classList.toggle('hidden',rows.length>0);
  };
  LL.highlightHotspot=function(name){const search=document.getElementById('hotspotSearch'),risk=document.getElementById('riskFilter');if(search)search.value='';if(risk)risk.value='All';LL.renderHotspots();const row=[...document.querySelectorAll('#hotspotTableBody tr')].find(r=>r.dataset.module===name);if(row){row.scrollIntoView({behavior:'smooth',block:'center'});row.classList.add('highlight-row');setTimeout(()=>row.classList.remove('highlight-row'),1600);}};

  function currentProject(){const select=document.getElementById('projectSelect');return D().projects.find(x=>x.id===select?.value) || D().projects[0];}
  function startAnalysis(custom=false){
    const project=currentProject();
    if(!custom && !project.available){LL.showToast(`No demo dataset is available for ${project.name}. Choose Atlas ERP Legacy or use the local file demo.`,'warning');return;}
    if(analysisTimer)clearInterval(analysisTimer);
    LL.openModal('analysisModal');
    const title=document.getElementById('analysisTitle'),view=document.getElementById('viewResultsBtn'),stepsHost=document.getElementById('analysisSteps'),bar=document.getElementById('analysisProgressBar'),percent=document.getElementById('analysisPercent'),step=document.getElementById('analysisStep');
    if(!title||!view||!stepsHost||!bar||!percent||!step)return;
    title.textContent=custom?'Running Local Demo Analysis':`Analyzing ${project.name}`;view.classList.add('hidden');stepsHost.innerHTML=analysisSteps.map((s,i)=>`<div class="analysis-step-row" data-step="${i}"><i class="fa-regular fa-circle"></i><span>${s}</span></div>`).join('');let progress=0;bar.style.width='0%';percent.textContent='0%';step.textContent=analysisSteps[0];
    analysisTimer=setInterval(()=>{progress+=4;const current=Math.min(Math.floor(progress/15),analysisSteps.length-1);const value=Math.min(progress,100);bar.style.width=`${value}%`;percent.textContent=`${value}%`;document.querySelectorAll('.analysis-step-row').forEach((r,i)=>{r.classList.toggle('done',i<current);r.classList.toggle('active',i===current&&progress<100);r.querySelector('i').className=i<current?'fa-solid fa-circle-check':i===current&&progress<100?'fa-solid fa-spinner fa-spin':'fa-regular fa-circle';});step.textContent=analysisSteps[current];if(progress>=100){clearInterval(analysisTimer);analysisTimer=null;document.querySelectorAll('.analysis-step-row').forEach(r=>{r.classList.add('done');r.classList.remove('active');r.querySelector('i').className='fa-solid fa-circle-check';});step.textContent='Analysis Complete';view.classList.remove('hidden');LL.showToast(custom?'Demo analysis complete. Only local file names were used.':'Analysis completed successfully.','success');}},90);
  }

  function initNotifications(){
    const host=document.getElementById('notificationList'),dd=document.getElementById('notificationDropdown'),btn=document.getElementById('notificationBtn'),mark=document.getElementById('markAllRead'),badge=document.getElementById('notificationBadge');if(!host||!dd||!btn||!mark)return;
    host.innerHTML=D().notifications.map(n=>`<div class="notification-item"><span class="notif-dot" style="background:${n.type==='danger'?'#ef4444':n.type==='warning'?'#eab308':n.type==='success'?'#22c55e':'#38bdf8'}"></span><div><p>${n.text}</p><small>${n.time}</small></div></div>`).join('');if(badge)badge.textContent=String(D().notifications.length);
    btn.addEventListener('click',e=>{e.stopPropagation();dd.classList.toggle('open');});mark.addEventListener('click',()=>{badge?.classList.add('hidden');dd.classList.remove('open');LL.showToast('Notifications marked as read.','success');});document.addEventListener('click',e=>{if(!e.target.closest('.dropdown-wrap'))dd.classList.remove('open');});
  }

  function initFileAnalyzer(){
    const zone=document.getElementById('dropZone'),input=document.getElementById('fileInput'),list=document.getElementById('selectedFiles'),run=document.getElementById('runDemoAnalysis');if(!zone||!input||!list||!run)return;let files=[];
    const render=()=>{list.replaceChildren();files.slice(0,12).forEach(f=>{const chip=document.createElement('span');chip.className='selected-file';const icon=document.createElement('i');icon.className='fa-regular fa-file-code';chip.append(icon,document.createTextNode(` ${f.name}`));list.appendChild(chip);});if(files.length>12){const more=document.createElement('span');more.className='selected-file';more.textContent=`+${files.length-12} more`;list.appendChild(more);}run.disabled=!files.length;};
    const take=fs=>{files=[...fs].filter(f=>/\.(java|cs|cpp|js|ts|py)$/i.test(f.name));render();if(!files.length)LL.showToast('Choose supported source file types for the demo.','warning');};
    zone.addEventListener('click',()=>input.click());zone.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click();}});input.addEventListener('change',()=>take(input.files));['dragenter','dragover'].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();zone.classList.add('dragging');}));['dragleave','drop'].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();zone.classList.remove('dragging');}));zone.addEventListener('drop',e=>take(e.dataTransfer.files));run.addEventListener('click',()=>startAnalysis(true));
  }

  function updateProjectUI(){
    const p=currentProject(),badge=document.getElementById('techBadgeText'),banner=document.getElementById('projectBanner'),analyze=document.getElementById('analyzeBtn');
    if(badge)badge.textContent=p.tech;if(banner)banner.classList.toggle('hidden',p.available);if(analyze){analyze.disabled=!p.available;analyze.title=p.available?'Analyze codebase':'No demo dataset is available for this project';}
    LL.updateBreadcrumb?.();
    if(!p.available)LL.showToast(`${p.name} is a placeholder project. Atlas ERP Legacy contains the full demo dataset.`,'warning');
  }

  LL.initDashboard=function(){
    document.getElementById('analyzeBtn')?.addEventListener('click',()=>startAnalysis(false));document.getElementById('viewResultsBtn')?.addEventListener('click',()=>{LL.closeModal('analysisModal');LL.navigateTo('overview');});
    document.querySelectorAll('[data-modal-close]').forEach(el=>el.addEventListener('click',()=>LL.closeModal(el.closest('.modal'))));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('.modal.open').forEach(m=>LL.closeModal(m));LL.closeDrawer();}});
    document.getElementById('drawerClose')?.addEventListener('click',LL.closeDrawer);document.getElementById('drawerOverlay')?.addEventListener('click',LL.closeDrawer);document.getElementById('aboutProjectBtn')?.addEventListener('click',()=>LL.openModal('aboutModal'));
    document.getElementById('overviewFitGraph')?.addEventListener('click',()=>LL.getOverviewCy?.()?.fit(undefined,30));document.getElementById('architectureFit')?.addEventListener('click',()=>LL.getArchitectureCy?.()?.fit(undefined,35));
    document.querySelectorAll('.health-filter-card').forEach(btn=>btn.addEventListener('click',()=>{LL.navigateTo('health');setTimeout(()=>{const risk=document.getElementById('riskFilter');if(risk)risk.value=btn.dataset.riskFilter;LL.renderHotspots();},100);}));
    ['hotspotSearch','riskFilter','hotspotSort'].forEach(id=>document.getElementById(id)?.addEventListener(id==='hotspotSearch'?'input':'change',LL.renderHotspots));
    initNotifications();initFileAnalyzer();document.getElementById('projectSelect')?.addEventListener('change',updateProjectUI);updateProjectUI();
  };
})();
