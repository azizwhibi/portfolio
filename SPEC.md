# Spec: Portfolio UI Redesign — "Karoui-style" Editorial Warm-Paper Theme — V1

Status: proposed (awaiting human approval)

## Objective

Restyle the existing Aziz Ouhibi portfolio (Next.js 16 App Router, Tailwind v4) so its UI/UX matches the visual language of https://karoui-elyess.vercel.app/ while keeping **Aziz's own content, data, sections, links, CV files, certificates, contact form and chatbot**.

What success looks like:
- A visitor landing on the site immediately recognizes the reference's design language: warm paper (`#f4f2ee`) by default with an ink-black dark mode (`#121210`), Inter Tight + Instrument Serif italic accents + JetBrains Mono micro-labels, giant editorial typography, pill buttons, flat cards with 1px inset "hairline" borders, 22–28px radii, restrained colour (only green status dots / brand-color skill accents).
- Every current feature still works: CV preview modal (FR + EN), project search/category filter/expand, skills, experience, CI/CD section, education + 6 certifications, contact form (Web3Forms), floating AI chatbot, reduced-motion support.

### Evidence used (from the reference site's shipped bundle)
- `/` HTML (meta, fonts, theme no-flash script), `/assets/index-CR7V7G-2.css` (design tokens + component CSS), `/assets/index-CQnkCV6z.js` (component structure + i18n copy), and a 1440×1000 hero screenshot of the live site.
- Reference structure: fixed header with pill nav + scroll-progress bar + mobile circular overlay menu; Hero (3-column: status pill + large title / arch portrait with ghost initials / description + CTAs); 5-card figures strip with count-up; Profile (section 01, lanyard ID card + facts card + quote card); Skills (02, filter pills + 8-col tile grid + sticky inspector); Projects (03, horizontal expanding gallery panels, mobile stacked accordion); Journey (04, scroll-filled timeline mixing work + education); Involvement (05, flood-fill hover rows); Contact (06, oversized headline + contact lines with copy + form + rotating back-to-top badge footer).

## Assumptions I'm making

1. **Content stays Aziz's.** No copy, images, logo, portrait, projects, or CV from Karoui Elyess are used. Only layout, tokens, typography, motion and interaction patterns are borrowed.
2. **Stack stays as-is**: Next.js 16 App Router, React 19, Tailwind CSS v4, framer-motion, lucide-react, react-icons. No new dependencies (unless approved).
3. **Single-page site**: no new routes / case-study pages (the reference has project detail routes; deferred).
4. **English only**: the reference has FR/EN switching; deferring i18n for V1.
5. **Theme**: light "paper" is the default look; dark mode is available via a nav toggle and follows OS preference on first visit (stored in `localStorage.theme`), with a no-flash inline script like the reference.
6. **Existing dark-hardcoded Tailwind classes** (`bg-blue-600`, `text-gray-400`, `bg-white/5`, `border-white/10`, etc.) will be replaced by semantic design tokens so both themes work everywhere.
7. **Chatbot presentation is restyled and its replies stream** — `/api/chat` streams Groq completions over SSE, and the client renders tokens progressively; Contact form logic is untouched.

## Tech Stack

- Next.js 16.3.6 (App Router), React 19.2.8, TypeScript 5
- Tailwind CSS v4 (`@import "tailwindcss"`, `@theme inline`)
- Fonts via `next/font/google`: **Inter Tight** (sans, 400–800), **Instrument Serif** (accent, italic 400), **JetBrains Mono** (400/500), exposed as CSS vars `--font-sans`, `--font-serif`, `--font-mono`
- framer-motion 13, lucide-react, react-icons (existing `TechIcons.tsx`)
- `/api/chat` streams Groq completions over SSE (same model config, prompt and validation); error responses remain JSON with `fallback`; Web3Forms call unchanged

## Commands

```
Dev:       npm run dev
Build:     npm run build
Start:     npm run start
Lint:      npm run lint
Typecheck: npm run typecheck
```

## Design Tokens (exact, from reference CSS)

Light (`:root`):

