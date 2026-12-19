# Portfolio redesign: design

Status: awaiting approval. Nothing has been built.

## Intent
Edgar's portfolio exists mainly to win freelance clients. The current site (Bootstrap, particles, typewriter, circular photo) undersells a senior engineer whose CV shows measurable results. Redesign it to read like a polished product site, taking cues from etiennemaway.com (engineer-portfolio structure: availability badge, tool strip, service blocks, project showcase) and adaline.ai (tight copy, marquee, quiet confident layout), with a spinning globe in the hero in the spirit of the old GitLab homepage.

## Goals
- A visitor understands in one screen: who Edgar is, what he builds, that he is available, and how to contact him.
- One memorable element: the hero globe. Everything else stays quiet.
- Copy is drawn from the CV (resume PDF supplied by Edgar), so claims are real.
- Keep content in `src/data/*.js`; routes (`/`, `/project/:id`, `*`), Formspree form, GA tracking and the dark/light toggle (dark default) keep working.

## Non-goals / anti-goals
- No new framework, no CSS-in-JS, no UI kit, no globe/3D library.
- Not a template look: no cream + terracotta, no black + acid green, no identical rounded-card grid, no tracked all-caps eyebrows, no per-section fade-up animations.
- No invented clients, testimonials or metrics. Only CV numbers.

## Approaches considered
1. Restyle on top of Bootstrap: lowest risk, but utility classes fight the new look.
2. **Chosen (Edgar's pick): one hand-written stylesheet; remove Bootstrap, particles, typewriter, react-animated-css; globe as self-written canvas.** Cleanest result, no registry risk (two tsparticles presets were recently unpublished from npm).
3. Option 2 plus a globe library (e.g. cobe): less code but a new dependency.

## Design system (my calls, open to change)
- Color, dark (default): base `#0B1020`, surface `#121A30`, line `#243050`, text `#E8ECF5`, muted `#8A94AD`, accent gold `#F5B93A`. Light: base `#F3F5F8`, surface `#FFFFFF`, line `#D9DFEA`, text `#0F172A`, muted `#5B6478`, accent `#B7791F` (darker for contrast). Gold is the only accent; a nod to the Ugandan flag and the equator.
- Type: Bricolage Grotesque (display, tight tracking, heavy weight contrast) and Hanken Grotesk (body), loaded from Google Fonts with `display=swap`. Sentence case throughout. Body lines under 70 characters.
- Layout: left-aligned, 12-column CSS grid, generous vertical rhythm, max width about 1180px. Borders and dividers only where they separate real groups.
- Motion: the globe rotates continuously and can be dragged; the tool strip scrolls. Nothing else animates on its own. Hover/focus states respond to input only. `prefers-reduced-motion` stops rotation and the marquee.

## Hero and globe
- Hero: availability badge ("Available for freelance work"), headline stating what he builds and for whom, one sentence of proof, primary button "Hire me" (scrolls to contact), secondary "See my work".
- Globe: canvas, orthographic projection, land drawn as dots from a small embedded land mask (generated once, committed as a data file), a gold pin on Kampala, a thin equator line, and a few arcs from Kampala to other regions that fade in and out. Auto-rotates, pauses on hover/drag, handles devicePixelRatio and resize, and renders a static frame under reduced motion. Arc destinations are decorative and are not presented as client locations.

```
+--------------------------------------------------+
| EDGAR                 Work  Services  About  Hire|
|                                                  |
|  (o) Available for freelance      .  : :  .      |
|  I build and run         ->     :  GLOBE  :      |
|  software that ships.            ' : : '         |
|  [Hire me]  [See my work]                        |
|--------------------------------------------------|
|  NestJS  React Native  Docker  AWS  MongoDB ...  |
+--------------------------------------------------+
```

## Sections after the hero
1. Tool strip: marquee of the CV stack.
2. Services: four blocks (web apps and APIs, mobile apps, DevOps and CI/CD, data dashboards), each with one CV proof point (35% less downtime, 40% fewer vulnerabilities, 30% faster site, 20% more engagement). Varied layout, not identical cards.
3. Selected work: existing `projects.js` entries restyled; project detail page restyled to match.
4. Experience: timeline (ShareCARD, Simba Group, Pixabits). Numbering or sequence markers are used here because it is a real sequence.
5. Contact: Formspree form, email, WhatsApp, LinkedIn, GitHub, CV link.
6. Footer.
Existing About, Skills, Technologies, Reviews components are folded into the above or retired where the CV supersedes them; reviews are kept only if the data in `ReviewsSection` is real (to confirm with Edgar).

## Constraints
- CRA/TypeScript project stays; styles live in a small set of plain CSS files using CSS variables.
- Accessibility floor: visible keyboard focus, AA contrast in both themes, semantic landmarks, mobile-first responsive, nav works without hover.
- Performance: globe must hold about 60fps on mid-range phones (cap dot count, pause when off-screen via IntersectionObserver).

## Left to the builder
Exact copy wording, dot density and land-mask resolution, marquee speed, breakpoints, whether the Edgar photo appears (default: small, in the About/contact area rather than the hero), and cleanup of unused dependencies from `package.json`.

## Open for Edgar
- Keep the reviews section? (Depends on whether those reviews are genuine and current.)
- Contact channels to show (phone number from the CV is not on the site today).
