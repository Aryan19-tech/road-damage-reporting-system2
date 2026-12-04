document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.querySelector('#registerForm');
    registerForm?.addEventListener('submit', event => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(registerForm));
        if (!data.name?.trim() || !data.phone?.trim() || !data.email?.trim() || !data.password) {
            showToast('Please complete all required fields.', 'error'); return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            showToast('Enter a valid email address.', 'error'); return;
        }
        if (data.phone.length < 10) { showToast('Enter a valid phone number.', 'error'); return; }
        if (data.password.length < 6) { showToast('Password must be at least 6 characters.', 'error'); return; }
        if (data.password !== data.confirmPassword) { showToast('Passwords do not match.', 'error'); return; }

        const users = RoadCare.get('users') || [];
        if (users.some(user => user.email.toLowerCase() === data.email.toLowerCase().trim())) {
            showToast('This email is already registered.', 'error'); return;
        }
        users.push({ id: RoadCare.uid('USER'), name: data.name.trim(), email: data.email.trim().toLowerCase(), phone: data.phone.trim(), password: data.password, role: 'user' });
        RoadCare.set('users', users);
        showToast('Registration successful! Please log in.');
        setTimeout(() => location.href = 'login.html', 900);
    });

    const loginForm = document.querySelector('#loginForm');
    loginForm?.addEventListener('submit', event => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(loginForm));
        if (data.email === 'admin@roadcare.com' && data.password === 'Admin@123') {
            RoadCare.set('currentUser', { id: 'ADMIN', name: 'Administrator', email: data.email, role: 'admin' });
            location.href = 'admin-dashboard.html'; return;
        }
        const user = (RoadCare.get('users') || []).find(item =>
            item.email.toLowerCase() === data.email.trim().toLowerCase() && item.password === data.password);
        if (!user) { showToast('Invalid email or password.', 'error'); return; }
        RoadCare.set('currentUser', { id: user.id, name: user.name, email: user.email, role: 'user' });
        location.href = 'user-dashboard.html';
    });
});
