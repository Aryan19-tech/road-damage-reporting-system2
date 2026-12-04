document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('#reportForm');
    if (!form) return;
    const user = RoadCare.currentUser();

    if (!user) {
        showToast('Please log in before submitting a complaint.', 'error');
        setTimeout(() => location.href = 'login.html', 1200);
        return;
    }

    const photo = document.querySelector('#photo');
    const preview = document.querySelector('#photoPreview');
    let imageData = '';
    photo.addEventListener('change', () => {
        const file = photo.files[0];
        if (!file) { preview.style.display = 'none'; imageData = ''; return; }
        if (!file.type.startsWith('image/')) { showToast('Please select an image file.', 'error'); photo.value = ''; return; }
        if (file.size > 3 * 1024 * 1024) { showToast('Image must be smaller than 3 MB.', 'error'); photo.value = ''; return; }
        const reader = new FileReader();
        reader.onload = event => { imageData = event.target.result; preview.src = imageData; preview.style.display = 'block'; };
        reader.readAsDataURL(file);
    });

    document.querySelector('#useLocation')?.addEventListener('click', () => {
        if (!navigator.geolocation) { showToast('Geolocation is not supported.', 'error'); return; }
        navigator.geolocation.getCurrentPosition(position => {
            document.querySelector('#latitude').value = position.coords.latitude.toFixed(6);
            document.querySelector('#longitude').value = position.coords.longitude.toFixed(6);
            showToast('Current location captured.');
        }, () => showToast('Location access denied. Please enter coordinates manually.', 'error'), { enableHighAccuracy: true });
    });

    form.addEventListener('submit', event => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        const required = ['title','damageType','description','state','city','area','address','postalCode','priority'];
        if (required.some(name => !data[name]?.trim())) { showToast('Please complete all required fields.', 'error'); return; }
        if (!/^\d{5,6}$/.test(data.postalCode)) { showToast('Enter a valid postal code.', 'error'); return; }

        const report = {
            id: `RC-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,
            title: data.title.trim(), damageType: data.damageType, description: data.description.trim(),
            state: data.state.trim(), city: data.city.trim(), area: data.area.trim(), address: data.address.trim(),
            postalCode: data.postalCode.trim(), latitude: data.latitude?.trim() || '', longitude: data.longitude?.trim() || '',
            priority: data.priority, status: 'Submitted', image: imageData, userId: user.id, userName: user.name,
            submittedAt: new Date().toISOString(), teamId: '', remarks: ''
        };
        const reports = RoadCare.get('reports') || [];
        reports.unshift(report);
        RoadCare.set('reports', reports);
        RoadCare.notify(`Complaint ${report.id} was submitted successfully.`, 'success');

        form.reset(); preview.style.display = 'none'; imageData = '';
        const success = document.querySelector('#submissionSuccess');
        document.querySelector('#generatedId').textContent = report.id;
        success.style.display = 'block';
        success.scrollIntoView({ behavior: 'smooth' });
    });
});
