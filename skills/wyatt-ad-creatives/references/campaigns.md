# Brief and experiments

The example JSON is the input contract. Required fields: `id`, `audienceHypothesis`, `promise`, `offer`, `landingUrl`, `landingMessage`, `activationEvent`, `evidence`, `cta`, `eyebrow`, `support`, `outcomes` (three), `angles`, `layouts`, `formats`. Each angle has an `id`, headline, and `evidenceIds`. Evidence entries have an `id`, `claim`, and `source`. IDs use lowercase letters, numbers, and hyphens.

Use `offer: "No promotional offer"` when no current offer is verified. If an offer is intended to appear in artwork, put the approved wording in `support`; the renderer does not invent offers or append the brief metadata to the image. All shared support/outcome claims must be covered by the evidence ledger as well as each angle's claims. Optional `illustration` is a local PNG/JPEG/WebP path relative to the brief. Artwork should have a white background, be reviewed, and contain no logo or copy.

Each angle may optionally override `support` and `outcomes` (three strings) for a coherent message treatment. When using those overrides, compare the complete message treatment rather than attributing the effect solely to its headline.

Available layouts: `editorial`, `split`, `outcomes`. Formats: `square` (1080×1080), `portrait` (1080×1350), `story` (1080×1920). An unchanged angle across layouts tests composition; angles within one layout test messaging. Formats are delivery adaptations, not independent hypotheses. Do not change an offer, audience, image, and headline simultaneously and attribute the result to one factor.

The renderer checks the entire matrix before writing output, refuses an existing output directory, embeds assets, converts typography to paths, and exports a content-hashed manifest. It does not automatically shrink copy until it fits. Rewrite copy on overflow. Campaign IDs plus angle/layout/format and a content hash identify each exported asset; UTM content uses that ID. All renders are drafts pending review.

## Review rubric

- **Message:** A viewer can repeat the promise after a glance. The problem is recognizable to the stated audience hypothesis. Copy is specific without unsupported certainty.
- **Brand:** Original logo, correct fonts, restrained palette, one coherent illustration style.
- **Craft:** Balanced white space, deliberate line breaks, clear CTA, no clipped glyphs or awkward short final lines; readable at 25–33% size.
- **Proof:** Evidence supports all claims. No invented numbers, integrations, testimonials, discounts, or interface features.
- **Funnel:** Destination and actual landing headline/offer agree with the ad. Activation event measures first meaningful value. Example event names are proposals, not proof of instrumented analytics.
- **Placement:** Inspect each crop in the current platform preview. Ensure interface overlays do not cover copy or CTA.

Record each reviewer's verdict, issues, and corrections alongside the manifest. A contact sheet is a decision aid, not approval. Rendered SVG title/description preserve readable copy for accessibility, while visible typography is outlined.

## Results

Join platform data by creative ID and retain objective, audience, placement, dates, budget, spend, impressions, clicks, qualified activations, acquisitions, and attribution window. Report uncertainty and sample size. A low-CTR creative can still acquire better customers. Keep format-level results separate before aggregating concepts. Competitor ad-library observations are inspiration; never label these generated candidates proven winners.
