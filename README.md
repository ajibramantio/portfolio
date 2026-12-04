# Portfolio Website

A responsive personal portfolio built with React and Tailwind CSS. The site introduces Bramantio Krisno Aji, his skills, experience, and contact information.

## Development

Install dependencies and start the development server:

```bash
npm install
npm start
```

Run the tests and create a production build:

```bash
npm test -- --watchAll=false
npm run build
```

Deploy the production build to GitHub Pages with `npm run deploy`.

## Structure and design

- `src/components/layout/`: navigation, shared section layout, and footer.
- `src/components/sections/`: the hero, about, skills, experience, and contact sections.
- `src/data/`: navigation, skills, and experience content.
- `src/assets/`: images and other static assets.

The design uses `#121417` for the background, `#D9DCE1` for text, and `#FF5A1F` as an accent. Section reveals use `IntersectionObserver` and CSS transforms; content remains visible when the observer is unavailable. Animations and smooth scrolling respect the user's reduced-motion preference.

The experience section retains the `#experiences` anchor for existing links.
