# Spec Delta: Hero Avatar — Original Three.js Character

Status: **implemented & verified 2026-12-18** (approved 2026-12-18; open questions answered below)
Capability: **CAP-02 `avatar-3d`**
Related: `SPEC.md` (V1 approved contract); `SPEC-projects-showcase.md` (CAP-01 delta). Everything in `SPEC.md` stays in force except the hero-center presentation described below.

## Objective

Replace the static arch portrait (`/aziz.png`) in the Hero centre column with an **original, interactive Three.js avatar** of Aziz, so the hero gets the same "3D character centerpiece" feeling as https://karoui-elyess.vercel.app/ — without copying the reference's video, character, or assets.

What success looks like:
- The hero centre shows a stylized 3D bust of Aziz (built procedurally from Three.js geometry: warm tan skin, close-cropped dark hair with fade, thick dark brows, trimmed beard/mustache, white shirt, black blazer — matching traits visible in `/aziz.png`).
- The avatar is alive: idle breathing + randomized blinking + subtle sway, head/eyes follow the pointer on desktop, and a round "Say hi" control triggers a friendly nod.
- Light theme: avatar floats directly on warm paper (transparent canvas + soft ground shadow), ghost initials `AZ` / `IZ` behind it. Dark theme: avatar sits in a light warm arch backdrop like the reference's dark-mode stage.
- Fully graceful: static `/aziz.png` portrait poster while loading and as fallback if WebGL fails; `prefers-reduced-motion` renders a still frame; no console errors; no external 3D assets; no changes to copy, CTAs, CV modal, or data.

## Reverse-Engineering Findings (reference avatar animation)

Evidence: live bundle `/assets/index-CqnkCV6z.js` (hero component `ew`, occluder `Zb`, strings `Cn`/`As`), CSS `/assets/index-CR7V7G-2.css`, downloaded `/hero/hero.mp4` (576×720, 7.71 s, 280 KB, silent) + `hero-poster.jpg`, live screenshots at 1440 and 390 (light/dark), contacts sheet of `hero.mp4` frames.

