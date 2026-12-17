# Figma-vs-Repo Step-by-Step Mismatch Audit & Master Parity Prompt

**Figma Reference:** `gYK5c9EutcnptYVANkFr2B` (`Startedge-Website--Copy-`)  
**Audited Codebase:** `startedge-website` at `origin/main` commit `2c8546a`

---

## 1. Complete Step-by-Step Mismatch List (`Figma` vs Current `2c8546a` Code)

*(Includes both alignment/visual overrides introduced during `2026-12-14`/`2026-12-18` commits and subtle structural/spacing differences)*

| Step | Area / File | Figma Exact (`gYK5c9EutcnptYVANkFr2B`) | Current Repo (`2c8546a`) | Priority & Decision Needed |
|---|---|---|---|---|
| **1** | **Global Button System**<br>`src/components/ui/Buttons.tsx` | Height ~`40px–48px` (`py-[12px]`, `px-[16/24px]`); Outline/Secondary buttons use `bg-white border-[#fb5f22] text-[#ff672c]`; Pricing Basic CTA uses `bg-white border-white text-[#121212]`. | Enforces `min-h-[45px]`; Hero uses custom `#FF6A00` `orange-outline`; light `outline` uses `#f2f2f2` gray bg + `#121212` text; Dark `white-solid` uses `#121212` text; Pricing Basic uses `white-orange` (`#ff672c` text); Blood Donor uses `donor-outline` (black text on hover). | **Decision:** Keep `2c8546a` button overrides or restore exact Figma borders/colors? |
| **2** | **Navbar Padding & Spacing**<br>`src/components/layout/SiteHeader.tsx` | Inside `px-[60px]`, logo box `w-[122px]`, `gap-[44px]` to nav, `gap-[8px]` between links, button `px-[16px] py-[12px]` (`37px–45px`). | Uses `justify-between`, `xl:gap-[8px]` nav links, `min-h-[45px]` CTA, plus subtle `backdrop`/`mobile` drawer portal. | Low / Minor (looks cohesive desktop-to-mobile). |
| **3** | **Hero Ticker & Line Lengths**<br>`src/components/sections/HomeHeroSection.tsx` | Static 4 client logos flanked by white fade overlays (`w-[158px]` left, `w-[259px]` right); static `150+` counter. | Logos scroll endlessly (`animate-ticker-x` 30s) inside `.ticker-mask-x`; `150+` animates with `<CountUp />`; secondary CTA uses `#FF6A00`. | **Decision:** Keep animated marquee ticker + CountUp, or match Figma static strip? |
| **4** | **Positioning / About Stats**<br>`PositioningStatsSection.tsx`, `StorySection.tsx` | Static numerals (`100+`, `150+`, `2+`), Homepage `92:449` renders Story photo (`648px`) and Story card (`648px`) as **two separate side-by-side containers**. | Numerals animate with `<CountUp />`; Homepage Story merges photo & text into **one unified `#fafafa` container card** (`client feedback 2026-12-14`). | **Decision:** Keep unified Story card or split back into 2 separate cards on `/`? |
| **5** | **Home Services & Why Choose Hover + Clamping**<br>`HomeServicesSection.tsx`, `WhyChooseSection.tsx` | Centered header (`items-center text-center`) on `Why Choose Startedge` (`41:226`), static cards (`no hover lift`, no `line-clamp-2`). | `Why Choose` header left-aligned (`2c8546a`), cards lift `-translate-y-[4px]` on hover, descriptions use `line-clamp-2 min-h-[48px]`, service cards route to `/services/[slug]`. | Left vs Center alignment decision + hover preference. |
| **6** | **Home Portfolio Row 3 Order & Card Hover**<br>`HomePortfolioSection.tsx`, `PortfolioCard.tsx` | Card titles/descriptions align smoothly inside staggered columns (`ContrastAI`, `Kintsugi +120px`, `Ollio wide`, `Convergence +120px`, `CoreOS`), static rest state, image cards `652x547` / `959x547`. | On mobile (`< md`), `order-1 md:order-2` puts `CoreOS` before `Convergence`; adds `-translate-y-[4px]` hover lift. | Tiny mobile order alignment check (`Convergence` first on mobile matches Figma reading order). |
| **7** | **Pricing Section Header, Price Flag & Marketing Tab**<br>`PricingSection.tsx`, `src/data/pricing.ts` | Centered header (`items-center text-center`); Professional shows `৳15,000` in header vs `৳35,000` in CTA; Marketing tab duplicates Dev copy. | Left-aligned header (`2c8546a`); Professional shows `৳35,000` cleanly without draft warning banner; Marketing renders `"Custom Quote"` card; Basic CTA has orange text (`white-orange`). | Confirm final Marketing tiers copy & whether Pricing header should be centered or left. |
| **8** | **Client Reviews Carousel & Hover**<br>`ClientReviewsSection.tsx` | Static horizontal overflow cards (`gap-[24px]`, `w-[360px] h-[413px]`) with edge fades (`317px`). | Continuous infinite ticker (`animate-ticker-reviews` 60s), lifts hovered card (`scale(1.02) -translate-y-[6px]`), dims siblings (`opacity: 0.55`). | Keep custom ticker/hover or static Figma layout? |
| **9** | **Services Page Hero & Alternation**<br>`src/app/services/page.tsx` | Hero has text on left (`694px`) and faded multi-card mosaic on the **right** (`left-[794px]` fade overlay); page has 5 detailed sections -> Reviews -> FAQ -> CTA -> Footer (no Why Choose section on Figma `/services`). | 3-column Hero (`animated ticker col left | centered/left text | animated ticker col right`), plus extra `<WhyChooseSection />`, arrows on `"Get free consultation"` / `"Learn more"`, and `/services/[slug]` deep links. | High delta: clarify if `/services` Hero should move mosaic right-only matching Figma `131:89` & remove extra `WhyChoose`. |
| **10** | **ContrastAI Case Study Media Slots & Links**<br>`src/app/portfolio/contrastai/page.tsx` | Narrative column centered or width `732px` inside page; 4 showcase frames are `#c5c5c5` placeholders (`615px` + three `369px`). | Left-aligned `732px` narrative column; 4 media frames show `portfolio-contrastai-bg.png` + white `ContrastAI` logo (`16px` radius). | Decide `#c5c5c5` placeholders vs dark orange `ContrastAI` visual panels. |
| **11** | **About Page Team Grid & Header Colors**<br>`src/app/about/page.tsx` | Mission/Vision use `#ff672c` small eyebrow + dark heading (`32px`); Values sit in a 4-col row (`166:723` -> verify 2x2 vs 4x1); Team repeats 3 portraits across 3 rows (8 total cards). | Mission/Vision use big `48px` `#121212` `<h2>` labels directly above images; `Our Values` uses 2x2 grid (`max-w-[1192px]`); Team renders 3 unique clean roles (`Founder`, `Co-Founder`, `Lead Developer`). | Decide Mission label styling (`#ff672c` eyebrow vs `48px` heading). |
| **12** | **Footer Extras**<br>`src/components/layout/SiteFooter.tsx` | Left block: Brand + mission description only (`w-[336px]`); Right: 3 columns (`Company`, `Social`, `Resources`); Bottom: Giant gradient `Startedge`. | Adds `<address>` block below description (`Kalom Mansion...`, phone, email) AND a `border-t border-white/10` copyright strip (`© 2026 Startedge...`) before the giant watermark; plus expanded links (`Pricing`, `FAQ`, `Blog`) in `FOOTER_COLUMNS`. | Confirm whether to keep added `<address>`/copyright bar & SEO links (`Pricing`, `FAQ`, `Blog`) or strict Figma Footer. |
| **13** | **404 & Legal Header Alignment**<br>`not-found.tsx`, `LegalDocument.tsx` | `404` card is centered (`text-center`, single `"Back to home"` CTA); Legal header banner (`242px` `#fafafa`) is centered (`H1` + `Last Updated`). | Left-aligned (`text-left items-start`) per `2026-12-18` user correction, and `404` adds secondary `"Contact us"` button. | Keep left-aligned or revert 404/Legal to Figma centered? |
| **14** | **Blood Community Inputs & Modals**<br>`BloodModals.tsx` | Hero left + right ribbon photo (`#fafafa`); How We Help cards; 3-card Process dark band; Guidelines white box; Stats; 5-question Blood FAQ; **5 OTP squares drawn in frame**. | Matches structure closely with functional **6-box OTP** matching `"6-digit"` copy, consent checkboxes, honeypot, and hardened SMS API. | Keep functional 6-digit OTP + consent security; verify `Become a Donor` button variant rule. |
| **15** | **Pages Not in Figma (SEO Extensions)**<br>`/pricing`, `/faq`, `/blog`, `/blog/[slug]`, `/services/[slug]` | Not present in `gYK5c9EutcnptYVANkFr2B`. | Added in commits `f8ed663..2c8546a` using Figma tokens (`#ffffff`/`#fafafa`/`#171717`, `#ff672c`, `Inter Display`, `rounded-[16px]`). Notice `/pricing` hero uses `h1` `64px` followed directly by `<PricingSection />` (`#171717`) and 3-col service cards (`aspect` / `min-h`). | Audit line lengths, card heights, and padding against Design System Bible (`1320px`/`1280px` containers, `py-[80px]`). |

