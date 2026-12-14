import { beePass, bell, birdPhrase, bubble, echo, lfo, noiseLoop, Scene, type AmbienceFactory } from '../kit';

/** The Secret Garden: birdsong, breeze, passing bees and a trickling birdbath. Events: bloom. */
const BLOOM = [784, 987.8, 1174.7, 1568];

const garden: AmbienceFactory = (ctx, destination) => {
  const scene = new Scene(ctx, destination);

  const breeze = noiseLoop(scene, { color: 'pink', level: 0.04, type: 'lowpass', freq: 900 });
  lfo(scene, breeze.level.gain, 0.08, 0.025);
  lfo(scene, breeze.filter?.frequency ?? breeze.level.gain, 0.05, 300);

  noiseLoop(scene, { color: 'pink', level: 0.012, type: 'bandpass', freq: 2600, q: 0.8 });
  scene.every(0.04, 0.16, (t) => bubble(scene, t, 900, 2200, 0.012));

  const birds = echo(scene, { time: 0.19, feedback: 0.2, wet: 0.2 });
  scene.every(1.5, 5, (t) => birdPhrase(scene, t, 0.04, birds));
  scene.every(8, 18, (t) => beePass(scene, t, 0.02));

  const bloomVerb = echo(scene, { time: 0.38, feedback: 0.35, wet: 0.4, tone: 3500 });
  scene.trigger = (event) => {
    if (event !== 'bloom') return;
    const t = scene.now + 0.02;
    BLOOM.forEach((f, i) => bell(scene, t + i * 0.07, f, 0.06 - i * 0.01, bloomVerb));
  };
  return scene;
};

export default garden;