- **Asset:** a full-body stylized 3D cartoon man (white shirt, dark trousers, white sneakers) gesturing while speaking against a pure white background; silent loop, no audio track.
- **DOM:** `.hero-media` (`height: min(74svh, 800px); aspect-ratio: 768/960; max-width: 100%`) → `.hero-ghost` (split initials behind) + `.hero-stage` (canvas occluder hidden) + `<video muted loop playsInline preload="auto" poster>`. Mobile (`≤1023px`): `.hero-media` is `height:auto; width:min(100%,420px,49.6svh)`.
- **Autoplay / playback:** attempts unmuted `play()`; on rejection or restricted mobile (`navigator.userAgent` iPhone/iPad/iPod detection or MacIntel touch) runs muted loop and unmutes on first `pointerdown`/`keydown`/`touchend` outside the controls; pauses when hero intersection ratio `< 0.35` (IntersectionObserver thresholds `[0,.35,.6,1]`); `prefers-reduced-motion` skips autoplay.
- **Caption row:** `.hero-caption-wrap` sits below the media (`absolute inset-x-0 top-full mt-2`, centered, gap 8px): round `.btn-icon` sound toggle (46px ink circle, `.sound-ping` ring before first interaction, play/pause glyph) + `.hero-caption` pill (`width:min(19rem, calc(100% - 64px)); min-height:44px; radius:14px; bg foreground/.9; text background; 12.5px`) that collapses to 0 width when no caption (`.is-empty`). Two timed captions driven by `timeupdate` (0.1–3.6 s, 3.7–7.7 s).
- **Blend trick (light):** `.hero-blend` wrapper + video use `mix-blend-mode: multiply`; white video pixels disappear into `#f4f2ee` paper, leaving only the character and its soft raster shadow.
- **Ghost initials:** `.hero-ghost` is absolutely positioned at `left: var(--avatar-x, 50%); width:0`, `font-weight:900; font-size:min(25svh,16vw,280px); letter-spacing:-.055em; line-height:.8; color: hsl(var(--foreground)/.07)`. Left half (`.hero-ghost-l`) sits `right: calc(var(--avatar-gap) + .05em)`, right half (`.hero-ghost-r`) sits `left: var(--avatar-gap)`; each letter `.ghost-letter` has entrance `ghost-letter-in .7s` and periodic `ghost-letter-shine 4.5s` (color flares from 7% → 17% ink) with per-letter `--l` delays. Mobile font size `min(17vw,20svh,160px)`.
- **Subject-centred crop (`--avatar-x`):** offscreen `<canvas>` 192×240 samples the current video frame via `requestVideoFrameCallback`/rAF; classifies pixel as subject when `R+G+B ≥ 750`; flood-fills background from borders through 4-neighbours; clears tiny gaps (≤5 px) along rows/columns; scans the top 24 rows for first/last subject pixel and averages row midpoints → writes `--avatar-x: xx.xx%` to the stage parent. (Reference needs this because the video subject shifts horizontally during gestures.) Skipped on iOS.
- **Dark mode:** `.hero-stage` becomes an arch card clipped to 78% width, positioned `left: calc(var(--avatar-x) - 39%)`, `border-radius:999px 999px 32px 32px`, background `radial-gradient(120% 70% at 50% 30%, #f7f5f1, #ece9e3 70%, #e2ded6)`, `box-shadow: 0 0 0 1px #ffffff0f, 0 60px 120px -50px #000c`; video re-anchored inside (`left: calc((39% - var(--avatar-x)) * 100 / 78); width: calc(100% * 100 / 78); max-width:none`), multiply blend turned off. `.hero-ghost` gap widens to `min(74svh,800px) * .8 * .39 + 14px`; ghost hidden `<1024px`. iOS uses the same arch crop over a white panel.

### Implications for Aziz's version

- We do **not** ship a video and do **not** need the offscreen `--avatar-x` scan: the 3D scene always renders the bust centred, so ghost initials split at the stage centre and the dark arch is static/centered.
- We keep the reference's *pattern* — character centerpiece, ghost initials behind, arch backdrop in dark mode, round control + caption pill below — but implement the character as real-time WebGL built from code with Aziz's own traits.

## Dependency Request

Add **`three@^0.187.0`** (runtime) and **`@types/three@^0.187.0`** (dev). No other packages (no `@react-three/fiber`, no `@react-three/drei`). `three` is dynamically imported client-side only, so server rendering and initial HTML are unaffected.

## Requirements

### A1 — Procedural 3D bust (original, code-only)
- New client component `src/components/ui/Avatar3D.tsx` builds a stylized bust of Aziz from Three.js primitives / `LatheGeometry` / `ExtrudeGeometry` / `CapsuleGeometry`; no models, textures, HDRIs, fonts, or external network assets.
- Likeness cues from `/aziz.png`: warm tan skin, close-cropped dark hair with a fade band at the sides, thick dark brows, brown eyes with catchlight, short trimmed beard + moustache along the jaw, ears, nose, neutral-confident mouth; neck; white shirt collar; dark blazer with lapels and shoulders. Matte stylized "figurine" look (no uncanny photoreal attempt).
- Renderer: `WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" })`, `devicePixelRatio` capped at 2, sRGB output, ACES filmic tone mapping; transparent canvas background.
- Lighting: soft studio rig — hemisphere light, warm key `DirectionalLight` (casts soft shadow), cool/neutral rim light from back-right, low fill; `ShadowMaterial` ground catcher (or equivalent soft contact shadow) so the bust grounds on paper in light mode.
- Framing: bust anchored near the bottom of a 4/5 portrait stage, head centred with headroom; camera FOV ~28–32°; responsive fit from 390 px mobile to 1440 px desktop (no clipping of head/shoulders).

