# Demos (10 s, 1080x1920, fictional product "Orbit")

| Folder | Built with | Watch | Notes |
|---|---|---|---|
| `v1-rox-kit/` | rox-motion-graphics + `rox-kit.tsx`, Openverse CC0 sfx | `demo.mp4` | Reel policy: whoosh/pop/click/riser/impact, no music. Source `Demo.tsx`, credits `SFX-CREDITS.json` |
| `v2-cinetic/` | cinetic kit + cinetic sfx catalogue + music bed, cue sheet on exact frames (the real-sfx idea; its scripts were not run) | `orbit.mp4` | Premium policy: 6 dry cues + "South Waves" bed, music-only ending. Source `Film.tsx`, `CREDITS.md` |

Re-run v2: `node ~/.claude/skills/cinetic/kit/scripts/new-film.mjs my-film --name Orbit`, replace `src/films/main/Film.tsx` with `v2-cinetic/Film.tsx`
(set `main` to `width: 1080, height: 1920` in `src/films.ts`), `node scripts/sfx.mjs get mixkit-3124 mixkit-2997 mixkit-2384 mixkit-2070 mixkit-1049`,
`node scripts/sfx.mjs music mixkit-south-waves-555 --as bed`, then `npx remotion render src/index.ts main out/orbit.mp4`.
Re-run v1: `npm i remotion @remotion/cli @remotion/google-fonts react react-dom typescript`, copy `rox-kit.tsx` + `Demo.tsx` into `src/`, run `fetch_sfx.py`.
