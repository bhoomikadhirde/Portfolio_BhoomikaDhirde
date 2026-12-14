import { birdPhrase, bubble, cricketChirp, echo, gain, glide, lfo, noiseLoop, owlHoot, rand, Scene, type AmbienceFactory } from '../kit';

/**
 * Whispers of My Journey: the soundscape follows the walk.
 * Params: dusk 0..1 (morning birdsong -> evening crickets), stream 0..1 (near the water).
 * Events: owl.
 */
const forest: AmbienceFactory = (ctx, destination, params) => {
  const scene = new Scene(ctx, destination);
  let dusk = params.get('dusk') ?? 0;
  let stream = params.get('stream') ?? 0.35;

  const wind = noiseLoop(scene, { color: 'pink', level: 0.05, type: 'lowpass', freq: 650 });
  lfo(scene, wind.level.gain, 0.07, 0.025);
  const leaves = noiseLoop(scene, { color: 'white', level: 0.006, type: 'bandpass', freq: 5000, q: 0.6 });
  lfo(scene, leaves.level.gain, 0.11, 0.005);

  const water = gain(scene, stream);
  noiseLoop(scene, { color: 'pink', level: 0.035, type: 'bandpass', freq: 1400, q: 0.5, destination: water });
  scene.every(0.03, 0.18, (t) => bubble(scene, t, 500, 1400, 0.018, water));

  const birds = echo(scene, { time: 0.23, feedback: 0.25, wet: 0.25 });
  scene.every(1.2, 4.5, (t) => {
    if (Math.random() > 1 - dusk * 0.9) return;
    birdPhrase(scene, t, 0.05 * (1 - dusk * 0.8), birds);
  });
  scene.every(0.35, 1.1, (t) => {
    if (Math.random() > dusk * 1.3 - 0.15) return;
    cricketChirp(scene, t, rand(4300, 4700), 0.02 * dusk);
  });

  const owlDelay = echo(scene, { time: 0.35, feedback: 0.3, wet: 0.35, tone: 1200 });
  scene.set = (key, value) => {
    if (key === 'dusk') dusk = Math.min(Math.max(value, 0), 1);
    if (key === 'stream') {
      stream = Math.min(Math.max(value, 0), 1);
      glide(scene, water.gain, stream);
    }
  };
  scene.trigger = (event) => {
    if (event === 'owl') owlHoot(scene, scene.now + 0.05, 0.12, owlDelay);
  };
  return scene;
};

export default forest;
