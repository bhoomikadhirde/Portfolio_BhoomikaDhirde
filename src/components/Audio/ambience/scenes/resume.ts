import { crackle, noiseLoop, noiseShot, rand, Scene, type AmbienceFactory } from '../kit';

/** The Royal Scroll: deliberately quiet so the resume stays the focus. Candle, room tone, rare page rustle. */
const resume: AmbienceFactory = (ctx, destination) => {
  const scene = new Scene(ctx, destination);
  noiseLoop(scene, { color: 'brown', level: 0.04, type: 'lowpass', freq: 260 });
  scene.every(0.4, 2.5, (t) => crackle(scene, t, 0.035));
  scene.every(18, 35, (t) => {
    for (let i = 0; i < 3; i += 1) noiseShot(scene, t + i * 0.1, { type: 'bandpass', freq: rand(1500, 3000), dur: 0.14, level: 0.025, attack: 0.04 });
  });
  return scene;
};

export default resume;
