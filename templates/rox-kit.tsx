// Rox motion-graphics kit for Remotion (v4).
// Copy into src/rox-kit.tsx of a Remotion project.
// Every animation is driven by useCurrentFrame() — no CSS transitions/animations.
import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

// ---------- timing helpers ----------
export const EXPO_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_IN = Easing.bezier(0.7, 0, 0.84, 0);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Frames for beat n. offset = first beat time in seconds (from analyze_video.py). */
export const makeBeat = (fps: number, bpm: number, offsetSec = 0) => (n: number) =>
  Math.round(offsetSec * fps + (n * fps * 60) / bpm);

// ---------- palettes ----------
export type Palette = {bg: string; blobs: string[]; text: string; muted: string; accent: string[]};
export const DARK: Palette = {
  bg: '#06060B',
  blobs: ['#8B5CF6', '#EC4899', '#22D3EE', '#3B82F6'],
  text: '#FFFFFF',
  muted: 'rgba(255,255,255,0.45)',
  accent: ['#F0ABFC', '#A78BFA', '#67E8F9'],
};
export const DEMO_WARM: Palette = {...DARK, blobs: ['#F59E0B', '#3B82F6', '#1E3A8A', '#FB923C']};
export const LAVENDER: Palette = {
  bg: '#FFFFFF',
  blobs: ['#C4B5FD', '#F9A8D4', '#FED7AA', '#DDD6FE'],
  text: '#1E1B4B',
  muted: 'rgba(30,27,75,0.3)',
  accent: ['#7C3AED', '#A855F7'],
};

