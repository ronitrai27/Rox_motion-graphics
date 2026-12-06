# Motion techniques → how to build them

Component names refer to `templates/rox-kit.tsx`. All timings are at 30 fps.

| # | Technique (where seen) | How it works | Build |
|---|---|---|---|
| 1 | **Word-by-word line** (all) | Words appear 4–6 frames apart: opacity 0.25→1, blur 8→0, y 12→0, expo-out 10 frames | `<KineticLine words=[...] stagger={5} />` |
| 2 | **Accent gradient word** (A "easy", "Evy") | `background: linear-gradient(...)`, `background-clip: text`, `color: transparent` | `{text:'easy', accent:true}` |
| 3 | **Inline image in text** (A avatars in "y_ur", C 3D clock) | Inline-block image the height of the cap height, pops in with a spring | `{img: staticFile('props/avatars.png')}` |
| 4 | **Pain collage** (A hook, B notifications) | 8–20 UI fragments fly in from outside the frame with motion blur, random rotate ±6°, staggered 2–3 frames, overlapping behind text; darken/blur them under the text | `<PropBurst items=[...] />` |
| 5 | **3D tilt-in UI** (A form, table, calendar) | Parent `perspective: 1600px`; screen `rotateX 35°→0`, `translateY 120→0`, `scale 0.9→1`, expo-out 14–18 frames; soft shadow + glow under | `<Screen3D src=... />` |
| 6 | **Virtual camera** (A dashboard, B phone) | Wrap the scene; keyframes of `{f, scale, x, y}` interpolated in-out; add a constant micro drift | `<Camera keys=[...]>` |
| 7 | **Punch-in on control** (A "Suggested questions") | Camera key to scale 1.8–2.5 centered on the control's coordinates, 12–18 frames, on a beat | `Camera` key with x/y = −(control center − frame center) × scale |
| 8 | **Cursor click** (A, C) | Pointer travels along points with in-out easing; at click: scale 1→0.85→1 over 6 frames + ripple ring; the target reacts (highlight/fill) on the same frame | `<Cursor path=[...] clicks=[f] />` |
| 9 | **Click-as-transition** (A "Create Interview") | Button fills with a gradient sweep 6–8 frames after click; cut to next scene on the fill's end/beat | `<GlassPill fillAt={f} />` + Sequence boundary |
| 10 | **Staggered list cascade** (A invites) | Rows enter from x +200 with 3-frame stagger, slight diagonal (rotate −8° on the container) | `<Stagger>` pattern in kit |
| 11 | **Orb mascot** (A, B) | Radial gradient sphere + inner highlight + outer glow; idle "breathing" scale ±3%; travels between scenes | `<Orb size colors />` |
| 12 | **Aurora background** (A, C) | 3–4 big blurred radial blobs drifting slowly (sin/cos of frame), on dark or white base | `<Aurora palette />` |
| 13 | **Act change hard cut** (A 1.6 s, B 9.0 s) | Cut on beat from dark to light (or reverse); no transition effect at all | Sequence boundary on `beat(n)` |
| 14 | **Zoom-through** (B card, letter "d") | Scale the element from 1 to 15–30× around a chosen transform-origin in 8–10 frames ease-in; the next scene begins when the element covers the frame | `<ZoomThrough origin="52% 48%" />` |
| 15 | **Zoom-out reveal** (B phone, C monitor → person) | Start at 3–4× on a detail, ease-out to 1× revealing context; for screen-in-scene, the UI is composited into a monitor/phone mockup then the mockup photo/clip is revealed | `Camera` keys from 4 → 1 |
| 16 | **Blur dissolve word swap** (C "Learn it"→"Do it") | Outgoing: blur 0→16, opacity 1→0 (8 f); incoming overlaps: blur 16→0, opacity 0→1 | `<BlurSwap a b at />` |
| 17 | **Typewriter + caret** (C "Make it Do\|") | Slice the string by frame; caret blinks every 15 frames | `<Typewriter text />` |
| 18 | **Counter** (A "2%→3%", "44%→50%") | `Math.round(interpolate(...))` with tabular numbers; ease-out | `<CountUp from to />` |
| 19 | **Success light burst** (A "Feedback submitted") | Glass pill center; 6–10 curved glowing strokes (SVG paths with `strokeDasharray` draw-on) bursting left/right, bloom via `filter: drop-shadow` | `<LightBurst />` |
| 20 | **Particle disperse** (B 4.3–5.5 s) | The collage elements shrink to dots and drift outward with random velocities while opacity fades; background lerps to next color | `PropBurst` with `exitAt` |
| 21 | **Glow sweep on word** (B "Availability") | A blurred light band moves across the text (mask/gradient position animated) | `KineticLine` + `glowSweep` |
| 22 | **Orbit collage** (C "but find the solution") | Items placed on an ellipse, angle = base + frame×speed; depth via scale/opacity by sin(angle) | `<Orbit items />` |
| 23 | **Chapter progress tabs** (C frame) | Bottom tabs, active tab fill grows with section progress | Optional overlay for long demos |
| 24 | **Logo resolve + CTA** (A, C) | Letters blur-in staggered; mark/orb settles; CTA pill fades up 6 frames later; hold 2 s; fade to black 15 frames | `<EndCard />` |

## Working with the user's raw recording
1. Run the analyzer → contact sheet → note timestamps of each feature's clean final state.
2. Export stills at those times (2× resolution if possible) — these become `Screen3D` sources.
3. If an interaction must be shown live (typing, drag), trim a 1–3 s clip and put it inside the `Screen3D` frame
   with `<Video>` from `@remotion/media` (`trimBefore`/`trimAfter`), muted.
4. Recreate small interactive bits (buttons, chips, toggles, list rows) as React elements styled like the product —
   they animate far better than video and stay sharp at 2.5× zoom.
5. Remove the real cursor from the recording (crop/still) and use the animated `Cursor` instead.

## GIFs, Lottie and 3D props
- GIF / animated WebP: `<AnimatedImage src={staticFile('props/x.gif')} />` (see `remotion-markup/gifs.md`).
- Lottie: `@remotion/lottie` (see `remotion-markup/lottie.md`).
- 3D objects (emoji, gems, devices): use transparent PNG renders for speed; real 3D via `@remotion/three` only when it must rotate.
