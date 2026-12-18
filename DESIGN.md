# bytecraft design system: Stage

As built on the home page. Other pages still wear the old look and should move to this.

## Idea
One project owns the screen: cobalt-family colour, a huge name, one lit 3D object. Everything below is calm and dark so the stage stays the loud part. No card grids, no Material, no warm colours (rejected by the owner).

## Colour (`src/components/stage/themes.ts`, contrast tested)
| Role | Value |
|---|---|
| type on stage and footer | #f5f8ff |
| page | #05070f |
| raised band, nothing else | #0d1222 |
| ink on page | #e9efff |
| muted on page | #98a2bd |
| Altyzo (also the footer, selection, step dots) | glow #6a63ff, field #4338e0, deep #2a21a8, accent #8b85ff |
| Tasbihly | #0b8791, #076973, #055058, #3fd6d0 |
| PagePocket | #1479e0, #0a5cc2, #06428f, #4ea8ff |

`field` carries large type, `deep` sits behind small type, `accent` is the dot on the dark page.

## Type
Hanken Grotesk only. Names and headings weight 900, tracking -0.035em to -0.04em, balanced. Body 16 to 20px, weight 400 to 500. No uppercase labels, no eyebrows.

## Layout
- Content width 1120px; side padding 20px, 48px from `md`.
- Section padding 80px, 128px from `md`.
- Lists use hairline rules (`border-current/15`), never cards. The newsletter letter is the single card.
- Pills for buttons and the navbar; 20px radius for the letter; 16px for row hover.

## Components
- **Navbar:** one fixed dark glass bar (2026-12-18), wordmark left, links right; "Hire us" is the one filled pill; phones get Projects, Hire us and a Menu.
- **Stage:** huge centred name with the object in front of it, line bottom left, button bottom right, tabs along the bottom.
- **Project row:** huge name, small live 3D object, floods with the project's `deep` on hover or focus.
- **How it goes:** four coloured file folders (bright red, orange, yellow, green with dark type; the one place warm colours are used) with staggered tabs and a sheet poking out, stacking as you scroll.
- **Footer:** cobalt, support button, large links, full-width wordmark.

## Motion
One authored moment: switching projects (colour wipe, letters, object spins in). Elsewhere only small answers to the pointer. Ease `cubic-bezier(.16,1,.3,1)`. Reduced motion turns it all off.

## 3D
Built in `models.ts` from primitives, no image or model files. Stand-ins until real screenshots or designs exist.

## Inner pages
Base everywhere: Hanken 900, the dark glass navbar, the cobalt footer. Each page then has its own world (classes in `globals.css`). The newsletter band appears on home only.
- **Projects:** a green cutting mat. Objects lie on it with yellow tape name labels; the shelved ones are in the drawer below.
- **Notes and note:** a lab notebook. Squared paper, blue ink, red margin, yellow highlighter..
- **Newsletter:** airmail. Red page, the letter in a striped envelope with a stamp, signup form inside.
- **Side quests:** a short dark heading, then one full-screen colour band per quest with a huge name and its own 3D object, stacking as you scroll. Dead ends go grey and are struck through.
- **About:** “About us”, readable top to bottom without clicking. Each chapter is an open bright file folder holding one sheet of paper; only the FAQ answers are tucked away. Copy is dry and funny.
- **Hire us:** immersive, no rules or borders. The first screen is the contact form on a cobalt stage: one huge question at a time, four in all, with a 3D object that changes at each step. Nothing else is on the page. The four objects (blocks, people, knot, paper plane) are its own. The bricks are a quiet toy: drag, drop, snap to the studs.
- **App pages:** the app’s own stage colour and 3D object, its name huge, then plain facts on the dark page. Own header and footer: no newsletter, no jokes.
- **Support:** plain dark page, no world and no jokes: the address, one row per shipped app, what to include. Linked from the footer.
- **Privacy and terms:** plain documents on the dark page, one narrow column (`components/legal.tsx`), no jokes. A dashed list of unconfirmed facts shows in development only.
- **Story:** `Poster` on the project's own colour. **404:** the same, gone grey.
