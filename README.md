# Anything — Unified Web App

Single Next.js codebase covering the portfolio site, auth system, and API — deployable to Vercel in one click.

## Stack

- **Framework**: Next.js 16 (App Router)
- **Auth**: better-auth (email + password, JWT bearer tokens)
- **Database**: Neon serverless Postgres
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Animations**: Motion (Framer Motion)
- **State**: Zustand + TanStack Query

## Project structure

```
src/
  app/
    page.tsx                  ← Portfolio homepage
    layout.tsx                ← Root layout (providers, auth modal)
    providers.tsx             ← QueryClient + AuthModal + ErrorBoundary
    global.css                ← Tailwind + portfolio styles
    data/portfolio.ts         ← All portfolio content (edit this)
    account/
      signin/page.tsx         ← Sign-in page
      signup/page.tsx         ← Sign-up page
      logout/page.tsx         ← Logout handler
    api/
      auth/[...all]/route.ts  ← better-auth handler
      auth/token/route.ts     ← Mobile/external JWT exchange
      auth/expo-web-success/  ← WebView postMessage bridge
      session/route.ts        ← Session check endpoint
      utils/sql.ts            ← Neon DB helper
    components/
      portfolio/              ← Hero, Nav, About, Skills, Experience…
      ui/                     ← shadcn/ui primitives
    utils/
      auth/                   ← useAuth, AuthModal, store, authFetch
      useHandleStreamResponse.ts
      useUpload.ts
    lib/
      auth.ts                 ← better-auth server config
      auth-client.ts          ← better-auth client
      utils.ts                ← cn() helper
```

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Copy env template and fill in values
cp .env.local.example .env.local

# 3. Run dev server
npm run dev
# → http://localhost:3000
```

## Deploy to Vercel

```bash
# Option A — Vercel CLI
npm i -g vercel
vercel

# Option B — Push to GitHub, then:
# vercel.com → New Project → Import repo → set env vars → Deploy
```

### Required environment variables (set in Vercel dashboard)

| Variable | Description |
|---|---|
| `DATABASE_URL` | Neon connection string |
| `BETTER_AUTH_URL` | Your Vercel deployment URL |
| `BETTER_AUTH_SECRET` | Random 32+ char secret (`openssl rand -base64 32`) |

## Updating portfolio content

All content lives in `src/app/data/portfolio.ts`. Edit `PROFILE`, `EXPERIENCES`, `SKILL_GROUPS`, `EDUCATION`, etc. and redeploy.

## Auth usage in your own pages

```tsx
import { useAuth } from '@/utils/auth';

export default function MyPage() {
  const { isAuthenticated, signIn, signOut, auth } = useAuth();

  if (!isAuthenticated) {
    return <button onClick={signIn}>Sign in</button>;
  }

  return (
    <div>
      <p>Hello, {auth?.user.email}</p>
      <button onClick={signOut}>Sign out</button>
    </div>
  );
}
```

For protected API routes:

```ts
import { auth } from '@/lib/auth';

export async function GET(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return new Response('Unauthorized', { status: 401 });
  // ...
}
```
