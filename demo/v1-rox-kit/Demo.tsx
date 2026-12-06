import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {loadFont as loadSerif} from '@remotion/google-fonts/InstrumentSerif';
import {loadFont as loadSans} from '@remotion/google-fonts/Inter';
import {EXPO_OUT, EASE_IN, IN_OUT, Orb, CountUp, makeBeat} from './rox-kit';

const serif = loadSerif('italic').fontFamily;
const sans = loadSans('normal', {weights: ['500', '800']}).fontFamily;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const beat = makeBeat(30, 120, 0); // 120 BPM -> 15 frames per beat

// ---------- SFX cue sheet (frame = where the transient should land) ----------
type Cue = {at: number; file: string; vol: number; lead?: number};
const cues: Cue[] = [
  {at: 0, file: 'swoosh-1', vol: 0.5},
  {at: 4, file: 'ui-pop-1', vol: 0.55},
  {at: 12, file: 'ui-pop-1', vol: 0.45},
  {at: 20, file: 'ui-pop-1', vol: 0.55},
  {at: 66, file: 'whoosh-1', vol: 0.6},
  {at: 78, file: 'whoosh-2', vol: 0.55},
  {at: 108, file: 'toggle-switch-1', vol: 0.8},
  {at: 126, file: 'button-click-1', vol: 0.55},
  {at: 138, file: 'ui-pop-1', vol: 0.5},
  {at: 145, file: 'ui-pop-1', vol: 0.45},
  {at: 152, file: 'ui-pop-1', vol: 0.4},
  {at: 150, file: 'riser-1', vol: 0.5},
  {at: 163, file: 'swoosh-3', vol: 0.6},
  {at: 226, file: 'impact-1', vol: 0.9},
  {at: 252, file: 'ui-pop-1', vol: 0.5},
  {at: 272, file: 'button-click-1', vol: 0.7},
];

const W: React.FC<{t: string; at: number; i?: boolean; size?: number; color?: string; stagger?: number}> = ({t, at, i, size = 150, color = '#111', stagger = 6}) => {
  const frame = useCurrentFrame();
  return (
    <span style={{display: 'inline-flex', gap: size * 0.22, flexWrap: 'wrap', justifyContent: 'center'}}>
      {t.split(' ').map((w, k) => {
        const p = interpolate(frame - at - k * stagger, [0, 12], [0, 1], {...clamp, easing: EXPO_OUT});
        return (
          <span key={k} style={{display: 'inline-block', fontFamily: i ? serif : sans, fontStyle: i ? 'italic' : 'normal', fontWeight: i ? 400 : 800,
            fontSize: i ? size * 1.18 : size, letterSpacing: i ? '-0.01em' : '-0.04em', color, lineHeight: 1,
            opacity: 0.15 + 0.85 * p, filter: `blur(${(1 - p) * 14}px)`, transform: `translateY(${(1 - p) * size * 0.22}px) scale(${0.96 + 0.04 * p})`}}>{w}</span>
        );
      })}
    </span>
  );
};

