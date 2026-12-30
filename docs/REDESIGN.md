# Signature experience redesign (branch `feat/signature-experience`)

## Goal
A visitor who came to order a service should be impressed in the first 5 seconds, understand the four services
without repetition, and reach the request form in one click from anywhere.

## Inputs
1. Designer's PDF review (applied in the previous round; re-verified here).
2. Designer's voice note (8.5 min). Points that were missing or only half done:
   - Buttons and animated windows blend into the page background (hero, services, Hub).
   - Do not repeat "built / from our work" under the hero: state what we do once.
   - Services: four distinct shades; points shown visually; text under the animation must match the text beside it;
     "apps" reads wrong, call it systems; one consistent side and Arabic/English pattern.
   - Courses: smaller title, description under it, icon beside title, CTA names the channel ("Learn Golang").
   - Works page: REMOVE the header animation and the divider line.
   - Testimonials: no "original"/"course participant" labels, slider with arrows; add it to the nav (her suggestion).
3. Owner: restructure and redesign everything, strong planning, a hero that launches something (not a mini copy
   of this site), new icon style, new animated-window style, extra strong Arabic fonts, keep identity.

## Design system
- Palette: unchanged official tokens. Flat only (no gradients, depth, dark mode).
- Type: **Alexandria** (600-900) for display, **IBM Plex Sans Arabic** (400-700) for text. IBM Plex Mono stays for Latin.
- Motif: the 8-point star (two rotated squares, "khatam"), a nod to al-Khwarizmi's geometry. It is the AI/algorithm core
  in the hero, the icon accent and the section marker. Nowhere else.
- Buttons: every button has a 2px navy edge (or solid contrast fill) so it never melts into the band behind it.
- Band rhythm: navy hero → white services → sand works → navy process → cream courses → white opinions → sand Hub → navy contact.
- Icons: "tile glyphs": flat geometric blocks (navy/gold/white), heavy navy outline, one star accent.
- Window style: "workbench boards": dotted board, pieces that snap from dashed wireframe to solid, a named cursor pill,
  each service with its own shade and its own story.

## Home IA
1. Hero "launch pad" (navy): headline, pitch, two CTAs, launch sequence.
2. Services (what we do): 4 tabs → one panel (scene, specific copy, deliverables, stages, price factors, CTA that preselects the service).
3. Works: white cards, Mac dots.
4. Process: a flight path from idea to launch, filled by scroll.
5. Courses. 6. Opinions (track). 7. Hub. 8. Contact: service chips + form.
Nav order follows the page: home, services, works, courses, opinions, about, Hub. The offer band is removed (merged).

## Hero sequence (~14s loop)
Build → the four services arrive as rocket stages and dock (automation booster, AI core, system body, website nose)
→ countdown ٣ ٢ ١ → ignition and lift-off → orbit: each stage opens into a working thing (site, dashboard,
assistant, automation) wired to the star core → "مشروعك اتطلق" → reset.
Rules: stage chips link to the service; pause and replay buttons; paused off-screen; reduced motion shows the orbit frame;
aria-hidden art with a text description; no numbers or claims inside the art.

## Tasks and phases (commit + push after each phase)
- P0 plan (this file).
- P1 foundations: fonts, type scale, buttons, bands, headings. *Check: nothing uses the old font; contrast holds.*
- P2 hero launch pad. *Check: 320-1440, reduced motion, pause, no CLS.*
- P3 services console + 4 scenes + tile glyphs; delete the old build engine. *Check: #web…#ai-automations open the right tab; CTA preselects.*
- P4 home: works, process, courses, opinions, Hub, contact chips, nav. *Check: scroll spy, contact submit, keyboard.*
- P5 inner pages: works (no animation), services, courses, about, contact.
- P6 QA: typecheck, lint, build+verify-dist, axe, overflow, screenshots review, handoff.

## Open items for the team (not invented here)
Real starting prices; confirmation of service copy (stages, price factors, sample outputs).
