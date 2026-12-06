---
name: rox-motion-graphics
description: Turn a raw SaaS screen recording, clips, logos and props into a polished motion-graphics product demo (Instagram/LinkedIn/X/landing-page style), built in Remotion. Covers hook writing, word-by-word kinetic typography, 3D-tilted UI screens, virtual camera zoom/pan, cursor clicks, orb/glass/aurora brand visuals, zoom-through and match-cut transitions, beat-synced pacing, music/VO/SFX and the logo + CTA end card. Use when the user wants a "SaaS demo video", "product launch video", "motion graphics promo", "explainer reel", wants to turn a screen recording into an ad, or wants to analyze/copy the style of a reference motion-graphics video.
---

# Rox Motion Graphics — SaaS demo videos

This skill was distilled from a frame-by-frame study of three professional SaaS motion-graphics demos
(dark AI-interviewer 16:9 promo, vertical 9:16 AI-receptionist reel, light lavender 16:9 app promo).
The full per-second breakdowns are in [references/reference-breakdowns.md](references/reference-breakdowns.md).

The core insight: **these videos almost never play the raw screen recording as-is.** They rebuild the
product as crisp stills / recreated UI pieces, then move a *virtual camera* over them, one idea per
screen, every change landing on a music beat. Raw footage only appears for "proof" moments.

## Load alongside

- `remotion-best-practices` (router) → `remotion-create`, `remotion-markup`, `remotion-render`. Follow their rules
  (drive everything with `useCurrentFrame()` + `interpolate()`/`spring()`, no CSS animations, `staticFile()` for assets).
- `reanimate` when the user wants one specific animation copied exactly from a site/clip.

## Workflow

### 1. Intake — collect before building
Use [references/intake-checklist.md](references/intake-checklist.md). Minimum: raw recording(s), product name + logo,
one-line value prop, the pain it removes, 3–5 features in priority order, one proof (metric / testimonial / real footage),
CTA + URL, aspect ratio + length, music (licensed) and VO (recorded, TTS, or "music + text only").
If something is missing, propose a default and say so — don't block.

### 2. Analyze the raw material (and any reference video)
```bash
python ~/.claude/skills/rox-motion-graphics/scripts/analyze_video.py <video> --out <workdir>/analysis
python ~/.claude/skills/rox-motion-graphics/scripts/analyze_video.py <video> --out <dir> --zoom 12.2:1.6   # 10fps close-up of a moment
```
Gives: metadata, scene cuts, 2 fps timestamped contact sheets, optional close-up sheets, and (if `librosa` is installed)
BPM, beat grid, accent hits, loudness, voice presence. Read the contact sheets as images.
From the raw SaaS recording, pick the **exact timestamps** of each feature's best frame and export them as stills:
```bash
ffmpeg -ss 00:00:12.40 -i raw.mp4 -frames:v 1 -q:v 1 public/ui/feature-1.png
```
Crop tight to the panel that matters (`-vf crop=w:h:x:y`). Prefer 2× resolution stills so punch-in zooms stay sharp.
Keep 2–6 s raw clips only for proof moments (real user, live result, webcam, phone in hand).

### 3. Write the script (word budget ≈ 2–2.5 words/second)
Use the beat structure in [references/story-structure.md](references/story-structure.md):
**Hook (pain) → Turn → Brand intro → "Let me show you" → 3–5 Feature beats → Proof → Outcome/metric → Tagline → Logo + CTA → (creator outro).**
Every on-screen line is 1–5 words, sentence case, one accent word. Write VO and on-screen text as the same lines.

### 4. Lock music, then build a beat grid
Pick the track first (110–145 BPM upbeat electronic/house works). Run the analyzer on it to get BPM + beats.
Every scene boundary, text swap, zoom start and click lands on a beat (or half-beat for fast hook cuts).
`framesPerBeat = fps * 60 / bpm` (30 fps @ 125 BPM = 14.4 frames). Pacing rules: [references/pacing-audio.md](references/pacing-audio.md).