// ---------- Aurora background ----------
export const Aurora: React.FC<{palette?: Palette; floor?: boolean}> = ({palette = DARK, floor = true}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: palette.bg, overflow: 'hidden'}}>
      {palette.blobs.map((c, i) => {
        const t = frame / 60 + i * 1.7;
        const x = width * (0.2 + 0.2 * i) + Math.sin(t) * width * 0.06;
        const y = (floor ? height * 0.95 : height * (0.3 + 0.15 * i)) + Math.cos(t * 0.8) * height * 0.05;
        const s = width * 0.45;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x - s / 2,
              top: y - s / 2,
              width: s,
              height: s,
              borderRadius: '50%',
              background: c,
              opacity: 0.55,
              filter: `blur(${width * 0.07}px)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Kinetic text ----------
export type Word = {text?: string; accent?: boolean; img?: string; imgWidth?: number};

export const KineticLine: React.FC<{
  words: Word[];
  start?: number; // frame (relative to Sequence) the first word appears
  stagger?: number; // frames between words
  size?: number;
  weight?: number;
  palette?: Palette;
  align?: 'center' | 'left';
  exitAt?: number; // frame to start exit
  style?: React.CSSProperties;
}> = ({words, start = 0, stagger = 5, size = 76, weight = 500, palette = DARK, align = 'center', exitAt, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const exit = exitAt === undefined ? 0 : interpolate(frame, [exitAt, exitAt + 8], [0, 1], {...clamp, easing: EASE_IN});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: align === 'center' ? 'center' : 'flex-start', padding: '0 8%'}}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: `0 ${size * 0.26}px`,
          alignItems: 'center',
          justifyContent: align === 'center' ? 'center' : 'flex-start',
          fontSize: size,
          fontWeight: weight,
          letterSpacing: '-0.02em',
          color: palette.text,
          opacity: 1 - exit,
          filter: `blur(${exit * 12}px)`,
          ...style,
        }}
      >
        {words.map((w, i) => {
          const f = frame - start - i * stagger;
          const p = interpolate(f, [0, 10], [0, 1], {...clamp, easing: EXPO_OUT});
          const pop = spring({frame: f, fps, config: {damping: 12, stiffness: 180}});
          if (w.img) {
            return (
              <Img
                key={i}
                src={w.img}
                style={{height: size * 0.9, width: w.imgWidth, objectFit: 'contain', scale: String(pop), opacity: p}}
              />
            );
          }
          const accentStyle: React.CSSProperties = w.accent
            ? {
                backgroundImage: `linear-gradient(90deg, ${palette.accent.join(', ')})`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }
            : {};
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                opacity: interpolate(p, [0, 1], [0.0, 1]),
                filter: `blur(${(1 - p) * 8}px)`,
                translate: `0px ${(1 - p) * size * 0.18}px`,
                ...accentStyle,
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Turn "Hiring is *tough.*" into words; *word* = accent. */
export const words = (line: string): Word[] =>
  line.split(' ').map((t) => (t.startsWith('*') && t.endsWith('*') ? {text: t.slice(1, -1), accent: true} : {text: t}));

export const Typewriter: React.FC<{text: string; start?: number; cps?: number; size?: number; color?: string}> = ({
  text,
  start = 0,
  cps = 18,
  size = 76,
  color = '#1E1B4B',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const n = Math.max(0, Math.floor(((frame - start) / fps) * cps));
  const caret = Math.floor(frame / 15) % 2 === 0;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontSize: size, color, letterSpacing: '-0.02em'}}>
      <div>
        {text.slice(0, n)}
        <span style={{opacity: caret ? 1 : 0, fontWeight: 300}}>|</span>
      </div>
    </AbsoluteFill>
  );
};

export const BlurSwap: React.FC<{a: string; b: string; at: number; size?: number; color?: string}> = ({
  a,
  b,
  at,
  size = 90,
  color = '#1E1B4B',
}) => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [at, at + 8], [0, 1], clamp);
  const inn = interpolate(frame, [at + 4, at + 14], [0, 1], {...clamp, easing: EXPO_OUT});
  const base: React.CSSProperties = {position: 'absolute', fontSize: size, color, letterSpacing: '-0.02em'};
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{...base, opacity: 1 - out, filter: `blur(${out * 16}px)`}}>{a}</div>
      <div style={{...base, opacity: inn, filter: `blur(${(1 - inn) * 16}px)`}}>{b}</div>
    </AbsoluteFill>
  );
};

export const CountUp: React.FC<{from: number; to: number; start?: number; dur?: number; suffix?: string; style?: React.CSSProperties}> = ({
  from,
  to,
  start = 0,
  dur = 30,
  suffix = '%',
  style,
}) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [start, start + dur], [from, to], {...clamp, easing: EXPO_OUT});
  return <span style={{fontVariantNumeric: 'tabular-nums', ...style}}>{Math.round(v)}{suffix}</span>;
};

// ---------- Camera & screens ----------
export type CamKey = {f: number; scale: number; x?: number; y?: number; rot?: number};

/** Virtual camera: interpolates between keyframes + adds a slow drift so nothing is static. */
export const Camera: React.FC<{keys: CamKey[]; drift?: number; children: React.ReactNode}> = ({keys, drift = 0.0006, children}) => {
  const frame = useCurrentFrame();
  const fs = keys.map((k) => k.f);
  const pick = (sel: (k: CamKey) => number) =>
    keys.length === 1 ? sel(keys[0]) : interpolate(frame, fs, keys.map(sel), {...clamp, easing: IN_OUT});
  const s = pick((k) => k.scale) * (1 + frame * drift);
  return (
    <AbsoluteFill
      style={{
        scale: String(s),
        translate: `${pick((k) => k.x ?? 0)}px ${pick((k) => k.y ?? 0)}px`,
        rotate: `${pick((k) => k.rot ?? 0)}deg`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** UI screenshot that tilts in from 3D and settles flat. */
export const Screen3D: React.FC<{
  src?: string;
  children?: React.ReactNode;
  widthPct?: number;
  start?: number;
  tilt?: number;
  radius?: number;
  glow?: string;
}> = ({src, children, widthPct = 72, start = 0, tilt = 35, radius = 24, glow = 'rgba(139,92,246,0.35)'}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - start, [0, 18], [0, 1], {...clamp, easing: EXPO_OUT});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', perspective: 1600}}>
      <div
        style={{
          width: `${widthPct}%`,
          transform: `rotateX(${(1 - p) * tilt}deg) translateY(${(1 - p) * 140}px) scale(${0.9 + 0.1 * p})`,
          opacity: interpolate(p, [0, 0.3], [0, 1], clamp),
          borderRadius: radius,
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.14)',
          boxShadow: `0 40px 120px rgba(0,0,0,0.55), 0 0 80px ${glow}`,
        }}
      >
        {src ? <Img src={src} style={{width: '100%', display: 'block'}} /> : children}
      </div>
    </AbsoluteFill>
  );
};

/** Scale an element huge around an origin to pass "through" it into the next scene. */
export const ZoomThrough: React.FC<{at: number; dur?: number; origin?: string; to?: number; children: React.ReactNode}> = ({
  at,
  dur = 10,
  origin = '50% 50%',
  to = 25,
  children,
}) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [at, at + dur], [1, to], {...clamp, easing: EASE_IN});
  return <AbsoluteFill style={{transformOrigin: origin, scale: String(s)}}>{children}</AbsoluteFill>;
};

// ---------- Props ----------
export const Cursor: React.FC<{path: {f: number; x: number; y: number}[]; clicks?: number[]; hand?: boolean}> = ({
  path,
  clicks = [],
  hand = true,
}) => {
  const frame = useCurrentFrame();
  const fs = path.map((p) => p.f);
  const x = path.length > 1 ? interpolate(frame, fs, path.map((p) => p.x), {...clamp, easing: IN_OUT}) : path[0].x;
  const y = path.length > 1 ? interpolate(frame, fs, path.map((p) => p.y), {...clamp, easing: IN_OUT}) : path[0].y;
  let press = 1;
  let ring = 0;
  for (const c of clicks) {
    press = Math.min(press, interpolate(frame, [c, c + 3, c + 7], [1, 0.82, 1], clamp));
    ring = Math.max(ring, interpolate(frame, [c, c + 12], [0, 1], clamp) * (frame >= c && frame < c + 12 ? 1 : 0));
  }
  const appear = interpolate(frame, [path[0].f, path[0].f + 6], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: appear, pointerEvents: 'none'}}>
      {ring > 0 && (
        <div
          style={{
            position: 'absolute',
            left: -30 * ring,
            top: -30 * ring,
            width: 60 * ring,
            height: 60 * ring,
            borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.8)',
            opacity: 1 - ring,
          }}
        />
      )}
      <div style={{fontSize: 56, scale: String(press), transformOrigin: '20% 10%', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))'}}>
        {hand ? '👆' : '➤'}
      </div>
    </div>
  );
};

export const GlassPill: React.FC<{label: string; fillAt?: number; size?: number; gradient?: string}> = ({
  label,
  fillAt,
  size = 36,
  gradient = 'linear-gradient(90deg,#A78BFA,#F0ABFC,#67E8F9)',
}) => {
  const frame = useCurrentFrame();
  const fill = fillAt === undefined ? 0 : interpolate(frame, [fillAt, fillAt + 8], [0, 1], {...clamp, easing: EXPO_OUT});
  return (
    <div
      style={{
        position: 'relative',
        padding: `${size * 0.6}px ${size * 1.6}px`,
        borderRadius: 999,
        overflow: 'hidden',
        background: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.22)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35), 0 20px 60px rgba(0,0,0,0.4)',
        backdropFilter: 'blur(20px)',
        color: 'white',
        fontSize: size,
        fontWeight: 500,
      }}
    >
      <div style={{position: 'absolute', inset: 0, background: gradient, clipPath: `inset(0 ${(1 - fill) * 100}% 0 0)`}} />
      <span style={{position: 'relative'}}>{label}</span>
    </div>
  );
};

export const Orb: React.FC<{size?: number; colors?: [string, string, string]; style?: React.CSSProperties}> = ({
  size = 260,
  colors = ['#F0ABFC', '#D946EF', '#22D3EE'],
  style,
}) => {
  const frame = useCurrentFrame();
  const breathe = 1 + Math.sin(frame / 12) * 0.03;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        scale: String(breathe),
        background: `radial-gradient(circle at 35% 30%, #fff 0%, ${colors[0]} 18%, ${colors[1]} 55%, ${colors[2]} 100%)`,
        boxShadow: `0 0 ${size * 0.4}px ${colors[1]}88, 0 0 ${size * 0.8}px ${colors[2]}55`,
        rotate: `${frame * 0.8}deg`,
        ...style,
      }}
    />
  );
};

