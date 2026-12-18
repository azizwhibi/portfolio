# Spec Delta: Projects Section — Reference Showcase Recreation

Status: **implemented & verified 2026-12-18** (approved 2026-12-18). Supersedes (on approval): the card-grid decision in `SPEC.md` — "Target → Aziz Section Mapping" item **5. 03 — Projects** and the 2026-12-17 note "restyled card grid (not the accordion gallery)". Everything else in `SPEC.md` stays in force.

## Objective

Replace the current card-grid Projects section with a faithful recreation of the **live** Projects section of https://karoui-elyess.vercel.app/, populated exclusively with Aziz Ouhibi's own project data and visuals.

Reverse-engineering of the shipped reference bundle showed the section is no longer the old horizontal accordion (`gpanel` rules in the CSS are dead leftovers). It is a **scroll-driven showcase**:

- desktop: sticky visual stage on the left + tall scroll-synced project list on the right;
- mobile/tablet: stacked full-detail showcase cards;
- below: an optional "Other projects" grid of dark-headed cards.

Success looks like: a visitor scrolling through `#projects` gets the same reading rhythm, sticky stage, progress/counter, frame crossfade, dimmed/active list items, mobile cards, and other-project cards as the reference — with Aziz's projects, tech stacks, GitHub links, light/dark themes and existing page untouched.

## Current Behavior

- `src/components/sections/Projects.tsx` is a client component receiving `initialProjects` from `loadProjects()` (`src/lib/markdown-loader.ts`, 6 markdown files in `src/projects desc/`). It renders:
  - `SectionHeading` (`03 — Projects`, title "Selected", serif accent "work.", lead "A selection of my recent work spanning mobile development, backend services, CI/CD, and AI-powered automation.");
  - search input, category filter chips, result count;
  - responsive 1/2/3-column grid of `.card-p.project-card` cards with a token-based typographic cover band, key-features list, tech chips with an expand/collapse toggle, GitHub/Demo links or "Link coming soon", and an empty-filter state.
- Styles: `src/app/globals.css` block **"Projects (03) — restyled card grid"** (`.projects-toolbar` … `.project-grid`).
- `page.tsx` loads projects on the server and passes the same array to `Skills` (used for "used in" chips) and `Projects`.
- Data available per markdown project: `id`, `title` (long H1, e.g. "Karhebti Android - Vehicle Maintenance Management App"), `description` (first paragraph, ≤500 chars), `technologies[]`, `category` (Mobile / Backend / DevOps / Security / Backend and Mobile), `date` (mostly undefined), `github?`, `featured` (currently `true` for all 6), `content`, `keyFeatures[]`. No images or videos exist for projects.

## Reverse-Engineered Reference Blueprint (evidence)

Evidence: live `https://karoui-elyess.vercel.app/` bundle `assets/index-CqnkCV6z.js` (Projects component `_w`, desktop showcase `Mw`, mobile cards `Dw`, visual `gh`, actions `hh`, chip list `ec`, project data `Xl`) and `assets/index-CR7V7G-2.css` (`.showcase*`, `.case-fan*`, `.other-*`, `.chip-ink`, `.btn-demo`, reduced-motion rules).

### 1. Section shell

- `<section id="projets" class="section">` → `.wrap` → numbered `SectionHeading` (index `03`, tag "Selected work", title "Things I've" + serif italic "built.", lead) → desktop showcase (`hidden lg:block`) / mobile cards (`lg:hidden`) → optional "Other projects" block (`mt-24`).
- Project data shape per item: `id`, `title`, `tagline`, `description`, `year`, `categories[]`, `stack[]`, `featured: boolean`, optional `caseStudy`, `video`, `github`. Featured items render in the showcase; non-featured render as other cards; sorting is by a fixed order array.

### 2. Desktop showcase (≥1024px)

