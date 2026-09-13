---
name: brand
description: Create a visual brand system for a digital product, app, website, or interface. Use when the user asks to define or improve typography, type scale, colour, logo direction, UI style, spacing, border radius, shadows, motion, layout patterns, tone of voice, design tokens, or visual brand overview images.
---

# Brand

Use this skill to turn a product idea or existing interface into a distinctive, usable brand system. Focus on five practical pillars: Typography, Colour System, Logo, UI Style, and Tone of Voice.

## Operating Principles

- Treat the visual brand as a reusable system, not a moodboard.
- Start with typography, colour, logo, UI style, and voice before decorative details.
- Prefer a small set of strong rules over broad, subjective guidance.
- Make the interface feel polished through consistency, hierarchy, rhythm, and restraint.
- Avoid generic digital-product sameness: vague gradients, decorative blobs, one-note palettes, and arbitrary style choices.
- Design for real screens: small sizes, dense states, responsive layouts, and accessibility.
- Good systems still need taste, UX judgment, and iteration; AI accelerates exploration and consistency but does not replace design judgment.

## Workflow

1. **Gather Visual Context**
   - Product name or working name.
   - Product type and primary surfaces: app UI, website, docs, deck, emails, etc.
   - Existing assets: logo, colors, typography, screenshots, site, deck, or repo.
   - Visual references or styles to avoid, if available.
   - Required output: design direction, tokens, UI implementation, visual audit, or all of them.

   If context is missing, ask at most 3 high-leverage questions. If the user wants speed, state assumptions and proceed.

2. **Typography**
   Specify typography as a working system:
   - Interface typeface for UI clarity.
   - Display typeface only when it adds recognizable character.
   - Fallback font stack.
   - Type scale: a selection of type styles used across the product to ensure consistency.
   - Type roles for headings, body, captions, labels, metadata, buttons, inputs, and navigation.
   - Line-height and font-weight rules.
   - Letter spacing rules; keep default tracking unless there is a specific reason.
   - Usage examples for product UI and public-facing surfaces.

   A 1.25 type scale is common: each step is 1.25x larger as size increases. Use 1.125 or 1.2 for denser interfaces and 1.333 for more editorial or expressive systems. Do not scale font sizes directly with viewport width. Ensure long words, button labels, and dense UI text fit on mobile.

3. **Colour System**
   Build a screen-ready colour system:
   - Primary brand colour.
   - Secondary or accent colours.
   - Neutral ramp for backgrounds, surfaces, borders, and text.
   - Product UI colours optimized for legibility.
   - Semantic colours for success, warning, danger, info, focus, and selection.
   - Dark mode guidance if relevant.

   Check contrast for text, controls, focus states, and semantic states. Avoid palettes dominated by variations of one hue unless the product explicitly calls for it.

4. **Logo**
   Define practical logo direction without over-investing in custom mark work:
   - Logo type: wordmark, symbol, lockup, app icon, or favicon.
   - Small-size behavior: what must remain recognizable at favicon/app-icon scale.
   - Shape language and proportions.
   - Typography relationship to the broader type system.
   - Colour variants: full colour, monochrome, dark mode, reversed, and icon-only.
   - Clearspace and minimum-size rules.
   - Avoid copyright-risky similarity to known marks.

   If generating a logo is not requested, describe the direction and constraints rather than inventing a final mark.

5. **UI Style**
   Specify the rules that make screens feel coherent:
   - Overall feel: quiet, sharp, playful, premium, technical, editorial, utilitarian, expressive, etc.
   - Visual principles: 3-5 rules that explain how the system should behave.
   - Density: compact, balanced, spacious, or immersive.
   - Spacing: a repeatable spacing scale for gaps, padding, sections, stacks, and component internals.
   - Border radius: a radius scale for controls, cards, panels, media, tags, and app-level containers.
   - Shadows: elevation levels, shadow softness, opacity, direction, and when to use borders instead.
   - Motion: timing, easing, hover, pressed, loading, transition, reveal, and reduced-motion behavior.
   - Layout patterns: grids, max-widths, columns, gutters, sidebars, split panes, toolbars, stacked forms, dashboards, and responsive breakpoints.
   - Borders, dividers, elevation, overlays, and focus rings.
   - Button, input, card, table, navigation, modal, toast, and empty-state treatment.
   - Icon style and stroke weight.
   - Screenshot, illustration, chart, or imagery treatment if needed.

   Define stable dimensions for fixed-format UI elements so hover states, loading states, labels, and dynamic content do not shift the layout.

6. **Tone Of Voice**
   Define voice as part of the product experience:
   - Voice principles for interface, onboarding, empty states, errors, docs, and public-facing surfaces.
   - Vocabulary to use and avoid.
   - Capitalization, punctuation, sentence length, and label style.
   - Sample headline, subheadline, CTA, empty state, error message, and onboarding line.
   - One sentence explaining how the product should sound in use.

   Keep copy clear and usable. Do not add broader brand strategy unless the user explicitly asks for it.

