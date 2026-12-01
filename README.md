# Sri Sadhguru Tours & Travels (SSTAT)

Production cab, airport transfer, pilgrimage, and corporate mobility platform for **Sri Sadhguru Tours & Travels** (Hyderabad & Telangana), deployed on **Cloudflare Pages** with **Cloudflare D1**.

## Architecture

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.
- **Edge API**: Cloudflare Pages Functions (`functions/api/[[path]].ts`) backed by Cloudflare D1 (`sadhguru-db`) + HMAC-signed `HttpOnly` session cookies and PBKDF2 password hashing (`src/lib/crypto.ts`).
- **Lead-Capture & Dispatch**: Quote-request booking flow (`/checkout` → `POST /api/bookings` → `/pay-done` WhatsApp handoff) with 24x7 Admin Operations (`/admin`) and Chauffeur Duty Portal (`/driver`).

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.local.example` to `.env.local` and set `NEXTAUTH_SECRET` (minimum 16+ characters).
3. Run local development:
   ```bash
   npm run dev
   ```
4. Run unit tests & lint:
   ```bash
   npm test
   npm run lint
   ```

## Cloudflare Pages & D1 Deployment

1. Initialize / migrate D1 schema:
   ```bash
   npm run cf:d1:init
   ```
2. Set production secrets:
   ```bash
   npx wrangler pages secret put NEXTAUTH_SECRET
   npx wrangler pages secret put OPENROUTER_API_KEY
   ```
3. Build, bundle, and deploy:
   ```bash
   npm run cf:deploy
   ```
