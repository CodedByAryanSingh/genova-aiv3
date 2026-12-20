# GENOVA AI

**Intelligent Campus Operations and Maintenance Management System**

GENOVA AI is a responsive React + Vite frontend demonstration for campus complaint reporting, maintenance task management and university operations oversight.

## Demo access

This project uses simulated frontend authentication only. It does not contain a secure login system or backend.

- Student: `http://localhost:5173/login/student`
- Staff: `http://localhost:5173/login/staff`
- Admin: `http://localhost:5173/login/admin`

## Requirements

- macOS, Windows or Linux
- Node.js 18 or newer
- npm
- Visual Studio Code

## Install

Open the project folder in VS Code, open the integrated terminal and run:

```bash
npm install
```

## Start the website

```bash
npm run dev
```

Open:

```text
http://localhost:5173/
```

The terminal also displays the exact local URL. If port `5173` is already in use, Vite will choose the next available port.

To stop the server, press `Control+C` in the terminal.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in the `dist` folder.

## Main features

- Responsive public landing page
- Demo student, maintenance staff and administrator portals
- Complaint submission with image preview
- Complaint search, filtering and status tracking
- Staff task assignment and status updates
- Leaflet and OpenStreetMap campus locations
- Recharts operational charts
- Appearance and branding customization
- Browser-local complaint and theme persistence
- Responsive desktop, tablet and mobile layouts
- Breadcrumbs, profile menu and 404 page

## Demo routes

### Public

- `/`
- `/login/student`
- `/login/staff`
- `/login/admin`

### Student

- `/student`
- `/student/submit`
- `/student/complaints`
- `/student/track`
- `/student/map`
- `/student/notifications`
- `/student/feedback`
- `/student/profile`
- `/student/security`

### Staff

- `/staff`
- `/staff/tasks`
- `/staff/task/CMP-1048`
- `/staff/map`
- `/staff/notifications`
- `/staff/profile`

### Admin

- `/admin`
- `/admin/complaints`
- `/admin/assign`
- `/admin/staff`
- `/admin/students`
- `/admin/departments`
- `/admin/categories`
- `/admin/buildings`
- `/admin/rooms`
- `/admin/map`
- `/admin/analytics`
- `/admin/notifications`
- `/admin/audit`
- `/admin/security`
- `/admin/branding`

## Project structure

```text
src/
├── components/
│   ├── charts/
│   ├── common/
│   ├── layout/
│   └── maps/
├── context/
├── layouts/
├── pages/
│   ├── admin/
│   ├── auth/
│   ├── public/
│   ├── staff/
│   └── student/
├── styles/
├── App.jsx
├── App.css
└── main.jsx
```

## Browser storage

Complaint data and appearance settings are stored locally in the browser using `localStorage`. Clearing browser site data resets the demonstration state.

## Frontend limitations

There is no real backend, database, secure authentication, server-side authorization or real AI integration in this version. All data and role switches are frontend demonstrations.

## Troubleshooting

### The page does not open

Make sure dependencies are installed and the development server is running:

```bash
npm install
npm run dev
```

Use the local address printed by Vite rather than an older verification port.

### Port is already in use

Stop existing development servers with `Control+C`, or start Vite on another port:

```bash
npm run dev -- --port 5174
```

### Dependencies fail to install

Confirm Node.js and npm are available:

```bash
node --version
npm --version
```

Then reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

> **Mac users:** use the VS Code terminal and run commands from the project folder containing `package.json`.
