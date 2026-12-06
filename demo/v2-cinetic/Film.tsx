// Orbit - 10 s vertical teaser. One world: warm paper ground, Inter, one orange accent. Sound: quiet bed + 6 dry recorded cues.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { at, ease, logScale, live, creep, fonts, Ground, Words, Odometer, Card, Row, Chip, Flash, Cues, Music, type Theme, type Cue } from '../../kit';

import { sfx } from '../../sfx';
const T = { open: 0, gather: 58, toggle: 104, rows: 112, count: 150, hit: 214, lockup: 214, end: 300 } as const;
export const JOINS: ({ at: number; len: number } | number)[] = [{ at: 58, len: 16 }, { at: 140, len: 14 }, { at: 206, len: 10 }];

const ORANGE = '#E8672A';
const t: Theme = {
  surface: '#FFFFFF', ink: '#15130F', muted: '#8B8479', line: 'rgba(21,19,15,0.08)', fill: '#F2EEE6', accent: ORANGE, accentInk: '#fff',
  radius: 40, font: fonts.inter, mono: 'ui-monospace, Menlo, monospace', shadow: '0 50px 120px rgba(80,50,10,0.18), 0 8px 24px rgba(80,50,10,0.08)',
};

export const cues: Cue[] = [
  { at: T.gather + 2, ...sfx['mixkit-2384'], volume: 0.5 },
  { at: T.toggle, ...sfx['mixkit-3124'], volume: 0.6 },
  { at: T.rows, ...sfx['mixkit-1049'], volume: 0.28, maxS: 0.18 },
  { at: T.rows + 7, ...sfx['mixkit-1049'], volume: 0.28, maxS: 0.18, rate: 1.06 },
  { at: T.rows + 14, ...sfx['mixkit-1049'], volume: 0.28, maxS: 0.18, rate: 1.12 },
  { at: T.count, ...sfx['mixkit-2997'], volume: 0.45, maxS: 0.25 },
  { at: T.hit, ...sfx['mixkit-2070'], volume: 0.7 },
];

