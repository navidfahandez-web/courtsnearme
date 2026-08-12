# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/courtsnearme/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** CourtsNearMe
**Category:** Multi-sport club directory / marketplace
**Design Direction:** Hybrid — elegant editorial structure (neutral ink/paper base, generous whitespace,
confident type) with sporty accents (a distinct color per sport, used for badges/tags/icons only, never
as a competing primary). Curated by hand from ui-ux-pro-max search results — the raw auto-generated
"Sports Team/Club" red/gold palette was rejected as too single-team/aggressive for a global,
trust-driven directory across three different sports.

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| Ink (primary) | `#14161A` | `--color-ink` | Headings, nav, primary buttons, body text |
| Ink Soft | `#3F4147` | `--color-ink-soft` | Secondary text |
| Paper (background) | `#FAF9F6` | `--color-paper` | Page background |
| Paper Alt | `#F1EFE9` | `--color-paper-alt` | Section bands, subtle contrast |
| Card | `#FFFFFF` | `--color-card` | Card surfaces |
| Muted | `#6B7280` | `--color-muted` | Tertiary text, meta info |
| Border | `#E4E1D8` | `--color-border` | Hairlines, dividers |
| Ring/Focus | `#14161A` | `--color-ring` | Focus outlines |
| Destructive | `#DC2626` | `--color-destructive` | Errors only |

**Sport accents** (badges, sport tabs/icons, card sport-stripe — never large fills):

| Sport | Hex | CSS Variable |
|-------|-----|--------------|
| Tennis | `#4D7C0F` | `--color-tennis` |
| Padel | `#1D4ED8` | `--color-padel` |
| Basketball | `#C2410C` | `--color-basketball` |
| Pickleball | `#7E22CE` | `--color-pickleball` |

**Utility accents:**

| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| Rating star | `#F59E0B` | `--color-star` | Star icons only — universal rating convention |
| WhatsApp | `#25D366` | `--color-whatsapp` | WhatsApp CTA only — recognizable brand affordance |

**Color Notes:** Ink/paper editorial base keeps the site feeling like a trustworthy global directory
(not a single-team fan site). Sport colors exist only to let users instantly tell tennis/padel/basketball
apart at a glance (tab underline, badge, card corner) — they never become a page's dominant color.

### Typography

- **Heading Font:** Outfit (geometric, confident, distinctive at large sizes — reads athletic without being condensed/aggressive)
- **Body Font:** Inter (clean, highly legible for dense listing data — addresses, ratings, filters)
- **Mood:** editorial, confident, global, legible, modern

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
```

**Tailwind config:**
```js
fontFamily: { heading: ['Outfit', 'sans-serif'], sans: ['Inter', 'sans-serif'] }
```

### Icons

Outline style (Lucide-equivalent), inlined as raw SVG — no icon font/JS dependency (no build step available).
Never use emoji as icons. Key set: map-pin, star, star-half, phone, message-circle (whatsapp), instagram,
facebook, globe, search, sliders-horizontal (filter), x, menu, chevron-down, chevron-left/right, calendar,
users, check-circle, image.

### Spacing Variables

*Density: 5/10 — Standard*

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` | Tight gaps |
| `--space-sm` | `8px` | Icon gaps, inline spacing |
| `--space-md` | `16px` | Standard padding |
| `--space-lg` | `24px` | Section padding |
| `--space-xl` | `32px` | Large gaps |
| `--space-2xl` | `48px` | Section margins |
| `--space-3xl` | `80px` | Hero / section vertical rhythm |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(20,22,26,0.05)` | Subtle lift |
| `--shadow-md` | `0 6px 16px rgba(20,22,26,0.08)` | Cards |
| `--shadow-lg` | `0 16px 32px rgba(20,22,26,0.12)` | Hover state, dropdowns |
| `--shadow-xl` | `0 24px 48px rgba(20,22,26,0.16)` | Modals, featured hero cards |

---

## Component Specs

### Buttons

```css
.btn-primary {
  background: var(--color-ink);
  color: #FFFFFF;
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
.btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }

