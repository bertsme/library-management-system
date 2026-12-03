# Library Management System

NestJS + Prisma 7 + PostgreSQL (Neon) API for a library's book catalog.

## Setup

1. `cd api && npm install`
2. `cp .env.example .env` and set `DATABASE_URL` and `JWT_SECRET` in `api/.env`
3. `npx prisma migrate deploy`
4. `npx prisma generate && npm run seed`
5. `npm run start:dev`

See [api/README.md](api/README.md) for the Week 2 endpoint reference and Postman collection.

## Week 3 client

Start the API in one terminal with `cd api && npm run start:dev`. In another terminal, run `cd client && npm install && npm run dev`. The React catalogue uses `client/.env` to point at the API and includes search, genre filtering, pagination, sorting, and book details. See [client/README.md](client/README.md) for frontend setup.

Week 5 adds account login/registration, a persisted reading list, protected space booking, and the booking form. Space data and bookings are provided by `GET /spaces` and authenticated `POST /spaces/bookings`.

## Schema Decisions

**Why Book references Genre instead of embedding it:** Genre is its own table, and each Book stores a `genreId` foreign key with a `@relation` to it. The genre's name lives in one place, so renaming it updates every book at once instead of editing copies. Many books can share one genre without duplicating data. The database enforces integrity (`onDelete: Restrict` prevents deleting a genre that still has books). Queries like "all books in a genre" or "count books per genre" are simple joins. Embedding the genre in each book would duplicate data and risk inconsistencies like "Self-Help" vs "Self help".

**Role enum:** User roles are limited to `PATRON` and `LIBRARIAN`, so invalid roles are rejected by the database and the type system.

## Prisma vs a document database

Relations and constraints are declared up front in the schema and enforced by the database, instead of being a convention in application code.