| Token | Value |
|---|---|
| `--paper-hex` | `#f4f2ee` |
| `--background` | `40 22% 94%` |
| `--foreground` | `0 0% 5%` |
| `--ink-2` | `0 0% 23%` |
| `--surface` | `0 0% 100%` |
| `--surface-raised` | `40 17% 90%` |
| `--border` | `40 9% 86%` |
| `--border-strong` | `40 7% 74%` |
| `--faint` | `40 5% 64%` |
| `--muted` | `40 17% 90%` |
| `--muted-foreground` | `45 4% 40%` |
| `--card` | `0 0% 100%` |
| `--line-alpha` | `rgba(13,13,13,.1)` |
| `--radius` | `1.5rem` |
| `--ease` | `cubic-bezier(.16,1,.3,1)` |
| `--gutter` | `clamp(18px, 4vw, 64px)` |
| `--content` | `1320px` |

Dark (`.dark`): `--paper-hex: #121210`, `--background: 40 8% 7%`, `--foreground: 40 20% 93%`, `--ink-2: 40 8% 78%`, `--surface: 40 6% 11%`, `--surface-raised: 40 6% 15%`, `--border: 40 5% 19%`, `--border-strong: 40 5% 30%`, `--muted: 40 6% 15%`, `--muted-foreground: 40 6% 64%`, `--faint: 40 4% 44%`, `--card: 40 6% 11%`, `--line-alpha: rgba(255,255,255,.1)`.

Typography & layout primitives (from reference):
- `.wrap`: max-width `calc(1320px + gutter*2)`, auto margins, inline gutter padding.
- `.section`: `padding-block: clamp(96px, 14vh, 160px)`.
- `.section-tag`: JetBrains Mono 11px uppercase, tracking `.18em`, muted, with a 28px rule before; numbered `01 — Label`.
- `.title-section`: weight 700, `clamp(2.5rem, 1.3rem + 5vw, 5.75rem)`, line-height 1, tracking `-.045em`, balanced.
- `.title-card`: `clamp(1.6rem, 1.1rem + 1.8vw, 2.5rem)`, line-height 1.02, tracking `-.04em`.
- `.serif-accent`: Instrument Serif italic, weight 400, muted.
- `.eyebrow`: mono 11px uppercase `.16em`; `.lead`: `clamp(1.0625rem, 1rem + .35vw, 1.25rem)`, lh 1.6, muted.
- `.card-p`: surface bg, 26px radius, `inset 0 0 0 1px var(--line-alpha)`, hover lift shadow `0 40px 80px -40px #0d0d0d47`.
- `.btn` base: pill, `0.75rem 1.25rem`, 14px/500, hover `translateY(-2px)`; `.btn-primary` ink fill with paper text (hover ink-2 + soft shadow); `.btn-secondary` 1px ink outline, inverts to ink on hover.
- `.chip`: mono 11px uppercase pill, inset hairline, translucent surface.
- `.field`: radius 1rem, bg = background, inset hairline; focus inset 1.5px foreground ring.
- `.link-underline`: animated underline scaleX from left on hover.
- Selection: ink bg / paper text. Focus-visible: 2px foreground outline, 3px offset.
- Reduced motion: disable smooth scroll, animations and transitions.

## Target → Aziz Section Mapping (IA) [APPROVED]

Project display decision (approved 2026-12-17): **restyled card grid** (not the accordion gallery). All other defaults approved: 6-item nav with Journey grouping, English-only V1, hero title "Agentic AI," + serif italic "software quality engineer.", OS-following theme preference.

Header nav pill (6 items, active section tracked by IntersectionObserver with sliding ink indicator; glass background + blur once scrolled past 40px; 2px scroll-progress bar):
`About (#about) · Skills (#skills) · Projects (#projects) · Journey (#journey) · AIOps (#aiops) · Contact (#contact)`
Right side: theme switch (neumorphic pill, label `LIGHT MODE` / `DARK MODE`), `Résumé ↓`-style primary pills → **CV FR** and **CV EN** buttons triggering the existing CV preview modal (restyled), and mobile menu button opening the circular clip-path overlay with numbered big links + CV actions. Logo mark: 40px rounded-square "AO" monogram (kept from current brand, restyled to ink/paper tokens) + name "Aziz Ouhibi". Skip-to-content link.

Page sections in order:

