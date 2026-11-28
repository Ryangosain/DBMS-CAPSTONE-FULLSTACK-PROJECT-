# CampusCare — Smart Campus Maintenance (MERN)

A runnable role-based maintenance and equipment dashboard built around your MongoDB CO4 collections.

## Stack
- React + Vite frontend
- Node.js + Express API
- MongoDB + Mongoose
- MongoDB aggregations for dashboard and cost/downtime analytics

## Role switching (no signup/login page)
Use the role selector in the top-right corner to switch the demo workspace:
- **Admin:** overview, create/update/delete API permission, assignment, equipment and analytics.
- **Lab Coordinator:** create reports, assign technicians, coordinate maintenance, equipment and analytics.
- **Technician:** maintenance task queue, add work logs and update task status, equipment view.
- **Student:** view maintenance updates, submit an issue, browse equipment.

This is a classroom/demo role switcher, not production authentication. The selected role is sent in the `x-user-role` header and API permissions are enforced by middleware. In a real deployment, replace this header with a verified server-side session/JWT role; never trust a client-selected role for security.

## Requirements
- Node.js 18+
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Run on Windows PowerShell
1. Extract the project ZIP and open its folder in VS Code.
2. Start MongoDB service / make sure your Atlas cluster is reachable.
3. In the project root:

```powershell
npm install
npm run install:all
Copy-Item server/.env.example server/.env
```

4. If using local MongoDB, the default URI is already:
`mongodb://127.0.0.1:27017/smart_campus_nosql`

For Atlas, edit `server/.env` and set `MONGO_URI` to your own connection string.

5. Seed the sample documents (this clears and recreates only these two collections):

```powershell
npm run seed
```

6. Start frontend and backend together:

```powershell
npm run dev
```

7. Open **http://localhost:5173**. API health check: **http://localhost:5000/api/health**.

## Main API routes
All `/api` routes accept `x-user-role: Admin | Lab Coordinator | Technician | Student`.
- `GET /api/dashboard`
- `GET /api/reports`
- `POST /api/reports` (Admin, Lab Coordinator, Student)
- `PATCH /api/reports/:id` (Admin, Lab Coordinator, Technician)
- `DELETE /api/reports/:id` (Admin only)
- `GET /api/equipment`
- `GET /api/analytics/resource-cost`

## Notes
- Collections are named exactly `maintenance_reports` and `equipment_metadata`.
- The seed script intentionally resets those two collections. Do not run it against important data.
- Sample dates are the dates from the supplied CO4 example documents.
- Student report submission is intentionally allowed; students cannot assign or update maintenance jobs.
