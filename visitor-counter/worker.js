// Visitor counter for sabbbir.github.io.
//   POST /hit   count one visit, return the stats
//   GET  /stats return the stats
// Location comes from Cloudflare's own lookup (request.cf): city, country,
// continent and approximate coordinates. IP addresses are never stored.
import { DurableObject } from 'cloudflare:workers';

const ALLOWED = ['https://sabbbir.github.io', 'http://localhost:8765'];

export class Counter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS places (
      k TEXT PRIMARY KEY, lat REAL, lon REAL, city TEXT, cc TEXT, ct TEXT, n INTEGER NOT NULL DEFAULT 0)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT)`);
    this.sql.exec(`INSERT OR IGNORE INTO meta VALUES ('since', ?)`, new Date().toISOString().slice(0, 10));
  }
  hit(p) {
    this.sql.exec(`INSERT INTO places (k, lat, lon, city, cc, ct, n) VALUES (?, ?, ?, ?, ?, ?, 1)
      ON CONFLICT(k) DO UPDATE SET n = n + 1`, p.k, p.lat, p.lon, p.city, p.cc, p.ct);
    return this.stats();
  }
  stats() {
    const places = this.sql.exec(`SELECT k, lat, lon, city, cc, ct, n FROM places`).toArray();
    const since = this.sql.exec(`SELECT v FROM meta WHERE k = 'since'`).one().v;
    return { total: places.reduce((s, p) => s + p.n, 0), since, places };
  }
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const ok = ALLOWED.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': ok ? origin : ALLOWED[0],
      'Access-Control-Allow-Methods': 'GET, POST',
      'Vary': 'Origin'
    };
    const json = (body, status = 200) => new Response(JSON.stringify(body), {
      status, headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
    });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });

    const counter = env.COUNTER.get(env.COUNTER.idFromName('site'));
    const { pathname } = new URL(req.url);

    if (pathname === '/stats' && req.method === 'GET') return json(await counter.stats());

    if (pathname === '/hit' && req.method === 'POST') {
      if (!ok) return json({ error: 'unknown origin' }, 403);
      const cf = req.cf || {};
      const lat = parseFloat(cf.latitude), lon = parseFloat(cf.longitude);
      const has = Number.isFinite(lat) && Number.isFinite(lon);
      // Round to ~10 km so a place is a town, not a street.
      const p = {
        lat: has ? Math.round(lat * 10) / 10 : null,
        lon: has ? Math.round(lon * 10) / 10 : null,
        city: cf.city || null, cc: cf.country || null, ct: cf.continent || null
      };
      p.k = has ? `${p.lat},${p.lon}` : `unknown-${p.cc || 'xx'}`;
      const stats = await counter.hit(p);
      return json({ ...stats, you: p.k });
    }
    return json({ error: 'not found' }, 404);
  }
};
