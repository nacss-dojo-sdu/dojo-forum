# The home-page carousel — how to add an event slide

The carousel on the home page is built the same way Black Hat builds its homepage slider: one small JSON file, one component, dots for each slide.

**The file:** `docs/src/data/hero-slides.json`
**The component:** `docs/src/components/HeroCarousel.astro`
**The wiring:** `docs/src/content/docs/index.mdx` renders `<HeroCarousel />`. Prev / next / dot clicks are wired by a head-injected script in `astro.config.mjs`.

## Add a slide

Append an object to the array in `hero-slides.json`:

```json
{
  "title": "Movie Night\nFriday 19:00 WAT",
  "subtitle": "WarGames (1983). Discussion after — what would you have done on day one?",
  "more": "See activities →",
  "url": "/dojo-forum/dojo/activities/",
  "background": null,
  "theme": "blue",
  "active": false
}
```

| Field | What it does |
|---|---|
| `title` | The big text on the slide. `\n` forces a line break. |
| `subtitle` | One short sentence under the title. Leave it empty for none. |
| `more` | The pill label. Set to `""` to hide the pill. |
| `url` | Where the whole slide links to. Use `/dojo-forum/...` for site pages, full URL for external. |
| `background` | An image URL for the slide's background photo, or `null` for a colour gradient. Local images live in `docs/public/`. |
| `theme` | Which gradient to use when there's no image: `violet` (indigo), `blue` (ocean), `slate` (graphite). |
| `active` | Set exactly one slide to `true` — it becomes the slide shown when the page loads. All others `false`. |

Then run `npm run build` in `docs/` and push.

## Two things not to change

- Only one slide gets `"active": true`. Two actives means an arbitrary one wins.
- `url` and `background` are not required, but always include them — `null` for background if there's no photo.

That's it. The carousel sorts itself, grows its own dots, and falls back to text-only slides when no image exists.
