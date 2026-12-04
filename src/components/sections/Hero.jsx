import React from 'react';
import profilePhoto from '../../assets/half_body.png';

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="scroll-mt-24 px-5 sm:px-8">
      <div className="mx-auto grid min-h-[min(760px,calc(100vh-5rem))] max-w-6xl items-center gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-7">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            Software Developer
          </p>
          <h1 id="hero-title" className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Bramantio<br />Krisno Aji<span className="text-accent">.</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink/75 sm:text-xl">
            Building modern web applications with clean code and user-focused design.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#experiences" className="inline-flex min-h-12 items-center gap-5 rounded bg-accent px-6 text-sm font-semibold text-canvas transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              View experience <span aria-hidden="true">&rarr;</span>
            </a>
            <a href="#about" className="inline-flex min-h-12 items-center rounded border border-ink/30 px-6 text-sm font-semibold text-ink transition-colors hover:border-ink">
              Get to know me
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm md:col-span-5 md:ml-auto md:mr-0">
          <div aria-hidden="true" className="absolute -left-3 -top-3 h-24 w-24 border-l border-t border-accent/70" />
          <div className="aspect-[4/5] overflow-hidden bg-ink/5">
            <img src={profilePhoto} alt="Bramantio Krisno Aji" className="h-full w-full object-cover object-top" />
          </div>
          <p className="mt-4 text-right text-xs uppercase tracking-[0.2em] text-ink/60">Portfolio / Introduction</p>
        </div>
      </div>
    </section>
  );
}
