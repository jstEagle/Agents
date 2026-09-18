---
name: wyatt-ad-creatives
description: "Produce a requested set of Wyatt campaign creatives using approved brand assets, deterministic typography, local renderers, and verified exports. Use for Wyatt ad production, not publishing or ad spend."
---

# Wyatt Ad Creatives

Create the requested creative family around one campaign promise. Track concept count and format adaptations separately so all requested variants are delivered.

Read [brand sources](references/brand.md) and the relevant [campaign guidance](references/campaigns.md). Use [the example brief](assets/example.json) as a schema, not a requirement to produce its 27 exports. Capture audience, problem, promise, evidence, destination, and first product value; distinguish assumptions and capability copy from measured claims.

## Visual direction

The approved direction favors white space, large light Gaisyr headlines, one idea, and the original wordmark as a prominent bottom sign-off. Square is a campaign default unless other placements are requested. Avoid card/chip wrappers, pale-green fills, and ads that resemble miniature landing pages. A button, screenshot, or supporting paragraph is optional. Use approved provider marks and supported connector claims.

Use [component-renderer guidance](references/components.md) for actual Wyatt Button/Wordmark and Tailwind fidelity. Inspect the campaign's destination styles rather than assuming the generic green CTA; the knowledge-base campaign uses dark 44px buttons with 12px radius and open content. Access only a permitted source checkout or approved assets, respecting repository restrictions.

## Produce and inspect

Hold copy fixed for a layout test or layout fixed for an angle test. Identify which dimension varies. Use deterministic final text and original logos; generated illustrations must not contain typography, logos, invented UI, or fabricated customer evidence.

The local scripts include `render-brand.mjs <wyatt-root> <campaign-artifact-base> <new-output>` and `render.mjs <brief.json> <new-output-directory>`. Select the renderer using its reference; do not run every renderer. Install missing dependencies with the skill's frozen lockfile when needed and write to a fresh output directory.

For product screenshots, capture the real permitted app through the required claimed-tab browser workflow. Do not draw a substitute UI. Review every crop, unique layout/copy combination, format, story safe area, and full-resolution export. Automated overflow/glyph checks cannot judge hierarchy or validate claims.

Deliver the brief, manifest, review sheet/index, and requested PNG/SVG files. Update `needs-review` only with actual visual, claim, destination, and placement evidence. Creative production does not authorize publication or spending.

Keep creative IDs for later result analysis. Compare acquisition or qualified activation with CTR, spend, reach, and frequency; Meta Ad Library longevity or delivery rank is not conversion proof.
