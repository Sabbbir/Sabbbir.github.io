# Visitor counter

A small Cloudflare Worker that counts visits to the site and remembers where
they came from, for the world map at the bottom of the homepage
(`visitors.js`). It runs on Cloudflare's free plan.

What it stores per place: rounded coordinates (about 10 km), city, country
code, continent and a visit count. It never stores IP addresses. Location
comes from Cloudflare's own lookup of each request. Each browser is counted
at most once a day (the page remembers this in localStorage).

## Deploy (once)

You need Node.js and a free Cloudflare account (https://dash.cloudflare.com/sign-up).

```bash
cd visitor-counter
npx wrangler login
npx wrangler deploy
```

The first deploy asks you to pick a `workers.dev` subdomain. When it finishes
it prints the Worker's address, like
`https://sabbir-visitors.<your-subdomain>.workers.dev`.

Put that address in `content.js`:

```js
visitors: { endpoint: "https://sabbir-visitors.<your-subdomain>.workers.dev" },
```

The map appears on the homepage once that is set.

## Endpoints

- `POST /hit` counts one visit and returns the stats (only from the site's own origin)
- `GET /stats` returns `{ total, since, places: [{ lat, lon, city, cc, ct, n }] }`

To allow another origin (a custom domain, say), add it to `ALLOWED` in `worker.js` and deploy again.
