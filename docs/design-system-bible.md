# Startedge Design System & Aesthetic Theory Bible

**Verified Source:** Figma file `gYK5c9EutcnptYVANkFr2B` (`Startedge-Website--Copy-`) + Local Tokens & Extracted SVGs/Assets + Synced Repo Audit (`2c8546a`).  
**Goal:** Document every exact design decision, token, measurement, optical formula, button rule, card archetype, and layout rhythm so any new page or brand-new website looks crafted by the exact same designer.

---

## 1. Design Philosophy & Visual Theory ("Why It Looks Like This Designer")

1. **Three-Surface Polarity Cadence (Alternating Rhythm):**
   Instead of decorating sections with heavy drop shadows or colored borders, the designer separates every consecutive horizontal band by stepping cleanly across three distinct flat planes:
   - **`#ffffff` (Clean Gallery White):** Primary focal entry (Hero, Services Showcase, Story/About Intro, Blood Preview, FAQ, Legal Body, 404 Wrapper).
   - **`#fafafa` (Soft Warm-Neutral Canvas):** Breathable secondary stage for high-reading-density or asymmetric showcase bands (Agency/Blood Stats, Portfolio Grid, Client Reviews, Legal Banner, Contact Card, Blood Hero & Guidelines, Modals, 404 Card).
   - **`#171717` (Charcoal Obsidian Dark Focus):** High-authority conversion & proof anchors (`Why Choose Startedge`, `Pricing Plans`, `Our Values`, `Simple Process`, CTA Overlay, Footer).
   - *Rule for cloning:* Never stack two identical surface colors directly on top of each other unless separated by a distinct boxed container (`bg-[#fafafa]` card sitting on `#ffffff`) or hairline divider (`border-[#f2f2f2]`).

2. **Restrained Single-Hue Brand Economy (`#ff672c` Solar Tangerine):**
   - Orange is **never** used as a loud full-section background.
   - It acts strictly as an **optical laser pointer**: 16px section eyebrows (`Our Services`, `Pricing Plans`, `FAQ`), active state pills (`Development`, `All`), emphasized inline keywords (`We're a digital-first agency`, `"I Need Blood"`), key impact metrics (`+42%`), 48px line icons inside light cards on dark bands, and primary CTA fills (`#ff672c` with `#fb5f22` stroke).

3. **Dark Bands Hold Bright White Cards (`High-Contrast Island Pattern`):**
   - Across `Why Choose Startedge` (`41:226`), `Our Values` (`166:723`), and `Simple Process` (`352:1332`), sections with `#171717` backgrounds hold **pure `#ffffff` rounded-[16px] cards** with `#f2f2f2` borders, `#ff672c` 48px icons pinned top-left, and `#121212` / `#45474d` text pinned bottom-left (`justify-between`).
   - Only `Pricing Plans` (`41:387`) reverses one card (`Basic`) to `#1a1a1a` next to the `#ffffff` `Professional` card inside a `#1a1a1a` `rounded-[24px]` outer container—visually pushing eyes toward the higher-tier white card.

4. **Ultra-Tight Display Tracking Paired with Breathing Body Copy:**
   - Every headline above `24px` tightens tracking aggressively (`-1.5%` to `-2.5%` negative letter-spacing) with `1.1` line-height so headings read like tight editorial headlines, while `14px–16px` body text opens up to `1.5` line-height and near-zero tracking (`-0.02em` / `-0.032px`).

---

## 2. Color System & Contrast Tokens

