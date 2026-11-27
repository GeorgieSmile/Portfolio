<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Portfolio site

Nithid Guntasin's portfolio, live at nithid-guntasin.vercel.app. It mirrors the resume and CV with more room: charts, flow diagrams, screenshots and the voice demo.

## Content

- **Facts:** every claim, number and date traces to the owner's shared fact file `../facts.md`, outside this repo (loaded through the git-ignored `CLAUDE.local.md`), or to the CV in `../LaTex Docs/`. A fact missing from both comes from the owner: ask, then add it to `../facts.md`.
- **Where to edit:** almost everything is in `data/profile.ts`; the README's "Where things live" table maps each part of the site to its field. The overview (`app/page.tsx`) has one card per piece of work (`work`), and each card opens a work page in `app/work/<slug>/`.
- **Room the PDFs lack:** the site keeps entries the resume and CV cut for space (the Thai sentiment app, all 4 hackathons). The site has no page limit, so cut only what the owner asks.
- **Style:** bullets carry no trailing period. Comments in `data/profile.ts` record where a number came from; keep them with the number.
- **Screenshots:** real screens from the owner's own apps, with personal data and payment QR codes blurred (see `public/projects/scrybe-answer-redacted.png`). Give each its true `width` and `height`, plus `displayWidth` for a phone screenshot so it isn't stretched. To replace an image, save it under a new file name: browsers and the image optimizer cache by URL, so the same name keeps showing the old picture.

## Verify

1. `npm run build` (type errors fail it) and `npm test`.
2. Look at the page: `npx next start` after the build, then check the hero and each changed section at 1280 px wide and at 390 px, where the page must not scroll sideways.

## Release

Every push to `main` goes live on Vercel. Commit and push only when the owner asks.
