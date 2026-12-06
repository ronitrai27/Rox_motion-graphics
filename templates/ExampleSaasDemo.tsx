// Example: ~40 s SaaS demo in the Rox style. 1920x1080 @ 30 fps.
// Replace the props / public assets with the user's material:
//   public/ui/form.png, public/ui/questions.png, public/ui/dashboard.png (2x stills from the raw recording)
//   public/clips/proof.mp4 (real footage), public/props/*.png (pain collage cards), public/audio/music.mp3
// Register in Root.tsx:
//   <Composition id="SaasDemo" component={SaasDemo} durationInFrames={1012} fps={30}  // = beat(70) at 125 BPM; recompute if bpm changes width={1920} height={1080}
//     schema={saasDemoSchema} defaultProps={defaultSaasDemoProps} />
import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useVideoConfig} from 'remotion';
import {Audio, Video} from '@remotion/media';
import {z} from 'zod';
import {
  Aurora,
  Camera,
  CountUp,
  Cursor,
  DARK,
  DEMO_WARM,
  EndCard,
  GlassPill,
  KineticLine,
  LAVENDER,
  LightBurst,
  makeBeat,
  Orb,
  PropBurst,
  Screen3D,
  words,
} from './rox-kit';

export const saasDemoSchema = z.object({
  product: z.string(),
  hook: z.string(),
  turn: z.string(),
  intro: z.string(),
  role: z.string(),
  features: z.array(z.object({line: z.string(), still: z.string(), focus: z.object({x: z.number(), y: z.number()})})),
  outcome: z.string(),
  metric: z.object({label: z.string(), from: z.number(), to: z.number()}),
  cta: z.string(),
  bpm: z.number(),
  firstBeat: z.number(),
});

export const defaultSaasDemoProps: z.infer<typeof saasDemoSchema> = {
  product: 'acme.ai',
  hook: 'Hiring is *tough.*',
  turn: 'We just made it *easy.*',
  intro: "Hi, I'm *Acme.*",
  role: 'Your AI interviewer.',
  features: [
    {line: 'Create interviews in *seconds.*', still: 'ui/form.png', focus: {x: 0, y: 0}},
    {line: 'AI-generated *questions.*', still: 'ui/questions.png', focus: {x: 260, y: 120}},
  ],
  outcome: 'Then you get *everything.*',
  metric: {label: 'Start screening', from: 0, to: 50},
  cta: 'Book Demo',
  bpm: 125,
  firstBeat: 0.13,
};

const PAIN = ['props/card1.png', 'props/card2.png', 'props/card3.png', 'props/card4.png', 'props/card5.png', 'props/card6.png'];

