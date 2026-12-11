# danbugs.dev

The source of [danbugs.dev](https://danbugs.dev): a static site built with Astro and served by a Cloudflare Worker.
Every push to `main` builds it and publishes it.

```sh
npm install
npm run dev        # http://localhost:4321, drafts included
npm run build      # the static site, in dist/
```

- `src/data/site.ts`: every project, talk and link the pages show.
- `src/content/blog/*.md`: one file per post. `draft: true` keeps a post out of the built site.
- `public/blog/<post>/`: a post's pictures.
- A `mermaid` code block in a post is drawn as a picture while the site builds; the pages send no scripts.

The book cover, the talk stills and the teaser still belong to their owners and are shown here to point at the originals.
