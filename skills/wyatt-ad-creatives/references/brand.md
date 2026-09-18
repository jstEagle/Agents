# Wyatt brand contract — snapshot 2026-09-07

Sources in `/Users/justuswork/Documents/Work/lumin-products/wyatt`:

| Rule | Source |
| --- | --- |
| ABC Gaisyr Light headlines, Inter support text | `web/app/layout.tsx` |
| White #FFFFFF, ink #19191A, green #6FE567, pale green #E2FAE1 | `web/components/marketing/marketing-shared.tsx` |
| Original frog + custom letterforms, never type a substitute logo | `web/components/brand/WyattWordmark.tsx`, `web/public/wyatt-wordmark.svg` |
| Thin expressive black ink on white; generous space; one meaningful motif | `web/scripts/marketing-media/style.ts`, inkline v13 |
| Optional motif accents orange #FD4B30, purple #AD7EFF | same style source |
| Approved illustration reference | `web/scripts/marketing-media/style-anchor.webp` |

The bundled wordmark is the official public SVG. Fonts are copied from the existing product font and its compiled Inter Latin asset. Preserve the font licensing context; these assets are for Wyatt work. SVG exports outline type so the artwork renders consistently without installing fonts. Do not alter the logo, frog proportions, or pupil geometry.

Use Gaisyr for the main promise, Inter for labels, support, outcomes, and CTA. Keep green as an accent with dark text. Headlines should be legible at mobile feed size. No gradient backgrounds, gratuitous shadows, decorative dashboards, or tiny paragraph blocks. A large headline, one idea, one visual, one CTA is a useful starting point.

The three starter layouts are editorial (headline plus illustration), split (copy beside illustration), and outcomes (headline plus three concrete capabilities). Their dimensions and type sizes adapt to square, portrait, and story. They share a single logo/CTA system. Story uses conservative internal top/bottom margins, which must still be checked against the actual placement preview before launch.

If brand sources change, update this snapshot and the bundled assets deliberately, then rerender and review. Never silently replace a missing brand font with a system font.

## Ad-specific correction from Justus

The ad palette is white, black/ink, and exact green #6FE567 accents. Pale-green product surface tokens are not approved for these creatives. Do not use card containers or chips; keep open layouts and rounded dark CTA buttons. This explicit creative direction takes precedence over the broader product token inventory above.

## Supplied brand-ad references — 2026-09-07

Use the user-supplied white Wyatt ads as primary compositional references. Large Gaisyr, ample negative space, original logo at the bottom, one concise headline. Omit compulsory CTA and explanatory paragraphs. Supporting visual can be an existing provider mark, original frog motif, or a restrained real product crop. Colour from authentic provider marks is permitted. Do not expand the palette with invented tints. Product component fidelity alone does not establish advertising brand fidelity.

### Refinement
Do not repeat decorative frog rows beneath copy; retain the frog only in the canonical wordmark for these variants. The repository connectors/grok.svg is a simplified circle-and-slash placeholder; the ad renderer uses assets/grok.svg, sourced from https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/grok.svg and visually checked against the user reference.
