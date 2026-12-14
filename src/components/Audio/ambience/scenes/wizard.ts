import { bell, bubble, crackle, drone, echo, filter, gain, lfo, noiseLoop, noiseShot, rand, Scene, type AmbienceFactory } from '../kit';

/** The Enchanted Study: hearth crackle, a bubbling cauldron, glassy chimes and a soft pad. Events: chime, bubble, rustle. */
const GLASS = [1318.5, 1568, 1760, 2093, 2349.3];

const wizard: AmbienceFactory = (ctx, destination) => {
  const scene = new Scene(ctx, destination);

  const hearth = noiseLoop(scene, { color: 'brown', level: 0.07, type: 'lowpass', freq: 380 });
  lfo(scene, hearth.level.gain, 0.3, 0.02);
  scene.every(0.05, 0.5, (t) => crackle(scene, t, 0.06));

  const cauldron = filter(scene, 'lowpass', 1100, 0.7, gain(scene, 0.8));
  scene.every(0.06, 0.4, (t) => bubble(scene, t, 160, 420, 0.04, cauldron));

  const pad = filter(scene, 'lowpass', 900, 0.6, gain(scene, 0.6));
  lfo(scene, pad.frequency, 0.04, 400);
  // A minor-ninth colour: mysterious but warm.
  [110, 130.8, 164.8, 246.9].forEach((freq, i) => drone(scene, { freq, type: i === 0 ? 'sine' : 'triangle', level: 0.012, detune: rand(-8, 8), destination: pad }));

  const glass = echo(scene, { time: 0.42, feedback: 0.4, wet: 0.45, tone: 4000 });
  scene.every(4, 10, (t) => {
    const f = GLASS[Math.floor(Math.random() * GLASS.length)] ?? 1568;
    bell(scene, t, f, 0.03, glass);
  });
  const rustle = (t: number) => {
    for (let i = 0; i < 4; i += 1) noiseShot(scene, t + i * 0.08, { type: 'bandpass', freq: rand(1500, 3500), q: 1, dur: 0.15, level: 0.035, attack: 0.04 });
  };
  scene.every(12, 25, rustle);

  scene.trigger = (event) => {
    const t = scene.now + 0.02;
    if (event === 'chime') [1568, 2093, 2637].forEach((f, i) => bell(scene, t + i * 0.09, f, 0.06, glass));
    if (event === 'bubble') for (let i = 0; i < 10; i += 1) bubble(scene, t + i * rand(0.04, 0.09), 200, 600, 0.07, cauldron);
    if (event === 'rustle') rustle(t);
  };
  return scene;
};

export default wizard;