### 5. Storyboard as a table, then build
Write a table: `time | beats | visual | on-screen text | camera move | transition out | sfx`. Then build in Remotion with
the kit in [templates/rox-kit.tsx](templates/rox-kit.tsx) and the example in [templates/ExampleSaasDemo.tsx](templates/ExampleSaasDemo.tsx).
Technique → code recipes: [references/motion-techniques.md](references/motion-techniques.md).
Type and color system: [references/typography-color.md](references/typography-color.md).

### 6. Verify, then render on request
Open Remotion Studio and scrub. Then render a draft and run the analyzer on the output: cuts should sit on the beat
grid, no line stays on screen less than ~0.6 s per 2 words, nothing is fully static for more than ~1.5 s, text never
overlaps busy UI without a backdrop, safe margins ≥ 6% of the frame. Only run the final `npx remotion render` when the user asks.

## The 12 rules that make it look "pro"

1. **One idea per screen.** One short line *or* one UI focus — never a full screen of UI with a paragraph.
2. **Nothing is ever still.** Every scene has a slow continuous drift (scale 1.00→1.06, or a few px pan) under the main move.
3. **Words arrive one at a time**, fading from ~30% opacity + slight blur/rise to full, ~4–6 frames apart, synced to VO.
4. **Accent one word** per line (brand color, gradient fill, or glow) — usually the benefit word ("easy", "up?", "Replies").
5. **UI enters in 3D** (perspective tilt rotateX 25–40° + rise) then settles flat; then the camera **punches in** (1.6–2.5×) on the one control that matters.
6. **A cursor proves it's real**: it travels with ease-in-out, dips to 0.9 on click, the clicked element reacts, and the click *is* the transition.
7. **Alternate dark and light acts** to mark story turns (dark pain → light brand → dark demo → bright resolution).
8. **A recurring brand object** (orb, logo mark, glass pill) travels between scenes and carries the transitions.
9. **Transitions are motivated**: zoom-through into a card/letter, match-cut via the same object, blur-dissolve between words, burst of light on success. Plain crossfades are the fallback, not the default.
10. **Pace contrast**: hook ≤ 0.5 s per change, features 1–2.5 s, proof footage 4–6 s, logo hold 2–3 s.
11. **Cuts on beats, clicks on accents, a big hit on the logo.**
12. **End with brand + one CTA** ("Book Demo", URL) held long enough to read, then fade.

## Sound from Openverse (CC0)
`python scripts/fetch_sfx.py whoosh "button click" riser --out public/audio/sfx --n 2 --max-ms 1500` downloads CC0 sound effects (no API key,
page_size max 20 anonymous) and writes `CREDITS.json`. Place them with `<Sequence from={frame}><Audio .../></Sequence>` on the exact frame
(cue sheet at the top of the composition). For a real-sfx workflow see the `real-sfx` skill; for 9:16 portfolio-style framing see
[references/portfolio-reel-style.md](references/portfolio-reel-style.md).

## Companion skills and sound (read when relevant)
- [references/skill-router.md](references/skill-router.md): which skill when (rox / cinetic / real-sfx / reanimate / remotion).
- [references/sound-workflow.md](references/sound-workflow.md): Openverse vs cinetic vs real-sfx, cue sheet, levels, policy.
- [references/portfolio-reel-style.md](references/portfolio-reel-style.md): 9:16 portfolio reels.
- `python scripts/doctor.py` checks the toolchain; `demo/` has two finished 10 s examples with source.

## Output conventions
- Default 1920×1080 @ 30 fps (16:9); 1080×1920 for reels (scale text ~1.4×, keep content in the middle 80%); 1080×1350 for feeds.
- Project assets in `public/ui/`, `public/clips/`, `public/props/`, `public/audio/`, `public/brand/`.
- Composition props (product name, colors, lines, feature list) go in a Zod schema so the same video can be re-skinned.
- Never ship copyrighted music or someone else's logos/footage; ask the user for licensed assets.