| Role | Figma Hex | Tailwind / Code Token | Contrast & Exact Usage Rule |
|---|---|---|---|
| **Brand Primary** | `#ff672c` | `--color-brand` | Primary button fill, active tab/filter fill, eyebrow labels, highlighted statement lead phrases, case study metrics, modal subheadings, icon strokes. |
| **Brand Stroke** | `#fb5f22` | `--color-brand-border` | `1px solid` border on hero/large primary CTAs and outline secondary buttons in Figma. |
| **Brand Hover** | `#f2581d` | `--color-brand-hover` | Code hover darken state for `#ff672c` primary fills. |
| **Hero Secondary (User Override)** | `#FF6A00` | `orange-outline` | User-specified Hero `"View our work"` outline/text & hover fill (`#FF6A00` border + text, fills solid `#FF6A00` + white text on hover). |
| **Primary Light Canvas** | `#ffffff` | `--color-bg-white` | Primary page canvas, Navbar, FAQ, light Pricing card, cards inside `#fafafa` sections, white cards inside `#171717` grids. |
| **Secondary Subtle Canvas** | `#fafafa` | `--color-bg-subtle` | Alternating light gray canvas, active open FAQ item, Story card, Contact form panel, Legal header, Blood modal surface, 404 card. |
| **Dark Surface** | `#171717` | `--color-bg-dark` | Dark bands (`Why Choose`, `Pricing`, `Values`, `Process`, CTA base, Footer). |
| **Elevated Dark Surface** | `#1a1a1a` | `--color-bg-dark-card` | Outer Pricing wrapper (`rounded-[24px]`) and `Basic` dark Pricing card (`rounded-[16px]`). |
| **Primary Ink (Dark)** | `#121212` | `--color-ink-primary` | Display headings on light surfaces, wordmark (`Navbar`), metric values, FAQ questions, form labels. |
| **Secondary Ink (Body)** | `#45474d` | `--color-ink-secondary` | Standard body paragraphs, nav items at rest, closed FAQ text, divider line in dark Pricing card (`0.5px`). |
| **Muted Statement Ink** | `#5e626d` | `--color-ink-statement` | Secondary non-orange phrase in `40px` Positioning/Impact statements and form helper metadata. |
| **Placeholder Ink** | `#a4a4a4` | `--color-ink-placeholder` | Form input and placeholder select text. |
| **Primary Ink (On Dark)** | `#ffffff` | `--color-ink-on-dark` | Headings on `#171717`, white buttons, photo overlay headings. |
| **Muted Ink (On Dark)** | `#e0e0e0` | `--color-ink-on-dark-muted` | Dark section subtitles, dark Pricing subtitle, light Pricing divider (`0.5px #e0e0e0`). |
| **Card Image Body Ink** | `#e8e8e8` | `--color-ink-on-card-image` | Photo card descriptions (Home Services bento & Photo Testimonial card). |
| **Footer Muted Ink** | `#aeaeae` | `--color-ink-footer-muted` | Footer mission copy and navigation column links. |
| **Hairline Structural Border** | `#e7ebed` | `--color-border-nav` | `0.5px` Navbar bottom border and `0.5px` stat column vertical dividers. |
| **Card & Input Border** | `#f2f2f2` | `--color-border-subtle` | `1px` border on white cards, expanded FAQ item, inputs, tab container wrapper, Blood Guidelines dividers. |
| **Case Study Placeholder** | `#c5c5c5` | `--color-placeholder-media` | Figma media slot fill (`258:661`) before project imagery is supplied. |

### Overlay & Gradient System
| Layer | Exact Figma Definition | Purpose |
|---|---|---|
| **Service Bento Scrim** | `linear-gradient(180deg, rgba(0,0,0,0) 41.35%, rgba(0,0,0,0.35) 66.63%, rgba(0,0,0,0.70) 91.71%)` | Protects bottom-pinned `#ffffff` titles + `#e8e8e8` copy over bright photos. |
| **About Hero Scrim** | `linear-gradient(to left, #00000000, #000000b3)` (`to-l` from transparent right to 70% black left) | Ensures white left-aligned H1/CTAs pop over horizontal photo. |
| **CTA Banner Scrim** | Solid `rgba(23, 23, 23, 0.70)` (`#171717b3`) | Full-bleed dark tint over `/images/cta-bg.png`. |
| **Blood Preview Card Tint** | Solid `rgba(0, 0, 0, 0.20)` (`#00000033`) | Softening veil on ribbon photo inside Home Blood Preview card. |
| **Review Photo Card Scrim** | Solid `rgba(0, 0, 0, 0.40)` (`#00000066`) | Legibility layer for Sarah Ahmed's photo testimonial card. |
| **Hero / Reviews Edge Fade** | `linear-gradient(to left, transparent, #ffffff 82%)` / `from-[#fafafa00] to-[#fafafa]` | Smooth horizontal entry/exit masking on logo/testimonial strips (`158px–259px` Hero; `317px` Reviews). |
| **Footer Watermark Fill** | `linear-gradient(to bottom, #ffffff 16.827%, #171717)` (`bg-clip-text text-transparent`) | Architectural `Startedge` wordmark emerging from dark footer base. |

---

## 3. Typography System & Optical Geometry

### Font Families
1. **Brand Wordmark:** `Plus Jakarta Sans` (`SemiBold 600`) — geometric clarity with open counters, used exclusively for the `Startedge` brand text (`20.653px` Navbar, `24.095px` Footer, `267.462px` Footer Giant Wordmark).
2. **Display Scale:** `Inter Display` (`Regular 400`, `Medium 500`, `SemiBold 600` via local `.woff2`) — optically designed for large sizes (`20px–200px`), always rendered at **`Medium 500`** in headings and stat numerals.
3. **UI & Body Scale:** `Inter` (`Regular 400`, `Medium 500`, `Medium Italic 500`, `SemiBold 600`).

