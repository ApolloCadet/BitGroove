# vinext app

[LIVE LINK](https://bitgroove.erinballinger.com)

This project was created with create-vinext-app.

## Scripts

- `pnpm run dev` starts the vinext dev server.
- `pnpm run build` builds the Cloudflare Worker output.
- `pnpm run start` starts the built Worker locally with Wrangler.
- `pnpm run deploy` deploys the Cloudflare Worker.

## API and database

The app uses the Cloudflare D1 database configured in `wrangler.jsonc`. Apply the schema locally for `pnpm run dev` or remotely for the deployed database:

```sh
npx wrangler d1 migrations apply bit-groove --local
npx wrangler d1 migrations apply bit-groove --remote
```

For the built Worker started with `pnpm run start`, run the local migration against its generated Wrangler config after building:

```sh
npx wrangler d1 migrations apply bit-groove --local --config dist/server/wrangler.json
```

The API stores owned albums in `albums` and wishlist entries in `wishlist_items`:

- `GET /api/albums` and `POST /api/albums`
- `GET /api/albums/:id`, `PATCH /api/albums/:id`, and `DELETE /api/albums/:id`
- `GET /api/wishlist` and `POST /api/wishlist`
- `GET /api/wishlist/:id`, `PATCH /api/wishlist/:id`, and `DELETE /api/wishlist/:id`
- `GET /api/musicbrainz?query=...` searches MusicBrainz release groups for the discover page.

The dashboard, collection, wishlist, and statistics pages load their data from the corresponding GET endpoints on the client. API failures are shown in the page instead of silently falling back to sample data.

POST requests accept JSON matching the corresponding `Album` or `WishlistItem` fields, except the server generates each item's `id` and album `addedDate`. Album `tracks`, `notes`, and `color`, and wishlist `color`, are optional. PATCH requests accept any subset of mutable fields. Since this is a single shared self-hosted collection, no per-user ownership is applied.
