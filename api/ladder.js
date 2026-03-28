import { Redis } from "@upstash/redis";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

const LADDER_KEY = "promptlord:ladder:v1";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  // GET — fetch ladder
  if (req.method === "GET") {
    try {
      const data = await redis.get(LADDER_KEY);
      return res.status(200).json({ ladder: data || [] });
    } catch (err) {
      console.error("Redis GET error:", err);
      return res.status(500).json({ error: "Failed to fetch ladder" });
    }
  }

  // POST — update challenger after a verdict
  if (req.method === "POST") {
    const { name, result } = req.body || {};

    if (!name || !result || !["win", "draw", "loss"].includes(result)) {
      return res.status(400).json({ error: "Invalid payload" });
    }

    const delta = result === "win" ? 25 : result === "draw" ? 5 : -15;

    try {
      let ladder = (await redis.get(LADDER_KEY)) || [];
      const key = name.toLowerCase().trim();
      const idx = ladder.findIndex((e) => e.key === key);

      let entry;
      if (idx >= 0) {
        entry = ladder[idx];
        entry.mmr = Math.max(100, entry.mmr + delta);
        entry.w += result === "win" ? 1 : 0;
        entry.l += result === "loss" ? 1 : 0;
        entry.d += result === "draw" ? 1 : 0;
        ladder[idx] = entry;
      } else {
        entry = {
          name: name.trim(),
          key,
          mmr: Math.max(100, 1000 + delta),
          w: result === "win" ? 1 : 0,
          l: result === "loss" ? 1 : 0,
          d: result === "draw" ? 1 : 0,
        };
        ladder.push(entry);
      }

      await redis.set(LADDER_KEY, ladder);
      return res.status(200).json({ entry, delta });
    } catch (err) {
      console.error("Redis POST error:", err);
      return res.status(500).json({ error: "Failed to update ladder" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
