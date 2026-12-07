# Admin setup

The site has a single administrator account configured with environment variables. It does not have public registration.

## Local development

1. Add the following to `.env` (do not commit real secrets):

   ```dotenv
   DATABASE_URL="file:./dev.db"
   ADMIN_PASSWORD="use-a-long-unique-password"
   ADMIN_SESSION_SECRET="use-a-different-random-secret-of-at-least-32-characters"
   ```

2. Apply the Prisma schema and generate the client:

   ```bash
   npm run db:push
   npm run db:seed
   ```

3. Start the site and open `/admin/login`.

The seed command adds the existing sample posts, member profiles, and default site profile. It does not overwrite existing records.

## Production

Set `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, and `DATABASE_URL` in the hosting provider's environment settings. Use unique secrets for production. The session cookie is HTTP-only, secure in production, and expires after seven days.

The checked-in Prisma schema currently uses SQLite for local development. Vercel serverless deployments need a persistent remote database; before production, switch Prisma to PostgreSQL and configure a hosted PostgreSQL URL. Do not point a deployed serverless app at the checked-in SQLite file. GitHub Pages static export is incompatible with the admin login, database access, and publishing features; use a server-capable host.

The admin accepts HTTPS image and video URLs. YouTube and Vimeo URLs are embedded on vlog pages; other HTTPS video URLs are shown as outbound watch links.
