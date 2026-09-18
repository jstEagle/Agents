# Render actual Wyatt components

Use `scripts/render-components.mjs <wyatt-root> <brief.json> <new-output-directory>` for campaigns that need direct design-system fidelity. It imports the repository's Button and WyattWordmark without modifying application code, bundles React server rendering, compiles the emitted classes with the repository's Tailwind compiler, and exports 1080×1350 PNGs from an isolated offline headless Helium process. No server or user browser profile is used.

The repository must have its React, esbuild, @tailwindcss/node, and Playwright dependencies installed; Helium is expected at `/Applications/Helium.app/Contents/MacOS/Helium`. This renderer uses real HTML/CSS, not SVG approximations of components. It produces per-ad HTML source, PNGs, a gallery, five review sheets for the 20-ad batch, and a manifest. No SVG output is claimed for this mode.

Use `assets/knowledge-base-components.json` as the campaign-specific input example. `creatives` contains the explicit batch: each entry needs a unique slug `id`, a readable `name`, a two-line `headline`, short `support`, a realistic sample `question`, a `layout`, and `evidenceIds`. This starter batch renderer currently requires exactly 20 entries. Layouts are `connect`, `benefits`, `contrast`, and `question`. The knowledge-base visual treatments are specific to that campaign; adapt their content deliberately for other products rather than reuse their claims.

The component templates live in `assets/component-ads.tsx` and `assets/component-ads.css`. Any HTML/CSS presentation changes should be followed by rendering the whole batch and inspecting all review sheets. Automated checks verify button height/radius, real component slots, font loading, and visible-element overflow. Those checks do not replace a visual review.

At 540×675 CSS pixels, the Button uses the campaign page's actual 44px height, 12px corner radius, black fill, white text, and 24px horizontal padding. Export at device scale 2 produces 1080×1350 pixels. The user rejected cards, chips, and pale-green fills for ad creative. Keep content unboxed: use typography, spacing, thin ink rules, and #6FE567 accents on white. Do not introduce Card/Badge components just because they are in the design system.

Diagrams and sample questions are conceptual campaign graphics, not product screenshots, recorded answers, or testimonials. Never label them as live product proof. For actual UI demonstrations, capture the real app first.

## Product-led campaign layouts

Set `productMode: true` and use `editorial` or `anchored` layouts with a reviewed screenshot data URI. `product-ads.tsx` uses the real Button and wordmark. Capture the authenticated app first; only crop safe example content. One headline, one supporting sentence, one CTA directly underneath, one screenshot below. Omit extra category labels, diagrams, chips, and card stacks. Use original white, ink and #6FE567; no pale-green substitutes. The renderer decodes images before capture. Keep raw workspace captures outside deliverable packages. Record crop provenance and inspect all variants.
