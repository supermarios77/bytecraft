# Bytecraft (bytecraft.cc)

Website for a small software and machine learning research lab. Lab first, client work second.
Do not mention a city or country anywhere on the site. One exception (asked 2026-12-14): Terms names the law of England and Wales (no city).
No sibling angle, no named people, no hardware (dropped 2026-12-13).
Main action: explore a project. Then: subscribe, or "work with us".

## Stack
- Next.js, latest stable, from `create-next-app@latest`: TypeScript, ESLint, Tailwind CSS, App Router. Node 20.9+.
- This folder is not empty, so scaffold into a temporary folder and merge it in. Keep this file; if the scaffold adds AGENTS.md, keep both.
- Hosted on Cloudflare Workers via `@opennextjs/cloudflare`. Workers can't read `content/`, so pages are served as built (`open-next.config.ts`); `npm run preview` tests in Cloudflare's runtime.
- Content lives in the repo (Markdown/MDX plus images). Adding a project or note = one file plus images. No database, no CMS.
- Ask before adding paid services, analytics, or other third parties.

## Design
Direction "Stage", chosen 2026-12-13. It replaces the earlier grey-tile and ink-doodle look, which was rejected.
- One project owns the screen at a time: saturated colour field, cool white type (#f5f8ff), a huge Hanken Grotesk 900 name, a lit 3D object (three.js) in front of it.
- Stage colours live in `src/components/stage/themes.ts`; text must stay readable (tested). Warm colours were rejected: cool cobalt on the stage, dark page below. Exception (asked 2026-12-13): the how-it-goes folders are bright red, orange, yellow, green, and so are the About folders.
- The 3D objects are invented stand-ins until real designs or screenshots exist.
- Gradients and shadows are allowed. No Material Design, no card grids.
- Below the stage the home page is calm, to complement it: dark, near-black blue, a plain list, no 3D. Dark only: a light mode was built and removed (2026-12-15).
- Sound: only the easter egg blips, synthesised, and only after a click or tap. No background music (built and removed 2026-12-15), so no mute button.
- Home order: two floating white capsules as nav (wordmark left, links right), stage, statement, projects (On the desk / Shelved), how it goes (stacking panels), notes (hidden while there are no real ones), newsletter, footer.
- Built so far: home, /lab, project story, side quests (stacked colour bands), notes, note post, newsletter, about, hire us, support, privacy, terms, 404, all in this look with the same header and footer. Each inner page has its own world (see DESIGN.md), so green, red and yellow are allowed there. The old doodle components are removed; `public/sketches/` is unused for now.

## Routes
| Route | Old reference name (design/ folder removed) |
|---|---|
| / | home |
| /lab | lab (newest version of this page; it wins where other pages differ on header style) |
| /lab/[slug] | project-story |
| /side-quests | none (asked 2026-12-13) |
| /notes | notes |
| /notes/[slug] | note-post |
| /newsletter | newsletter, newsletter-states |
| /about | none (asked 2026-12-13) |
| /support | none (asked 2026-12-14) |
| /hire | none (asked 2026-12-14) |
| /privacy, /terms | none (asked 2026-12-14); cover every product; the Tasbihly addresses redirect here |
| /apps/tasbihly, /apps/pagepocket | tasbihly (no design for PagePocket); own plain header and footer |
| /apps/tasbihly/privacy, /terms | tasbihly-privacy, tasbihly-terms |
| /sixandout/privacy | none (asked 2026-12-24); the game's own policy, same look as /privacy |

Shared header and footer on all main pages (the two capsules). Tasbihly pages stay clean: no newsletter, no jokes.

## Projects
- Building: Altyzo (AI tools for SEO agencies)
- Shipped: Tasbihly (iOS prayer beads, about 47 downloads a day), PagePocket (iOS offline browser)
- Archive: Jobhi (food ordering), Tutee (language lessons), Linglix (tutoring), PandaBuddy (AI study companion), DoodleIt (sketch game)
- Do NOT publish the NFS Heat split-screen mod (pending legal review).

Statuses are unconfirmed. Ask before launch.

## Voice
Dry, sardonic lab notebook. Mock ourselves, never the reader. One joke per section at most. Facts before adjectives; admit what broke.
Support, legal and error messages are plain.

## Never invent facts
The mock-ups contain made-up or placeholder material. Mark such content `draft: true` and keep it out of production builds:
- all Lab Notes, the example newsletter issues
- screenshots, photos, dates
- the App Store link, and "Say hello" address (ask for them; hide the button until known)

The yellow warning banners in the mock-ups are not part of the design.

## Art
Sketches in `public/sketches/`. Other doodles are inline SVG stand-ins in the HTML; keep each in its own component so real drawings can replace them. Original characters only.

## Legal and support
- Support: support@bytecraft.cc
- bytecraft.cc may already serve App Store legal/support URLs. Ask for the exact list before any deploy; keep them working (same path or permanent redirect).
- Before writing Privacy and Terms, ask what Tasbihly collects, where data is stored, third-party SDKs, purchases and the legal name. Do not guess. Say plainly that drafts are not legal advice.
- The newsletter collects email addresses, so the site needs its own privacy page before signup goes live.

## Newsletter
One list, every two weeks, double opt-in. Email service not chosen: ask. Until one is connected, never show a success message in production; show signup as not open yet.

## Quality bar
Keyboard usable with visible focus, tap targets 44px+, WCAG AA text contrast, semantic headings, reduced motion respected, per-page title and description, social image, favicon.

## Not in the first version
Cat interactions, tappable beads, mini game, comic strips. Don't build until asked.
Built when asked (2026-12-14): swiping across the whole footer wordmark makes its letters fall, with synthesised sound; "Real bugs." in the footer lets out a bug to pop (a cartoon bug, never realistic: some people fear bugs) (they keep off the wordmark); spinning a home stage object too hard breaks it apart (not the Tasbihly beads).

## How to work
Plan first. Build in this order and stop for review after each: (1) setup, tokens, header/footer, home; (2) lab, project story, notes; (3) newsletter; (4) Tasbihly and legal; (5) checks and deploy. Run lint and build, and compare screenshots with `design/screens` at 375 and 1280, before calling a step done.
