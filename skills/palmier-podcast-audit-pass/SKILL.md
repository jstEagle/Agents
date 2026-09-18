---
name: palmier-podcast-audit-pass
description: "Audit a long Palmier Pro podcast in tracked ranges for camera choice, sync, audio, cuts, and unresolved edit notes. Use when the user requests a systematic episode review or cleanup."
---

# Podcast Audit Pass

Cover the requested timeline systematically and keep a record of what has actually been checked. An audit alone is read-only; make corrections when cleanup or editing is authorized.

Read the project's frame rate, track roles, camera mapping, and edit conventions. Do not assume 60 fps or reuse episode-specific transforms without checking the assets. Start near a reported timestamp, or divide a full pass into manageable ranges; 6,000 to 12,000 frames is a useful starting size when tool output permits it.

For each range, inspect the timeline, actual A1 transcript, and rendered preview. Check:

- Visible speaker, deliberate reaction/room shots, and top-track overlays.
- Source timing at A1 cuts and consistency with nearby synced clips.
- Appropriate local framing and transforms, including repeated overlays.
- Accidental linked audio, while preserving intentional music.
- Sentence joins, intro/outro boundaries, and user text-note issues.

Use `palmier-podcast-active-speaker` or `palmier-podcast-sync-hygiene` only when those problems arise. Listen to joins where possible; a still preview cannot establish clean audio. After a correction, inspect its transitions and update the affected range rather than redoing every already-verified section.

For a long pass, keep a concise Markdown ledger with project/fps, speaker-camera mapping, confirmed sync offsets, covered ranges, changed clip IDs, sampled frames, audio checks, and remaining issues. Preserve note clips unless their removal was requested.

Finish with all requested ranges accounted for and reported timestamps rechecked after the last relevant edit. Distinguish sampled visual coverage, audio review, and continuous playback. Do not call a full episode verified if ranges or required checks remain missing. Report the fixes and precise remaining gaps.
