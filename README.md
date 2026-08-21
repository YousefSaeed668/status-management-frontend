# Status Manager Frontend

Next.js frontend for the Status Manager app. It provides authentication screens, a dashboard, real-time status display, and pause/resume controls for the separate status service.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- React Hook Form + Zod
- Sonner toasts
- Lucide React icons

## Prerequisites

- Node.js 20 or newer
- npm
- The backend service running locally, usually at `http://localhost:4000`

## Run Locally

From the repository root:

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:

```env
BACKEND_URL=http://localhost:4000
```

Start the development server:

```bash
npm run dev
```

Open the app in your browser:

```text
http://localhost:3000
```

## Useful Commands

```bash
npm run dev      # Start the local Next.js dev server
npm run lint     # Run ESLint
npm run build    # Create a production build
npm run start    # Start the production build
```

## Backend Connection

The frontend talks to the backend through `BACKEND_URL`. The backend must expose the auth and status endpoints used by the app:

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`
- status endpoints used by the dashboard

For local development, keep the backend running on port `4000` or update `BACKEND_URL` to match your backend URL.

## Project Structure

```text
frontend/
  src/app/(auth)/        Login/register pages and auth server actions
  src/app/(dashboard)/   Dashboard layout, status UI, and controls
  src/app/api/           Frontend API routes/proxies
  src/components/        Shared app components
  src/lib/               Shared utilities
  src/schemas/           Zod validation schemas
```
