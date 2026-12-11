# Startedge Website — Interaction & Behavior Map

1. **Global Navigation (`SiteHeader`)**
   - Links: `Home` (`/`), `Services` (`/services`), `Portfolio` (`/portfolio`), `About Us` (`/about`), `Pricing` (`/#pricing`), `Blood Community` (`/blood-community`), `Contact` (`/contact`), CTA `Get started` (`/contact`).
   - Mobile drawer below `lg` (`1024px`) with keyboard focus management, `aria-expanded`, `Escape` to close, and automatic close on route change.
2. **Homepage Pricing Tabs (`PricingSection`)**
   - Tabs: `Development` (active `#ff672c` white text) | `Marketing`.
   - `Development` renders `Basic` (`৳15,000`) and `Professional` (flagged discrepancy `৳15,000` vs `৳35,000`).
   - `Marketing` renders a clearly labeled pending-content state rather than invented plans, with CTA to `/contact`.
   - Both plan CTAs link to `/contact?plan=<slug>`.
3. **Portfolio Filters (`/portfolio`)**
   - Filter buttons: `All`, `Web Development`, `UI/UX Design`, `Digital Marketing`, `SEO`.
   - Active pill styled `bg-[#ff672c] text-white rounded-[8px]`, inactive `#45474d`.
   - Clicking `Corporate Business Website` navigates to `/portfolio/contrastai`. Other project cards expose clear project detail or consultation links (never dead clicks).
4. **FAQ Accordion (`FAQAccordion`)**
   - Default first item open (`bg-[#fafafa] border-[#f2f2f2]`, minus icon); closed items transparent with plus icon.
   - Full `<button type="button" aria-expanded={...} aria-controls={...}>` semantics, keyboard Enter/Space toggle, smooth height/opacity reveal (disabled under `prefers-reduced-motion`).
   - Homepage / Services / Contact share the 5 agency FAQs; Blood Community renders the 5 blood-community FAQs.
5. **Contact Inquiry Form (`/contact`, `POST /api/contact`)**
   - Fields: `Name`, `Email Address`, `Phone Number`, `Service You're Interested In` (Web Development, UI/UX Design, Digital Marketing, SEO Optimization, Website Maintenance), `Message`.
   - Client + server Zod validation, honeypot spam field, accessible error announcements, disabled loading state, honest development-adapter submission feedback (logs & stores locally in `.data/` or in-memory/file store and explicitly notes email/CRM adapter is development-only until env vars are configured).
6. **Blood Community Modals & OTP Verification (`/blood-community` and Homepage preview)**
   - Triggered by `"I need blood"` and `"Become a donor"` buttons on `/` (deep-linking or opening modal directly on `/blood-community` or inline modal via query/state) and `/blood-community`.
   - **I Need Blood (`request` flow):**
     - `Your Information`: `Your Name`, `Mobile Number`, `Your Relationship with Patient` (`Self`, `Parent`, `Sibling`, `Relative`, `Friend`, `Other`), `Your Location`.
     - `Patient Information`: `Patient Name`, `Blood Group Needed` (`A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-`), `Units Required`, `Hospital / Treatment Location`.
     - Privacy consent notice + checkbox before submission.
   - **Become a Blood Donor (`donor` flow):**
     - `Your Name`, `Mobile Number`, `Blood Group` (`A+`..`O-`), `Your Location`.
     - Privacy consent notice + checkbox before submission.
   - **OTP Step (`Verify Your Number`):**
     - 6-digit OTP input (paste, backspace, arrow keys supported), `Verify & Continue` / `Verify & Register`, `Resend OTP` with cooldown countdown & server-side rate limiting.
     - Server-side `POST /api/blood/send-otp` & `POST /api/blood/verify-otp`: validates & normalizes Bangladeshi mobile numbers (`+8801XXXXXXXXX` / `01XXXXXXXXX`), generates cryptographic random 6-digit OTP stored server-side (hashed/salted TTL map), rate-limits sends & attempts, never exposes OTP in production (`NODE_ENV === "production"` or when SMS provider is configured), and uses a clearly labeled development-only SMS adapter when no SMS credentials are configured.
   - **Success State:**
     - Request: `"Request Received"` + `"Done"` button.
     - Donor: `"You're Now a Blood Donor"` + `"Done"` button.
     - All submissions stored as `pending_review` server-side; zero donor PII exposed publicly.