### A2 — Hero stage & theme integration
- `Hero.tsx` centre column renders an `AvatarStage`:
  - `.hero-stage` / `.hero-media` replacing the static `.hero-portrait` `<Image>` block; aspect ~4/5 (reference `768/960`), desktop height `min(74svh, 800px)`, mobile `min(100%, 420px)` wide; max-width 100%.
  - Light theme: transparent canvas floats on paper; soft shadow under bust; ghost initials `AZ` (left) / `IZ` (right) behind at reference sizing (`min(25svh,16vw,280px)` desktop, mobile clamp) with letter-by-letter entrance + periodic shine (as `.ghost-letter`).
  - Dark theme: arch backdrop (`border-radius: 999px 999px 32px 32px`) with warm light radial gradient (`#f7f5f1 → #ece9e3 → #e2ded6`) + hairline/shadow behind the canvas (same treatment as reference dark mode); ghost initials visible on desktop, hidden on mobile (`<1024px`). Canvas itself remains transparent over the light backdrop so the bust keeps its contrast.
  - Loading poster: `/aziz.png` fills the arch until the first WebGL frame is painted, then fades out (no blank flash). Poster remains as the fallback in all failure cases.
- Below the media: control row mirroring the reference caption row — round 46 px ink `.btn-icon` with a wave/hand icon and accessible name "Say hi to Aziz" (`type="button"`), beside the caption pill `Aziz Ouhibi · Ariana, Tunisia` (mono/quiet styling; stays real text, not `aria-hidden`). On mobile the row stays under the stage.
- Keep hero copy, status pill, headline, description, CTA buttons, CV links + modal, and socials exactly as they are.

### A3 — Motion & interaction
- Idle loop: breathing (chest/shoulders subtle rise + tiny head bob), gentle sway, randomized blink every 2.5–5.5 s (quick lid/eye scale), occasional micro brow raise. All amplitudes small and smooth; no jitter.
- Pointer tracking (fine pointer / non-touch only): listening on `window` `pointermove`; map pointer position relative to stage centre to target yaw ±14° and pitch ±8° on the head, plus slight iris offset (±0.02); damped lerp (`~0.08`) toward target and ease back to neutral on `pointerleave` / `blur`.
- Greeting: clicking the "Say hi" button or the avatar canvas triggers a ~1.2 s reaction — friendly nod (pitch dip + return), brow raise, small vertical bob, brief smile widening if present; ignored while previous greeting still playing. Canvas is `pointer-events: auto` only for this click? No — keep pointer tracking on window; attach `onClick` on a transparent button overlay or the canvas; keyboard users use the real "Say hi" button.
- Entrance: the stage fades/rises in with the existing `hero-in` stagger (CSS) once mounted.

### A4 — Performance & lifecycle
- Client-only: dynamic `import("three")` inside `useEffect` (after mount), cancelled on unmount; no `three` in the server bundle or initial page JS chunk (Next.js code-splits the client component).
- Single `requestAnimationFrame` loop while active. Pause when hero leaves the viewport (IntersectionObserver threshold ~0.05) or `document.hidden`; resume on return. Pause rendering under reduced motion after one frame.
- Resize via `ResizeObserver` on the stage (canvas size + camera aspect/fit). DPR `Math.min(window.devicePixelRatio || 1, 2)`.
- Dispose on unmount: cancel rAF, disconnect observers, remove listeners, dispose geometries, materials, textures (if any), renderer, and drop the canvas.
- Handle `webglcontextlost` (prevent default → fall back to poster) and `webglcontextrestored` if simple.

