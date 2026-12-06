# Typography & color

## Fonts
The references use clean geometric/neo-grotesk sans fonts. Good free matches (Google Fonts via `@remotion/google-fonts`):
- **Inter** / **Inter Tight** — UI-native, safest default.
- **Manrope**, **Plus Jakarta Sans**, **DM Sans** — friendlier, rounder (lavender style).
- **Space Grotesk** — techy accent.
- Heavy punchlines (reel "You don't"): Inter 800–900 or **Archivo Black**.
- Creator handle / labels: condensed caps (**Oswald**, **Barlow Condensed**).
If the product has a brand font, use it.

## Type scale (1920×1080)
| Role | Size | Weight | Tracking |
|---|---|---|---|
| Hero line (most text) | 64–84 px | 500–600 | −0.02em |
| Punchline / huge word | 140–260 px | 800–900 | −0.04em |
| Label on UI | 28–36 px | 500 | 0 |
| CTA button | 30–36 px | 500 | 0 |
For 1080×1920 multiply by ~1.4. Keep lines ≤ 60% of frame width. Sentence case, no all-caps for lines.

## Text animation styles (pick 1–2 per video, reuse them)
1. **Word fade-up** (default): per word opacity 0.25→1, blur 8→0 px, y +12→0 px, 4–6 frames apart.
2. **Grey-to-white**: word appears at 40% then brightens — feels like speech.
3. **Accent gradient fill**: accent word uses `background-clip: text` with the brand gradient.
4. **Blur-to-sharp glow**: accent word starts blurred with colored glow, resolves sharp.
5. **Typewriter + caret**: for prompts/search boxes ("Make it Do|").
6. **Letter gap / spacing**: "Los_ Customer" missing letter drops in; "S im pl e" letters spread with guide lines.
7. **Inline image**: an avatar stack / 3D icon / orb replaces a letter or sits between words.
8. **Blur swap**: "Learn it" blurs out while "Do it" blurs in at the same spot.
9. **Zoom-through**: scale a word to 15–30× around a letter's counter to transition.

## Color systems seen
**Dark premium** (AI products): base `#05050A`–`#0B0B14`; aurora blobs `#8B5CF6` violet, `#EC4899` pink, `#22D3EE` cyan,
`#F59E0B` amber, `#3B82F6` blue at 40–70% opacity, blur 80–140 px; text `#FFFFFF` with secondary `#A1A1AA`.
**Light lavender** (consumer apps): base `#FFFFFF` → `#F3EEFF`; blobs `#C4B5FD`, `#F9A8D4`, `#FED7AA`; text `#1E1B4B`; accent `#7C3AED`.
**Ice / electric** (reels): problem in `#FFFFFF`/`#E8F3FF` with black text; solution on `#070B1F` with `#3B82F6` glow.
Use act changes (dark↔light) as story punctuation. Glass surfaces: `rgba(255,255,255,0.06–0.12)` fill, 1 px `rgba(255,255,255,0.18)` border, `backdrop-filter: blur(20px)`, inner highlight on top edge.
