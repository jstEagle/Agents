# Visual and timing recipe

These are measured settings from the accepted SaaSathon direction, verified on the active R4 timeline on 2026-09-14. Adapt to footage, words, aspect ratio, and platform. Palmier font sizes are native editor units, not final-output pixel sizes. Frame intervals below are end-exclusive at 30 fps. Coordinates are normalized from the top left.

## Plain captions and large headlines

Reference: HelveticaNeue-Bold, white. Plain phrase captions: size 28, center (0.5, 0.8); black shadow alpha 0.32, blur 3, offset Y 1. No background or outline. Inspect platform safe areas on each new delivery; position 0.8 is a starting point.

Large titles: bold white, no box, outline, or shadow; generally center (0.5, 0.47). The source is still visible behind ordinary titles.

| Beat | Frames | Font size | Height scale | Position |
|---|---:|---:|---:|---|
| HEY | 0–15 | 245 | 1.15 | .5, .47 |
| UC | 15–26 | 280 | 1.15 | .5, .47 |
| IT’S | 26–43 | 200 | 1.15 | .5, .47 |
| TIME | 43–47 | 180 | 1.15 | .5, .47 |
| TO | 47–52 | 240 | 1.15 | .5, .47 |
| BUILD | 52–70 | 170 | 4.5 | .5, .5 |
| $12K | 315–375 | 210 | 1.2 | .5, .53 |
| 25–27 | 630–720 | 172 | 1.2 | .5, .49 |
| SEPTEMBER | 630–720 | 62, tracking 2 | 1 | .5, .62 |

The very short TIME/TO holds follow this speaker's delivery. Do not assign these frame lengths to unrelated speech. Ordinary small captions are absent during these headline spans.

## Footage through BUILD

![Final exported BUILD treatment](images/build-cutout.jpg)

Native text uses footage fill: creation/edit tool `fillMode: "footage"` (timeline readback `textFillMode: "footage"`) with white style color. Check current tool support before calling. White covers the entire screen; video is visible only inside the glyphs. This is not an inverted video, difference blend, or white letters over video.

The tested final value was size 170, heightScale 4.5. Size 185 wrapped BUILD into two lines and was rejected during QA. Reduce width/font size to fit the whole word, then stretch vertically to make it dominant; inspect rendered output. For another word, choose its own width and hold time. Use a supported editable matte/mask alternative only if native footage fill is unavailable; inspect the result before claiming parity.

## Stacked Two / Weeks / From / now

![Final exported stacked title](images/two-weeks.jpg)

| Word | Frames | Font size | Center Y |
|---|---:|---:|---:|
| Two | 256–302 | 200 | .20 |
| Weeks | 269–302 | 150 | .40 |
| From | 280–302 | 110 | .60 |
| now | 288–302 | 75 | .77 |

All center X .5, bold white, heightScale 1.15. Lines build progressively and stay until the common endpoint. The preceding caption “in just” ends at frame 256; it is retained rather than dropped with the larger phrase. The user's sketch supplied the line hierarchy; the final edit kept white type over footage, not the sketch's black handwriting and border.

## Camera, photo, and brand treatment

Subtle selected punches used scale 1.12 → 1.18 across a clip with slight position adjustment to keep the speaker composed. This was keyframing, not verified face tracking. Most of the cut stays calm.

A-roll reference grade: exposure −.10, contrast .96, saturation .93, highlights −.20, shadows +.035, blacks +.025; warm highlights amount .012 / hue 41.634, cool shadows amount .018 / hue 186.34; temperature 6680. Photo reference: contrast .97, saturation .94, highlights −.10, blacks +.02, temperature 6620. These are source-specific values. Match skin and exposure by inspection rather than applying the temperature indiscriminately.

Pick activity, then crop for context. The final late-event photo shows a presenting team, audience, and screen. Fill the canvas without stretching people; clear an obsolete static crop before replacing it with a new layout, then inspect faces and edge subjects. Photo holds in this cut ranged roughly 1.1–2.7 seconds. A two-second final event photo supported the CTA, with darker exposure behind white branding and URL.

The OpenAI symbol appears on its spoken beat, using the authentic mark without duplicate “OpenAI” title/plaque. Use the actual new project's brand assets and current offer information.

## Sound example, not a preset

The final cut contains one user-selected shutter repeated at photo entrances: frames 134, 167, 396, 455, 1070, 1237. Each hit is six frames long, has a two-frame fade-out, and skips about the first frame of dead space in that specific source. Source energy/transient, not nominal duration, determined the edit.

Final hit gains: −10, −12, −12, −13, −10, −12 dB after the requested relative −3 dB reduction. Generated blings/swishes/shutters had been removed at the user's request. Do not treat those rejected assets as part of the sound palette.

User-selected Highway to Hell music began under the opening at a quiet level. Initial −25 dB was changed by the user to −20 dB, which was preserved. Final timeline music spans 0–1294 of 1297 frames, with a 36-frame ending fade and three source frames trimmed. The song and these offsets are specific to this project; future edits use the user's chosen bed and intended source start.

Final exported technical measurements: H.264/AAC, 1080×1920, 30 fps, BT.709, 43.233 s, −17.42 LUFS, −1.20 dB true peak, full decode successful, no detected black ranges. These measurements describe that export; they are not a universal mix target or evidence of a listening pass.
