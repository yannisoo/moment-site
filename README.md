# Moment website

The public presentation page for Moment. One static page in French, built with Vite and TypeScript, no UI framework.
The app lives in the separate `moment` repository.

Live at https://moment-site-iota.vercel.app. Vercel deploys every push to `main`.

## Commands

```bash
pnpm install
pnpm dev      # http://localhost:5175
pnpm build    # type-checks, then writes dist/
```

## Where things are

- `index.html`: the page and its copy
- `src/config.ts`: App Store and Google Play links. While a link is null, its button shows « Bientôt sur ».
- `src/data.ts`: sample moments, themes and activities
- `src/style.css`: design, with the app's colours and type
- `src/icons`: Material Symbols copied from the app

The design tokens, copy and charter were copied from the app on 2026-12-28. Nothing syncs them: when the app changes,
update them here by hand.

## Fonts

Bonnie is a commercial font, licensed to Moment. Buy your own licence to use it elsewhere. Plus Jakarta Sans is under
the SIL Open Font License.

## Still to do

- Photos load from Unsplash. Replace them or host them here.
- Add the legal notice, terms and privacy pages.
- Choose the domain, and decide on an English version.
