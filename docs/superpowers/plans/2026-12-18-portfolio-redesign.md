# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Bootstrap-based portfolio UI with a hand-styled, CV-driven freelance site whose hero is a spinning canvas globe.

**Architecture:** CRA/TypeScript app stays (routes, `src/data`, Formspree, GA). Styling moves to three plain CSS files driven by CSS variables switched by `data-theme` on `<html>`. The globe is pure projection math (`src/lib/globe.ts`, unit-tested) plus a thin canvas component. Landing becomes a composition of small section components fed by `src/data/site.ts`.

**Tech Stack:** React 18, react-router 6, TypeScript, CSS variables, Jest + Testing Library (via react-scripts). Dev-only: `d3-geo`, `topojson-client`, `world-atlas` to generate land dots once.

**Spec:** `docs/superpowers/specs/2026-12-18-portfolio-redesign-design.md`

## Global Constraints

- No UI kit, CSS-in-JS, or globe/3D library. Remove Bootstrap, bootstrap-icons, bootstrap5-toggle, jquery, popper.js, @popperjs/core, react-bootstrap, react-popper, react-animated-css, react-particles, tsparticles, tsparticles-engine, typewriter-effect, react-slick, slick-carousel, react-rating-stars-component, animated-cursor, react-scroll (only after nothing imports them).
- Keep routes `/`, `/project/:id`, `*`; keep `GoogleAnalyticsTracker`, Formspree form id, and `src/data/projects.js` content.
- Theme: dark default. Dark: base `#0B1020`, surface `#121A30`, line `#243050`, text `#E8ECF5`, muted `#8A94AD`, accent `#F5B93A`. Light: base `#F3F5F8`, surface `#FFFFFF`, line `#D9DFEA`, text `#0F172A`, muted `#5B6478`, accent `#B7791F`.
- Fonts: Bricolage Grotesque (display) and Hanken Grotesk (body) from Google Fonts, `display=swap`. Sentence case; no tracked all-caps eyebrows; body lines under 70 characters.
- Motion: only the globe and tool strip move on their own; `prefers-reduced-motion` stops both. No per-section entrance animations.
- Only CV numbers as claims: 35% less downtime, 40% fewer vulnerabilities, 30% faster site, 20% more engagement. No invented clients or metrics.
- Reviews section is kept (Edgar's decision), with both existing reviews.
- Accessibility: visible keyboard focus, AA contrast in both themes, landmarks, works at 320px wide.
- Commit after each task on a branch `redesign` (create it first).

## Review Focus

- Corrupt/unknown `localStorage` theme value → falls back to dark, no crash.
- `/project/:id` with an id that does not exist → readable "project not found" page with link home.
- Globe unmounted mid-animation (route change) → animation frame cancelled, no listeners leak.
- Canvas resize and devicePixelRatio change → globe stays crisp and round, no stretching.
- 320px viewport → nav collapses without horizontal scroll; hero stacks with globe above or below text.

---

### Task 1: Theme tokens, base styles, theme provider

**Files:**
- Create: `src/styles/tokens.css`, `src/styles/base.css`
- Modify: `src/contexts/ContextProvider.tsx`, `src/index.tsx`, `public/index.html` (fonts, title, meta description)
- Test: `src/contexts/ContextProvider.test.tsx`

**Interfaces:**
- Produces: `ThemeProvider`, `useThemeContext(): { isDark: boolean; toggleTheme(): void }` (unchanged shape). Sets `document.documentElement.dataset.theme = "dark" | "light"` and persists to `localStorage["theme"]`. CSS vars on `:root[data-theme]`: `--bg --surface --line --text --muted --accent --font-display --font-body --radius`. `base.css` provides reset, typography scale, `.container` (max-width 1180px), `.btn`, `.btn-primary`, `.btn-ghost`, `:focus-visible` ring.

- [ ] **Step 1: Write failing tests** in `ContextProvider.test.tsx`: `defaults to dark and sets data-theme`, `toggle switches to light and persists "light"`, `ignores invalid stored value "banana" and uses dark`.
- [ ] **Step 2: Run** `CI=true npm test -- ContextProvider` → FAIL.
- [ ] **Step 3: Implement** provider (read storage in a lazy `useState` initializer, validate against `"dark" | "light"`, effect writes dataset + storage). Write both CSS files using the Global Constraints values. Remove all bootstrap/`@popperjs/core`/bootstrap-icons imports from `index.tsx` and import the new CSS. Add font `<link>`s to `index.html`; title "Edgar Tinkamanyire, freelance full-stack engineer".
- [ ] **Step 4: Run** the test → PASS.
- [ ] **Step 5: Commit** `feat: theme tokens and provider`.

### Task 2: Globe projection math

**Files:**
- Create: `src/lib/globe.ts`
- Test: `src/lib/globe.test.ts`

**Interfaces:**
- Produces:
  - `type LatLon = { lat: number; lon: number }` (degrees)
  - `type Projected = { x: number; y: number; z: number; visible: boolean }` (x right, y down, unit disc; `z > 0` faces viewer)
  - `projectPoint(p: LatLon, rotationLon: number, tilt: number, radius?: number): Projected` (`rotationLon` = longitude facing the viewer; `tilt` = degrees the north pole leans toward the viewer; `radius` default 1)
  - `greatCircle(a: LatLon, b: LatLon, steps: number): Array<LatLon & { alt: number }>` (`steps + 1` points, `alt = sin(pi*t) * 0.25`, endpoints `alt 0`)
  - `KAMPALA: LatLon = { lat: 0.35, lon: 32.58 }`

- [ ] **Step 1: Write failing tests:** `projectPoint({lat:0,lon:40},40,0)` ≈ `{x:0,y:0,z:1}` and visible; `lon:130` with rotation 40 → `x≈1`, `z≈0`; `lon:220` → `visible === false`; `lat:90, tilt:0` → `y≈-1`; `radius:1.2` scales x/y by 1.2 at the limb; `greatCircle` returns `steps+1` points, first/last equal inputs with `alt 0`, midpoint `alt > 0.2`; identical endpoints (a equals b) returns finite numbers, no NaN.
- [ ] **Step 2: Run** `CI=true npm test -- globe.test` → FAIL.
- [ ] **Step 3: Implement** with unit-vector rotation (spherical slerp for `greatCircle`; fall back to repeating the point when the angle is ~0).
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: globe projection math`.

### Task 3: Land dots data

**Files:**
- Create: `scripts/build-land-dots.mjs`, `src/data/landDots.ts`
- Modify: `package.json` (devDependencies, script `"build:land": "node scripts/build-land-dots.mjs"`)
- Test: `src/data/landDots.test.ts`

**Interfaces:**
- Produces: `landDots: ReadonlyArray<readonly [lat: number, lon: number]>` (one dot per 2.5° grid cell whose centre is on land, lat rounded to 1 decimal).

- [ ] **Step 1: Write failing test:** array length between 1500 and 5000; every lat in [-90, 90] and lon in [-180, 180]; contains a dot within 3° of Kampala; no dot within 3° of (lat -40, lon -140) (open Pacific).
- [ ] **Step 2: Run** → FAIL (module missing).
- [ ] **Step 3: Install** `npm i -D d3-geo topojson-client world-atlas` (if the registry 404s a package, stop and report). Implement the script: load `world-atlas/land-110m.json`, `topojson.feature`, loop the grid with `geoContains`, write `landDots.ts` with a "generated by scripts/build-land-dots.mjs" header. Run `npm run build:land`.
- [ ] **Step 4: Run** the test → PASS. If the count is out of range, adjust spacing, not the test.
- [ ] **Step 5: Commit** `feat: generated land dots`.

### Task 4: Globe component

**Files:**
- Create: `src/components/Globe.tsx`
- Test: `src/components/Globe.test.tsx`

**Interfaces:**
- Consumes: `projectPoint`, `greatCircle`, `KAMPALA` (Task 2); `landDots` (Task 3).
- Produces: `export default function Globe(props: { className?: string }): JSX.Element` — renders `<canvas role="img" aria-label="Rotating globe centred on Kampala, Uganda">`. Reads colors from CSS vars (`--text`, `--muted`, `--accent`, `--line`) each frame/on theme change via `getComputedStyle`.

- [ ] **Step 1: Write failing tests** (mock `HTMLCanvasElement.prototype.getContext` to return a recording stub, mock `requestAnimationFrame`/`cancelAnimationFrame` with jest fakes, mock `window.matchMedia`): `renders canvas with accessible label`; `cancels animation frame on unmount`; `draws once and never schedules a frame when prefers-reduced-motion`; `removes resize listener on unmount`.
- [ ] **Step 2: Run** `CI=true npm test -- Globe.test` → FAIL.
- [ ] **Step 3: Implement.** Drawing: land dots as small circles (alpha by `z`), faint limb circle, equator as a polyline of `lat:0` points, gold Kampala pin with ring, four arcs (Kampala → London, Dubai, Singapore, New York) each fading in/out on a staggered cycle. Auto-rotate about 6°/s; pointer drag sets rotation and pauses; pause when off-screen (`IntersectionObserver`, guard `typeof IntersectionObserver`). Size canvas from its container with `ResizeObserver` fallback to `window` resize; scale backing store by `devicePixelRatio`; cap dot draws (skip back-facing). Start rotated so Kampala is centred, `tilt = 18`.
- [ ] **Step 4: Run** tests → PASS.
- [ ] **Step 5: Commit** `feat: canvas globe`.

### Task 5: Site content, nav, hero

**Files:**
- Create: `src/data/site.ts`, `src/components/SiteNav.tsx`, `src/styles/sections.css`
- Modify: `src/components/Hero.js` → replace with `src/components/Hero.tsx` (delete the `.js`)
- Test: `src/data/site.test.ts`, `src/components/Hero.test.tsx`

**Interfaces:**
- Produces in `site.ts`: `tools: string[]` (from CV: Node.js, NestJS, TypeScript, React, React Native, Angular, GraphQL, Docker, AWS, Ansible, Jenkins, Bitbucket pipelines, MongoDB, MySQL, PostgreSQL, Redis, Jest); `services: Array<{ title: string; summary: string; proof?: string }>` (four, per spec); `experience: Array<{ role: string; company: string; period: string; points: string[]; stack: string[] }>` (ShareCARD, Simba Group Limited, Pixabits Group Limited, verbatim from the CV); `contact: { email: string; linkedin: string; github: string; cv: string }` (cv = existing `images/EDGAR TINKAMANYIRE RESUME.pdf`, URL-encoded); `navItems: Array<{ id: string; label: string }>` for `work, services, experience, reviews, contact`.
- `SiteNav(props: { onNavigate(id: string): void })` — sticky header, brand, items, theme toggle button (`aria-pressed`), "Hire me" button; collapses to a disclosure button under 760px.
- `Hero(props: { onHire(): void; onWork(): void })` — badge "Available for freelance work", headline, one proof sentence, two buttons, `<Globe />`.

- [ ] **Step 1: Write failing tests:** `site.test.ts` — four services; each `proof`, when present, contains only one of `35%|40%|30%|20%`; experience has exactly three entries in reverse-chronological order; `navItems` ids unique. `Hero.test.tsx` (mock `./Globe`) — shows badge text, clicking "Hire me" calls `onHire`, "See my work" calls `onWork`.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** data, nav, hero and their CSS (hero grid 7/5 columns on desktop, stacked on mobile; globe sized by container, min 280px). Headline/copy: your call within the constraints; plain verbs, no superlatives.
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: content data, nav and hero`.

### Task 6: Tool strip, services, experience

**Files:**
- Create: `src/components/ToolStrip.tsx`, `Services.tsx`, `Experience.tsx`
- Modify: `src/styles/sections.css`
- Test: `src/components/Sections.test.tsx`

**Interfaces:**
- Consumes: `tools`, `services`, `experience` from `site.ts`.
- Produces: three default-exported components taking no props. `ToolStrip` duplicates its list once for a seamless CSS marquee (second copy `aria-hidden`), pauses on hover/focus, static wrapped list under reduced motion. `Services` uses a varied layout (first block spans two columns), headings are `<h3>`. `Experience` renders an ordered list (`<ol>`) with period, role, company, points, stack.

- [ ] **Step 1: Write failing tests:** every tool name appears in `ToolStrip` exactly twice in the DOM but only once to assistive tech (`getAllByText` length 2, one inside `aria-hidden`); `Services` renders four headings; `Experience` renders an `<ol>` with three `<li>` and the text "Aug 2024".
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** components and CSS (marquee via `@keyframes` on a flex track, disabled inside `@media (prefers-reduced-motion: reduce)`).
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: tools, services, experience sections`.

### Task 7: Selected work and project page

**Files:**
- Modify: `src/components/Project.js` → `src/components/WorkCard.tsx` (delete the `.js`), `src/pages/Project.tsx`
- Create: `src/components/Work.tsx`
- Modify: `src/styles/sections.css`
- Test: `src/pages/Project.test.tsx`, `src/components/Work.test.tsx`

**Interfaces:**
- Consumes: `projects` default export from `src/data/projects.js` (objects with `id, name, description, descriptionFull, tech[], profilePhoto, photos[], websiteURL`), `techStack` from `src/data/techStack.js`.
- Produces: `Work()` — heading, filter chips from `techStack` (buttons with `aria-pressed`, default "ALL"), grid of `WorkCard` (`props: { project: Project }`, link to `/project/${id}`, external site link when `websiteURL`). Project page keeps `SimpleImageSlider`, sized by container not `window.innerWidth`, reuses nav-less layout with a "Back to home" link and the Contact component.

- [ ] **Step 1: Write failing tests:** `Work` — all projects shown by default; clicking a filter chip shows only projects whose `tech` includes it. `Project.test.tsx` (MemoryRouter at `/project/999`) — shows "Project not found" and a link to `/`; at `/project/1` shows the project's name.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement.** Replace `useState([])`-then-effect lookup with a direct `projects.find(p => String(p.id) === id)`.
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: work grid and project page`.

### Task 8: Reviews, contact, footer

**Files:**
- Create: `src/components/Reviews.tsx`, `src/components/Contact.tsx`, `src/components/Footer.tsx`
- Delete: `ReviewsSection.js`, `ReviewsCarousel.js`, `ContactDetails.tsx` (fold into `Contact.tsx`; reuse `ContactForm.tsx` logic, restyled, same Formspree id)
- Modify: `src/components/ContactForm.tsx`, `src/styles/sections.css`
- Test: `src/components/ReviewsContact.test.tsx`

**Interfaces:**
- Produces: `Reviews()` — moves the two review objects (Kirunda Brian, Ian Ankunda, text unchanged) into `src/data/reviews.ts` as `reviews: Array<{ author; img; title; relationship; comment }>` and renders them as two `<blockquote>`s side by side with avatar (`/images/<img>`, alt text = author). No carousel, no stars, no autoplay (my call: it removes self-running motion and two extra libraries; revisit if more reviews are added). `Contact()` — channels from `site.ts` `contact` plus the existing Stack Overflow and Codewars links preserved from `ContactDetails.tsx`, next to `ContactForm`. `Footer()`.

- [ ] **Step 1: Write failing tests:** both reviewers' names and full comments render; avatars have `alt`; `Contact` shows a `mailto:` link, LinkedIn and GitHub links, and form fields labelled "Name", "Email", "Message" (match the existing labels; if they differ, assert the existing ones).
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** (use inline SVG or text for icons; no icon font).
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: reviews, contact, footer`.

### Task 9: Assemble, clean up, verify

**Files:**
- Modify: `src/pages/Landing.tsx` (rewrite as composition), `src/pages/Error.tsx`, `src/App.test.tsx`, `package.json`, `CLAUDE.md`
- Delete: `src/components/{About,Skills,Technologies,Cursor,ParticlesBackground}.js|tsx`, `src/App.css` if unused, `src/data/{frontend,backend,cms,databases,devops,mobileapps,prototyping,versioning}.js` only if nothing imports them
- Test: `src/App.test.tsx`

**Interfaces:**
- Consumes: all components above. Landing keeps smooth-scroll to section ids (`work, services, experience, reviews, contact`) via `scrollIntoView({ behavior: "smooth" })` (instant when reduced motion), with `scroll-margin-top` in CSS instead of the old `-100` offset hack.

- [ ] **Step 1: Replace the broken `App.test.tsx`** (it searches "learn react") with: renders Landing at `/` and finds the headline, "Available for freelance work", headings Services, Selected work, Experience, Reviews, Contact; unknown route shows the 404 message. Mock `./components/Globe`.
- [ ] **Step 2: Run** `CI=true npm test` → FAIL until assembled.
- [ ] **Step 3: Implement** Landing and the simplified Error page (no particles). Delete retired files after `grep -rn` confirms no imports; then uninstall the packages listed in Global Constraints (`npm uninstall ...`). Update `CLAUDE.md` architecture notes (styling, globe, data files).
- [ ] **Step 4: Run** `CI=true npm test` → all PASS; `npm run build` → "Compiled successfully" with no ESLint warnings about unused imports.
- [ ] **Step 5: Manual check** with `npm start`: at 320, 768 and 1280px wide, in both themes: no horizontal scroll, globe round and rotating, drag works, keyboard Tab reaches every control with a visible ring, theme toggle persists across reload, `/project/1` and `/project/999` both behave, reduced motion (DevTools rendering emulation) freezes globe and marquee. Report anything not checked.
- [ ] **Step 6: Commit** `feat: assemble redesigned landing and remove legacy UI`.
