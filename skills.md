---
name: bytesencrypt-website-design-system
description: Complete UI/UX, styling, color palette, typography, spacing, layout, routing, animation, and engineering specification for the BytesEncrypt website, restyled to the "Sierra" helpdesk design language (flat SaaS, blue + midnight navy, highlighted-word headings, tinted split sections).
---

# BytesEncrypt Website Design System & Architecture (`skills.md`)

Use this specification whenever maintaining, extending, or building new sections and routes for the **BytesEncrypt** web application (`Next.js 16.4.6` App Router, `React 19.3.0`, `Tailwind CSS 4.3.3`, plain `.js` components).

**Design direction (v2):** The visual language follows the Sierra reference site: a clean, flat SaaS look. White canvas, a single bright blue accent, one deep-navy contrast band plus footer, pale-blue tinted panels, regular/medium-weight Inter headings with a **highlighted keyword chip**, subtle dotted-grid decorations, and small rounded (not pill) buttons. Reference is used for *style and layout patterns only*. Never copy its copy, people, metrics, logos, or testimonials (see Section 8).

---

## 1. Tech Stack & Runtime Guardrails

- **Framework:** Next.js `16.4.6` (App Router, Turbopack, JavaScript `.js` files — no TypeScript syntax)
- **Next.js Config (`next.config.mjs`):** `cacheComponents: true` and `partialPrefetching: true`
  - **Rule:** Never call `useSearchParams()` inside un-suspensed client pages during prerendering, and never call `new Date()` during initial render.
  - **Pattern used (`src/components/ContactSection.js`):** Read URL query parameters (`?service=...&email=...`) inside `useEffect` via `window.location.search` (with fallback parsing on `window.location.hash` after `?`).
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss";` + `@theme inline` in `src/app/globals.css`)
- **Smooth Scrolling:** `lenis` (`^1.3.29`) synced with `gsap` (`^3.15.1`) `ScrollTrigger` via `src/components/SmoothScroll.js` (`lerp: 0.085`, `smoothWheel: true`, `anchors: true`, respects `prefers-reduced-motion`).
- **Icons:** `@hugeicons/react` (`HugeiconsIcon`) paired exclusively with `@hugeicons/core-free-icons`. Use **thin outline** icons (stroke ~1.5) in blue, matching the reference's line-icon style.

---

## 2. Typography System

Single-family system loaded in `src/app/layout.js` via `next/font/google` and mapped in `src/app/globals.css`:

| Role | Font Family | CSS Variable | Tailwind Class | Weights Loaded | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Everything (headings, UI, body)** | `Inter` | `--font-inter` | `font-sans` (default body) | `400`, `500`, `600` | Headings, paragraphs, labels, inputs, nav, buttons, stat numerals |
| **Code only** | `JetBrains Mono` | `--font-jetbrains-mono` | `font-mono` | `400`, `500` | Code snippets / terminal card in the hero only |

> **Removed in v2:** `Plus Jakarta Sans` and the `.font-display` class. Headings are no longer extra-bold; they use Inter at `font-medium` for the editorial SaaS feel.

### Type Scale & Tracking Conventions

- **Hero `h1`:** `text-4xl sm:text-5xl lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.15]` (three stacked lines, highlighted word on line 2)
- **Route Page `h1`:** `text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.15]`
- **Section `h2`:** `text-2xl sm:text-3xl lg:text-[34px] font-medium tracking-[-0.015em] leading-[1.25]`
- **Card `h3`:** `text-base sm:text-lg font-semibold`
- **Stat numerals:** `text-xl sm:text-2xl font-medium` (blue `#1F6FE5` in stat tiles, navy in testimonial result rows)
- **Body Copy:** `text-sm sm:text-[15px] leading-relaxed` (`text-[#4A5A78]` on light, `text-slate-200` on navy)
- **Eyebrow Label (every section):** `text-xs sm:text-[13px] font-medium text-[#1F6FE5]` — sentence case, no uppercase, no italics, placed directly above the `h2` (e.g. "Tailored solutions for every sector"-style lead-ins).
- **Button text:** `text-xs sm:text-[13px] font-medium` (sentence case; no uppercase tracking)

### Signature Pattern: Highlighted Keyword Chip

One key word or phrase per heading is rendered in blue on a soft tinted chip:

```html
<h2 class="font-medium text-[#0B2559]">
  Meet your
  <span class="inline-block rounded-md bg-[#EEF4FE] px-2 text-[#1F6FE5]">AI helpdesk</span>
  companion
</h2>
```

- Light surfaces: text `#1F6FE5` on `bg-[#EEF4FE]`
- Navy surfaces: text `#3B82F6` on `bg-white/[0.07]` (slightly lighter navy chip)
- Radius `rounded-md`, horizontal padding `px-2`, keep to **one chip per heading**.
- Hero may add a hand-drawn curly arrow (inline SVG, navy stroke `1.5px`) from the subtitle toward the email CTA.

