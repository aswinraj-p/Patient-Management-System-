# PatientCare — Hospital & Patient Management System

**Better Healthcare. A Healthier Tomorrow.**

PatientCare is a full-stack Hospital & Patient Management System built with **React.js, Tailwind CSS, Redux Toolkit, Node.js, NestJS, TypeORM, PostgreSQL, HTTP-only Cookie + JWT Role-Based Access Control (RBAC), Swagger API Docs, jsPDF, SheetJS (XLSX), and Razorpay**.

---

## Architecture

- **Frontend (`frontend/`)**: React 19 + Vite + Tailwind CSS + Redux Toolkit + React Router + Recharts + Lucide React + jsPDF + XLSX (`VITE_API_URL=http://localhost:3002/api`)
- **Backend (`backend/`)**: NestJS + TypeORM + PostgreSQL + Passport JWT (HTTP-only cookies `pms_access_token` / `pms_refresh_token` + Bearer token) + `bcrypt` + `class-validator` + `cookie-parser` + `helmet` + `ThrottlerModule` + Swagger (`/api/docs`)
- **Database (`backend/database/schema.sql`)**: 19 normalized PostgreSQL tables:
  - **Authentication & RBAC:** `roles`, `permissions`, `role_permissions`, `users`, `login_logs`
  - **Hospital & Clinical Modules:** `departments`, `doctors`, `patients`, `appointments`, `medical_records`, `prescriptions`, `prescription_items`, `bills`, `bill_items`, `payments`, `notifications`, `patient_documents`, `audit_logs`, `hospital_settings`

---

## Authentication & Role-Based Access Control (RBAC)

- **Roles:**
  - `SUPER_ADMIN`: Complete system access, create/manage `ADMIN` and `STAFF`/`USER` accounts, assign roles/permissions, view login activity & audit logs, configure hospital settings.
  - `ADMIN`: Complete Patient Management System access (patients, doctors, departments, appointments, billing, payments, reports, non-admin staff/user management).
  - `STAFF`: Access to assigned clinical/operational modules (dashboard, patients, doctors, departments, appointments, medical records, prescriptions); blocked from admin settings, user/role management, billing/financial management, and deletion of protected clinical records.
  - `USER`: Access to their personal portal (`/user-portal`), doctors directory (`/doctors`), notifications, and own account profile/password settings (`/settings`); blocked from admin dashboard and other users' clinical/private records.

### Application Auth & Portal Routes

- **Public Sign Up (creates `USER` accounts only):** `http://localhost:5174/register` (or `/signup`)
- **User / Staff Sign In:** `http://localhost:5174/login`
- **Dedicated Admin Login (`SUPER_ADMIN` / `ADMIN` only):** `http://localhost:5174/admin/login`
- **Password Reset:** `http://localhost:5174/reset-password`
- **User Account Portal:** `http://localhost:5174/user-portal`
- **Staff / Admin Dashboard:** `http://localhost:5174/dashboard`

---

## Initial `SUPER_ADMIN` & Local Setup Instructions

Never hardcode admin credentials in frontend code. Initial `SUPER_ADMIN` credentials are read strictly from backend environment variables during seeding:

### 1. Configure Environment Variables

In `backend/.env` (copy from `backend/.env.example`):

```env
PORT=3002
FRONTEND_URL=http://localhost:5174

JWT_SECRET=<strong_jwt_secret>
JWT_REFRESH_SECRET=<strong_refresh_secret>

DB_HOST=localhost
DB_PORT=5432
DB_NAME=patientcare_db
DB_USER=postgres
DB_PASSWORD=<your_postgres_password>

# Initial SUPER_ADMIN Credentials (used by backend/src/database/seed.ts)
SUPER_ADMIN_NAME=Super Administrator
SUPER_ADMIN_EMAIL=superadmin@citycarehospital.com
SUPER_ADMIN_PASSWORD=<set_initial_super_admin_password>

# Razorpay Test / Live Keys
RAZORPAY_KEY_ID=<your_razorpay_key_id>
RAZORPAY_KEY_SECRET=<your_razorpay_key_secret>
RAZORPAY_WEBHOOK_SECRET=<your_razorpay_webhook_secret>
```

In `frontend/.env` (copy from `frontend/.env.example`):

```env
VITE_API_URL=http://localhost:3002/api
```

### 2. Backend (NestJS + PostgreSQL)

```bash
cd backend
npm install
npm run seed    # Initializes schema, RBAC roles/permissions, env-driven SUPER_ADMIN, and sample PMS data
npm run build
npm run start:dev
```

- **API Base URL:** `http://localhost:3002/api`
- **Swagger Documentation:** `http://localhost:3002/api/docs`

### 3. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev -- --port 5174
```

- **App URL:** `http://localhost:5174`

---

## Razorpay Integration

- `POST /api/payments/create-order` creates an order for an invoice's outstanding balance.
- When real `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` keys are configured in `backend/.env`, checkout uses the live Razorpay gateway SDK; when placeholder values are present, the built-in Razorpay Test Checkout simulation mode allows safe end-to-end payment verification without calling external Razorpay APIs.
- `POST /api/payments/verify` verifies HMAC SHA-256 signatures, persists the transaction, and updates bill paid status inside a TypeORM transaction.
- `POST /api/payments/webhook` validates `x-razorpay-signature` for asynchronous payment capture.