/** Pain-collage / notification burst: items fly in from off-screen, optional disperse exit. */
export const PropBurst: React.FC<{
  items: {src: string; x: number; y: number; w: number; delay?: number}[];
  exitAt?: number;
  dim?: number;
}> = ({items, exitAt, dim = 0}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{opacity: 1 - dim}}>
      {items.map((it, i) => {
        const f = frame - (it.delay ?? i * 2);
        const p = interpolate(f, [0, 12], [0, 1], {...clamp, easing: EXPO_OUT});
        const fromX = it.x < width / 2 ? -width * 0.3 : width * 0.3;
        const fromY = it.y < height / 2 ? -height * 0.2 : height * 0.2;
        const e = exitAt === undefined ? 0 : interpolate(frame, [exitAt, exitAt + 15], [0, 1], {...clamp, easing: EASE_IN});
        const dx = (it.x - width / 2) * e * 1.5;
        const dy = (it.y - height / 2) * e * 1.5;
        return (
          <Img
            key={i}
            src={it.src}
            style={{
              position: 'absolute',
              left: it.x,
              top: it.y,
              width: it.w,
              translate: `${(1 - p) * fromX + dx}px ${(1 - p) * fromY + dy}px`,
              rotate: `${(1 - p) * (i % 2 ? 8 : -8)}deg`,
              scale: String(1 - e * 0.85),
              opacity: p * (1 - e),
              filter: `blur(${(1 - p) * 10}px)`,
              borderRadius: 14,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Items on an ellipse orbiting a center line of text. */
export const Orbit: React.FC<{items: string[]; rx?: number; ry?: number; speed?: number; size?: number}> = ({
  items,
  rx = 620,
  ry = 260,
  speed = 0.01,
  size = 150,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      {items.map((src, i) => {
        const a = (i / items.length) * Math.PI * 2 + frame * speed;
        const depth = (Math.sin(a) + 1) / 2;
        return (
          <Img
            key={i}
            src={src}
            style={{
              position: 'absolute',
              width: size,
              translate: `${Math.cos(a) * rx}px ${Math.sin(a) * ry}px`,
              scale: String(0.7 + depth * 0.5),
              opacity: 0.5 + depth * 0.5,
              zIndex: Math.round(depth * 100),
              borderRadius: 16,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Success moment: glass pill with glowing curved light streaks drawing outwards. */
export const LightBurst: React.FC<{label: string; start?: number; color?: string}> = ({label, start = 0, color = '#C4B5FD'}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const p = interpolate(frame - start, [0, 14], [0, 1], {...clamp, easing: EXPO_OUT});
  const cx = width / 2;
  const cy = height / 2;
  const curves = [-3, -2, -1, 0, 1, 2, 3];
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <svg width={width} height={height} style={{position: 'absolute', filter: `drop-shadow(0 0 12px ${color})`}}>
        {curves.flatMap((k) =>
          [-1, 1].map((side) => {
            const d = `M ${cx + side * 180} ${cy} C ${cx + side * 420} ${cy}, ${cx + side * 520} ${cy + k * 90}, ${cx + side * width * 0.55} ${cy + k * 160}`;
            return (
              <path
                key={`${k}${side}`}
                d={d}
                fill="none"
                stroke="white"
                strokeWidth={3}
                strokeDasharray={1400}
                strokeDashoffset={1400 * (1 - p)}
                opacity={0.9 - Math.abs(k) * 0.12}
              />
            );
          }),
        )}
      </svg>
      <div style={{scale: String(0.8 + 0.2 * p)}}>
        <GlassPill label={label} />
      </div>
    </AbsoluteFill>
  );
};

/** Logo + CTA end card. */
export const EndCard: React.FC<{name: string; cta: string; logo?: string; palette?: Palette}> = ({name, cta, logo, palette = DARK}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], clamp);
  const cta_p = interpolate(frame, [18, 30], [0, 1], {...clamp, easing: EXPO_OUT});
  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <Aurora palette={palette} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 36, flexDirection: 'column'}}>
        {logo ? <Img src={logo} style={{height: 140, scale: String(interpolate(frame, [0, 20], [0.85, 1], {...clamp, easing: EXPO_OUT}))}} /> : <Orb size={180} />}
        <div style={{display: 'flex', fontSize: 150, fontWeight: 700, color: palette.text, letterSpacing: '-0.04em'}}>
          {name.split('').map((ch, i) => {
            const p = interpolate(frame - 4 - i * 2, [0, 12], [0, 1], {...clamp, easing: EXPO_OUT});
            return (
              <span key={i} style={{opacity: p, filter: `blur(${(1 - p) * 12}px)`}}>
                {ch}
              </span>
            );
          })}
        </div>
        <div style={{opacity: cta_p, translate: `0px ${(1 - cta_p) * 20}px`}}>
          <GlassPill label={cta} size={30} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
