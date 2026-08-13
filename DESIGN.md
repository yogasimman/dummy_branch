# DESIGN.md — Continuum Home Care

Concept build for a single-provider home-nursing/elder-care marketing site. Source brief:
`gericare-concept.md`. Build log: `.awwwards-seed-log.md` (records the Step 0–3 decisions and
the mid-build palette override below).

## Surface mode

**Persuade.** Marketing/conversion site for a trust-sensitive healthcare service.

## Archetype & style

Healthcare & Nonprofit → single-provider home-nursing. **Editorial** design style: asymmetric
grids, literary-serif headline + clean sans body, photography-as-content register.

## Palette

**Note:** the palette below is a **user-directed mid-build override, corrected twice.** The
original Step 3 palette (warm cream/ochre) and the first blue/green attempt (which
accidentally blended into one teal-leaning hue) are both preserved in `.awwwards-seed-log.md`
for record. What ships keeps blue and green as two genuinely separate, legible hues.

All text/background pairs below were checked against WCAG AA (4.5:1 body, 3:1 large text)
during the Step 7 audit. Two tokens were darkened after the initial pass failed AA — see the
inline notes; the values in this table are final.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#F6F5F1` | Base surface — neutral warm-white paper, not green- or blue-tinted |
| `--bg-panel` | `#ECE9E1` | Secondary section surface |
| `--bg-panel-2` | `#E1DCD0` | Tertiary panel / hero image placeholder gradient |
| `--text` | `#1C1F22` | Body/heading text — neutral ink, not hue-tinted. 15.2:1 on `--bg`. |
| `--text-muted` | `#4B5157` | Secondary text. 7.4:1 on `--bg`. |
| `--text-faint` | `#5B6167` | Tertiary text, numerals. **Darkened from `#82898F` (3.25:1, failed AA for small text) to 5.75:1 on `--bg` / 5.17:1 on `--bg-panel`.** |
| `--accent` | `#1B3A6B` | Primary CTA / interactive — a real deep navy blue, not blue-green |
| `--accent-hover` | `#14294F` | Accent hover state |
| `--accent-contrast` | `#F7F9FC` | Text on accent. 10.7:1 on `--accent`. |
| `--accent-green` | `#1F5C3E` | Secondary accent — a real pine/forest green, distinct hue family from the navy |
| `--accent-green-hover` | `#17462F` | Secondary accent hover state |
| `--tier-attendant` | `#7D5F37` | Functional tier colour — muted warm amber, a third distinct hue. **Darkened from `#9C7A4A` (3.76:1 with white tag text, failed AA) to 5.59:1.** |
| `--tier-nurse` | `#1F5C3E` | Functional tier colour — the pine green. 7.5:1 with white tag text. |
| `--tier-critical` | `#1C2226` | Functional tier colour — near-black neutral ink, most serious tier. 15.2:1 with white tag text. |
| `--bg-inverse` | `#12181D` | Contrast-flip surface (CTA finale, footer) — deep neutral ink |
| `--text-inverse` | `#F2F1EC` | Text on inverse surface. 15.8:1 on `--bg-inverse`. |
| `--text-inverse-muted` | `#A8ACAE` | Secondary text on inverse surface. 7.8:1 on `--bg-inverse`. |

60-30-10: `--bg`/`--bg-panel` family (60), `--text` + inverse surfaces (30), `--accent` navy
(10, with `--accent-green` reserved for the nurse tier and confirmation-style moments so it
reads as a deliberate second accent rather than noise). The three tier colours are used
**only** on tier badges/tags — never decoratively — per the concept file's own tier structure
(§4): amber (attendant), green (nurse), near-black ink (critical) — no two tiers share a hue
family, and none duplicate the primary navy accent.

Guardrails respected: no saturated red/aggressive yellow, no dark-mode-default (the site is
light throughout; `--bg-inverse` is a deliberate contrast-flip section, not a dark theme), AA
contrast maintained (neutral ink text on pale neutral panels, near-white on the ink inverse
surface).

## Type

- **Display / headings:** Fraunces (400–700, incl. italic) — warm humanist serif.
- **Body / UI:** Jost (400–600) — clean geometric sans.
- Fluid scale (Major Third-ish, `clamp()`-based): `--text-hero` 2.75rem→6.5rem, `--text-display-2`
  2.1rem→3.75rem, `--text-h2` 1.75rem→2.6rem, `--text-h3` 1.35rem→1.75rem, `--text-lead`
  1.1rem→1.35rem, plus `.text-eyebrow` (0.8125rem, tracked, uppercase).
- Body measure capped at 55ch (`.measure-healthcare`) — Healthcare guardrail.

## Photography

All photography sourced from Unsplash under the Unsplash License (free, commercial-use, no
attribution required), via `images.unsplash.com` (the free-license CDN path) — never
`plus.unsplash.com` (Unsplash+ paid tier). Every image was opened and visually inspected before
use (see `lib/media.ts` for the full sourcing/attribution-bookkeeping comment) — none were
selected on URL-resolves-200 alone.

