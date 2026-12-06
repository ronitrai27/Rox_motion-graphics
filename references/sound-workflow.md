# Sound workflow: pick a source, place on frames, check

## 1. Pick the source (by what you need)
| Need | Use | Command |
|---|---|---|
| Quick CC0 effects, any kind (whoosh, riser, typing, impact) | **Openverse** (no key) | `python scripts/fetch_sfx.py whoosh "button click" riser --out public/audio/sfx --n 2 --max-ms 1500` |
| A *judged*, film-ready set (click.soft, paper, tick, impact) **and a licensed music bed** | **cinetic's catalogue** (Mixkit) | `node scripts/sfx.mjs get mixkit-3124 ...` / `node scripts/sfx.mjs music <id> --as bed` inside a cinetic project |
| Your own library, sound from a finished render/screen recording, a critique scoreboard | **real-sfx** skill | `python scripts/setup.py check`, `from_cues.py`, `mix.py`, `critique.py` |

Openverse notes: anonymous `page_size` max 20; `license=cc0` is safest, `by` needs attribution; files are 128 kbps previews (fine for reels,
re-source for masters). Openverse has no usable CC0 *music*: use cinetic's `sfx.mjs shortlist` for a bed.

## 2. Place on frames: one cue sheet beside the timeline
```tsx
const cues: Cue[] = [
  {at: T.toggle, ...sfx['mixkit-3124'], volume: 0.6},   // cinetic Cue: transient lands on `at`, leadMs applied
];
<Music src="music/bed.mp3" startFrom={2.61} breaths={[T.hit]} duck={[T.hit]} /><Cues cues={cues} />
```
Without cinetic: `<Sequence from={frame}><Audio src={staticFile('audio/sfx/x.mp3')} volume={0.5}/></Sequence>` (see demo/v1-rox-kit).

## 3. Sound policy (pick one, then stay in it)
- **Reel / social (default for rox style)**: whoosh on card entries and exits, pop per word, click on interactions, one riser into the turn, one impact on the logo.
- **Premium launch film (cinetic policy)**: few, dry, quiet. No whooshes, no bells/chimes, nothing under the final lockup, music carries the big moments, one light impact.
Levels: UI cues 3-9 dB over the bed, main hit at most +12 dB, music bed ~0.5 gain, master about -16 to -20 LUFS, peak under -1.5 dBFS.

## 4. Check before you ship
`ffmpeg -i out.mp4 -af ebur128=peak=true -f null -` (loudness), then listen. real-sfx `critique.py` / cinetic `frames.mjs check` if ffprobe is installed. Keep `CREDITS` with the video.