// ---------- Scene A: hook on warm gradient ----------
const SceneA: React.FC = () => {
  const frame = useCurrentFrame();
  const exit = interpolate(frame, [60, 75], [0, 1], {...clamp, easing: EASE_IN});
  const drift = 1 + frame * 0.0006;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#F7C14E 0%,#E8A13A 55%,#8A5A1E 100%)'}}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 30, scale: String(drift * (1 + exit * 0.3)), opacity: 1 - exit, filter: `blur(${exit * 16}px)`}}>
        <W t="Your week" at={3} size={170} />
        <W t="is chaos." at={14} i size={170} color="#fff" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- phone card UI ----------
const Toggle: React.FC<{on: number}> = ({on}) => (
  <div style={{width: 150, height: 84, borderRadius: 42, background: `rgb(${230 - on * 0},${225 - on * 110},${215 - on * 150})`, position: 'relative', boxShadow: 'inset 0 2px 8px rgba(0,0,0,.15)'}}>
    <div style={{position: 'absolute', top: 7, left: 7 + on * 66, width: 70, height: 70, borderRadius: 35, background: '#fff', boxShadow: '0 4px 14px rgba(0,0,0,.25)'}} />
  </div>
);

const SceneB: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = interpolate(frame, [0, 22], [0, 1], {...clamp, easing: EXPO_OUT});
  const on = interpolate(frame, [30, 38], [0, 1], {...clamp, easing: IN_OUT});
  const tab = interpolate(frame, [48, 58], [0, 1], {...clamp, easing: EXPO_OUT});
  const punch = interpolate(frame, [20, 38, 60, 75], [1, 1.35, 1.35, 1], {...clamp, easing: IN_OUT});
  const out = interpolate(frame, [78, 90], [1, 6], {...clamp, easing: EASE_IN});
  const tasks = ['Design review', 'Deep work', 'Team sync'];
  return (
    <AbsoluteFill style={{background: '#EEE9DF', overflow: 'hidden'}}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', perspective: 2000, transformOrigin: '50% 40%', scale: String(punch * out)}}>
        <div style={{width: 760, borderRadius: 64, background: '#fff', padding: 56, boxShadow: '0 60px 140px rgba(60,40,10,.25)',
          transform: `rotateY(${(1 - enter) * -38}deg) rotateX(${(1 - enter) * 14}deg) translateY(${(1 - enter) * 300}px) scale(${0.88 + 0.12 * enter})`, opacity: Math.min(1, enter * 3), fontFamily: sans}}>
          <div style={{fontSize: 52, fontWeight: 800, color: '#111', letterSpacing: '-0.03em'}}>Today</div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '44px 0 36px'}}>
            <div style={{fontSize: 44, fontWeight: 500, color: '#333'}}>Auto-plan</div>
            <Toggle on={on} />
          </div>
          <div style={{display: 'flex', background: '#EFEAE0', borderRadius: 40, padding: 8, position: 'relative', fontSize: 34, fontWeight: 500, color: '#444'}}>
            <div style={{position: 'absolute', top: 8, bottom: 8, width: '33.3%', left: `calc(${tab * 33.3}% )`, background: '#111', borderRadius: 32}} />
            {['Today', 'Week', 'Month'].map((l, k) => (
              <div key={l} style={{flex: 1, textAlign: 'center', padding: '20px 0', position: 'relative', color: (k === 0 ? 1 - tab : k === 1 ? tab : 0) > 0.5 ? '#fff' : '#555'}}>{l}</div>
            ))}
          </div>
          <div style={{marginTop: 40, display: 'flex', flexDirection: 'column', gap: 20}}>
            {tasks.map((tk, k) => {
              const s = spring({frame: frame - 60 - k * 7, fps, config: {damping: 14, stiffness: 160}});
              return (
                <div key={tk} style={{height: 96, borderRadius: 28, background: ['#FFD9C2', '#D8E6FF', '#DDF3D2'][k], display: 'flex', alignItems: 'center', padding: '0 36px', fontSize: 38, fontWeight: 500, color: '#222',
                  opacity: s, transform: `translateY(${(1 - s) * 60}px) scale(${0.9 + 0.1 * s})`}}>{tk}</div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 170}}>
        <div style={{opacity: interpolate(frame, [26, 36], [0, 1], clamp) * (1 - interpolate(frame, [60, 70], [0, 1], clamp))}}>
          <W t="One tap." at={26} i size={110} color="#E8742A" />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Scene C: dark, orb + counter ----------
const SceneC: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0, 1], {...clamp, easing: EXPO_OUT});
  const burst = interpolate(frame, [48, 60], [0, 1], {...clamp, easing: EASE_IN});
  return (
    <AbsoluteFill style={{background: '#08080C', overflow: 'hidden'}}>
      <AbsoluteFill style={{justifyContent: "center", alignItems: "center", paddingBottom: 900, scale: String((0.4 + 0.6 * enter) * (1 + burst * 2.5)), transformOrigin: "50% 30%"}}>
        <Orb size={330} colors={["#FFD9A8", "#FF7A3D", "#5B5BFF"]} />
      </AbsoluteFill>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 24, opacity: enter * (1 - burst)}}>
        <div style={{fontFamily: sans, fontWeight: 800, fontSize: 250, color: '#fff', letterSpacing: '-0.05em'}}>
          <CountUp from={0} to={2486} start={4} dur={40} suffix="" />
        </div>
        <W t="hours saved" at={14} i size={90} color="#FFB488" />
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#fff', opacity: interpolate(frame, [54, 60], [0, 1], clamp)}} />
    </AbsoluteFill>
  );
};

// ---------- Scene D: end card ----------
const SceneD: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const flash = interpolate(frame, [0, 14], [1, 0], {...clamp, easing: Easing.out(Easing.quad)});
  const o = spring({frame, fps, config: {damping: 11, stiffness: 120}});
  const cta = spring({frame: frame - 38, fps, config: {damping: 12, stiffness: 170}});
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#2B3BFF 0%,#1A1FA8 100%)', alignItems: 'center', justifyContent: 'center', gap: 40}}>
      <div style={{scale: String(0.5 + 0.5 * o), opacity: o}}><Orb size={300} colors={['#FFD9A8', '#FF7A3D', '#FFFFFF']} /></div>
      <div style={{textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
        <W t="Meet" at={8} size={110} color="#fff" />
        <W t="Orbit." at={16} i size={210} color="#FFD9A8" />
      </div>
      <div style={{marginTop: 30, scale: String(0.8 + 0.2 * cta), opacity: cta, background: '#fff', color: '#1A1FA8', fontFamily: sans, fontWeight: 800, fontSize: 52, padding: '30px 70px', borderRadius: 80}}>orbit.app</div>
      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
    </AbsoluteFill>
  );
};

export const Demo: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Sequence from={0} durationInFrames={76}><SceneA /></Sequence>
    <Sequence from={75} durationInFrames={91}><SceneB /></Sequence>
    <Sequence from={165} durationInFrames={61}><SceneC /></Sequence>
    <Sequence from={225} durationInFrames={75}><SceneD /></Sequence>
    {cues.map((c, i) => (
      <Sequence key={i} from={c.at}><Audio src={staticFile(`audio/sfx/${c.file}.mp3`)} volume={c.vol} /></Sequence>
    ))}
  </AbsoluteFill>
);
