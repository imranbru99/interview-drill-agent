# Drill Card

Drill Card is a practice desk with a black field and green type. A card has a prompt and required whole words. A learner pastes an answer. `DRILL` files the required words that are missing.

The seeded prompt is: Write a function that adds two whole numbers. The required words are `function` and `return`. Lena Ortiz pasted an answer that contains `function` and does not contain `return`. The filed line is `Missing: return`.

This is not a compiler. The paste is stored as text and split into whole tokens. A longer word does not count, and letter case does not decide the match. The desk does not run the paste.

The workspace folder is `apps/interview-drill-agent`. The product name is Drill Card. There is no live model.

Website: https://imrandev.bd

## Features

- **Cards.** A lane, a title, a prompt, and one to eight required whole words. Open or closed.
- **Pastes.** One stored answer per learner per card. Editing the paste queues a fresh DRILL job.
- **Filings.** A line that names the missing words, or Missing: none when the list is satisfied.
- **Jobs.** A SQLite queue. Run due jobs from the admin button or with npm run jobs. No Redis.
- **Roles.** Admin, staff, and learner. Staff server actions cannot edit roles or delete users.
- **CSV.** Download pastes, filings, and cards. Learners export their own rows. Coaches can export the room.
- **Journal.** Four essays about whole words, coach lists, the missing line, and roles. Editable in admin.
- **Field.** Black field and green type, with a light theme for the rest of the page. The choice is saved in this browser.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs, and jose (HS256 httpOnly JWT). Middleware protects the desk, admin, and CSV routes. Roles are ADMIN, STAFF, and USER. Staff may write cards and read the room. Staff server actions cannot edit roles or delete users.

There is no Redis, email delivery, checkout, file upload, or live model.

## Setup

```bash
cd apps/interview-drill-agent
npm install
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Copy `.env.example` to `.env` if you do not already have one. `JWT_SECRET` must be at least 32 characters.

Process the queue without the admin button:

```bash
npm run jobs
```

The admin jobs page has a **Run due jobs** button that processes the same queue.

## Sign in

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@drillcard.test | Admin12345! |
| Staff | staff@drillcard.test | Staff12345! |
| Learner | user@drillcard.test | User12345! |

## Seeded cards

Lena Ortiz (`user@drillcard.test`) pasted three cards. Three more cards are still open.

- Add two whole numbers. Required words: function, return. Her paste contains function and does not contain return. Filed missing: return.
- Name and value. Required words: key, value. Her paste uses both. Filed: Missing: none.
- A waiting line. Required words: front, back. Her paste uses neither. Filed: Missing: front, back.
- Faster lookup, Count in a loop, and A note for the reader are still waiting for a paste.

`drillEnabled` starts on. The seed runs one `DRILL` job and leaves that job completed. When the flag is off, a later job completes and leaves stored lines as filed.

## DRILL

The job reads every paste, or one paste when the payload includes `pasteId`. A required word matches only as a whole token of letters and digits, compared without regard to letter case. `returning` does not satisfy `return`. The audit log does not copy the paste body.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
