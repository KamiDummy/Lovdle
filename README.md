# Lovdle

[![CI](https://github.com/KamiDummy/Lovdle/actions/workflows/ci.yml/badge.svg)](https://github.com/KamiDummy/Lovdle/actions/workflows/ci.yml)
[![Deploy](https://img.shields.io/github/actions/workflow/status/KamiDummy/Lovdle/docker.yml?branch=main&label=deploy&logo=github)](https://github.com/KamiDummy/Lovdle/actions/workflows/docker.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169e1?logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ed?logo=docker&logoColor=white)

A Wordle-style game that gives your significant other a compliment every single day. Built for fun with minimal AI use

Every day there is one new 5-letter word to guess, and the word is always a compliment: _angel_, _adore_, _bloom_, _amour_.

It can also be used as a **normal Wordle**. The words come from a plain list, so with very minimal changes you can swap in your own 5-letter words. See [Make it your own](#make-it-your-own).

**Live site:** [lovdle.kamidummy.com](https://lovdle.kamidummy.com)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png">
  <img src="docs/screenshot-light.png" alt="The Lovdle board with three graded guesses, a word being typed, and the colored keyboard below, under the line 'Alex is...'" width="400">
</picture>

## Version 1 (done)

- **Daily word:** one new word every day, the same for everyone, changing at midnight Toronto time
- **Classic rules:** six guesses, five letters, with correct, present and absent colors
- **Flip animation:** the letters turn over one after another, and the end screen waits until the last one lands
- **Keyboard:** on-screen and physical keys, colored by what you have learned so far
- **Accounts:** sign up and sign in with email and password, so everyone has their own board
- **Your name above the board:** "Alex is..."
- **Countdown:** time left until the next word
- **Day change safe:** if midnight passes mid-game, the board reloads with the new word and says so
- **Valid words only:** over 8,000 allowed guesses, so random letters are refused
- **Light and dark themes**
- **Answers stay on the server:** the browser only gets the word once the game is over

## Version 2 (planned)

- **AI word helper:** ask one question about the word, without it ever giving the answer away
- **Streaks:** how many days in a row you got it
- **Leaderboard:** compare with friends
- **History:** look back at past words and how you did
- **Other word lengths:** 4, 6 or 7 letters

## Make it your own

The words live in two files in [`apps/api/src/game/`](apps/api/src/game):

| File           | What it is                                                           |
| -------------- | -------------------------------------------------------------------- |
| `answers.json` | The words that can be the word of the day. This is the one to change |
| `guesses.json` | Extra real words that are allowed as guesses but are never answers   |

To use your own words:

1. Open `apps/api/src/game/answers.json`.
2. Replace the list with your own words: **5 letters, lowercase**, one string each.
3. Restart the API. Each day's word is picked at random from this list.

Words in `answers.json` are always accepted as guesses too, so you do not need to add them to `guesses.json`.

For a plain Wordle feel, also change the `"<name> is..."` line in `apps/web/src/components/game/game.tsx` and the win and lose messages in `apps/web/src/components/game/game-over.tsx`.

## Built with

**Frontend**

- [Next.js 16](https://nextjs.org) (App Router) and [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com)
- [Better Auth](https://www.better-auth.com) client for sign in

**Backend**

- [Node.js 24](https://nodejs.org) and [Express 5](https://expressjs.com)
- [Prisma 7](https://www.prisma.io) with [PostgreSQL](https://www.postgresql.org)
- [Better Auth](https://www.better-auth.com) for accounts and sessions
- [Zod](https://zod.dev) to check request bodies

**Tooling and delivery**

- [pnpm](https://pnpm.io) monorepo: `apps/api`, `apps/web` and a shared types package
- [Vitest](https://vitest.dev) and [Supertest](https://github.com/ladjs/supertest) for tests
- ESLint and Prettier
- GitHub Actions: checks on every pull request, and an automatic deploy after every merge to `main`
- Docker images pushed to GitHub Container Registry, run with Docker Compose behind nginx on a VPS

## Run it locally

You need Node.js 24, pnpm and a PostgreSQL database.

```bash
git clone https://github.com/KamiDummy/Lovdle.git
cd Lovdle
pnpm install

# API settings: copy the example, then fill in your database URLs and a secret
cp apps/api/.env.example apps/api/.env

# Create the database tables
pnpm --filter @lovdle/api exec prisma generate
pnpm --filter @lovdle/api exec prisma migrate deploy

# Start the API on http://localhost:4000
pnpm --filter @lovdle/api dev

# In a second terminal, start the website on http://localhost:3000
pnpm --filter @lovdle/web dev
```

Then open [http://localhost:3000](http://localhost:3000). In development the website forwards `/api` requests to the API.

| Command             | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `pnpm typecheck`    | Checks the TypeScript in every package               |
| `pnpm lint`         | Runs ESLint                                          |
| `pnpm format:check` | Checks the formatting with Prettier                  |
| `pnpm test`         | Runs the tests (needs `TEST_DATABASE_URL` in `.env`) |

## Project structure

```
apps/
  api/       Express API: game rules, daily word, accounts, tests
  web/       Next.js app: the board, keyboard and pages
packages/
  shared/    Types used by both apps
deploy/      docker-compose file for the server
docs/        README screenshots
```

## License

[MIT](LICENSE)

## Contact

[Website](https://arturkamus.dev) · [GitHub](https://github.com/kamidummy) · [LinkedIn](https://www.linkedin.com/in/arturkamus/)
