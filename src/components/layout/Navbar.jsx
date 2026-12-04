import React, { useEffect, useRef, useState } from 'react';
import { navigation } from '../../data/navigation';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    navigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const links = navigation.map(({ id, label }) => (
    <li key={id}>
      <a
        href={`#${id}`}
        aria-current={activeSection === id ? 'location' : undefined}
        onClick={() => setMenuOpen(false)}
        className={`flex min-h-11 items-center text-sm font-medium transition-colors hover:text-accent ${
          activeSection === id ? 'text-accent' : 'text-ink/75'
        }`}
      >
        {label}
      </a>
    </li>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-canvas">
      <nav aria-label="Main navigation" className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-20 items-center justify-between gap-6">
          <a href="#home" className="text-base font-bold tracking-tight text-ink">
            BKA<span className="text-accent">.</span>
            <span className="sr-only"> Back to home</span>
          </a>
          <ul className="hidden items-center gap-8 md:flex">{links}</ul>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex min-h-11 min-w-11 items-center justify-center rounded border border-ink/25 text-ink transition-colors hover:border-accent hover:text-accent md:hidden"
          >
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {menuOpen ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 17h18" />}
            </svg>
          </button>
        </div>
        <ul id="mobile-menu" hidden={!menuOpen} className="border-t border-ink/10 pb-4 pt-2 md:hidden">
          {links}
        </ul>
      </nav>
    </header>
  );
}
