(function(){
  const LL=window.LegacyLens=window.LegacyLens||{};
  const D=()=>window.LegacyLensData;
  const STORAGE_KEY='legacylensMigrationChecklist';
  function getState(){try{const x=JSON.parse(localStorage.getItem(STORAGE_KEY));if(Array.isArray(x)&&x.length===D().migrationChecklist.length)return x;}catch(e){}return D().migrationChecklist.map((_,i)=>i<3);}
  function saveState(state){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
  function updateProgress(){const boxes=[...document.querySelectorAll('#migrationChecklist input[type=checkbox]')];if(!boxes.length)return;const checked=boxes.filter(x=>x.checked).length;const pct=Math.round((checked/boxes.length)*100);document.getElementById('overallProgressValue').textContent=`${pct}%`;document.getElementById('overallProgressBar').style.width=`${pct}%`;saveState(boxes.map(x=>x.checked));}
  LL.renderMigration=function(){
    const timeline=document.getElementById('migrationTimeline'); if(timeline) timeline.innerHTML=D().migrationPhases.map((p,i)=>`<div class="phase-card ${i===0?'open':''}"><span class="phase-marker">${p.phase}</span><div class="phase-body"><button class="phase-head"><div><span class="eyebrow">PHASE ${p.phase}</span><h3>${p.title}</h3></div><div class="phase-meta"><span class="status-badge ${p.risk==='Low'?'success':p.risk==='Medium'?'warning':'danger'}">${p.risk}</span><i class="fa-solid fa-chevron-down"></i></div></button><div class="phase-content"><div class="phase-stats"><span><b>Status:</b> ${p.status}</span><span><b>Duration:</b> ${p.duration}</span>${p.readiness?`<span><b>Readiness:</b> ${p.readiness}%</span>`:''}</div><ul>${p.tasks.map(t=>`<li>${t}</li>`).join('')}</ul></div></div></div>`).join('');
    timeline?.querySelectorAll('.phase-head').forEach(btn=>btn.addEventListener('click',()=>btn.closest('.phase-card').classList.toggle('open')));
    const checklist=document.getElementById('migrationChecklist'); const state=getState();
    if(checklist) checklist.innerHTML=D().migrationChecklist.map((t,i)=>`<label class="check-row"><input type="checkbox" ${state[i]?'checked':''}><span>${t}</span></label>`).join('');
    checklist?.querySelectorAll('input').forEach(b=>b.addEventListener('change',()=>{updateProgress();LL.showToast?.('Migration task updated.','success');}));
    updateProgress();
  };
  LL.addNotificationMigrationTask=function(){const boxes=[...document.querySelectorAll('#migrationChecklist input')];if(boxes[4]){boxes[4].checked=true;updateProgress();}};
})();
