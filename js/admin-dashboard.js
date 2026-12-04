document.addEventListener('DOMContentLoaded', () => {
    const user = RoadCare.currentUser();
    if (!user || user.role !== 'admin') { location.href = 'login.html'; return; }

    const sections = document.querySelectorAll('[data-admin-section]');
    function showSection(name) {
        sections.forEach(section => section.hidden = section.dataset.adminSection !== name);
        document.querySelectorAll('[data-section-link]').forEach(link => link.classList.toggle('active', link.dataset.sectionLink === name));
    }
    document.querySelectorAll('[data-section-link]').forEach(link => link.addEventListener('click', event => {
        event.preventEvent?.();
        event.preventDefault();
        showSection(link.dataset.sectionLink);
    }));

    function getReports() { return RoadCare.get('reports') || []; }
    function render() {
        const reports = getReports();
        const count = status => reports.filter(r => r.status === status).length;
        const metrics = { total:reports.length, submitted:count('Submitted'), review:count('Under Review'), assigned:count('Assigned'), progress:count('In Progress'), resolved:count('Resolved') };
        Object.entries(metrics).forEach(([key,value]) => { const el=document.querySelector(`[data-admin-${key}]`); if(el) el.textContent=value; });
        renderCharts(reports);
        renderTable(reports);
        renderUnresolved(reports);
        renderRecent(reports);
        renderPendingAndResolved(reports);
        renderTeams();
        renderNotifications();
    }

    function renderTable(reports) {
        const query = (document.querySelector('#adminSearch')?.value || '').toLowerCase();
        const status = document.querySelector('#statusFilter')?.value || '';
        const type = document.querySelector('#typeFilter')?.value || '';
        const priority = document.querySelector('#priorityFilter')?.value || '';
        const filtered = reports.filter(r =>
            (!query || r.id.toLowerCase().includes(query) || r.title.toLowerCase().includes(query)) &&
            (!status || r.status === status) && (!type || r.damageType === type) && (!priority || r.priority === priority));
        const tbody=document.querySelector('#adminReports');
        if(!filtered.length){tbody.innerHTML='<tr><td colspan="7" style="text-align:center;padding:30px;color:#667085">No complaints match the filters.</td></tr>';return;}
        tbody.innerHTML=filtered.map(r=>`<tr><td><strong>${r.id}</strong></td><td>${r.title}</td><td>${r.damageType}</td><td><span class="priority ${r.priority.toLowerCase()}">${r.priority}</span></td><td><span class="status ${r.status.toLowerCase().replaceAll(' ','-')}">${r.status}</span></td><td>${new Date(r.submittedAt).toLocaleDateString('en-IN')}</td><td><button class="btn btn-outline manage-report" data-id="${r.id}" style="min-height:34px;padding:0 10px">Manage</button></td></tr>`).join('');
    }

    function renderCharts(reports) {
        const statuses=['Submitted','Under Review','Assigned','In Progress','Resolved','Rejected'];
        const statusBox=document.querySelector('#statusChart');
        if(statusBox) statusBox.innerHTML=statuses.map(s=>{const n=reports.filter(r=>r.status===s).length;return `<div class="chart-row"><span>${s}</span><div class="chart-track"><div class="chart-fill" style="width:${reports.length?n/reports.length*100:0}%"></div></div><strong>${n}</strong></div>`}).join('');
        const priorities=['Low','Medium','High','Critical'];
        const priorityBox=document.querySelector('#priorityChart');
        if(priorityBox) priorityBox.innerHTML=priorities.map(p=>{const n=reports.filter(r=>r.priority===p).length;return `<div class="chart-row"><span>${p}</span><div class="chart-track"><div class="chart-fill" style="width:${reports.length?n/reports.length*100:0}%"></div></div><strong>${n}</strong></div>`}).join('');
    }
    function renderUnresolved(reports) {
        const unresolved=reports.filter(r=>r.status!=='Resolved'&&r.status!=='Rejected').slice(0,5);
        const box=document.querySelector('#unresolvedList');
        if(box) box.innerHTML=unresolved.length?unresolved.map(r=>`<div class="notification-item"><strong>${r.id} - ${r.title}</strong><small>${r.status} • ${r.priority} priority</small></div>`).join(''):'<p style="color:#667085">No unresolved complaints.</p>';
    }
    function renderRecent(reports) {
        const box=document.querySelector('#adminRecent');
        if(!box)return;
        box.innerHTML=reports.slice(0,5).map(r=>`<tr><td><strong>${r.id}</strong></td><td>${r.title}</td><td><span class="priority ${r.priority.toLowerCase()}">${r.priority}</span></td><td><span class="status ${r.status.toLowerCase().replaceAll(' ','-')}">${r.status}</span></td><td><button class="btn btn-outline manage-report" data-id="${r.id}" style="min-height:34px;padding:0 10px">Manage</button></td></tr>`).join('');
    }
    function renderPendingAndResolved(reports) {
        const pending=reports.filter(r=>r.status!=='Resolved'&&r.status!=='Rejected');
        const pendingTable=document.querySelector('#pendingTable');
        if(pendingTable) pendingTable.innerHTML=pending.length?pending.map(r=>`<tr><td>${r.id}</td><td>${r.title}</td><td>${r.priority}</td><td>${r.status}</td><td>${new Date(r.submittedAt).toLocaleDateString('en-IN')}</td></tr>`).join(''):'<tr><td colspan="5" style="text-align:center;padding:30px;color:#667085">No pending complaints.</td></tr>';
        const resolved=reports.filter(r=>r.status==='Resolved');
        const resolvedList=document.querySelector('#resolvedList');
        if(resolvedList) resolvedList.innerHTML=resolved.length?resolved.map(r=>`<div class="notification-item"><strong>${r.id} - ${r.title}</strong><small>Resolved • ${r.remarks||'Repair completed and verified.'}</small></div>`).join(''):'<p style="color:#667085">No resolved complaints.</p>';
    }
    function renderTeams() {
        const teams=RoadCare.get('teams')||[], reports=getReports();
        const box=document.querySelector('#teamGrid');
        if(box) box.innerHTML=teams.map(t=>`<div class="team-card"><span class="availability">${t.availability}</span><h3>${t.name}</h3><p><strong>${t.id}</strong></p><p>${t.leader}<br>${t.phone}</p><small style="color:#667085">Assigned: ${reports.filter(r=>r.teamId===t.id).length} complaints</small></div>`).join('');
    }
    function renderNotifications() {
        const box=document.querySelector('#notificationList');
        if(!box)return;
        const notifications=RoadCare.get('notifications')||[];
        box.innerHTML=notifications.length?notifications.map(n=>`<div class="notification-item"><strong>${n.message}</strong><small>${new Date(n.date).toLocaleString('en-IN')}</small></div>`).join(''):'<p>No notifications.</p>';
    }

    document.querySelectorAll('#adminSearch,#statusFilter,#typeFilter,#priorityFilter').forEach(el=>el?.addEventListener('change',()=>render()));document.querySelector('#adminSearch')?.addEventListener('input',()=>render());
    document.addEventListener('click',event=>{
        const button=event.target.closest('.manage-report');if(!button)return;
        openModal(button.dataset.id);
    });
    function openModal(id){
        const report=getReports().find(r=>r.id===id);if(!report)return;
        document.querySelector('#modalTitle').textContent=`Manage ${report.id}`;
        document.querySelector('#modalBody').innerHTML=`<div class="detail-grid">${report.image?`<img src="${report.image}" alt="Complaint photograph">`:'<div style="height:220px;border-radius:10px;background:#edf1f6;display:grid;place-items:center;color:#667085">No photograph uploaded</div>'}<div><div class="detail-item"><span>Title</span><strong>${report.title}</strong></div><div class="detail-item"><span>Location</span><strong>${report.address}, ${report.area}, ${report.city}, ${report.state}</strong></div><div class="detail-item"><span>Description</span><strong>${report.description}</strong></div></div></div>
        <div class="admin-controls"><label><span>Status</span><select id="editStatus">${['Submitted','Under Review','Assigned','In Progress','Resolved','Rejected'].map(s=>`<option ${rStatus(report.status,s)}>${s}</option>`).join('')}</select></label><label><span>Priority</span><select id="editPriority">${['Low','Medium','High','Critical'].map(p=>`<option ${rStatus(report.priority,p)}>${p}</option>`).join('')}</select></label><label><span>Maintenance Team</span><select id="editTeam"><option value="">Unassigned</option>${(RoadCare.get('teams')||[]).map(t=>`<option value="${t.id}" ${report.teamId===t.id?'selected':''}>${t.name}</option>`).join('')}</select></label><textarea id="editRemarks" placeholder="Administrative remarks">${report.remarks||''}</textarea></div><button id="saveComplaint" class="btn btn-primary" style="width:100%;margin-top:14px">Save Changes</button>`;
        document.querySelector('#modalBackdrop').classList.add('open');
        document.querySelector('#saveComplaint').addEventListener('click',()=>{
            const reports=getReports(), target=reports.find(r=>r.id===id);
            const status=document.querySelector('#editStatus').value;
            target.status=status;target.priority=document.querySelector('#editPriority').value;target.teamId=document.querySelector('#editTeam').value;target.remarks=document.querySelector('#editRemarks').value;
            RoadCare.set('reports',reports);
            const messages={ 'Under Review':'was reviewed','Assigned':'was assigned to a maintenance team','In Progress':'repair work started','Resolved':'was resolved','Rejected':'was rejected','Submitted':'was returned to submitted status'};
            RoadCare.notify(`Complaint ${id} ${messages[status]||'was updated'}.`,status==='Resolved'?'success':'info');
            document.querySelector('#modalBackdrop').classList.remove('open');render();showToast('Complaint changes saved.');
        });
    }
    function rStatus(a,b){return a===b?'selected':''}
    document.querySelector('#closeModal')?.addEventListener('click',()=>document.querySelector('#modalBackdrop').classList.remove('open'));
    document.querySelector('#modalBackdrop')?.addEventListener('click',event=>{if(event.target.id==='modalBackdrop')event.target.classList.remove('open')});
    showSection('dashboard');render();
});
