# FellowWorker

Digital proof of work platform for Africa's informal workforce.

## Tech stack

- React 18 + Vite
- Tailwind CSS v3
- React Router v6
- Supabase (auth, database, RLS)
- Recharts (analytics)

## Project structure

```
fellowworker/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppShell.jsx          # Sidebar + mobile nav shell
│   │   │   └── ProtectedRoute.jsx    # Auth + role guard
│   │   └── ui/
│   │       ├── Alert.jsx
│   │       ├── EmptyState.jsx
│   │       ├── Spinner.jsx
│   │       ├── StatusBadge.jsx
│   │       └── TrustScoreBadge.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── hooks/
│   │   ├── useTasks.js
│   │   ├── useTrustScore.js
│   │   ├── useVerifications.js
│   │   └── useWorkers.js
│   ├── lib/
│   │   └── supabase.js
│   └── pages/
│       ├── auth/       LoginPage, RegisterPage
│       ├── worker/     Overview, LogTask, History, Profile
│       ├── employer/   Dashboard, Search, Saved
│       ├── verifier/   Dashboard, Pending, History
│       └── ngo/        Overview, Analytics, WorkforceData
└── supabase/
    └── migrations/
        └── 001_initial_schema.sql
```

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Supabase project

Go to supabase.com, create a project, then run the contents of
`supabase/migrations/001_initial_schema.sql` in the Supabase SQL editor.

### 3. Configure environment variables

```bash
cp .env.example .env
```

Fill in your values from Supabase > Settings > API:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run

```bash
npm run dev
```

## User roles

| Role     | Capabilities |
|----------|-------------|
| Worker   | Log tasks, view trust score, manage profile |
| Employer | Search verified workers by skill and region |
| Verifier | Approve or reject task completion requests |
| NGO/Gov  | Aggregated analytics and workforce data |

## Trust score calculation

Calculated automatically via a Postgres trigger on every verification:

```
score = (approved / total verifications) x 100
```

## Build for production

```bash
npm run build
```