---

## 2. Detailed Master Prompt (Ready to Execute Step-by-Step Parity & New Pages)

```markdown
You are a senior Principal UI/UX Engineer and Design Systems Architect specializing in pixel-exact Next.js (App Router, TypeScript, Tailwind CSS v4, Motion) implementation from Figma.

REFERENCE SOURCE OF TRUTH:
- Read `docs/design-system-bible.md` and `docs/figma-mismatch-plan-and-prompt.md` completely before editing code.
- Reference Figma file tokens (`gYK5c9EutcnptYVANkFr2B`), exact `.svg`/`.png` assets in `public/icons/` & `public/images/`, and extracted screenshots.

DESIGN SYSTEM INVARIANTS (ZERO DRIFT ALLOWED):
1. Colors: Canvas `#ffffff`, Subtle `#fafafa`, Dark `#171717`, Dark Card `#1a1a1a`, Brand `#ff672c` (stroke `#fb5f22`, hover `#f2581d`), Ink `#121212` / `#45474d` / `#5e626d` / `#e0e0e0` / `#e8e8e8` / `#aeaeae`, Borders `#e7ebed` (0.5px nav/stat dividers) & `#f2f2f2` (1px cards/inputs).
2. Fonts & Optical Ratios:
   - Brand wordmark: `Plus Jakarta Sans` 600 (`20.653px` header, `24.095px` footer, giant gradient `Startedge` bottom mark).
   - Display headings: `Inter Display` 500 with `leading-[1.1]` and exact negative tracking (`200px/-5px`, `64px/-1.6px`, `56px/-1.4px`, `48px/-1.2px`, `40px/-1px`, `32px/-0.32px`, `24px/-0.24px`, `20px/-0.2px`).
   - UI / Body: `Inter` 400/500/500i/600 with `leading-[1.5]` and `-0.032px` (16px) or `-0.028px` (14px) tracking; `tabular-nums` on all prices and stat figures.
