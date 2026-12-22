# Deployment checklist

1. Create a managed MySQL database and import `database/schema.sql`.
2. Deploy `backend` as a Node.js service. Set `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, a strong `JWT_SECRET`, `FRONTEND_ORIGIN`, and optionally `OPENAI_API_KEY` / `OPENAI_MODEL`.
3. Set the frontend API URL in `frontend/src/environments/environment.ts` to the deployed API base ending in `/api`.
4. Run `npm install` and `npm run build` in `frontend`, then deploy the generated browser build output using your static hosting provider's Angular instructions.
5. Configure the backend CORS origin to the exact deployed frontend origin. Use HTTPS for both.
6. Verify `/api/health`, registration, login, community read and community post flows.
7. Before public launch, add rate limiting, email verification, moderation/reporting, privacy and consent pages, monitoring, backups and a safeguarding review. Do not expose API keys in frontend files.

## Hosting options

- Frontend: Vercel, Netlify or Firebase Hosting.
- Backend: Render, Railway or another Node.js host.
- Database: a managed MySQL provider with TLS and automated backups.

Hosting dashboards and build-output paths can change. Follow the current Angular deployment guide for the selected provider.
