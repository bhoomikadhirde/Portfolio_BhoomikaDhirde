import type { ProjectId, Skill, SkillGroupId } from '../../data/types';
import { projectById, skills, study } from '../../data/content';

export type SchoolId = 'fire' | 'earth' | 'sky' | 'gold';
export type QuestId = 'all' | keyof typeof study.questSkills;

export interface School {
  readonly id: SchoolId;
  readonly groups: readonly SkillGroupId[];
  /** Liquid colours for its potions: [deep, bright]. */
  readonly hues: readonly (readonly [string, string])[];
  readonly glow: string;
}

/** Four schools of the Academy; core concepts live in the spellbook rather than on a shelf. */
export const SCHOOLS: readonly School[] = [
  {
    id: 'fire',
    groups: ['languages'],
    hues: [
      ['#8f1d2c', '#ff7a45'],
      ['#7a1440', '#ff5f8f'],
      ['#a33a12', '#ffb347'],
    ],
    glow: '#ff7a45',
  },
  {
    id: 'earth',
    groups: ['web'],
    hues: [
      ['#0f5a42', '#3ee0a0'],
      ['#2f6a1f', '#a8e063'],
    ],
    glow: '#3ee0a0',
  },
  {
    id: 'sky',
    groups: ['ai-data'],
    hues: [
      ['#1d2f7a', '#6fa8ff'],
      ['#0f5f6a', '#2ec4b6'],
      ['#3b2a8a', '#b59bff'],
    ],
    glow: '#6fa8ff',
  },
  {
    id: 'gold',
    groups: ['databases', 'tools'],
    hues: [
      ['#8a5a12', '#ffd36b'],
      ['#6e4a1a', '#e5b84b'],
      ['#7a4a2a', '#ffb98a'],
    ],
    glow: '#e5b84b',
  },
];

export const POTION_SHAPES = ['flask', 'vial', 'square', 'drop', 'round'] as const;
export type PotionShape = (typeof POTION_SHAPES)[number];

export interface Potion {
  readonly skill: Skill;
  readonly label: string;
  readonly school: SchoolId;
  readonly shape: PotionShape;
  readonly hue: readonly [string, string];
}

/** Every potion on the shelves, grouped by school, each with its own bottle and colour. */
export const POTIONS_BY_SCHOOL: Readonly<Record<SchoolId, readonly Potion[]>> = Object.fromEntries(
  SCHOOLS.map((school) => {
    const list = skills
      .filter((s) => school.groups.includes(s.group))
      .map((skill, i): Potion => ({
        skill,
        label: study.potions[skill.name] ?? skill.name,
        school: school.id,
        shape: POTION_SHAPES[(i * 3 + school.id.length) % POTION_SHAPES.length] ?? 'flask',
        hue: school.hues[i % school.hues.length] ?? ['#333', '#999'],
      }));
    return [school.id, list];
  }),
) as unknown as Record<SchoolId, readonly Potion[]>;

export const ALL_POTIONS: readonly Potion[] = SCHOOLS.flatMap((s) => POTIONS_BY_SCHOOL[s.id]);

export function matchesQuest(potion: Potion, quest: QuestId): boolean {
  if (quest === 'all') return true;
  return (study.questSkills[quest] as readonly string[]).includes(potion.skill.name);
}

export function usedInText(count: number): string {
  if (count === 0) return study.usedIn.none;
  if (count === 1) return study.usedIn.one;
  return study.usedIn.many.replace('{n}', String(count));
}

export const projectNames = (ids: readonly ProjectId[]) => ids.map((id) => projectById[id].name);

/** What two potions brew together: the projects that used both skills. */
export function brew(a: string, b: string): readonly ProjectId[] {
  const first = skills.find((s) => s.name === a);
  const second = skills.find((s) => s.name === b);
  if (!first || !second) return [];
  return first.usedIn.filter((id) => second.usedIn.includes(id));
}
