# NovaVantix – Intern Selection

## Stack
- Backend: NestJS 11, Prisma, PostgreSQL, Passport-JWT
- Frontend: Next.js (pages), Tailwind CSS, @tanstack/react-query, react-hot-toast
- Auth: JWT (Bearer), role-based access (admin, member)
- DB: PostgreSQL (docker-compose provided)

## Architecture (quick)
```
[Next.js UI] --axios--> [NestJS API] --Prisma--> [PostgreSQL]
     |                         |
 react-query               AuthGuard(JWT)
     |                         |
 optimistic UI            RolesGuard(admin/member)
```

## Setup and Run

Prereqs: Node 22+, Docker

1. Start DB
```
docker compose up -d
```

2. Backend
```
cd backend
copy .env.sample .env        # or create with your values
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run start:dev
```

3. Frontend (in a new terminal)
```
cd frontend
copy .env.sample .env
npm install
npm run dev
```

Backend defaults to PORT=3000, Frontend to 3000 as well. If port 3000 is taken, either free it or run:
```
# backend
$env:PORT=3001; npm run start:dev
# frontend (if needed)
$env:NEXT_PUBLIC_API_URL="http://localhost:3001"; npm run dev
```

## Seeded Users
- Admin: admin@demo.test / Passw0rd!
- Members: alice@demo.test / Passw0rd!, bob@demo.test / Passw0rd!

## What Works
- Auth: /auth/login issues JWT; protected routes via Bearer token
- Projects: list/create/get
- Tasks:
  - List by project, filter by status/assignee (admin)
  - Create with optional status/assignee (admin can assign any; member auto-assigns self)
  - Update (PATCH /tasks/:id) with optimistic locking (version)
  - Delete with permission checks
- Role enforcement:
  - Members only see/update tasks assigned to themselves
  - Admin-only assignment enforced on create/update
- Health: GET /health → { status: "OK" }

## Known Issues / Partial
- No refresh token rotation; access token only
- No pagination on lists
- Minimal input validation messages exposed
- Assignment by member to others is forbidden (by design)

## Tests
Backend:
```
cd backend
npm run test          # unit
npm run test:e2e      # e2e
npm run test:cov      # coverage
```

## QA Checklist (Reviewer Quick Checks)

1) /health returns OK
```
GET http://localhost:3000/health
→ 200 { "status": "OK" }
```

2) Login with seeded admin; list projects; create/edit tasks
- Login:
  POST /auth/login { email: "admin@demo.test", password: "Passw0rd!" }
  → Bearer token
- Projects: GET /projects
- Create task:
  POST /projects/:projectId/tasks { title, status?, assigneeId? }
- Edit task:
  PATCH /tasks/:id { title?, status?, version, assigneeId? }

3) Trigger stale version on PATCH /tasks/:id and see 409; retry succeeds
- Read a task (note version V)
- Issue two concurrent PATCHes using version V
- First succeeds, second → 409 Conflict with message "Conflict: Stale version"
- Retry second with updated version → 200 OK

4) Admin‑only assign visible and enforced
- As member, try to create/patch with assigneeId ≠ self → 403 "Cannot assign to others"
- As admin, assignment allowed

5) Tests run and pass
- Run: npm run test, npm run test:e2e