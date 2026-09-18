---
name: palmier-podcast-active-speaker
description: "Correct speaker-camera mismatches in a Palmier Pro podcast using the local transcript, track stack, and rendered preview. Use for wrong-speaker reports or an active-speaker editing pass."
---

# Podcast Active Speaker

Show the person speaking unless a room shot or reaction is intentional. Establish the local speaker/camera mapping; transcript letters can change across the episode.

Inspect the timeline, A1 transcript, and rendered preview around the affected span. Muted camera audio may still appear in transcript metadata, so identify the actual audible track. Higher video tracks can hide the correct camera below; rendered frames establish what viewers see.

Prefer the smallest correction: shorten an incorrect overlay, extend an existing synced camera, or remove an accidental overlay. Add a new muted camera only when the correct view is missing. Remove accidental linked audio and keep A1 as the podcast mix, preserving intentional music.

At a speaker handoff, allow a natural beat before switching rather than cutting mechanically on the first word. A one-to-five-second hold is an option, not a required delay. Room shots can cover short replies, cross-talk, transitions, or engaged reactions. For sustained answers, return to the speaker rather than hiding most of the answer behind the room shot.

Check source timing against A1 and nearby known-good clips. Use `palmier-podcast-sync-hygiene` if an overlay crosses an audio cut, needs retiming, or has inconsistent transforms.

Preserve user text-note clips. Re-render the corrected span and inspect transitions plus samples through the answer, not just one frame. Record changed clip IDs, frame range, and verification in the existing audit notes when present. State the exact range checked; sampled frames alone do not prove every frame or the audio join.