### A5 — Accessibility & fallbacks
- Stage wrapper exposes the avatar: `role="img"` + `aria-label="Animated 3D avatar of Aziz Ouhibi"`; the `<canvas>` is `aria-hidden="true"`.
- "Say hi to Aziz" is a real `<button type="button">` with visible focus ring; greeting is decorative (no state change required for screen readers).
- Touch devices: no pointer tracking; idle + blink + tap-to-greet still work.
- `prefers-reduced-motion: reduce`: render a single static pose frame (no rAF loop, no blink/breath/sway, no pointer tracking, no greeting motion); button remains but is inert/disabled with `aria-disabled` or label "Say hi animation disabled (reduced motion)"? Simpler default: keep button rendered and enabled for focus consistency but click is a no-op (or hide the button row button — decide: keep it visible, disabled with `disabled` attribute and title). Caption remains.
- Fallback: if `window.WebGLRenderingContext` missing, `getContext("webgl2"|"webgl")` fails, `three` import rejects, or context lost → show existing `/aziz.png` arch portrait (current V1 appearance) + caption; no crash, no console errors. A short error is logged once via `console.warn` only if import fails? Prefer silent fallback.
- SSR/no-JS: server renders the poster `/aziz.png` in the arch so the hero is complete before hydration.

### A6 — Boundaries
- Do not edit `portfolio-data.ts`, hero copy, CV modal logic, `Hero.tsx` left/right column content, or project markdown.
- No external 3D assets (GLB/GLTF, HDR, texture images), no sound, no video files, no new routes.
- No changes to lanyard, projects, other sections, chatbot.

## Files Expected to Change

- `src/components/ui/Avatar3D.tsx` (**new**) — Three.js scene builder + lifecycle + poster fallback + greeting control? (Recommended split: `Avatar3D.tsx` for canvas/scene; stage markup/controls live in `Hero.tsx` or `AvatarStage.tsx`.)
- `src/components/sections/Hero.tsx` — replace `.hero-portrait` block with the avatar stage + control row; keep everything else.
- `src/app/globals.css` — hero block (`.hero-stage`, `.hero-media`, `.hero-ghost` sizing/letter animation, `.hero-caption-row`, `.avatar-*`, dark arch, reduced-motion rules); keep `.hero-portrait` styles for fallback.
- `package.json` + `package-lock.json` — add `three`, `@types/three`.
- Untouched: `src/lib/portfolio-data.ts`, `src/lib/markdown-loader.ts`, `src/projects desc/*`, all other sections.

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
// Semantic classes + tokens; scene code isolated in a plain TS helper module inside the component file (or avatar/ folder).
<figure className="hero-media">
  <span className="hero-ghost" aria-hidden="true">
    <span className="hero-ghost-l">AZ</span>
    <span className="hero-ghost-r">IZ</span>
  </span>
  <div className="hero-stage" role="img" aria-label="Animated 3D avatar of Aziz Ouhibi">
    <img src="/aziz.png" alt="" aria-hidden="true" className="avatar-poster" />
    <canvas ref={canvasRef} className="avatar-canvas" aria-hidden="true" />
  </div>
  <figcaption className="hero-caption-row">
    <button type="button" className="btn-icon" aria-label="Say hi to Aziz">…</button>
    <span className="hero-caption-pill">Aziz Ouhibi · Ariana, Tunisia</span>
  </figcaption>