7. **Translate To Design Tokens**
   When implementation is requested, generate practical tokens and component guidance:
   - CSS variables or Tailwind theme values.
   - Type scale, line heights, font weights, and font stacks.
   - Spacing, border radius, shadow, border, z-index, layout, and motion tokens.
   - Colour tokens for brand, surface, text, border, focus, success, warning, danger, and info.
   - Component-level usage rules for common UI elements.
   - Product and public-facing examples showing how the same system adapts across surfaces.

   If the repo uses an existing design system, customize that system instead of replacing it.

8. **Create A Root Brand Document**
   As part of initial brand setup in a project, create or update a compact Markdown file at the project root. Prefer `brand.md`; use `design.md` only if that better matches the repo.

   Keep it short, useful, and easy for future agents to load. It should include:
   - Brand feel: 3-5 principles describing how the product should look, feel, and behave.
   - Typography: font stack, type scale, key roles, weights, and line-height rules.
   - Colour system: primary, accent, neutral, UI, and semantic tokens with HEX values.
   - Logo: lockup/icon/favicon guidance, small-size rules, and colour variants.
   - UI style: spacing scale, border radius, shadows, motion, layout patterns, and component feel.
   - Tone of voice: short principles plus a few examples for labels, empty states, errors, and CTAs.
   - Implementation notes: CSS variables, Tailwind theme values, or links to the files where tokens live.

   Do not make this a long brand book. Aim for a compact working reference that preserves the design system for future context.

9. **Use Existing Systems And References**
   Prefer adapting proven foundations when they fit the product:
   - Open source design systems: shadcn/ui and Material Design.
   - UI style visualizers: tweakcn or similar tools for exploring token changes.
   - UX references: Laws of UX for interaction and usability checks.
   - Typeface sources: Fontshare, Open Foundry, and Google Fonts.
   - Figma or design-token workflows when the user needs a more formal design system.

   Keep UX quality in scope: consistent UI is not enough if the journey is confusing. Check navigation, primary actions, empty states, loading states, and error recovery.

10. **Generate A Brand Overview Image**
   When the user asks for a picture, image, visual board, brand overview, or design overview, create a single polished overview image that shows the system at a glance.

   Include whichever panels are relevant:
   - Logo lockup, icon, favicon, and small-size examples.
   - Typography specimen with the type scale, font names, roles, weights, and sample text.
   - Brand colours with large primary swatches and smaller secondary swatches.
   - Product/UI colours with neutral, text, border, interactive, background, and semantic swatches.
   - UI style samples showing spacing, border radius, shadows, controls, cards, tables, and layout patterns.
   - Motion notes as short labels or storyboard frames if motion is part of the system.
   - Tone of voice samples for headline, CTA, empty state, and error message.
   - Applied mockups such as website hero, app screen, social post, deck slide, email, poster, merch, or signage.

   Visual direction for the image:
   - Use a clean editorial board layout with generous margins, clear section titles, and a restrained grid.
   - Prefer white, off-white, or brand-coloured backgrounds unless the brand calls for dark mode.
   - Show real swatches with names and HEX values; include RGB/HSL only if useful.
   - Make applied mockups feel specific to the brand, not stock placeholders.
   - Keep text legible at the final image size.
   - Avoid clutter: one overview image should communicate the system, not document every rule.

   If using an image generation tool, write a prompt that names the product, describes the five brand pillars, specifies the board layout, lists the exact colours and typography if known, and asks for a high-resolution brand/design overview board with labeled sections and applied mockups.

11. **Validate**
   Check the system against these questions:
   - Is the typography legible and hierarchical across screen sizes?
   - Is the type scale consistent and appropriate for product density?
   - Does the colour system support accessibility and clear states?
   - Does the logo direction work at small sizes and across colour modes?
   - Are spacing, border radius, shadows, motion, and layout patterns consistent?
   - Are primary actions, user journeys, empty states, and errors intuitive?
   - Does the tone of voice match the product UI without getting in the way?
   - Does the visual system work across product UI, website, social posts, decks, docs, and emails?
   - Does it remain legible and recognizable at small sizes?
   - Can the system be implemented with tokens instead of one-off styling?
   - Is there a compact root `brand.md` or `design.md` that future agents can use as design context?
   - Does it avoid common generic UI tropes unless they are intentionally chosen?

## Output Format

For design-direction requests, return:
- Typography
- Colour system
- Logo
- UI style
- Tone of voice
- Validation notes

For implementation requests, also return:
- Design tokens
- Root brand document path, usually `brand.md`
- Component guidance
- Example UI or public-facing treatments
- Files changed or generated, if applicable

For image requests, also return:
- Brand overview image prompt or generated image
- Notes on which brand-system elements are shown

Keep the output concrete. Prefer named decisions and usable values over broad taste words.
