# Ansh Goyal — Portfolio

Personal portfolio built with Next.js, React, TypeScript, and Three.js. Includes an animated drone background, scroll-driven project presentations, mobile certificate and exploration decks, and a downloadable CV.

## Run locally

```sh
npm ci
npm run dev
```

## Checks and production

```sh
npm run lint
npx tsc --noEmit --incremental false
node --experimental-strip-types --test components/motion/scene-timeline.test.mjs
npm run build
npm run start
```

## Edit content

Content lives in `content/`: profile, projects, certificates, achievements, experience, skills, education, navigation, and resume configuration. Public photographs, videos, certificates, fonts, drone model, and the final CV are in `public/`. Keep evidence and descriptions factual. Draft projects are excluded from public lists and routes. Remaining certificate descriptions and achievement details can be completed later.

The final CV is `public/cv/ansh-goyal-cv.pdf`. Mobile hides the desktop navigation and drone cursor; the animated hero drone remains available on mobile. Motion respects reduced-motion preferences.

## Deploy on Vercel

1. Import this GitHub repository into Vercel.
2. Keep the detected Next.js framework and default build settings. Use the repository root.
3. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS website URL.
4. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` when ready for search engines.
5. Deploy, then check mobile layout, project links, media, CV download, and contact links on the public URL.

The default production URL is https://ansh-portfolio-blond.vercel.app. Vercel production deployments allow indexing by default; preview deployments stay noindex. NEXT_PUBLIC_ALLOW_INDEXING=false disables indexing explicitly. Future GitHub updates can automatically redeploy through Vercel's Git integration.

Local dependencies, build output, browser profiles, environment files, and archived originals are excluded through `.gitignore`. Use the lockfile for reproducible installs.