---

## 3. Color Palette

Crisp white canvas, one bright blue accent, pale-blue tinted panels, and a single deep midnight-navy contrast band reused for the footer. Hex values are sampled from the reference and should be treated as the canonical tokens.

### Brand & Surface Tokens

| Token Name | Hex / Value | Usage |
| :--- | :--- | :--- |
| **Canvas White** | `#FFFFFF` | Primary background (`--background`), navbar, hero, inner cards on tinted panels |
| **Pale Blue Tint** | `#F5F8FD` | Full-bleed bands (testimonials, integrations) and the outer frame of split-section visuals |
| **Chip / Input Tint** | `#EEF4FE` | Highlighted keyword chips, hero email input fill, icon-box backgrounds on light |
| **Ink Navy (Text)** | `#0B2559` | `--foreground`, headings, nav text, input text |
| **Muted Slate Body** | `#4A5A78` | Paragraphs, descriptions, captions on light surfaces |
| **Brand Blue** | `#1F6FE5` | Utility bar background, primary buttons, eyebrow labels, active nav, check icons, chart lines, stat numbers, chat "reply" bubbles |
| **Blue Hover** | `#1A5FCB` | Primary button hover |
| **Bright Blue (on navy)** | `#3B82F6` | Chip text & line icons on the navy band |
| **Midnight Navy** | `#001F54` | Dark feature band, `Footer`, `ContactSection`, dark secondary button |
| **Navy Raised Surface** | `#0E2F6B` | Icon tiles and newsletter input on navy |
| **Navy Divider** | `rgba(255,255,255,0.10)` | Footer / navy-section hairlines |
| **Hairline (light)** | `#E6ECF5` | Navbar bottom border, card dividers |
| **Dot-Grid Decoration** | `#DCE7FA` (on light), `#1B3F85` (on navy) | Decorative 6×6 / 8×8 dotted grids in section corners |
| **Success / Check** | `#1F6FE5` | Trust-row and feature-list check-circles (no green) |

> **Removed in v2:** cobalt gradients (`#1261FF → #0038C8`), orange rings/charts (`#FF8A3D` family), confetti accents (amber/rose/cyan), emerald/purple icon tints, hero pastel blur blobs. The system is now single-accent blue; do not reintroduce multi-color accents.

---

## 4. Layout, Containers, Margins & Spacing

### Global Container Standard
Every section centers content inside:
```text
max-w-6xl mx-auto px-4 sm:px-6 lg:px-8
```
Exceptions:
- Full-bleed bands (navy band, tinted bands, footer) are edge-to-edge with the **same inner container** for their content.
- Hero image may bleed past the container on the right and clip at the viewport edge.

### Chrome Heights & Anchor Offsets
- **Utility bar:** `h-9` (`36px`), `bg-[#1F6FE5]`, white `text-xs`; left = social icons, right = "Live chat" and "Email us" links (`mailto:contact@bytesencrypt.com`). Hidden below `sm` or collapsed to email only.
- **Navbar:** `h-16 sm:h-[68px]`, white, `border-b border-[#E6ECF5]`, sticky `top-0 z-50` (utility bar scrolls away; navbar stays).
- **Anchor offset:** `scroll-mt-20` on all `<section>` targets (`scroll-mt-28` on `#service.id` article anchors on route pages).

### Section Vertical Spacing
- `Hero`: `pt-12 sm:pt-16 pb-0` (photo/visual sits on the section bottom edge)
- `NavyFeatureBand`: `py-16 sm:py-20`
- `SplitSection` (text + visual): `py-14 sm:py-20`
- `TestimonialsBand` (see §8 for allowed content): `py-14 sm:py-16`
- `IntegrationsBand` / tech-stack band: `py-14 sm:py-16`
- `FinalCTA` (centered): `py-16 sm:py-20`
- `ContactSection` (navy): `py-16 sm:py-20`
- `Footer`: `pt-12 pb-6`
- `ServiceCategoryPage` hero: `pt-10 sm:pt-14 pb-12 sm:pb-16`; offerings: `py-14 sm:py-20`

### Grid Gaps & Internal Padding
- **Split sections:** `grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`; alternate which side holds the visual (text-left/visual-right, then visual-left/text-right).
- **Navy feature icon grid:** `grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10`, icon tile `h-12 w-12 rounded-lg bg-[#0E2F6B]`, title `mt-4 font-semibold text-white`, description `mt-2 text-sm text-slate-300`.
- **3-up cards:** `grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6`, card padding `p-6`.
- **Integration / tool tiles:** staggered **2 – 3 – 2** arrangement of white rounded tiles (`gap-4`, tile ≈ `h-20 w-28`).
- **Two-column feature checklist:** `grid-cols-2 gap-x-8 gap-y-2`, blue check icon + `text-sm font-medium text-[#0B2559]`.