### Exact Figma Type Ramp (1440px Desktop Reference)
| Role | Font & Weight | Size | Line Height | Letter Spacing | Tracking Ratio |
|---|---|---|---|---|---|
| **Hero 404 Numeral** | `Inter Display` 500 | `200px` | `1.1` | `-5px` | `-2.5%` |
| **Page / Hero H1** | `Inter Display` 500 | `64px` | `1.1` | `-1.6px` | `-2.5%` |
| **Hero Stat Numeral** | `Inter Display` 500 | `56px` | `1.1` | `-1.4px` | `-2.5%` |
| **Section H2 / Modal Title** | `Inter Display` 500 | `48px` | `1.1` | `-1.2px` | `-2.5%` |
| **Positioning Statement** | `Inter Display` 500 | `40px` | `1.1` | `-1px` | `-2.5%` |
| **Sub-heading / Story / Price** | `Inter Display` 500 | `32px` | `1.1` | `-0.32px` (or `-0.8px` price) | `-1%` to `-2.5%` |
| **Card Title / Legal H2 / Modal H3** | `Inter Display` 500 | `24px` | `1.1` | `-0.24px` | `-1%` |
| **FAQ Question / Plan Name / Contact Value** | `Inter Display` 500 | `20px` | `1.1` | `-0.2px` / `-0.5px` / `-0.04px` | `-1%` to `-2.5%` |
| **Footer Column Header** | `Inter Display` 500 | `18px` | `28px` | `-0.2px` | `-1.1%` |
| **Hero / Blood Trust Body / Form Label** | `Inter` 400 / 500 | `16px` | `1.5` | `-0.032px` (`-0.2px` legal) | `-0.2%` |
| **Navbar Link / Sm CTA / Placeholder** | `Inter` 500 / 400 | `14px` | `1.5` (`1.1` input) | `-0.028px` | `-0.2%` |
| **Rating Micro-caption** | `Inter` 600 / 500 | `8.54px` / `12px` | `1.3` | `-0.017px` | `-0.2%` |

> **Optical Formula:** Display headings use `line-height: 1.1` and `-2.5%` tracking (`fontSize * -0.025`). Card headings use `-1%` tracking (`-0.24px` at `24px`). Body paragraphs use `line-height: 1.5` and `-0.2%` tracking (`-0.032px` at `16px`).

---

## 4. Button, Input & Control Matrix

### Figma Exact Buttons vs. User-Directed Production Buttons (`2c8546a`)
| Context | Figma Rest Style | Current Repo (`2c8546a`) Rule (`Buttons.tsx`) | Padding / Height / Radius |
|---|---|---|---|
| **Primary Solid CTA** | `bg-[#ff672c] border-[#fb5f22] text-white` (`px-[24px] py-[12px]` Hero/CTA; `px-[16px] py-[12px]` Header/Section) | Same rest + `hover:bg-[#f2581d]`; `min-h-[45px]` (`48px` in Home Services/Portfolio header) | `rounded-[8px]`, `min-h-[45px]`–`48px` |
| **Hero Secondary ("View our work")** | `bg-white border-[#fb5f22] text-[#ff672c]` | `orange-outline`: `bg-white border-[#FF6A00] text-[#FF6A00]`, hover fills `#FF6A00` with `#ffffff` text | `px-[24px] py-[10/12px]`, `rounded-[8px]` |
| **Secondary on Light Bg (`Services` / `404`)** | `bg-white border-[#fb5f22] text-[#ff672c]` | `outline`: `bg-[#f2f2f2] border-[#f2f2f2] text-[#121212]`, hover text `#ff672c` (bg static) | `rounded-[8px]`, `min-h-[45px]` |
| **Secondary on Dark / Photo (`About` Hero / `CTA`)** | `bg-white text-[#ff672c]` (+ `drop-shadow` on CTA) | `white-solid`: `bg-white border-white text-[#121212]`, hover text `#ff672c` | `rounded-[8px]`, `min-h-[45px]` |
| **Pricing Basic CTA** | `bg-white border-white text-[#121212]` | `white-orange`: `bg-white border-white text-[#ff672c]`, hover `bg-[#fff3eb]` text `#f2581d` | `w-full`, `min-h-[45px]` |
| **Blood Secondary ("Become a donor")** | Home: `bg-white text-[#ff672c]` · Page Hero: `border-[#fb5f22] text-[#ff672c]` · Card: primary `#ff672c` | `donor-outline`: `bg-white border-[#ff672c] text-[#ff672c]`, hover fills `#ff672c` with `#121212` text | `rounded-[8px]`, `min-h-[45px]` |
| **Tabs / Filters** | Wrapper: `bg-white border-[#f2f2f2] p-[4px] rounded-[12px] gap-[8px]`; Active: `bg-[#ff672c] text-white rounded-[8px]` | Matching tabs & filters, `min-h-[45px]` | `rounded-[12px]` container / `8px` pills |
| **Form Inputs** | Contact: `bg-[#fafafa]` · Modals: `bg-white`, `border-[#f2f2f2]`, `rounded-[8px]`, `px-[8px] py-[12px]` (~`46px` tall); Textarea `h-[146px]` | Unified `h-[46px] bg-white border-[#f2f2f2]`, textarea `min-h-[132px]` | `rounded-[8px]` |
| **OTP Input Boxes** | Copy states `6-digit`; Figma drew 5x `48x48px` `bg-white border-[#f2f2f2] rounded-[8px]` | 6x `44/48px x 48px` accessible inputs with paste/arrow support | `rounded-[8px]`, `gap-[16px]` |

