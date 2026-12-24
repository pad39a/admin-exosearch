# Exosearch Admin

Admin portal for https://admin.exosearch.io. Next.js (App Router) on Vercel, with sign-in by Clerk.

## Run locally

1. Copy `.env.example` to `.env.local` and add the Clerk **development** keys.
2. Run `npm install`, then `npm run dev`, and open http://localhost:3000.

## Input forms

Both forms are public, so manufacturers can fill them in from a link without an account. The home page requires sign-in. Entries are sent by email through Web3Forms. Nothing is saved to a database.

| Form | Page | Component | Web3Forms key starts with |
|---|---|---|---|
| Company Input Form | `/company` | `components/CompanyForm.tsx` | `4bd5f238` |
| Product Input Form - Thrusters | `/products/thrusters` | `components/ThrusterForm.tsx` | `cb6e2223` |

Each key delivers to the email address it was created for. The keys are public by design and are visible in the browser.

If a form uses the Web3Forms "Restrict to Domain" setting, set it to `admin.exosearch.io`. Submissions from localhost then stop working.

## Protecting new pages

`proxy.ts` does not block any route. Except for the public input forms above, every page, route handler and server action must check the session itself, or it is **public**:

```ts
import { auth } from "@clerk/nextjs/server";

await auth.protect();
```

Do not rely on a check in a layout: layouts do not re-render on client navigation.

## Clerk and Vercel setup

This portal uses its own Clerk application, separate from other Exosearch sites.

1. Create the Clerk application and choose its sign-in methods.
2. Set the sign-up mode to **Restricted** in both the development and production instances. This setting is what makes the portal invite-only; without it, anyone could create an account and get in.
3. Create the production instance for `admin.exosearch.io` and add the DNS records Clerk lists. Social logins need your own OAuth credentials in production.
4. In Vercel, set the variables from `.env.example`: live keys for Production, development keys for Preview.
5. Invite users, or create them, from the Clerk dashboard. Development and production have separate users. Invitation emails link to the Account Portal sign-up page, which Clerk hosts, so keep the Account Portal enabled. Invitations expire after a month; send a new one if a link has expired.

Set the Vercel variables before deploying to production.
