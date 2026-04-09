----
description: Read this before working on any authentication-related code. It contains important rules and guidelines for how auth should be implemented in this project.
----


# Authentication — Clerk

All authentication in this project is handled exclusively by **Clerk**. No other auth methods, libraries, or custom implementations should ever be used.

## Rules

- **Clerk only.** Never use NextAuth, custom JWT, sessions, cookies, or any other auth mechanism.
- **`CLERK_SECRET_KEY` and `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`** must be set in `.env`. Never hardcode them.
- Wrap the root layout with `<ClerkProvider>` — it must be present for auth to function anywhere in the app.

## Route Protection

- `/dashboard` is a **protected route**. Users must be signed in to access it.
- Use Clerk's `auth()` helper (server) or `useAuth()` hook (client) to check authentication state.
- Protect `/dashboard` via Next.js middleware using Clerk's `clerkMiddleware` with `createRouteMatcher`:

```ts
// middleware.ts
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isProtectedRoute = createRouteMatcher(['/dashboard(.*)']);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) await auth.protect();
});

export const config = {
  matcher: ['/((?!_next|.*\\..*).*)'],
};
```

## Redirects

- If a **logged-in** user visits `/` (homepage), redirect them to `/dashboard`.
- Check auth state server-side in the homepage using `auth()` and use `redirect('/dashboard')` from `next/navigation`.

```ts
// app/page.tsx (server component)
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function HomePage() {
  const { userId } = await auth();
  if (userId) redirect('/dashboard');
  // render homepage...
}
```

## Sign In / Sign Up — Modal Only

- Sign in and sign up must always open as a **modal**, never as a full page.
- Set the following in `.env`:

```env
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
```

- Use Clerk's `<SignInButton mode="modal">` and `<SignUpButton mode="modal">` components. Never navigate to a dedicated sign-in/sign-up route.

```tsx
import { SignInButton, SignUpButton } from '@clerk/nextjs';

<SignInButton mode="modal"><button>Sign in</button></SignInButton>
<SignUpButton mode="modal"><button>Sign up</button></SignUpButton>
```
