---
name: ugc-editing
description: "Edit existing UGC footage in Palmier: select takes, tighten speech, compose talking head and b-roll, add captions, and verify the requested exports. Use for real or generated source footage."
---

# UGC Editing

Turn the supplied footage into the requested finished video. Preserve the message and natural speech while removing weak takes and unnecessary padding. Follow the requested aspect ratio, length, style, and number of variants; a single export does not complete a batch.

## Establish the edit

Inspect project settings, frame rate, existing timeline, and source media. For a new vertical social edit, 1080x1920 is a starting default; do not overwrite another requested format. Set the intended canvas before placing clips, then check it again because the first source can change the project aspect ratio.

Inspect A-roll overview and word timestamps. Read the speech in context before selecting retakes, false starts, filler, or dead air. Keep the best take, meaningful pauses, and the intended CTA. A word such as “like” is not automatically filler.

On a new timeline, add A-roll without a guessed track index and inspect the returned video/audio tracks. On an existing timeline, preserve existing edits and identify the correct track before placement. Calculate durations and trims in the actual frame domain.

## Tighten speech

Use transcript-indexed `remove_words` for speech edits. Prepare a coherent set of removals from the current transcript; after any edit, fetch fresh indices before further removals. Never reuse shifted indices. Choose tight or balanced joins based on how they sound.

Captions can block ripple edits with a sync-lock error. Preserve custom caption text/style before removing only the affected caption track when necessary, complete speech edits, then regenerate. Do not delete user caption work without a recovery path.

## Compose the footage

Choose the format from the role of the visual:

- Full-frame intercut for occasional supporting b-roll.
- B-roll above/talking head below when the visual demonstrates the narration.
- Talking head above/secondary visual below when narration carries the content.
- Floating head over a hero visual only when requested and supported by the current tools.

For overlays, use `add_clips`, not ripple-inserting b-roll into the speech track. Omit a guessed `trackIndex: 0`; it can overwrite A-roll. Inspect the created track and immediately mute linked b-roll audio so it cannot contaminate captions. Cover the intended overlay spans without unintended gaps or padding merely to fill a timeline.

Use `apply_layout` with existing clip IDs, pairing clips that actually overlap. For stacked layouts, use `top_bottom` with the selected top/bottom slots. Split or handle spans crossing multiple A-roll clips so every overlap is composed. Passing media references can create unwanted duplicate clips.

If layout fails, inspect overlap before changing transforms. Use manual crop/transform only when necessary, based on source dimensions and the desired frame; copied numeric presets can create bars or stretching. Check every affected clip and rendered transitions. A particular height value alone is not proof that a clip is accidental.

## Captions and delivery

Generate captions after speech timing is settled and pass `clipIds` explicitly for the intended A-roll. Default to natural case (`textCase: "auto"`); capitalization may require regeneration rather than a style update. `update_text` can restyle a caption group using its ID when supported.

Place captions clear of faces, important visuals, and platform UI. The split seam (`centerY: 0.5`) or a lower-third position (around `0.82`) can be starting points; inspect the actual result. Match the brand and requested style rather than always using gold, three-word groups, or pop animations.

Render samples through the edit and inspect joins, coverage, crop, duplicated visuals, title/caption overlap, and audio. Listen to edited speech when possible. Export the requested variants and verify each file's duration, dimensions, sound, and content. State any playback or export check that remains unavailable; do not equate a timeline preview with a verified export.