1. **Hero (`#home`)** — 3-column grid on `lg` (`1fr auto 1fr`), stacked on mobile (portrait first):
   - Left: status pill with green ping dot — "2026 graduate — Open to Agentic AI & software quality roles" (from real data); H1 two-line: bold sans "Agentic AI &" + Instrument Serif italic "software quality engineer."-style accent derived from Aziz's title; (keep it factual: e.g. bold "Agentic AI," / serif "software quality engineer."). 
   - Centre: arch portrait (`border-radius: 999px 999px 28px 28px`) using `/aziz.png`, soft shadow, with giant ghost initials "AZ" (left) / "IZ" (right) behind it (Instrument Tight 900, 7% foreground, letter-by-letter shine animation). Play caption button from the reference (video) is **omitted** (no video asset); keep a mono location/name caption over the portrait bottom gradient.
   - Right: description (from `portfolioData.hero.description`, trimmed presentation), primary CTA `View my projects ↗` → `#projects`, secondary `Get in touch`, mono `↓ DOWNLOAD MY CV (PDF)` link or CV buttons, GitHub/LinkedIn/Email round icon buttons.
   - Keep CV preview modal (restyled: paper surface, sheet preview, FR/EN tabs, Open PDF / Download PDF).
   - Staggered `hero-in` entrance animation.

2. **Figures strip** — 5 count-up stat cards (icon tile, value, title, mono note). Values from real data: `06` Projects, `03` Experience roles, `06` Certifications, `30%` faster incident diagnosis, `15h` saved / month.

3. **01 — Profile / About (`#about`)** — 3-column (`1fr / 320px / 1fr`) like reference:
   - Left: `01 — PROFILE` tag; H2 "Hi, I'm Aziz." with serif accent on name (line-mask reveal); focus chips (`01 Agentic AI`, `02 AIOps`, `03 Automated code validation`); lead paragraph (about.summary); buttons (`Download CV ↗` primary, GitHub/LinkedIn round social buttons); body paragraph (about.experience) with left-border quote style.
   - Centre: **Lanyard ID card** — animated strap with vertical scrolling text (`Aziz Ouhibi · Agentic AI & Software Quality Engineer ·`), metal clip, 300×452 card with pointer-driven swing (damped, disabled on reduced motion) and hover/focus flip: front = AO wordmark band, "Available" badge, photo `/aziz.png`, name, role, location, mono metadata (ID, dept, class); back = short facts (email, phone, languages, career objective). Card body forces light paper tokens even in dark mode (as in reference).
   - Right: facts card (eyebrow `FACTS`, rows: location, email with copy button, phone, languages: Arabic native / French fluent / English fluent) + quote card with large Instrument Serif quotation mark and Aziz's career objective ("I focus on turning LLM, deep learning and ML capabilities into reliable, production-ready systems.").

4. **02 — Skills (`#skills`)** — reference Skills explorer:
   - Section heading (`02 — SKILLS`, title "Tools & expertise." with serif accent, lead).
   - Filter pills (family dot + uppercase mono label + count) built from `portfolioData.skills`: All, AI & Agents, Languages, Backend & APIs, Mobile, Web, Databases, CI/CD & DevOps, Practices. Active = ink pill. Clicking dims non-matching tiles.
   - Tile grid (`ptile`, 4/6/8 columns, square-ish 1:1.08 cards): derived from all skill items (deduped), each with number `01`, symbol/abbrev/icon (reuse `TechIcons.tsx` where available, letter monogram fallback), name, family label with colored dot (family colors from reference palette: e.g. AI `#db2777`, languages `#2563eb`, backend `#059669`, mobile `#d97706`, devops `#475569`, etc.). Active tile inverts to ink/glow; hover/focus updates inspector.
   - Sticky right inspector (320px): brand-glow head with large icon tile, number + symbol pill, skill name, family chip, short auto-generated description line, and "used in" list derived from data where easy (optional), plus a small note that this is a static overview. On mobile, inspector falls below grid or shows as a compact panel.

5. **03 — Projects (`#projects`)** — restyled **card grid** (approved):
   - Heading (`03 — PROJECTS`, "Selected work." + serif accent, lead) + toolbar: search input (existing search logic) and category filter chips (existing categories, styled like `.skill-filter`, active = ink pill).
   - Responsive grid: 1 col mobile, 2 col `md`, 3 col `lg`, gap 5. Each card is a `.card-p` editorial card:
     - Top cover band (aspect 16/9, rounded 18px, `surface-raised` with family-color radial/linear wash, subtle dot grid, large Instrument Serif italic monogram, category chip top-left, date chip top-right) — no project screenshots exist, so covers are token-based typographic art.
     - Body: numbered eyebrow `01 / 06`, title (bold, tracking tight), description (muted 14px), Key Features list (first 3, muted with small dot markers), tech row showing first 3 `TechIcon`s + `Expand`/`Collapse` pill button to reveal all technologies (existing behavior), footer with GitHub / Demo links (icon + mono uppercase) or "Link coming soon" muted italic.
     - Card hover: hairline strengthens + soft lift shadow like `.card-p:hover`.
   - Empty filter result: styled card "No projects match…" + `Reset filters` button clearing search/category.

