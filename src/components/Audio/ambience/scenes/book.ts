import { crackle, drone, filter, gain, lfo, noiseLoop, rand, Scene, type AmbienceFactory } from '../kit';

/** The candle-lit room around the open book: quiet room tone, candle crackle, a warm low pad. */
const book: AmbienceFactory = (ctx, destination) => {
  const scene = new Scene(ctx, destination);
  noiseLoop(scene, { color: 'brown', level: 0.05, type: 'lowpass', freq: 300 });
  const pad = filter(scene, 'lowpass', 600, 0.5, gain(scene, 0.5));
  lfo(scene, pad.frequency, 0.05, 220);
  [110, 164.8, 220.5, 277.2].forEach((freq, i) => drone(scene, { freq, level: 0.018 - i * 0.003, detune: rand(-6, 6), destination: pad }));
  scene.every(0.15, 1.4, (t) => crackle(scene, t, 0.05));
  return scene;
};

export default book;
