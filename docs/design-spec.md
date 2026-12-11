# Startedge Website — Verified Figma Design Specification

**Figma Source:** `gYK5c9EutcnptYVANkFr2B` (`Startedge-Website--Copy-`)  
**Pages Inspected:**
- `1:65` (`Ui Design`): Homepage (`7:3`), Pricing Marketing Tab (`89:21`), FAQ Expanded States (`168:244`–`168:331`), Services (`131:66`), Portfolio (`253:171`), Portfolio Case Study / ContrastAI (`258:630`), About Us (`166:643`), Contact (`356:2459`), Privacy Policy (`359:2909`), Terms & Conditions (`359:3170`), 404 (`359:3324`)
- `352:1265` (`Blood Community`): Blood Community (`352:1267`), FAQ Expanded States (`352:1733`–`352:1820`), `I need blood` modal flow (`359:3588`, `359:3641`, `359:3658`, `359:3670`, `359:3677`), `Become a donor` modal flow (`359:3687`, `359:3719`, `359:3736`, `359:3748`)
- `0:1` (`Logo`): Brand icon (`1:54`)

---

## 1. Design Tokens (Verified from Figma)

### Colors
| Token | Hex / Value | Usage |
|---|---|---|
| `--color-brand` | `#ff672c` | Primary accent, primary CTA fill, section eyebrow labels, active filter/tab pill, icon accents, orange inline phrase in stats statements |
| `--color-brand-border` | `#fb5f22` | Primary & outline button borders |
| `--color-bg-white` | `#ffffff` | Primary light section surface, navbar, secondary button fill, cards inside `#fafafa` sections |
| `--color-bg-subtle` | `#fafafa` | Alternating light gray section surface, FAQ expanded card, Legal/Contact/404/Blood modal container background, contact input fill |
| `--color-bg-dark` | `#171717` | Alternating dark sections (Why Choose, Pricing, What We Do Best, Values, Simple Process, Footer) |
| `--color-bg-dark-card` | `#1a1a1a` | Dark Pricing container and Basic plan card |
| `--color-ink-primary` | `#121212` | Primary headings, wordmark, dark body emphasis |
| `--color-ink-secondary` | `#45474d` | Body copy, muted nav links, form subtitles, divider in dark pricing card |
| `--color-ink-statement` | `#5e626d` | Secondary phrase in Agency Positioning & Blood Community Stats statements |
| `--color-ink-placeholder` | `#a4a4a4` | Form input placeholders |
| `--color-ink-on-dark` | `#ffffff` | Display headings & primary text on `#171717` |
| `--color-ink-on-dark-muted` | `#e0e0e0` | Body copy on dark surfaces |
| `--color-ink-on-card-image` | `#e8e8e8` | Subtitle copy on image cards |
| `--color-ink-footer-muted` | `#aeaeae` | Footer description and link items |
| `--color-border-nav` | `#e7ebed` | Navbar bottom border (`0.5px`), stat vertical dividers (`0.5px` / `0.328px`) |
| `--color-border-subtle` | `#f2f2f2` | Card borders, input borders, guideline dividers, Pricing switch container |
| `--color-border-divider` | `#e0e0e0` | Light pricing card divider |
| `--color-placeholder-media` | `#c5c5c5` | Case study media frame placeholders in `258:661` |

### Typography
- **Brand Wordmark:** `Plus Jakarta Sans` (SemiBold 600) — Navbar: `20.653px`, tracking `-0.4131px`, line-height `1.1`; Footer mark: `24.095px`, tracking `-0.4819px`; Footer giant watermark: `267.462px`, tracking `-5.3492px`, line-height `1.3`, gradient `from-white 16.827% to-[#171717]`.
- **Display Headings (`Inter Display` Medium 500 — loaded locally from `InterDisplay-*.woff2`):**
  - `404` Hero Number: `200px`, tracking `-5px`, leading `1.1`
  - Page/Hero H1: `64px`, tracking `-1.6px`, leading `1.1`
  - Section H2 / Modal Title: `48px`, tracking `-1.2px`, leading `1.1`
  - Positioning Statement: `40px`, tracking `-1px`, leading `1.1`
  - Stat Big Value: `56px` (Case study impact: `48px`), tracking `-1.4px` (`-1.2px`), leading `1.1`
  - Service / Approach Sub-heading: `40px` (`-0.4px`), `32px` (`-0.32px` / `-0.8px` for pricing price)
  - Card Title / Value Title / Legal Heading: `24px`, tracking `-0.24px`, leading `1.1`
  - FAQ Question / Pricing Plan Title / Contact Detail Label: `20px`, tracking `-0.2px` / `-0.5px` / `-0.04px`, leading `1.1`
  - Footer Column Heading: `18px`, leading `28px`, tracking `-0.2px`
