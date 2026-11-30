# Networks from zero

A free, bilingual CCNA course in English and Modern Standard Arabic, for adults with no technical background. It goes from binary and cables to routing, switching, wireless, security, cloud, automation and monitoring, in 185 short lessons with animated network diagrams.

Live site: https://ccna-course-two.vercel.app

## What is inside

- 185 lessons in 22 tracks, each in English and Arabic. Switch language from the top bar, or add `?lang=ar` to the address.
- Each lesson is a set of steps over an animated isometric diagram of the network, with the exact commands, realistic terminal output for Cisco IOS, Windows, macOS and Linux, and a short recap.
- Exercise lessons end with a checklist to try on your own computer. Your progress is saved in your browser.
- The content covers both CCNA 200-301 blueprints: version 1.1, live now, and version 2.0, which replaces it on 3 February 2027. Lessons that match an exam topic end with a "For the exam" note.

The full lesson list, with the exam topics each lesson covers, is in [docs/curriculum.md](docs/curriculum.md).

## Run it locally

You need Node.js 20 or later.

```bash
npm install
npm run dev
```

Then open http://127.0.0.1:4300.

Other commands:

```bash
npm test        # run the test suite
npm run build   # build the static site into dist/
```

## How it is built

- Vite and plain JavaScript, no framework. Pages use a hash router (`#/lesson/<id>`).
- Each lesson is a JavaScript module in `site/src/lessons/`, checked by `site/src/lesson-schema.js`.
- The Arabic text for each lesson lives in `site/src/lessons/ar/` and is merged onto the English lesson step by step, so commands and terminal output are written once.
- Tests use Vitest with jsdom. They check every lesson against the schema and every Arabic file against its English lesson.
- The site is deployed on Vercel from the `main` branch.

## Example data

All addresses in the lessons are documentation ranges (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:db8::/32) or private ranges. Names, MAC addresses, passwords and keys are invented.
