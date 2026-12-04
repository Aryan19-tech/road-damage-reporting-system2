document.addEventListener('DOMContentLoaded', () => {
    const user = RoadCare.currentUser();
    if (!user || user.role !== 'user') { location.href = 'login.html'; return; }
    document.querySelector('[data-dashboard-name]').textContent = user.name;
    const reports = (RoadCare.get('reports') || []).filter(report => report.userId === user.id);
    document.querySelector('[data-user-total]').textContent = reports.length;
    document.querySelector('[data-user-pending]').textContent = reports.filter(r => r.status !== 'Resolved' && r.status !== 'Rejected').length;
    document.querySelector('[data-user-resolved]').textContent = reports.filter(r => r.status === 'Resolved').length;
    const tbody = document.querySelector('#recentReports');
    if (!reports.length) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:30px;color:#667085">No complaints submitted yet.</td></tr>';
        return;
    }
    tbody.innerHTML = reports.slice(0, 8).map(report => `
      <tr><td><strong>${report.id}</strong></td><td>${report.title}</td><td>${new Date(report.submittedAt).toLocaleDateString('en-IN')}</td>
      <td><span class="priority ${report.priority.toLowerCase()}">${report.priority}</span></td>      <td><span class="status ${report.status.toLowerCase().replaceAll(' ','-')}">${report.status}</span></td>
      <td><button class="btn btn-outline view-report" data-id="${report.id}" style="min-height:34px;padding:0 10px">View Details</button></td></tr>`).join('');
    tbody.addEventListener('click', event => {
        const button = event.target.closest('.view-report');
        if (!button) return;
        location.href = `track.html?id=${encodeURIComponent(button.dataset.id)}`;
    });
});
