# Portfolio / talking-head reel style (learned from 3 vertical reels, 27-48 s, 94-125 BPM)

Format: 9:16, cut every 0.5-1.5 s (~20 hard cuts per 45 s), person stays on screen, graphics are *layered on* or *swapped in*.

## Framing
- **Subject stays big and centred**; type sits on the chest/lower third or top 20%, never covers the face.
- **Cut-out person** (background removed) on a flat pastel or white ground, with a soft floor shadow, shrinks as UI cards enter.
- **"Raw vs Edit" split**: two phone-shaped cards side by side, left desaturated + slightly rotated in 3D, right in colour.
- **Phone card as a stage**: a rounded 9:16 card tilts in (rotateY -35deg, rotateX 14deg, rise 300px) then settles flat; UI is rebuilt inside it.
- Colour acts change every 2-4 s: warm yellow gradient -> cream/white -> pure dark -> saturated blue. A solid-colour flash is the cut.

## Type
- **Mixed pairing**: heavy grotesk (Inter 800, tracking -0.04em) + *serif italic* (Instrument Serif) for the emotional/benefit word, ~1.18x bigger.
- Words arrive one by one: opacity 0.15 -> 1, blur 14 -> 0, rise 0.22em, 5-6 frames apart. Exit = blur-out + scale up.
- Swap words in place (single / advice / to / any / video / editor) with a blur dissolve; a gradient or blue accent on 1 word.

## Motion
- Every UI widget is *operated*: toggle slides + colour flips, segmented control pill slides, chart line draws, task rows spring in.
- Punch-in (1.0 -> 1.35x) on the control being used, then settle; slow 1.00 -> 1.06 drift under everything.
- Zoom-through / blur-whip between acts; match-cut by object (toggle -> button -> chart).
- Beat grid: analyze_video.py gave BPM 94 / 117 / 125 and accents fall on cuts. Build with makeBeat(fps,bpm).

## Sound (see scripts/fetch_sfx.py - Openverse CC0)
whoosh on card entries/exits (-6 dB), pop per word, toggle/click on the interaction frame, riser 1-2 s into the turn, one impact on the brand hit,
click on the CTA. Previews are 128 kbps mp3: ok for reels; keep `CREDITS.json` next to them.
