# Ekta architecture

## Frontend
Angular standalone components, Angular Router, FormsModule and HttpClient. The public landing page and discovery sections are available without an account. Authentication stores a short-lived JWT in browser local storage for this MVP. Signed-in members gain a personal dashboard and can publish community posts.

## Backend
Express REST API with Helmet, CORS, JSON request size limits, MySQL (`mysql2`), bcrypt password hashing and JWT authentication middleware. Public community reads and authenticated community writes are implemented. The optional assistant route calls OpenAI from the server only when `OPENAI_API_KEY` is configured; otherwise the frontend uses a guided, deterministic support-navigation fallback.

## Data and trust boundaries
MySQL schema is in `database/schema.sql`. Community posts are persisted and retrieved from MySQL. Job platform links and Google Maps childcare searches are external discovery tools; they are not Ekta-verified listings. The schema includes job and childcare tables for a future moderated directory, but the current UI does not fabricate providers or vacancies.

## Production work still required
Add automated tests, rate limits, email verification, password reset, moderation/report workflows, audit logs, privacy/consent flows, account deletion/export, monitoring, backups, security review and verified local partners before public launch.