- Grid `.showcase`: `grid-template-columns: minmax(0,1.05fr) minmax(0,.95fr); gap: clamp(40px,5vw,80px)`.
- Left column `.showcase-stage-wrap` → `.showcase-stage` (**sticky**):
  - `position: sticky; top: 110px; display:flex; flex-direction:column; height: calc(100svh - 150px); max-height:760px; min-height:520px; padding:22px; border-radius:30px;`
  - background: `radial-gradient(circle at 1px 1px, hsl(var(--foreground)/.08) 1px, transparent 1.5px) 0 0 / 22px 22px, hsl(var(--card))`; `box-shadow: inset 0 0 0 1px var(--line-alpha), 0 50px 100px -70px #0d0d0d80`.
- Stage meta row `.showcase-meta`: `grid-template-columns: auto minmax(0,1fr) minmax(0,auto); gap:16px; padding:0 4px 16px;`
  - counter `01 / N` (mono 11px uppercase, foreground tabular; re-keyed so it plays a 0.6s slide-up `showcase-count` animation on change);
  - progress track 2px hairline border color, fill `width: (active+1)/total * 100%`, `transition: width .8s var(--ease)`;
  - current project title 13px semibold truncated, max-width 220px, same re-keyed animation.
- Frames `.showcase-frames` (flex:1, relative): absolutely stacked `.showcase-frame`s.
  - active `.is-active`: `opacity:1; transform:none; filter:none; pointer-events:auto;`
  - upcoming: `opacity:0; transform: translateY(40px) scale(.96); filter: blur(6px); pointer-events:none;`
  - past `.is-past`: `transform: translateY(-40px) scale(.96);`
  - transitions: `opacity .7s var(--ease), transform .9s var(--ease), filter .7s var(--ease)`; non-active frames carry `aria-hidden="true"`.
- Frame visual `.showcase-visual` (centered, height 100%):
  - **fan**: `.case-fan` max-width 520px, aspect-ratio 1/1.05, radial blurred halo behind; three `.case-fan-card` phone cards (46–48% width, 9/16, radius 26px, hairline + big shadow) at left 2% / 27% / right 2%, rotations −9° / 0° / +9°, vertical offsets 7% / 0% / 7%, `fan-float 7s ease-in-out infinite` with −2.3s / −4.6s staggered delays; on `.case-fan:hover` outer cards widen to ±13°.
  - **screen**: `.showcase-screen` 16/10, radius 22px, `surface-raised` background, hairline + shadow, image cover; active frame scales the media `1.06` over 6s linear.
  - optional floating play pill (black glass, title + subtitle) — only for projects with demo videos.
- Right column `.showcase-list` (`<ol>`): items `.showcase-item`
  - `display:flex; flex-direction:column; justify-content:center; min-height:78svh; padding:40px 0; border-bottom:1px solid hsl(var(--border));` last item no border;
  - inactive: `opacity:.28; transform: translateX(14px);`; active `.is-active`: `opacity:1; transform:none;`
  - transitions `opacity .6s var(--ease), transform .8s var(--ease)`.
  - Item content (top to bottom):
    1. eyebrow row: index `01` (foreground tabular) + year (muted) + on the first item only a `.chip-ink` "Featured" pill;
    2. `<h3>` title: `font-size: clamp(2rem, 1.2rem + 2.2vw, 3.1rem); font-weight:700; line-height:.98; letter-spacing:-.045em; margin-top:20px`;
    3. serif italic tagline: `clamp(1.1rem, 1rem + .4vw, 1.35rem)`, muted, margin-top 8px;
    4. description 15px, line-height relaxed, `--ink-2`, margin-top 24px;
    5. stack chips (`.chip`, flex wrap, gap 6px), margin-top 24px;
    6. actions row (flex wrap, gap 10px), margin-top 32px: case-study primary pill, optional glowing `.btn-demo` video pill, GitHub `.btn-secondary` with GitHub icon + label + external arrow.
