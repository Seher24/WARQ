# WARQ
<<<<<<< HEAD

A literary website for **Yousuf Ahmed Bukhari** — featuring poetry, novels, and songs readable in **Urdu**, **Roman Urdu**, and **English**.

## Features

- **Writer Introduction** — Hero section at the top with bio in three languages
- **Poetry** — Browse and read poems with language toggle
- **Novels** — Multi-chapter novels with chapter navigation
- **Songs** — Song list with embedded YouTube videos
- **Admin Panel** — Password-protected dashboard to add, edit, and remove content

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Admin Access

1. Go to `/admin`
2. Default password: `warq-admin-2026`
3. Change it by creating a `.env.local` file:

```
ADMIN_PASSWORD=your-secure-password
```

## Project Structure

```
app/           → Pages and API routes
components/    → UI components
lib/           → Data layer, auth, types
data/          → Content storage (auto-created on first run)
public/        → Static assets including warq-logo.png
```

## Tech Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- File-based JSON storage

## Deploying

For production, set `ADMIN_PASSWORD` in your environment variables. For persistent content across deploys, consider migrating from file storage to a database (e.g. Supabase, MongoDB).
=======
A New Novel Story
>>>>>>> origin/main
