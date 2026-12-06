# Which skill, when

| You want | Use | Why |
|---|---|---|
| Turn a SaaS screen recording into a demo ad; analyze a reference reel; storyboard + beat grid | **rox-motion-graphics** (this) | intake -> analyze -> script -> beat-synced build; `analyze_video.py`, `rox-kit.tsx` |
| A premium launch film / teaser / update video made from scratch, strong direction, 192 pre-built motion pieces, measured motion | **cinetic** | director's method, library, `frames.mjs sheet/motion/check`; scaffold with `new-film.mjs` |
| Sound effects found + licensed | **Openverse** via `scripts/fetch_sfx.py`, or cinetic `sfx.mjs` | see sound-workflow.md |
| Place sounds on a finished video / replace synthetic sounds / critique | **real-sfx** | cue sheet from picture or screen recording, mix + scoreboard (needs your own library or uisfx) |
| Copy one exact animation from a site or clip | **reanimate** | frame-by-frame clone |
| Remotion API questions | **remotion-best-practices** | rules |

Typical stack: `rox-motion-graphics` (plan + analyze) -> `cinetic` (build the film) -> Openverse/cinetic sfx (sound) -> `real-sfx` (polish/check).
Fast path for a 10-30 s reel: rox-motion-graphics + rox-kit + fetch_sfx.py only (demo/v1). Premium path: cinetic project (demo/v2).
