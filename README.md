# Nithid Guntasin — Portfolio

Portfolio of an AI engineer working on Thai speech models, LLM apps and data pipelines. Next.js and Tailwind CSS, fully static.

**Live:** [nithid-guntasin.vercel.app](https://nithid-guntasin.vercel.app/)

![The overview: name, proof points, the voice demo button and the portrait](docs/overview.png)

## What's on the site

A short overview with one card per piece of work, and a page for each with the evidence: results with how they were measured, a flow diagram of what was built, screenshots or audio, and the full list of what was done.

| Page | What it shows |
|---|---|
| [Overview](https://nithid-guntasin.vercel.app/) | Proof points, a voice-cloning demo you can play, work cards (employment, then projects), research, achievements, skills, education |
| [Provincial Data Pipeline](https://nithid-guntasin.vercel.app/work/aiat) | Public data matched into distinct entities for a government agency's provincial dashboard |
| [Thai Text-To-Speech](https://nithid-guntasin.vercel.app/work/thai-speech) | A 550-hour Thai training set, a fine-tuned TTS model, the voice demo, and the JaiTTS paper |
| [Tam Sang](https://nithid-guntasin.vercel.app/work/tam-sang) | An LLM ordering agent on LINE, measured with an offline test |
| [Scrybe](https://nithid-guntasin.vercel.app/work/scrybe) | A RAG chatbot for university support questions |

![A work page: what was done and its result at the top, an index of its sections on the left](docs/work-page.png)

## How it's built

- **Static:** every page, including each page's link-preview image, is prerendered at build time.
- **One content file:** roles, projects, numbers and links live in `data/profile.ts`. The overview cards and the work pages read the same entries, so a number is stored once.
- **Real audio:** the demo's waveforms are drawn at build time from the WAV files themselves (`lib/waveform.ts`, with tests).
- **Works without JavaScript:** the phone menu and the "How it was measured" notes are native `<details>` elements, and content stays visible if scripts fail.
- **Accessible:** keyboard focus styles, current-section highlighting, `prefers-reduced-motion` support, and Thai text marked with `lang="th"`.

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, IBM Plex Sans and Sans Thai through `next/font`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000; needs Node.js 20.9+
npm run build    # production build, then: npm start
npm test         # waveform reader tests; needs Node.js 22.18+
```

## Where things live

```
app/
  page.tsx               # the overview
  work/<slug>/page.tsx   # one page per piece of work, plus its opengraph-image.tsx
components/              # page sections (Hero, Work, Research, ...) and shared parts (CaseStudy, charts, Pipeline)
data/profile.ts          # all content
lib/                     # the work-page list, the preview-image template, the waveform reader
public/                  # photos, audio, screenshots, the resume PDF
```

| To change | Edit |
|---|---|
| Name, tagline, contact links, hero proof points | `profile` in `data/profile.ts` |
| A work card on the overview | `work` in `data/profile.ts` |
| A work page's content | its entry in `jobs` or `projects` in `data/profile.ts`; its layout in `app/work/<slug>/page.tsx` |
| Voice demo | `voiceDemo` in `data/profile.ts`, with 16-bit PCM WAV files in `public/audio/` |
| Colours and type sizes | the tokens in `app/globals.css` |
| Resume | replace `public/Resume_NithidGuntasin.pdf` |

To replace an image, give the new file a new name: browsers and the image optimizer cache by URL.

## Deploy

Hosted on [Vercel](https://vercel.com/). Every push to `main` deploys to the live site.
