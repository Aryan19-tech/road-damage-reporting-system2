document.addEventListener('DOMContentLoaded', () => {
    const user = RoadCare.currentUser();
    document.querySelectorAll('[data-auth]').forEach(link => {
        const hidden = link.dataset.auth === 'guest' ? !!user : !user;
        link.style.display = hidden ? 'none' : '';
    });
    document.querySelectorAll('[data-user-name]').forEach(el => el.textContent = user?.name || '');

    const menuButton = document.querySelector('[data-menu-button]');
    const menu = document.querySelector('[data-nav-menu]');
    menuButton?.addEventListener('click', () => menu?.classList.toggle('open'));

    document.querySelectorAll('[data-logout]').forEach(button => button.addEventListener('click', () => {
        RoadCare.logout();
        location.href = 'index.html';
    }));

    const toast = document.querySelector('[data-toast]');
    window.showToast = (message, type = 'success') => {
        if (!toast) { alert(message); return; }
        toast.textContent = message;
        toast.className = `toast ${type} show`;
        setTimeout(() => toast.classList.remove('show'), 3500);
    };

    if (document.body.dataset.publicStats) {
        const reports = RoadCare.get('reports') || [];
        const resolved = reports.filter(r => r.status === 'Resolved').length;
        const pending = reports.filter(r => r.status !== 'Resolved' && r.status !== 'Rejected').length;
        document.querySelector('[data-stat-total]').textContent = reports.length;
        document.querySelector('[data-stat-resolved]').textContent = resolved;
        document.querySelector('[data-stat-pending]').textContent = pending;
        document.querySelector('[data-stat-teams]').textContent = (RoadCare.get('teams') || []).length;
    }

    document.querySelectorAll('[data-format-date]').forEach(el => {
        el.textContent = new Date(el.dataset.formatDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    });
});