---

## 5. Radii, Borders & Elevation

The style is **flat**. Elevation comes from tinted backgrounds, not heavy shadows.

- **Buttons (primary, secondary, nav CTA):** `rounded-md` (`6px`), `px-4 py-2.5`, no pill shapes.
- **Inputs:** `rounded-md`, fill `#EEF4FE`, no border, `px-4 py-3`; on navy: fill `#0E2F6B` with white text.
- **Cards:** `rounded-lg` (`8px`), white, `border border-[#E6ECF5]` *or* borderless when placed on a tinted panel.
- **Split-visual frame:** outer `rounded-lg bg-[#F5F8FD] p-6 sm:p-8` containing an inner `rounded-lg bg-white p-5`.
- **Avatars / social squares:** circular avatars (`rounded-full`); footer social icons in `h-10 w-10 rounded-lg bg-[#0E2F6B]`.
- **Shadows:** use at most one soft shadow, only for the hero's floating card:
  `shadow-[0_12px_32px_-8px_rgba(11,37,89,0.18)]`. Everything else: no shadow.
- **Dividers:** `border-[#E6ECF5]` on light, `border-white/10` on navy.

---

## 6. Components Catalog

| Component | Spec |
| :--- | :--- |
| **Primary button** | `bg-[#1F6FE5] text-white rounded-md px-4 py-2.5 text-[13px] font-medium hover:bg-[#1A5FCB]`; optional trailing arrow icon (`→`) for "learn more" style actions |
| **Light button (on navy)** | `bg-white text-[#1F6FE5] rounded-md` with trailing arrow |
| **Dark button (on light)** | `bg-[#001F54] text-white rounded-md` (paired beside a primary button in the final CTA) |
| **Email capture row** | Input (`#EEF4FE`, `rounded-md`) + primary button side by side, `max-w-md`; submits to `/?email=...#contact` |
| **Trust row** | 3 inline items under the CTA: blue outline check-circle + `text-xs text-[#6B7A96]` (use only true claims, e.g. "Free consultation", "No obligation", "Direct engineer access") |
| **Floating quote/insight card** | White `rounded-lg` card overlapping the hero visual's right edge, may clip at viewport edge; italic bold attribution line. Use for a *real* BytesEncrypt statement, not a fabricated testimonial |
| **Navy feature tile** | See §4 icon grid |
| **Chat / terminal mockup** | Inside split-frame; message bubbles `rounded-lg bg-[#EEF4FE]` (incoming) and `bg-[#1F6FE5] text-white` (outgoing), small circular avatars, name label `text-xs font-medium` above each bubble. Reuse for illustrating a security-advisory or support exchange |
| **Line-chart card** | White card titled in `text-sm font-medium`, light grid lines `#EEF2F8`, blue `#1F6FE5` line with white-ringed circular points, month labels `text-xs text-[#6B7A96]`. Only plot clearly-labeled illustrative data |
| **Stat tiles** | Pair of `bg-[#EEF4FE] rounded-lg p-4` tiles: tiny label + big blue number (factual counts only) |
| **Result row (card footer)** | Hairline divider, then `text-xl font-medium` figure + `text-xs` caption |
| **Dot-grid decoration** | Absolutely positioned 6×6 or 8×8 dot matrix (`gap-3`, 3px dots), placed at the top-left of the hero, behind the navy band corners, and near the tinted band edges; `aria-hidden` |
| **Scroll-to-top** | `h-9 w-9` circular outline button (`border border-[#1F6FE5]`), chevron-up icon, bottom-right of the footer |

---

## 7. Navigation, Routes & Page Structure

### Routes
- `/` — `src/app/page.js` -> `BytesEncryptSite.js`
- `/services/cyber-security` — `src/app/services/cyber-security/page.js` (`pillarId="cybersecurity"`, 11 services + `CYBER_GROUPS` filter tabs)
- `/services/software-development` — `src/app/services/software-development/page.js` (`pillarId="development"`, 6 services)
- `/services/training` — `src/app/services/training/page.js` (`pillarId="training"`, 5 programs)

### Navbar (`src/components/Navbar.js`)
- Layout: logo left, **links centered**, single primary CTA right (same three-zone layout as the reference).
- Desktop links: `Home`, `About Us`, **`Services ▾`** (opens a `w-[650px]` white 3-card dialog on hover with `140ms` close-intent buffer + click/Escape/outside-pointer handling), `Approach`, `Contact`. Link style: `text-sm font-medium text-[#0B2559]`, active/hover `text-[#1F6FE5]`.
- CTA: `Get a Quote` as a **rounded-md primary button** (no longer circular).
- Mobile drawer (`< lg`): GSAP `xPercent: 100 -> 0` drawer (`w-[min(86vw,350px)] bg-white`) with direct links to all 3 `/services/*` routes.
- Above the navbar sits the blue **utility bar** (see §4).

