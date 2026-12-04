# RoadCare - Road Damage Reporting System

RoadCare is a frontend-only academic civic technology project developed for an LPU B.Tech CSE Semester 1 CA1 project. Citizens can report road damage, track complaints, and administrators can review and manage repairs.

## Technologies
- HTML5
- CSS3
- Vanilla JavaScript ES6
- Font Awesome
- Browser LocalStorage

## Main Features
- Citizen registration and login
- Road damage complaint submission
- Image preview and browser geolocation
- Unique complaint IDs and status tracking
- Personalized citizen dashboard
- Administrator dashboard and complaint controls
- Maintenance team assignment
- Simulated notifications
- Responsive desktop, tablet, and mobile interface

## Demo Accounts

### Administrator
- Email: `admin@roadcare.com`
- Password: `Admin@123`

### Citizen
- Email: `citizen@roadcare.com`
- Password: `Citizen@123`

## Folder Structure
```text
road-damage-reporting-system/
├── index.html
├── login.html
├── register.html
├── report.html
├── track.html
├── user-dashboard.html
├── admin-dashboard.html
├── css/
├── js/
├── assets/
└── README.md
```

## Run Locally
Open `index.html` directly in a browser, or serve the folder with any static server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## GitHub Pages
1. Push the project folder to a GitHub repository.
2. Open repository **Settings > Pages**.
3. Select the main branch and the repository root.
4. Save and open the generated GitHub Pages URL.

This project does not use a backend or external API. Authentication and records are demonstrations stored in browser LocalStorage.
