---
name: brand
description: "Create or refine a usable visual brand system: typography, color, logo direction, UI style, voice, and implementation tokens. Use for brand-system work or a requested brand overview, not isolated styling fixes."
---

# Brand

Turn the product's identity into a small set of decisions that work across its requested surfaces. Start from existing assets, the audience, references, and the intended deliverable. Infer routine choices; ask only for missing information that would materially change the direction.

## Define the system

- **Typography:** interface face, optional display face, fallbacks, roles, weights, line heights, and a usable type scale. Dense UI may suit a 1.125 or 1.2 ratio; 1.25 is a starting point, not a rule. Check long labels and mobile wrapping.
- **Color:** concrete HEX values for brand, accent, neutrals, surfaces, text, borders, focus, and semantic states. Check contrast and provide dark-mode values only when needed.
- **Logo:** wordmark/symbol relationship, small-size behavior, clearspace, and necessary variants. Describe direction unless an actual logo is requested; do not pass off an untested concept as a finished mark.
- **UI style:** density, spacing, radii, elevation, layout, icons, and motion. Show how controls, tables, navigation, and empty/error states use the same rules. Prevent layout shifts in dynamic states.
- **Voice:** clear vocabulary, label conventions, and a few useful examples such as a CTA, empty state, and error. Keep copy practical rather than expanding into unsolicited positioning strategy.

Prefer consistency and legibility over arbitrary novelty. Use existing fonts and components when they fit. Keep each decision concrete enough to implement.

## Deliver the requested form

For implementation, map the system into the repository's existing CSS variables, theme, and components. During project brand setup, create or update a concise root `brand.md` (or the established `design.md`) with the decisions, token locations, and relevant examples. Avoid duplicating token values in several maintained files.

For a requested visual overview, generate an actual overview image with the appropriate image tool. Show legible type specimens, labeled swatches, logo treatments, UI samples, and a few relevant applications in a restrained layout. Include exact known colors and fonts; inspect the result for text accuracy and consistency. A prompt alone is not the requested image.

Verify small-size readability, responsive text, contrast, focus and semantic states, and consistency across the surfaces in scope. Report decisions, deliverable links, and any unverified constraints without writing a generic brand book.
