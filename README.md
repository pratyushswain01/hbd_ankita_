# Ankita — A Little World of Magic ✨

A private birthday surprise built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide.

## Start (needs Node.js 20.9 or newer, from nodejs.org)

1. Unzip, then open a terminal inside the folder.
2. `npm install`
3. Copy `.env.example` to `.env.local` and set `SITE_PASSWORD`.
4. `npm run dev` and open http://localhost:3000

## Make it yours

| What | Where |
|---|---|
| Name, greeting, letter, timeline, reasons, captions, wish, secret, final message | `src/data/birthday-content.ts` |
| Photos | Put them in `private/photos/`, then write each file name in the `photos` list |
| Song | Replace `public/music/our-song.mp3` (keep the name) |
| Album cover | Add `public/music/cover.jpg`, set `music.artwork` to `/music/cover.jpg` |
| Countdown | Set `birthdayDate` to `"YYYY-MM-DD"` |

The name also appears inside some sentences, so search the file for "Ankita" / "ANKITA" if you change it.
Photos: JPG, PNG or WebP (not HEIC), portrait 4:5 looks best. Resize to about 1600 px and under 1 MB each; they are served as they are.
Remove the location data from photos before using them.

Replace the sample timeline texts before you share the site.

## Deploy privately on Vercel

Deploy from your computer so that private photos never pass through a git repository:

```bash
npx vercel                      # sign in and create the project
npx vercel env add SITE_PASSWORD production
npx vercel --prod
```

If you deploy from GitHub instead, your real photos are skipped (they are git-ignored on purpose)
and so is any extra file in `public/music/` such as a cover image.
`public/music/our-song.mp3` IS committed, so do not push a private recording to a public repository.

## About privacy

* A password check that runs only in the browser is **not** protection: anyone can read the downloaded files.
* This project checks the password **on the server** (`src/proxy.ts`). Without a valid signed cookie, the page,
  your words, the photos and the music are not sent.
* In production, if `SITE_PASSWORD` is missing, the site stays locked.
* Limits: this is one shared password. Wrong guesses are slowed but not rate-limited, so use a long phrase.
  Anyone you give it to can save what they see.
* Changing the password signs everyone out. A login lasts 30 days.
* No analytics, no third-party requests, no API keys. Search engines are told not to index.
* `scripts/make_assets.py` regenerates the placeholders and tune. It **overwrites** `our-song.mp3`.

## Good to know

* iPhones ignore in-page volume sliders; use the side buttons or the mute button.
* The included tune is an original synthesised placeholder.
* The animations calm down when the device has "Reduce Motion" turned on, which also turns off confetti and fireworks.
