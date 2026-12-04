document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('#trackingForm');
    if (!form) return;
    const queryId = new URLSearchParams(location.search).get('id');
    if (queryId) document.querySelector('#complaintId').value = queryId;
    form.addEventListener('submit', event => {
        event.preventDefault();
        const id = document.querySelector('#complaintId').value.trim().toUpperCase();
        const report = (RoadCare.get('reports') || []).find(item => item.id.toUpperCase() === id);
        const result = document.querySelector('#trackingResult');
        if (!report) {
            result.style.display = 'block';
            result.innerHTML = '<div class="card" style="text-align:center;color:#dc3545"><h3>Complaint not found</h3><p>Check the Complaint ID and try again.</p></div>';
            return;
        }
        const statuses = ['Submitted','Under Review','Assigned','In Progress','Resolved'];
        const index = statuses.indexOf(report.status);
        result.style.display = 'block';
        result.innerHTML = `
          <div class="card"><h2>${report.title}</h2><p style="color:#667085">${report.id}</p>
          ${report.image ? `<img src="${report.image}" alt="Reported road damage" style="width:100%;max-height:320px;object-fit:cover;border-radius:12px">` : ''}
          <div class="detail-grid" style="margin-top:18px">
            <div class="detail-item"><span>Status</span><strong>${report.status}</strong></div><div class="detail-item"><span>Priority</span><strong>${report.priority}</strong></div>
            <div class="detail-item"><span>Damage type</span><strong>${report.damageType}</strong></div><div class="detail-item"><span>Submitted</span><strong>${new Date(report.submittedAt).toLocaleDateString('en-IN')}</strong></div>
            <div class="detail-item" style="grid-column:1/-1"><span>Location</span><strong>${report.address}, ${report.area}, ${report.city}, ${report.state} - ${report.postalCode}</strong></div>
          </div>
          <div class="progress-tracker">${statuses.map((status, i) => `<div class="${i <= index ? 'active' : ''} ${i === index ? 'current' : ''}"><span>${i+1}</span><small>${status}</small></div>`).join('')}</div></div>`;
    });
});