const Chaos: React.FC = () => {
  const f = useCurrentFrame();
  const gather = at(f, T.gather, 16, ease.inOut);
  const items = [
    ['Standup', -300, -140, -8], ['Design review', 260, -40, 6], ['Reply to Sam', -230, 90, 5], ['Invoices', 280, 200, -7],
    ['1:1 with Priya', -300, 330, 7], ['Deep work?', 240, 450, -5], ['Dentist', -120, 570, 9], ['Launch prep', 300, 690, -6],
  ] as const;
  return (
    <AbsoluteFill style={{ opacity: 1 - at(f, T.gather + 6, 10) }}>
      {items.map(([label, x, y, r], i) => {
        const dx = live(f, { drift: 14, seed: i + 1 }).x;
        const rise = at(f, 2 + i * 3, 18, ease.out);
        return (
          <div key={label} style={{ position: 'absolute', left: 540, top: 1000, transform: `translate(-50%,-50%) translate(${(x * (1 - gather)) + dx}px, ${y * (1 - gather) + (1 - rise) * 90}px) rotate(${r * (1 - gather)}deg) scale(${(0.8 + 0.2 * rise) * (1 - gather * 0.4)})`, opacity: rise }}>
            <Chip t={t} size={46}>{label}</Chip>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Planner: React.FC = () => {
  const f = useCurrentFrame();
  const appear = at(f, T.gather + 8, 22, ease.out);
  const on = at(f, T.toggle, 8, ease.inOut);
  const press = 1 - 0.06 * Math.sin(Math.PI * at(f, T.toggle - 4, 10));
  const cam = logScale(1, 1.12, at(f, T.toggle - 30, 26, ease.inOut)) / logScale(1, 1.12, at(f, T.rows + 22, 22, ease.inOut));
  const out = at(f, 140, 14, ease.in);
  const tasks = [['Design review', '9:00', '#FFD9C2'], ['Deep work', '10:30', '#D7E5FF'], ['Reply to Sam', '1:00', '#DCF2D0']] as const;
  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', transform: `scale(${cam * (1 + out * 5)})`, transformOrigin: '50% 42%', opacity: 1 - out, filter: `blur(${out * 10}px)` }}>
      <div style={{ transform: `translateY(${(1 - appear) * 160}px) scale(${0.9 + 0.1 * appear})`, opacity: appear }}>
        <Card t={t} w={920} pad={56} style={{ fontFamily: fonts.inter }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 36 }}>
            <div style={{ fontSize: 58, fontWeight: 600, color: t.ink, letterSpacing: '-0.03em' }}>Auto-plan</div>
            <div style={{ width: 160, height: 90, borderRadius: 45, background: `rgb(${230 + (232 - 230) * on}, ${225 + (103 - 225) * on}, ${215 + (42 - 215) * on})`, position: 'relative', transform: `scale(${press})` }}>
              <div style={{ position: 'absolute', top: 8, left: 8 + 70 * on, width: 74, height: 74, borderRadius: 37, background: '#fff', boxShadow: '0 4px 14px rgba(0,0,0,.22)' }} />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {tasks.map(([title, time, c], i) => {
              const p = at(f, T.rows + i * 7, 16, ease.out);
              return (
                <div key={title} style={{ opacity: p, transform: `translateY(${(1 - p) * 50}px)` }}>
                  <Row t={t} size={40} icon={<div style={{ width: 22, height: 22, borderRadius: 11, background: c, boxShadow: `0 0 0 8px ${c}55` }} />} title={title} trail={<span style={{ color: t.muted, fontSize: 34 }}>{time}</span>} />
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </AbsoluteFill>
  );
};

const Hook: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: 'flex-start', alignItems: 'center', paddingTop: 190 }}>
    <div style={{ fontFamily: fonts.inter, fontWeight: 520, fontSize: 190, letterSpacing: '-0.04em', color: t.ink, lineHeight: 1 }}>
      <Words text="Your week is chaos." start={-6} gap={4} arrive="rise" accent={['chaos']} accentStyle={{ color: ORANGE }} leaveAt={T.gather + 4} leave="blur" width={900} align="center" />
    </div>
  </AbsoluteFill>
);

const Count: React.FC = () => {
  const f = useCurrentFrame();
  const out = at(f, 202, 8, ease.in);
  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', gap: 20, opacity: (1 - out) * at(f, T.count - 4, 10), transform: `scale(${logScale(1.12, 1, at(f, T.count - 4, 30))})` }}>
      <div style={{ fontFamily: fonts.inter, fontWeight: 560, fontSize: 330, letterSpacing: '-0.05em', color: t.ink }}>
        <Odometer value={2486} start={T.count} dur={38} sep="," />
      </div>
      <div style={{ fontFamily: fonts.inter, fontWeight: 500, fontSize: 84, color: ORANGE, letterSpacing: '-0.02em' }}>
        <Words text="hours saved" start={T.count + 10} gap={5} arrive="rise" />
      </div>
    </AbsoluteFill>
  );
};

const Lockup: React.FC = () => {
  const f = useCurrentFrame() - T.lockup;
  const p = at(f, 0, 26, ease.out);
  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', background: ORANGE, opacity: at(f, -4, 4) }}>
      <div style={{ transform: `scale(${logScale(0.7, 1, p) * (1 + 0.012 * creep(f, 0, 90))})`, display: 'flex', alignItems: 'center', gap: 36 }}>
        <div style={{ width: 150, height: 150, borderRadius: 75, background: '#fff', boxShadow: '0 20px 60px rgba(120,40,0,.35)' }} />
        <div style={{ fontFamily: fonts.inter, fontWeight: 560, fontSize: 230, letterSpacing: '-0.05em', color: '#fff' }}>Orbit</div>
      </div>
      <div style={{ position: 'absolute', top: 1180, fontFamily: fonts.inter, fontWeight: 500, fontSize: 60, color: '#fff', opacity: at(f, 20, 14) * 0.95, letterSpacing: '-0.01em' }}>orbit.app</div>
    </AbsoluteFill>
  );
};

export const Film: React.FC = () => (
  <AbsoluteFill>
    <Ground color="#F4EFE6" light={{ y: 0.3, amount: 0.5 }} />
    <Hook />
    <Chaos />
    <Planner />
    <Count />
    <Lockup />
    <Flash start={T.hit - 1} dur={9} color="#ffffff" strength={0.55} />
    <Music src="music/bed.mp3" startFrom={2.61} volume={0.5} fadeIn={10} fadeOut={40} breaths={[T.hit]} breathLen={8} duck={[T.hit]} />
    <Cues cues={cues} />
  </AbsoluteFill>
);

export const duration = T.end;
export const LOCKUP = T.lockup;