- Active synchronization: one `IntersectionObserver` per `.showcase-item` with `rootMargin: "-45% 0px -45% 0px"`; when an item intersects the middle 10% band, its `data-index` becomes the active index. Cleanup disconnects the observer.

### 3. Mobile showcase (<1024px)

- `.showcase-mobile`: grid, gap 16px, of `.showcase-card` articles:
  - `overflow:hidden; border-radius:26px; background:hsl(var(--card)); box-shadow: inset 0 0 0 1px var(--line-alpha)`;
  - visual on top (`.showcase-visual` height auto, padding 16px 16px 0; fan variant padding 12px 8px 0; fan becomes full width with auto height);
  - body padding 24px: eyebrow (index, year, "Featured" chip on first), title 26px bold tight, tagline serif italic 17px muted, description 14.5px relaxed `--ink-2`, stack chips, actions row.
- Each card is a complete standalone summary; no sticky region, no observer.

### 4. Other projects (non-featured items)

- Wrapper `margin-top: 96px`; shown only if at least one non-featured project exists.
- Header row: eyebrow `Other projects · NN` (count padded to 2 digits) + `flex:1` 1px hairline (`bg-border`), margin-bottom 24px.
- Grid: `display:grid; gap:20px;` 1 col mobile, 2 cols at ≥768px; 3 cols at ≥1024px **only when the count is divisible by 3**.
- `.other-card`: flex column, `border-radius:24px; background:hsl(var(--card)); box-shadow: inset 0 0 0 1px var(--line-alpha), 0 1px 2px #0d0d0d0a; overflow:hidden;` hover `translate: 0 -6px; box-shadow: inset 0 0 0 1px var(--line-alpha), 0 34px 60px -34px #0d0d0d80;` transition ~0.5s `var(--ease)`.
- `.other-head`: 124px tall, padding 20px 22px, aligned bottom, white text, **always dark**: `radial-gradient(80% 120% at 100% 0%, rgba(255,255,255,.1), transparent 60%), linear-gradient(150deg,#1c1c1e,#0d0d0d)`; pseudo-element radial-dot grid (14px) masked `linear-gradient(90deg,#000,transparent 70%)`;
  - glass icon tile `.other-icon` 48px, radius 15px, `#ffffff1a` + inset white hairlines; on card hover `rotate(-6deg) scale(1.06)`;
  - `.other-year` pill top-left (mono 10.5px, white 75%, white/18% inset hairline);
  - `.other-num` bottom-right: 72px weight 700, line-height .8, tracking −.06em, transparent fill with 1px `rgba(255,255,255,.28)` text-stroke, stroke → 60% on card hover.
- Body: `padding: 20px 24px 24px; flex:1; display:flex; flex-direction:column;` title 19px bold tight, serif italic tagline 15px muted, description 14px `line-clamp-3` `--ink-2`, stack chips (`margin: 20px 0`), optional GitHub footer link `.other-link` (top hairline, 13px semibold, 28px circular arrow that fills foreground and rotates 45° on hover / card hover).

### 5. Motion, theme, accessibility (reference)

- All colors come from existing semantic CSS variables; only `.other-head` is intentionally dark in both themes.
- `@media (prefers-reduced-motion: reduce)`: `.showcase-frame`, `.showcase-item` transitions/transforms/filter removed; fan float, demo glow/shine and play-ring animations removed.
- Frame visuals are decorative; inactive frames are `aria-hidden`. Stack chips are `<ul>` with `aria-label`. External links use `target="_blank" rel="noopener noreferrer"`.

## New Behavior (proposed for Aziz)

### Content & data mapping (Aziz only)