**Treatment:** one consistent CSS filter across every photo on the site (`.care-photo` in
`globals.css`): `grayscale(18%) contrast(1.05) brightness(0.99) saturate(0.92)` — a gentle,
warm-neutral grade so mixed source photography reads as one set, with a touch of extra contrast
to hold up against the site's flat colour panels. Not a duotone/colour-wash treatment — kept to
a healthcare-credible register, not a stylised one. Delivered via `next/image` (`components/CareImage.tsx`)
with per-placement `sizes`, lazy-loading by default, and `priority` only on each page's
above-the-fold hero/banner image.

| Placement | Image | Depicts |
|---|---|---|
| Homepage hero | `photo-1762955911431-4c44c7c3f408` | Caregiver helping an elderly couple at a kitchen table |
| Attendant tier (cards, badges, service pages) | `photo-1773227055624-07b515ba87c5` | Caregiver holding hands with an elderly woman at home |
| Nurse tier | `photo-1666887360680-9dc27a1d2753` | Nurse in scrubs and gloves taking an elderly man's blood pressure at home |
| Critical/ICU tier | `photo-1741707039536-113e200f9e0d` | Healthcare professional in surgical cap and gown |
| About page | `photo-1627752885954-e6956866dcbf` | Close-up of an elderly person's hands on a walking cane |
| How it works | `photo-1620862242704-93e77e90a83e` | Woman on the phone in natural window light at home |
| Testimonials header | `photo-1446161543652-83eaa65fddab` | Smiling elderly woman, portrait (black and white) |

Full source URLs and alt text: `lib/media.ts`. Photo IDs are kept for traceability back to
`https://unsplash.com/photos/<id>` if any image needs replacing with real client photography.

**Honesty framing:** the About and Testimonials pages carry an explicit caption
("Illustrative photography — not a photo of our own staff/contact/clients" /
"not a photo of any patient or family quoted below") since those two pages carry the site's
highest trust burden — nowhere on the site is a stock photo captioned or implied to be a real
named staff member, patient, or family, per concept file §7/§9.

## Icons

**`lucide-react`** — one icon library site-wide, replacing the previous mix of raw inline SVG
(mobile menu toggle), Unicode glyphs (⚠, →, ←, ✓, −/+), and no icon at all (contact methods,
FAQ accordion, tier badges). Every icon is `stroke-based`, `currentColor`-driven via inherited
text colour, and sized/weighted contextually (15–20px, 1.8–2px stroke) rather than a single
fixed size everywhere.

| Location | Icon(s) |
|---|---|
| Header mobile menu toggle | `Menu` / `X` |
| Header mobile "Call now" | `Phone` |
| `PlaceholderNotice` | `TriangleAlert` |
| `TierBadge` (attendant / nurse / critical) | `HeartHandshake` / `Stethoscope` / `Activity` |
| FAQ accordion | `Plus`, rotated 45° to read as a close affordance when open (no second icon swapped in — avoids an icon cross-fade for a two-state toggle) |
| "Read more" links (homepage, services listing) | `ArrowRight` |
| Service detail back link / included-list checks | `ArrowLeft` / `Check` |
| Contact page call/WhatsApp tiles, service area | `Phone` / `MessageCircle` / `ArrowRight` / `MapPin` |
| Contact form submit / confirmation | `Send` / `CircleCheck` |
| Footer contact list | `Phone` / `MessageCircle` / `Mail` |
| Mobile sticky CTA | `Phone` / `MessageCircle` |
| CTA finale call button | `Phone` |
| About page "what we don't claim" list | `Check` |

`ReachabilityBadge`'s status dot is a deliberate exception — it predates this pass and is
reasoned against `slop-hotlist.md` #22 (never pulsing) in its own code comment; adding a Lucide
icon next to an already-small badge would add noise without adding information, so it was left
as-is rather than icon-ified for its own sake.

## Spacing & radii

