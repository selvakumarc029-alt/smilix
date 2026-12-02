# Smilix Dental Multispeciality Hospital — Fullstack Website & Appointment Management System

A responsive MERN fullstack web application built for **Smilix Dental Multispeciality Hospital (Navalur, Chennai)**. Patients can explore 8 specialized dental treatments, view MDS doctors' profiles, book appointments online with instant booking ID confirmation, and submit contact inquiries. Clinic administrators can log in to a JWT-protected Admin Dashboard to search, filter, view, and update appointment statuses.

---

## Tech Stack

- **Frontend:** React.js (Vite), React Router DOM, Tailwind CSS, Axios, Lucide React Icons
- **Backend:** Node.js, Express.js, Express Validator, CORS, Dotenv
- **Database:** MongoDB with Mongoose ODM (includes an automatic `mongodb-memory-server` fallback if local `mongod` is not running)
- **Authentication:** JWT (`jsonwebtoken`) + `bcryptjs` password hashing

---

## Folder Structure

```text
smilix/
├── frontend/                   # React + Vite + Tailwind CSS Frontend
│   ├── src/
│   │   ├── api/api.js          # Axios instance with JWT interceptor
│   │   ├── components/         # Navbar, Footer, FloatingActions, ProtectedRoute
│   │   ├── context/            # AuthContext for Admin JWT state
│   │   └── pages/
│   │       ├── Home.jsx
│   │       ├── About.jsx
│   │       ├── Treatments.jsx
│   │       ├── TreatmentDetail.jsx
│   │       ├── Doctors.jsx
│   │       ├── BookAppointment.jsx
│   │       ├── Contact.jsx
│   │       └── admin/
│   │           ├── AdminLogin.jsx
│   │           ├── AdminDashboard.jsx
│   │           └── AppointmentDetails.jsx
├── backend/                    # Node.js + Express + MongoDB Backend
│   ├── config/db.js            # MongoDB connection (+ dev in-memory fallback)
│   ├── middleware/             # auth.js (JWT), errorHandler.js
│   ├── models/                 # Admin, Treatment, Doctor, Appointment, Contact
│   ├── routes/                 # authRoutes, treatmentRoutes, doctorRoutes, appointmentRoutes, contactRoutes
│   ├── seed/seedData.js        # Auto-seeds admin, 8 treatments, 4 doctors, sample bookings
│   └── server.js
└── README.md
```

---

## Setup & Installation

### 1. Backend Setup

```bash
cd backend
npm install
```

Configure `backend/.env` (see `backend/.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smilix_dental
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
USE_MEMORY_DB_FALLBACK=true
```

Start the backend server:

```bash
npm start
```

> **Note:** The server automatically seeds the default admin, 8 dental treatments, 4 specialist doctors, and sample appointments on startup if the database is empty. You can also run `npm run seed` manually.

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open **`http://localhost:5173`** in your browser.

---

## Default Admin Dashboard Access

- **Admin Login URL:** `http://localhost:5173/admin/login`
- **Email:** `admin@smilixdental.com`
- **Password:** `Smilix@2026`

---

## REST API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | API health check |
| `POST` | `/api/auth/login` | Public | Admin login (returns JWT) |
| `GET` | `/api/auth/me` | Admin | Get current admin profile |
| `GET` | `/api/treatments` | Public | List all 8 dental treatments |
| `GET` | `/api/treatments/:slug` | Public | Get single treatment details |
| `GET` | `/api/doctors` | Public | List all specialist doctors |
| `POST` | `/api/appointments` | Public | Book appointment (rejects past dates, returns `bookingId`) |
| `GET` | `/api/appointments` | Admin | List/search/filter appointments (`?date=&status=&search=`) |
| `GET` | `/api/appointments/:id` | Admin | Get single appointment details |
| `PATCH` | `/api/appointments/:id/status` | Admin | Update status (`Pending`, `Confirmed`, `Completed`, `Cancelled`) |
| `DELETE` | `/api/appointments/:id` | Admin | Delete an appointment |
| `POST` | `/api/contact` | Public | Submit contact inquiry |
| `GET` | `/api/contact` | Admin | List all contact inquiries |
