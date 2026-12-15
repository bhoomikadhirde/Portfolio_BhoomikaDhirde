/**
 * Shared content types. All actual text lives in `content.ts`;
 * this file only describes its shape so both modes stay in sync.
 */

export type ProjectId =
  | 'heaven-fashion'
  | 'rag-chatbot'
  | 'glaucoma-detection'
  | 'doc-saab'
  | 'bespoke-atelier'
  | 'hospital-management'
  | 'flappy-bird'
  | 'snake-game';

export type ChapterId =
  | 'about'
  | 'forest'
  | 'pirate'
  | 'wizard'
  | 'garden'
  | 'resume'
  | 'contact'
  | 'finale';

export type SkillGroupId = 'languages' | 'web' | 'ai-data' | 'databases' | 'core' | 'tools';

/** A link that may not exist yet. `url: null` renders as a clearly marked placeholder. */
export interface MaybeLink {
  readonly label: string;
  readonly url: string | null;
  /** Shown near the link, e.g. "free app, may take a moment to wake up". */
  readonly note?: string;
}

export interface Identity {
  readonly fullName: string;
  readonly shortName: string;
  readonly firstName: string;
  readonly tagline: string;
  readonly role: string;
  readonly location: string;
  readonly email: string;
  readonly linkedin: string;
  readonly github: string;
  readonly resumePath: string;
  readonly resumeFileName: string;
  readonly portraitPath: string;
  readonly portraitAlt: string;
}

export interface EducationEntry {
  readonly id: string;
  readonly qualification: string;
  readonly field?: string;
  readonly institution: string;
  readonly location: string;
  readonly period: string;
  readonly detail?: string;
}

export interface ExperienceEntry {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly location: string;
  readonly period: string;
  readonly highlights: readonly string[];
  readonly link?: MaybeLink;
}

export interface Metric {
  readonly value: string;
  readonly label: string;
}

export interface Project {
  readonly id: ProjectId;
  readonly name: string;
  readonly period?: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly metrics: readonly Metric[];
  readonly tech: readonly string[];
  readonly live: MaybeLink | null;
  readonly repo: MaybeLink;
  /** Path under /public. Missing files fall back to a placeholder. */
  readonly image: string;
  readonly imageAlt: string;
}

export interface Skill {
  readonly name: string;
  readonly group: SkillGroupId;
  /** Projects that used this skill. Drives the "used in N projects" dots. */
  readonly usedIn: readonly ProjectId[];
}

export interface SkillGroup {
  readonly id: SkillGroupId;
  readonly label: string;
}

/** Items still to be written by Bhoomika carry `todo: true` so the UI can flag or hide them. */
export interface TodoText {
  readonly text: string;
  readonly todo?: boolean;
}

export interface BeyondCodeItem {
  readonly id: string;
  readonly kind: 'achievement' | 'certificate' | 'hackathon' | 'workshop' | 'hobby';
  readonly title: string;
  readonly detail: string;
  readonly date?: string;
  readonly link?: MaybeLink;
  readonly todo?: boolean;
}

export interface AboutContent {
  readonly bio: readonly TodoText[];
  readonly hobbies: readonly TodoText[];
  readonly funFacts: readonly TodoText[];
  readonly lookingFor: TodoText;
}

export interface SiteMeta {
  readonly title: string;
  readonly description: string;
  readonly coverTitle: string;
}

/** A chapter of the magical book, as shown in the table of contents and on its title page. */
export interface ChapterMeta {
  readonly number: number;
  /** Short name on the contents page, e.g. "Projects". */
  readonly label: string;
  /** The chapter's storybook title, e.g. "The Treasure Voyage". */
  readonly title: string;
  /** One line under the label on the contents page. */
  readonly hint: string;
}

export type CollectibleId = 'heart' | 'acorn' | 'pearl' | 'wand' | 'lily' | 'quill' | 'star';

export interface Collectible {
  readonly id: CollectibleId;
  readonly name: string;
  readonly chapter: ChapterId;
}
