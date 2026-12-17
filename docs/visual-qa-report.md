# Startedge Website — Visual, Functional, Security & Responsive QA Report

**Audit Environment:** `next start` (`NODE_ENV=production`) via headless Google Chrome (Playwright) across `1440x900`, `1280x800`, `1024x768`, `768x1024`, `390x844`, and `360x800`.

## 1. Static Checks & Production Build (After Final Code Edit)
- `npx tsc --noEmit`: Passed (exit code 0, 0 errors).
- `npm run lint` (`eslint`): Passed (exit code 0, 0 errors, 0 warnings).
- `npm run build` (`next build` Next.js 16.5.1 Turbopack, `cacheComponents: true`): Passed (`36/36` static/prerendered pages generated, plus dynamic API routes `/api/blood/send-otp`, `/api/blood/verify-otp`, `/api/contact`).

## 2. Route, Asset & Console Audit (`1440x900`)
| Route | HTTP Status | Broken Images | Overflow | H1 Heading Verified |
|---|---:|---:|---|---|
| `/` | 200 | 0 / 99 | None (`1440px`) | Yes |
| `/services` | 200 | 0 / 65 | None (`1440px`) | Yes |
| `/services/web-development` | 200 | 0 / 13 | None (`1440px`) | Yes |
| `/services/seo-services` | 200 | 0 / 13 | None (`1440px`) | Yes |
| `/services/ecommerce-website-development` | 200 | 0 / 13 | None (`1440px`) | Yes |
| `/pricing` | 200 | 0 / 19 | None (`1440px`) | Yes |
| `/faq` | 200 | 0 / 12 | None (`1440px`) | Yes |
| `/blog` | 200 | 0 / 11 | None (`1440px`) | Yes |
| `/blog/website-design-cost-in-bangladesh` | 200 | 0 / 7 | None (`1440px`) | Yes |
| `/portfolio` | 200 | 0 / 18 | None (`1440px`) | Yes |
| `/portfolio/contrastai` | 200 | 0 / 21 | None (`1440px`) | Yes |
| `/about` | 200 | 0 / 42 | None (`1440px`) | Yes |
| `/blood-community` | 200 | 0 / 18 | None (`1440px`) | Yes |
| `/contact` | 200 | 0 / 13 | None (`1440px`) | Yes |
| `/privacy-policy` | 200 | 0 / 2 | None (`1440px`) | Yes |
| `/terms-and-conditions` | 200 | 0 / 2 | None (`1440px`) | Yes |
| `/this-route-does-not-exist` | 404 | 0 / 2 | None (`1440px`) | Custom 404 rendered |

- Unexpected `console.error`, `pageerror`, or `requestfailed` across all 17 audited routes and interactions: `0`.

## 3. Security Headers & SEO Endpoints Check
- `GET /`: HTTP `200`, `x-powered-by` stripped (`null`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Strict-Transport-Security: max-age=31536000; includeSubDomains`.
- `POST /api/contact`: HTTP `400` on empty payload, `Cache-Control: no-store, no-cache, must-revalidate, proxy-revalidate`, `X-Robots-Tag: noindex, nofollow`, IP sliding-window rate limit (`5` requests per `10` minutes).
- `GET /sitemap.xml`, `GET /robots.txt`, `GET /llms.txt`: all HTTP `200`.

## 4. Responsive Overflow Matrix (Zero Horizontal Overflow Verified)
Verified `document.documentElement.scrollWidth === window.innerWidth` across `/`, `/services`, `/portfolio`, `/about`, `/blood-community`, and `/contact` at:
- `1440x900`: `0` overflows
- `1280x800`: `0` overflows
- `1024x768`: `0` overflows *(fixed earlier `4px` FAQ width overflow)*
- `768x1024`: `0` overflows
- `390x844`: `0` overflows (plus mobile drawer open/close verified)
- `360x800`: `0` overflows

## 5. End-to-End Interactive Verification Results
- **Homepage Pricing Tabs (`Development` / `Marketing`):** Switching to `Marketing` renders the pending confirmation banner cleanly; switching back restores the `Basic` (`৳15,000`) and `Professional` (`৳35,000`) cards.
- **FAQ Accordion:** Item toggles update `aria-expanded` and animate cleanly on click.
- **Portfolio Filter:** Selecting `SEO` filters cleanly to 1 project (`Organic Growth Strategy`); resetting `All` restores all 5 projects.
- **Contact Inquiry (`/contact?plan=basic`):** URL query prefill sets `Service You're Interested In` to `Web Development`; valid submission returns HTTP 200 confirmation.
- **Blood Community Request & Donor OTP Verification:**
  - Invalid phone numbers rejected by `POST /api/blood/send-otp` with HTTP `400`.
  - Valid Request Blood and Donor Registration submissions trigger `POST /api/blood/send-otp` (`200`), verify `devOtpPreview` is absent from production HTTP JSON responses, reject incorrect 6-digit entries, accept server-dispatched codes via `POST /api/blood/verify-otp` (`200`), store `status: "pending_review"` server-side, and render `"Request Received"` and `"You're Now a Blood Donor"` confirmations.

## 6. Issues Caught & Fixed During Visual & Parity QA
1. Removed `html { scroll-behavior: smooth; }` and refined lazy `<Image>` / `Reveal` triggers after initial full-page screenshots surfaced delayed below-the-fold reveals during rapid programmatic jumps.
2. Responsive `FAQAccordion` flex sizing fixed a `4px` overflow at `1024px`.
3. Moved `#mobile-navigation-drawer` outside the `<header>` stacking context (`backdrop-blur`) so the full-height mobile drawer opens over the entire viewport on `390px` screens cleanly.
4. Swapped the mislabeled `CoreOS` and `Convergence` vector marks so Card 4 (`Organic Growth Strategy` / `Convergence`) and Card 5 (`Property Listing Platform` / `CoreOS`) plus Row 3 stagger spacing match Figma verbatim.
5. Restored Blood Community Hero `<h1>` to `"One Registration Could Help Save a Life"` so it does not duplicate Section 2's heading, standardized `/faq` and `/pricing` hero banners to `#fafafa` surface alternation, aligned `/services/[slug]` radii/typography to Figma tokens, completed `ContactForm` service dropdown & query mappings, and set `loading="eager"` on ticker/hidden mosaic images so all `<img>` elements decode cleanly (`0` broken images across all 17 routes).
