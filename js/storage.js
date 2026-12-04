const RoadCare = {
    storageKeys: {
        users: 'roadcare_users',
        currentUser: 'roadcare_current_user',
        reports: 'roadcare_reports',
        teams: 'roadcare_teams',
        notifications: 'roadcare_notifications'
    },

    get(key) {
        try { return JSON.parse(localStorage.getItem(this.storageKeys[key]) || 'null'); }
        catch { return null; }
    },

    set(key, value) {
        localStorage.setItem(this.storageKeys[key], JSON.stringify(value));
    },

    uid(prefix) {
        return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    },

    initialize() {
        if (!this.get('users')) {
            this.set('users', [{
                id: 'USER-DEMO',
                name: 'Demo Citizen',
                email: 'citizen@roadcare.com',
                phone: '9876543210',
                password: 'Citizen@123',
                role: 'user'
            }]);
        }

        if (!this.get('teams')) {
            this.set('teams', [
                { id: 'MT-101', name: 'North Zone Repair Team', leader: 'Rajesh Kumar', phone: '9876500011', availability: 'Available' },
                { id: 'MT-102', name: 'Central Rapid Response', leader: 'Neha Sharma', phone: '9876500022', availability: 'Available' },
                { id: 'MT-103', name: 'South Highway Crew', leader: 'Arjun Mehta', phone: '9876500033', availability: 'Busy' }
            ]);
        }

        if (!this.get('reports')) {
            const now = Date.now();
            const samples = [
                ['RC-2026-1001', 'Large pothole near school', 'Pothole', 'Submitted', 'High', 'Punjab', 'Phagwara', 'Model Town', 'Near Lovely Professional University, Phagwara'],
                ['RC-2026-1002', 'Broken road at market entrance', 'Broken Road', 'Under Review', 'Medium', 'Punjab', 'Jalandhar', 'BMC Chowk', 'BMC Chowk main road, Jalandhar'],
                ['RC-2026-1003', 'Deep crack on highway lane', 'Road Crack', 'Assigned', 'Critical', 'Punjab', 'Ludhiana', 'Civil Lines', 'GT Road, Civil Lines, Ludhiana'],
                ['RC-2026-1004', 'Waterlogging after rainfall', 'Waterlogging', 'In Progress', 'High', 'Uttar Pradesh', 'Lucknow', 'Hazratganj', 'MG Marg near Hazratganj crossing'],
                ['RC-2026-1005', 'Open manhole hazard', 'Open Manhole', 'Resolved', 'Critical', 'Delhi', 'New Delhi', 'Lajpat Nagar', 'Main Market Road, Lajpat Nagar'],
                ['RC-2026-1006', 'Damaged pedestrian road', 'Other', 'Resolved', 'Low', 'Maharashtra', 'Pune', 'Kothrud', 'Paud Road near Kothrud depot']
            ];
            const reports = samples.map((item, index) => ({
                id: item[0], title: item[1], damageType: item[2], status: item[3], priority: item[4],
                state: item[5], city: item[6], area: item[7], address: item[8],
                postalCode: ['144411', '144001', '141001', '226001', '110024', '411038'][index],
                latitude: '', longitude: '', description: `Sample complaint regarding ${item[1].toLowerCase()}. Immediate attention is requested.`,
                image: '', userId: 'USER-DEMO', userName: 'Demo Citizen',
                submittedAt: new Date(now - index * 86400000).toISOString(),
                teamId: index === 2 || index === 3 ? ['MT-101', 'MT-102'][index - 2] : '',
                remarks: index === 4 || index === 5 ? 'Repair work completed and verified.' : ''
            }));
            this.set('reports', reports);
        }

        if (!this.get('notifications')) {
            this.set('notifications', [
                { id: 'N-1', message: 'Demo road complaint data is ready.', type: 'info', date: new Date().toISOString(), read: false }
            ]);
        }
    },

    notify(message, type = 'info') {
        const notifications = this.get('notifications') || [];
        notifications.unshift({ id: this.uid('N'), message, type, date: new Date().toISOString(), read: false });
        this.set('notifications', notifications);
    },

    currentUser() { return this.get('currentUser'); },
    logout() { localStorage.removeItem(this.storageKeys.currentUser); }
};

RoadCare.initialize();
