# LIKHITHA.OS database setup

PostgreSQL is required for migrations and runtime database operations.

1. Configure `DATABASE_URL` locally from the root `.env.example`.
   The URL is read by `prisma.config.ts`, not committed into `schema.prisma`.
2. Validate the schema:
   `npm run prisma:validate --prefix backend`
3. Generate the client:
   `npm run prisma:generate --prefix backend`
4. Create the development migration:
   `npm run prisma:migrate --prefix backend -- --name init`

Do not commit a real `.env`, credentials or database dumps.
