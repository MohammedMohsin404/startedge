# Startedge Website — Implementation Notes

## 1. Architecture & Routing
- **Framework:** Next.js 16.5.1 (App Router, TypeScript strict mode, Tailwind CSS v4, `cacheComponents: true`).
- **Fonts:**
  - `Inter Display` (`400`, `500`, `600`) loaded locally via `next/font/local` from `public/fonts/InterDisplay-*.woff2` (`--font-inter-display`).
  - `Inter` (`400`, `500`, `500 italic`, `600`) via `next/font/google` (`--font-inter`).
  - `Plus Jakarta Sans` (`500`, `600`, `700`) via `next/font/google` (`--font-plus-jakarta`).
- **Routes Implemented:**
  - `/` (`src/app/page.tsx`)
  - `/services` (`src/app/services/page.tsx`)
  - `/portfolio` (`src/app/portfolio/page.tsx`)
  - `/portfolio/contrastai` (`src/app/portfolio/contrastai/page.tsx`)
  - `/about` (`src/app/about/page.tsx`)
  - `/blood-community` (`src/app/blood-community/page.tsx`)
  - `/contact` (`src/app/contact/page.tsx`)
  - `/privacy-policy` (`src/app/privacy-policy/page.tsx`)
  - `/terms-and-conditions` (`src/app/terms-and-conditions/page.tsx`)
  - `src/app/not-found.tsx` (Custom 404 page)
  - `src/app/sitemap.ts` and `src/app/robots.ts`

## 2. Backend Adapters, Persistence & Security Decisions
- **Contact Inquiry API (`POST /api/contact`):**
  - Validates inputs with Zod (`src/lib/server/validation.ts`), includes honeypot anti-spam trap (`website`), saves validated inquiries to `.data/contact-inquiries.json` with in-memory fallback (`src/lib/server/storage.ts`), and forwards via `CONTACT_WEBHOOK_URL` when configured. Without `CONTACT_WEBHOOK_URL`, explicitly tells the client the submission was saved in local development mode.
- **Blood Community OTP APIs (`POST /api/blood/send-otp` & `POST /api/blood/verify-otp`):**
  - Validates and normalizes Bangladeshi mobile numbers into `+8801XXXXXXXXX` (`src/lib/server/phone.ts`).
  - Generates cryptographic 6-digit OTPs (`crypto.randomInt`), stores only HMAC-SHA256 hashes + salt (`src/lib/server/otp.ts`), verifies via `crypto.timingSafeEqual`, enforces a 5-minute TTL, 30-second resend cooldown, max 3 requests per number / 10 per IP in 10 minutes, and max 5 verification attempts.
  - SMS delivery (`src/lib/server/sms-adapter.ts`) supports `SMS_API_URL` + `SMS_API_KEY` for live SMS gateways. In `development`, codes are logged locally for testing; in `production`, `devOtpPreview` is never returned in HTTP responses (local staging QA may opt into `SMS_ADAPTER_MODE=local-sink` server-side logging without exposing OTPs in client responses; unconfigured production without credentials returns HTTP 503).
  - Verified submissions are persisted privately with `status: "pending_review"` in `.data/blood-requests.json` and `.data/blood-donors.json`. Zero public endpoints expose donor or requester PII.

## 3. Owner Decision / Confirmation Flags (Verbatim from Figma Audit)
1. **Pricing Professional Tier (`৳15,000` vs `৳35,000`) & Marketing Tab:**
   - Figma shows `৳15,000` in the price slot (`41:636`) and `৳35,000` in the CTA button (`41:662`). Centralized under `PRICING_SECTION` in `src/data/pricing.ts`, currently showing `৳35,000` with an inline asterisk confirmation note.
   - Figma's Marketing tab (`89:21`) duplicated Development copy; implemented as a clear pending-content panel linking to `/contact?plan=marketing-custom`.
2. **About Us Team Grid:**
   - Figma repeated 3 roles across 8 cards with no personal names. Implemented cleanly as 3 role cards (`Founder`, `Co-Founder`, `Lead Developer`).
3. **Legal Pages Contact Block & Date:**
   - Preserved `October 17, 2026` revision date and highlighted the blank `Email:` / `Phone:` fields alongside agency contact info (`Startedge@gmail.com` / `+880 164 444 4889`) pending owner sign-off.
4. **ContrastAI Case Study Media Slots:**
   - Figma uses `#c5c5c5` placeholders for the 4 showcase frames (`258:661`); styled identically and labeled clearly as preview slots pending final screenshots.
5. **Social Profile URLs in Footer:**
   - Since exact Instagram, Facebook, X, and LinkedIn handles were not present in Figma, footer links currently route to `/contact?channel=...` instead of dead hashes.
6. **OTP Verification Box Count:**
   - Figma copy states `"6-digit verification code"` while drawing 5 squares; rendered 6 accessible `48px` OTP boxes to match backend validation.
