# MCS Coffee Shop

A modern, full-stack coffee shop application built with React, Vite, Express, and Supabase.

## Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS, React Router DOM, Motion (for animations), Lucide React (icons), Recharts (admin analytics)
- **Backend**: Node.js Express (Server-side proxy/asset serving)
- **Database & Auth**: Supabase (PostgreSQL with RLS)

## Setup Instructions

### 1. Supabase Setup
1. Create a new project at [Supabase](https://supabase.com).
2. Go to the **SQL Editor** and run the contents of `SQL_SETUP.sql`.
3. Go to **Project Settings > API** and find your `SUPABASE_URL` and `SUPABASE_ANON_KEY`.

### 2. Environment Variables
Create a `.env` file in the root (see `.env.example`) and add your Supabase credentials:
```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
# VITE_ prefix is required for client-side access in Vite
```

### 3. Local Development
```bash
# Install dependencies
npm install

# Start the dev server (Vite + Express)
npm run dev
```

### 4. Admin Setup
To access the admin panel:
1. Register a user via the app.
2. Go to the Supabase dashboard `profiles` table.
3. Manually toggle `is_admin` to `true` for your user.
4. Log in again.

## Project Structure
- `src/admin`: Admin dashboard and management pages
- `src/components`: Reusable UI components and layouts
- `src/context`: Auth and Cart React context providers
- `src/lib`: Supabase client and utility functions
- `src/pages`: Main application pages
- `server.js`: Full-stack Express server entry point