6. **04 — Journey (`#journey`)** — reference timeline (merges current Experience + Education):
   - Heading (`04 — JOURNEY`, "Experience & education." with serif accent, lead).
   - Next-step callout card at top of timeline: dashed 1.5px border, "Open to full-time opportunities" + CTA `Let's talk ↗` → `#contact` (matches reference's sticky "next" stop).
   - Timeline: left column 180px with big year (`2025`, `2026`, …) or period, right column content card; absolute spine at `left:203px` with foreground fill scaled by scroll progress; 16px dots that light up when passed (`.is-lit`); unlit stops fade to 35% opacity. Stops in reverse-chronological order: WeHackLabs (work), Tunisie Telecom (work), ArabSoft (work), ESPRIT engineering cycle, ESPRIT preparatory cycle, Lycée de Jendouba / Bac. Each stop: role/degree title (title-card), company/school + location row, period mono, 2–3 responsibility bullets or description; work stops can expand full responsibilities via `<details>` with rotating `+` caret like reference.
   - **Certifications** block after the timeline (same section, sub-eyebrow "Certifications — 06"): flood-row list styled like reference "Involvement": numbered `01`–`06` rows in a bordered list (top/bottom hairlines), hover/focus floods ink from the left (`scaleX`), arrow slides in, row contains cert name (title-card-ish), issuer · date, and links: Verify (external, if `verifyUrl`), View certificate (opens existing image/PDF in new tab). All 6 certification items rendered from `portfolioData.education.certifications`.

7. **05 — AIOps & CI/CD (`#aiops`)** — restyle current CICD section in reference's editorial split layout (sticky left heading, right content):
   - Heading (`05 — AIOPS`, "AIOps, CI/CD & automated code validation." with serif accent, lead = cicd.description).
   - Pipeline strip: `cicd.pipelineStages` rendered as pill chips connected by arrow/line with mono numbering, clickable/hover states (subtle), card-p container.
   - Highlights list (Tunisie Telecom): two-column card-p block with check icons and large stat callouts `30%` and `15h/mois` (use "15 h / month"), matching reference figure-card typography.

8. **06 — Contact (`#contact`)** — reference contact layout:
   - Section tag `06 — CONTACT`; oversized 3-line display heading (sans lines + serif italic accent), e.g. "Let's build something reliable, together." — with word/line masks reveal.
   - Two-column grid: left = lead copy + direct contact lines (`.contact-line`: icon tile, mono label, value, arrow rotating 45° on hover): Email (with `Copy` button → `Copied` state), Phone, LinkedIn, GitHub; plus location chip and "Usually replies within 24h" green reply pill (decorative only if form works). Right = contact form card-p (`.field` inputs Name, Email, Message; `.field-label` mono labels; inline error text; `Send message ↗` btn-primary; loading/success/error states preserved from existing Web3Forms logic; success panel replaces form with reset option).
   - CV quick links and socials can repeat here subtly.

9. **Footer** — border-top, wrap; left: AO mark + name + short title; middle: quick links; right: rotating circular text badge (`scroll to top` circular SVG `textPath`, spins 18s linear) with center arrow circle that rotates 45° on hover; bottom line: `© {year} Aziz Ouhibi — Built with Next.js` (mono small, muted).

10. **Chatbot (floating, streaming)** — restyle launcher as pill ink bg/paper text bottom-right and panel as `card-p` surface with mono eyebrow header, token-based chat bubbles (user = ink bubble, bot = surface-raised), input as `.field`, suggested-question chips styled like `.chip`. Replies stream from `/api/chat` over SSE (`data: {"delta"}` … `data: [DONE]`, plus `data: {"error"}` for mid-stream failures): typing dots until the first character, then an adaptive letter-by-letter typewriter reveal (base ~60 cps, accelerates with backlog so bursts finish quickly) while the header status switches Thinking → Answering; follow-up turns send prior assistant content; non-OK/empty responses show the existing fallback messages immediately; clearing chat/unmount aborts the request and animation; `prefers-reduced-motion` skips the typewriter and renders deltas directly.

### Cross-cutting component primitives (new, under `src/components/ui/`)
- `Reveal.tsx` — client wrapper adding `is-in` via IntersectionObserver with `--i` stagger delay (supports `as`, `delay`, `className`); masks variant for headings.
- `SectionHeading.tsx` — `eyebrow (numbered) + title (sans + serif-accent word) + lead`.
- `ThemeToggle.tsx` + `ThemeScript.tsx` (inline no-flash script in `layout.tsx <head>`; toggles `.dark` on `<html>`, persists `localStorage.theme`, sets `color-scheme`, adds `.theme-switching` class for 450ms transitions).
- `CountUp.tsx` — rAF count-up when visible (reduced-motion jumps to final).
- `LanyardCard.tsx` — strap + clip + flippable ID card with pointer swing.
- `SkillExplorer.tsx`, `ProjectGallery.tsx`, `JourneyTimeline.tsx`, `FloodList.tsx` — section-specific client components.
- Icons: reuse `lucide-react`, existing `Icons.tsx` (GitHub/LinkedIn), `TechIcons.tsx`.

### Files touched
- `src/app/globals.css` — replace palette/tokens + add `@theme inline` mappings + primitives and component classes; keep minimal Tailwind utilities usage in TSX.
- `src/app/layout.tsx` — fonts (Inter Tight, Instrument Serif, JetBrains Mono), metadata (keep Aziz's metadata), theme no-flash script, `lang="en"`, `suppressHydrationWarning` on `<html>`.
- `src/app/page.tsx` — section order.
- `src/components/sections/*` — rewrite all: Navigation, Hero, About, Skills, Projects, Experience, Education, CICD, Contact, Footer.
- `src/components/chatbot/Chatbot.tsx` — presentational restyle + streaming send flow (typing → progressive tokens, fallback handling, abort on clear/unmount).
- `src/lib/chat-stream.ts` — SSE reader (`readChatStream`) used by the chatbot.
- `src/lib/typewriter.ts` — adaptive rAF typewriter (`StreamingTypewriter`) revealing streamed text letter by letter.
- `src/app/api/chat/route.ts` — streams Groq `chat.completions` chunks as SSE; validation and error JSON unchanged.
- `src/components/ui/*` — new primitives above; keep/adjust `Icons.tsx`, `TechIcons.tsx`; `blur-fade.tsx`/`dot-pattern.tsx` can be removed if unused (ask first if deleting).
- `src/lib/portfolio-data.ts` — no content edits; small optional additive fields only if approved (avoid by deriving in components).

## Code Style

```tsx
// Semantic classes + tokens; Tailwind only for layout utilities
<section id="skills" className="section">
  <div className="wrap">
    <SectionHeading index="02" tag="Skills" title="Tools &" accent="expertise." lead="..." />
    <SkillExplorer />
  </div>
</section>
```

Conventions:
- No hardcoded hex/blue/gray colors in JSX; all colors via `hsl(var(--...))` or Tailwind theme tokens (`bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-card`, `text-ink-2`, etc.).
- Prefer semantic CSS classes (`.card-p`, `.btn-primary`, `.chip`, `.field`, `.section-tag`, `.title-section`, `.serif-accent`, `.rv`) for repeated patterns over long utility chains.
- Client components only where interaction/state is needed (`"use client"` at top); keep `page.tsx` server component loading markdown projects as today.
- TypeScript strict; no `any`; accessible names on icon buttons; semantic `<section>`/`<h2>` hierarchy (`h1` only in hero).
- Animations respect `prefers-reduced-motion` via CSS media query and JS checks.

## Testing Strategy

No unit test framework is configured. Verification gate:
1. `npm run typecheck` — zero errors.
2. `npm run lint` — zero errors (existing eslint config incl. jsx-a11y).
3. `npm run build` — production build succeeds.
4. Manual browser verification (`npm run dev`) at `1440×900`, `1024×768`, `390×844`, in **light** and **dark**:
   - No hydration warnings/console errors; theme persists across reload without flash.
   - Hero, figures count-up, profile flip card, skills filters/inspector, project gallery + search/filter, timeline scroll fill, certifications links, contact form validation/error state, CV modal, chatbot open/send (progressive streamed text, fallback on error/empty, clear aborts stream).
   - Keyboard-only pass: skip link, nav links, theme switch, filters, tiles, project panels, `<details>`, contact lines/copy, footer back-to-top, chatbot.
   - `prefers-reduced-motion` emulation: reveals/count-ups/swing/strap animation disabled.
5. No leftover old palette classes (`blue-600`, `gray-950`, `zinc-`, `bg-white/5`, etc.) in `src/components`.

## Boundaries

- **Always:** run typecheck + lint + build before finishing; use design tokens; preserve all content in `portfolio-data.ts` and markdown projects; keep CV modal, contact form, chatbot, and links functional; respect reduced motion and keyboard accessibility.
- **Ask first:** adding/upgrading npm dependencies; changing `portfolio-data.ts` schema/content; removing a section or feature (e.g. project search, AIOps section); adding routes/i18n; deleting unused UI files.
- **Never:** copy Karoui Elyess's copy, logo, portrait, project images or assets; commit secrets; hardcode dark-only colors; break `api/chat` validation/prompt/model or Web3Forms logic; drop the certifications/certificates links.

## Success Criteria

1. First paint shows warm paper `#f4f2ee` light UI (or OS dark with `#121210` if OS prefers dark), using Inter Tight + Instrument Serif italic accents + JetBrains Mono labels; no flash on reload.
2. The 10 mapped areas above render with the reference's signature patterns: pill nav with sliding indicator + progress bar + circular mobile overlay, 3-column hero with arch portrait and ghost initials, count-up figures strip, lanyard flip ID card, filterable skill tile grid with sticky inspector, expanding project gallery with working search/category filter, scroll-filled timeline merging work + education, flood-row certifications list, contact lines + restyled form, rotating back-to-top footer badge, restyled chatbot.
3. Dark mode fully works on every section and control (no unreadable text, no leftover dark-only styling), toggled from the nav and persisted.
4. All existing functionality passes the manual checklist; `npm run typecheck`, `npm run lint`, `npm run build` all pass.
5. Layout is responsive without horizontal overflow at 1440 / 1024 / 390 px.
6. Animated elements and scroll reveals degrade gracefully under `prefers-reduced-motion`; keyboard focus is always visible; landmark/heading structure is valid.

## Out of Scope (Deferred — V2 backlog)

- FR/EN bilingual switcher and translated copy (reference has it; site stays English).
- Project case-study detail routes with TOC, galleries and next-project navigation (reference's `/projet/:slug` pages).
- Hero intro video with timed captions and sound toggle (no video asset for Aziz; static portrait instead).
- Adding real project screenshots/media (current projects have no image assets; gradient/monogram covers used).
- EmailJS/CRM integration or new contact backend; existing Web3Forms behavior kept.
- Light/dark theme color pickers beyond the single ink/paper pair.

## Open Questions (answer or approve with defaults)

1. **Projects display:** OK to use the expanding gallery accordion on desktop + stacked accordion on mobile (with search + category chips kept above it), or do you prefer a project card grid like the current one but restyled?
2. **Nav grouping:** OK to merge Experience + Education + Certifications into the "Journey" section and keep AIOps as its own section, giving 6 nav items (About, Skills, Projects, Journey, AIOps, Contact)?
3. **Language:** Confirm English-only for V1 (no FR/EN toggle).
4. **Hero title:** OK with "Agentic AI," + serif italic "software quality engineer." as the hero headline derived from your title?
5. **Theme default:** Follow OS preference on first visit (reference behavior) with manual toggle persisted - OK, or always start light?

---

# Delta Spec V2 — Capability Map & Index

Status: **implemented & verified 2026-12-18** — includes adding the 4 requested GitHub project entries to the Projects data.

Two delta specs extend the approved V1 contract. Each is self-contained; all other V1 mappings, tokens, data, features and boundaries remain in force.

| Capability | Delta spec | Supersedes | New dependencies |
|---|---|---|---|
| **CAP-01 `projects-showcase`** — reference scroll-driven Projects section (sticky stage + scroll list, mobile stacked cards, Other-projects grid, CSS-only project art) | `SPEC-projects-showcase.md` | V1 mapping item 5 "03 — Projects" restyled card grid (2026-12-17 decision) | none |
| **CAP-02 `avatar-3d`** — original procedural Three.js avatar in the hero centre, replacing the static arch portrait | `SPEC-avatar-3d.md` | V1 mapping item 1 hero centre only (`/aziz.png` becomes loading poster + no-WebGL fallback) | `three@^0.187.0`, `@types/three@^0.187.0` (dev) |

Shared gates for both deltas: `npm run typecheck`, `npm run lint`, `npm run build` pass; light + dark themes at 1440×900 and 390×844 with no horizontal overflow; `prefers-reduced-motion` honored; keyboard focus visible; no console/hydration errors; existing CV modal, contact form, chatbot, data files and other sections untouched.

Open questions for each capability are listed at the bottom of its delta spec (proposed defaults marked there).
