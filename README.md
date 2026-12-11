# Nathaniel C. Alvarez — Software Developer Portfolio

A custom charcoal-and-sage software-developer portfolio built with React and Vite. Includes responsive project showcases with actual application screenshots, project filters and detail dialogs, technology cards, searchable Git commands with clipboard copying, certificate PDFs, and direct email/LinkedIn links.

## Run in VS Code
1. Install Node.js LTS.
2. Open this folder (the folder containing package.json).
3. Open Terminal → New Terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the Local URL printed in the terminal.

## Production
- `npm run build` creates `dist`.
- `npm run preview` previews the production build.
- Deploy to Vercel using the Vite preset: build `npm run build`, output `dist`.

## Project files
- `src.jsx`: page sections, filters, skills, dialogs
- `src/components/Hero.jsx`: full-name introduction and developer profile
- `src/data/portfolio.js`: project information, email, LinkedIn
- `src/hooks/useDialogAccessibility.js`: keyboard focus management and scroll locking
- `data.js`: original certificate filenames and Git command reference
- `style.css`: design system, motion, responsive layouts
- `public/images/`: actual project screenshots
- `public/certificates/`: original PDF certificates and badge collection
- `index.html`: title, favicon, metadata

## Accessibility and checks
- Reduced-motion support, semantic sections, visible focus states, labeled controls, Escape-to-close dialogs, and dialog focus trapping.
- Tested at 390px, 768px, and 1440px for horizontal overflow.
- Verified project filters, dialogs, Git search, PDF links, contact links, and mobile navigation.
- Google Fonts are optional; system fonts are provided as fallbacks.

The site describes supplied live projects without inventing employment experience or claiming unverified project-specific technology stacks.
