import { bubble, cricketChirp, echo, filter, gain, lfo, noiseLoop, pianoNote, rand, Scene, type AmbienceFactory } from '../kit';

/** The Lantern Night: crickets, a calm river and a sparse, quiet piano. Events: release (a lantern floats away). */
const NOTES = [392, 440, 523.3, 587.3, 659.3, 784];

const contact: AmbienceFactory = (ctx, destination) => {
  const scene = new Scene(ctx, destination);

  const river = noiseLoop(scene, { color: 'pink', level: 0.03, type: 'lowpass', freq: 700 });
  lfo(scene, river.level.gain, 0.1, 0.012);
  scene.every(0.1, 0.5, (t) => bubble(scene, t, 300, 800, 0.012));

  scene.every(0.3, 0.9, (t) => cricketChirp(scene, t, rand(4200, 4800), 0.014));
  scene.every(0.5, 1.6, (t) => cricketChirp(scene, t, rand(3700, 3900), 0.008));

  const piano = echo(scene, { time: 0.55, feedback: 0.35, wet: 0.35, tone: 1800, destination: filter(scene, 'lowpass', 2200, 0.5, gain(scene, 0.9)) });
  scene.every(2.4, 5.5, (t) => {
    const note = NOTES[Math.floor(Math.random() * NOTES.length)] ?? 523.3;
    pianoNote(scene, t, note, 0.035, piano);
    if (Math.random() < 0.4) pianoNote(scene, t + 0.02, note / 2, 0.025, piano);
  });

  scene.trigger = (event) => {
    if (event !== 'release') return;
    const t = scene.now + 0.02;
    [523.3, 659.3, 784, 1046.5].forEach((f, i) => pianoNote(scene, t + i * 0.18, f, 0.05, piano));
  };
  return scene;
};

export default contact;
