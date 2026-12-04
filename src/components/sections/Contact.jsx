import React from 'react';
import Section from '../layout/Section';

const contacts = [
  { label: 'Email', display: 'bramantioaji@gmail.com', href: 'mailto:bramantioaji@gmail.com' },
  { label: 'LinkedIn', display: 'linkedin.com/in/bramantio-aji', href: 'https://linkedin.com/in/bramantio-aji' },
  { label: 'GitHub', display: 'github.com/ajibramantio', href: 'https://github.com/ajibramantio' },
];

export default function Contact() {
  return (
    <Section id="contact" number="04" title="Contact" description="Let's start a conversation.">
      <div className="grid gap-10 md:grid-cols-12">
        <p className="max-w-md text-lg leading-relaxed text-ink/75 md:col-span-5">
          I'm always open to discussing new opportunities, interesting experiences, or just having a conversation about technology.
        </p>
        <ul className="md:col-span-7">
          {contacts.map(({ label, display, href }) => {
            const external = href.startsWith('https://');
            return (
              <li key={label} className="border-t border-ink/15">
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group flex min-h-20 items-center justify-between gap-4 py-4 transition-colors hover:text-accent"
                >
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-widest text-ink/60">{label}</span>
                    <span className="mt-2 block break-all text-base sm:text-lg">{display}</span>
                  </span>
                  <span aria-hidden="true" className="text-xl text-accent transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">&#8599;</span>
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