- Keep `loadProjects()` as the single data source; all six markdown projects are rendered. No reference copy, titles, images, screenshots or videos are used.
- Add a small presentation map (new `src/lib/project-showcase.ts`, keyed by `Project.id`) with factual, Aziz-specific metadata. **Default assumption — 4 featured in the showcase + 2 in "Other projects"** (mirrors the reference's two-tier rhythm; all values editable at approval):

| Project id | Display title | Tagline (serif italic) | Year | Group | Visual variant |
|---|---|---|---|---|---|
| `karhebti-android` | Karhebti Android | Vehicle maintenance, documents & garages — native Android | 2025–2026 | featured | fan |
| `karhebti-backend` | Karhebti Backend | NestJS platform API — auth, vehicles, garages & marketplace | 2025–2026 | featured | screen |
| `tunisie_telecom` | CI/CD AI Anomaly Detection | AIOps observability & anomaly detection for CI/CD pipelines | 2026 | featured | screen |
| `arabsoft` | Arabsoft RN AI Assistant | React Native + Spring Boot company knowledge chatbot | 2025 | featured | fan |
| `karhebti-ios` | Karhebti iOS | Vehicle maintenance tracking — native SwiftUI | 2025–2026 | other | — |
| `vet_contract` | Vet Contract | Permissioned Ethereum contract for veterinary health records | 2026 | other | — |

- Fallback for any project missing from the map: `title` from markdown, `tagline` = category, `year` = parsed `date` or `"—"`, category color from existing `CATEGORY_COLORS`, group from `project.featured`, visual `screen`.
- Tones reuse the existing category colors (Mobile `#d97706`, Backend `#059669`, DevOps `#0f766e`, Security `#7c3aed`, Backend and Mobile `#2563eb`).
- No edits to markdown files, `portfolio-data.ts`, or `markdown-loader.ts` in V1.

### Visuals (no project media exists)

- Build a CSS-only `ProjectArt` renderer used inside `.showcase-visual` (both desktop frames and mobile cards):
  - **fan** variant: three tilted CSS "cards" (no external images) using the project tone, dot grid, large serif monogram/glyph, mini stack labels and subtle UI skeleton lines; same geometry, float animation, hover spread and halo as the reference fan.
  - **screen** variant: single 16/10 poster card (radius 22px, `surface-raised` + tone wash, dot grid, large serif glyph, project title/facts, tech tags) with the reference's hairline/shadow and 6s active scale.
- Optional future-proofing only: if a project later gains `image`/3-image data, the component can swap to an image without layout change (not implemented or required now).
- Copy for the section heading stays Aziz's current copy: `03 — Projects`, title "Selected" + serif accent "work.", existing lead (no reference wording).

### Section composition & interactions

- `<section id="projects" className="section">` (keep `#projects` anchor used by the nav) → `.wrap` → existing `SectionHeading`.
- Desktop (≥1024px) and mobile (<1024px) render the two showcase layouts exactly as described in the reference blueprint above, with active index driven by the `-45% 0px -45% 0px` IntersectionObserver; counter, progress bar and current title update from the active index; frames animate `is-active` / `is-past`.
- Cards/items show: index, year, "Featured" chip on the first featured item, display title, tagline, description, `.chip` stack (first 6 technologies), and a GitHub `btn-secondary` action (`View repository` + GitHub icon + external arrow) when `project.github` exists; otherwise the existing muted italic "Link coming soon". No case-study, demo-video or video-modal buttons (Aziz has none).
- Remove the search toolbar, category filter chips, result count, key-features list, per-card tech expand/collapse toggle and empty state — none exist in the reference section. (Confirm in Q2.)
- "Other projects" block renders only when non-featured projects exist, using the reference structure/styles; head icon is a lucide icon mapped by category (Mobile → smartphone, Backend → server, Backend and Mobile → layers, AI/AIOps → activity, Security → shield-check, DevOps → workflow, default → folder-code); description clamped to 3 lines; GitHub footer link when present.
- Light/dark themes: all new styles use the existing tokens; `.other-head` stays dark in both themes like the reference.
- `prefers-reduced-motion: reduce`: no frame/item slide/blur transitions, no fan float, no counter/title re-key animation, no hover transform; active switching still occurs instantly.
- The observer only runs for the desktop layout (e.g., gated with `matchMedia("(min-width: 1024px)")`) and is cleaned up on unmount.

### Files expected to change

- `src/components/sections/Projects.tsx` — rewrite to showcase + mobile cards + other grid (client component; may split subcomponents in `src/components/projects/` if clearer).
- `src/lib/project-showcase.ts` — new presentation map, types, category color/icon and helpers.
- `src/app/globals.css` — replace the old **"Projects (03) — restyled card grid"** block with the showcase/other-projects styles; add `.chip-ink`; add reduced-motion rules; remove now-unused `.project-*`, `.tech-chip`, `.projects-*` rules (only if unused elsewhere).
- `SPEC-projects-showcase.md` — this delta spec.
- Untouched: `page.tsx`, `Skills.tsx`, `markdown-loader.ts`, `portfolio-data.ts`, project markdown files, all other sections.

## Commands

```
Dev:       npm run dev
Build:     npm run build
Start:     npm run start
Lint:      npm run lint
Typecheck: npm run typecheck
```

## Code Style

```tsx
// Semantic classes + tokens; data fact from Aziz's markdown; presentation metadata from the map.
<li className={`showcase-item ${index === active ? "is-active" : ""}`} data-index={index} ref={...}>
  <p className="eyebrow showcase-eyebrow">
    <span className="tabular showcase-idx">{String(index + 1).padStart(2, "0")}</span>
    <span>{meta.year}</span>
    {index === 0 ? <span className="chip-ink">Featured</span> : null}
  </p>
  <h3 className="showcase-title">{meta.title}</h3>
  <p className="showcase-tagline">{meta.tagline}</p>
  <p className="showcase-desc">{project.description}</p>
  ...
</li>
```

- No hardcoded hex colors in JSX; add semantic CSS classes in `globals.css` like the rest of the project rather than long Tailwind chains (mirrors the existing codebase style).
- TypeScript strict, no `any`; meaningful `aria-label`s; `target="_blank" rel="noopener noreferrer"` on external links.

## Testing Strategy

No unit test framework is configured. Verification gate:

1. `npm run typecheck` — zero errors.
2. `npm run lint` — zero errors/warnings introduced.
3. `npm run build` — production build succeeds.
4. Manual browser check (`npm run dev`) at **1440×900**, **1024×768**, **390×844**, in **light and dark**:
   - Desktop: stage stays sticky while list scrolls; scrolling through items updates active item (opacity/translate), counter, progress bar and current title in sync; no frame bleed/overflow; only one frame interactive/visible.
   - Mobile: showcase cards stack cleanly; no horizontal overflow; no sticky stage.
   - Other projects: 2-column grid at md+, dark head shows icon/year/outlined index, hover lift + icon rotate + arrow spin/fill, GitHub link works.
   - GitHub links open the right URLs; "Link coming soon" shown where no link.
   - `prefers-reduced-motion` emulation: no transitions/float/blur, active state still switches.
   - Keyboard-only pass: GitHub links focusable with visible focus ring; all sections remain navigable; nav `#projects` scrolls correctly.
   - No console errors / hydration warnings; other sections (Hero, Skills, Journey, Contact, chatbot) unaffected.
5. No leftover old project-grid classes in `src/components` or dead project CSS in `globals.css`.

## Boundaries

- **Always:** present only Aziz's real project facts/links; use semantic tokens and existing primitives (`.section`, `.wrap`, `.chip`, `.btn-secondary`, `.eyebrow`, `.tabular`, `SectionHeading`); respect `prefers-reduced-motion`; clean up observers; run typecheck + lint + build before finishing; keep all other sections and the chat/CV/contact features working.
- **Ask first:** editing project markdown files or `portfolio-data.ts`; changing `markdown-loader.ts` fields/link extraction; adding real screenshots/videos or other binary assets; keeping the old search/filter toolbar in any form; adding dependencies; deleting any file/components outside the Projects CSS block.
- **Never:** copy Karoui Elyess's project copy, titles, screenshots, videos, studio compositions, logo or assets; add fake case-study routes or fake demo links; break light/dark theming; leave dead CSS or duplicated project data sources; modify unrelated sections.

## Success Criteria

1. Desktop ≥1024px renders the two-column scroll-driven showcase: sticky dot-grid stage with counter `01 / N` (animated), progress bar, active title and crossfading/past/future frames; right `<ol>` of featured projects (min-height 78svh, dimmed inactive items, full-opacity active item) whose active index follows `IntersectionObserver` with `rootMargin: "-45% 0px -45% 0px"`; all content is Aziz's data with no placeholder or reference strings.
2. Below 1024px the section renders stacked `.showcase-card` cards with the same visual + content + action set, no sticky stage, and no horizontal overflow at 390px.
3. "Other projects" block appears when non-featured projects exist, matches the reference card anatomy (dark head, glass icon, year pill, outlined index, serif tagline, 3-line clamp, chips, hover lift), is hidden when none exist, and renders 2 columns for 2 items (3 only when count % 3 === 0).
4. The toolbar/search/filter/count/expand/empty-state from the old card grid is gone (unless Q2 says otherwise), and no unused old project CSS remains.
5. Both themes work on every element; reduced-motion disables animations; keyboard focus and labels are correct; `npm run typecheck`, `npm run lint`, `npm run build` pass; the rest of the site is unchanged.

## Out of Scope (Deferred)

- Project case-study detail routes (`/projets/:slug`) and "Read the case study" buttons — deferred per `SPEC.md`; no routes added in V1.
- Demo videos, video modal, `.btn-demo` glowing CTA and play overlays — Aziz has no project video assets.
- Real project screenshots or 3-image fans sourced from images — replaced by CSS-only `ProjectArt`; could become a later delta if assets are supplied.
- FR/EN bilingual toggle — site stays English-only.
- Preserving old search/category filters/tech expansion — removed by default to match the reference (pending Q2).
- "Testimonials / Recommendations" and other reference sections not requested.

## Open Questions — answered 2026-12-18

The user delegated the open decisions ("do whatever a senior front end engineer would do") and asked to add four public GitHub repositories to the portfolio: `DEVARENA`, `LastLineDefense`, `buenaguard-ai`, `TunWeatherAi`.

Resolved defaults:
1. **Featured split & new projects:** Add 4 GitHub projects as markdown files in `src/projects desc/` (single source stays `loadProjects()`): DevArena, BuenaGuard AI, TunWeather AI, Last Line Defense. Showcase = those 4 new GitHub projects; "Other projects" = the 6 existing projects (6 % 3 === 0, so 3 columns at ≥1024px). The `src/lib/project-showcase.ts` presentation map supplies all 10 display metadata entries; `markdown-loader.ts` gains explicit category rules only.
2. **Old toolbar features:** Removed (search input, category filter chips, result count, key-features list, per-card tech expand/collapse, old empty-filter state) — replaced by the reference showcase. Keep a simple empty message only for a truly empty project list.
3. **Presentation copy:** Added via the presentation map (display titles, serif taglines, years); existing markdown project files untouched, new markdown files use repo facts only.
4. **Stage visuals:** CSS-only `ProjectArt` (fan: DevArena, TunWeather AI; screen: BuenaGuard AI, Last Line Defense), built from real project facts and tones (no external screenshots/videos).
5. **GitHub CTA:** `.btn-secondary` "View repository" with GitHub + external-arrow icons; no case-study or demo-video buttons.
6. **Avatar delta:** approved with defaults (procedural bust, `three` + `@types/three` added, caption row below stage with round "Say hi to Aziz" button, static frame + disabled button under reduced motion, `/aziz.png` poster fallback).
