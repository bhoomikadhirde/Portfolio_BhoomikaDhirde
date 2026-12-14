import { filter, gain, noiseLoop, noiseShot, pianoNote, rand, Scene, type AmbienceFactory } from '../kit';

/** The Dressing Table: a slow lo-fi chime progression over soft vinyl hiss. */
const CHORDS = [
  [174.6, 220, 261.6, 329.6], // Fmaj7
  [164.8, 196, 246.9, 293.7], // Em7
  [146.8, 174.6, 220, 261.6], // Dm7
  [130.8, 164.8, 196, 246.9], // Cmaj7
] as const;
const MELODY = [523.3, 587.3, 659.3, 784, 880];
const BAR = 4.2;

const about: AmbienceFactory = (ctx, destination) => {
  const scene = new Scene(ctx, destination);
  const warm = filter(scene, 'lowpass', 1800, 0.5, gain(scene, 0.9));
  noiseLoop(scene, { color: 'pink', level: 0.012, type: 'bandpass', freq: 3000, q: 0.5 });
  scene.every(0.08, 0.9, (t) => noiseShot(scene, t, { type: 'highpass', freq: 3000, dur: 0.006, level: 0.03 }));

  let bar = 0;
  let nextBar = scene.now + 0.5;
  scene.onWindow((_from, to) => {
    while (nextBar < to) {
      const chord = CHORDS[bar % CHORDS.length] ?? CHORDS[0];
      chord.forEach((f, i) => pianoNote(scene, nextBar + i * 0.06, f, 0.045, warm));
      // A few melody notes, lazily off the beat.
      for (let n = 0; n < 3; n += 1) {
        if (Math.random() < 0.55) {
          const note = MELODY[Math.floor(Math.random() * MELODY.length)] ?? 523.3;
          pianoNote(scene, nextBar + 0.9 + n * 1.05 + rand(-0.05, 0.08), note, 0.03, warm);
        }
      }
      bar += 1;
      nextBar += BAR;
    }
  });

  scene.trigger = (event) => {
    if (event !== 'pen') return;
    // Gel pen scratching a few words.
    for (let i = 0; i < 9; i += 1) {
      noiseShot(scene, scene.now + i * rand(0.07, 0.12), { type: 'bandpass', freq: rand(2500, 4500), q: 2, dur: rand(0.05, 0.1), level: 0.08, attack: 0.02 });
    }
  };
  return scene;
};

export default about;
