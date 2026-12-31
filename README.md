# Shashin R — Portfolio

Personal portfolio for **Shashin R** (Software Engineer · Full Stack & GenAI Developer), built with React, TypeScript, Vite, Tailwind CSS v4, and Framer Motion.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Updating Content & Adding Future Projects

All profile details, experience entries, projects, skills, certifications, and leadership roles live in a single typed file:

- `src/data/portfolioData.ts`

To add a project screenshot later (for example, `DealerPulse`), place the image inside `public/images/` and set `imageUrl: './images/<filename>'` on the project entry in `src/data/portfolioData.ts`.

To update the downloadable & in-page resume PDF, replace `public/Shashin_R_Resume.pdf`.
