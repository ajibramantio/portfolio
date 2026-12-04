import React, { useEffect, useRef, useState } from 'react';

export default function Section({ id, number, title, description, children }) {
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-6xl border-t border-ink/15 py-20 md:py-28 lg:py-32">
        <div>
          <div className={`mb-12 grid gap-5 md:mb-16 md:grid-cols-12 ${revealed ? 'motion-safe:animate-reveal' : ''}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent md:col-span-3">
              {number} / {title}
            </p>
            <div className="md:col-span-9">
              <h2 id={`${id}-title`} className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                {description || title}
              </h2>
            </div>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
