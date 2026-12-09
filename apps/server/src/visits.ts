/**
 * Visitors of the website, without any tracker: no cookie, nothing stored about a person. Each
 * page view adds 1 to a counter per day and page. A visitor is counted once a day from a hash of
 * their address and browser mixed with a random salt that only lives in memory and changes every
 * day, then is forgotten: the hash cannot be traced back, nor followed from one day to the next.
 * Also counted: the site that sent the visitor (its name only) and the installers downloaded.
 */
import { createHash, randomBytes } from "node:crypto";
import type Database from "better-sqlite3";
import type { FastifyReply, FastifyRequest } from "fastify";

const BOT = /bot|crawl|spider|slurp|preview|monitor|curl|wget|python|httpclient|headless|lighthouse|facebookexternalhit/i;
const PAGES = new Set(["/", "/v2", "/nouveautes", "/aide", "/mentions-legales", "/confidentialite", "/conditions", "/contact", "/compte", "/signature-du-code", "/licences", "/app/", "/ancien"]);
const dayOf = (t: number) => new Date(t).toISOString().slice(0, 10);

export function createVisits(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS site_daily (day TEXT NOT NULL, path TEXT NOT NULL, views INTEGER NOT NULL DEFAULT 0, uniques INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, path));
    CREATE TABLE IF NOT EXISTS site_referrers (day TEXT NOT NULL, host TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, host));
    CREATE TABLE IF NOT EXISTS site_downloads (day TEXT NOT NULL, platform TEXT NOT NULL, kind TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, platform, kind));
  `);
  const q = {
    view: db.prepare("INSERT INTO site_daily (day, path, views, uniques) VALUES (?, ?, 1, ?) ON CONFLICT(day, path) DO UPDATE SET views = views + 1, uniques = uniques + excluded.uniques"),
    ref: db.prepare("INSERT INTO site_referrers (day, host, n) VALUES (?, ?, 1) ON CONFLICT(day, host) DO UPDATE SET n = n + 1"),
    dl: db.prepare("INSERT INTO site_downloads (day, platform, kind, n) VALUES (?, ?, ?, 1) ON CONFLICT(day, platform, kind) DO UPDATE SET n = n + 1"),
  };
  let salt = { day: "", value: Buffer.alloc(0), seen: new Set<string>() };

  return {
    /** Called once per answered request */
    record(request: FastifyRequest, reply: FastifyReply, ip: string | undefined) {
      if (request.method !== "GET" || reply.statusCode !== 200) return;
      const ua = String(request.headers["user-agent"] ?? "");
      const route = request.routeOptions.url ?? "";
      const day = dayOf(Date.now());
      try {
        // Installers and updates
        if (route.endsWith("/files/:name")) {
          const name = String((request.params as { name?: string }).name ?? "").toLowerCase();
          const platform = /\.(exe|msi)(\.zip)?$/.test(name) ? "Windows" : /\.(appimage|deb|rpm)(\.tar\.gz)?$/.test(name) ? "Linux" : /\.apk$/.test(name) ? "Android" : null;
          if (!platform || name.endsWith(".sig")) return;
          // The app's own updater is not a browser
          q.dl.run(day, platform, /mozilla/i.test(ua) ? "téléchargement" : "mise à jour");
          return;
        }
        const path = route === "/app" ? "/app/" : route;
        if (!PAGES.has(path) || BOT.test(ua) || !ua) return;
        if (salt.day !== day) salt = { day, value: randomBytes(32), seen: new Set() };
        const who = createHash("sha256").update(salt.value).update(ip ?? request.ip).update(ua).digest("base64url").slice(0, 22);
        const fresh = !salt.seen.has(`${who}|${path}`);
        if (fresh) salt.seen.add(`${who}|${path}`);
        if (salt.seen.size > 200_000) salt.seen.clear();
        q.view.run(day, path, fresh ? 1 : 0);
        const ref = String(request.headers.referer ?? "");
        if (ref) {
          const host = new URL(ref).hostname.replace(/^www\./, "");
          if (host && host !== request.hostname.split(":")[0]!.replace(/^www\./, "")) q.ref.run(day, host.slice(0, 80));
        }
      } catch {
        // counting never gets in the way of a page
      }
    },
    /** The numbers of the last `days` days, for the admin */
    report(days: number) {
      const since = dayOf(Date.now() - (days - 1) * 86_400_000);
      return {
        daily: db.prepare("SELECT day, sum(views) AS views, sum(uniques) AS uniques FROM site_daily WHERE day >= ? GROUP BY day ORDER BY day").all(since),
        pages: db.prepare("SELECT path, sum(views) AS views, sum(uniques) AS uniques FROM site_daily WHERE day >= ? GROUP BY path ORDER BY views DESC").all(since),
        referrers: db.prepare("SELECT host, sum(n) AS n FROM site_referrers WHERE day >= ? GROUP BY host ORDER BY n DESC LIMIT 20").all(since),
        downloads: db.prepare("SELECT platform, kind, sum(n) AS n FROM site_downloads WHERE day >= ? GROUP BY platform, kind ORDER BY n DESC").all(since),
      };
    },
  };
}
export type Visits = ReturnType<typeof createVisits>;