.btn-secondary {
  background: transparent;
  color: var(--color-ink);
  border: 1.5px solid var(--color-border);
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
.btn-secondary:hover { border-color: var(--color-ink); }

.btn-whatsapp {
  background: var(--color-whatsapp);
  color: #FFFFFF;
  border-radius: 10px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
.btn-whatsapp:hover { opacity: 0.9; transform: translateY(-1px); }
```

### Cards

```css
.card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow-md);
  transition: all 220ms ease;
  cursor: pointer;
}
.card:hover { box-shadow: var(--shadow-lg); transform: translateY(-3px); }
```

Sport badge on cards: small pill, `background: color-mix(sport-color 12%, white)`, `color: sport-color`,
`border: 1px solid color-mix(sport-color 25%, white)`. Never a full-color fill card.

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1.5px solid var(--color-border);
  border-radius: 10px;
  font-size: 16px;
  background: #FFFFFF;
  transition: border-color 200ms ease;
}
.input:focus { border-color: var(--color-ink); outline: none; box-shadow: 0 0 0 3px rgba(20,22,26,0.08); }
```

---

## Style Guidelines

**Style:** Editorial directory — soft shadows, generous whitespace, large photography, restrained
color (ink/paper neutral + sparing sport accents). Light mode only for v1 (dark mode not required).

### Page Pattern (Marketplace/Directory)

- **Conversion Strategy:** Sport picker + search is the primary CTA. Minimize friction to reach the
  filtered directory. City chips as popular-search shortcuts.
- **CTA Placement:** Hero sport-picker/search + navbar "Explore clubs" + "List your club" (secondary, for club owners)
- **Section Order (Home):** 1. Hero (sport picker + search), 2. How it works, 3. Featured clubs,
  4. Browse by city, 5. List-your-club CTA, 6. Footer
- **Section Order (Directory):** Sticky filter bar (sport tabs, city/country, search, sort) → results grid → empty state
- **Section Order (Club detail):** Photo gallery → name/sport/rating header → quick-contact bar
  (WhatsApp/Instagram/call) → description/amenities → upcoming events → location → back to directory

---

## Motion

Standard tier — scroll-reveal on cards/sections (fade + 12px translateY, staggered ~60ms), no parallax
(adds complexity without payoff on a data-dense directory site). Respect `prefers-reduced-motion`.

```js
// Card grid stagger-in on scroll (IntersectionObserver, no GSAP dependency needed)
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      e.target.style.transitionDelay = `${(i % 8) * 40}ms`;
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
```

- ✅ Keep transitions 150-300ms, ease-out
- ❌ Don't animate width/height (layout thrash) — animate opacity/transform only
- ❌ No parallax on this build — data density matters more than scroll spectacle

---

## Anti-Patterns (Do NOT Use)

- ❌ Emojis as icons — use inline SVG (outline style)
- ❌ Missing `cursor:pointer` on clickable elements
- ❌ Layout-shifting hovers (animate transform/opacity, not width/height)
- ❌ Low contrast text — maintain 4.5:1 minimum
- ❌ Instant state changes — always transition 150-300ms
- ❌ Invisible focus states
- ❌ Full-color sport fills dominating a page (sport color is an accent, not a theme)
- ❌ Fabricated data presented as fact — real fields show real (researched) values; unknown fields show
  an honest "Contact club for details" rather than a made-up number

---

## Pre-Delivery Checklist

- [ ] No emojis used as icons (inline SVG instead)
- [ ] Consistent outline icon set throughout
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Text contrast 4.5:1 minimum (verify ink-soft/muted on paper backgrounds)
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind sticky nav/filter bar
- [ ] No horizontal scroll on mobile
- [ ] WhatsApp links use correct `wa.me/<E.164 no +>` format with prefilled text
- [ ] Every club card and detail page sport badge uses the correct accent color
