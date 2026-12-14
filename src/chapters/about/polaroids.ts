import { about, dressingTable, education, experience } from '../../data/content';

/** The little painted scene on a polaroid's front. */
export type Vignette = 'campus' | 'laptop' | 'plane' | 'palette' | 'chai' | 'flower' | 'star';

export type Tape = 'blush' | 'lilac' | 'gold';

export interface PolaroidData {
  readonly id: string;
  readonly vignette: Vignette;
  readonly caption: string;
  readonly title: string;
  readonly lines: readonly string[];
  /** A placeholder until Bhoomika adds the real facts. */
  readonly budding: boolean;
}

const TAPES: readonly Tape[] = ['blush', 'lilac', 'gold'];
const FACT_VIGNETTES: readonly Vignette[] = ['chai', 'flower', 'star'];

export const tapeOf = (index: number): Tape => TAPES[index % TAPES.length] ?? 'blush';

/** A gentle, fixed tilt for each polaroid so the desk looks lived-in but never reshuffles. */
export const tiltOf = (index: number): number => [-4, 3, -2, 5, -5, 2, -3][index % 7] ?? 0;

export const fill = (template: string, values: Readonly<Record<string, string | number>>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));

/** "Yeshwantrao Chavan College of Engineering (YCCE)" becomes "YCCE" so it fits on a polaroid. */
const shortName = (name: string): string => /\(([^)]+)\)\s*$/.exec(name)?.[1] ?? name;

/**
 * Built from the `about`, `education` and `experience` data, so adding a fun fact adds a polaroid.
 * Entries still marked TODO collapse into one friendly "coming soon" polaroid per kind.
 */
export function buildPolaroids(): readonly PolaroidData[] {
  const copy = dressingTable.polaroids;
  const list: PolaroidData[] = [];

  const degree = education[0];
  if (degree) {
    list.push({
      id: 'education',
      vignette: 'campus',
      caption: copy.education.caption,
      title: copy.education.title,
      lines: [
        `${degree.qualification}, ${degree.field ?? ''}`.replace(/, $/, ''),
        `${shortName(degree.institution)}, ${degree.location.split(',')[0] ?? degree.location}`,
        [degree.period, degree.detail].filter(Boolean).join(' · '),
      ],
      budding: false,
    });
  }

  const job = experience[0];
  if (job) {
    list.push({
      id: 'internship',
      vignette: 'laptop',
      caption: copy.internship.caption,
      title: copy.internship.title,
      lines: [job.role, `${job.organization} · ${job.period}`, copy.internship.note],
      budding: false,
    });
  }

  list.push({
    id: 'looking-for',
    vignette: 'plane',
    caption: copy.lookingFor.caption,
    title: copy.lookingFor.title,
    lines: [about.lookingFor.text],
    budding: false,
  });

  const hobbies = about.hobbies.filter((h) => !h.todo).map((h) => h.text);
  list.push({
    id: 'hobbies',
    vignette: 'palette',
    caption: copy.hobbies.caption,
    title: copy.hobbies.title,
    lines: hobbies.length > 0 ? hobbies : [copy.hobbies.soon],
    budding: hobbies.length === 0,
  });

  const facts = about.funFacts.filter((f) => !f.todo).map((f) => f.text);
  if (facts.length === 0) {
    list.push({
      id: 'fun-facts',
      vignette: 'chai',
      caption: copy.funFact.soonCaption,
      title: copy.funFact.title,
      lines: [copy.funFact.soon],
      budding: true,
    });
  } else {
    facts.forEach((fact, i) => {
      list.push({
        id: `fun-fact-${i + 1}`,
        vignette: FACT_VIGNETTES[i % FACT_VIGNETTES.length] ?? 'chai',
        caption: fill(copy.funFact.caption, { n: i + 1 }),
        title: copy.funFact.title,
        lines: [fact],
        budding: false,
      });
    });
  }
  return list;
}