- **Body / UI (`Inter` Regular 400, Medium 500, Medium Italic 500, SemiBold 600):**
  - Large Card Body: `20px`, Medium 500, tracking `-0.2px`, leading `1.5`
  - Body / Button Lg / Form Label: `16px`, Medium 500 or Regular 400, tracking `-0.032px` (`-0.2px` footer/legal, `-0.4px` CTA), leading `1.5`
  - Nav Link / Button Sm / Input Placeholder: `14px`, Medium 500 or Regular 400, tracking `-0.028px`, leading `1.5` (`1.1` input)
  - Rating caption: `8.54px` (8.5–11px scaled), `150+` badge: `7.995px`

### Layout, Container & Radii
- **Canvas Frame Width:** `1440px`
- **Horizontal Padding:** `60px` (`px-[60px]`) on marketing sections (inner width `1320px`), `80px` (`px-[80px]`) on Guidelines, FAQ, CTA, Footer (inner width `1280px`), `852px` centered reading column on Legal pages, `732px` centered narrative column on Case Study.
- **Section Vertical Padding:** `80px` (`py-[80px]`) on standard sections; `100px` (`py-[100px]`) on Guidelines, FAQ, CTA, Footer top; Hero `pt-[48px] pb-[80px]`.
- **Radii:** Buttons/Inputs/Tabs `8px`; Tab switch wrapper `12px`; Cards/Image blocks/FAQ items `16px`; Dark pricing wrapper / Hero photo / Story card / Blood modals `24px`; Avatars `9999px`.

---

## 2. Responsive Breakpoints (Implementation Choice)
Figma contains desktop frames (`1440px`) only. Per `responsive-web-engineer`, the following breakpoint system adapts all `1440px` compositions cleanly without horizontal overflow:
- `1440px+` (Desktop reference): exact `1440px` max-width container / full-bleed bands with `60px` / `80px` padding.
- `1024px–1279px` (Laptop / Tablet Landscape): fluid spacing, scaled display headings via CSS `clamp()`, hamburger menu below `1024px` (`lg:`) so 7 nav items + CTA never wrap or collide.
- `768px–1023px` (Tablet Portrait): 2-column grids adapt to 2 columns or 1 column, staggered portfolio `pt-[120px]` resets cleanly below `md:`, footer columns wrap cleanly.
- `360px–767px` (Mobile): single-column stacking, `px-4` / `px-6` container padding, touch-friendly `>= 44px` hit targets, responsive modals with internal scroll on short viewports, single-column Contact and Blood forms.

---

## 3. Routes & Content Gaps Flagged for Owner Decision
1. **Pricing Professional Tier (`৳15,000` vs `৳35,000`) & Marketing Tab:**
   - In Figma (`41:387` and `89:21`), the Professional card displays `৳15,000` in the price slot (`41:636`) and `৳35,000` inside the CTA button (`41:662`). And the `Marketing` tab frame (`89:21`) duplicates the Development copy rather than Marketing packages.
   - Implementation: Keep centralized `PRICING_CONFIG` constant noting the discrepancy, display `৳35,000` with a clear owner-confirmation note (`* Confirm price: ৳15,000 vs ৳35,000 in Figma`), and render a clear "Marketing pricing content pending approval" state on the Marketing tab with a Contact CTA.
2. **Client Reviews (Card 2):**
   - Figma (`91:167`) repeats `Sarah Ahmed / Founder, NovaTech` on both the first white card and the second photo card. Preserved cleanly as a single verified image-backed testimonial or clearly documented design repeat.
3. **Team Grid on `/about`:**
   - Figma (`168:130`) repeats the 3 portraits across 3 rows (8 total cards). Rendered cleanly as the 3 distinct supplied roles (`Founder`, `Co-Founder`, `Lead Developer`) per `MASTER_PROMPT.md`.
4. **Legal Pages Email / Phone & Date:**
   - Figma (`359:2909`, `359:3170`) shows `Last Updated: October 17, 2026` and blank `Email:` / `Phone:` lines. Kept exact text and flagged for owner confirmation whether to populate `Startedge@gmail.com` / `+880 164 444 4889`.
5. **ContrastAI Case Study Media (`258:661`):**
   - Figma uses 4 solid `#c5c5c5` media placeholders (`615px` + three `369px`) without uploaded screenshots. Rendered matching `#c5c5c5` styled showcase frames labeled as project preview slots pending final screenshots.
6. **OTP Digit Count (`359:3641`, `359:3719`):**
   - Figma copy states `"6-digit verification code"` while drawing 5 input squares. Implemented 6 matching `48px x 48px` OTP boxes so a 6-digit OTP works functionally.
