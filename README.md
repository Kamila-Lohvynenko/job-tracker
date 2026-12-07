# Job Tracker

#### Video Demo: https://youtu.be/iSI-1losFUk

#### Description:

Job Tracker is a full-stack web application for organizing a job search. Applications usually end up split across a spreadsheet, bookmarks, and email, so it is easy to lose which company is waiting on a reply and which interview is next. The project keeps each opportunity, its current stage, and that history in one place.

A new user creates an account, confirms a code sent by email, and signs in. After that, the main loop is the applications list: add a company and role, set a status, and open the application to read its details or add an event. The dashboard is the home screen. It greets the user, counts active applications, applications in progress, and offers, shows how many were submitted this week, and lists the next scheduled events. Calendar and analytics are linked in the sidebar, but those pages only show a coming-soon state.

The interface is available in English and German, and it can be switched between a light and a dark theme.

## Features

Users can sign up, verify an email address, sign in, and sign out. An application stores the company, role, status, source, job link, address, work mode, employment type, salary range, currency, notes, and the date it was submitted. Statuses run from wishlist through applied, HR screen, interview, take-home, and offer, and can end as rejected or withdrawn. The list supports search, filters, and pagination.

Each application has a timeline of interviews, tasks, offers, follow-ups, and notes. An event is scheduled, completed, or cancelled, and saving it can move the application's status. Creating an application that is not on the wishlist also writes a completed "application submitted" event.

The dashboard shows four counts: active applications, applications in progress, offers, and applications submitted this week. Under that it lists the next scheduled events. Active means every status except rejected and withdrawn. In progress means HR screen, interview, and take-home.

## Technologies Used

The client uses Next.js, React, Tailwind CSS, HeroUI, TanStack Query, Zustand, Paraglide, React Hook Form, and Zod. The server uses NestJS, Prisma, and PostgreSQL. Verification email goes through the Brevo API.

## Project Structure

The repository has two applications.

```
client/    Next.js interface
server/    NestJS API, Prisma schema, and Postgres compose file
```

Pages live under `client/src/app/[locale]/`: sign-in, sign-up, and email verification are public; the dashboard, applications list, application page, calendar, and analytics sit behind the signed-in layout. `client/src/middleware.ts` adds the locale and redirects an anonymous visitor away from the dashboard. `client/src/app/api/config/route.ts` is the only Next route handler. It stores the collapsed sidebar in a `settings` cookie. Applications and events do not pass through it.

`client/src/module/auth` holds the account forms. `module/applications` is the table, filters, and add and delete dialogs. `module/application` is one application's overview, timeline, and event dialogs. `module/dashboard` is the greeting, counters, and upcoming list. `module/layout/dashboard-layout` is the sidebar and top bar. `client/src/shared/components/coming-soon/` is the shared placeholder.

`client/src/shared/rest-api/` pairs each resource with a request function and a TanStack Query hook, including `applications.hook.ts` and `application-events.hook.ts`. Dialog state stays out of that cache. `applications.store.ts` records which list dialog is open. `application.store.ts` records the event being edited or deleted. `shared/store/global.store.ts` records the mobile menu. Copy is in `client/messages/en.json` and `client/messages/de.json`.

`server/src/main.ts` starts Nest, parses cookies, and allows http://localhost:3000. `auth/` covers sign-up, sign-in, verification, and logout. `user/` returns the signed-in profile. `application/` is application CRUD and the summary. `application-event/` is event CRUD for one application, and `upcoming-events.controller.ts` lists events across all of them. `verification/` and `email/` send the code. `prisma/schema.prisma` defines `User`, `Application`, and `ApplicationEvent`. The interceptor and exception filter in `server/src/common/` give every response the same shape. `server/docker-compose.yml` starts Postgres.

## Design Decisions

The interface and the API are separate applications. Next.js renders pages and owns locale routing. NestJS owns accounts, applications, and events. One Next.js app could have served both, and the sidebar preference already uses a route handler. Job data stays on Nest so validation, the auth guard, and the database sit with the feature that uses them.

Nest is split into auth, user, application, and application event, matching the client folders. A single Express router would have been shorter. `class-validator` still checks each body before the service runs.

TanStack Query caches server data: the user, applications, events, the summary, and upcoming events. A mutation refetches the query it changes. Zustand does not copy those lists. Its three stores only remember which dialog is open and whether the mobile menu is open. Keeping the list in Zustand too would rebuild the loading and refresh behavior Query already has.

PostgreSQL fits a user with many applications and an application with many events. Prisma stores that model in `schema.prisma` and the migrations beside it. Raw SQL would leave every new column to be updated by hand in each query.

The session token is an HTTP-only cookie named `accessToken`, not a `localStorage` value, so page scripts cannot read it. `AuthGuard` accepts only that cookie. Public routes opt out with a decorator.

Status is the current stage. Events are a separate table for what already happened and what is scheduled. An event may update the status, and a cancelled event does not. One status field would have thrown that history away.

`GET /applications/summary` groups by status in one query, including the week the client sends. Four list calls would return rows the dashboard never shows. `GET /events/upcoming` exists because the other event routes belong to one application and cannot answer what is next across the whole search.

Paraglide compiles `en.json` and `de.json` into typed functions, so a new label is added for both languages instead of being hardcoded in a component.

## Prerequisites

- Node.js 20 or later
- Yarn
- Docker, for local Postgres

The client runs at http://localhost:3000. The API runs on port 4000. CORS allows that client origin.

## Installation and Setup

Each command block starts from the repository root.

### 1. Start the database

```bash
cd server
docker compose up -d
```

Postgres listens on `localhost:5432`. The compose file creates the database `job_tracker` with user `postgres` and password `postgres`. Those values are for this local Docker database only. Use different credentials anywhere else. `JWT_SECRET` and `BREVO_API_KEY` belong in `server/.env`, which is gitignored. Do not commit them.

### 2. Configure the backend

Create `server/.env`:

```bash
PORT=4000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/job_tracker?schema=public

JWT_SECRET=replace-with-a-long-random-string
JWT_EXPIRES_IN=15d

BREVO_API_KEY=
SMTP_FROM=
```

`BREVO_API_KEY` is a Brevo API key. `SMTP_FROM` must be a sender address verified in Brevo. Registration sends the verification code through the Brevo API.

From the repository root:

```bash
cd server
yarn install
yarn prisma migrate dev
yarn prisma generate
yarn start:dev
```

`yarn prisma generate` writes the client to `server/generated/prisma`. That directory is gitignored.

### 3. Configure the frontend

Create `client/.env`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000
```

From the repository root:

```bash
cd client
yarn install
yarn dev
```

Open http://localhost:3000.

## Available Scripts

From `client/`:

```bash
yarn dev                 # development server
yarn build               # compile translations, then build
yarn lint
yarn paraglide:compile   # regenerate src/paraglide from messages/
```

From `server/`:

```bash
yarn start:dev           # watch mode
yarn build
yarn start:prod
yarn lint
yarn test
```

## Future Improvements

Calendar and analytics are placeholders. A later calendar can place the same scheduled events on a month grid. Analytics can chart the summary counts over time and by source, which each application already stores.
