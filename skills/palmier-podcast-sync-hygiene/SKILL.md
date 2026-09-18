---
name: palmier-podcast-sync-hygiene
description: "Repair Palmier podcast camera timing, cut-boundary alignment, transforms, and accidental linked audio. Use for sync or framing defects, with project-specific offsets verified locally."
---

# Podcast Sync and Audio

Preserve A1 as the podcast mix. Camera overlays have `volume: 0`; remove their accidental linked audio. Preserve intentional intro music and other audio explicitly included in the project brief.

## Timing

Inspect the affected camera and underlying A1 clips, frame rate, playback speed, and nearby known-good sync. For ordinary 1x clips in the same frame domain, source position at timeline frame P is:

```text
audio:  a1.trimStartFrame + (P - a1.startFrame)
camera: cam.trimStartFrame + (P - cam.startFrame)
```

Account for speed or source/project frame-rate differences before using that arithmetic. If the camera crosses an A1 cut where the source offset changes, split it at the cut and retime only the affected piece. Do not stretch a camera across a discontinuity. Extend an existing synced clip when it ends too early, without covering the next intentional transition or exceeding source media.

## Framing

Match the camera's local approved look. For the same first Lab episode assets only, the known room transform was `centerX: 0.533`, `width: 1.091`, `height: 1.091`, `rotation: -2.445`. If static rotation is unsupported, use a hold keyframe. Verify framing before reusing these values elsewhere.

Justus overlays should match the nearby V1 clip. Earlier footage used width `0.866`; later sections used width `1.01`, height `1.166`. These are examples of local variation, not universal presets.

## Verify

After adding video, inspect returned linked-audio IDs and tracks, mute overlays, and remove only accidental audio. Recheck the local timeline and render before, at, and after the edited boundary. Confirm lip sync with playback where available; still frames alone cannot establish it. Record the corrected clip IDs, source offset, range, and evidence in existing audit notes.
