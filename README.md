# Yomix

[![CI](https://github.com/zonkviral/yomix/actions/workflows/ci.yml/badge.svg)](https://github.com/zonkviral/yomix/actions/workflows/ci.yml)

A web app for reading and tracking manga, with chapters from several sources in one place.

> **Status:** pre-launch and in active development.

## Features

- **Multi-source chapters** from MangaDex, Remanga, MangaLib and Senkuro
- **Reader** with single page, book and webtoon modes, background colors and image filters
- **Bookmarks** with reading status, scores and custom collections
- **Profiles** with activity stats and custom banners
- **English and Russian** metadata

## Stack

Next.js (App Router), React, TypeScript, Supabase (PostgreSQL, Auth, Storage, RLS), Tailwind CSS v4, Radix UI, Zustand, Biome and Vitest.

## Getting started

You need Node.js 26 (see `.nvmrc`) and a [Supabase](https://supabase.com) project.

```bash
git clone https://github.com/zonkviral/yomix
cd yomix
npm install
```

### Database

Apply the migrations to your Supabase project:

```bash
npx supabase login
npx supabase link --project-ref <your-project-ref>
npx supabase db push
```

To sign in with Google or Discord, enable those providers in the Supabase dashboard under Authentication.

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command             | What it does                   |
| ------------------- | ------------------------------ |
| `npm run dev`       | Start the development server   |
| `npm run build`     | Build for production           |
| `npm run test`      | Run unit tests                 |
| `npm run check`     | Lint and check formatting      |
| `npm run check:fix` | Fix lint and formatting issues |
| `npm run typecheck` | Check types                    |
| `npm run check:ci`  | Run check, typecheck and tests |

## Disclaimer

Yomix hosts no manga. Content comes from third-party sources and belongs to its respective owners. The project is not affiliated with or endorsed by MangaDex, Remanga, MangaLib, Senkuro or Shikimori.

## License

[MIT](LICENSE)
