# LinkedIn image style

Use this direction for Justus's LinkedIn images unless the current request says otherwise. The goal is a clear, characterful editorial illustration of the post's actual subject. It should feel drawn with care, not assembled from generic marketing components.

## Visual references

Inspect the appropriate local image before generating. Pass it to imagegen as a **style reference only**, keeping the new post's content distinct:

- `../assets/computers-reference.png`: baseline for practical posts. Precise isometric computer hardware, restrained colour, confident outlines and generous spacing. Justus explicitly liked this computer illustration; the saved version includes the corrected solid background.
- `../assets/agent-bureaucracy-reference.png`: example for comic posts. Small terminal-window characters, dry bureaucratic humour and a visible permissions punchline. Preserve the same drawing language while allowing a busier scene when the joke needs it.

Resolve these paths relative to this guide. These are visual references, not layouts or slogans to copy into every post.

## Drawing language

- Fine near-black technical ink outlines; consistent shallow isometric perspective when it helps show the objects. Credible hardware proportions, clean silhouettes and sparse hatching or stippling.
- Warm-white object surfaces against a **fully opaque warm light-grey background**, approximately `#EAE8E0`, covering every pixel. Earlier transparent backgrounds were explicitly rejected. Keep the objects distinguishable from the background.
- Restrained cobalt or electric-blue accents for screens, selected passages, title bars or the main point. Near-black and warm neutrals do most of the work.
- Flat editorial illustration with a little hand-drawn warmth. Avoid glossy renders, strong gradients, glows and photorealistic stock scenes.
- Generous margins and clear hierarchy. Use a single scene or a tightly related group of objects, with one immediately readable idea. Scale complexity to the post rather than forcing every image to be sparse.

## Choose a concrete idea

Show things actually named or strongly implied by the post: laptops, mini computers, terminal windows, instruction files, conversations, drafts, folders, selected text and permission controls. The image should make sense beside the opening lines without a separate explanation.

For satire, literalise the absurd escalation with small visual jokes. Terminal-window characters can organise a bureaucracy or carry a report when the post is about agents doing exactly that. Keep the payoff easy to see, such as a large locked channel window beside the single report. Don't force mascots or humour into practical posts.

Rejected directions in this session:

- Generic typography posters dominated by huge headlines, split panels or equations. Type alone is not a substitute for an illustration.
- Overly indirect photographic metaphors: a writer's notebook, a corridor of identical doors, photo contact sheets and a power strip. The user wanted a middle ground grounded in the actual computing subject.
- Transparent cutouts, stock AI imagery, decorative card grids, unrelated symbols and visual clutter.

## Text in the image

Default to minimal text. Small functional labels such as `write-like-me.md`, `report.pdf`, `# reports` or `permission denied` can carry the idea. Use accurate, readable lettering and avoid tiny fake prose.

A short headline is optional when it strengthens a specific composition, as in the computer reference. Don't repeat that headline treatment on every image. Don't cram the whole post into the image or invent statistics. Keep any illustrative arithmetic explicitly hypothetical and mathematically correct.

## Prompt starter

Adapt the concept and composition rather than mechanically copying this prompt:

> Create a square editorial technical illustration for this LinkedIn post: [post or precise summary]. Show [concrete subject and one visual idea]. Use the attached image only as a style reference: refined near-black ink outlines, credible shallow isometric objects, warm-white surfaces, sparse crosshatching and restrained cobalt-blue accents. [Composition and hierarchy.] [Optional character details if the post is comic.] Leave generous breathing room. The ENTIRE background must be solid opaque warm light grey #EAE8E0, edge to edge, with no transparency. Text only: [exact necessary labels, or none]. No generic marketing poster, glossy 3D, glow, stock photography, unrelated metaphor, decorative UI cards, watermark or copied reference headline.

## Finish and verify

Use the imagegen skill and the available built-in image generation tool. Inspect the actual result for composition, readability, correct labels, sensible object geometry and the connection to the post. Check that the background is opaque, not merely displayed against a light preview. If the file has alpha, inspect its values rather than assuming transparency from the channel alone.

Save the selected image in the task's user-facing output directory and show it inline when useful. Keep edits non-destructive. Image creation does not authorise publishing or scheduling, and approval of one example does not override later user feedback.