### Homepage Section Order (`src/components/BytesEncryptSite.js`)

Sierra-pattern section → BytesEncrypt content mapping:

1. `UtilityBar` — blue strip: social icons left, "Live chat"/"Email us" right
2. `Navbar` — white, centered links, "Get a Quote" button
3. `Hero` — left-aligned `h1` with highlighted keyword chip (e.g. "Secure your **digital future**"), muted subtitle, curly arrow → email capture row + trust row; right side: visual (code/terminal card or relevant imagery) with a floating real-statement card; dot-grid at top-left
4. `NavyFeatureBand` — midnight-navy band: eyebrow + highlighted `h2` + short copy + white "See all services →" button on the left; **2×2 icon-tile grid** on the right summarizing the four service areas (Cyber Security, Software Development, Training, and the fourth existing division) with `/services/*` links
5. `SplitSection A` — text left / tinted-frame visual right: **Approach** (Risk Management + Developer & Business-Centric) with a chat- or terminal-style mock inside the frame
6. `SplitSection B` — visual left / text right: **About / capabilities** with a clearly-labeled illustrative line chart or progress card and "Learn more →" button
7. `StatsBand` — tinted band; pale tiles with blue numerals for the factual counts (`11`, `06`, `05`, `01`)
8. `CapabilityChecklist` — split section with 2-column blue-check list of real capabilities, beside a stat-tile card
9. `ToolsBand` — `#F5F8FD` band with 2–3–2 staggered white tiles of technologies actually used (no client logos)
10. `FinalCTA` — centered: eyebrow, `h2` with highlight chip ("Ready to get started? Request a **free consultation** now."), paragraph, **primary + dark navy** button pair
11. `ContactSection` — midnight navy block, `#0E2F6B` inputs, primary send button, `mailto:contact@bytesencrypt.com` workflow
12. `Footer` — `#001F54`: newsletter row (label left, input + button right, hairline below) → brand column (logo, tagline, 3 social squares) + 4 link columns (Services, Resources, Company, Social) → hairline → copyright left, Terms/Privacy right, scroll-to-top circle

> The old `SpotlightCarousel` (testimonial/scenario carousel) is retired in v2. If a scenarios or case-style section is needed, use the 3-up card pattern on a `#F5F8FD` band and follow §8.

---

## 8. Content & Accuracy Constraints

- **Source of Truth:** All 22 offerings, stories, taglines, highlights, and group labels reside in `src/data/services.js` (`PILLARS`, `CYBER_GROUPS`, `SERVICES`, `SERVICE_PATHWAYS`, `CONTRAST_INDUSTRIES`).
- **No Fabricated Proof:** Do **not** invent fake client logos, customer testimonials, named people, avatars of customers, awards, certifications, ticket counts, "+40%" style outcomes, or fake bug/project counts. The reference site's testimonial cards, agent stats, and integration brands are **layout references only**. Fill those slots with verified domain capabilities, factual service counts (`11`, `06`, `05`, `01`), technologies BytesEncrypt actually uses, or clearly-labeled illustrative examples.
- **Illustrative visuals:** Any chart, chat mock, or stat card that is not real data must be visibly labeled "Illustrative" (small `text-[11px] text-[#6B7A96]` caption).
- **Contact Endpoint:** `contact@bytesencrypt.com`

---

## 9. Migration Checklist (v1 → v2)

1. `layout.js`: drop `Plus Jakarta Sans`; load `Inter` (400/500/600) and `JetBrains Mono` (400/500).
2. `globals.css`: replace tokens with §3 values; remove `.font-display`, cobalt gradients, orange accents, and hero blur blobs; add a `.keyword-chip` utility and a `.dot-grid` utility.
3. Headings: swap `font-extrabold` for `font-medium`; update tracking per §2.
4. Buttons/inputs: change `rounded-full` capsules to `rounded-md`; convert uppercase tracked CTA text to sentence case.
5. Add `UtilityBar`; restructure `Navbar` to centered links + rounded CTA.
6. Rebuild homepage in the §7 order; retire `SpotlightCarousel`; recolor `ContactSection` and `Footer` to `#001F54` / `#0E2F6B`.
7. Update `ServiceCategoryPage` hero from `#F4F8FF → white` gradient to flat white with a dot-grid and a highlighted-keyword `h1`; cards to `rounded-lg` flat style.
8. Audit all copy against §8 before shipping.