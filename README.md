# Ekta — Single Parent Support Hub

Ekta is an India-first support platform concept designed to bring practical resources, community connection, career discovery and childcare search into one place. This package is an advanced, locally runnable MVP with a distinct public experience and signed-in member area.

## What is included

### Public experience (before login)
- Editorial landing page and responsive navigation.
- Public resource library with category filters and official-source links.
- Read-only community feed; posting is restricted to signed-in members.
- Career discovery links to established job platforms, with role/location search.
- Childcare finder that opens locality-specific Google Maps searches, plus a provider visit checklist.
- Guided Ask Ekta assistant available across the site.

### Member experience (after login)
- Account registration and login using the Express API, bcrypt password hashing and JWT.
- Member dashboard with shortcuts to support, community, career and childcare journeys.
- Community post composer. Posts are stored in MySQL and loaded from the live API; they are not hardcoded sample conversations.
- Ekta Assistant in the Community page. A guided fallback is available without credentials. Add an OpenAI API key to enable AI-generated responses through the backend endpoint.

### Trust and safety
- No invented job vacancies or childcare centres. Jobs link to external platforms and childcare search uses a map query rather than fake providers.
- Job links are discovery destinations, not endorsements. Verify employer and role details independently.
- Childcare map results are not verified by Ekta. Visit providers, inspect safeguarding and registration evidence, and speak with references.
- The AI assistant is informational and must not be used as legal, medical or financial advice.

## Requirements
- Node.js 20+ (Node 22 recommended)
- npm
- MySQL 8+
- Angular CLI is installed through the frontend package

## Run locally

### 1. Database
Create a database and import the schema:

```sql
CREATE DATABASE ekta;
```

Then run `database/schema.sql` against the `ekta` database using MySQL Workbench or the MySQL command line.

### 2. Backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env`, then update the MySQL password and JWT secret. `OPENAI_API_KEY` is optional; without it, the guided assistant fallback still works.

```bash
npm run dev
```

API health check: `http://localhost:5000/api/health`

### 3. Frontend
Open a second terminal:

```bash
cd frontend
npm install
npm start
```

Open `http://localhost:4200`.

## Main API routes

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create member account |
| POST | `/api/auth/login` | Public | Sign in |
| GET | `/api/community` | Public | Read published posts |
| POST | `/api/community` | JWT | Publish a community post |
| GET | `/api/jobs` | Public | Read database job listings (optional seeded data) |
| POST | `/api/jobs/:id/apply` | JWT | Record application to a database listing |
| GET | `/api/childcare` | Public | Read published provider records (optional) |
| POST | `/api/assistant/chat` | Public, rate-limit before production | AI assistant endpoint; requires `OPENAI_API_KEY` |

## Before public production launch

This is a project MVP, not a fully operated social network or a verified care/employment marketplace. Before inviting the public, add rate limiting, email verification, password reset, account deletion/export, consent and privacy policy, abuse reporting, moderation queues, audit logs, spam prevention, image/file scanning, automated tests, monitoring, backups and a formal safeguarding process. Add trusted local partners and verify every directory record before labelling it verified. Do not expose admin endpoints or database credentials.

## Deployment overview

- Frontend: build with `npm run build` in `frontend`; deploy the generated browser output to a static host such as Vercel, Netlify or Firebase Hosting.
- Backend: deploy `backend` to a Node hosting service; set all environment variables in the host dashboard and allow only the deployed frontend origin in `FRONTEND_ORIGIN`.
- Database: use a managed MySQL service; import `database/schema.sql`; configure TLS and backups.
- AI: set `OPENAI_API_KEY` server-side only. Never put provider keys in Angular environment files or browser code.
- Set `frontend/src/environments/environment.ts` `apiUrl` to the deployed backend URL before building production assets.

See `docs/DEPLOYMENT.md` for a deployment checklist.
