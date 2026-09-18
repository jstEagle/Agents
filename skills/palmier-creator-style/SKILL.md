---
name: palmier-creator-style
description: Edit existing footage in Palmier Pro in Justus's clean documentary creator style, with script-preserving take selection, oversized editorial titles, footage-filled text, event cutaways, and restrained sound. Use for SaaSathon-style ads, founder videos, and vlogs, or revisions to that treatment.
---

# Palmier creator style

Make the speaker and message feel immediate, confident, and human. Combine candid footage, clean cuts, plain white captions, a few oversized typographic beats, and relevant photos. Preserve an already-worked-out script. This skill captures the final SaaSathon treatment and the feedback that produced it; it is a starting style, not fixed copy, timing, music, or a promise of viral reach.

## Start from the actual edit

- Use the available Palmier MCP and inspect its current schemas. Confirm the active project and timeline, canvas, frame rate, media availability, and existing changes. Do not paste old IDs or tool payloads from a case study.
- For a new assembly, inventory every supplied take: part, duration, transcript, usable source ranges, visual/audio issues, delivery, completeness, and selection reason. Include photos, brand/design assets, and user-supplied sound. Distinguish extra discoveries from the requested folder.
- For a revision, start from the user's currently open approved timeline. Duplicate it before a substantial alternate treatment; retain the previous version. Do not rebuild an approved cut merely to apply this skill.
- Read [the visual and timing recipe](references/style-recipe.md) before styling. Inspect its reference frames. Read [the case study](references/saasathon-case-study.md) when interpreting preferences, rejected approaches, or continuing SaaSathon.

## Select delivery while preserving the message

Read transcripts and inspect the raw footage before ranking takes. Prefer a complete, confident delivery with accurate facts over a flashy incomplete take. Stitch phrases across takes when it improves delivery without changing meaning, cadence, or continuity. Remove false starts and redundant retries; retain meaningful pauses and natural personality.

If the user says all or most words matter, map the finished speech back to the intended script. Account for every meaningful sentence, date, offer, venue, qualifier, and CTA. Do not turn a full-message request into a short hook montage. Resolve unclear wording from audio/context; correct Justus and Lumin when transcription gets those names wrong.

When multiple variants are requested, deliver the requested count with genuinely distinct emphasis (documentary, type-led, people-led, camera-led, warm film are useful options). Maintain the required message in each. Keep a small version/delivery ledger; one polished variant does not complete a five-variant request. When feedback selects one variant, focus further changes on that selection.

## Apply the signature treatment

- Default short-form canvas: 9:16, 1080×1920, 30 fps, unless the source or destination calls for another format. Adapt the style to longer or horizontal videos; do not force the original duration.
- Plain bold white phrase captions sit low enough to leave faces readable, above destination UI. No pill, box, bouncing karaoke, or decorative outline by default. Use only enough shadow for contrast.
- Reserve oversized white type for the greeting, main action, important amount, and dates or equivalent key facts. **A big title replaces the small caption during its span.** Split captions at title boundaries; do not hide an adjacent qualifier that the title does not convey.
- For a punchy action line, show one word at a time on spoken boundaries. The last word can become a large cutout: full white canvas, live video visible only through bold letters. Use native footage-filled text when supported. Verify the word stays on one line and the white matte covers the whole canvas.
- For a stacked phrase, put each word on its own line, with the first words largest and later words smaller. Stagger entrances with speech and hold earlier lines when the composition calls for it. Preserve the hierarchy shown in the reference rather than copying its sketch texture automatically.
- Use real event activity as visual evidence: presenters with audience/context, teams building, mentors helping. Judge the vertical crop, not just the uncropped photograph. A close-up of someone at a laptop may fail to communicate an event.
- Use authentic supplied brand marks cleanly, without redundant text or an unnecessary plaque. Check dates on reused design assets. Do not transplant SaaSathon/OpenAI branding into unrelated videos.
- Prefer clean cuts, occasional modest reframing, and subtle forward movement on meaningful beats. Keep faces composed; avoid constant motion. Face tracking is optional when useful and supported—do not claim tracking if the edit only uses static or keyframed zooms.
- Keep skin natural and highlights controlled. Match sources gently. Convert HDR to an appropriate SDR working/export pipeline only when needed, preserving originals.

## Sound supports the picture

Dialogue carries the video. Use the user's chosen music and effect assets first. Keep the requested intro/source start, place music under the intended whole cut, and fade the ending cleanly. Set gain by listening to the actual mix; reference dB values are examples, not universal targets.

Effects should earn their place. For photo cuts, one tasteful user-approved shutter can be enough. Trim dead space, align the audible transient to the photo entrance, and add a short tail fade when needed. Associate each hit with its visual clip so later photo moves remain synchronized. Do not sprinkle generated blings, swishes, and impacts onto every headline.

If asked to turn all effects down a little, make a small relative adjustment (the reference used −3 dB per effect), preserving their balance and leaving music/dialogue alone. If effects are rejected, remove those effects from the timeline; do not regenerate near-identical replacements without direction.

For authorized generation, inspect readiness and the actual result. A listed asset or successful job is not proof that it plays or sounds good. If a job is stuck, inspect state and retry only when justified; avoid stacking duplicate paid jobs. User restart/recovery may be needed. Listen when a listening capability is available; if it is not, state that technical audio checks do not establish taste or audible quality.

## Work safely in a live editing session

Before each edit batch and final export, reread affected clips and current timeline state. Preserve user changes to photo timing, gains, logos, and layout. Patch only the requested properties. Use supported app tools; do not rewrite a live `.palmier` package or silently reset to a saved snapshot.

Keep source seconds, timeline frames, and clip-local keyframe offsets distinct. Derive timings from the current frame rate and word boundaries. Read tool descriptions for trim semantics; a field named trimEnd may mean removed tail, not an absolute endpoint. After reframing, check for old static crops combining with new layout.

## Verify and deliver

Inspect the rendered composite at the hook, each oversized title, cutout word, stacked phrase, key photo crop, logo, and CTA. Check frames immediately around title/caption transitions. Ensure each important spoken phrase remains conveyed and that no title produces a duplicate caption or unintended wrap.

Export through Palmier, await completion, and inspect the actual output. Use `scripts/check_export.py VIDEO --report REPORT.json` for portable metadata, complete decode, black-range detection, and loudness measurements; discover FFmpeg/FFprobe paths on the current host if not on PATH. Black ranges are review findings, not automatic defects, and loudness measurements are not listening approval. Recheck sound-to-photo timing after any user moves.

Deliver the editable timeline name, usable export, completed/requested variant count when relevant, and a brief account of the requested changes. Separate render completion, automated checks, visual inspection, and listening. Never claim user taste approval from numerical QA.
