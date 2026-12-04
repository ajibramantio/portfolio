import React from 'react';
import Section from '../layout/Section';
import { experiences } from '../../data/experiences';

export default function Experience() {
  return (
    <Section id="experiences" number="03" title="Experience" description="Where I've made an impact.">
      <div>
        {experiences.map((experience, index) => (
          <article key={`${experience.title}-${experience.details}`} className="grid gap-5 border-t border-ink/15 py-8 md:grid-cols-12 md:gap-8 md:py-10">
            <div className="md:col-span-4">
              <p className="mb-3 text-xs tracking-widest text-accent">0{index + 1}</p>
              <h3 className="text-xl font-semibold">{experience.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{experience.details}</p>
            </div>
            <div className="md:col-span-8">
              <p className="max-w-2xl leading-relaxed text-ink/80">{experience.description}</p>
              <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                {experience.tech.map((tech) => (
                  <li key={tech} className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/75">{tech}</li>
                ))}
              </ul>
              {experience.live && (
                <a href={experience.live} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-ink">
                  Visit website <span aria-hidden="true">&#8599;</span><span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
