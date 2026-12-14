import { bubble, creak, drip, echo, filter, gain, glide, gull, lfo, noiseLoop, noiseShot, rand, Scene, thunder, toneShot, type AmbienceFactory } from '../kit';

/**
 * The Treasure Voyage. Params (0..1): underwater, storm, cave, night.
 * Events: cannon, thunder, anchor.
 */
const pirate: AmbienceFactory = (ctx, destination, params) => {
  const scene = new Scene(ctx, destination);
  const state = {
    underwater: params.get('underwater') ?? 0,
    storm: params.get('storm') ?? 0,
    cave: params.get('cave') ?? 0,
    night: params.get('night') ?? 0,
  };

  const surface = gain(scene, 1);
  const under = gain(scene, 0);
  const storm = gain(scene, 0);
  const cave = gain(scene, 0);

  // Open sea: a swell bed plus individual waves washing in.
  const swell = noiseLoop(scene, { color: 'brown', level: 0.08, type: 'lowpass', freq: 420, destination: surface });
  lfo(scene, swell.level.gain, 0.09, 0.04);
  scene.every(3.5, 7, (t) => {
    noiseShot(scene, t, { color: 'pink', type: 'lowpass', freq: 300, freqEnd: 1600, dur: rand(3, 4.5), level: 0.07 + state.storm * 0.06, attack: rand(1, 1.6), destination: surface });
  });
  scene.every(5, 12, (t) => {
    if (state.night > 0.5 || state.storm > 0.3) return;
    gull(scene, t, 0.03, surface);
  });
  scene.every(2.5, 6, (t) => creak(scene, t, 0.05, surface));

  // Underwater: muffled rumble and rising bubbles.
  const muffled = noiseLoop(scene, { color: 'brown', level: 0.12, type: 'lowpass', freq: 180, destination: under });
  lfo(scene, muffled.filter?.frequency ?? muffled.level.gain, 0.06, 60);
  scene.every(0.08, 0.6, (t) => bubble(scene, t, 250, 700, 0.03, under));

  // Storm: rain hiss, heavier wind, distant thunder (soft, no sudden loud peaks).
  noiseLoop(scene, { color: 'white', level: 0.02, type: 'highpass', freq: 2500, destination: storm });
  const gale = noiseLoop(scene, { color: 'pink', level: 0.05, type: 'bandpass', freq: 500, q: 0.8, destination: storm });
  lfo(scene, gale.filter?.frequency ?? gale.level.gain, 0.13, 250);
  scene.every(7, 15, (t) => thunder(scene, t, 0.16, storm));

  // Treasure cave: drips echoing off stone.
  const cavern = echo(scene, { time: 0.31, feedback: 0.45, wet: 0.5, tone: 1800, destination: cave });
  noiseLoop(scene, { color: 'brown', level: 0.025, type: 'lowpass', freq: 200, destination: cave });
  scene.every(0.6, 2.2, (t) => drip(scene, t, 0.05, cavern));

  const thunderOut = filter(scene, 'lowpass', 2000, 0.7);
  const apply = () => {
    const above = (1 - state.underwater) * (1 - state.cave);
    glide(scene, surface.gain, above * (1 - state.storm * 0.3));
    glide(scene, under.gain, state.underwater * (1 - state.cave));
    glide(scene, storm.gain, state.storm * above);
    glide(scene, cave.gain, state.cave);
  };
  apply();

  scene.set = (key, value) => {
    if (key in state) {
      state[key as keyof typeof state] = Math.min(Math.max(value, 0), 1);
      apply();
    }
  };
  scene.trigger = (event) => {
    const t = scene.now + 0.03;
    if (event === 'thunder') thunder(scene, t, 0.2, thunderOut);
    if (event === 'anchor') {
      // Chain rattling out, then the anchor's splash.
      for (let i = 0; i < 9; i += 1) {
        noiseShot(scene, t + i * 0.055, { type: 'bandpass', freq: rand(2600, 3600), q: 6, dur: 0.05, level: 0.05 });
      }
      noiseShot(scene, t + 0.55, { color: 'pink', type: 'lowpass', freq: 2400, freqEnd: 300, dur: 0.7, level: 0.12, attack: 0.01 });
    }
    if (event === 'cannon') {
      // A muffled "boom" with a wooden thud; deliberately not harsh.
      toneShot(scene, t, { freq: 90, freqEnd: 35, dur: 0.9, level: 0.35, destination: thunderOut });
      noiseShot(scene, t, { color: 'brown', type: 'lowpass', freq: 900, freqEnd: 120, dur: 1.4, level: 0.4, destination: thunderOut });
      noiseShot(scene, t + 0.02, { type: 'bandpass', freq: 1800, freqEnd: 400, dur: 0.25, level: 0.08, destination: thunderOut });
    }
  };
  return scene;
};

export default pirate;