- Section rhythm: `.section-heading-space` = `clamp(48px, 8vw, 100px)` vertical padding.
- Container widths: `.container-wide` 1400px, `.container-main` 1120px, `.container-prose` 680px.
- `--radius-card`: 14px (cards stay under the 12–16px ceiling — `interface-craft.md` #2).
- `--radius-tag`: 999px (pills/badges only).
- Buttons: 10px radius, 44px minimum height (touch target floor).

## Motion

`MOTION_INTENSITY` dial: 3/10. `ease-out`/`ease-in-out` cubic-béziers only, no bounce, no
parallax, no cursor gimmicks.

Three deliberate motion signatures (not sampled):
1. **Scroll-paced vertical reveal** for the 4-step care journey (`/how-it-works`, homepage
   preview) — steps fade/translateY(24px) in sequence via `Reveal` + IntersectionObserver.
2. **Static (never-pulsing) time-of-day reachability badge** in the header — computed once
   client-side from `Date`, settles into a fixed state, never a live ticking clock.
3. **Tier-filter cross-fade** on `/services` — opacity/translate transition on tier chips,
   full list stays in the DOM so it degrades gracefully without JS.

Reduced-motion: `Reveal` never enters the pending (hidden) state when
`prefers-reduced-motion: reduce` is set; `SmoothScrollProvider` sets Lenis `duration: 0` and
disables smooth wheel; `globals.css` has an explicit `@media (prefers-reduced-motion: reduce)`
fallback for the `.reveal` CSS class as a second line of defence.

## Component inventory

| Component | Path | Role |
|---|---|---|
| `Header` | `components/Header.tsx` | Sticky nav, reachability badge, primary CTA, mobile menu |
| `Footer` | `components/Footer.tsx` | Contrast-flip footer, placeholder contact channels, registration notice |
| `MobileStickyCta` | `components/MobileStickyCta.tsx` | Persistent bottom call/WhatsApp bar — non-negotiable #14 (thumb reach) |
| `ReachabilityBadge` | `components/ReachabilityBadge.tsx` | Static time-of-day reachability signature |
| `Reveal` | `components/Reveal.tsx` | Scroll-reveal wrapper, content visible at rest (non-negotiable #1) |
| `SmoothScrollProvider` | `components/SmoothScrollProvider.tsx` | Lenis + GSAP ScrollTrigger sync, reduced-motion aware |
| `TierBadge` | `components/TierBadge.tsx` | Functional tier-colour tag |
| `CtaFinale` | `components/CtaFinale.tsx` | Reused end-of-page contrast-flip CTA panel |
| `PlaceholderNotice` | `components/PlaceholderNotice.tsx` | Explicit placeholder-data flag (registration, contact, medical lead) |
| `ServicesClient` | `app/services/ServicesClient.tsx` | Tier-filter cross-fade grid |
| `FaqAccordion` | `app/faq/FaqAccordion.tsx` | Grid-rows accordion, keyboard-accessible |
| `ContactForm` | `app/contact/ContactForm.tsx` | 3-field first-ask form (mailto fallback, no backend) |
| `CareImage` | `components/CareImage.tsx` | `next/image` wrapper applying the site's one consistent photography filter and Unsplash crop/quality params |

## Routes

- `/` — Home
- `/services` — Services listing (tier-filter cross-fade)
- `/services/[slug]` — Service detail template (12 real services via `generateStaticParams`)
- `/how-it-works` — 4-step care journey
- `/about` — About & trust (accountable contact, registration, honest tier descriptions)
- `/testimonials` — Clearly-marked placeholder testimonials
- `/faq` — FAQ grounded in concept file §3/§9
- `/contact` — Request Care (primary conversion page; call/WhatsApp + 3-field form)

## Known gaps / corners cut

- **Palette changed twice mid-build on user direction**, away from the originally-planned
  Step 3 palette. The site is visually correct and consistent as of the final version (verified
  in-browser: navy accent, pine-green nurse tier, amber attendant tier, and near-black critical
  tier all read as distinct hues; no leftover hex values from either earlier palette remain in
  any component or the stylesheet). This is disclosed because a palette that changed direction
  twice is a legitimate flag for anyone reviewing build history, even though the end state is
  clean.
- **Repeated eyebrow-label section-intro pattern.** `.text-eyebrow` (tracked uppercase label)
  is used as a recurring section-opener across most pages (services, about, testimonials, FAQ,
  contact, how-it-works). The homepage hero instance of this pattern was removed as a direct
  slop-hotlist fix (#4), but the device still recurs at the section level elsewhere. It is not
  the flagged *hero* pattern, but it is a repeated structural habit that a harsher pass would
  flatten in 2–3 more places (accepted as an R2 residual, not re-run to convergence given scope).
- **Photography is stock, not the business's own.** Real, licensed Unsplash photography now
  covers every page (see Photography section above) — this replaces the earlier build's
  placeholder panel. It is illustrative, not the business's actual staff/patients, and the About
  and Testimonials pages say so explicitly. Real client photography, when the business has it,
  should replace these.
- **Photography subjects skew Western, not Indian/Chennai-local**, with one exception (the
  critical-tier image). This is a real limitation of the available stock search results within
  the time spent sourcing, not a deliberate choice — flagged honestly rather than glossed over.
  A production build for an Indian home-care provider should prioritise sourcing (or
  commissioning) imagery that matches the actual service area.
- **Contact form has no backend.** Submission composes a `mailto:` to the placeholder care
  address — an honest functional fallback, not a fake success state, but not a real lead
  pipeline.
- **Testimonials are 3 clearly-labelled placeholders**, per concept file §7 — intentional, not
  a gap, but noted since a jury pass would dock Content/Business Value for the absence of real
  social proof regardless of the honesty framing.
- **Registration number, phone/WhatsApp/email, and named medical lead are all flagged
  placeholders** (`PlaceholderNotice` component) per concept file §7/§9 — by design, not an
  oversight.
