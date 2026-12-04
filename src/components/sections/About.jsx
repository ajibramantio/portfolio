import React from 'react';
import Section from '../layout/Section';

export default function About() {
  return (
    <Section id="about" number="01" title="About" description="A little about me.">
      <div className="grid gap-8 md:grid-cols-12">
        <p className="text-sm uppercase tracking-[0.15em] text-ink/60 md:col-span-3">The person behind the code</p>
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-ink/80 md:col-span-9">
          <p>
            I am an experienced Software Engineer specializing in the JavaScript ecosystem (React, Vue, and Node.js).
            I use TypeScript to build scalable, maintainable web applications and streamline development workflows.
            My focus is on driving innovation and delivering robust solutions that support business growth and user engagement.
          </p>
          <p>
            With experience in modern web technologies, I strive to write clean, maintainable code and stay up-to-date
            with the latest industry trends and best practices.
          </p>
          <a
            href="https://drive.google.com/file/d/13x2QBZbPlax5FSenMkI5_LhNvZxwZTXY/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-3 text-base font-semibold text-accent underline decoration-accent/40 underline-offset-8 transition-colors hover:text-ink"
          >
            See my resume <span aria-hidden="true">&#8599;</span><span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </Section>
  );
}