---

## 5. Layout Grid, Spacing Scale & Section Cadence

- **Desktop Canvas:** `1440px`
  - `.container-page` (`px-[60px]` at `>=1280px` → `1320px` content width): Navbar, Hero, Positioning Stats, Services, Portfolio, Why Choose, Pricing, Reviews, Story, Blood Preview, About Sections, Contact.
  - `.container-band` (`px-[80px]` at `>=1280px` → `1280px` content width): Community Guidelines, FAQ, CTA Banner, Footer.
  - **Narrow Editorial Widths:** ContrastAI narrative column `max-w-[732px]`; Legal reading column `max-w-[852px]`; Modal width `642px–660px` (`p-[32px]`, `rounded-[24px]`).
- **Standard Vertical Section Rhythm:**
  - Header `py-[48px]` top / `pb-[80px]` bottom on Heroes; Navbar fixed `h-[68px]`.
  - Standard section `py-[80px]` (`Why Choose`, `Services`, `Portfolio`, `Pricing`, `Reviews`, `About`).
  - Breathing section `py-[100px]` (`Guidelines`, `FAQ`, `CTA`, `Footer` top; `pb-[40px]` Footer bottom).
- **Spacing Progression:** Strict `4px / 8px` harmonic sequence (`4, 8, 12, 16, 20, 24, 32, 40, 48, 60, 80, 100px`), with `120px` asymmetric stagger on alternating Portfolio grid columns (`41:119`).
- **Corner Radius Hierarchy:**
  - `8px` → Interactive controls (Buttons, Inputs, Pills, Tab states)
  - `12px` → Grouped pill containers (`Pricing` toggle wrapper, `Portfolio` filter group)
  - `16px` → Content cards, image containers, FAQ items, Guidelines box, Mosaic tiles
  - `24px` → Hero feature photo (`hero-team.png`), Story wrapper, Dark Pricing wrapper (`766px`), Blood Preview container (`1311x555`), Contact Form container, Modals
  - `999px` → Client avatars & testimonial avatars

---

## 6. Signature Patterns for Creating New Pages / Cloned Sites

To design a new page or new site that is indistinguishable from Startedge's designer:
1. **Header Formula for Every New Page (`Hero` / Sub-page Top):** `eyebrow` (`16px` Medium `#ff672c`) → `16px` gap → `h1` (`64px` `Inter Display` 500, `-1.6px` tracking, max 2–3 lines) → `20px` gap → `subtitle` (`16px` Medium `#45474d`, `max-w-[545px–628px]`) → `32px–48px` gap → CTA row (`gap-[16px]`).
2. **Grid Card Formula (`3-col`, `2-col`, `4-col`):** `16px` (`grid` dense) or `24px` (`portfolio` / `stories`) gap, `rounded-[16px]`, `p-[24px]`, `1px solid #f2f2f2`, strict separation between top icon/image and bottom heading (`24px` `-0.24px`) + body (`16px` `#45474d`, max 2–3 concise lines).
3. **Always Anchor Bottom With:** Alternating `#ffffff` FAQ (left title `max-w-[345px]`, right `738px` accordion stack, first open in `#fafafa`) → Dark `#171717` CTA overlay (`529px` tall) → `#171717` Footer with massive `from-white to-[#171717]` gradient wordmark.
