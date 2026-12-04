import React from 'react';
import Section from '../layout/Section';
import { skillCategories } from '../../data/skills';

export default function Skills() {
  return (
    <Section id="skills" number="02" title="Skills" description="The tools I work with.">
      <div className="grid gap-8 md:grid-cols-3 md:gap-10">
        {skillCategories.map(({ title, skills }, index) => (
          <div key={title} className="border-t border-ink/25 pt-6">
            <p className="mb-8 text-xs tracking-widest text-accent">0{index + 1}</p>
            <h3 className="mb-5 text-xl font-semibold">{title}</h3>
            <ul className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li key={skill} className="rounded-full border border-ink/15 px-3 py-1.5 text-sm text-ink/80">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
