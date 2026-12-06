# Pacing, music, VO and SFX

## Measured in the references
| Video | BPM | Beat | Avg time per idea | Longest scene | Cuts on beat |
|---|---|---|---|---|---|
| Dark AI-interviewer 16:9 | ~125 | 0.48 s | ~1.6 s | 6.3 s (real footage proof) | yes, within 1 frame |
| Vertical receptionist 9:16 | ~144 | 0.42 s | ~1.6 s | 3.3 s (problem text) | yes |
| Lavender app 16:9 | ~110 | 0.54 s | ~2.0 s | 4 s (screen-in-scene) | yes |

Music bed sits constantly between −14 and −20 dB (heavily compressed, no quiet dips) and the **loudest moment
is the logo/outro hit (≈ −7 dB)**.

## Speed map (fast vs slow)
| Section | Speed | Text change | Camera |
|---|---|---|---|
| Hook / pain | Fast | every 2–4 frames per word, new line every ~1 beat | jittery collage, fast fly-ins with motion blur |
| Turn | Snap then hold | hard cut on beat, hold 2–3 beats | none / light rising |
| Brand intro | Medium | 1 line per 2–3 beats | object glides, slow scale |
| Features | Medium-fast | 1 feature per 3–5 beats | tilt-in (8–12 frames) → hold → punch-in on beat |
| Proof footage | Slow | label only | slow push (scale +5% over the whole clip) |
| Outcome dashboard | Medium | — | pan/zoom move every 2 beats, eased |
| Metric | Medium | counter runs 0.8–1.2 s | float |
| Logo / CTA | Slow | hold ≥ 2 s | very slow push, then fade 0.5 s |

## Beat grid in Remotion
```ts
const fpb = (fps * 60) / bpm;          // frames per beat
const beat = (n: number) => Math.round(n * fpb + offsetFrames); // offsetFrames = first beat time * fps
// <Sequence from={beat(8)} durationInFrames={beat(12) - beat(8)}>
```
Get `bpm` and the first beat time from `scripts/analyze_video.py <music.mp3>`.

## Easing vocabulary
- Entrances: expo-out `Easing.bezier(0.16, 1, 0.3, 1)` (fast start, soft land), 10–18 frames.
- Camera moves: `Easing.bezier(0.65, 0, 0.35, 1)` (in-out), 15–30 frames.
- Pops / clicks: `spring({ fps, frame, config: { damping: 12, stiffness: 180 } })` for slight overshoot.
- Exits: ease-in `Easing.bezier(0.7, 0, 0.84, 0)`, short (6–10 frames) — exits are faster than entrances.

## Audio layering
1. **Music** — full length, fade in 0.2 s, fade out under the final 1 s; duck −6 dB under VO.
2. **VO** — lines placed so the first word lands on a beat; word reveals follow VO word timing (use `remotion-captions` to transcribe for word timestamps).
3. **SFX** (−10 to −16 dB): soft whoosh on zooms/fly-ins, click on every cursor click, pop on chips/avatars, riser into the turn, impact/hit on the logo.
   Remotion has ready SFX URLs (see `remotion-markup/sfx.md`): `whoosh.wav`, `whip.wav`, `mouse-click.wav`, `switch.wav`, `ding.wav`.
