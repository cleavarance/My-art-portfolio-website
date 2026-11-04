# SEO, social sharing and alt text (metadata only)

No visual, layout, route, data-value, status, form, config or dependency changes.

## Task 1: Page metadata

- New `src/lib/seo.ts`: one `SITE_URL = "https://work-and-story-studio.maxwellsimiyu37.workers.dev"` constant, plus a `pageHead(path, title, description)` helper returning the full meta set and canonical link.
- Each page (Home, Gallery, Process, About, Contact) uses the helper with your exact copy: title, description, canonical, og:title/description/type/url/site_name, og:image (`SITE_URL/og-image.jpg`), og:image:width 1200, og:image:height 630, og:image:alt, twitter:card/title/description/image.
- Root route keeps only site-wide defaults (charset, viewport, fallback title/description, og:site_name, og:type). Remove the stray `twitter:site @Lovable` and root twitter:card so nothing is duplicated.

Note: `/og-image.jpg` exists, but it is 3120 x 1193, not 1200 x 630. I will declare 1200 x 630 as you asked; for best previews (WhatsApp skips large files), you may want to supply a 1200 x 630 version later. I will not edit the file.

## Task 2: Alt text

- Gallery: add an `alt` text to each of the 14 artworks in `src/lib/artworks.ts` (titles, statuses, order untouched), e.g. "Graphite portrait of LaMelo Ball", "Colour ballpoint drawing of Jinx, fan art", "Graphite drawing of Iron Man". Only names from existing titles; no sizes or status. `Artwork.tsx` uses it instead of the current "title — medium, 21 × 29.7 cm" text.
- Process page and comparison slider: shorten to e.g. "Pencil construction sketch of a portrait"; drop "placeholder artwork".
- About photo: keep current descriptive alt (already compliant), trimmed if over 125 chars.
- Decorative intro/divider images: none exist as `<img>`, so nothing to blank.

## Files changed

src/lib/seo.ts (new), src/routes/__root.tsx, index.tsx, gallery.tsx, process.tsx, about.tsx, contact.tsx, src/lib/artworks.ts, src/components/Artwork.tsx, src/components/ProcessComparison.tsx, plus a small test for the metadata.

Then confirm the build passes and server-rendered HTML contains the tags.  
Looks good. Skip adding the test file and don’t add any test dependencies. Everything else is approved, so go ahead.