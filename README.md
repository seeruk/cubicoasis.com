# cubicoasis.com

Documentation site for the Cubic Oasis Minecraft server, built with Astro, React islands, and
plain CSS tokens, deployed to Cloudflare Workers (Static Assets).

## Local development

Requires Node 26+.

```bash
npm install
npm run dev
```

### PixelArtIcons Pro

This repo keeps the full PixelArtIcons pack out of git. After installing dependencies (or updating
`pixelarticons`), upgrade the installed package locally to pull in the Pro `island` favicon:

```bash
PIXELARTICONS_LICENSE_KEY="your-key" npm run icons:upgrade
```

In Fish shell:

```fish
env PIXELARTICONS_LICENSE_KEY="your-key" npm run icons:upgrade
```

If `PIXELARTICONS_LICENSE_KEY` is already exported in your shell, just run `npm run icons:upgrade`.
Without it, the favicon falls back to the free `compass` icon.

## Useful scripts

- `npm run icons:upgrade`: Upgrade `node_modules/pixelarticons` using `PIXELARTICONS_LICENSE_KEY`.
- `npm run check`: Run `astro check` and `tsc --noEmit`.
- `npm run build`: Build the static site to `./dist`.
- `npm run check:deploy`: Validate the Cloudflare Workers config with `wrangler deploy --dry-run`.
- `npm run preview:worker`: Preview `./dist` locally with Wrangler.

## CI / Deployment secrets

Repository secrets in `seeruk/cubicoasis.com`:

- `CLOUDFLARE_API_TOKEN` (required) with **Account → Workers Scripts → Edit** (add **User → User
  Details → Read** if needed by Wrangler).
- `CLOUDFLARE_ACCOUNT_ID` (required) Cloudflare account ID.
- `PIXELARTICONS_LICENSE_KEY` (optional) used by `deploy.yml` to run `npm run icons:upgrade` after
  `npm ci`.

The Worker configuration lives in [`wrangler.jsonc`](wrangler.jsonc) using Workers Static Assets
(`./dist`), with no server-side entrypoint. Attach the `cubicoasis.com` custom domain in the
Cloudflare dashboard under the Worker's **Settings → Domains & Routes**.

## Licence

[AGPL 3.0](LICENSE)
