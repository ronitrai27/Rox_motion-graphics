# rox-motion-graphics

An agent skill (Claude Code, Codex, Cursor...) that turns screen recordings, logos and ideas into beat-synced motion-graphics videos in Remotion,
with real sound effects. Includes a video/beat analyzer, a Remotion kit, an Openverse sound fetcher and two finished 10 s demos.

## Install (npx)
```bash
# the skill (global, Claude Code)
npx skills add ronitrai27/Rox_motion-graphics -g -a claude-code -y
# companions (recommended)
npx skills add remotion-dev/skills -g -a claude-code -y      # Remotion rules
npx skills add Leonxlnx/cinetic -g -a claude-code -y         # director's method + motion library + licensed sfx/music
# other agents: change -a (codex, cursor...). Project-only install: drop -g.
```
Manual: `git clone https://github.com/ronitrai27/Rox_motion-graphics ~/.claude/skills/rox-motion-graphics`, or copy this folder to `~/.claude/skills/rox-motion-graphics`. Then `python ~/.claude/skills/rox-motion-graphics/scripts/doctor.py`.
Needs Node 22+, Python 3, ffmpeg (`pip install imageio-ffmpeg` is enough), optional `librosa`. `real-sfx` is a separate skill (not bundled); install it yourself if you have it.

## What is inside and when to use it
| File | Use it when |
|---|---|
| `SKILL.md` | The agent reads it automatically for "make a SaaS demo / promo / reel" requests: the 6-step workflow + 12 rules |
| `scripts/analyze_video.py` | You have a raw recording or a reference reel: gives cuts, 2 fps contact sheets, BPM + beat grid. `python scripts/analyze_video.py in.mp4 --out analysis [--zoom 12.2:1.6]` |
| `scripts/fetch_sfx.py` | You need CC0 sound effects fast: `python scripts/fetch_sfx.py whoosh "button click" --out public/audio/sfx --n 2` (writes `CREDITS.json`) |
| `scripts/doctor.py` | First run or when something fails: checks node, ffmpeg, librosa and companion skills |
| `templates/rox-kit.tsx` | Building the video: Aurora bg, KineticLine, Screen3D, Camera, Cursor, ZoomThrough, CountUp, Orb, EndCard. Copy to `src/` |
| `templates/ExampleSaasDemo.tsx` | Starting a full SaaS demo composition |
| `references/intake-checklist.md` | Before building: what to ask the user |
| `references/story-structure.md` | Writing the script/beat structure |
| `references/motion-techniques.md` | Looking up code recipes for a motion |
| `references/typography-color.md` | Type + palette decisions |
| `references/pacing-audio.md` | Beat grid, cut timing, audio layering |
| `references/reference-breakdowns.md` | Per-second breakdowns of 3 pro demos |
| `references/portfolio-reel-style.md` | 9:16 talking-head / portfolio reels: framing, mixed serif+sans type, phone-card UI |
| `references/sound-workflow.md` | Choosing a sound source, cue sheet, levels, sound policy (reel vs premium) |
| `references/skill-router.md` | Deciding between rox-motion-graphics, cinetic, real-sfx, reanimate |
| `demo/` | Two finished 10 s videos with source: `v1-rox-kit/demo.mp4`, `v2-cinetic/orbit.mp4` |

## Recommended flow
1. **Plan**: intake -> `analyze_video.py` on raw/reference -> script + beat table (this skill).
2. **Build**: fast reel -> `rox-kit.tsx` (demo v1); premium film -> a cinetic project (demo v2).
3. **Sound**: `fetch_sfx.py` or cinetic `sfx.mjs`, cue sheet on exact frames (`references/sound-workflow.md`).
4. **Check**: loudness with ffmpeg ebur128, scrub in Remotion Studio, listen. Render only when asked.

## Built with / credits
What the two demos in `demo/` were actually made with (honest list):

| Item | Role | How it was used |
|---|---|---|
| [Remotion](https://www.remotion.dev) 4 (`@remotion/cli`, `@remotion/google-fonts`: Inter, Instrument Serif), React, TypeScript | Rendering both demos | Used directly (code) |
| This skill: `analyze_video.py`, `rox-kit.tsx`, references | Analysis of 3 reference reels; v1 build | Used directly |
| [cinetic](https://github.com/Leonxlnx/cinetic) (MIT) | v2: project scaffold, kit components, `sfx.mjs`, Mixkit sounds, "South Waves" music bed | Used directly (files and scripts, not via the Skill tool) |
| [Openverse API](https://api.openverse.org) (CC0 sounds from Freesound) | v1 sound effects via `scripts/fetch_sfx.py` | Used directly |
| ffmpeg (`imageio-ffmpeg`), librosa, numpy, Pillow | Frame sheets, BPM/beat grid, loudness check | Used directly |
| real-sfx (separate, not public) | Only the *idea* of one cue sheet with sounds on exact frames; its scripts were not run | Concept only |
| remotion-best-practices, reanimate | Referenced in `SKILL.md` as optional companions | Not used for the demos |

## Licence
MIT. Demo sounds: Openverse CC0 (v1) and Mixkit free licence (v2); see credit files in `demo/`. Never ship others' logos or music unlicensed.