</figure>
```

- TypeScript strict; no `any` (use proper `three` types); clean up all Three resources; keep `three` imports inside the effect via `await import("three")`.
- Tokens/semantic classes for all colors; the only hard-coded colors allowed are inside the Three.js material/lighting definitions and the dark arch radial gradient (reference values), documented in the spec.

## Testing Strategy

No unit test framework. Verification gate:
1. `npm run typecheck` — zero errors.
2. `npm run lint` — zero errors/warnings introduced.
3. `npm run build` — production build succeeds.
4. Manual/CDP browser QA at **1440×900** and **390×844**, light + dark:
   - Bust renders centred in stage, no clipping, shadow grounded; ghost initials behind on desktop; no horizontal overflow at 390.
   - Dark mode shows arch backdrop with warm light panel; ghost initials visible desktop / hidden mobile.
   - Pointer move over hero rotates head + irises smoothly, recentres on leave; blinking/breathing visible.
   - "Say hi to Aziz" button (mouse + Enter/Space) triggers nod; caption text present.
   - Scroll hero out of view → rAF/animation pauses; scroll back → resumes (verify via instrumented rAF counter in QA script).
   - `prefers-reduced-motion` emulation → one static frame, no animation/pointer reaction; button disabled/inert as specified.
   - WebGL-off (stub `HTMLCanvasElement.prototype.getContext` returning null for webgl/webgl2 via `Page.addScriptToEvaluateOnNewDocument`) → `/aziz.png` fallback arch portrait shown, no console errors.
   - Network panel: no 3D asset requests; only JS chunk for three.
   - CV modal still opens from both CV links; hero CTAs unchanged; other sections unaffected.
5. Cleanup check: unmount/navigate away triggers no console warnings; QA observes no growth in listeners/RAF after leaving and returning.

## Boundaries

- **Always:** use original procedural geometry; keep fallback poster; respect reduced motion; cap DPR; pause offscreen; dispose resources; keep hero copy/CV/links intact; run typecheck + lint + build before finishing.
- **Ask first:** adding any other dependency (R3F, Drei, post-processing), adding binary 3D/image assets, changing hero copy or caption text, replacing the procedural bust with a GLB model, changing pointer-tracking ranges greatly.
- **Never:** copy reference character/design/video frames; ship photo textures of a real person other than Aziz's existing `/aziz.png` as fallback; break no-WebGL environments; leak rAF loops or WebGL contexts; alter the CV modal, contact form, chatbot or project data.

## Success Criteria

1. Hero centre in both themes shows a recognizable stylized 3D bust of Aziz (tan skin, short dark hair/fade, brows, trimmed beard, white shirt + black blazer) built entirely with Three.js from code; ghost initials behind on paper in light mode and arch backdrop in dark mode as specified.
2. Avatar idles (breath, sway, blink), follows the pointer with clamped head/eye movement, and greets on button/click; caption row matches the reference's round-control + caption-pill composition with Aziz's caption.
3. `prefers-reduced-motion` yields a still frame; WebGL-unavailable yields the `/aziz.png` arch fallback; no console/hydration errors; no external 3D assets requested.
4. Performance/lifecycle: loop pauses when offscreen/hidden, DPR ≤ 2, resources disposed on unmount; initial page unaffected (dynamic import).
5. Keyboard pass: skip link, hero CTAs, CV links/modal, "Say hi" button focusable with visible ring.
6. `npm run typecheck`, `npm run lint`, `npm run build` pass; the rest of the site is unchanged.

## Out of Scope (Deferred)

- Full-body character with arm/hand gestures (reference has one; v1 of this delta is a bust). Could be a follow-up if the bust quality is approved.
- Voice/sound, timed speech captions, video lightbox for the avatar.
- Photo-real facial likeness / texture projection.
- WebGPU renderer or post-processing effects.

## Open Questions — answered 2026-12-18

All proposed defaults approved by delegation ("do whatever a senior front end engineer would do"):
1. **Avatar form:** Stylized procedural Three.js bust (head, neck, shoulders; white shirt + black blazer; warm tan skin, fade, brows, trimmed beard/moustache).
2. **Dependencies:** `three@^0.187.0` + dev `@types/three@^0.187.0` installed; dynamic import only; no R3F/Drei.
3. **Control row:** Caption pill moved below the stage beside the round "Say hi to Aziz" button; stage is a 4/5 media frame with light-mode floating canvas and dark-mode warm arch backdrop.
4. **Reduced motion:** Single static WebGL pose frame, no loop/pointer/blink; "Say hi" button disabled.
5. **Fallback trigger:** WebGL unavailable/init failure/context loss keeps the `/aziz.png` arch portrait visible; button disabled when unavailable.
