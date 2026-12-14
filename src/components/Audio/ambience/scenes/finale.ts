import { bell, drone, echo, filter, gain, lfo, rand, Scene, type AmbienceFactory } from '../kit';

/** The secret last page: a slow music box over a warm pad. */
const TUNE = [1046.5, 1318.5, 1568, 1318.5, 1174.7, 1568, 2093, 1760];

const finale: AmbienceFactory = (ctx, destination) => {
  const scene = new Scene(ctx, destination);
  const pad = filter(scene, 'lowpass', 700, 0.5, gain(scene, 0.6));
  lfo(scene, pad.frequency, 0.05, 250);
  [130.8, 196, 261.6, 329.6].forEach((freq) => drone(scene, { freq, level: 0.012, detune: rand(-6, 6), destination: pad }));

  const box = echo(scene, { time: 0.45, feedback: 0.3, wet: 0.35, tone: 3500 });
  let step = 0;
  let next = scene.now + 0.8;
  scene.onWindow((_from, to) => {
    while (next < to) {
      const f = TUNE[step % TUNE.length] ?? 1046.5;
      bell(scene, next, f, 0.035, box);
      step += 1;
      // Phrase of eight, then a breath.
      next += step % TUNE.length === 0 ? 3.2 : 0.62;
    }
  });
  return scene;
};

export default finale;