3. Grid & Container Cadence:
   - `1440px` max-width; `.container-page` `px-[60px]` (`1320px` inner) and `.container-band` `px-[80px]` (`1280px` inner) on `xl:`.
   - Standard bands `py-[80px]`; FAQ / Guidelines / CTA / Footer `py-[100px]`. Alternate surface planes cleanly (`#ffffff` / `#fafafa` / `#171717`).
4. Radii & Controls:
   - Buttons/Inputs/Pills: `8px` radius. Tab/Filter bar wrappers: `12px` radius (`p-[4px]`). Content/Image cards & FAQ boxes: `16px`. Feature hero media, Story card, Dark Pricing wrapper, Contact card, Blood Preview, Modals: `24px`.

EXECUTION TASK (STEP BY STEP):
1. Reconcile Mismatches 1 through 14 cleanly one section at a time (hero -> positioning -> services -> portfolio -> why choose -> pricing -> reviews -> story -> blood preview -> faq -> cta -> footer -> inner pages -> 404/legal), verifying line widths (`max-w-[...]`), line lengths, exact heights, spacing gaps, and alignment (`center` vs `left`) per approved design decision.
2. Audit all non-Figma routes (`/pricing`, `/faq`, `/blog`, `/blog/[slug]`, `/services/[slug]`) so every eyebrow, heading scale, container padding, card height, button variant, CTA banner, and footer follows the identical designer pattern.
3. Refine interactive micro-animations (`MotionConfig reducedMotion="user"`, `cubic-bezier(0.22, 1, 0.36, 1)` ease, keyboard-accessible FAQ/tabs/filters/modals, crisp hover feedback that respects user overrides).
4. After edits, run `npx tsc --noEmit`, `npm run lint`, `npm run build`, and Playwright full-page screenshot visual diff verification across `1440, 1280, 1024, 768, 390, 360` with zero horizontal overflow, zero broken images, and zero console errors.
```
