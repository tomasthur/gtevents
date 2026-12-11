# GT Events

Website for GT Events (GALLO / THÚR). The interface is in Slovak.

Stack: Next.js App Router, TypeScript, Tailwind CSS v4.

## Requirements

- Node.js 20 or newer
- npm

## Start locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — development server
- `npm run lint` — ESLint
- `npm run build` — production build
- `npm run start` — serve the production build

## Environment

See [`.env.example`](.env.example). Never commit `.env.local`.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Canonical origin (no trailing slash). Optional on Vercel — falls back to the deployment host. |
| `INQUIRY_DELIVERY_PROVIDER` | `none` (default), `console` (accept + log), or `resend` |
| `RESEND_API_KEY` | Resend API key (server only) |
| `INQUIRY_TO_EMAIL` | Inbox for inquiries |
| `INQUIRY_FROM_EMAIL` | Verified Resend sender |

### Local inquiry test

1. Set `INQUIRY_DELIVERY_PROVIDER=console` in `.env.local`.
2. Submit a valid form on `/kontakt` — success only after the server accepts; payload is logged in the terminal.
3. With `none`, the form validates but reports that delivery is not configured.

Spam controls: honeypot, minimum fill time, per-IP rate limit (in-memory; weak on multi-instance serverless).

## Deploy (Vercel preview)

Intended for sharing a working preview (e.g. with a colleague).

1. Push this repo to GitHub.
2. Import the project in [Vercel](https://vercel.com/new) (Framework Preset: Next.js).
3. Environment variables (Project → Settings → Environment Variables), at least for Preview:
   - `INQUIRY_DELIVERY_PROVIDER` = `console` (demo) or `none`
   - Optional later: `SITE_URL` = your custom domain
   - For real mail: `resend` + `RESEND_API_KEY` / `INQUIRY_TO_EMAIL` / `INQUIRY_FROM_EMAIL`
4. Deploy. Open the `*.vercel.app` URL.

Production tips:

- Set `SITE_URL` to the final HTTPS origin before relying on sitemap/canonicals for SEO.
- Do not use `console` delivery in a public production launch if you expect real inquiries.
- Privacy policy text is still a placeholder (`Doplníme`) — fine for internal preview, not for a legal go-live.

## Content notes

- **Referencie** and **Technika** still include labeled layout samples (not real client jobs / inventory). Notices are shown in the UI; sample reference details are excluded from the sitemap until `status: "published"`.
- **Moderátori** (`/moderatori`) is enabled with a public profile for Tomáš Thúr. It is not in the five-item main menu; entry points are footer-free (minimal footer), home/services/about links, and the inquiry form when Moderovanie is selected.
- Contact email/phone in the site config are still `null` → UI shows `Doplníme`.

## Main routes

| Path | Page |
| --- | --- |
| `/` | Domov |
| `/o-nas` | O nás |
| `/sluzby` | Služby |
| `/technika` | Technika |
| `/moderatori` | Moderátori |
| `/kontakt` | Kontakt / dopyt |
| `/referencie` | Referencie (samples) |

Inquiry prefills: `/kontakt?moderator=<slug>`, `/kontakt?sluzba=<ozvucenie|osvetlenie|moderovanie|produkcia|ine>`.
