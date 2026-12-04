import React from 'react';

export default function Footer() {
  return (
    <footer className="px-5 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-ink/15 py-8 text-sm text-ink/70 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Bramantio Krisno Aji. All rights reserved.</p>
        <a href="#home" className="w-fit transition-colors hover:text-accent">Back to top &uarr;</a>
      </div>
    </footer>
  );
}