export const SaasDemo: React.FC<z.infer<typeof saasDemoSchema>> = (p) => {
  const {fps, width, height} = useVideoConfig();
  const beat = makeBeat(fps, p.bpm, p.firstBeat);
  // Beat plan (each scene starts on a beat). Adjust counts to match VO.
  const S = {
    hook: 0,
    turn: beat(4),
    intro: beat(6),
    bridge: beat(11),
    f1: beat(14),
    f2: beat(20),
    click: beat(26),
    proof: beat(29),
    outcome: beat(41),
    burst: beat(53),
    metric: beat(56),
    end: beat(62),
    total: beat(70),
  };
  const dur = (a: number, b: number) => b - a;

  return (
    <AbsoluteFill style={{fontFamily: 'Inter, system-ui, sans-serif', backgroundColor: '#000'}}>
      <Audio src={staticFile('audio/music.mp3')} volume={0.9} />

      {/* 1. HOOK — pain collage + word reveal, fast */}
      <Sequence name="Hook" from={S.hook} durationInFrames={dur(S.hook, S.turn)}>
        <AbsoluteFill style={{backgroundColor: DARK.bg}} />
        <PropBurst
          dim={0.35}
          items={PAIN.map((src, i) => ({
            src: staticFile(src),
            x: (i % 3) * width * 0.33 + 40,
            y: i < 3 ? 60 : height - 300,
            w: 380,
            delay: 3 + i * 2,
          }))}
        />
        <KineticLine words={words(p.hook)} start={3} stagger={5} />
      </Sequence>

      {/* 2. TURN — hard cut to black on beat, light rises */}
      <Sequence name="Turn" from={S.turn} durationInFrames={dur(S.turn, S.intro)}>
        <Aurora palette={DARK} />
        <KineticLine words={words(p.turn)} stagger={4} />
      </Sequence>

      {/* 3. BRAND INTRO — act change to light, mascot orb */}
      <Sequence name="Intro" from={S.intro} durationInFrames={dur(S.intro, S.bridge)}>
        <Aurora palette={LAVENDER} floor={false} />
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <Orb size={420} style={{opacity: 0.85}} />
        </AbsoluteFill>
        <Sequence durationInFrames={beat(2) - beat(0)}>
          <KineticLine words={words(p.intro)} palette={LAVENDER} />
        </Sequence>
        <Sequence from={beat(2) - beat(0)}>
          <KineticLine words={words(p.role)} palette={LAVENDER} weight={600} />
        </Sequence>
      </Sequence>

      {/* 4. BRIDGE */}
      <Sequence name="Bridge" from={S.bridge} durationInFrames={dur(S.bridge, S.f1)}>
        <Aurora palette={DEMO_WARM} />
        <KineticLine words={words('Let me show you how this works.')} stagger={4} />
      </Sequence>

      {/* 5. FEATURES — 3D tilt-in, then punch-in on the control, cursor click */}
      {p.features.map((f, i) => {
        const from = i === 0 ? S.f1 : S.f2;
        const to = i === 0 ? S.f2 : S.click;
        const len = to - from;
        return (
          <Sequence key={f.still} name={`Feature ${i + 1}`} from={from} durationInFrames={len}>
            <Aurora palette={DEMO_WARM} />
            <Camera
              keys={[
                {f: 0, scale: 1},
                {f: Math.round(len * 0.45), scale: 1},
                {f: Math.round(len * 0.6), scale: 1.9, x: -f.focus.x * 1.9, y: -f.focus.y * 1.9},
              ]}
            >
              <Screen3D src={staticFile(f.still)} />
            </Camera>
            <Cursor
              path={[
                {f: Math.round(len * 0.6), x: width * 0.8, y: height * 0.9},
                {f: Math.round(len * 0.8), x: width / 2, y: height / 2},
              ]}
              clicks={[Math.round(len * 0.82)]}
            />
            <Sequence from={Math.round(len * 0.1)}>
              <KineticLine
                words={words(f.line)}
                size={56}
                style={{position: 'absolute', bottom: 70, textShadow: '0 4px 30px rgba(0,0,0,0.6)'}}
              />
            </Sequence>
          </Sequence>
        );
      })}

      {/* 6. CLICK-AS-TRANSITION */}
      <Sequence name="Create click" from={S.click} durationInFrames={dur(S.click, S.proof)}>
        <Aurora palette={DARK} />
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', scale: '1.8'}}>
          <GlassPill label="Create" fillAt={18} />
        </AbsoluteFill>
        <Cursor path={[{f: 0, x: width * 0.7, y: height * 0.75}, {f: 14, x: width * 0.56, y: height * 0.52}]} clicks={[16]} />
      </Sequence>

      {/* 7. PROOF — real footage, slow push */}
      <Sequence name="Proof" from={S.proof} durationInFrames={dur(S.proof, S.outcome)}>
        <Aurora palette={DEMO_WARM} />
        <Camera keys={[{f: 0, scale: 1}, {f: dur(S.proof, S.outcome), scale: 1.08}]} drift={0}>
          <Screen3D>
            <Video src={staticFile('clips/proof.mp4')} muted style={{width: '100%', display: 'block'}} />
          </Screen3D>
        </Camera>
      </Sequence>

      {/* 8. OUTCOME — continuous camera over one big dashboard */}
      <Sequence name="Outcome" from={S.outcome} durationInFrames={dur(S.outcome, S.burst)}>
        <Aurora palette={DEMO_WARM} />
        <Sequence durationInFrames={beat(3) - beat(0)}>
          <KineticLine words={words(p.outcome)} />
        </Sequence>
        <Sequence from={beat(3) - beat(0)}>
          <Camera
            keys={[
              {f: 0, scale: 1},
              {f: 30, scale: 1.6, x: 300, y: 150},
              {f: 75, scale: 1.6, x: -300, y: 150},
              {f: 120, scale: 2.1, x: -500, y: -200},
            ]}
          >
            <Screen3D src={staticFile('ui/dashboard.png')} widthPct={80} />
          </Camera>
        </Sequence>
      </Sequence>

      {/* 9. REWARD BURST */}
      <Sequence name="Burst" from={S.burst} durationInFrames={dur(S.burst, S.metric)}>
        <Aurora palette={DARK} />
        <LightBurst label="Done" />
      </Sequence>

      {/* 10. METRIC */}
      <Sequence name="Metric" from={S.metric} durationInFrames={dur(S.metric, S.end)}>
        <Aurora palette={DARK} />
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <Orb size={300} style={{position: 'absolute', opacity: 0.8}} />
          <div style={{color: 'white', fontSize: 72, fontWeight: 500, display: 'flex', gap: 24, alignItems: 'baseline'}}>
            {p.metric.label} <CountUp from={p.metric.from} to={p.metric.to} start={6} dur={30} style={{fontSize: 110, fontWeight: 700}} />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 11. LOGO + CTA */}
      <Sequence name="End card" from={S.end} durationInFrames={dur(S.end, S.total)}>
        <EndCard name={p.product} cta={p.cta} />
      </Sequence>
    </AbsoluteFill>
  );
};
