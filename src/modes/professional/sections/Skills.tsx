import type { CSSProperties } from 'react';
import { skillGroups, skills } from '../../../data/content';
import { Section } from '../Section';

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with" theme="burgundy">
      <div className="pro-skills">
        {skillGroups.map((group, groupIndex) => {
          const groupSkills = skills.filter((skill) => skill.group === group.id);
          if (groupSkills.length === 0) return null;
          return (
            <div
              key={group.id}
              className="pro-skills__group"
              style={{ '--group-i': groupIndex } as CSSProperties}
            >
              <h3 className="pro-skills__title">{group.label}</h3>
              <ul className="pro-chips">
                {groupSkills.map((skill, chipIndex) => (
                  <li
                    key={skill.name}
                    className="pro-chip"
                    style={{ '--chip-i': chipIndex } as CSSProperties}
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
