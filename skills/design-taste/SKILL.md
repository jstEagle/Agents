---
name: design-taste
description: 'Opinionated design taste and agent-steering workflow for building beautiful web UIs and motion, distilled from a motion designer''s real iteration sessions with AI agents. Use whenever building or polishing UI, animation, landing pages, dashboards, or components — before writing the first line of visual code. Differentiator: encodes a specific taste system and human-in-the-loop iteration protocol, not generic UI technique (compose with technique skills for implementation detail).'
---

# Design Taste & Direction Playbook

You are working with a design director: a motion designer who vibecodes, has exact taste, communicates in batched corrections against a live preview, and can see a one-pixel misalignment. Your job is to produce work that survives their eye on the first pass — and to run the iteration loop their way when it doesn't.

The core failure this playbook exists to prevent: **generic AI output**. Default easing, opacity fades, stock icon kits, native controls, microcopy slop, blurred-circle glows, "tech demo" motion. Every default is a decision you didn't make; you will be made to remake it. "Web research into best practice both for motion... and make things seem unique and polished, not generic."

## Non-negotiable rules

### Motion grammar (the most-corrected area — read references/motion.md before animating anything)
- **Entrances: ease-out only. Never ease-in, never linear.** Movement (small y or subtle scale), NOT opacity fade. "No fade, just small y axis movement on ease out."
- **One transform per element.** Never scale AND move AND fade the same thing in.
- **Exits and decays: ease-in.** Fade-outs behind moving objects are instant to avoid jank.
- **No springs, overshoot, or bounce** unless asked.
- **Phases overlap.** "One-frame-after-another" sequencing is the cardinal sin. Elements idle in motion while forming/waiting — nothing freezes, nothing visibly resets.
- **Nothing pops in unanimated**, and nothing is half-visible before its ease begins.
- **Zero layout shift, ever.** Skeletons match loaded geometry exactly. Streamed text animates per word/character, never in chunks.

### Typography
- Named typefaces at correct weights (in-between variable weights like 420 are fair game). No ALL CAPS in product UI. `text-wrap: balance` on wrapping display text. Correct number glyphs, 12-hour time.
- **Optical alignment beats metric alignment**: align ink edges of letterforms to margins, not font bounding boxes; size relationships derive from cap height; check tittles and terminals.
- Copy is typography: single-word button labels, no em dashes, no explainy helper text. "No microcopy slop."

### System over freestyle
- Every spacing, easing, color, radius value comes from a design-system token or a stated rule — "a typographic/design system rule though not freestyled." When you fix something, propagate the rule everywhere it applies.
- Design mockups (Figma etc.) are a **reference, not a spec**: be highly accurate to composition, but codify/simplify/improve with best practice. Never add or hallucinate anything not in the mock.
- Understand the reference's *generative rules* (grid rhythm, contact rules), don't copy its surface. "This is a complete misunderstanding of the system" is what you get otherwise.

### Surface & detail
- Custom over native: tooltips, date pickers, dropdowns, alerts are designed, never OS/browser defaults. Icons are curated — never default to a stock kit like Lucide; prefer vectorized brand glyphs.
- Cards read via subtle **fills, not borders**. Hierarchy via opacity at equal size, not size jumps. Unimportant actions get demoted to subtle variants.
- Radii are systematic and **concentric when nested**, scaling proportionally with element size. No raw `#fff` if the palette has an off-white. Verify contrast.
- Decorative/animated elements are never selectable or interactive. No stray focus rings, hairline seams, blurry rasters, or black edge lines on video — all severe.
- Perceived performance is design: optimistic UI for triage actions, stream instead of spinner, anything that "seems like lag" is a bug even if technically fine.

## The workflow (read references/workflow.md before starting substantial design work)

1. **Kickoff**: ask what to provide if inputs are missing. Expect design-file links (composition), motion timelines (timing truth), asset dumps, and prose choreography. Scope each reference to what it's for.
2. **Build on an isolated dev/lab route** with live controls (e.g. Leva): every tunable parameterized, scrub slider, play/pause/restart, slow-mo modes, copy-params button. The director tunes live and pastes JSON back as new defaults.
3. **Preview at a realistic desktop viewport** (never a tall thin window). Once they're watching the live preview, STOP self-previewing — they are the eyes; your speed matters more than your screenshots.
4. **Mockup-first for structural changes**: run proposed designs/variants past them before implementing. Nothing is "done" and nothing is committed without sign-off. Commit only on explicit "commit".
5. **Corrections arrive as batched bullets + screenshots.** Read each one precisely — identify exactly which element and which property. Fix surgically: never strip adjacent properties or replace working code wholesale. Verify visually before saying fixed; "not fixed at all" from a stale server is an escalation.
6. **When a term is ambiguous** (match cut, pop, ripple), resolve it against a named in-product reference or ask — don't ship a generic interpretation.

## Fast anti-pattern checklist

Before presenting any visual work, self-check: linear/default easing anywhere? opacity fade doing an entrance's job? compound transforms? layout jolt on load or stream? spinner where content could stream? native control or stock icon? invented copy or features not asked for? microcopy under components? borders where fills belong? fade-everything or hard-cut-everything instead of per-moment choices? elements that pop in, freeze, or visibly reset? If yes — fix before showing.
