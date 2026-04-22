# 🐸 mtg

A personal archive of Commander decks. Each deck gets its own self-contained
single-file page with a combat card, combo codex, game log, and computed stats.

Live: https://yoloswug.github.io/mtg/

## Layout

```
/                 → landing page (links to every deck)
/glarb/           → Glarb, Calamity's Augur — cEDH Sultai Hulk pile
/decks/<name>/    → future decks
/sw.js            → service worker (PWA, caches the shell)
/favicon.svg      → frog
/manifest.json    → PWA manifest
```

Decks pinned to the root (like `/glarb/`) are "featured" — the ones I'm
actively piloting. Everything else goes under `/decks/<name>/` so the root
doesn't get cluttered.

## Adding a new deck

1. Copy `glarb/index.html` to `decks/<name>/index.html`.
2. Update the decklist constant, the combo codex data, the title, and the
   `href` paths (`../favicon.svg`, `../manifest.json`, `../sw.js`).
3. Add it to `sw.js`'s `URLS_TO_CACHE` and bump `CACHE_NAME`.
4. Add a card for it in `/index.html`'s deck grid.

## Supabase

Each deck page seeds itself into `mtg_decks` on first load and writes games
to `mtg_games`. Tables are keyed by `user_id` + `deck_id` so all decks can
share the same project without collisions.

Schema lives in `supabase/schema.sql`.
